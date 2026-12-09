import React, { useState } from 'react';
import { Check, Info } from 'lucide-react';
import { PortalLayout } from '../../components/portal/PortalLayout';
import { Button } from '../../components/common/Button';
import { useDemo } from '../../context/DemoContext';

export const PortalPricingPage: React.FC = () => {
  const { currentUser, artworks, userProjects, submitQuotation } = useDemo();
  const discount = currentUser?.tradeDiscount ?? 35;

  const [projectId, setProjectId] = useState(userProjects[0]?.id ?? '');
  const [selectedArtId, setSelectedArtId] = useState(artworks[0]?.id ?? '');
  const [qty, setQty] = useState(2);
  const [classification, setClassification] = useState<'Residential' | 'Commercial' | 'Hospitality'>('Residential');
  const [requirements, setRequirements] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const proj = userProjects.find((p) => p.id === projectId);
    submitQuotation({
      projectId: proj?.id ?? 'proj-custom',
      projectName: proj?.name ?? 'General Studio Inquiry',
      artworkIds: [selectedArtId],
      estimatedQuantity: qty,
      classification,
      requirements
    });
    setSubmitted(true);
    setRequirements('');
  };

  return (
    <PortalLayout>
      <div className="space-y-10">
        <div className="pb-6 border-b border-limestone space-y-2">
          <p className="editorial-label-bronze">COMMERCIAL PRIVILEGES</p>
          <h1 className="font-serif text-4xl text-charcoal">Professional Trade Privileges</h1>
          <p className="text-sm text-stone">
            Overview of approved professional trade discount levels, illustrative pricing, and
            project-specific quotation pathways.
          </p>
        </div>

        {/* Member Privilege Banner */}
        <section className="bg-woodland text-porcelain p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2">
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-bronze">
              YOUR PROFESSIONAL TRADE PRIVILEGE
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl">
              {discount}% Professional Discount
            </h2>
            <p className="text-sm text-porcelain/75 max-w-xl leading-relaxed">
              Assigned to {currentUser?.company} ({currentUser?.classification}). Project-specific
              and volume purchasing arrangements may also be available upon quotation review.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-3 gap-3 text-center">
            {([30, 35, 40] as const).map((tier) => (
              <div
                key={tier}
                className={`p-4 border ${
                  tier === discount
                    ? 'bg-porcelain text-charcoal border-porcelain'
                    : 'bg-woodland-deep/60 text-porcelain/70 border-porcelain/20'
                }`}
              >
                <p className="font-serif text-3xl">{tier}%</p>
                <p className="text-[10px] uppercase tracking-[0.16em] mt-1">
                  {tier === discount ? 'Your Tier' : 'Trade Tier'}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Commercial Authority Notice */}
        <div className="bg-ivory border border-limestone p-5 flex items-start gap-3.5 text-xs text-charcoal/85 leading-relaxed">
          <Info className="w-4 h-4 text-olive shrink-0 mt-0.5" />
          <div>
            <strong className="font-medium">Commercial Authority (Production Architecture):</strong>{' '}
            All prices shown below are illustrative demonstration figures only. In production,
            WooCommerce remains the authoritative system for product records, pricing, discount
            calculations, payments, orders, and commercial transaction history.
          </div>
        </div>

        {/* Sample Illustrative Pricing Table */}
        <section className="bg-gallery border border-limestone overflow-x-auto">
          <div className="px-6 py-5 border-b border-limestone">
            <p className="editorial-label-bronze">ILLUSTRATIVE SAMPLE PRICING</p>
            <h2 className="font-serif text-2xl text-charcoal mt-1">
              Selected Works — Demonstration Trade Calculation ({discount}%)
            </h2>
          </div>
          <table className="w-full text-left text-sm min-w-[640px]">
            <thead className="bg-porcelain border-b border-limestone text-[11px] uppercase tracking-[0.16em] text-stone">
              <tr>
                <th className="px-6 py-3.5 font-medium">Artwork</th>
                <th className="px-6 py-3.5 font-medium">Collection</th>
                <th className="px-6 py-3.5 font-medium">Sample List Price</th>
                <th className="px-6 py-3.5 font-medium">Trade Tier</th>
                <th className="px-6 py-3.5 font-medium">Sample Trade Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-limestone">
              {artworks.slice(0, 6).map((art) => {
                const trade = Math.round(art.illustrativeListPrice * (1 - discount / 100));
                return (
                  <tr key={art.id} className="hover:bg-porcelain/50">
                    <td className="px-6 py-4 font-serif text-lg text-charcoal">{art.title}</td>
                    <td className="px-6 py-4 text-xs text-stone">{art.collectionName}</td>
                    <td className="px-6 py-4 text-stone">
                      ${art.illustrativeListPrice.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-xs text-bronze font-medium">{discount}%</td>
                    <td className="px-6 py-4 font-medium text-olive">
                      ${trade.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        {/* Quotation Request Form */}
        <section className="bg-gallery border border-limestone p-6 sm:p-8 space-y-6">
          <div>
            <p className="editorial-label-bronze">PROJECT QUOTATION</p>
            <h2 className="font-serif text-3xl text-charcoal mt-1">
              Request a Project-Specific Quotation
            </h2>
          </div>

          {submitted ? (
            <div className="bg-porcelain border border-limestone p-6 space-y-3">
              <p className="inline-flex items-center gap-2 text-sm text-olive font-medium">
                <Check className="w-4 h-4" />
                Quotation request submitted and logged to your project activity feed.
              </p>
              <Button variant="secondary" size="sm" onClick={() => setSubmitted(false)}>
                Submit Another Request
              </Button>
            </div>
          ) : (
            <form onSubmit={handleQuote} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block editorial-label mb-1.5">Project</label>
                <select
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                >
                  {userProjects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block editorial-label mb-1.5">Selected Artwork</label>
                <select
                  value={selectedArtId}
                  onChange={(e) => setSelectedArtId(e.target.value)}
                  className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                >
                  {artworks.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.title} ({a.collectionName})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block editorial-label mb-1.5">Estimated Quantity</label>
                <input
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block editorial-label mb-1.5">Project Classification</label>
                <select
                  value={classification}
                  onChange={(e) =>
                    setClassification(e.target.value as 'Residential' | 'Commercial' | 'Hospitality')
                  }
                  className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                >
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Hospitality">Hospitality</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block editorial-label mb-1.5">Additional Requirements</label>
                <textarea
                  rows={3}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Custom framing, volume schedule, commercial hardware, or delivery notes..."
                  className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <Button type="submit" variant="primary" withArrow>
                  Submit Quotation Request
                </Button>
              </div>
            </form>
          )}
        </section>
      </div>
    </PortalLayout>
  );
};
