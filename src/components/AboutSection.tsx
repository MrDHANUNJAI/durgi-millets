import React from 'react';
import { BrandLogo } from './BrandLogo';
import { ShieldCheck, Heart, Users, Sparkles, Sprout, Award, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about-section" className="py-12 lg:py-16 bg-[#faf6ee]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Brand Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-1.5 bg-amber-200/80 text-amber-950 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sprout className="w-4 h-4 text-emerald-800" />
              <span>Our Story & Mission</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black font-serif text-amber-950 tracking-tight leading-tight">
              Rooted in Tradition, Crafted for Modern Vitality
            </h2>

            <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
              At <strong>Durgi Millets (Durgi Foods)</strong>, we believe that <em>"A Good Food Makes You Healthy"</em>. In a world saturated with refined grains, empty carbs, and chemical preservatives, we are on a steadfast mission to revive India's ancient climate-resilient superfoods: <strong>Siridhanya Millets</strong>.
            </p>

            <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
              We work directly with dedicated smallholder millet farmers in the fertile, rain-fed soils of Telangana and Andhra Pradesh. By eliminating chemical polishing and retaining the precious outer seed bran, every grain of Durgi Millets preserves its natural minerals, dietary fiber, and authentic earthy flavor.
            </p>

            {/* Core Values Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-amber-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-amber-950">100% Unpolished Process</h4>
                  <p className="text-[11px] text-zinc-500">Zero chemical bleaching or scouring</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-amber-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-amber-950">Sprouted Superfoods</h4>
                  <p className="text-[11px] text-zinc-500">Activated enzymes & higher bioavailability</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-amber-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-amber-950">No Maida or White Sugar</h4>
                  <p className="text-[11px] text-zinc-500">Naturally sweetened with pure desi jaggery</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-amber-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-amber-950">Direct Farmer Sourcing</h4>
                  <p className="text-[11px] text-zinc-500">Empowering local dryland agriculture</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Showcase Box */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="bg-gradient-to-br from-amber-900 to-amber-950 text-amber-50 rounded-3xl p-8 border-2 border-amber-600 shadow-2xl relative w-full overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl"></div>

              <BrandLogo size="lg" className="mb-6" />

              <h3 className="text-xl font-bold font-serif text-amber-200 mb-2">
                The Durgi Promise
              </h3>
              <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed mb-6">
                "We nourish bonds naturally. Every health malt box, crispy energy bar, and grain pouch that leaves our facility is crafted with the same uncompromising purity and care we demand for our own families."
              </p>

              <div className="border-t border-amber-800 pt-4 flex items-center justify-between text-xs font-bold text-amber-300">
                <span>📍 Made with pride in Telangana</span>
                <span>FSSAI Certified</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
