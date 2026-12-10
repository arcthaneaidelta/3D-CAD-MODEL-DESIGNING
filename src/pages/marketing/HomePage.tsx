import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Activity,
  Dumbbell,
  Timer,
  HeartPulse,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';

const HERO_TREND = [
  { day: 'Mon', val: 79 },
  { day: 'Tue', val: 81 },
  { day: 'Wed', val: 80 },
  { day: 'Thu', val: 83 },
  { day: 'Fri', val: 84 },
];

const SHOWCASE_DATA = {
  team: {
    title: 'First Team Readiness & Load',
    subtitle: 'Northstar Athletics · 24 Athletes Monitored',
    kpi1: { label: 'Team Readiness', value: '84 / 100', delta: '+6.2%' },
    kpi2: { label: 'Squad Available', value: '18 Ready', delta: '4 Monitor · 2 Watch' },
    kpi3: { label: 'Training Load', value: 'Balanced', delta: 'Optimal zone' },
    chart: [
      { label: 'Wk 1', primary: 77, secondary: 74 },
      { label: 'Wk 2', primary: 79, secondary: 76 },
      { label: 'Wk 3', primary: 81, secondary: 79 },
      { label: 'Wk 4', primary: 82, secondary: 80 },
      { label: 'Wk 5', primary: 84, secondary: 83 },
    ],
  },
  athlete: {
    title: 'Jordan Bennett · Central Midfielder #8',
    subtitle: 'Individual Development Trajectory',
    kpi1: { label: 'Personal Readiness', value: '88 / 100', delta: '+6.4%' },
    kpi2: { label: 'Back Squat PB', value: '145 kg', delta: '+7 kg' },
    kpi3: { label: 'VO2 Max Est.', value: '61.4', delta: 'ml/kg/min' },
    chart: [
      { label: 'Wk 1', primary: 81, secondary: 78 },
      { label: 'Wk 2', primary: 83, secondary: 80 },
      { label: 'Wk 3', primary: 85, secondary: 82 },
      { label: 'Wk 4', primary: 86, secondary: 84 },
      { label: 'Wk 5', primary: 88, secondary: 86 },
    ],
  },
  recovery: {
    title: 'Squad Recovery & Sleep Overview',
    subtitle: 'Overnight HRV & Resting Heart Rate',
    kpi1: { label: 'Avg Recovery', value: '81 / 100', delta: '+3.1%' },
    kpi2: { label: 'Squad Avg HRV', value: '65 ms', delta: 'Baseline 63 ms' },
    kpi3: { label: 'Avg Sleep', value: '7h 38m', delta: '88% target' },
    chart: [
      { label: 'Wk 1', primary: 75, secondary: 61 },
      { label: 'Wk 2', primary: 78, secondary: 63 },
      { label: 'Wk 3', primary: 76, secondary: 62 },
      { label: 'Wk 4', primary: 80, secondary: 64 },
      { label: 'Wk 5', primary: 81, secondary: 65 },
    ],
  },
};

