import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Sparkles,
  Eye,
  EyeOff,
  Lock,
  Mail,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Video,
  PenTool,
  Layers,
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Navbar } from '../components/common/Navbar';
import { PrimaryButton } from '../components/common/PrimaryButton';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSubmitted, setForgotSubmitted] = useState(false);

  // Field validation
  const [touched, setTouched] = useState({ email: false, password: false });

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isPasswordValid = password.length >= 6;

  const emailError =
    touched.email && (!email.trim() ? 'Email is required' : !isEmailValid ? 'Please enter a valid email address' : null);
  const passwordError =
    touched.password && (!password ? 'Password is required' : !isPasswordValid ? 'Password must be at least 6 characters' : null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, password: true });

    if (!email.trim() || !isEmailValid || !password || !isPasswordValid) {
      setErrorMsg('Please enter valid educator credentials.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMsg(null);
      const res = await login(email.trim(), password, rememberMe);
      if (res.success) {
        navigate('/dashboard');
      } else {
        setErrorMsg(res.error || 'Login failed. Please check your credentials.');
      }
    } catch {
      setErrorMsg('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Quick 1-click Demo Fill
  const handleQuickDemoFill = (roleEmail = 'alok.sharma@pw.live') => {
    setEmail(roleEmail);
    setPassword('physics2026');
    setTouched({ email: true, password: true });
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-10">
        <div className="max-w-5xl w-full bg-white rounded-pw border border-brand-border shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
          {/* Left Section: Platform Identity, Pedagogy Benefits & Studio Visual */}
          <div className="lg:col-span-5 bg-gradient-to-br from-brand-purple via-indigo-900 to-slate-900 text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              {/* Brand Header */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-white flex items-center justify-center p-0.5 shadow-soft-purple">
                  <img src="/pw_logo.png" alt="Physics Wallah Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-heading font-extrabold text-lg text-white">AI Annotation</span>
                    <span className="bg-brand-yellow text-brand-textPrimary text-[10px] font-extrabold px-1.5 py-0.2 rounded">
                      STUDIO
                    </span>
                  </div>
                  <p className="text-[11px] text-purple-200">PW Voice-to-Whiteboard Engine</p>
                </div>
              </div>

              {/* Main Slogan */}
              <div className="space-y-2 pt-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-yellow bg-white/10 px-2.5 py-1 rounded-full inline-block">
                  Teacher Portal
                </span>
                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl leading-snug text-white">
                  Your Teaching. <br />
                  Your Voice. <br />
                  Your Digital Classroom.
                </h1>
                <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed pt-1">
                  Transform raw teacher audio into synchronized, handwritten digital whiteboard videos without writing on paper or manual editing.
                </p>
              </div>

              {/* 3 Key Benefits */}
              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-pw-sm bg-white/10 flex items-center justify-center flex-shrink-0 text-brand-yellow mt-0.5">
                    <PenTool className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold text-white">Turn voice narration into handwriting</h2>
                    <p className="text-[11px] text-purple-200 leading-tight">
                      Mathematical equations animate in real-time cadence with your spoken words.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-pw-sm bg-white/10 flex items-center justify-center flex-shrink-0 text-emerald-400 mt-0.5">
                    <Video className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold text-white">Create synchronized educational videos</h2>
                    <p className="text-[11px] text-purple-200 leading-tight">
                      Export 1080p Full HD video solutions for YouTube, apps, or classroom whiteboards.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-pw-sm bg-white/10 flex items-center justify-center flex-shrink-0 text-amber-300 mt-0.5">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold text-white">Organize and manage teaching content</h2>
                    <p className="text-[11px] text-purple-200 leading-tight">
                      Track student problem sets, JEE/NEET syllabi, and export timelines in one hub.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Studio Preview Widget in Left Panel */}
            <div className="relative z-10 pt-6">
              <div className="p-3.5 rounded-pw bg-black/40 border border-white/10 backdrop-blur-md space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-mono text-purple-100 font-bold">d = √[(4-1)² + (6-2)²] = 5</span>
                  </div>
                  <span className="text-[10px] text-emerald-300 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/30 font-semibold">
                    Voice-Synced
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-purple-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-yellow" />
                  <span>Verified Indian EdTech Educator IP Protection</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section: Split-Screen Authentication Form */}
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6">
            <div>
              {/* Header Title */}
              <div className="space-y-1 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-purple uppercase tracking-wider bg-purple-50 px-2.5 py-1 rounded">
                    Educator Access
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Demo Mode Active
                  </span>
                </div>
                <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-textPrimary pt-2">
                  Welcome Back
                </h2>
                <p className="text-xs sm:text-sm text-brand-textSecondary">
                  Sign in with your faculty credentials to manage your AI teaching whiteboard projects.
                </p>
              </div>

              {/* Quick Demo Sign-in Pill for Frictionless Review */}
              <div className="p-3 rounded-pw-sm bg-purple-50/70 border border-purple-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-6">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-brand-purple flex-shrink-0" />
                  <span className="text-xs text-brand-textPrimary font-medium">
                    Testing the prototype? Quick fill faculty demo credentials:
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleQuickDemoFill()}
                  className="text-xs font-bold text-brand-purple bg-white hover:bg-brand-lavender border border-purple-300 px-2.5 py-1 rounded shadow-2xs transition-colors self-start sm:self-auto whitespace-nowrap"
                >
                  ⚡ Auto-Fill Faculty Demo
                </button>
              </div>

              {/* Error Banner */}
              {errorMsg && (
                <div className="mb-4 p-3 rounded-pw-sm bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email Address */}
                <div>
                  <label className="block text-xs font-bold text-brand-textPrimary mb-1.5" htmlFor="login-email">
                    Professional Email Address <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="login-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                      placeholder="e.g. alok.sharma@pw.live or teacher@institute.org"
                      className={`w-full text-xs sm:text-sm pl-10 pr-3.5 py-2.5 rounded-pw-sm border transition-colors focus:outline-none ${
                        emailError
                          ? 'border-rose-400 focus:border-rose-500 focus:ring-1 focus:ring-rose-400'
                          : 'border-brand-border focus:border-brand-purple focus:ring-1 focus:ring-brand-purple'
                      }`}
                      autoComplete="email"
                    />
                  </div>
                  {emailError && <p className="text-[11px] text-rose-600 font-medium mt-1">{emailError}</p>}
                </div>

                {/* Password with Show/Hide Toggle */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-brand-textPrimary" htmlFor="login-password">
                      Password <span className="text-rose-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowForgotModal(true)}
                      className="text-xs font-semibold text-brand-purple hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
                      placeholder="Enter your account password (min 6 chars)"
                      className={`w-full text-xs sm:text-sm pl-10 pr-10 py-2.5 rounded-pw-sm border transition-colors focus:outline-none ${
                        passwordError
                          ? 'border-rose-400 focus:border-rose-500 focus:ring-1 focus:ring-rose-400'
                          : 'border-brand-border focus:border-brand-purple focus:ring-1 focus:ring-brand-purple'
                      }`}
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {passwordError && <p className="text-[11px] text-rose-600 font-medium mt-1">{passwordError}</p>}
                </div>

                {/* Remember Me */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 text-brand-purple rounded border-brand-border focus:ring-brand-purple"
                    />
                    <span className="text-xs text-brand-textSecondary font-medium">Keep me signed in on this device</span>
                  </label>
                </div>

                {/* Sign In Button */}
                <PrimaryButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full justify-center mt-2"
                  disabled={isSubmitting}
                  isLoading={isSubmitting}
                  icon={<ArrowRight className="w-4 h-4 text-brand-yellow" />}
                  iconPosition="right"
                >
                  {isSubmitting ? 'Verifying Educator...' : 'Sign In to Dashboard'}
                </PrimaryButton>
              </form>

              {/* Alternative Google Sign In (Clear UI Only Indicator) */}
              <div className="relative my-6 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-brand-border" />
                </div>
                <span className="relative bg-white px-3 text-xs text-brand-textSecondary uppercase font-medium tracking-wider">
                  Or
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleQuickDemoFill('google.faculty@pw.live')}
                className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-brand-border rounded-pw-sm bg-white hover:bg-slate-50 transition-colors text-xs sm:text-sm font-semibold text-brand-textPrimary shadow-2xs"
                title="Single Sign-On Demo"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3 0-.8.1-1.6.4-2.3L1.9 7.3C.7 9.7 0 10.8 0 12c0 1.2.7 2.3 1.9 4.7l3.7-1.9z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
                  />
                </svg>
                <span>Continue with Google (Demo Sign-In)</span>
              </button>
            </div>

            {/* Bottom Footer Callout */}
            <div className="pt-4 border-t border-brand-border text-center text-xs text-brand-textSecondary">
              <span>New to AI Annotation Studio? </span>
              <Link to="/register" className="font-bold text-brand-purple hover:underline">
                Create Teacher Account
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Forgot Password Modal (Demo only) */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-pw max-w-md w-full p-6 shadow-xl space-y-4 border border-brand-border">
            <h3 className="font-heading font-extrabold text-lg text-brand-textPrimary">
              Password Reset Assistance
            </h3>
            {!forgotSubmitted ? (
              <div className="space-y-3">
                <p className="text-xs text-brand-textSecondary leading-relaxed">
                  Enter your registered institutional email address. In a connected production environment, a secure password reset link is delivered to your inbox.
                </p>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="e.g. yourname@pw.live"
                  className="w-full text-xs px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
                />
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="px-3 py-1.5 text-xs font-semibold text-brand-textSecondary hover:text-brand-textPrimary"
                  >
                    Cancel
                  </button>
                  <PrimaryButton
                    variant="primary"
                    size="sm"
                    onClick={() => setForgotSubmitted(true)}
                  >
                    Send Reset Link (Demo)
                  </PrimaryButton>
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-center py-2">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-brand-textPrimary">Instructions Sent (Simulated)</h4>
                <p className="text-xs text-brand-textSecondary">
                  In demo mode, you can sign in directly using any test credentials or the 1-click demo button.
                </p>
                <PrimaryButton
                  variant="primary"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    setShowForgotModal(false);
                    setForgotSubmitted(false);
                  }}
                >
                  Return to Sign In
                </PrimaryButton>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
