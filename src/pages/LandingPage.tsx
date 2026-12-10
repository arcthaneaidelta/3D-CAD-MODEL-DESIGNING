import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  FileSpreadsheet,
  Lock,
  Menu,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { SEEDED_COMPANIES } from '../data/mockData';
import { formatCurrency } from '../utils/formatters';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<'overview' | 'pnl' | 'cashflow'>('overview');
  const [selectedSecurityWorkspace, setSelectedSecurityWorkspace] = useState<string>('alder-finch');
  const [requestAccessOpen, setRequestAccessOpen] = useState(false);
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setParallax({ x, y });
  };

  const previewCompany = SEEDED_COMPANIES[0];
  const securityCompany =
    SEEDED_COMPANIES.find((c) => c.id === selectedSecurityWorkspace) ?? SEEDED_COMPANIES[0];

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F6F5F0] text-[#252B28]">
      {/* 4.1 Navigation */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F6F5F0]/95 backdrop-blur-sm border-b border-[#DDE1D9] text-[#252B28]'
            : 'bg-transparent text-[#FFFDF9]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-serif-display text-2xl tracking-[0.06em] cursor-pointer"
          >
            Finsario
          </button>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <button onClick={() => scrollTo('platform')} className="hover:opacity-75 transition-opacity cursor-pointer">
              Platform
            </button>
            <button onClick={() => scrollTo('reporting')} className="hover:opacity-75 transition-opacity cursor-pointer">
              Reporting
            </button>
            <button onClick={() => scrollTo('security')} className="hover:opacity-75 transition-opacity cursor-pointer">
              Security
            </button>
            <button onClick={() => scrollTo('how-it-works')} className="hover:opacity-75 transition-opacity cursor-pointer">
              How it works
            </button>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className={`px-4 py-2 text-sm font-medium rounded-[7px] transition-colors ${
                scrolled
                  ? 'text-[#252B28] hover:bg-[#ECEDE6]'
                  : 'text-[#FFFDF9] hover:bg-[#FFFDF9]/10'
              }`}
            >
              Sign in
            </Link>
            <button
              onClick={() => {
                setRequestSubmitted(false);
                setRequestAccessOpen(true);
              }}
              className={`px-4 py-2 text-sm font-medium rounded-[7px] transition-colors cursor-pointer ${
                scrolled
                  ? 'bg-[#29463C] text-[#FFFDF9] hover:bg-[#1f362e]'
                  : 'bg-[#FFFDF9] text-[#29463C] hover:bg-[#ECEDE6]'
              }`}
            >
              Request access
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 rounded-[7px]"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-[#252B28]/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed right-0 top-0 bottom-0 w-72 bg-[#F6F5F0] text-[#252B28] p-6 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="font-serif-display text-2xl">Finsario</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-[7px] hover:bg-[#ECEDE6]"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-col gap-4 text-base font-medium">
                <button onClick={() => scrollTo('platform')} className="text-left py-2 border-b border-[#DDE1D9]">
                  Platform
                </button>
                <button onClick={() => scrollTo('reporting')} className="text-left py-2 border-b border-[#DDE1D9]">
                  Reporting
                </button>
                <button onClick={() => scrollTo('security')} className="text-left py-2 border-b border-[#DDE1D9]">
                  Security
                </button>
                <button onClick={() => scrollTo('how-it-works')} className="text-left py-2 border-b border-[#DDE1D9]">
                  How it works
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                to="/login"
                className="w-full py-2.5 text-center rounded-[7px] border border-[#DDE1D9] font-medium"
              >
                Sign in
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setRequestSubmitted(false);
                  setRequestAccessOpen(true);
                }}
                className="w-full py-2.5 text-center rounded-[7px] bg-[#29463C] text-[#FFFDF9] font-medium"
              >
                Request access
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4.2 Hero Section */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-[92vh] bg-[#29463C] text-[#FFFDF9] flex items-center overflow-hidden pt-20 pb-16"
      >
        {/* Architectural ambient background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div
            className="absolute -right-24 top-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full border border-[#FFFDF9]/10"
            style={{
              transform: `translate(${parallax.x * 0.4}px, calc(-50% + ${parallax.y * 0.4}px))`,
              transition: 'transform 0.25s ease-out',
            }}
          />
          <div
            className="absolute right-8 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-[#B18B5E]/25"
            style={{
              transform: `translate(${parallax.x * 0.7}px, calc(-50% + ${parallax.y * 0.7}px))`,
              transition: 'transform 0.25s ease-out',
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full grid lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B18B5E] font-semibold mb-4">
              Financial Intelligence Platform
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight mb-6">
              Your clients&apos; numbers.
              <br />
              Finally, in perspective.
            </h1>
            <p className="text-base sm:text-lg text-[#DDE1D9] leading-relaxed max-w-xl mb-8">
              A clearer way to prepare, understand and share monthly management reports. Bring
              financial performance, cash flow and business insights together in one beautifully
              organised workspace.
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <button
                onClick={() => scrollTo('platform')}
                className="px-6 py-3 rounded-[7px] bg-[#FFFDF9] text-[#29463C] font-semibold text-sm hover:bg-[#ECEDE6] transition-all flex items-center gap-2 cursor-pointer"
              >
                Explore the platform
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollTo('how-it-works')}
                className="px-6 py-3 rounded-[7px] border border-[#FFFDF9]/25 text-[#FFFDF9] font-medium text-sm hover:bg-[#FFFDF9]/10 transition-all cursor-pointer"
              >
                See how it works
              </button>
            </div>
            <p className="text-xs text-[#879A88] tracking-wide">
              Built for financial professionals and the businesses they support.
            </p>
          </div>

          {/* 3D-inspired floating financial report composition */}
          <div className="lg:col-span-6 relative h-[360px] sm:h-[420px] flex items-center justify-center">
            {/* Back sheet */}
            <div
              className="absolute w-72 sm:w-80 bg-[#FFFDF9]/10 backdrop-blur-xs border border-[#FFFDF9]/15 rounded-[12px] p-5 -translate-x-8 -translate-y-8"
              style={{
                transform: `translate(${-28 + parallax.x * 0.5}px, ${-28 + parallax.y * 0.5}px)`,
                transition: 'transform 0.25s ease-out',
              }}
            >
              <div className="flex justify-between text-[11px] text-[#DDE1D9]/70 mb-3">
                <span>Cash Flow Statement</span>
                <span className="font-mono-num">Nov 2026</span>
              </div>
              <div className="space-y-2">
                <div className="h-2 bg-[#FFFDF9]/15 rounded w-3/4" />
                <div className="h-2 bg-[#FFFDF9]/10 rounded w-1/2" />
              </div>
            </div>

            {/* Primary floating report sheet */}
            <div
              className="relative w-80 sm:w-96 bg-[#FFFDF9] text-[#252B28] rounded-[12px] p-6 shadow-2xl border border-[#DDE1D9]"
              style={{
                transform: `translate(${parallax.x}px, ${parallax.y}px)`,
                transition: 'transform 0.25s ease-out',
              }}
            >
              <div className="flex items-center justify-between border-b border-[#DDE1D9] pb-3 mb-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#777D75]">
                    Management Report
                  </p>
                  <p className="font-serif-display text-lg text-[#252B28]">
                    Alder &amp; Finch Group
                  </p>
                </div>
                <span className="text-[11px] font-mono-num px-2.5 py-1 rounded-[7px] bg-[#ECEDE6] text-[#29463C]">
                  30 Nov 2026
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-5">
                <div>
                  <p className="text-xs text-[#777D75]">Monthly Revenue</p>
                  <p className="font-mono-num text-xl font-semibold text-[#252B28]">£248,500</p>
                  <p className="text-xs text-[#527B60] font-mono-num">+8.4% vs Oct</p>
                </div>
                <div>
                  <p className="text-xs text-[#777D75]">Operating Profit</p>
                  <p className="font-mono-num text-xl font-semibold text-[#252B28]">£56,200</p>
                  <p className="text-xs text-[#527B60] font-mono-num">22.6% margin</p>
                </div>
              </div>

              <svg viewBox="0 0 280 56" className="w-full h-14" aria-hidden="true">
                <path
                  d="M 4 46 L 44 40 L 88 42 L 132 28 L 176 31 L 220 16 L 276 8"
                  fill="none"
                  stroke="#29463C"
                  strokeWidth="2"
                />
                <path
                  d="M 4 50 L 44 47 L 88 48 L 132 39 L 176 41 L 220 31 L 276 26"
                  fill="none"
                  stroke="#B18B5E"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 4.3 Product Preview Section */}
      <section id="platform" className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B18B5E] font-semibold mb-3">
            The Workspace
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#252B28] mb-4">
            One workspace. A complete financial picture.
          </h2>
          <p className="text-[#777D75] text-base leading-relaxed">
            Switch between executive summaries, profit &amp; loss statements, and cash flow movements
            without exporting a single spreadsheet.
          </p>
        </div>

        <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[18px] p-5 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#DDE1D9] pb-5 mb-6">
            <div>
              <p className="text-xs text-[#777D75]">
                {previewCompany.industry} · Figures as at {previewCompany.figuresAsAt}
              </p>
              <h3 className="font-serif-display text-2xl text-[#252B28]">
                {previewCompany.name} — {previewCompany.reportingPeriod}
              </h3>
            </div>
            <div className="flex items-center gap-1.5 bg-[#ECEDE6] p-1 rounded-[7px] self-start">
              {(
                [
                  { id: 'overview', label: 'Overview' },
                  { id: 'pnl', label: 'Profit & Loss' },
                  { id: 'cashflow', label: 'Cash Flow' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setPreviewTab(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-[5px] transition-colors cursor-pointer ${
                    previewTab === tab.id
                      ? 'bg-[#FFFDF9] text-[#29463C] shadow-xs'
                      : 'text-[#777D75] hover:text-[#252B28]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {previewTab === 'overview' && (
            <div className="grid sm:grid-cols-3 gap-5">
              <div className="p-5 rounded-[12px] bg-[#F6F5F0] border border-[#DDE1D9]">
                <p className="text-xs text-[#777D75] mb-1">Monthly Revenue</p>
                <p className="font-mono-num text-2xl font-semibold text-[#252B28]">
                  {formatCurrency(previewCompany.monthlyRevenue)}
                </p>
                <p className="text-xs text-[#527B60] font-mono-num mt-1">+8.4% vs October</p>
              </div>
              <div className="p-5 rounded-[12px] bg-[#F6F5F0] border border-[#DDE1D9]">
                <p className="text-xs text-[#777D75] mb-1">Operating Profit</p>
                <p className="font-mono-num text-2xl font-semibold text-[#252B28]">
                  {formatCurrency(previewCompany.operatingProfit)}
                </p>
                <p className="text-xs text-[#527B60] font-mono-num mt-1">+21.4% vs October</p>
              </div>
              <div className="p-5 rounded-[12px] bg-[#F6F5F0] border border-[#DDE1D9]">
                <p className="text-xs text-[#777D75] mb-1">Cash Position</p>
                <p className="font-mono-num text-2xl font-semibold text-[#252B28]">
                  {formatCurrency(previewCompany.cashBalance)}
                </p>
                <p className="text-xs text-[#777D75] font-mono-num mt-1">Closing balance</p>
              </div>
            </div>
          )}

          {previewTab === 'pnl' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#DDE1D9] text-left text-xs text-[#777D75]">
                    <th className="pb-2.5 font-medium">Category</th>
                    <th className="pb-2.5 font-medium text-right">November 2026</th>
                    <th className="pb-2.5 font-medium text-right">October 2026</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDE1D9]/60 font-mono-num">
                  <tr>
                    <td className="py-2.5 font-sans font-medium">Total Revenue</td>
                    <td className="py-2.5 text-right">{formatCurrency(previewCompany.monthlyRevenue)}</td>
                    <td className="py-2.5 text-right text-[#777D75]">£229,200</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-sans font-medium">Direct Costs</td>
                    <td className="py-2.5 text-right">£65,200</td>
                    <td className="py-2.5 text-right text-[#777D75]">£61,400</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-sans font-semibold text-[#29463C]">Gross Profit</td>
                    <td className="py-2.5 text-right font-semibold text-[#29463C]">£183,300</td>
                    <td className="py-2.5 text-right text-[#777D75]">£167,800</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-sans font-semibold">Operating Profit</td>
                    <td className="py-2.5 text-right font-semibold">{formatCurrency(previewCompany.operatingProfit)}</td>
                    <td className="py-2.5 text-right text-[#777D75]">£46,300</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {previewTab === 'cashflow' && (
            <div className="grid sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-[12px] bg-[#F6F5F0] border border-[#DDE1D9]">
                <p className="text-xs text-[#777D75]">Opening Cash</p>
                <p className="font-mono-num text-lg font-semibold mt-1">
                  {formatCurrency(previewCompany.cashFlow.openingCash)}
                </p>
              </div>
              <div className="p-4 rounded-[12px] bg-[#F6F5F0] border border-[#DDE1D9]">
                <p className="text-xs text-[#777D75]">Operating Activities</p>
                <p className="font-mono-num text-lg font-semibold text-[#527B60] mt-1">
                  +{formatCurrency(previewCompany.cashFlow.operatingActivities)}
                </p>
              </div>
              <div className="p-4 rounded-[12px] bg-[#F6F5F0] border border-[#DDE1D9]">
                <p className="text-xs text-[#777D75]">Investing &amp; Financing</p>
                <p className="font-mono-num text-lg font-semibold text-[#B46E60] mt-1">
                  -£14,000
                </p>
              </div>
              <div className="p-4 rounded-[12px] bg-[#29463C] text-[#FFFDF9]">
                <p className="text-xs text-[#DDE1D9]">Closing Cash</p>
                <p className="font-mono-num text-lg font-semibold mt-1">
                  {formatCurrency(previewCompany.cashFlow.closingCash)}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4.4 Features Section (Asymmetrical Editorial Grid) */}
      <section id="reporting" className="py-20 bg-[#ECEDE6]/60 border-y border-[#DDE1D9] px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[#B18B5E] font-semibold mb-3">
              Capabilities
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#252B28]">
              Everything that matters in a monthly report.
            </h2>
          </div>

          <div className="grid md:grid-cols-12 gap-6">
            {/* Feature 1: Large */}
            <div className="md:col-span-7 bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-6">
              <div className="flex items-center gap-2.5 text-[#29463C] mb-3">
                <TrendingUp className="w-5 h-5" />
                <h3 className="font-semibold text-base">Management reporting</h3>
              </div>
              <p className="text-sm text-[#777D75] mb-5">
                Structured Profit &amp; Loss, Balance Sheet, Cash Flow, and Executive Summary packs
                reconciled automatically.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {['P&L Statement', 'Balance Sheet', 'Cash Flow', 'Aged Debtors'].map((item) => (
                  <div key={item} className="p-3 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9] font-medium text-[#252B28]">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Feature 2: Small */}
            <div className="md:col-span-5 bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-6">
              <div className="flex items-center gap-2.5 text-[#29463C] mb-3">
                <Sparkles className="w-5 h-5 text-[#B18B5E]" />
                <h3 className="font-semibold text-base">AI commentary</h3>
              </div>
              <p className="text-sm text-[#777D75] mb-4">
                Clear, grounded observations explaining revenue shifts and cost movements.
              </p>
              <div className="p-3.5 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9] text-xs text-[#252B28] italic">
                &ldquo;Revenue increased by 8.4% compared with October, supported by stronger
                consulting income.&rdquo;
              </div>
            </div>

            {/* Feature 3: Small */}
            <div className="md:col-span-5 bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-6">
              <div className="flex items-center gap-2.5 text-[#29463C] mb-3">
                <Users className="w-5 h-5" />
                <h3 className="font-semibold text-base">Client workspaces</h3>
              </div>
              <p className="text-sm text-[#777D75] mb-4">
                Dedicated, isolated portals for each client company with clear reporting dates.
              </p>
              <div className="space-y-2 text-xs">
                {SEEDED_COMPANIES.map((c) => (
                  <div key={c.id} className="flex items-center justify-between py-1.5 border-b border-[#DDE1D9]/60 last:border-0">
                    <span className="font-medium">{c.name}</span>
                    <span className="text-[#527B60]">{c.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Feature 4: Large */}
            <div className="md:col-span-7 bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-6">
              <div className="flex items-center gap-2.5 text-[#29463C] mb-3">
                <FileSpreadsheet className="w-5 h-5" />
                <h3 className="font-semibold text-base">Centralised data loading &amp; saved library</h3>
              </div>
              <p className="text-sm text-[#777D75] mb-5">
                Upload monthly CSV or XLSX figures with instant validation, and archive finalised
                management reports in one searchable library.
              </p>
              <div className="flex items-center justify-between p-3.5 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9] text-xs">
                <span className="font-mono-num">alder_finch_nov_2026.csv</span>
                <span className="text-[#527B60] font-semibold">42 records imported</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.5 How it works */}
      <section id="how-it-works" className="py-20 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B18B5E] font-semibold mb-3">
            Workflow
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#252B28]">
            From monthly figures to client clarity.
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Load the figures',
              desc: 'Financial professionals upload or import the latest monthly financial information.',
            },
            {
              step: '02',
              title: 'Build the report',
              desc: 'Finsario organises the figures into structured management reports.',
            },
            {
              step: '03',
              title: 'Understand performance',
              desc: 'AI commentary helps highlight changes, unusual movements, and key observations.',
            },
            {
              step: '04',
              title: 'Share with clients',
              desc: 'Clients access their reports through their own dedicated workspace.',
            },
          ].map((item) => (
            <div key={item.step} className="border-t-2 border-[#29463C] pt-5">
              <span className="font-mono-num text-xs text-[#B18B5E] font-semibold">
                {item.step}
              </span>
              <h3 className="font-semibold text-base text-[#252B28] mt-2 mb-2">{item.title}</h3>
              <p className="text-sm text-[#777D75] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4.6 Security Section */}
      <section id="security" className="py-20 bg-[#29463C] text-[#FFFDF9] px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B18B5E] font-semibold mb-3">
              <ShieldCheck className="w-4 h-4" />
              Security Architecture
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl mb-4">
              Financial information deserves proper boundaries.
            </h2>
            <p className="text-[#DDE1D9] text-sm sm:text-base leading-relaxed mb-6">
              Intended production architecture: every client company operates in an isolated
              data boundary with server-verified permissions, encrypted storage, and controlled
              administrative access.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-xs text-[#DDE1D9]">
              {[
                'Individual user accounts',
                'Company-level data separation',
                'Role-based access control',
                'Optional multi-factor authentication',
                'Server-side AI processing',
                'Protected report storage',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#B18B5E] shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#FFFDF9] text-[#252B28] rounded-[12px] p-6 border border-[#DDE1D9]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#777D75]">
                Conceptual Workspace Isolation Preview
              </span>
              <Lock className="w-4 h-4 text-[#29463C]" />
            </div>
            <div className="flex flex-wrap gap-2 mb-5">
              {SEEDED_COMPANIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedSecurityWorkspace(c.id)}
                  className={`px-3 py-1.5 rounded-[7px] text-xs font-medium transition-colors cursor-pointer ${
                    selectedSecurityWorkspace === c.id
                      ? 'bg-[#29463C] text-[#FFFDF9]'
                      : 'bg-[#ECEDE6] text-[#252B28] hover:bg-[#DDE1D9]'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <div className="p-4 rounded-[7px] bg-[#F6F5F0] border border-[#DDE1D9] space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#777D75]">Isolated Tenant</span>
                <span className="font-semibold">{securityCompany.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#777D75]">Latest Figures</span>
                <span className="font-mono-num">{securityCompany.figuresAsAt}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#777D75]">Authorised Scope</span>
                <span className="text-[#527B60] font-medium">Company-scoped access only</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.7 Final CTA */}
      <section className="py-20 px-5 sm:px-8 text-center max-w-3xl mx-auto">
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[#252B28] mb-4">
          Make monthly reporting feel a little less monthly.
        </h2>
        <p className="text-[#777D75] text-base mb-8">
          Bring financial information, reporting and client access into one organised place.
        </p>
        <button
          onClick={() => navigate('/login')}
          className="px-7 py-3.5 rounded-[7px] bg-[#29463C] text-[#FFFDF9] font-semibold text-sm hover:bg-[#1f362e] transition-colors cursor-pointer"
        >
          Explore Finsario
        </button>
      </section>

      {/* 4.8 Footer */}
      <footer className="border-t border-[#DDE1D9] bg-[#ECEDE6]/50 py-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="font-serif-display text-2xl text-[#252B28]">Finsario</span>
            <p className="text-xs text-[#777D75] mt-1">
              © 2026 Finsario. Financial clarity, delivered.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#777D75]">
            <button onClick={() => scrollTo('platform')} className="hover:text-[#252B28] cursor-pointer">
              Platform
            </button>
            <button onClick={() => scrollTo('reporting')} className="hover:text-[#252B28] cursor-pointer">
              Reporting
            </button>
            <button onClick={() => scrollTo('security')} className="hover:text-[#252B28] cursor-pointer">
              Security
            </button>
            <Link to="/login" className="hover:text-[#252B28]">
              Sign in
            </Link>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 text-[#29463C] hover:underline cursor-pointer"
            >
              Back to top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>

      {/* Request Access Modal */}
      {requestAccessOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#252B28]/50 p-4">
          <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif-display text-xl text-[#252B28]">Request Demo Access</h3>
              <button
                onClick={() => setRequestAccessOpen(false)}
                className="p-1 text-[#777D75] hover:text-[#252B28]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {requestSubmitted ? (
              <div className="py-4 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#527B60] mx-auto mb-3" />
                <p className="font-semibold text-[#252B28] mb-1">Request noted</p>
                <p className="text-xs text-[#777D75] mb-5">
                  You can also sign in immediately using the demo credentials on the login page.
                </p>
                <Link
                  to="/login"
                  className="inline-block px-5 py-2.5 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-sm font-medium"
                >
                  Go to Sign in
                </Link>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setRequestSubmitted(true);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-medium text-[#252B28] mb-1">Full name</label>
                  <input
                    required
                    type="text"
                    placeholder="Alex Mercer"
                    className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#252B28] mb-1">Work email</label>
                  <input
                    required
                    type="email"
                    placeholder="alex@practice.co.uk"
                    className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-sm font-semibold hover:bg-[#1f362e] cursor-pointer"
                >
                  Submit request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
