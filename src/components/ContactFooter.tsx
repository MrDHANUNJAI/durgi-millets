import React, { useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { OFFICIAL_PHONE, OFFICIAL_PHONE_RAW, OFFICIAL_EMAIL, OFFICIAL_ADDRESS } from '../data/products';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2, ShieldCheck, Heart } from 'lucide-react';

export const ContactFooter: React.FC = () => {
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryPhone) return;

    const message = `*INQUIRY FROM WEBSITE*\n👤 Name: ${inquiryName}\n📞 Phone: ${inquiryPhone}\n💬 Message: ${inquiryMessage || 'Interested in Durgi Millets products'}`;
    const link = `https://wa.me/${OFFICIAL_PHONE_RAW}?text=${encodeURIComponent(message)}`;
    window.open(link, '_blank');

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setInquiryName('');
      setInquiryPhone('');
      setInquiryMessage('');
    }, 4000);
  };

  return (
    <footer id="contact-section" className="bg-[#181109] text-amber-100 border-t border-amber-900/60 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Contact & Inquiry Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-amber-900/80">
          
          {/* Brand Info & Address */}
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo size="lg" />
            <p className="text-xs sm:text-sm text-amber-200/80 leading-relaxed">
              Durgi Millets (Durgi Foods) is dedicated to bringing traditional unpolished millets, sprouted health mixes, and wholesome energy bars to every Indian home. Nourishing bonds naturally.
            </p>

            <div className="space-y-2.5 pt-2 text-xs text-amber-200/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>{OFFICIAL_ADDRESS}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a href={`tel:${OFFICIAL_PHONE}`} className="hover:text-amber-300 font-bold transition-colors">
                  {OFFICIAL_PHONE}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a href={`mailto:${OFFICIAL_EMAIL}`} className="hover:text-amber-300 transition-colors">
                  {OFFICIAL_EMAIL}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Operating Hours: 10:00 AM – 7:00 PM (Monday – Sunday)</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={`https://wa.me/${OFFICIAL_PHONE_RAW}?text=Hi%20Durgi%20Millets,%20I%20have%20a%20question!`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat with Customer Care on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Inquiry Form */}
          <div className="lg:col-span-4 bg-amber-950/60 p-5 sm:p-6 rounded-2xl border border-amber-800/80 shadow-md">
            <h3 className="text-base font-bold text-amber-100 font-serif mb-1">
              Have Questions or Need Dietary Advice?
            </h3>
            <p className="text-xs text-amber-300/80 mb-4">
              Send us a direct message for millet recommendations or delivery updates.
            </p>

            {submitted ? (
              <div className="bg-emerald-950/80 border border-emerald-700 text-emerald-200 p-4 rounded-xl text-center space-y-1">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto" />
                <h4 className="font-bold text-xs">Message Sent!</h4>
                <p className="text-[11px] text-emerald-300">Our wellness team will connect with you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-2.5 text-xs">
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={inquiryName}
                  onChange={e => setInquiryName(e.target.value)}
                  className="w-full px-3 py-2 bg-amber-900/40 border border-amber-700/80 rounded-xl text-amber-100 placeholder-amber-400/50 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
                <input
                  type="tel"
                  required
                  placeholder="Your Mobile Number *"
                  value={inquiryPhone}
                  onChange={e => setInquiryPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-amber-900/40 border border-amber-700/80 rounded-xl text-amber-100 placeholder-amber-400/50 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
                <textarea
                  rows={2}
                  placeholder="Your Message / Query..."
                  value={inquiryMessage}
                  onChange={e => setInquiryMessage(e.target.value)}
                  className="w-full px-3 py-2 bg-amber-900/40 border border-amber-700/80 rounded-xl text-amber-100 placeholder-amber-400/50 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-amber-600 hover:bg-amber-500 text-amber-950 font-extrabold rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send via WhatsApp</span>
                </button>
              </form>
            )}
          </div>

          {/* Quick Links & Trust Policies */}
          <div className="lg:col-span-3 space-y-4 text-xs">
            <h4 className="font-extrabold text-amber-200 uppercase tracking-wider text-[11px]">
              Customer Policies & Assurance
            </h4>

            <ul className="space-y-2 text-amber-300/80">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>100% Unpolished & Natural Guarantee</span>
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>7-Day Return & Replacement Policy</span>
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Free Shipping in AP & TS on orders &gt; ₹499</span>
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>FSSAI License & Hygiene Certified</span>
              </li>
            </ul>

            <div className="pt-2">
              <span className="text-[11px] font-bold text-amber-400 block mb-1">Our Product Categories:</span>
              <div className="flex flex-wrap gap-1 text-[10px] text-amber-200">
                <span className="bg-amber-900/50 px-2 py-0.5 rounded">Sprouted Malt</span>
                <span className="bg-amber-900/50 px-2 py-0.5 rounded">Foxtail Korralu</span>
                <span className="bg-amber-900/50 px-2 py-0.5 rounded">Barnyard Udalu</span>
                <span className="bg-amber-900/50 px-2 py-0.5 rounded">Ragi Ragulu</span>
                <span className="bg-amber-900/50 px-2 py-0.5 rounded">Nutri Bars</span>
                <span className="bg-amber-900/50 px-2 py-0.5 rounded">Festive Gift Boxes</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-amber-400/70 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} Durgi Millets & Durgi Foods. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>for Healthy Traditional Living</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
