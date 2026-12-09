import React, { useState } from 'react';
import { Plus, Star, Trash2 } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { useDemo } from '../../context/DemoContext';
import { ResourceCategory, ResourceItem } from '../../types';

const CATEGORIES: ResourceCategory[] = [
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

export const AdminResourcesPage: React.FC = () => {
  const { resources, addResource, updateResource, deleteResource } = useDemo();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: '',
    category: 'Collection Catalogs' as ResourceCategory,
    documentType: 'PDF' as ResourceItem['documentType'],
    fileSize: '4.5 MB',
    accessLevel: 'Approved Members' as ResourceItem['accessLevel'],
    description: '',
    thumbnail: '/images/hero-interior.jpg',
    featured: false,
    sampleSummary: 'Demonstration resource added through Demo Administration.'
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addResource(form);
    setModalOpen(false);
    setForm({ ...form, title: '', description: '' });
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="pb-6 border-b border-limestone flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="editorial-label-bronze">CONTENT GOVERNANCE</p>
            <h1 className="font-serif text-4xl text-charcoal mt-1">Resource Management</h1>
            <p className="text-sm text-stone mt-1">
              Changes made here immediately reflect in the Member Portal Resource Library.
            </p>
          </div>
          <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
            <Plus className="w-4 h-4" />
            <span>Add Resource</span>
          </Button>
        </div>

        <div className="bg-gallery border border-limestone divide-y divide-limestone">
          {resources.map((r) => (
            <div
              key={r.id}
              className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <img src={r.thumbnail} alt={r.title} className="w-16 h-12 object-cover shrink-0" />
                <div>
                  <p className="font-serif text-xl text-charcoal">{r.title}</p>
                  <p className="text-xs text-stone">
                    {r.category} · {r.documentType} ({r.fileSize}) · Updated {r.updatedAt}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={r.accessLevel}
                  onChange={(e) =>
                    updateResource(r.id, {
                      accessLevel: e.target.value as ResourceItem['accessLevel']
                    })
                  }
                  aria-label="Access level"
                  className="bg-porcelain border border-limestone px-2.5 py-1.5 text-xs"
                >
                  <option value="Approved Members">Approved Members</option>
                  <option value="All Trade Tiers">All Trade Tiers</option>
                  <option value="Senior Trade">Senior Trade</option>
                </select>

                <button
                  type="button"
                  onClick={() => updateResource(r.id, { featured: !r.featured })}
                  aria-label="Toggle featured"
                  className={`p-2 border ${
                    r.featured
                      ? 'bg-bronze/15 border-bronze text-bronze'
                      : 'border-limestone text-stone'
                  }`}
                >
                  <Star className={`w-4 h-4 ${r.featured ? 'fill-current' : ''}`} />
                </button>

                <button
                  type="button"
                  onClick={() => deleteResource(r.id)}
                  aria-label="Delete resource"
                  className="p-2 border border-limestone text-stone hover:text-red-800"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Demonstration Resource">
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block editorial-label mb-1">Resource Title *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full bg-gallery border border-limestone px-3.5 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block editorial-label mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as ResourceCategory })}
                className="w-full bg-gallery border border-limestone px-3.5 py-2 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block editorial-label mb-1">Access Classification</label>
              <select
                value={form.accessLevel}
                onChange={(e) =>
                  setForm({ ...form, accessLevel: e.target.value as ResourceItem['accessLevel'] })
                }
                className="w-full bg-gallery border border-limestone px-3.5 py-2 text-sm"
              >
                <option value="Approved Members">Approved Members</option>
                <option value="All Trade Tiers">All Trade Tiers</option>
                <option value="Senior Trade">Senior Trade</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block editorial-label mb-1">Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full bg-gallery border border-limestone px-3.5 py-2 text-sm"
            />
          </div>
          <div className="flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add Resource
            </Button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
};
