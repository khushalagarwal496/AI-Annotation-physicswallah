import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Play,
  CheckCircle2,
  UploadCloud,
  Mic,
  PenTool,
  Download,
  Brain,
  Video,
  Clock,
  Zap,
  Layers,
  ChevronRight,
  ShieldCheck,
  Star
} from 'lucide-react';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';

export const LandingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'preview' | 'sync'>('preview');

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        {/* Soft background decor */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-lavender/70 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute top-1/3 left-10 w-72 h-72 bg-yellow-100/50 rounded-full blur-2xl -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Top Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-lavender border border-purple-200 text-brand-purple text-xs font-bold tracking-wide shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-brand-yellow" />
                <span>Next-Gen EdTech for Teachers & Coaching Institutes</span>
              </div>

              {/* Headline */}
              <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-brand-textPrimary leading-[1.15]">
                Turn Teacher Voice into{' '}
                <span className="text-brand-purple underline decoration-brand-yellow decoration-4 underline-offset-6">
                  Handwritten Teaching Videos
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-brand-textSecondary max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Upload a question image and teacher narration. Let AI understand the explanation and create synchronized handwritten educational videos automatically.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link to="/create" className="w-full sm:w-auto">
                  <PrimaryButton
                    variant="primary"
                    size="lg"
                    icon={<ArrowRight className="w-5 h-5 text-brand-yellow" />}
                    iconPosition="right"
                    className="w-full sm:w-auto"
                  >
                    Create Your First Video
                  </PrimaryButton>
                </Link>

                <a href="#how-it-works" className="w-full sm:w-auto">
                  <PrimaryButton
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Explore How It Works
                  </PrimaryButton>
                </a>
              </div>

              {/* Three Trust Highlights */}
              <div className="pt-6 border-t border-brand-border/80 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center justify-center lg:justify-start gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-purple-100 text-brand-purple flex items-center justify-center flex-shrink-0">
                    <Brain className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-brand-textPrimary">AI-Powered Annotation</p>
                    <p className="text-[11px] text-brand-textSecondary">Formula OCR & Logic</p>
                  </div>
                </div>

                <div className="flex items-center justify-center lg:justify-start gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-yellow-100 text-yellow-800 flex items-center justify-center flex-shrink-0">
                    <Mic className="w-4 h-4 text-brand-purple" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-brand-textPrimary">Voice-Synchronized</p>
                    <p className="text-[11px] text-brand-textSecondary">Precise Cadence Timing</p>
                  </div>
                </div>

                <div className="flex items-center justify-center lg:justify-start gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                    <Video className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-brand-textPrimary">Export-Ready Videos</p>
                    <p className="text-[11px] text-brand-textSecondary">1080p MP4 Format</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Product Preview Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Floating badge */}
                <div className="absolute -top-4 -right-2 sm:right-4 z-20 bg-white border border-brand-border px-3 py-1.5 rounded-full shadow-card flex items-center gap-1.5 text-xs font-bold text-brand-purple">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Real-time Whiteboard Engine</span>
                </div>

                {/* Whiteboard Frame Preview */}
                <div className="bg-white rounded-pw-lg border-2 border-brand-purple/30 shadow-soft-purple p-4 sm:p-5 relative overflow-hidden">
                  {/* Top Mock Window Bar */}
                  <div className="flex items-center justify-between border-b border-brand-border pb-3 mb-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-emerald-400" />
                      <span className="ml-2 text-xs font-mono font-semibold text-brand-textSecondary">
                        Physics_Projectile_Sol.mp4
                      </span>
                    </div>
                    <span className="text-[10px] bg-brand-yellow font-extrabold px-2 py-0.5 rounded text-brand-textPrimary">
                      SYNCHRONIZED
                    </span>
                  </div>

                  {/* Question Sheet with Handwritten Equations */}
                  <div className="bg-slate-50 border border-slate-200 rounded-pw-sm p-4 space-y-3">
                    <div className="text-xs font-bold text-brand-textPrimary">
                      <span className="bg-purple-100 text-brand-purple px-1.5 py-0.5 rounded mr-1.5 text-[10px]">
                        QUESTION
                      </span>
                      A body is projected with initial speed u = 40 m/s at 30° to horizontal. Find max height.
                    </div>

                    {/* Progressive handwritten mathematical notes */}
                    <div className="space-y-2 pt-2 border-t border-slate-200">
                      <div className="p-2 rounded bg-white border border-purple-100 shadow-xs">
                        <span className="text-[10px] font-mono font-bold text-brand-purple">
                          [00:03s Spoken Word Sync]
                        </span>
                        <div className="font-handwriting text-lg text-brand-textPrimary font-bold leading-tight">
                          u_y = u · sin(30°) = 40 × (1/2) = 20 m/s
                        </div>
                      </div>

                      <div className="p-2 rounded bg-white border border-purple-100 shadow-xs">
                        <span className="text-[10px] font-mono font-bold text-brand-purple">
                          [00:12s Teacher Explanation]
                        </span>
                        <div className="font-handwriting text-lg text-brand-textPrimary font-bold leading-tight">
                          H_max = (u_y)² / (2g) = 400 / 20 = 20 meters
                        </div>
                      </div>

                      {/* Boxed answer */}
                      <div className="p-2 rounded bg-emerald-50 border border-emerald-300 font-handwriting text-lg text-emerald-900 font-extrabold flex items-center justify-between">
                        <span>✓ Final Answer: H_max = 20 m</span>
                        <span className="text-xs font-sans font-bold bg-emerald-200 text-emerald-800 px-2 py-0.5 rounded">
                          Option (B)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Audio wave preview indicator */}
                  <div className="mt-3 pt-3 border-t border-brand-border flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-brand-purple text-white flex items-center justify-center">
                        <Mic className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex gap-0.5 items-center h-4">
                        {[12, 18, 8, 22, 14, 24, 16, 10, 20, 14, 6].map((h, i) => (
                          <div
                            key={i}
                            className="w-1 bg-brand-purple rounded-full"
                            style={{ height: `${h}px` }}
                          />
                        ))}
                      </div>
                    </div>
                    <Link
                      to="/editor/proj-1"
                      className="text-xs font-bold text-brand-purple hover:underline flex items-center gap-1"
                    >
                      Open Live Demo <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-brand-purple uppercase tracking-wider bg-brand-lavender px-3 py-1 rounded-full">
              Seamless 4-Step Pipeline
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-brand-textPrimary">
              How AI Annotation Studio Works
            </h2>
            <p className="text-sm sm:text-base text-brand-textSecondary">
              From raw audio voice note to professional whiteboard video in less than 2 minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="p-6 rounded-pw bg-brand-bg border border-brand-border hover:border-brand-purple hover:shadow-card transition-all duration-200 relative group">
              <div className="w-12 h-12 rounded-pw bg-brand-lavender text-brand-purple flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <UploadCloud className="w-6 h-6" />
              </div>
              <span className="text-xs font-extrabold text-brand-purple bg-purple-100 px-2.5 py-0.5 rounded-full inline-block mb-2">
                STEP 1
              </span>
              <h3 className="font-heading font-bold text-lg text-brand-textPrimary mb-2">
                Upload Question
              </h3>
              <p className="text-xs sm:text-sm text-brand-textSecondary leading-relaxed">
                Upload an image or PDF containing the question. Supports scanned book photos, JEE papers, and worksheets.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-pw bg-brand-bg border border-brand-border hover:border-brand-purple hover:shadow-card transition-all duration-200 relative group">
              <div className="w-12 h-12 rounded-pw bg-yellow-100 text-brand-textPrimary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Mic className="w-6 h-6 text-brand-purple" />
              </div>
              <span className="text-xs font-extrabold text-brand-purple bg-purple-100 px-2.5 py-0.5 rounded-full inline-block mb-2">
                STEP 2
              </span>
              <h3 className="font-heading font-bold text-lg text-brand-textPrimary mb-2">
                Add Teacher Audio
              </h3>
              <p className="text-xs sm:text-sm text-brand-textSecondary leading-relaxed">
                Upload the teacher's explanation voice note (MP3, WAV, M4A). Speak naturally without rushing or scripting.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-pw bg-brand-bg border border-brand-border hover:border-brand-purple hover:shadow-card transition-all duration-200 relative group">
              <div className="w-12 h-12 rounded-pw bg-purple-100 text-brand-purple flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Brain className="w-6 h-6" />
              </div>
              <span className="text-xs font-extrabold text-brand-purple bg-purple-100 px-2.5 py-0.5 rounded-full inline-block mb-2">
                STEP 3
              </span>
              <h3 className="font-heading font-bold text-lg text-brand-textPrimary mb-2">
                AI Generates Annotations
              </h3>
              <p className="text-xs sm:text-sm text-brand-textSecondary leading-relaxed">
                AI transcribes voice, detects equations, and synthesizes handwritten strokes timed to teacher vocal cadence.
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-6 rounded-pw bg-brand-bg border border-brand-border hover:border-brand-purple hover:shadow-card transition-all duration-200 relative group">
              <div className="w-12 h-12 rounded-pw bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Download className="w-6 h-6" />
              </div>
              <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full inline-block mb-2">
                STEP 4
              </span>
              <h3 className="font-heading font-bold text-lg text-brand-textPrimary mb-2">
                Export Video
              </h3>
              <p className="text-xs sm:text-sm text-brand-textSecondary leading-relaxed">
                Preview your synchronized video in the interactive editor and download a crisp 1080p MP4 ready for student distribution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-brand-purple uppercase tracking-wider bg-brand-lavender px-3 py-1 rounded-full">
              Engineered for Education
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-brand-textPrimary">
              Every Tool Built for India's Best Teachers
            </h2>
            <p className="text-sm sm:text-base text-brand-textSecondary">
              Everything required to generate world-class whiteboard video solutions at scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-pw bg-white border border-brand-border shadow-card hover:border-brand-purple/50 transition-all space-y-3">
              <div className="w-10 h-10 rounded-pw-sm bg-brand-lavender text-brand-purple flex items-center justify-center">
                <Mic className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-base text-brand-textPrimary">
                AI Audio Understanding
              </h3>
              <p className="text-xs sm:text-sm text-brand-textSecondary leading-relaxed">
                Advanced bilingual Whisper engine comprehends Indian accents, Hindi-English mixing (Hinglish), and technical mathematical terminology effortlessly.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-pw bg-white border border-brand-border shadow-card hover:border-brand-purple/50 transition-all space-y-3">
              <div className="w-10 h-10 rounded-pw-sm bg-purple-100 text-brand-purple flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-base text-brand-textPrimary">
                Question Image Analysis
              </h3>
              <p className="text-xs sm:text-sm text-brand-textSecondary leading-relaxed">
                Multi-modal OCR isolates given values, variables, and diagrams, creating clean coordinate bounding boxes for progressive underlines and pointers.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-pw bg-white border border-brand-border shadow-card hover:border-brand-purple/50 transition-all space-y-3">
              <div className="w-10 h-10 rounded-pw-sm bg-yellow-100 text-brand-textPrimary flex items-center justify-center">
                <PenTool className="w-5 h-5 text-brand-purple" />
              </div>
              <h3 className="font-heading font-bold text-base text-brand-textPrimary">
                Natural Handwriting Animation
              </h3>
              <p className="text-xs sm:text-sm text-brand-textSecondary leading-relaxed">
                Simulates organic pen pressure, stroke speed variations, and curve curvature, replicating the warmth of a real teacher at a whiteboard.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-pw bg-white border border-brand-border shadow-card hover:border-brand-purple/50 transition-all space-y-3">
              <div className="w-10 h-10 rounded-pw-sm bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-base text-brand-textPrimary">
                Voice Synchronization
              </h3>
              <p className="text-xs sm:text-sm text-brand-textSecondary leading-relaxed">
                Strokes begin exactly as the teacher enunciates equations and pause during verbal explanations, preventing visual overwhelm for students.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-pw bg-white border border-brand-border shadow-card hover:border-brand-purple/50 transition-all space-y-3">
              <div className="w-10 h-10 rounded-pw-sm bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <Brain className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-base text-brand-textPrimary">
                Automatic Mathematical Steps
              </h3>
              <p className="text-xs sm:text-sm text-brand-textSecondary leading-relaxed">
                Structures complex derivations into pedagogical milestones: Given Data → Formula → Algebraic Substitution → Boxed Final Answer.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-pw bg-white border border-brand-border shadow-card hover:border-brand-purple/50 transition-all space-y-3">
              <div className="w-10 h-10 rounded-pw-sm bg-rose-100 text-rose-700 flex items-center justify-center">
                <Download className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-base text-brand-textPrimary">
                MP4 Video Export
              </h3>
              <p className="text-xs sm:text-sm text-brand-textSecondary leading-relaxed">
                Exports optimized H.264 MP4 videos in 720p or 1080p, perfectly compressed for WhatsApp sharing, YouTube playlists, or proprietary LMS apps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-bold text-brand-purple uppercase tracking-wider bg-brand-lavender px-3 py-1 rounded-full">
                Why Top Coaching Faculties Choose Us
              </span>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-textPrimary leading-tight">
                Designed to Help Teachers Teach, Not Edit Videos
              </h2>
              <p className="text-base text-brand-textSecondary leading-relaxed">
                Traditional video creation requires expensive digital tablets, video editing software like Premiere Pro, and hours of post-production. We replace all of that with a 30-second voice note.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-sm text-brand-textPrimary">
                      Saves 90% of Teacher Preparation Time
                    </h4>
                    <p className="text-xs text-brand-textSecondary">
                      Record an audio note while solving the problem in your head; the AI handles all formatting, handwriting, and timeline sync.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-sm text-brand-textPrimary">
                      Creates Natural Educational Explanations
                    </h4>
                    <p className="text-xs text-brand-textSecondary">
                      Students learn significantly better when steps appear progressively rather than confronting a pre-typed block of text.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-sm text-brand-textPrimary">
                      Maintains Original Teacher Voice Narration
                    </h4>
                    <p className="text-xs text-brand-textSecondary">
                      No synthetic robotic voices. The teacher's authentic voice, emotional emphasis, and mentorship shine through.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-sm text-brand-textPrimary">
                      Supports Mathematical Equations and Diagrams
                    </h4>
                    <p className="text-xs text-brand-textSecondary">
                      Robust rendering of fractions, radicals, integral calculus, kinematics equations, and vector annotations.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial / Metric Card */}
            <div className="bg-brand-lavender/50 border border-purple-200 rounded-pw-lg p-8 space-y-6">
              <div className="flex items-center gap-1 text-brand-yellow">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <blockquote className="font-heading font-bold text-lg sm:text-xl text-brand-textPrimary leading-snug">
                "In Kota and across online batches, doubt-solving video creation was our biggest bottleneck. AI Annotation Studio allows our faculty to produce 40 video solutions per day instead of 4!"
              </blockquote>
              <div className="flex items-center gap-4 pt-4 border-t border-purple-200">
                <div className="w-12 h-12 rounded-full bg-brand-purple text-white flex items-center justify-center font-heading font-bold text-base shadow-sm">
                  RK
                </div>
                <div>
                  <p className="font-heading font-bold text-sm text-brand-textPrimary">
                    Rajesh Kumar Verma
                  </p>
                  <p className="text-xs text-brand-textSecondary">
                    Senior Physics Educator • 12+ Years JEE Mentorship
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-16 bg-brand-purple text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white">
            Start Creating Automated Teaching Videos Today
          </h2>
          <p className="text-purple-100 text-sm sm:text-base max-w-2xl mx-auto">
            Experience the future of Indian EdTech video production. Upload a question, speak your solution, and let AI do the writing.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/create">
              <PrimaryButton
                variant="yellow"
                size="lg"
                icon={<Sparkles className="w-5 h-5 text-brand-textPrimary" />}
              >
                Launch Creation Studio
              </PrimaryButton>
            </Link>
            <Link to="/dashboard" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto inline-flex items-center justify-center font-heading font-extrabold text-base px-6 py-3.5 rounded-pw-lg bg-white text-brand-purple hover:bg-purple-50 shadow-md transition-all active:scale-[0.98]">
                Open Faculty Dashboard
              </button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
