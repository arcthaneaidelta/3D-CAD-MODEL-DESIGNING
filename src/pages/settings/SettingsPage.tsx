import React, { useState } from 'react';
import { RotateCcw, Save } from 'lucide-react';
import { useStride } from '../../context/StrideContext';
import { AthleteAvatar } from '../../components/ui/AthleteAvatar';

export const SettingsPage: React.FC = () => {
  const { role, setRole, teamName, season, updateTeamInfo, resetDemoData } = useStride();
  const [orgName, setOrgName] = useState(teamName);
  const [seasonVal, setSeasonVal] = useState(season);

  const handleSaveTeam = (e: React.FormEvent) => {
    e.preventDefault();
    updateTeamInfo(orgName, seasonVal);
  };

  return (
    <div className="space-y-6 animate-fade-in-up max-w-3xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B]">Settings</h1>
        <p className="text-sm text-[#858982] mt-1">
          Manage demo profile, organization details, and local persistence
        </p>
      </div>

      {/* Profile & Role */}
      <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#858982]">Profile</h2>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AthleteAvatar name={role === 'coach' ? 'Alex Morgan' : 'Jordan Bennett'} size="lg" />
            <div>
              <p className="text-base font-semibold text-[#292D2B]">
                {role === 'coach' ? 'Alex Morgan' : 'Jordan Bennett'}
              </p>
              <p className="text-xs text-[#858982]">
                {role === 'coach' ? 'Performance Coach · alex.morgan@northstar-athletics.demo' : 'Central Midfielder #8 · jordan.bennett@northstar-athletics.demo'}
              </p>
            </div>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-[#F5F4EF] border border-[#E7E6E0]">
            <button
              onClick={() => setRole('coach')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                role === 'coach' ? 'bg-[#20362F] text-white' : 'text-[#5A5E58]'
              }`}
            >
              Coach
            </button>
            <button
              onClick={() => setRole('athlete')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                role === 'athlete' ? 'bg-[#20362F] text-white' : 'text-[#5A5E58]'
              }`}
            >
              Athlete
            </button>
          </div>
        </div>
      </div>

      {/* Team Settings */}
      <form onSubmit={handleSaveTeam} className="bg-white border border-[#E7E6E0] rounded-2xl p-6 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#858982]">Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
              Organization Name
            </label>
            <input
              type="text"
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#858982] mb-1">
              Season
            </label>
            <input
              type="text"
              value={seasonVal}
              onChange={(e) => setSeasonVal(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[#E7E6E0] text-sm"
            />
          </div>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#20362F] text-white text-xs font-semibold hover:bg-[#172923]"
        >
          <Save className="w-3.5 h-3.5" /> Save team settings
        </button>
      </form>

      {/* Demo Data Reset */}
      <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-[#292D2B]">Demo Data &amp; Local Storage</h2>
          <p className="text-xs text-[#858982] mt-0.5">
            Restore all 24 athletes, goals, assessments, and notes to their initial demonstration state.
          </p>
        </div>
        <button
          onClick={resetDemoData}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E8CEC8] bg-[#F5EAE7] text-[#8F4A3C] text-xs font-semibold hover:bg-[#eddcd7] shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset demo data
        </button>
      </div>

      {/* About */}
      <div className="bg-white border border-[#E7E6E0] rounded-2xl p-6 text-xs text-[#858982] space-y-1">
        <p className="font-semibold text-[#292D2B]">STRIDE Performance Intelligence · v2.0 Interactive Demo</p>
        <p>Frontend-only commercial product demonstration. All data is fictional and stored locally in your browser.</p>
      </div>
    </div>
  );
};
