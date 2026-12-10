import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, UserCheck } from 'lucide-react';
import { useStride } from '../../context/StrideContext';
import { Logo } from '../../components/ui/Logo';
import type { UserRole } from '../../types/stride';

export const LoginPage: React.FC<{ isSignup?: boolean }> = ({ isSignup = false }) => {
  const { setRole, addToast } = useStride();
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState<UserRole>('coach');
  const [email, setEmail] = useState('alex.morgan@northstar-athletics.demo');
  const [password, setPassword] = useState('••••••••••••');

  const enterDemo = (roleChoice: UserRole) => {
    setRole(roleChoice);
    addToast(
      `Welcome to STRIDE`,
      roleChoice === 'coach'
        ? 'Entered as Alex Morgan (Performance Coach)'
        : 'Entered as Jordan Bennett (Athlete #8)'
    );
    navigate('/app');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    enterDemo(selectedRole);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#F5F4EF]">
      {/* Left Editorial Photography */}
      <div className="hidden lg:flex lg:col-span-6 relative bg-[#172923] text-white p-12 flex-col justify-between overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1400&q=80"
          alt="Athletes training"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#172923] via-[#172923]/60 to-transparent" />

        <div className="relative z-10">
          <Link to="/">
            <Logo variant="light" size="md" />
          </Link>
        </div>

        <div className="relative z-10 max-w-md space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#91A594]">
            Interactive Client Demo
          </p>
          <h2 className="text-3xl font-semibold leading-tight">
            Your team&apos;s next level starts here.
          </h2>
          <p className="text-sm text-white/75 leading-relaxed">
            Explore the complete coach and athlete experience with 24 fictional squad profiles,
            live charts, wearable simulations, and PDF reporting.
          </p>
        </div>
      </div>

      {/* Right Form */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-6">
          <div className="lg:hidden mb-4">
            <Link to="/">
              <Logo variant="dark" size="md" />
            </Link>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B]">
              {isSignup ? 'Create demo workspace' : 'Sign in to STRIDE'}
            </h1>
            <p className="text-sm text-[#858982] mt-1">
              Choose a role below to explore the interactive platform immediately.
            </p>
          </div>

          {/* Role Selection */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setSelectedRole('coach');
                setEmail('alex.morgan@northstar-athletics.demo');
              }}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                selectedRole === 'coach'
                  ? 'bg-[#E7ECE6] border-[#20362F] text-[#20362F]'
                  : 'bg-white border-[#E7E6E0] text-[#5A5E58] hover:border-[#91A594]'
              }`}
            >
              <ShieldCheck className="w-5 h-5 mb-2" />
              <p className="text-sm font-semibold">Coach / Staff</p>
              <p className="text-[11px] opacity-80">Full squad intelligence</p>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedRole('athlete');
                setEmail('jordan.bennett@northstar-athletics.demo');
              }}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                selectedRole === 'athlete'
                  ? 'bg-[#E7ECE6] border-[#20362F] text-[#20362F]'
                  : 'bg-white border-[#E7E6E0] text-[#5A5E58] hover:border-[#91A594]'
              }`}
            >
              <UserCheck className="w-5 h-5 mb-2" />
              <p className="text-sm font-semibold">Athlete</p>
              <p className="text-[11px] opacity-80">Personal performance</p>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E6E0] bg-white text-sm focus:outline-none focus:border-[#20362F]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7E6E0] bg-white text-sm focus:outline-none focus:border-[#20362F]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#20362F] text-white text-sm font-semibold hover:bg-[#172923] transition-colors flex items-center justify-center gap-2"
            >
              <span>Enter interactive demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-xs text-center text-[#858982]">
            No account required. Simulated local demo environment.
          </p>
        </div>
      </div>
    </div>
  );
};
