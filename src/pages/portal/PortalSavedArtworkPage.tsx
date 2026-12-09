import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { PortalLayout } from '../../components/portal/PortalLayout';
import { Button } from '../../components/common/Button';
import { useDemo } from '../../context/DemoContext';

export const PortalSavedArtworkPage: React.FC = () => {
  const { artworks, savedArtworkIds, toggleSaveArtwork } = useDemo();
  const saved = artworks.filter((a) => savedArtworkIds.includes(a.id));

  return (
    <PortalLayout>
      <div className="space-y-8">
        <div className="pb-6 border-b border-limestone flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="editorial-label-bronze">STUDIO SHORTLIST</p>
            <h1 className="font-serif text-4xl text-charcoal mt-1">Saved Artwork</h1>
            <p className="text-sm text-stone mt-1">
              {saved.length} saved work{saved.length === 1 ? '' : 's'} persisted in your local
              demonstration session.
            </p>
          </div>
          <Button to="/portal/collections" variant="secondary" size="sm">
            Browse Collections
          </Button>
        </div>

        {saved.length === 0 ? (
          <div className="bg-gallery border border-limestone py-16 px-6 text-center space-y-4">
            <p className="font-serif text-2xl text-charcoal">Your shortlist is currently empty.</p>
            <p className="text-sm text-stone max-w-md mx-auto">
              Save works from Premier Signature Collections to compare pieces and assign them to
              client projects.
            </p>
            <Button to="/portal/collections" variant="primary" size="sm">
              Explore Collections
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {saved.map((art) => (
              <article key={art.id} className="bg-gallery border border-limestone flex flex-col">
                <Link to={`/portal/artwork/${art.id}`} className="aspect-[4/3] overflow-hidden bg-ivory">
                  <img
                    src={art.image}
                    alt={art.title}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="editorial-label">{art.collectionName}</p>
                    <Link to={`/portal/artwork/${art.id}`}>
                      <h2 className="font-serif text-2xl text-charcoal mt-1 hover:text-olive">
                        {art.title}
                      </h2>
                    </Link>
                    <p className="text-xs text-stone mt-1">{art.dimensions}</p>
                  </div>
                  <div className="pt-3 border-t border-limestone flex items-center justify-between">
                    <Link
                      to={`/portal/artwork/${art.id}`}
                      className="text-xs uppercase tracking-[0.14em] text-olive hover:underline"
                    >
                      Open Details →
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleSaveArtwork(art.id)}
                      className="inline-flex items-center gap-1.5 text-xs text-stone hover:text-red-800"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </PortalLayout>
  );
};
