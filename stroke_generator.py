"""
Natural Handwriting Stroke Generator for AI Annotation Studio
Generates realistic handwritten vector strokes for the Distance Problem:
"Find the distance between the points A(1, 2) and (4, 6)"
Acoustically aligned to Audio.mpeg teacher narration (70.85s) via Whisper word timestamps.
"""

import json
import math

class StrokeBuilder:
    def __init__(self):
        self.strokes = []

    def add_stroke(self, stroke_id, points, start_time, end_time, color="#111827", stroke_width=4.5, tag=""):
        if not points or len(points) < 2:
            return
        total_len = 0.0
        for i in range(1, len(points)):
            dx = points[i][0] - points[i-1][0]
            dy = points[i][1] - points[i-1][1]
            total_len += math.sqrt(dx*dx + dy*dy)
        
        d = f"M {points[0][0]:.1f} {points[0][1]:.1f}"
        for pt in points[1:]:
            d += f" L {pt[0]:.1f} {pt[1]:.1f}"

        self.strokes.append({
            "id": stroke_id,
            "points": points,
            "d": d,
            "startTime": round(start_time, 2),
            "endTime": round(end_time, 2),
            "duration": round(end_time - start_time, 2),
            "color": color,
            "strokeWidth": stroke_width,
            "length": round(total_len, 2),
            "tag": tag
        })

def make_d(x, y, s=1.0):
    # 'd' letter: counter-clockwise oval loop + vertical stem with bottom hook
    loop = []
    cx, cy = x + 16*s, y + 25*s
    rx, ry = 13*s, 17*s
    for deg in range(30, 390, 20):
        rad = math.radians(deg)
        loop.append((cx - rx*math.cos(rad), cy + ry*math.sin(rad)))
    stem = [
        (x + 29*s, y - 22*s),
        (x + 29*s, y + 8*s),
        (x + 28*s, y + 36*s),
        (x + 32*s, y + 42*s),
        (x + 38*s, y + 42*s)
    ]
    return [loop, stem]

def make_equals(x, y, s=1.0):
    top = [(x, y + 8*s), (x + 12*s, y + 7.5*s), (x + 26*s, y + 8*s)]
    bot = [(x, y + 20*s), (x + 14*s, y + 19.5*s), (x + 26*s, y + 20*s)]
    return [top, bot]

def make_minus(x, y, s=1.0):
    return [[(x, y + 14*s), (x + 10*s, y + 13.5*s), (x + 22*s, y + 14*s)]]

def make_plus(x, y, s=1.0):
    horiz = [(x, y + 14*s), (x + 12*s, y + 13.5*s), (x + 24*s, y + 14*s)]
    vert = [(x + 12*s, y + 2*s), (x + 12*s, y + 14*s), (x + 12*s, y + 26*s)]
    return [horiz, vert]

def make_paren_open(x, y, s=1.0, h=40):
    pts = [
        (x + 11*s, y - h*0.2*s),
        (x + 4*s, y + h*0.1*s),
        (x + 1*s, y + h*0.45*s),
        (x + 4*s, y + h*0.8*s),
        (x + 10*s, y + h*1.1*s)
    ]
    return [pts]

def make_paren_close(x, y, s=1.0, h=40):
    pts = [
        (x + 2*s, y - h*0.2*s),
        (x + 8*s, y + h*0.1*s),
        (x + 11*s, y + h*0.45*s),
        (x + 8*s, y + h*0.8*s),
        (x + 3*s, y + h*1.1*s)
    ]
    return [pts]

def make_x(x, y, s=1.0):
    s1 = [(x + 2*s, y + 2*s), (x + 11*s, y + 18*s), (x + 20*s, y + 36*s)]
    s2 = [(x + 20*s, y + 2*s), (x + 10*s, y + 17*s), (x + 2*s, y + 36*s)]
    return [s1, s2]