export const HomePage: React.FC = () => {
  const [showcaseTab, setShowcaseTab] = useState<'team' | 'athlete' | 'recovery'>('team');
  const activeShowcase = SHOWCASE_DATA[showcaseTab];

  return (
    <div className="bg-[#F5F4EF]">
      {/* 1. CINEMATIC HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#172923] text-white pt-20 pb-14">
        {/* Background Video with high-res sports photography fallback */}
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1920&q=80"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-soccer-players-training-on-the-field-42716-large.mp4"
            type="video/mp4"
          />
        </video>

        {/* Deep Forest / Charcoal Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(23,41,35,0.92) 0%, rgba(32,54,47,0.78) 52%, rgba(23,41,35,0.68) 100%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 animate-fade-in-up">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#91A594]">
                Team Performance Intelligence
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06] text-white">
                Understand the athlete.
                <br />
                Elevate the team.
              </h1>
              <p className="text-base sm:text-lg text-white/80 max-w-xl leading-relaxed">
                Bring fitness, strength, endurance and recovery into one connected performance
                environment. Give every athlete a clearer path forward, and every coach a better
                view of the team.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#20362F] text-sm font-semibold hover:bg-[#F5F4EF] transition-colors"
                >
                  <span>Explore the platform</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/25 text-white text-sm font-medium hover:bg-white/10 transition-colors"
                >
                  <span>See how STRIDE works</span>
                </a>
              </div>

              <p className="pt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#91A594]">
                Built for athletes. Designed for the people behind their progress.
              </p>
            </div>

            {/* Right Floating Analytical Panel */}
            <div className="lg:col-span-5">
              <div className="bg-[#172923]/85 backdrop-blur-md border border-white/15 rounded-2xl p-6 shadow-2xl max-w-md lg:ml-auto">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#91A594]">
                    Team Readiness
                  </span>
                  <span className="text-xs font-medium text-[#91A594] bg-white/10 px-2.5 py-0.5 rounded-full">
                    First Team · Live Demo
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-4xl font-semibold text-white tabular-nums">84</span>
                  <span className="text-base text-white/60 tabular-nums">/ 100</span>
                  <span className="ml-auto text-xs font-medium text-[#91A594]">+6.2% vs prev</span>
                </div>

                <div className="h-28 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={HERO_TREND}>
                      <defs>
                        <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#91A594" stopOpacity={0.45} />
                          <stop offset="95%" stopColor="#91A594" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="day" stroke="#91A594" fontSize={11} tickLine={false} axisLine={false} />
                      <Area
                        type="monotone"
                        dataKey="val"
                        stroke="#91A594"
                        strokeWidth={2}
                        fill="url(#heroGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-lg font-semibold text-white tabular-nums">18</p>
                    <p className="text-[11px] text-[#91A594]">Athletes ready</p>
                  </div>
                  <div className="border-x border-white/10">
                    <p className="text-lg font-semibold text-[#E9E2D6] tabular-nums">4</p>
                    <p className="text-[11px] text-[#91A594]">Need attention</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-[#B67F68] tabular-nums">2</p>
                    <p className="text-[11px] text-[#91A594]">Recovery watch</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PERFORMANCE OVERVIEW SECTION */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#858982]">
            A clearer view of performance
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-[#292D2B] tracking-tight">
            The full picture. Not just the numbers.
          </h2>
          <p className="mt-4 text-base text-[#5A5E58] leading-relaxed">
            Physical performance is connected. Fitness, strength, endurance and recovery all
            influence how an athlete performs. STRIDE brings those signals together so the people
            managing performance can make better decisions.
          </p>
        </div>

        <div className="mt-16 space-y-16">
          {[
            {
              tag: '01 · FITNESS',
              title: 'Aerobic capacity, speed & training load',
              desc: 'Track how cardiovascular conditioning evolves across training blocks without losing sight of acute workload.',
              bullets: ['VO2 max estimates', 'Speed development', 'Balanced training load'],
              img: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=900&q=80',
              reverse: false,
            },
            {
              tag: '02 · STRENGTH',
              title: 'Maximum strength, power & progression',
              desc: 'Monitor lower- and upper-body force output, personal bests, and relative strength across position groups.',
              bullets: ['Squat, bench & deadlift tracking', 'Vertical jump power', 'Automated PB detection'],
              img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80',
              reverse: true,
            },
          ].map((block) => (
            <div
              key={block.tag}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className={`lg:col-span-6 ${block.reverse ? 'lg:order-2' : ''}`}>
                <div className="rounded-2xl overflow-hidden border border-[#E7E6E0] aspect-[16/10] bg-[#E9E2D6]">
                  <img
                    src={block.img}
                    alt={block.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className={`lg:col-span-6 space-y-4 ${block.reverse ? 'lg:order-1' : ''}`}>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#20362F]">
                  {block.tag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#292D2B]">{block.title}</h3>
                <p className="text-base text-[#5A5E58] leading-relaxed">{block.desc}</p>
                <ul className="space-y-2 pt-2">
                  {block.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2.5 text-sm text-[#292D2B]">
                      <CheckCircle2 className="w-4 h-4 text-[#20362F] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE PRODUCT SHOWCASE */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#E7E6E0]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#858982]">
                Interactive Product Preview
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#292D2B]">
                Built for clarity at every level
              </h2>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-[#F5F4EF] border border-[#E7E6E0]">
              {(
                [
                  { id: 'team', label: 'Team view' },
                  { id: 'athlete', label: 'Individual athlete' },
                  { id: 'recovery', label: 'Recovery view' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setShowcaseTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    showcaseTab === tab.id
                      ? 'bg-[#20362F] text-white'
                      : 'text-[#5A5E58] hover:text-[#292D2B]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#F5F4EF] border border-[#E7E6E0] rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E7E6E0]">
              <div>
                <h3 className="text-lg font-semibold text-[#292D2B]">{activeShowcase.title}</h3>
                <p className="text-xs text-[#858982]">{activeShowcase.subtitle}</p>
              </div>
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#20362F] text-white text-xs font-semibold hover:bg-[#172923] transition-colors self-start"
              >
                <span>Explore the dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
              {[activeShowcase.kpi1, activeShowcase.kpi2, activeShowcase.kpi3].map((k) => (
                <div key={k.label} className="bg-white border border-[#E7E6E0] rounded-xl p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858982]">
                    {k.label}
                  </p>
                  <p className="text-2xl font-semibold text-[#292D2B] tabular-nums mt-1">{k.value}</p>
                  <p className="text-xs text-[#4E7A5B] mt-0.5">{k.delta}</p>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#E7E6E0] rounded-xl p-5 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activeShowcase.chart}>
                  <defs>
                    <linearGradient id="showcaseGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#20362F" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#20362F" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="label" stroke="#858982" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#858982" fontSize={12} tickLine={false} axisLine={false} domain={['auto', 'auto']} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="primary"
                    stroke="#20362F"
                    strokeWidth={2.2}
                    fill="url(#showcaseGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FOUR PERFORMANCE PILLARS */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#858982]">
            Four Performance Pillars
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#292D2B]">
            Every signal, unified
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              num: '01',
              title: 'Fitness',
              desc: 'Understand the physical foundation behind consistent performance.',
              detail: 'VO2 max, aerobic base & workload balance.',
              icon: Activity,
            },
            {
              num: '02',
              title: 'Strength',
              desc: 'Track strength development and identify where athletes are progressing.',
              detail: 'Compound lifts, power output & personal bests.',
              icon: Dumbbell,
            },
            {
              num: '03',
              title: 'Endurance',
              desc: 'Measure the capacity to sustain effort and repeat high-intensity work.',
              detail: 'Distance, pace & repeat-sprint capacity.',
              icon: Timer,
            },
            {
              num: '04',
              title: 'Recovery',
              desc: 'Understand how well athletes are recovering between training sessions.',
              detail: 'HRV, resting heart rate & sleep duration.',
              icon: HeartPulse,
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.num}
                className="group bg-white border border-[#E7E6E0] rounded-2xl p-6 hover:border-[#20362F] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-semibold tracking-widest text-[#858982]">
                      {pillar.num}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[#E7ECE6] text-[#20362F] flex items-center justify-center group-hover:bg-[#20362F] group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-[#292D2B] uppercase tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5A5E58] leading-relaxed">{pillar.desc}</p>
                </div>
                <p className="mt-6 pt-4 border-t border-[#E7E6E0] text-xs font-medium text-[#20362F]">
                  {pillar.detail}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. TEAM INTELLIGENCE (DARK FOREST) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#20362F] text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#91A594]">
              Team Intelligence
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-tight">
              Better visibility. Better decisions. Stronger teams.
            </h2>
            <p className="text-base text-white/75 leading-relaxed">
              Spot accumulated fatigue early, compare position groups, and align coaching staff
              around one clear picture of squad readiness.
            </p>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#20362F] text-sm font-semibold hover:bg-[#F5F4EF] transition-colors"
            >
              <span>Discover team intelligence</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 bg-[#172923] border border-white/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#91A594]">
                Squad Readiness by Position Group
              </span>
              <span className="text-xs text-white/60">Illustrative Demo Data</span>
            </div>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { group: 'Goalkeepers', readiness: 82 },
                    { group: 'Defenders', readiness: 80 },
                    { group: 'Midfielders', readiness: 87 },
                    { group: 'Forwards', readiness: 79 },
                  ]}
                >
                  <XAxis dataKey="group" stroke="#91A594" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#91A594" fontSize={12} tickLine={false} axisLine={false} domain={[60, 100]} />
                  <Bar dataKey="readiness" fill="#91A594" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WEARABLE INTEGRATION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#858982]">
            Connected Ecosystem (Simulated Demo)
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#292D2B]">
            Your data. One connected picture.
          </h2>
          <p className="mt-3 text-base text-[#5A5E58]">
            Illustrative wearable integration tiles showing how STRIDE unifies heart rate, HRV,
            sleep, and GPS load.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {['Apple Health', 'Garmin', 'WHOOP', 'Fitbit', 'Polar'].map((brand, idx) => (
            <div
              key={brand}
              className="bg-white border border-[#E7E6E0] rounded-2xl p-5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#292D2B]">{brand}</span>
                <RefreshCw className="w-3.5 h-3.5 text-[#858982]" />
              </div>
              <p className="mt-4 text-xs text-[#858982]">
                {idx < 2 ? 'Simulated · Synced' : 'Available in demo'}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#E7E6E0] bg-white text-sm font-medium text-[#20362F] hover:border-[#20362F] transition-colors"
          >
            <span>Explore integrations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#172923] text-white text-center">
        <div className="max-w-2xl mx-auto space-y-5">
          <h2 className="text-3xl sm:text-4xl font-semibold">
            See the team beyond the scoreboard.
          </h2>
          <p className="text-base text-white/75">
            Discover a more connected way to understand athlete performance, support individual
            development and build stronger teams.
          </p>
          <div className="pt-2">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#20362F] text-sm font-semibold hover:bg-[#F5F4EF] transition-colors"
            >
              <span>Enter the STRIDE experience</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
