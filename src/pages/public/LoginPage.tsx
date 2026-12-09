import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { useDemo } from '../../context/DemoContext';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginAsApproved, loginAsPending, loginAsAdmin, loginWithEmail } = useDemo();

  const [email, setEmail] = useState('alexandra@morganinteriorstudio.demo');
  const [password, setPassword] = useState('demo-passphrase');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [forgotMode, setForgotMode] = useState(false);
  const [recoverySent, setRecoverySent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password.trim()) {
      setError('Please enter your professional email and password.');
      return;
    }
    const res = loginWithEmail(email);
    if (!res.ok) {
      setError(res.error ?? 'Invalid demonstration credentials.');
      return;
    }
    navigate('/portal');
  };

  const handleRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    setRecoverySent(true);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-porcelain text-charcoal">
      {/* Left Artwork Panel */}
      <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-screen bg-woodland-deep overflow-hidden">
        <img
          src="/images/hero-interior.jpg"
          alt="Sheffield Design Associates private fine art gallery"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-woodland-deep/85 via-woodland-deep/30 to-woodland-deep/30" />
        <div className="relative z-10 h-full flex flex-col justify-between p-8 sm:p-12 text-porcelain">
          <Link to="/" className="inline-flex flex-col leading-none w-fit">
            <span className="font-serif text-2xl tracking-[0.22em]">SHEFFIELD</span>
            <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-porcelain/75 mt-1">
              DESIGN ASSOCIATES
            </span>
          </Link>

          <div className="max-w-md space-y-3 pt-12">
            <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-bronze">
              PRIVATE PROFESSIONAL PORTAL
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl leading-tight">
              Exclusive access for approved design professionals.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-porcelain/75 leading-relaxed">
              Manage client projects, explore trade privileges, download specification resources,
              and register for curatorial education.
            </p>
          </div>
        </div>
      </div>

      {/* Right Login Panel */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-12 lg:p-16">
        <div className="w-full max-w-md space-y-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.16em] text-stone hover:text-charcoal"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Public Website</span>
          </Link>

          {forgotMode ? (
            <div className="space-y-6">
              <div>
                <p className="editorial-label-bronze mb-2">PASSWORD RECOVERY</p>
                <h1 className="font-serif text-4xl text-charcoal">Reset your password</h1>
              </div>

              {recoverySent ? (
                <div className="bg-gallery border border-limestone p-6 space-y-4">
                  <span className="inline-flex items-center gap-2 text-olive text-sm font-medium">
                    <Check className="w-4 h-4" />
                    Simulated recovery instruction prepared
                  </span>
                  <p className="text-xs text-stone leading-relaxed">
                    In production, a secure time-limited recovery link would be sent via
                    authenticated server infrastructure. No real email is transmitted in this
                    demonstration.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setForgotMode(false);
                      setRecoverySent(false);
                    }}
                  >
                    Back to Sign In
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleRecovery} className="space-y-4">
                  <div>
                    <label className="block editorial-label mb-1.5">Professional Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-gallery border border-limestone px-4 py-3 text-sm"
                    />
                  </div>
                  <Button type="submit" variant="primary" className="w-full">
                    Prepare Recovery Instructions
                  </Button>
                  <button
                    type="button"
                    onClick={() => setForgotMode(false)}
                    className="text-xs text-stone hover:text-charcoal underline"
                  >
                    Return to Sign In
                  </button>
                </form>
              )}
            </div>
          ) : (
            <>
              <div className="space-y-2">
                <p className="editorial-label-bronze">MEMBER ACCESS</p>
                <h1 className="font-serif text-4xl text-charcoal">Professional Sign In</h1>
                <p className="font-sans text-sm text-stone">
                  Enter your credentials or select a demonstration profile below.
                </p>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-900 px-4 py-3 text-xs">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block editorial-label mb-1.5">Professional Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gallery border border-limestone px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label className="block editorial-label mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-gallery border border-limestone px-4 py-3 pr-11 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone hover:text-charcoal"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <label className="inline-flex items-center gap-2 cursor-pointer text-stone">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="accent-olive"
                    />
                    <span>Remember me</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotMode(true)}
                    className="text-olive hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>

                <Button type="submit" variant="primary" size="lg" className="w-full" withArrow>
                  Sign In
                </Button>
              </form>

              {/* Clearly Labeled Demonstration Accounts */}
              <div className="pt-6 border-t border-limestone space-y-3">
                <p className="editorial-label-bronze">QUICK DEMONSTRATION ACCESS</p>
                <div className="grid grid-cols-1 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      loginAsApproved();
                      navigate('/portal');
                    }}
                    className="text-left p-3.5 bg-gallery border border-limestone hover:border-olive transition-colors flex items-center justify-between"
                  >
                    <div>
                      <p className="text-sm font-medium text-charcoal">
                        Alexandra Morgan — Approved Member (35% Trade)
                      </p>
                      <p className="text-xs text-stone">Morgan Interior Studio · Interior Designer</p>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-olive">Enter →</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      loginAsPending();
                      navigate('/portal');
                    }}
                    className="text-left p-3.5 bg-gallery border border-limestone hover:border-bronze transition-colors flex items-center justify-between"
                  >
                    <div>
                      <p className="text-sm font-medium text-charcoal">
                        Jordan Ellis — Pending Applicant
                      </p>
                      <p className="text-xs text-stone">Ellis Design Studio · Restricted Access View</p>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-bronze">Preview →</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      loginAsAdmin();
                      navigate('/demo-admin');
                    }}
                    className="text-left p-3.5 bg-ivory border border-limestone hover:border-charcoal transition-colors flex items-center justify-between"
                  >
                    <div>
                      <p className="text-sm font-medium text-charcoal">
                        Sheffield Administrator — Demo Admin
                      </p>
                      <p className="text-xs text-stone">Review applications, members & resources</p>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-charcoal">Open →</span>
                  </button>
                </div>

                <div className="flex items-start gap-2.5 pt-2 text-[11px] text-stone leading-relaxed">
                  <ShieldAlert className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                  <span>
                    All login states are simulated locally for demonstration purposes. Production
                    authentication, MFA, and role enforcement require server-side implementation.
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
