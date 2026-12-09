import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, FileText, Plus, Send, Trash2, Upload } from 'lucide-react';
import { PortalLayout } from '../../components/portal/PortalLayout';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { useDemo } from '../../context/DemoContext';
import { Project } from '../../types';

export const PortalProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    userProjects,
    artworks,
    updateProject,
    deleteProject,
    addArtworkToProject,
    removeArtworkFromProject,
    addProjectFile,
    addProjectMessage,
    submitQuotation
  } = useDemo();

  const project = userProjects.find((p) => p.id === id) ?? userProjects[0];

  const [tab, setTab] = useState<'overview' | 'artwork' | 'files' | 'communications' | 'activity'>('overview');
  const [notesDraft, setNotesDraft] = useState(project?.notes ?? '');
  const [messageText, setMessageText] = useState('');
  const [addArtOpen, setAddArtOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [quoteQty, setQuoteQty] = useState(1);
  const [quoteReq, setQuoteReq] = useState('');

  if (!project) {
    return (
      <PortalLayout>
        <div className="py-16 text-center space-y-4">
          <p className="font-serif text-2xl">Project not found.</p>
          <Button to="/portal/projects" variant="secondary">
            Return to Projects
          </Button>
        </div>
      </PortalLayout>
    );
  }

  const projectArtworks = artworks.filter((a) => project.artworkIds.includes(a.id));
  const availableArtworks = artworks.filter((a) => !project.artworkIds.includes(a.id));

  const handleStatusChange = (status: Project['status']) => {
    updateProject(project.id, { status });
  };

  const handleSaveNotes = () => {
    updateProject(project.id, { notes: notesDraft });
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    addProjectMessage(project.id, messageText.trim());
    setMessageText('');
  };

  const handleQuotationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitQuotation({
      projectId: project.id,
      projectName: project.name,
      artworkIds: project.artworkIds,
      estimatedQuantity: quoteQty,
      classification: project.classification,
      requirements: quoteReq
    });
    setQuoteOpen(false);
    setQuoteReq('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.split('.').pop()?.toUpperCase() || 'FILE';
    const sizeMb = `${Math.max(0.2, file.size / (1024 * 1024)).toFixed(1)} MB`;
    addProjectFile(project.id, file.name, ext, sizeMb);
  };

  return (
    <PortalLayout>
      <div className="space-y-8">
        <div>
          <Link
            to="/portal/projects"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-stone hover:text-charcoal mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-limestone">
            <div className="space-y-1.5">
              <p className="editorial-label-bronze">
                {project.classification} · {project.referenceNumber}
              </p>
              <h1 className="font-serif text-4xl text-charcoal">{project.name}</h1>
              <p className="text-sm text-stone">
                {project.clientName} · {project.location} · Target Completion:{' '}
                {project.expectedCompletion}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={project.status}
                onChange={(e) => handleStatusChange(e.target.value as Project['status'])}
                aria-label="Project status"
                className="bg-gallery border border-limestone px-3 py-2 text-xs uppercase tracking-[0.12em]"
              >
                <option value="In Curation">In Curation</option>
                <option value="Specification Review">Specification Review</option>
                <option value="Quotation Requested">Quotation Requested</option>
                <option value="Approved">Approved</option>
              </select>
              <Button variant="primary" size="sm" onClick={() => setQuoteOpen(true)}>
                Request Quotation
              </Button>
              <Button variant="danger" size="sm" onClick={() => setDeleteOpen(true)}>
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-limestone pb-3">
          {[
            { id: 'overview', label: 'Overview & Specs' },
            { id: 'artwork', label: `Selected Artwork (${projectArtworks.length})` },
            { id: 'files', label: `Reference Materials (${project.referenceFiles.length})` },
            { id: 'communications', label: `Communications (${project.communications.length})` },
            { id: 'activity', label: 'Activity History' }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors ${
                tab === t.id
                  ? 'bg-olive text-porcelain'
                  : 'bg-gallery text-charcoal/80 border border-limestone hover:border-charcoal'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab: Overview */}
        {tab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-gallery border border-limestone p-6 space-y-5">
              <h2 className="font-serif text-2xl text-charcoal">Project Description</h2>
              <p className="text-sm text-stone leading-relaxed">{project.description}</p>

              <div className="pt-4 border-t border-limestone space-y-3">
                <label className="block editorial-label">STUDIO NOTES & INSTALLATION SPECS</label>
                <textarea
                  rows={4}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  className="w-full bg-porcelain border border-limestone p-3.5 text-sm"
                />
                <Button variant="secondary" size="sm" onClick={handleSaveNotes}>
                  Save Project Notes
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-gallery border border-limestone p-6 space-y-4">
              <p className="editorial-label-bronze">SPECIFICATION SUMMARY</p>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-limestone">
                  <span className="text-stone">Selected Artworks</span>
                  <span className="font-medium">{projectArtworks.length}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-limestone">
                  <span className="text-stone">Reference Files</span>
                  <span className="font-medium">{project.referenceFiles.length}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-limestone">
                  <span className="text-stone">Last Updated</span>
                  <span className="font-medium">{project.updatedAt}</span>
                </div>
              </div>
              <Button variant="primary" size="sm" className="w-full" onClick={() => setAddArtOpen(true)}>
                <Plus className="w-4 h-4" />
                <span>Add Artwork to Project</span>
              </Button>
            </div>
          </div>
        )}

        {/* Tab: Selected Artwork */}
        {tab === 'artwork' && (
          <div className="space-y-5">
            <div className="flex justify-end">
              <Button variant="primary" size="sm" onClick={() => setAddArtOpen(true)}>
                <Plus className="w-4 h-4" />
                <span>Add Artwork</span>
              </Button>
            </div>
            {projectArtworks.length === 0 ? (
              <div className="bg-gallery border border-limestone p-12 text-center text-sm text-stone">
                No artworks assigned to this project yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projectArtworks.map((art) => (
                  <div key={art.id} className="bg-gallery border border-limestone flex flex-col sm:flex-row">
                    <Link to={`/portal/artwork/${art.id}`} className="sm:w-44 aspect-[4/3] sm:aspect-auto bg-ivory shrink-0">
                      <img src={art.image} alt={art.title} className="w-full h-full object-cover" />
                    </Link>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <p className="editorial-label">{art.collectionName}</p>
                        <Link to={`/portal/artwork/${art.id}`} className="font-serif text-2xl text-charcoal hover:text-olive">
                          {art.title}
                        </Link>
                        <p className="text-xs text-stone mt-1">{art.dimensions}</p>
                        <p className="text-xs text-stone mt-0.5">{art.medium}</p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-limestone">
                        <Link to={`/portal/artwork/${art.id}`} className="text-xs text-olive hover:underline">
                          Specifications →
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeArtworkFromProject(project.id, art.id)}
                          className="text-xs text-stone hover:text-red-800"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab: Reference Files */}
        {tab === 'files' && (
          <div className="bg-gallery border border-limestone p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl text-charcoal">Reference Materials</h2>
                <p className="text-xs text-stone">
                  Attach elevations, lighting plans, or finish palettes (stored locally in demo state).
                </p>
              </div>
              <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-olive text-porcelain text-xs uppercase tracking-[0.14em] cursor-pointer hover:bg-olive-dark">
                <Upload className="w-3.5 h-3.5" />
                <span>Attach Sample File</span>
                <input type="file" className="hidden" onChange={handleFileUpload} />
              </label>
            </div>

            {project.referenceFiles.length === 0 ? (
              <p className="text-sm text-stone py-6">No reference files uploaded yet.</p>
            ) : (
              <div className="divide-y divide-limestone">
                {project.referenceFiles.map((f) => (
                  <div key={f.id} className="py-3.5 flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-3">
                      <FileText className="w-4 h-4 text-bronze" />
                      <span>{f.name}</span>
                    </span>
                    <span className="text-xs text-stone">
                      {f.type} · {f.size} · {f.uploadedAt}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab: Communications */}
        {tab === 'communications' && (
          <div className="bg-gallery border border-limestone p-6 space-y-6">
            <h2 className="font-serif text-2xl text-charcoal">Project Communications</h2>
            <div className="space-y-4">
              {project.communications.length === 0 ? (
                <p className="text-sm text-stone">No messages yet. Start a thread with Sheffield Advisory.</p>
              ) : (
                project.communications.map((c) => (
                  <div
                    key={c.id}
                    className={`p-4 border ${
                      c.role === 'Sheffield Advisory'
                        ? 'bg-ivory border-limestone'
                        : 'bg-porcelain border-limestone'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-medium text-charcoal">
                        {c.sender} <span className="text-bronze">({c.role})</span>
                      </span>
                      <span className="text-stone">{c.timestamp}</span>
                    </div>
                    <p className="text-sm text-charcoal/85">{c.message}</p>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleSendMessage} className="flex gap-3 pt-4 border-t border-limestone">
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Write a note to Sheffield Professional Advisory..."
                className="flex-1 bg-porcelain border border-limestone px-4 py-2.5 text-sm"
              />
              <Button type="submit" variant="primary" size="sm">
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </Button>
            </form>
          </div>
        )}

        {/* Tab: Activity */}
        {tab === 'activity' && (
          <div className="bg-gallery border border-limestone p-6 space-y-4">
            <h2 className="font-serif text-2xl text-charcoal">Project Activity</h2>
            <div className="divide-y divide-limestone">
              {project.activity.map((act) => (
                <div key={act.id} className="py-3.5 flex items-center justify-between gap-4 text-sm">
                  <span className="text-charcoal">{act.description}</span>
                  <span className="text-xs text-stone shrink-0">{act.timestamp}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add Artwork Modal */}
      <Modal open={addArtOpen} onClose={() => setAddArtOpen(false)} title="Add Artwork to Project">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {availableArtworks.map((art) => (
            <div key={art.id} className="border border-limestone bg-gallery p-3 flex items-center gap-3">
              <img src={art.image} alt={art.title} className="w-16 h-12 object-cover shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="font-serif text-base text-charcoal truncate">{art.title}</p>
                <p className="text-[11px] text-stone truncate">{art.collectionName}</p>
              </div>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  addArtworkToProject(project.id, art.id);
                  setAddArtOpen(false);
                }}
              >
                Add
              </Button>
            </div>
          ))}
        </div>
      </Modal>

      {/* Quotation Modal */}
      <Modal open={quoteOpen} onClose={() => setQuoteOpen(false)} title="Submit Project Quotation Request">
        <form onSubmit={handleQuotationSubmit} className="space-y-4">
          <p className="text-sm text-stone">
            Request a trade quotation for <strong className="text-charcoal">{project.name}</strong>{' '}
            ({projectArtworks.length} selected artwork{projectArtworks.length === 1 ? '' : 's'}).
          </p>
          <div>
            <label className="block editorial-label mb-1.5">Estimated Total Quantity</label>
            <input
              type="number"
              min={1}
              value={quoteQty}
              onChange={(e) => setQuoteQty(Number(e.target.value))}
              className="w-full bg-gallery border border-limestone px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block editorial-label mb-1.5">Additional Requirements</label>
            <textarea
              rows={3}
              value={quoteReq}
              onChange={(e) => setQuoteReq(e.target.value)}
              placeholder="Framing finishes, crated shipping, installation timeline..."
              className="w-full bg-gallery border border-limestone px-4 py-2.5 text-sm"
            />
          </div>
          <div className="flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setQuoteOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Submit Quotation Request
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <Modal open={deleteOpen} onClose={() => setDeleteOpen(false)} title="Delete Demonstration Project">
        <div className="space-y-4">
          <p className="text-sm text-stone">
            Are you sure you want to remove <strong className="text-charcoal">{project.name}</strong>{' '}
            from your demonstration workspace?
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                deleteProject(project.id);
                navigate('/portal/projects');
              }}
            >
              Confirm Delete
            </Button>
          </div>
        </div>
      </Modal>
    </PortalLayout>
  );
};
