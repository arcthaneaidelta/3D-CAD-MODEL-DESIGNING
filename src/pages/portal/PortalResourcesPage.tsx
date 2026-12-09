import React, { useMemo, useState } from 'react';
import { Download, Eye, Grid, List, Search } from 'lucide-react';
import { PortalLayout } from '../../components/portal/PortalLayout';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { useDemo } from '../../context/DemoContext';
import { ResourceCategory, ResourceItem } from '../../types';

const CATEGORIES: ('All' | ResourceCategory)[] = [
  'All',
  'Collection Catalogs',
  'Artwork Tear Sheets',
  'Product Specifications',
  'High-Resolution Artwork',
  'Professional Presentations',
  'Educational Publications',
  'Designers Scribe',
  'Installation Guides',
  'Commercial Resources'
];

export const PortalResourcesPage: React.FC = () => {
  const { resources, showToast } = useDemo();
  const [category, setCategory] = useState<'All' | ResourceCategory>('All');
  const [docType, setDocType] = useState('All');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [previewItem, setPreviewItem] = useState<ResourceItem | null>(null);

  const filtered = useMemo(() => {
    return resources.filter((r) => {
      if (category !== 'All' && r.category !== category) return false;
      if (docType !== 'All' && r.documentType !== docType) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          r.title.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [resources, category, docType, search]);

  const handleSampleDownload = (item: ResourceItem) => {
    const content = `WORLD OF SHEFFIELD — SHEFFIELD DESIGN ASSOCIATES\nDEMONSTRATION RESOURCE SUMMARY\n\nTitle: ${item.title}\nCategory: ${item.category}\nDocument Type: ${item.documentType}\nAccess Classification: ${item.accessLevel}\nUpdated: ${item.updatedAt}\n\nSummary:\n${item.description}\n\n${item.sampleSummary}\n\nNote: This is a demonstration file. Production delivery uses server-authorized secure storage.`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-demo.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded sample file for "${item.title}"`);
  };

  return (
    <PortalLayout>
      <div className="space-y-8">
        <div className="pb-6 border-b border-limestone space-y-2">
          <p className="editorial-label-bronze">PROPRIETARY STUDIO LIBRARY</p>
          <h1 className="font-serif text-4xl text-charcoal">Professional Resource Library</h1>
          <p className="text-sm text-stone">
            Search and download curated catalogs, artwork tear sheets, framing specifications, and
            installation guides.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-stone absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search catalogs, tear sheets, specifications..."
              className="w-full bg-gallery border border-limestone pl-10 pr-4 py-2.5 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as 'All' | ResourceCategory)}
              aria-label="Resource category"
              className="bg-gallery border border-limestone px-3 py-2 text-xs uppercase tracking-[0.1em]"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={docType}
              onChange={(e) => setDocType(e.target.value)}
              aria-label="Document type"
              className="bg-gallery border border-limestone px-3 py-2 text-xs uppercase tracking-[0.1em]"
            >
              <option value="All">All Types</option>
              <option value="PDF">PDF</option>
              <option value="GUIDE">GUIDE</option>
              <option value="DECK">DECK</option>
              <option value="ZIP">ZIP</option>
            </select>

            <div className="flex border border-limestone bg-gallery">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`p-2 ${viewMode === 'grid' ? 'bg-olive text-porcelain' : 'text-stone'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`p-2 ${viewMode === 'list' ? 'bg-olive text-porcelain' : 'text-stone'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Resource Listing */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <article key={item.id} className="bg-gallery border border-limestone flex flex-col">
                <div className="relative aspect-[16/9] overflow-hidden bg-ivory">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-woodland/90 text-porcelain text-[10px] uppercase tracking-[0.16em]">
                    {item.documentType} · {item.fileSize}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="editorial-label-bronze">{item.category}</p>
                    <h2 className="font-serif text-2xl text-charcoal leading-snug">{item.title}</h2>
                    <p className="text-xs text-stone leading-relaxed">{item.description}</p>
                  </div>
                  <div className="pt-3 border-t border-limestone flex items-center justify-between gap-2">
                    <span className="text-[11px] text-stone">{item.accessLevel}</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewItem(item)}
                        className="p-2 border border-limestone hover:border-charcoal text-charcoal"
                        aria-label="Preview resource"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSampleDownload(item)}
                        className="px-3 py-2 bg-olive text-porcelain text-[11px] uppercase tracking-[0.14em] inline-flex items-center gap-1.5 hover:bg-olive-dark"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-gallery border border-limestone divide-y divide-limestone">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-20 h-14 object-cover bg-ivory shrink-0"
                  />
                  <div>
                    <p className="editorial-label-bronze">
                      {item.category} · {item.documentType} ({item.fileSize})
                    </p>
                    <p className="font-serif text-xl text-charcoal">{item.title}</p>
                    <p className="text-xs text-stone">
                      Updated {item.updatedAt} · {item.accessLevel}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button size="sm" variant="secondary" onClick={() => setPreviewItem(item)}>
                    Preview
                  </Button>
                  <Button size="sm" variant="primary" onClick={() => handleSampleDownload(item)}>
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Preview Modal */}
      <Modal
        open={Boolean(previewItem)}
        onClose={() => setPreviewItem(null)}
        title={previewItem?.title}
        subtitle={`${previewItem?.category ?? ''} · ${previewItem?.documentType ?? ''}`}
      >
        {previewItem && (
          <div className="space-y-5">
            <div className="aspect-[16/9] overflow-hidden bg-ivory border border-limestone">
              <img
                src={previewItem.thumbnail}
                alt={previewItem.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4 bg-porcelain border border-limestone p-4 text-xs">
              <div>
                <p className="editorial-label">FORMAT</p>
                <p className="mt-1 font-medium">{previewItem.documentType} ({previewItem.fileSize})</p>
              </div>
              <div>
                <p className="editorial-label">UPDATED</p>
                <p className="mt-1 font-medium">{previewItem.updatedAt}</p>
              </div>
              <div>
                <p className="editorial-label">ACCESS</p>
                <p className="mt-1 font-medium">{previewItem.accessLevel}</p>
              </div>
            </div>
            <p className="text-sm text-charcoal/85 leading-relaxed">{previewItem.description}</p>
            <p className="text-xs text-stone bg-ivory p-4 border border-limestone">
              {previewItem.sampleSummary}
            </p>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setPreviewItem(null)}>
                Close
              </Button>
              <Button variant="primary" onClick={() => handleSampleDownload(previewItem)}>
                <Download className="w-3.5 h-3.5" />
                <span>Download Sample File</span>
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </PortalLayout>
  );
};
