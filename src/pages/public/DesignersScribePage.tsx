import React, { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { PublicLayout } from '../../components/public/PublicLayout';
import { Button } from '../../components/common/Button';
import { useDemo } from '../../context/DemoContext';
import { ScribeArticle } from '../../types';

export const DesignersScribePage: React.FC = () => {
  const { articles, showToast } = useDemo();
  const [selectedArticle, setSelectedArticle] = useState<ScribeArticle | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    showToast('Registered for Designers Scribe updates (demonstration)');
  };

  if (selectedArticle) {
    return (
      <PublicLayout>
        <article className="py-16 sm:py-24 bg-porcelain">
          <div className="max-w-3xl mx-auto px-6 sm:px-10 space-y-8">
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.16em] text-stone hover:text-charcoal"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Designers Scribe</span>
            </button>

            <div className="space-y-4">
              <p className="editorial-label-bronze">
                {selectedArticle.issue} · {selectedArticle.category}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl leading-[1.12] text-charcoal">
                {selectedArticle.title}
              </h1>
              <p className="font-serif text-xl text-stone">{selectedArticle.subtitle}</p>
              <p className="font-sans text-xs text-stone pt-2 border-t border-limestone">
                {selectedArticle.author} · {selectedArticle.publishedAt} · {selectedArticle.readingTime}
              </p>
            </div>

            <div className="aspect-[16/10] overflow-hidden bg-ivory">
              <img
                src={selectedArticle.coverImage}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-6 font-sans text-base leading-[1.85] text-charcoal/85">
              {selectedArticle.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </article>
      </PublicLayout>
    );
  }

  const featured = articles[0];

  return (
    <PublicLayout>
      <section className="py-20 sm:py-24 bg-porcelain border-b border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <p className="editorial-label-bronze mb-3">EDITORIAL PUBLICATION (DEMONSTRATION)</p>
          <h1 className="font-serif text-5xl sm:text-6xl text-charcoal">Designers Scribe</h1>
          <p className="mt-4 font-sans text-base text-stone max-w-2xl">
            Curatorial essays, material studies, and conversations on integrating original fine art
            within contemporary architecture and interiors.
          </p>
        </div>
      </section>

      {/* Featured Issue */}
      <section className="py-16 sm:py-24 bg-ivory border-b border-limestone">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 overflow-hidden aspect-[16/11] bg-porcelain">
            <img
              src={featured.coverImage}
              alt={featured.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <p className="editorial-label-bronze">{featured.issue}</p>
            <h2 className="font-serif text-3xl sm:text-4xl leading-tight text-charcoal">
              {featured.title}
            </h2>
            <p className="font-sans text-sm leading-relaxed text-stone">{featured.excerpt}</p>
            <p className="font-sans text-xs text-stone">
              {featured.publishedAt} · {featured.readingTime}
            </p>
            <Button variant="primary" withArrow onClick={() => setSelectedArticle(featured)}>
              Read Feature Article
            </Button>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 bg-porcelain">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <p className="editorial-label-bronze mb-3">LATEST ARTICLES</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mb-10">
            Insights & Studio Essays
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {articles.map((art) => (
              <article key={art.slug} className="space-y-4">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(art)}
                  className="w-full block overflow-hidden aspect-[4/3] bg-ivory"
                >
                  <img
                    src={art.coverImage}
                    alt={art.title}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                  />
                </button>
                <p className="editorial-label">
                  {art.category} · {art.readingTime}
                </p>
                <h3 className="font-serif text-2xl text-charcoal leading-snug">{art.title}</h3>
                <p className="font-sans text-sm text-stone leading-relaxed">{art.excerpt}</p>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(art)}
                  className="link-underline font-sans text-xs uppercase tracking-[0.16em] text-olive"
                >
                  Read Article
                </button>
              </article>
            ))}
          </div>

          {/* Subscription Box */}
          <div className="mt-20 bg-ivory border border-limestone p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-2">
              <p className="editorial-label-bronze">PUBLICATION UPDATES</p>
              <h3 className="font-serif text-3xl text-charcoal">
                Receive future issues of Designers Scribe.
              </h3>
              <p className="font-sans text-sm text-stone">
                Register your studio email for seasonal curatorial essays and new collection notes.
              </p>
            </div>
            {subscribed ? (
              <p className="inline-flex items-center gap-2 text-sm text-olive">
                <Check className="w-4 h-4" />
                <span>Registered for demonstration updates.</span>
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="studio@example.com"
                  className="bg-gallery border border-limestone px-4 py-3 text-sm sm:w-72"
                />
                <Button type="submit" variant="primary">
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
