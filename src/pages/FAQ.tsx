import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { Accordion } from '../components/interactions/Accordion';
import { Button } from '../components/common/Button';
import { FAQS, FAQ_CATEGORIES, type FAQCategory } from '../data/faqs';

export const FAQ: React.FC = () => {
  useDocumentTitle(
    'Frequently Asked Questions',
    'Answers about choosing a log cabin, Nordic timber construction, UK delivery, and planning considerations.'
  );

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FAQCategory | 'All'>('All');

  const filtered = useMemo(() => {
    return FAQS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [search, selectedCategory]);

  return (
    <div className="pt-[76px] bg-[#F4F1E9] min-h-screen">
      <section className="py-12 sm:py-16 border-b border-[#E5DED0]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#35483B] mb-3">
            Questions &amp; Guidance
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#252A25]">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base text-[#77786F]">
            Information on Satus Baltic timber construction and UK importer arrangements. Planning
            guidance is general only and should be verified with your local authority.
          </p>

          <div className="mt-8 relative">
            <Search className="w-4 h-4 text-[#77786F] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions..."
              aria-label="Search frequently asked questions"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#E5DED0] text-sm focus:border-[#35483B] focus:outline-none min-h-[46px]"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-[#35483B] text-[#F4F1E9]'
                  : 'bg-white border border-[#E5DED0] text-[#252A25]'
              }`}
            >
              All
            </button>
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#35483B] text-[#F4F1E9]'
                    : 'bg-white border border-[#E5DED0] text-[#252A25]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          {filtered.length === 0 ? (
            <div className="text-center py-14 bg-white rounded-2xl border border-[#E5DED0] p-8">
              <p className="font-serif text-2xl text-[#252A25]">No matching questions found</p>
              <div className="mt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearch('');
                    setSelectedCategory('All');
                  }}
                >
                  Reset search
                </Button>
              </div>
            </div>
          ) : (
            <Accordion items={filtered} />
          )}
        </div>
      </section>
    </div>
  );
};
