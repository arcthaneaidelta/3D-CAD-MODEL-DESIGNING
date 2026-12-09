import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, FolderPlus, Maximize2, MessageSquare } from 'lucide-react';
import { PortalLayout } from '../../components/portal/PortalLayout';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { ImageLightbox } from '../../components/common/ImageLightbox';
import { useDemo } from '../../context/DemoContext';

export const PortalArtworkDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const {
    artworks,
    savedArtworkIds,
    toggleSaveArtwork,
    userProjects,
    addArtworkToProject,
    createProject,
    currentUser,
    showToast
  } = useDemo();

  const artIndex = Math.max(
    0,
    artworks.findIndex((a) => a.id === id)
  );
  const art = artworks[artIndex] ?? artworks[0];
  const saved = savedArtworkIds.includes(art.id);
  const discount = currentUser?.tradeDiscount ?? 35;
  const tradePrice = Math.round(art.illustrativeListPrice * (1 - discount / 100));

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(userProjects[0]?.id ?? '');
  const [newProjectName, setNewProjectName] = useState('');
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryNote, setInquiryNote] = useState('');

  const handleAddToProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProjectName.trim()) {
      const created = createProject({
        name: newProjectName.trim(),
        referenceNumber: `SDA-PRJ-2026-${Math.floor(100 + Math.random() * 899)}`,
        classification: 'Residential',
        clientName: 'Studio Client (Sample)',
        location: currentUser?.location ?? 'New York, NY',
        description: `Created from artwork selection: ${art.title}.`,
        expectedCompletion: '2027-06-01',
        status: 'In Curation'
      });
      addArtworkToProject(created.id, art.id);
      setNewProjectName('');
      setProjectModalOpen(false);
      return;
    }
    if (selectedProjectId) {
      addArtworkToProject(selectedProjectId, art.id);
      setProjectModalOpen(false);
    }
  };

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setInquiryOpen(false);
    setInquiryNote('');
    showToast(`Project specification inquiry sent for "${art.title}" (demonstration)`);
  };

  return (
    <PortalLayout>
      <div className="space-y-8">
        <Link
          to="/portal/collections"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-stone hover:text-charcoal"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Exclusive Collections</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Artwork Presentation */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative group bg-ivory border border-limestone overflow-hidden aspect-[4/3]">
              <img src={art.image} alt={art.title} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open fullscreen lightbox"
                className="absolute bottom-4 right-4 px-3.5 py-2 bg-porcelain/90 border border-limestone text-xs uppercase tracking-[0.14em] inline-flex items-center gap-2 hover:bg-gallery"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Inspect Fullscreen</span>
              </button>
            </div>
            {art.detailImage && (
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[16/10] bg-ivory border border-limestone overflow-hidden">
                  <img
                    src={art.detailImage}
                    alt={`${art.title} surface detail`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-gallery border border-limestone p-4 flex flex-col justify-center">
                  <p className="editorial-label-bronze mb-1">SURFACE & MATERIALITY</p>
                  <p className="text-xs text-stone leading-relaxed">
                    Close-up demonstration detail showing brushwork, mineral pigment layering, and
                    natural substrate texture.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Specifications & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="editorial-label-bronze">{art.collectionName}</p>
              <h1 className="font-serif text-4xl text-charcoal">{art.title}</h1>
              <p className="text-xs text-stone">
                {art.artistAttribution} · {art.category} · {art.style}
              </p>
            </div>

            <p className="text-sm text-charcoal/85 leading-relaxed">{art.description}</p>

            {/* Illustrative Trade Pricing Box */}
            <div className="bg-gallery border border-limestone p-5 space-y-1">
              <p className="editorial-label">ILLUSTRATIVE TRADE PRICING ({discount}% TIER)</p>
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl text-olive">
                  ${tradePrice.toLocaleString()}
                </span>
                <span className="text-xs text-stone line-through">
                  ${art.illustrativeListPrice.toLocaleString()} List
                </span>
              </div>
              <p className="text-[11px] text-stone">
                Demonstration figure only. Authoritative commercial pricing is managed in
                WooCommerce.
              </p>
            </div>

            {/* Three Functional Actions */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button
                  variant={saved ? 'secondary' : 'primary'}
                  onClick={() => toggleSaveArtwork(art.id)}
                  className="w-full"
                >
                  <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                  <span>{saved ? 'Saved' : 'Save Artwork'}</span>
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setProjectModalOpen(true)}
                  className="w-full"
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                  <span>Add to Project</span>
                </Button>
              </div>
              <Button
                variant="ghost"
                onClick={() => setInquiryOpen(true)}
                className="w-full border border-limestone bg-gallery"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Request Project Information</span>
              </Button>
            </div>

            {/* Specification Details */}
            <div className="border-t border-limestone pt-5 space-y-4 text-sm">
              <div>
                <p className="editorial-label mb-1">DIMENSIONS</p>
                <p className="text-charcoal">{art.dimensions}</p>
              </div>
              <div>
                <p className="editorial-label mb-1">MATERIALS & MEDIUM</p>
                <p className="text-charcoal">{art.medium}</p>
              </div>
              <div>
                <p className="editorial-label mb-1">PRESENTATION & FRAMING OPTIONS</p>
                <div className="flex flex-wrap gap-2 mt-1.5">
                  {art.framingOptions.map((f) => (
                    <span
                      key={f}
                      className="px-2.5 py-1 bg-ivory border border-limestone text-xs text-charcoal"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="editorial-label mb-1">INSTALLATION INFORMATION</p>
                <p className="text-xs text-stone leading-relaxed">{art.installationNotes}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add to Project Modal */}
      <Modal
        open={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
        title="Add Artwork to Project"
        subtitle={art.title}
      >
        <form onSubmit={handleAddToProject} className="space-y-5">
          {userProjects.length > 0 && (
            <div>
              <label className="block editorial-label mb-2">Select Existing Project</label>
              <div className="space-y-2">
                {userProjects.map((p) => (
                  <label
                    key={p.id}
                    className={`flex items-center justify-between p-3.5 border cursor-pointer ${
                      selectedProjectId === p.id && !newProjectName
                        ? 'border-olive bg-ivory'
                        : 'border-limestone bg-gallery'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="project"
                        checked={selectedProjectId === p.id && !newProjectName}
                        onChange={() => {
                          setSelectedProjectId(p.id);
                          setNewProjectName('');
                        }}
                        className="accent-olive"
                      />
                      <span>
                        <span className="block text-sm font-medium text-charcoal">{p.name}</span>
                        <span className="block text-xs text-stone">
                          {p.classification} · {p.artworkIds.length} artworks
                        </span>
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-limestone">
            <label className="block editorial-label mb-1.5">Or Create a New Project</label>
            <input
              type="text"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              placeholder="e.g., Belgravia Penthouse Residence"
              className="w-full bg-gallery border border-limestone px-4 py-2.5 text-sm"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={() => setProjectModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Confirm Selection
            </Button>
          </div>
        </form>
      </Modal>

      {/* Request Project Info Modal */}
      <Modal
        open={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        title="Request Project Information"
        subtitle={art.title}
      >
        <form onSubmit={handleInquiry} className="space-y-4">
          <p className="text-sm text-stone">
            Request custom framing finishes, lead times, or architectural scale drawings for{' '}
            <strong className="text-charcoal">{art.title}</strong>.
          </p>
          <textarea
            rows={4}
            required
            value={inquiryNote}
            onChange={(e) => setInquiryNote(e.target.value)}
            placeholder="Share wall dimensions, framing preferences, or project schedule..."
            className="w-full bg-gallery border border-limestone px-4 py-3 text-sm"
          />
          <div className="flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setInquiryOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Send Request
            </Button>
          </div>
        </form>
      </Modal>

      <ImageLightbox
        artworks={artworks}
        currentIndex={lightboxOpen ? artIndex : null}
        onClose={() => setLightboxOpen(false)}
        onNavigate={() => {}}
      />
    </PortalLayout>
  );
};
