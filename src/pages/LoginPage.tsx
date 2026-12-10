import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, pendingMfaUser, completeMfa, cancelMfa } = useApp();

  const [email, setEmail] = useState('admin@finsario.demo');
  const [password, setPassword] = useState('Finsario2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [mfaCode, setMfaCode] = useState('');
  const [mfaError, setMfaError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both your email address and password.');
      return;
    }
    const res = login(email, password);
    if (!res.ok) {
      setError(res.error || 'Authentication failed.');
      return;
    }
    if (!res.requiresMfa) {
      navigate('/app');
    }
  };

  const handleMfaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMfaError('');
    if (mfaCode.trim() !== '123456') {
      setMfaError('Please enter the demo verification code 123456.');
      return;
    }
    completeMfa();
    navigate('/app');
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-[#F6F5F0]">
      {/* Left Column */}
      <div className="hidden lg:flex lg:col-span-5 bg-[#29463C] text-[#FFFDF9] p-12 flex-col justify-between">
        <div>
          <Link to="/" className="font-serif-display text-3xl tracking-wide">
            Finsario
          </Link>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#B18B5E] font-semibold mb-3">
            Client &amp; Practice Portal
          </p>
          <h1 className="font-serif-display text-4xl leading-tight mb-4">
            Your financial workspace, all in one place.
          </h1>
          <p className="text-sm text-[#DDE1D9] leading-relaxed max-w-md">
            Access monthly management reports, cash flow visibility, and AI-assisted financial
            commentary across your client portfolio.
          </p>

          <div className="mt-8 p-5 rounded-[12px] bg-[#FFFDF9]/10 border border-[#FFFDF9]/15">
            <div className="flex justify-between text-xs text-[#DDE1D9] mb-2">
              <span>Alder &amp; Finch Group</span>
              <span className="font-mono-num">30 Nov 2026</span>
            </div>
            <p className="font-mono-num text-2xl font-semibold">£248,500</p>
            <p className="text-xs text-[#879A88] mt-1">Monthly Revenue · +8.4% vs prior month</p>
          </div>
        </div>

        <p className="text-xs text-[#879A88]">© 2026 Finsario. Financial clarity, delivered.</p>
      </div>

      {/* Right Column */}
      <div className="lg:col-span-7 flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-20">
        <div className="max-w-md w-full mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#777D75] hover:text-[#252B28] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Finsario
          </Link>

          {pendingMfaUser ? (
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[7px] bg-[#ECEDE6] text-[#29463C] text-xs font-medium mb-4">
                <ShieldCheck className="w-4 h-4" />
                MFA Demonstration (Simulated)
              </div>
              <h2 className="font-serif-display text-3xl text-[#252B28] mb-2">
                Two-step verification
              </h2>
              <p className="text-sm text-[#777D75] mb-6">
                Enter the 6-digit verification code for{' '}
                <span className="font-medium text-[#252B28]">{pendingMfaUser.email}</span>.
                Demo code: <span className="font-mono-num font-semibold text-[#29463C]">123456</span>
              </p>

              <form onSubmit={handleMfaSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#252B28] mb-1.5">
                    Verification code
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value)}
                    placeholder="123456"
                    className="w-full px-3.5 py-2.5 text-base font-mono-num tracking-widest rounded-[7px] border border-[#DDE1D9] bg-[#FFFDF9] focus:outline-none focus:border-[#29463C]"
                  />
                </div>

                {mfaError && (
                  <p className="text-xs text-[#B46E60] font-medium" role="alert">
                    {mfaError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-sm font-semibold hover:bg-[#1f362e] transition-colors cursor-pointer"
                >
                  Verify &amp; continue
                </button>

                <div className="flex items-center justify-between pt-2 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      completeMfa();
                      navigate('/app');
                    }}
                    className="text-[#29463C] font-medium hover:underline cursor-pointer"
                  >
                    Skip MFA (demo)
                  </button>
                  <button
                    type="button"
                    onClick={cancelMfa}
                    className="text-[#777D75] hover:text-[#252B28] cursor-pointer"
                  >
                    Use another account
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div>
              <h2 className="font-serif-display text-3xl text-[#252B28] mb-2">Welcome back</h2>
              <p className="text-sm text-[#777D75] mb-6">
                Sign in to access your Finsario reporting workspace.
              </p>

              {/* Demo credentials helper */}
              <div className="mb-6 p-3.5 rounded-[12px] bg-[#ECEDE6] border border-[#DDE1D9] text-xs space-y-2">
                <p className="font-semibold text-[#252B28]">Demo Credentials</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEmail('admin@finsario.demo');
                      setPassword('Finsario2026!');
                      setError('');
                    }}
                    className="px-2.5 py-1 rounded-[5px] bg-[#FFFDF9] border border-[#DDE1D9] hover:border-[#29463C] text-[#252B28] cursor-pointer"
                  >
                    Use Admin (admin@finsario.demo)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail('client@finsario.demo');
                      setPassword('Finsario2026!');
                      setError('');
                    }}
                    className="px-2.5 py-1 rounded-[5px] bg-[#FFFDF9] border border-[#DDE1D9] hover:border-[#29463C] text-[#252B28] cursor-pointer"
                  >
                    Use Client (client@finsario.demo)
                  </button>
                </div>
                <p className="text-[#777D75] font-mono-num">Password: Finsario2026!</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-[#252B28] mb-1.5">
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#FFFDF9] focus:outline-none focus:border-[#29463C]"
                    placeholder="admin@finsario.demo"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-xs font-medium text-[#252B28] mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 pr-10 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#FFFDF9] focus:outline-none focus:border-[#29463C]"
                      placeholder="••••••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777D75] hover:text-[#252B28]"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-2 text-[#252B28] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-[#DDE1D9] accent-[#29463C]"
                    />
                    Remember me
                  </label>
                  <Link to="/reset-password" className="text-[#29463C] font-medium hover:underline">
                    Forgot password?
                  </Link>
                </div>

                {error && (
                  <p className="text-xs text-[#B46E60] font-medium" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-sm font-semibold hover:bg-[#1f362e] transition-colors cursor-pointer"
                >
                  Sign in
                </button>
              </form>

              <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-[#777D75]">
                <Lock className="w-3.5 h-3.5" />
                Protected access to your Finsario workspace.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
