"""
High Performance Video Renderer for AI Annotation Studio
Renders progressive vector handwriting over question background
and multiplexes original teacher audio into final 1080p MP4.
"""

import sys
import os
import json
import math
import subprocess
import Quartz
from Foundation import NSURL

def render_video(
    bg_path="input_files/question_background.png",
    audio_path="input_files/Audio.mpeg",
    strokes_path="input_files/strokes.json",
    output_mp4="output/final_teaching_video.mp4",
    fps=30
):
    os.makedirs(os.path.dirname(output_mp4) or ".", exist_ok=True)
    
    # Load background image
    bg_url = NSURL.fileURLWithPath_(bg_path)
    provider = Quartz.CGDataProviderCreateWithURL(bg_url)
    bg_img = Quartz.CGImageCreateWithPNGDataProvider(provider, None, False, Quartz.kCGRenderingIntentDefault)
    width = Quartz.CGImageGetWidth(bg_img)
    height = Quartz.CGImageGetHeight(bg_img)
    print(f"[Renderer] Loaded background: {width}x{height}")

    # Load strokes
    with open(strokes_path, "r") as f:
        strokes = json.load(f)
    print(f"[Renderer] Loaded {len(strokes)} strokes")

    # Get audio duration
    ffmpeg_bin = "./node_modules/ffmpeg-static/ffmpeg"
    probe_cmd = [ffmpeg_bin, "-i", audio_path]
    probe_proc = subprocess.run(probe_cmd, stderr=subprocess.PIPE, text=True)
    duration = 70.85
    for line in probe_proc.stderr.split("\n"):
        if "Duration:" in line:
            parts = line.split("Duration:")[1].split(",")[0].strip().split(":")
            duration = float(parts[0])*3600 + float(parts[1])*60 + float(parts[2])
            break
    print(f"[Renderer] Audio duration: {duration:.2f}s")

    total_frames = int(math.ceil(duration * fps))
    print(f"[Renderer] Total frames to render: {total_frames} at {fps} fps")

    # Setup Quartz RGB bitmap context
    cs = Quartz.CGColorSpaceCreateDeviceRGB()
    bytes_per_row = width * 4
    ctx = Quartz.CGBitmapContextCreate(None, width, height, 8, bytes_per_row, cs, Quartz.kCGImageAlphaPremultipliedLast)

    def parse_color(hex_str):
        hex_str = hex_str.lstrip('#')
        return (int(hex_str[0:2], 16)/255.0, int(hex_str[2:4], 16)/255.0, int(hex_str[4:6], 16)/255.0, 1.0)

    # Pre-parse stroke colors
    for s in strokes:
        s["_rgba"] = parse_color(s["color"])
        # compute cumulative lengths for precise point interpolation
        pts = s["points"]
        cum_lens = [0.0]
        cur = 0.0
        for i in range(1, len(pts)):
            dx = pts[i][0] - pts[i-1][0]
            dy = pts[i][1] - pts[i-1][1]
            cur += math.sqrt(dx*dx + dy*dy)
            cum_lens.append(cur)
        s["_cum_lens"] = cum_lens
        s["_total_len"] = cur

    # Setup ffmpeg process piping raw RGBA frames with explicit single stream mapping
    # -map 0:v:0: strictly the progressive handwriting video stream
    # -map 1:a:0: strictly the single original teacher audio track
    ffmpeg_cmd = [
        ffmpeg_bin,
        "-y",
        "-f", "rawvideo",
        "-vcodec", "rawvideo",
        "-s", f"{width}x{height}",
        "-pix_fmt", "rgba",
        "-r", str(fps),
        "-i", "-", # stdin: input 0
        "-i", audio_path, # original teacher audio: input 1
        "-map", "0:v:0",
        "-map", "1:a:0",
        "-c:v", "libx264",
        "-preset", "veryfast",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        output_mp4
    ]

    print("[Renderer] Starting FFmpeg process...")
    proc = subprocess.Popen(ffmpeg_cmd, stdin=subprocess.PIPE)

    try:
        for f_idx in range(total_frames):
            t = f_idx / fps

            # Draw background image
            Quartz.CGContextDrawImage(ctx, Quartz.CGRectMake(0, 0, width, height), bg_img)

            active_pen_tip = None

            # Render strokes up to time t
            for s in strokes:
                t_start = s["startTime"]
                t_end = s["endTime"]
                if t < t_start:
                    continue

                pts = s["points"]
                if len(pts) < 2:
                    continue

                dur = s["duration"]
                rgba = s["_rgba"]
                w = s["strokeWidth"]

                Quartz.CGContextSetRGBStrokeColor(ctx, rgba[0], rgba[1], rgba[2], rgba[3])
                Quartz.CGContextSetLineWidth(ctx, w)
                Quartz.CGContextSetLineCap(ctx, Quartz.kCGLineCapRound)
                Quartz.CGContextSetLineJoin(ctx, Quartz.kCGLineJoinRound)

                path = Quartz.CGPathCreateMutable()

                if t >= t_end:
                    # Full stroke
                    Quartz.CGPathMoveToPoint(path, None, pts[0][0], height - pts[0][1])
                    for pt in pts[1:]:
                        Quartz.CGPathAddLineToPoint(path, None, pt[0], height - pt[1])
                else:
                    # Partial stroke interpolation
                    prog = (t - t_start) / max(0.01, dur)
                    target_len = prog * s["_total_len"]
                    cum = s["_cum_lens"]
                    
                    # Find segment
                    idx = 0
                    while idx < len(cum) - 1 and cum[idx+1] < target_len:
                        idx += 1
                    
                    Quartz.CGPathMoveToPoint(path, None, pts[0][0], height - pts[0][1])
                    for i in range(1, idx + 1):
                        Quartz.CGPathAddLineToPoint(path, None, pts[i][0], height - pts[i][1])

                    # Interpolate last segment
                    if idx < len(pts) - 1:
                        seg_len = cum[idx+1] - cum[idx]
                        if seg_len > 0:
                            seg_t = (target_len - cum[idx]) / seg_len
                            interp_x = pts[idx][0] + seg_t * (pts[idx+1][0] - pts[idx][0])
                            interp_y = pts[idx][1] + seg_t * (pts[idx+1][1] - pts[idx][1])
                            Quartz.CGPathAddLineToPoint(path, None, interp_x, height - interp_y)
                            active_pen_tip = (interp_x, height - interp_y)

                Quartz.CGContextAddPath(ctx, path)
                Quartz.CGContextStrokePath(ctx)

            # Draw subtle pen indicator tip if actively writing
            if active_pen_tip:
                Quartz.CGContextSetRGBFillColor(ctx, 0.85, 0.18, 0.13, 0.9)
                Quartz.CGContextFillEllipseInRect(ctx, Quartz.CGRectMake(active_pen_tip[0] - 3.5, active_pen_tip[1] - 3.5, 7.0, 7.0))

            # Extract raw frame buffer and write to stdin
            data = Quartz.CGBitmapContextGetData(ctx)
            buf = data.as_buffer(width * height * 4)
            proc.stdin.write(buf)

            if f_idx % 150 == 0 or f_idx == total_frames - 1:
                pct = (f_idx / total_frames) * 100
                print(f"[Renderer] Progress: frame {f_idx}/{total_frames} ({pct:.1f}%) at t={t:.1f}s")

    finally:
        proc.stdin.close()
        proc.wait()

    print(f"[Renderer] Video rendering complete: {output_mp4}")
    return output_mp4

if __name__ == "__main__":
    out = "output/final_teaching_video.mp4"
    if len(sys.argv) > 1:
        out = sys.argv[1]
    render_video(output_mp4=out)