def make_y(x, y, s=1.0):
    s1 = [(x + 2*s, y + 2*s), (x + 8*s, y + 12*s), (x + 14*s, y + 22*s)]
    s2 = [(x + 22*s, y + 2*s), (x + 14*s, y + 20*s), (x + 6*s, y + 38*s), (x + 2*s, y + 46*s)]
    return [s1, s2]

def make_1(x, y, s=1.0):
    pts = [
        (x + 4*s, y + 10*s),
        (x + 12*s, y + 2*s),
        (x + 12*s, y + 36*s)
    ]
    return [pts]

def make_2(x, y, s=1.0):
    pts = [
        (x + 3*s, y + 10*s),
        (x + 11*s, y + 2*s),
        (x + 20*s, y + 6*s),
        (x + 20*s, y + 14*s),
        (x + 12*s, y + 25*s),
        (x + 3*s, y + 36*s),
        (x + 22*s, y + 36*s)
    ]
    return [pts]

def make_3(x, y, s=1.0):
    pts = [
        (x + 3*s, y + 4*s),
        (x + 18*s, y + 3*s),
        (x + 10*s, y + 16*s),
        (x + 18*s, y + 22*s),
        (x + 18*s, y + 31*s),
        (x + 10*s, y + 38*s),
        (x + 2*s, y + 35*s)
    ]
    return [pts]

def make_4(x, y, s=1.0):
    s1 = [(x + 18*s, y + 2*s), (x + 4*s, y + 24*s), (x + 24*s, y + 24*s)]
    s2 = [(x + 18*s, y + 14*s), (x + 18*s, y + 38*s)]
    return [s1, s2]

def make_5(x, y, s=1.0):
    pts = [
        (x + 18*s, y + 2*s),
        (x + 4*s, y + 2*s),
        (x + 4*s, y + 16*s),
        (x + 14*s, y + 16*s),
        (x + 20*s, y + 22*s),
        (x + 20*s, y + 32*s),
        (x + 12*s, y + 38*s),
        (x + 2*s, y + 36*s)
    ]
    return [pts]

def make_6(x, y, s=1.0):
    pts = [
        (x + 16*s, y + 2*s),
        (x + 8*s, y + 12*s),
        (x + 4*s, y + 24*s),
        (x + 10*s, y + 38*s),
        (x + 20*s, y + 36*s),
        (x + 20*s, y + 24*s),
        (x + 12*s, y + 18*s),
        (x + 4*s, y + 26*s)
    ]
    return [pts]

def make_9(x, y, s=1.0):
    pts = []
    # Smooth counter-clockwise top loop
    cx, cy = x + 12*s, y + 14*s
    rx, ry = 9*s, 11*s
    for deg in range(0, 380, 25):
        rad = math.radians(deg)
        pts.append((cx + rx*math.cos(rad), cy - ry*math.sin(rad)))
    # Downward stem
    pts.extend([
        (x + 20*s, y + 14*s),
        (x + 19*s, y + 30*s),
        (x + 15*s, y + 38*s)
    ])
    return [pts]

def make_radical(x, y, width=400, height=75, s=1.0):
    tick = [(x, y + height*0.65), (x + 10*s, y + height*0.8), (x + 18*s, y + height*0.95)]
    up = [(x + 18*s, y + height*0.95), (x + 28*s, y + height*0.3), (x + 36*s, y)]
    overbar = [(x + 36*s, y), (x + width*0.5, y - 1), (x + width, y)]
    return [tick + up, overbar]

