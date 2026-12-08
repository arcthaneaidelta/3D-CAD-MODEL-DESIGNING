import { Columns, Link2, Search } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Bar, BarChart, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { ContentChange } from '../../data/types';
import { useRigorStore } from '../../store/useRigorStore';

export default function ContentChangesPage() {
  const contentChanges = useRigorStore((s) => s.contentChanges);
  const domains = useRigorStore((s) => s.domains);
  const updateContentChangeStatus = useRigorStore((s) => s.updateContentChangeStatus);

  const [activeTab, setActiveTab] = useState<'all' | 'added' | 'removed' | 'modified'>('all');
  const [domainFilter, setDomainFilter] = useState('all');
  const [unitFilter, setUnitFilter] = useState('all');
  const [evidenceFilter, setEvidenceFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  const [selectedItem, setSelectedItem] = useState<ContentChange | null>(contentChanges[0] ?? null);
  const [syncScroll, setSyncScroll] = useState(true);
  const leftPaneRef = useRef<HTMLDivElement>(null);
  const rightPaneRef = useRef<HTMLDivElement>(null);

  const uniqueUnits = useMemo(
    () => Array.from(new Set(contentChanges.map((c) => c.unitLabel))),
    [contentChanges]
  );

  const filtered = useMemo(() => {
    return contentChanges.filter((c) => {
      if (activeTab !== 'all' && c.changeType !== activeTab) return false;
      if (domainFilter !== 'all' && c.domainId !== domainFilter) return false;
      if (unitFilter !== 'all' && c.unitLabel !== unitFilter) return false;
      if (evidenceFilter === 'has' && c.evidenceIds.length === 0) return false;
      if (evidenceFilter === 'missing' && c.evidenceIds.length > 0) return false;
      if (statusFilter !== 'all' && c.reviewStatus !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          c.constructOrLabel.toLowerCase().includes(q) ||
          c.reason.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [contentChanges, activeTab, domainFilter, unitFilter, evidenceFilter, statusFilter, search]);

  const chartData = useMemo(
    () =>
      domains.map((d) => ({
        domain: d.shortName,
        Added: contentChanges.filter((c) => c.domainId === d.id && c.changeType === 'added').length,
        Removed: contentChanges.filter((c) => c.domainId === d.id && c.changeType === 'removed').length,
        Modified: contentChanges.filter((c) => c.domainId === d.id && c.changeType === 'modified').length,
      })),
    [domains, contentChanges]
  );

  const handleSyncScroll = (source: 'left' | 'right') => {
    if (!syncScroll || !leftPaneRef.current || !rightPaneRef.current) return;
    if (source === 'left') {
      rightPaneRef.current.scrollTop = leftPaneRef.current.scrollTop;
    } else {
      leftPaneRef.current.scrollTop = rightPaneRef.current.scrollTop;
    }
  };

  const badgeStyle = (type: ContentChange['changeType']) => {
    if (type === 'added') return 'border-[#BDD0DD] bg-[#EAF0F4] text-[#2A536E]';
    if (type === 'removed') return 'border-[#DABABA] bg-[#F5EBEB] text-[#733B3B]';
    return 'border-[#DDD0B0] bg-[#F6F1E4] text-[#745B29]';
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[#E5E3DC] pb-5">
        <span className="font-mono-data text-[11px] uppercase tracking-wider text-[#829589]">
          ADDED & REMOVED CONTENT EXPLORER · RESEARCH QUESTION 2
        </span>
        <h1 className="mt-2 font-serif-editorial text-3xl text-[#202C35]">
          What&rsquo;s new. What&rsquo;s missing. What stayed.
        </h1>
        <p className="mt-1 text-sm text-[#737A78]">
          Compare added and removed curriculum elements side by side. Note: <strong>Modified content</strong> is an exploratory view and not one of the five formal rigor rating categories.
        </p>
      </div>

      {/* Tabs + Visual Summary */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="border border-[#E5E3DC] bg-white p-5 lg:col-span-7 flex flex-col justify-between">
          <div>
            <h2 className="font-serif-editorial text-lg text-[#202C35]">
              Distribution by Domain & Change Type (Illustrative)
            </h2>
            <div className="mt-3 h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="domain" tick={{ fontSize: 11, fill: '#202C35' }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#737A78' }} />
                  <Tooltip contentStyle={{ border: '1px solid #E5E3DC', borderRadius: 0, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="Added" stackId="a" fill="#3C6E8F" />
                  <Bar dataKey="Removed" stackId="a" fill="#8D4B4B" />
                  <Bar dataKey="Modified" stackId="a" fill="#C5B9A5" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="border border-[#E5E3DC] bg-white p-5 lg:col-span-5 space-y-3">
          <p className="font-mono-data text-[10px] uppercase text-[#737A78]">View Selection</p>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'all', label: `All (${contentChanges.length})` },
                { id: 'added', label: `Added (${contentChanges.filter((c) => c.changeType === 'added').length})` },
                { id: 'removed', label: `Removed (${contentChanges.filter((c) => c.changeType === 'removed').length})` },
                { id: 'modified', label: `Modified (${contentChanges.filter((c) => c.changeType === 'modified').length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`border px-3 py-2 text-xs font-medium text-left ${
                  activeTab === tab.id
                    ? 'border-[#202C35] bg-[#202C35] text-white'
                    : 'border-[#E5E3DC] bg-[#F6F5F0] text-[#202C35]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid gap-2 pt-2 sm:grid-cols-2">
            <select
              aria-label="Filter by domain"
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value)}
              className="border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-1.5 text-xs"
            >
              <option value="all">All domains</option>
              {domains.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by unit"
              value={unitFilter}
              onChange={(e) => setUnitFilter(e.target.value)}
              className="border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-1.5 text-xs"
            >
              <option value="all">All units</option>
              {uniqueUnits.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by evidence availability"
              value={evidenceFilter}
              onChange={(e) => setEvidenceFilter(e.target.value)}
              className="border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-1.5 text-xs"
            >
              <option value="all">Any evidence status</option>
              <option value="has">Has linked evidence</option>
              <option value="missing">Missing evidence</option>
            </select>
            <select
              aria-label="Filter by review status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-1.5 text-xs"
            >
              <option value="all">All statuses</option>
              <option value="Reviewed">Reviewed</option>
              <option value="Pending review">Pending review</option>
              <option value="Flagged">Flagged</option>
            </select>
          </div>
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#737A78]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter content labels..."
              className="w-full border border-[#E5E3DC] bg-[#F6F5F0] py-1.5 pl-8 pr-3 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Cards + Side-by-side Split Viewer */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className={`block w-full border p-4 text-left transition-colors ${
                selectedItem?.id === item.id
                  ? 'border-[#202C35] bg-white'
                  : 'border-[#E5E3DC] bg-[#F6F5F0]/70 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`border px-2 py-0.5 font-mono-data text-[10px] uppercase ${badgeStyle(item.changeType)}`}>
                  {item.changeType}
                </span>
                <span className="font-mono-data text-[10px] text-[#737A78]">{item.reviewStatus}</span>
              </div>
              <h3 className="mt-2 font-serif-editorial text-lg text-[#202C35]">
                {item.constructOrLabel}
              </h3>
              <p className="mt-1 text-xs text-[#737A78]">{item.reason}</p>
              <p className="mt-2 font-mono-data text-[10px] text-[#737A78]">
                {item.originalRef} → {item.redesignedRef}
              </p>
            </button>
          ))}
        </div>

        {/* Side-by-side Comparison Viewer */}
        <div className="border border-[#E5E3DC] bg-white p-5 lg:col-span-7">
          {selectedItem ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E3DC] pb-3">
                <div>
                  <span className="font-mono-data text-[10px] uppercase text-[#829589]">
                    <Columns className="mr-1 inline h-3 w-3" />
                    Side-by-Side Document Excerpt Comparison
                  </span>
                  <h2 className="font-serif-editorial text-xl text-[#202C35]">
                    {selectedItem.constructOrLabel}
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 border border-[#E5E3DC] bg-[#F6F5F0] px-2.5 py-1 text-[11px] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={syncScroll}
                      onChange={(e) => setSyncScroll(e.target.checked)}
                    />
                    <Link2 className="h-3 w-3" />
                    Sync scroll
                  </label>
                  <select
                    aria-label="Update change review status"
                    value={selectedItem.reviewStatus}
                    onChange={(e) =>
                      updateContentChangeStatus(
                        selectedItem.id,
                        e.target.value as ContentChange['reviewStatus']
                      )
                    }
                    className="border border-[#E5E3DC] bg-white px-2 py-1 text-xs"
                  >
                    <option value="Reviewed">Reviewed</option>
                    <option value="Pending review">Pending review</option>
                    <option value="Flagged">Flagged</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div
                  ref={leftPaneRef}
                  onScroll={() => handleSyncScroll('left')}
                  className="h-56 overflow-y-auto border border-[#E5E3DC] bg-[#F6F5F0] p-4"
                >
                  <p className="font-mono-data text-[10px] uppercase text-[#737A78]">
                    Original RTS · {selectedItem.originalRef}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#202C35]">
                    {selectedItem.originalExcerpt}
                  </p>
                  <p className="mt-4 text-[11px] text-[#737A78]">
                    Illustrative comparison passage — synchronized scroll enabled when active.
                  </p>
                </div>

                <div
                  ref={rightPaneRef}
                  onScroll={() => handleSyncScroll('right')}
                  className="h-56 overflow-y-auto border border-[#829589] bg-[#EBF3EE]/40 p-4"
                >
                  <p className="font-mono-data text-[10px] uppercase text-[#26543F]">
                    Reimagined RTS · {selectedItem.redesignedRef}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#202C35]">
                    {selectedItem.redesignedExcerpt}
                  </p>
                  <p className="mt-4 text-[11px] text-[#737A78]">
                    Evidence IDs: {selectedItem.evidenceIds.join(', ')}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-[#737A78]">Select a content change card to inspect side-by-side excerpts.</p>
          )}
        </div>
      </div>
    </div>
  );
}
