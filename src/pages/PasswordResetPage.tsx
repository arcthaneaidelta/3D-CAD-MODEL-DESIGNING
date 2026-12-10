import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';

export const PasswordResetPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState('admin@finsario.demo');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleRequestReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStep(2);
  };

  const handleConfirmReset = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#F6F5F0] flex items-center justify-center px-5 py-12">
      <div className="max-w-md w-full bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-8 shadow-sm">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#777D75] hover:text-[#252B28] mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Sign in
        </Link>

        {step === 1 && (
          <form onSubmit={handleRequestReset} className="space-y-4">
            <h1 className="font-serif-display text-2xl text-[#252B28]">Reset your password</h1>
            <p className="text-sm text-[#777D75]">
              Enter your email address and we will simulate sending a password reset link.
            </p>
            <div>
              <label className="block text-xs font-medium text-[#252B28] mb-1.5">
                Email address
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-sm font-semibold hover:bg-[#1f362e] cursor-pointer"
            >
              Send reset link
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="text-center space-y-4">
            <Mail className="w-10 h-10 text-[#29463C] mx-auto" />
            <h1 className="font-serif-display text-2xl text-[#252B28]">Check your inbox</h1>
            <p className="text-sm text-[#777D75]">
              A simulated reset link has been sent to{' '}
              <span className="font-medium text-[#252B28]">{email}</span>.
            </p>
            <button
              onClick={() => setStep(3)}
              className="w-full py-2.5 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-sm font-semibold hover:bg-[#1f362e] cursor-pointer"
            >
              Continue to simulated reset form
            </button>
          </div>
        )}

        {step === 3 && (
          <form onSubmit={handleConfirmReset} className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-[#527B60] font-medium">
              <CheckCircle2 className="w-4 h-4" />
              Reset token verified (simulation)
            </div>
            <h1 className="font-serif-display text-2xl text-[#252B28]">Choose a new password</h1>
            <div>
              <label className="block text-xs font-medium text-[#252B28] mb-1.5">
                New password
              </label>
              <input
                required
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#252B28] mb-1.5">
                Confirm password
              </label>
              <input
                required
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
              />
            </div>
            {error && <p className="text-xs text-[#B46E60]">{error}</p>}
            <button
              type="submit"
              className="w-full py-2.5 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-sm font-semibold hover:bg-[#1f362e] cursor-pointer"
            >
              Update password &amp; return to login
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
