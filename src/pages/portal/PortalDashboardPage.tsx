import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Calendar, FileText, FolderKanban } from 'lucide-react';
import { PortalLayout } from '../../components/portal/PortalLayout';
import { Button } from '../../components/common/Button';
import { useDemo } from '../../context/DemoContext';

export const PortalDashboardPage: React.FC = () => {
  const {
    currentUser,
    collections,
    artworks,
    savedArtworkIds,
    userProjects,
    resources,
    events,
    notifications
  } = useDemo();

  const savedArtworks = artworks.filter((a) => savedArtworkIds.includes(a.id)).slice(0, 4);
  const recentArtworks = artworks.slice(0, 4);
  const featuredResources = resources.slice(0, 3);
  const nextEvent = events[0];
  const recentNotifications = notifications.slice(0, 3);

  return (
    <PortalLayout>
      <div className="space-y-10">
        {/* Welcome Header */}
        <section className="pb-8 border-b border-limestone flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="editorial-label-bronze">
              APPROVED PROFESSIONAL MEMBER · {currentUser?.classification}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
              Good morning, {currentUser?.firstName ?? 'Alexandra'}.
            </h1>
            <p className="font-sans text-sm text-stone">
              Welcome to your Sheffield professional workspace.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button to="/portal/collections" variant="primary" size="sm" withArrow>
              Explore Collections
            </Button>
            <Button to="/portal/projects" variant="secondary" size="sm">
              Manage Projects
            </Button>
          </div>
        </section>

        {/* A. Professional Account Summary */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-gallery border border-limestone p-5 space-y-1">
            <p className="editorial-label">PROFESSIONAL PRACTICE</p>
            <p className="font-serif text-2xl text-charcoal">{currentUser?.company}</p>
            <p className="text-xs text-stone">{currentUser?.classification}</p>
          </div>
          <div className="bg-gallery border border-limestone p-5 space-y-1">
            <p className="editorial-label">TRADE PRIVILEGE</p>
            <p className="font-serif text-2xl text-olive">
              {currentUser?.tradeDiscount ?? 35}% Professional Discount
            </p>
            <Link to="/portal/pricing" className="text-xs text-bronze hover:underline">
              View Trade Privileges →
            </Link>
          </div>
          <div className="bg-gallery border border-limestone p-5 space-y-1">
            <p className="editorial-label">ACTIVE PROJECTS</p>
            <p className="font-serif text-2xl text-charcoal">{userProjects.length}</p>
            <Link to="/portal/projects" className="text-xs text-stone hover:text-charcoal">
              Open Project Workspace →
            </Link>
          </div>
          <div className="bg-gallery border border-limestone p-5 space-y-1">
            <p className="editorial-label">SAVED ARTWORK</p>
            <p className="font-serif text-2xl text-charcoal">{savedArtworkIds.length}</p>
            <Link to="/portal/saved-artwork" className="text-xs text-stone hover:text-charcoal">
              View Saved Selections →
            </Link>
          </div>
        </section>

        {/* B. Featured Collections */}
        <section className="space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <p className="editorial-label-bronze mb-1">EXCLUSIVE ACCESS</p>
              <h2 className="font-serif text-3xl text-charcoal">Featured Collections</h2>
            </div>
            <Link
              to="/portal/collections"
              className="link-underline inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-olive"
            >
              <span>Explore Collections</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {collections.slice(0, 3).map((col) => (
              <Link
                key={col.slug}
                to={`/portal/collections?collection=${col.slug}`}
                className="group bg-gallery border border-limestone overflow-hidden"
              >
                <div className="aspect-[16/10] overflow-hidden bg-ivory">
                  <img
                    src={col.heroImage}
                    alt={col.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  />
                </div>
                <div className="p-5">
                  <p className="editorial-label mb-1">{col.category}</p>
                  <h3 className="font-serif text-2xl text-charcoal group-hover:text-olive transition-colors">
                    {col.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* C & D: Active Projects + Saved Artwork */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Active Projects */}
          <div className="lg:col-span-7 bg-gallery border border-limestone p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-limestone pb-4">
              <div className="flex items-center gap-2.5">
                <FolderKanban className="w-4 h-4 text-olive" />
                <h2 className="font-serif text-2xl text-charcoal">Active Projects</h2>
              </div>
              <Link
                to="/portal/projects"
                className="text-xs uppercase tracking-[0.14em] text-olive hover:underline"
              >
                View All
              </Link>
            </div>

            <div className="divide-y divide-limestone">
              {userProjects.map((proj) => (
                <Link
                  key={proj.id}
                  to={`/portal/projects/${proj.id}`}
                  className="py-4 flex items-center justify-between gap-4 hover:bg-porcelain/60 px-2 -mx-2 transition-colors"
                >
                  <div>
                    <p className="font-serif text-xl text-charcoal">{proj.name}</p>
                    <p className="text-xs text-stone mt-0.5">
                      {proj.classification} · {proj.artworkIds.length} artworks · Updated{' '}
                      {proj.updatedAt}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] bg-ivory border border-limestone text-charcoal shrink-0">
                    {proj.status}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Saved Artwork */}
          <div className="lg:col-span-5 bg-gallery border border-limestone p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-limestone pb-4">
              <div className="flex items-center gap-2.5">
                <Bookmark className="w-4 h-4 text-bronze" />
                <h2 className="font-serif text-2xl text-charcoal">My Saved Artwork</h2>
              </div>
              <Link
                to="/portal/saved-artwork"
                className="text-xs uppercase tracking-[0.14em] text-olive hover:underline"
              >
                View All
              </Link>
            </div>

            {savedArtworks.length === 0 ? (
              <p className="text-sm text-stone py-6">
                No saved artwork yet. Browse collections to curate your studio shortlist.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {savedArtworks.map((art) => (
                  <Link key={art.id} to={`/portal/artwork/${art.id}`} className="group block">
                    <div className="aspect-[4/3] overflow-hidden bg-ivory">
                      <img
                        src={art.image}
                        alt={art.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <p className="font-serif text-base text-charcoal mt-2 truncate group-hover:text-olive">
                      {art.title}
                    </p>
                    <p className="text-[11px] text-stone truncate">{art.collectionName}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Recently Introduced Artwork */}
        <section className="space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <p className="editorial-label-bronze mb-1">NEW ADDITIONS</p>
              <h2 className="font-serif text-3xl text-charcoal">Recently Introduced Artwork</h2>
            </div>
            <Link
              to="/portal/collections"
              className="text-xs uppercase tracking-[0.14em] text-olive hover:underline"
            >
              Browse Full Catalog →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentArtworks.map((art) => (
              <Link
                key={art.id}
                to={`/portal/artwork/${art.id}`}
                className="group bg-gallery border border-limestone"
              >
                <div className="aspect-[4/3] overflow-hidden bg-ivory">
                  <img
                    src={art.image}
                    alt={art.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  />
                </div>
                <div className="p-4">
                  <p className="editorial-label">{art.collectionName}</p>
                  <h3 className="font-serif text-xl text-charcoal mt-1 group-hover:text-olive">
                    {art.title}
                  </h3>
                  <p className="text-xs text-stone mt-1">{art.dimensions}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Resources, Education & Announcements */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Resources */}
          <div className="bg-gallery border border-limestone p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 editorial-label-bronze">
                <FileText className="w-3.5 h-3.5" />
                PROFESSIONAL RESOURCES
              </span>
              <Link to="/portal/resources" className="text-xs text-olive hover:underline">
                Library →
              </Link>
            </div>
            <div className="space-y-3">
              {featuredResources.map((r) => (
                <Link
                  key={r.id}
                  to="/portal/resources"
                  className="block p-3 bg-porcelain border border-limestone hover:border-olive transition-colors"
                >
                  <p className="text-xs font-medium text-charcoal">{r.title}</p>
                  <p className="text-[11px] text-stone mt-0.5">
                    {r.category} · {r.documentType} ({r.fileSize})
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Upcoming Education */}
          <div className="bg-gallery border border-limestone p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 editorial-label-bronze">
                  <Calendar className="w-3.5 h-3.5" />
                  UPCOMING EDUCATION
                </span>
                <Link to="/portal/education" className="text-xs text-olive hover:underline">
                  All Events →
                </Link>
              </div>
              {nextEvent && (
                <>
                  <div className="aspect-[16/9] overflow-hidden bg-ivory">
                    <img
                      src={nextEvent.image}
                      alt={nextEvent.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-serif text-2xl text-charcoal leading-snug">
                    {nextEvent.title}
                  </h3>
                  <p className="text-xs text-stone">
                    {nextEvent.date} · {nextEvent.duration}
                  </p>
                </>
              )}
            </div>
            <Button to="/portal/education" variant="secondary" size="sm" className="w-full">
              Manage Event Registrations
            </Button>
          </div>

          {/* Announcements */}
          <div className="bg-gallery border border-limestone p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="editorial-label-bronze">ANNOUNCEMENTS</span>
              <Link to="/portal/announcements" className="text-xs text-olive hover:underline">
                View All →
              </Link>
            </div>
            <div className="divide-y divide-limestone">
              {recentNotifications.map((n) => (
                <Link key={n.id} to={n.link} className="block py-3 first:pt-0 hover:text-olive">
                  <p className="text-xs font-medium text-charcoal">{n.title}</p>
                  <p className="text-[11px] text-stone mt-1 line-clamp-2">{n.message}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PortalLayout>
  );
};
