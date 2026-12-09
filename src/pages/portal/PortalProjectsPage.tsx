import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { PortalLayout } from '../../components/portal/PortalLayout';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { useDemo } from '../../context/DemoContext';

export const PortalProjectsPage: React.FC = () => {
  const { userProjects, createProject } = useDemo();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'All' | 'Residential' | 'Commercial' | 'Hospitality'>('All');
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    name: '',
    referenceNumber: `SDA-PRJ-2026-0${Math.floor(30 + Math.random() * 60)}`,
    classification: 'Residential' as 'Residential' | 'Commercial' | 'Hospitality',
    clientName: '',
    location: '',
    description: '',
    expectedCompletion: '2027-06-30'
  });

  const filtered =
    filter === 'All' ? userProjects : userProjects.filter((p) => p.classification === filter);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const created = createProject({
      ...form,
      name: form.name.trim(),
      status: 'In Curation'
    });
    setModalOpen(false);
    navigate(`/portal/projects/${created.id}`);
  };

  return (
    <PortalLayout>
      <div className="space-y-8">
        <div className="pb-6 border-b border-limestone flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="editorial-label-bronze">PROJECT WORKSPACE (SAMPLE PROJECTS)</p>
            <h1 className="font-serif text-4xl text-charcoal mt-1">Client Projects</h1>
            <p className="text-sm text-stone mt-1">
              Organize curated artwork, specifications, reference elevations, and quotation
              requests by client project.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
            <Plus className="w-4 h-4" />
            <span>Create Project</span>
          </Button>
        </div>

        {/* Classification Filter */}
        <div className="flex flex-wrap gap-2">
          {(['All', 'Residential', 'Commercial', 'Hospitality'] as const).map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => setFilter(cls)}
              className={`px-3.5 py-1.5 text-xs uppercase tracking-[0.14em] border transition-colors ${
                filter === cls
                  ? 'bg-olive text-porcelain border-olive'
                  : 'bg-gallery text-charcoal/80 border-limestone hover:border-charcoal'
              }`}
            >
              {cls}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj) => (
            <Link
              key={proj.id}
              to={`/portal/projects/${proj.id}`}
              className="group bg-gallery border border-limestone p-6 flex flex-col justify-between space-y-6 hover:border-olive transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="editorial-label-bronze">{proj.classification}</span>
                  <span className="px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] bg-ivory border border-limestone text-charcoal">
                    {proj.status}
                  </span>
                </div>
                <h2 className="font-serif text-2xl text-charcoal group-hover:text-olive transition-colors">
                  {proj.name}
                </h2>
                <p className="text-xs text-stone">
                  Ref: {proj.referenceNumber} · {proj.location}
                </p>
                <p className="text-sm text-stone line-clamp-2 leading-relaxed">
                  {proj.description}
                </p>
              </div>

              <div className="pt-4 border-t border-limestone flex items-center justify-between text-xs">
                <span className="text-charcoal font-medium">
                  {proj.artworkIds.length} selected artwork{proj.artworkIds.length === 1 ? '' : 's'}
                </span>
                <span className="inline-flex items-center gap-1 text-olive uppercase tracking-[0.14em]">
                  <span>Open</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Create Project Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create New Project"
        subtitle="PROFESSIONAL WORKSPACE"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block editorial-label mb-1.5">Project Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., The Chelsea Townhouse"
                className="w-full bg-gallery border border-limestone px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block editorial-label mb-1.5">Reference Number</label>
              <input
                type="text"
                value={form.referenceNumber}
                onChange={(e) => setForm({ ...form, referenceNumber: e.target.value })}
                className="w-full bg-gallery border border-limestone px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block editorial-label mb-1.5">Project Classification</label>
              <select
                value={form.classification}
                onChange={(e) =>
                  setForm({
                    ...form,
                    classification: e.target.value as 'Residential' | 'Commercial' | 'Hospitality'
                  })
                }
                className="w-full bg-gallery border border-limestone px-3.5 py-2.5 text-sm"
              >
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Hospitality">Hospitality</option>
              </select>
            </div>
            <div>
              <label className="block editorial-label mb-1.5">Client / Organization</label>
              <input
                type="text"
                value={form.clientName}
                onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                placeholder="Client name (sample)"
                className="w-full bg-gallery border border-limestone px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block editorial-label mb-1.5">Location</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="City, Country"
                className="w-full bg-gallery border border-limestone px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block editorial-label mb-1.5">Expected Completion</label>
              <input
                type="date"
                value={form.expectedCompletion}
                onChange={(e) => setForm({ ...form, expectedCompletion: e.target.value })}
                className="w-full bg-gallery border border-limestone px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block editorial-label mb-1.5">Project Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full bg-gallery border border-limestone px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create Project
            </Button>
          </div>
        </form>
      </Modal>
    </PortalLayout>
  );
};
