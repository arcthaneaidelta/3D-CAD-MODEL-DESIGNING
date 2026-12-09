import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { PublicLayout } from '../../components/public/PublicLayout';
import { Button } from '../../components/common/Button';
import { useDemo } from '../../context/DemoContext';

export const ContactPage: React.FC = () => {
  const { showToast } = useDemo();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    topic: 'Membership Assistance',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Professional inquiry recorded (demonstration)');
  };

  return (
    <PublicLayout>
      <section className="py-20 sm:py-28 bg-porcelain">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5 space-y-6">
            <p className="editorial-label-bronze">CONTACT & PROFESSIONAL INQUIRIES</p>
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.1] text-charcoal">
              Connect with Sheffield Design Associates.
            </h1>
            <p className="font-sans text-sm sm:text-base leading-relaxed text-stone">
              Whether you are inquiring about professional membership, artwork specifications, or a
              forthcoming residential or hospitality project, our advisory team is here to assist.
            </p>

            <div className="pt-4 space-y-5 border-t border-limestone text-sm">
              <div>
                <p className="editorial-label mb-1">MEMBERSHIP ASSISTANCE (SAMPLE)</p>
                <p className="text-charcoal">membership@sheffield-demo.example</p>
              </div>
              <div>
                <p className="editorial-label mb-1">CURATORIAL & PROJECT INQUIRIES (SAMPLE)</p>
                <p className="text-charcoal">advisory@sheffield-demo.example</p>
              </div>
              <div>
                <p className="editorial-label mb-1">DEMONSTRATION NOTICE</p>
                <p className="text-xs text-stone leading-relaxed">
                  This contact form operates locally for demonstration purposes. No external email
                  is transmitted.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-gallery border border-limestone p-8 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <span className="w-12 h-12 mx-auto rounded-full bg-ivory border border-olive/30 flex items-center justify-center text-olive">
                  <Check className="w-5 h-5" />
                </span>
                <h2 className="font-serif text-3xl text-charcoal">Inquiry Received</h2>
                <p className="font-sans text-sm text-stone max-w-md mx-auto">
                  Thank you, {form.name}. Your demonstration inquiry regarding {form.topic} has been
                  recorded.
                </p>
                <Button variant="secondary" onClick={() => setSubmitted(false)}>
                  Send Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block editorial-label mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block editorial-label mb-1.5">Professional Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block editorial-label mb-1.5">Studio / Company</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block editorial-label mb-1.5">Inquiry Category</label>
                    <select
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                    >
                      <option>Membership Assistance</option>
                      <option>Artwork & Collection Inquiry</option>
                      <option>Hospitality / Commercial Project</option>
                      <option>Educational Programming</option>
                      <option>General Business Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block editorial-label mb-1.5">Message *</label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-porcelain border border-limestone px-4 py-2.5 text-sm"
                  />
                </div>

                <Button type="submit" variant="primary" size="lg" withArrow>
                  Submit Inquiry
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
