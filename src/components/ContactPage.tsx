import React, { useState } from 'react';
import { OFFICIAL_ADDRESS, OFFICIAL_PHONE, OFFICIAL_PHONE_RAW, OFFICIAL_EMAIL } from '../data/products';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Product Inquiry / Order',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hello Durgi Foods,\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email || 'N/A'}\n*Subject:* ${formData.subject}\n*Message:* ${formData.message}`
    );
    window.open(`https://wa.me/${OFFICIAL_PHONE_RAW}?text=${msg}`, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="py-10 sm:py-16 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-950 via-stone-900 to-amber-900 text-white p-8 sm:p-12 mb-12 shadow-xl border border-amber-500/30 text-center">
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-block bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
              We are Here to Help
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-black text-white tracking-tight">
              Contact Durgi Millets
            </h1>
            <p className="text-sm sm:text-base text-amber-200/90 mt-2 font-light leading-relaxed">
              Reach out to our customer care for product recommendations, order tracking, festive gift hampers, or bulk corporate distribution.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Phone & WhatsApp Card */}
            <div className="bg-white rounded-2xl p-6 border border-amber-200 shadow-sm">
              <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block mb-1">
                Helpline & WhatsApp
              </span>
              <h3 className="font-serif font-bold text-lg text-amber-950">
                Direct Customer Support
              </h3>
              <p className="text-xs text-stone-600 mt-1 mb-4">
                Call or chat with us for quick orders, cooking tips, and bulk discounts.
              </p>
              <div className="space-y-2">
                <a
                  href={`tel:${OFFICIAL_PHONE_RAW}`}
                  className="block w-full text-center bg-amber-950 hover:bg-amber-900 text-amber-100 font-bold py-2.5 px-4 rounded-xl text-xs transition-colors"
                >
                  Call: {OFFICIAL_PHONE}
                </a>
                <a
                  href={`https://wa.me/${OFFICIAL_PHONE_RAW}?text=Hello%20Durgi%20Foods`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors shadow-md"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Email & Support Card */}
            <div className="bg-white rounded-2xl p-6 border border-amber-200 shadow-sm">
              <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block mb-1">
                Official Email
              </span>
              <h3 className="font-serif font-bold text-lg text-amber-950">
                Email Inquiries
              </h3>
              <p className="text-xs text-stone-600 mt-1 mb-3">
                Send us your wholesale queries, invoices, or feedback.
              </p>
              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="text-xs font-bold text-amber-900 hover:underline"
              >
                {OFFICIAL_EMAIL}
              </a>
            </div>

            {/* Registered Address Card */}
            <div className="bg-white rounded-2xl p-6 border border-amber-200 shadow-sm">
              <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block mb-1">
                Head Office & Dispatch Center
              </span>
              <h3 className="font-serif font-bold text-lg text-amber-950">
                Durgi Foods
              </h3>
              <p className="text-xs text-stone-700 mt-2 leading-relaxed">
                {OFFICIAL_ADDRESS}
              </p>
              <div className="mt-3 pt-3 border-t border-stone-100 text-[11px] text-stone-500 font-medium">
                Business Hours: Monday to Saturday (9:00 AM to 7:00 PM IST)
              </div>
            </div>
          </div>

          {/* Right: Interactive Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-amber-200 shadow-sm">
              <h2 className="text-2xl font-serif font-bold text-amber-950 mb-1">
                Send Us a Direct Message
              </h2>
              <p className="text-xs text-stone-600 mb-6">
                Fill out the details below and we will connect with you immediately via WhatsApp or phone.
              </p>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-6 text-center">
                  <h3 className="text-base font-bold text-emerald-950">Thank you for reaching out!</h3>
                  <p className="text-xs text-emerald-800 mt-1">
                    Your inquiry has been forwarded to our customer team. We will respond promptly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 bg-emerald-800 text-white text-xs font-bold px-4 py-2 rounded-xl"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ramesh Reddy"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-stone-50 border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        WhatsApp / Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9876543210"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-stone-50 border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. user@example.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-stone-50 border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Inquiry Subject
                      </label>
                      <select
                        value={formData.subject}
                        onChange={e => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-stone-50 border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                      >
                        <option value="Product Inquiry / Order">Product Inquiry / Order</option>
                        <option value="Festive Gift Boxes Bulk">Festive Gift Boxes Bulk</option>
                        <option value="Cooking / Health Question">Cooking / Health Question</option>
                        <option value="Distributor / Wholesale">Distributor / Wholesale</option>
                        <option value="Order Delivery Status">Order Delivery Status</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Your Message / Order Requirement *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Please tell us which millets, quantities, or questions you have..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-stone-50 border border-amber-200 rounded-xl p-4 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 hover:from-amber-600 hover:to-amber-800 text-white font-bold py-3 px-6 rounded-xl text-xs sm:text-sm shadow-md transition-all active:scale-95"
                  >
                    Submit & Chat on WhatsApp
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
