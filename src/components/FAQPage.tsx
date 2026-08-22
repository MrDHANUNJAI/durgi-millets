import React, { useState, useMemo } from 'react';
import { FAQS, FAQItem } from '../data/faqs';
import { OFFICIAL_PHONE, OFFICIAL_PHONE_RAW } from '../data/products';

export const FAQPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIds, setOpenIds] = useState<string[]>(['faq-1', 'faq-2']);

  const categories = ['All', 'General', 'Products', 'Health', 'Ordering', 'Storage'];

  const toggleFAQ = (id: string) => {
    setOpenIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const filteredFAQs = useMemo(() => {
    return FAQS.filter(faq => {
      const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
      const matchesSearch =
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleWhatsAppHelp = () => {
    const msg = encodeURIComponent('Hello Durgi Foods, I have a question regarding your products and ordering.');
    window.open(`https://wa.me/${OFFICIAL_PHONE_RAW}?text=${msg}`, '_blank');
  };

  return (
    <div className="py-10 sm:py-16 bg-stone-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-950 via-stone-900 to-amber-900 text-white p-8 sm:p-12 mb-10 shadow-xl border border-amber-500/30 text-center">
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-block bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
              Help Center & Guidance
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-black text-white tracking-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-sm sm:text-base text-amber-200/90 mt-2 font-light leading-relaxed">
              Find instant answers about our unpolished grains, sprouted health mix, shipping timelines, shelf life, and health guidance.
            </p>
          </div>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-amber-200/80 mb-8">
          <input
            type="text"
            placeholder="Search questions (e.g. shipping, shelf life, diabetes, sprouting, storage)..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-stone-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600 mb-4"
          />

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-amber-700 to-amber-900 text-white shadow-md'
                    : 'bg-stone-100 text-stone-700 hover:bg-amber-100/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        {filteredFAQs.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-amber-200">
            <p className="text-stone-700 font-bold">No questions found matching your search.</p>
            <p className="text-xs text-stone-500 mt-1">Chat directly with our support team on WhatsApp.</p>
            <button
              onClick={handleWhatsAppHelp}
              className="mt-4 bg-emerald-700 text-white px-5 py-2 rounded-xl text-xs font-bold hover:bg-emerald-600"
            >
              Ask on WhatsApp
            </button>
          </div>
        ) : (
          <div className="space-y-4 mb-12">
            {filteredFAQs.map(faq => {
              const isOpen = openIds.includes(faq.id);
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-amber-200/90 shadow-sm overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-amber-50/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] uppercase font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                        {faq.category}
                      </span>
                      <h3 className="font-serif font-bold text-sm sm:text-base text-amber-950">
                        {faq.question}
                      </h3>
                    </div>
                    <span className="text-amber-800 font-bold text-lg flex-shrink-0 w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-stone-700 leading-relaxed border-t border-stone-100 bg-stone-50/50">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Still Have Questions Box */}
        <div className="bg-gradient-to-br from-amber-900 to-amber-950 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-amber-500/20 text-center">
          <h2 className="text-xl sm:text-2xl font-serif font-black">
            Still Have Questions or Need Custom Bulk Orders?
          </h2>
          <p className="text-xs sm:text-sm text-amber-200/90 max-w-lg mx-auto mt-2">
            Our Durgi Foods customer support and health advisors are available Monday to Saturday (9 AM - 7 PM).
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleWhatsAppHelp}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold px-6 py-3 rounded-2xl text-xs sm:text-sm shadow-lg transition-all"
            >
              Chat on WhatsApp ({OFFICIAL_PHONE})
            </button>
            <a
              href={`tel:${OFFICIAL_PHONE_RAW}`}
              className="bg-amber-100 text-amber-950 hover:bg-white font-bold px-6 py-3 rounded-2xl text-xs sm:text-sm shadow-md transition-all"
            >
              Call Us Directly
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