def build_all_strokes():
    sb = StrokeBuilder()
    
    # ----------------------------------------------------
    # STAGE 1: Question Underlines & Coordinate Labels
    # Audio: "points A 1, 2" [5.56s - 7.02s]
    # Underline A(1, 2)
    sb.add_stroke("und_1", [(960, 158), (1050, 160), (1140, 158)], 5.5, 6.4, color="#D92D20", stroke_width=3.8, tag="underline_A")
    # Label x1, y1
    sb.add_stroke("lbl_x1_1", [(990, 175), (998, 192)], 6.4, 6.7, color="#D92D20", stroke_width=2.8)
    sb.add_stroke("lbl_x1_2", [(998, 175), (990, 192)], 6.7, 7.0, color="#D92D20", stroke_width=2.8)
    sb.add_stroke("lbl_x1_sub", [(1002, 185), (1002, 194)], 7.0, 7.2, color="#D92D20", stroke_width=2.4)
    sb.add_stroke("lbl_comma_1", [(1010, 190), (1008, 195)], 7.2, 7.4, color="#D92D20", stroke_width=2.4)
    sb.add_stroke("lbl_y1_1", [(1022, 176), (1028, 186)], 7.4, 7.6, color="#D92D20", stroke_width=2.8)
    sb.add_stroke("lbl_y1_2", [(1034, 176), (1026, 194)], 7.6, 7.8, color="#D92D20", stroke_width=2.8)
    sb.add_stroke("lbl_y1_sub", [(1038, 185), (1038, 194)], 7.8, 8.0, color="#D92D20", stroke_width=2.4)

    # Audio: "and 4, 6" [7.56s - 8.50s]
    # Underline (4, 6)
    sb.add_stroke("und_2", [(1240, 158), (1310, 160), (1370, 158)], 8.0, 8.8, color="#D92D20", stroke_width=3.8, tag="underline_B")
    # Label x2, y2
    sb.add_stroke("lbl_x2_1", [(1265, 175), (1273, 192)], 8.9, 9.2, color="#D92D20", stroke_width=2.8)
    sb.add_stroke("lbl_x2_2", [(1273, 175), (1265, 192)], 9.2, 9.5, color="#D92D20", stroke_width=2.8)
    sb.add_stroke("lbl_x2_sub", make_2(1276, 180, s=0.45)[0], 9.5, 9.8, color="#D92D20", stroke_width=2.4)
    sb.add_stroke("lbl_comma_2", [(1288, 190), (1286, 195)], 9.8, 10.0, color="#D92D20", stroke_width=2.4)
    sb.add_stroke("lbl_y2_1", [(1298, 176), (1304, 186)], 10.0, 10.3, color="#D92D20", stroke_width=2.8)
    sb.add_stroke("lbl_y2_2", [(1310, 176), (1302, 194)], 10.3, 10.6, color="#D92D20", stroke_width=2.8)
    sb.add_stroke("lbl_y2_sub", make_2(1312, 180, s=0.45)[0], 10.6, 11.0, color="#D92D20", stroke_width=2.4)

    # ----------------------------------------------------
    # STAGE 2: Distance Formula
    # Audio: "distance between 2 points is given as" [14.28s - 17.02s]
    x0, y0 = 420, 240
    # d [14.2s - 15.4s]
    d_strokes = make_d(x0, y0 + 15, s=1.1)
    sb.add_stroke("f_d_loop", d_strokes[0], 14.3, 15.0, color="#111827", stroke_width=4.5)
    sb.add_stroke("f_d_stem", d_strokes[1], 15.0, 15.6, color="#111827", stroke_width=4.5)

    # = [15.8s - 16.8s]
    eq_strokes = make_equals(x0 + 55, y0 + 25, s=1.1)
    sb.add_stroke("f_eq_1", eq_strokes[0], 15.8, 16.3, color="#111827", stroke_width=4.5)
    sb.add_stroke("f_eq_2", eq_strokes[1], 16.3, 16.8, color="#111827", stroke_width=4.5)

    # Audio: "under root of" [17.02s - 18.10s]
    rad_strokes = make_radical(x0 + 95, y0 - 15, width=540, height=85, s=1.1)
    sb.add_stroke("f_rad_tick", rad_strokes[0], 17.0, 17.6, color="#111827", stroke_width=4.5)
    sb.add_stroke("f_rad_bar", rad_strokes[1], 17.6, 18.2, color="#111827", stroke_width=4.5)

    # Audio: "x 2" [18.10s - 18.72s]
    rx = x0 + 145
    sb.add_stroke("f_p1_o", make_paren_open(rx, y0 + 20, s=1.1, h=45)[0], 18.1, 18.4, color="#111827", stroke_width=4.2)
    rx += 22
    xs = make_x(rx, y0 + 18, s=1.0)
    sb.add_stroke("f_x1_a", xs[0], 18.4, 18.6, color="#111827", stroke_width=4.2)
    sb.add_stroke("f_x1_b", xs[1], 18.6, 18.8, color="#111827", stroke_width=4.2)
    rx += 26
    sb.add_stroke("f_sub2_1", make_2(rx, y0 + 32, s=0.55)[0], 18.8, 19.1, color="#111827", stroke_width=3.6)
    rx += 24

    # Audio: "minus x 1" [18.72s - 19.98s]
    sb.add_stroke("f_min1", make_minus(rx, y0 + 22, s=1.1)[0], 19.1, 19.4, color="#111827", stroke_width=4.2)
    rx += 32
    xs2 = make_x(rx, y0 + 18, s=1.0)
    sb.add_stroke("f_x2_a", xs2[0], 19.4, 19.6, color="#111827", stroke_width=4.2)
    sb.add_stroke("f_x2_b", xs2[1], 19.6, 19.8, color="#111827", stroke_width=4.2)
    rx += 26
    sb.add_stroke("f_sub1_1", make_1(rx, y0 + 30, s=0.55)[0], 19.8, 20.1, color="#111827", stroke_width=3.6)
    rx += 22

    # Audio: "whole square" [19.98s - 20.80s]
    sb.add_stroke("f_p1_c", make_paren_close(rx, y0 + 20, s=1.1, h=45)[0], 20.1, 20.4, color="#111827", stroke_width=4.2)
    rx += 20
    sb.add_stroke("f_exp1", make_2(rx, y0 + 6, s=0.6)[0], 20.4, 20.8, color="#111827", stroke_width=3.8)
    rx += 34

    # Audio: "plus" [20.80s - 21.60s]
    pls = make_plus(rx, y0 + 20, s=1.1)
    sb.add_stroke("f_plus_h", pls[0], 20.9, 21.2, color="#111827", stroke_width=4.2)
    sb.add_stroke("f_plus_v", pls[1], 21.2, 21.6, color="#111827", stroke_width=4.2)
    rx += 36

    # Audio: "y 2" [21.60s - 22.44s]
    sb.add_stroke("f_p2_o", make_paren_open(rx, y0 + 20, s=1.1, h=45)[0], 21.7, 21.9, color="#111827", stroke_width=4.2)
    rx += 22
    ys = make_y(rx, y0 + 16, s=1.0)
    sb.add_stroke("f_y1_a", ys[0], 21.9, 22.1, color="#111827", stroke_width=4.2)
    sb.add_stroke("f_y1_b", ys[1], 22.1, 22.3, color="#111827", stroke_width=4.2)
    rx += 28
    sb.add_stroke("f_sub2_y", make_2(rx, y0 + 32, s=0.55)[0], 22.3, 22.6, color="#111827", stroke_width=3.6)
    rx += 24

    # Audio: "minus y 1" [22.44s - 23.92s]
    sb.add_stroke("f_min2", make_minus(rx, y0 + 22, s=1.1)[0], 22.7, 23.0, color="#111827", stroke_width=4.2)
    rx += 32
    ys2 = make_y(rx, y0 + 16, s=1.0)
    sb.add_stroke("f_y2_a", ys2[0], 23.0, 23.2, color="#111827", stroke_width=4.2)
    sb.add_stroke("f_y2_b", ys2[1], 23.2, 23.4, color="#111827", stroke_width=4.2)
    rx += 28
    sb.add_stroke("f_sub1_y", make_1(rx, y0 + 30, s=0.55)[0], 23.4, 23.7, color="#111827", stroke_width=3.6)
    rx += 22

    # Audio: "whole square" [23.92s - 24.66s]
    sb.add_stroke("f_p2_c", make_paren_close(rx, y0 + 20, s=1.1, h=45)[0], 23.8, 24.1, color="#111827", stroke_width=4.2)
    rx += 20
    sb.add_stroke("f_exp2", make_2(rx, y0 + 6, s=0.6)[0], 24.1, 24.7, color="#111827", stroke_width=3.8)

    # ----------------------------------------------------
    # STAGE 3: Substitution of Values
    # Audio: "doing this calculation, we will get x 2 as 4" [30.56s - 34.90s]
    x1, y1 = 440, 385
    eq2 = make_equals(x1, y1 + 25, s=1.1)
    sb.add_stroke("s2_eq_1", eq2[0], 31.0, 31.5, color="#111827", stroke_width=4.5)
    sb.add_stroke("s2_eq_2", eq2[1], 31.5, 32.0, color="#111827", stroke_width=4.5)

    rad2 = make_radical(x1 + 45, y1 - 15, width=490, height=85, s=1.1)
    sb.add_stroke("s2_rad_tick", rad2[0], 32.2, 33.0, color="#111827", stroke_width=4.5)
    sb.add_stroke("s2_rad_bar", rad2[1], 33.0, 34.2, color="#111827", stroke_width=4.5)

    # Audio: "and we will write as 4 minus 1 whole square" [35.52s - 39.08s]
    # (4 - 1)^2
    sx = x1 + 95
    sb.add_stroke("s2_p1_o", make_paren_open(sx, y1 + 20, s=1.1, h=45)[0], 35.6, 36.0, color="#111827", stroke_width=4.2)
    sx += 24
    f4 = make_4(sx, y1 + 16, s=1.0)
    # Audio: "4" [36.58s - 36.96s]
    sb.add_stroke("s2_4_a", f4[0], 36.4, 36.8, color="#111827", stroke_width=4.2)
    sb.add_stroke("s2_4_b", f4[1], 36.8, 37.1, color="#111827", stroke_width=4.2)
    sx += 32
    # Audio: "minus" [36.96s - 37.42s]
    sb.add_stroke("s2_min1", make_minus(sx, y1 + 22, s=1.1)[0], 37.1, 37.4, color="#111827", stroke_width=4.2)
    sx += 32
    # Audio: "1" [37.42s - 38.30s]
    sb.add_stroke("s2_1", make_1(sx, y1 + 16, s=1.0)[0], 37.5, 38.2, color="#111827", stroke_width=4.2)
    sx += 24
    # Audio: "whole square" [38.30s - 39.08s]
    sb.add_stroke("s2_p1_c", make_paren_close(sx, y1 + 20, s=1.1, h=45)[0], 38.3, 38.6, color="#111827", stroke_width=4.2)
    sx += 20
    sb.add_stroke("s2_exp1", make_2(sx, y1 + 6, s=0.6)[0], 38.6, 39.2, color="#111827", stroke_width=3.8)
    sx += 38

    # Audio: "plus" [39.58s - 39.88s]
    pls2 = make_plus(sx, y1 + 20, s=1.1)
    sb.add_stroke("s2_plus_h", pls2[0], 39.6, 40.0, color="#111827", stroke_width=4.2)
    sb.add_stroke("s2_plus_v", pls2[1], 40.0, 40.4, color="#111827", stroke_width=4.2)
    sx += 38

    # Audio: "y 2 is 6. So, we will write as 6 minus 2 whole square" [39.88s - 44.78s]
    sb.add_stroke("s2_p2_o", make_paren_open(sx, y1 + 20, s=1.1, h=45)[0], 41.8, 42.4, color="#111827", stroke_width=4.2)
    sx += 24
    # Audio: "6" [42.66s - 43.00s]
    sb.add_stroke("s2_6", make_6(sx, y1 + 16, s=1.0)[0], 42.5, 43.1, color="#111827", stroke_width=4.2)
    sx += 30
    # Audio: "minus" [43.00s - 43.44s]
    sb.add_stroke("s2_min2", make_minus(sx, y1 + 22, s=1.1)[0], 43.1, 43.5, color="#111827", stroke_width=4.2)
    sx += 32
    # Audio: "2" [43.44s - 44.14s]
    sb.add_stroke("s2_2", make_2(sx, y1 + 16, s=1.0)[0], 43.5, 44.1, color="#111827", stroke_width=4.2)
    sx += 28
    # Audio: "whole square" [44.14s - 44.78s]
    sb.add_stroke("s2_p2_c", make_paren_close(sx, y1 + 20, s=1.1, h=45)[0], 44.2, 44.5, color="#111827", stroke_width=4.2)
    sx += 20
    sb.add_stroke("s2_exp2", make_2(sx, y1 + 6, s=0.6)[0], 44.5, 45.1, color="#111827", stroke_width=3.8)

    # ----------------------------------------------------
    # STAGE 4: Simplifying Squares: sqrt(3^2 + 4^2)
    # Audio: "So, d comes out to be" [44.78s - 46.76s]
    x2, y2 = 440, 525
    eq3 = make_equals(x2, y2 + 25, s=1.1)
    sb.add_stroke("s3_eq_1", eq3[0], 45.8, 46.3, color="#111827", stroke_width=4.5)
    sb.add_stroke("s3_eq_2", eq3[1], 46.3, 46.7, color="#111827", stroke_width=4.5)

    # Audio: "under root of" [46.76s - 48.22s]
    rad3 = make_radical(x2 + 45, y2 - 15, width=280, height=85, s=1.1)
    sb.add_stroke("s3_rad_tick", rad3[0], 46.8, 47.4, color="#111827", stroke_width=4.5)
    sb.add_stroke("s3_rad_bar", rad3[1], 47.4, 48.2, color="#111827", stroke_width=4.5)

    # Audio: "three square" [48.22s - 49.48s]
    s3x = x2 + 95
    sb.add_stroke("s3_3", make_3(s3x, y2 + 16, s=1.0)[0], 48.2, 49.0, color="#111827", stroke_width=4.2)
    s3x += 28
    sb.add_stroke("s3_exp1", make_2(s3x, y2 + 6, s=0.6)[0], 49.0, 49.5, color="#111827", stroke_width=3.8)
    s3x += 38

    # Audio: "plus" [49.48s - 50.20s]
    pls3 = make_plus(s3x, y2 + 20, s=1.1)
    sb.add_stroke("s3_plus_h", pls3[0], 49.6, 50.0, color="#111827", stroke_width=4.2)
    sb.add_stroke("s3_plus_v", pls3[1], 50.0, 50.3, color="#111827", stroke_width=4.2)
    s3x += 38

    # Audio: "4 square" [50.20s - 51.70s]
    f4_3 = make_4(s3x, y2 + 16, s=1.0)
    sb.add_stroke("s3_4_a", f4_3[0], 50.4, 50.8, color="#111827", stroke_width=4.2)
    sb.add_stroke("s3_4_b", f4_3[1], 50.8, 51.2, color="#111827", stroke_width=4.2)
    s3x += 32
    sb.add_stroke("s3_exp2", make_2(s3x, y2 + 6, s=0.6)[0], 51.2, 51.7, color="#111827", stroke_width=3.8)

    # ----------------------------------------------------
    # STAGE 5: Computing 9 + 16 = 25
    # Audio: "which will be equal to" [52.24s - 53.42s]
    x3, y3 = 440, 665
    eq4 = make_equals(x3, y3 + 25, s=1.1)
    sb.add_stroke("s4_eq_1", eq4[0], 52.6, 53.0, color="#111827", stroke_width=4.5)
    sb.add_stroke("s4_eq_2", eq4[1], 53.0, 53.4, color="#111827", stroke_width=4.5)

    # Audio: "under root of" [53.42s - 54.64s]
    rad4 = make_radical(x3 + 45, y3 - 15, width=220, height=85, s=1.1)
    sb.add_stroke("s4_rad1_tick", rad4[0], 53.4, 54.0, color="#111827", stroke_width=4.5)
    sb.add_stroke("s4_rad1_bar", rad4[1], 54.0, 54.6, color="#111827", stroke_width=4.5)

    # Audio: "9" [54.64s - 55.10s]
    s4x = x3 + 95
    sb.add_stroke("s4_9", make_9(s4x, y3 + 16, s=1.0)[0], 54.6, 55.1, color="#111827", stroke_width=4.2)
    s4x += 30
    # Audio: "plus" [55.10s - 55.78s]
    pls4 = make_plus(s4x, y3 + 20, s=1.1)
    sb.add_stroke("s4_plus_h", pls4[0], 55.2, 55.5, color="#111827", stroke_width=4.2)
    sb.add_stroke("s4_plus_v", pls4[1], 55.5, 55.8, color="#111827", stroke_width=4.2)
    s4x += 36
    # Audio: "16" [55.78s - 56.54s]
    sb.add_stroke("s4_1", make_1(s4x, y3 + 16, s=1.0)[0], 55.8, 56.2, color="#111827", stroke_width=4.2)
    s4x += 22
    sb.add_stroke("s4_6", make_6(s4x, y3 + 16, s=1.0)[0], 56.2, 56.7, color="#111827", stroke_width=4.2)
    s4x += 50

    # Audio: "which comes out to be" [56.92s - 58.26s]
    eq5 = make_equals(s4x, y3 + 25, s=1.1)
    sb.add_stroke("s4_eq2_1", eq5[0], 57.1, 57.5, color="#111827", stroke_width=4.5)
    sb.add_stroke("s4_eq2_2", eq5[1], 57.5, 57.9, color="#111827", stroke_width=4.5)
    s4x += 45

    # Audio: "under root 25" [58.26s - 59.44s]
    rad5 = make_radical(s4x, y3 - 15, width=130, height=85, s=1.1)
    sb.add_stroke("s4_rad2_tick", rad5[0], 57.9, 58.4, color="#111827", stroke_width=4.5)
    sb.add_stroke("s4_rad2_bar", rad5[1], 58.4, 58.8, color="#111827", stroke_width=4.5)
    s4x += 48
    sb.add_stroke("s4_25_2", make_2(s4x, y3 + 16, s=1.0)[0], 58.8, 59.2, color="#111827", stroke_width=4.2)
    s4x += 28
    sb.add_stroke("s4_25_5", make_5(s4x, y3 + 16, s=1.0)[0], 59.2, 59.7, color="#111827", stroke_width=4.2)

    # ----------------------------------------------------
    # STAGE 6: Final Answer & Box & Option (C)
    # Audio: "So, the answer will be d is equal to 5 units" [60.02s - 64.26s]
    x4, y4 = 440, 805
    # Audio: "d" [61.30s - 61.52s]
    d2_strokes = make_d(x4, y4 + 15, s=1.1)
    sb.add_stroke("s5_d_loop", d2_strokes[0], 61.3, 61.7, color="#111827", stroke_width=4.5)
    sb.add_stroke("s5_d_stem", d2_strokes[1], 61.7, 62.1, color="#111827", stroke_width=4.5)
    x4 += 55
    # Audio: "is equal to" [61.52s - 62.94s]
    eq6 = make_equals(x4, y4 + 25, s=1.1)
    sb.add_stroke("s5_eq_1", eq6[0], 62.2, 62.5, color="#111827", stroke_width=4.5)
    sb.add_stroke("s5_eq_2", eq6[1], 62.5, 62.8, color="#111827", stroke_width=4.5)
    x4 += 45
    # Audio: "5" [62.94s - 63.58s]
    sb.add_stroke("s5_5", make_5(x4, y4 + 16, s=1.2)[0], 62.9, 63.6, color="#111827", stroke_width=4.8)
    x4 += 40
    # Audio: "units" [63.58s - 64.26s]
    sb.add_stroke("s5_u", [(x4, y4 + 24), (x4, y4 + 40), (x4 + 16, y4 + 40), (x4 + 16, y4 + 24)], 63.6, 63.9, color="#111827", stroke_width=3.8)
    x4 += 24
    sb.add_stroke("s5_n", [(x4, y4 + 40), (x4, y4 + 24), (x4 + 14, y4 + 24), (x4 + 14, y4 + 40)], 63.9, 64.2, color="#111827", stroke_width=3.8)
    x4 += 22
    sb.add_stroke("s5_i_stem", [(x4, y4 + 24), (x4, y4 + 40)], 64.2, 64.4, color="#111827", stroke_width=3.8)
    sb.add_stroke("s5_i_dot", [(x4, y4 + 16), (x4 + 1, y4 + 17)], 64.4, 64.6, color="#111827", stroke_width=4.2)
    x4 += 14
    sb.add_stroke("s5_t_stem", [(x4 + 6, y4 + 16), (x4 + 6, y4 + 40), (x4 + 12, y4 + 40)], 64.6, 64.8, color="#111827", stroke_width=3.8)
    sb.add_stroke("s5_t_bar", [(x4, y4 + 24), (x4 + 14, y4 + 24)], 64.8, 65.0, color="#111827", stroke_width=3.8)
    x4 += 22
    sb.add_stroke("s5_s", [(x4 + 12, y4 + 26), (x4 + 4, y4 + 26), (x4 + 4, y4 + 32), (x4 + 14, y4 + 34), (x4 + 14, y4 + 40), (x4 + 2, y4 + 40)], 65.0, 65.3, color="#111827", stroke_width=3.8)

    # Rectangle Box around d = 5 units [65.0s - 66.0s]
    bx0, by0, bx1, by1 = 410, 785, 700, 870
    sb.add_stroke("box_top", [(bx0, by0), (bx1, by0)], 65.2, 65.5, color="#024148", stroke_width=4.5)
    sb.add_stroke("box_right", [(bx1, by0), (bx1, by1)], 65.5, 65.8, color="#024148", stroke_width=4.5)
    sb.add_stroke("box_bottom", [(bx1, by1), (bx0, by1)], 65.8, 66.1, color="#024148", stroke_width=4.5)
    sb.add_stroke("box_left", [(bx0, by1), (bx0, by0)], 66.1, 66.4, color="#024148", stroke_width=4.5)

    # Audio: "So, option number c will be the answer" [65.34s - 68.40s]
    # Highlight / Oval around Option (C) 5 units [starts at 66.0s right when teacher says "option number c"]
    ox, oy, orx, ory = 88, 375, 78, 28
    oval_pts = []
    for deg in range(0, 380, 15):
        rad = math.radians(deg)
        oval_pts.append((ox + orx*math.cos(rad), oy + ory*math.sin(rad)))
    sb.add_stroke("opt_c_circle", oval_pts, 66.2, 67.8, color="#D92D20", stroke_width=4.0, tag="highlight_option_c")

    # Checkmark next to Option C [67.8s - 68.6s]
    sb.add_stroke("opt_c_check", [(180, 365), (192, 380), (212, 355)], 67.8, 68.6, color="#024148", stroke_width=4.2)

    return sb.strokes

if __name__ == "__main__":
    strokes = build_all_strokes()
    print(f"Generated {len(strokes)} natural handwriting strokes.")
    with open("input_files/strokes.json", "w") as f:
        json.dump(strokes, f, indent=2)
    print("Saved input_files/strokes.json")
