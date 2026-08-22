import React from 'react';
import { OFFICIAL_ADDRESS, OFFICIAL_PHONE, OFFICIAL_EMAIL } from '../data/products';

interface AboutPageProps {
  onExploreProducts: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onExploreProducts }) => {
  return (
    <div className="py-10 sm:py-16 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-950 via-stone-900 to-amber-900 text-white p-8 sm:p-12 mb-12 shadow-xl border border-amber-500/30">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 max-w-3xl">
            <span className="inline-block bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
              Our Roots & Mission
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-black text-white tracking-tight">
              About Durgi Millets
            </h1>
            <p className="text-sm sm:text-base text-amber-200/90 mt-2 font-light leading-relaxed">
              Reviving ancestral health through 100% unpolished, climate-resilient Siridhanya millets and traditional sprouted nutrition.
            </p>
          </div>
        </div>

        {/* Founding Mission & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6 space-y-4 text-xs sm:text-sm text-stone-700 leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-amber-950">
              A Good Food Makes You Healthy
            </h2>
            <p>
              At <strong>Durgi Foods</strong>, our philosophy is anchored in a timeless truth: wholesome food is the greatest medicine. Modern agricultural industrialization replaced ancient whole grains with polished white rice and refined wheat, leading to an unprecedented rise in diabetes, obesity, and hypertension.
            </p>
            <p>
              We established Durgi Millets to bring authentic, stone-milled, unpolished Siridhanya millets directly from rain-fed farms in Telangana and Andhra Pradesh to your family's table.
            </p>
            <p>
              Every batch of Durgi Millets is unpolished to protect the delicate outer bran layer, retaining 100% of the dietary fiber, lignans, minerals, and micro-nutrients nature intended.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-gradient-to-br from-amber-100/80 via-white to-amber-50 rounded-3xl p-8 border border-amber-200 shadow-md">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-700 to-amber-950 text-amber-100 font-serif font-black flex items-center justify-center text-xl mb-4 shadow-sm">
                DF
              </div>
              <h3 className="text-xl font-serif font-bold text-amber-950">
                The Durgi Quality Promise
              </h3>
              <ul className="mt-4 space-y-3 text-xs text-stone-700">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-amber-800">•</span>
                  <span><strong>100% Unpolished Grains:</strong> Zero chemical polishing, zero bleaching.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-amber-800">•</span>
                  <span><strong>Traditional Sprouting:</strong> Sprouted health mixes infused with pure Moringa and Ashwagandha.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-amber-800">•</span>
                  <span><strong>Zero Preservatives:</strong> No added white sugar, no maida, and no palm oil in our energy bars.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-amber-800">•</span>
                  <span><strong>Farmer Empowerment:</strong> Sourced directly from certified dryland farmers in Telangana & AP.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars */}
        <div className="mb-16">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-amber-950">
              Our 4 Pillars of Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-amber-200 shadow-xs">
              <span className="text-xs font-bold text-amber-800 uppercase block mb-1">Pillar 1</span>
              <h4 className="font-serif font-bold text-base text-amber-950 mb-2">Sustainable Farming</h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                Millets consume 70% less water than paddy and require zero chemical pesticides, conserving our groundwater tables.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-amber-200 shadow-xs">
              <span className="text-xs font-bold text-amber-800 uppercase block mb-1">Pillar 2</span>
              <h4 className="font-serif font-bold text-base text-amber-950 mb-2">Slow Stone Milling</h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                We use traditional slow grinding and stone mills to ensure grains stay cool during processing, preventing heat degradation of enzymes.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-amber-200 shadow-xs">
              <span className="text-xs font-bold text-amber-800 uppercase block mb-1">Pillar 3</span>
              <h4 className="font-serif font-bold text-base text-amber-950 mb-2">Hygienic FSSAI Standard</h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                Triple-cleaned, destoned, graded, and packed in food-grade multilayer pouches to maintain peak freshness and aroma.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-amber-200 shadow-xs">
              <span className="text-xs font-bold text-amber-800 uppercase block mb-1">Pillar 4</span>
              <h4 className="font-serif font-bold text-base text-amber-950 mb-2">Direct Pan-India Delivery</h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                Swift doorstep dispatch across Telangana, Andhra Pradesh, and all Indian states with real-time tracking.
              </p>
            </div>
          </div>
        </div>

        {/* Corporate & Brand Info Banner */}
        <div className="bg-gradient-to-r from-amber-900 via-stone-900 to-amber-950 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-amber-500/20 text-center">
          <h2 className="text-2xl sm:text-3xl font-serif font-black">
            Join the Durgi Millets Movement
          </h2>
          <p className="text-xs sm:text-sm text-amber-200/90 max-w-xl mx-auto mt-2">
            Make the conscious choice for your family's health and our planet's future.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-amber-200 font-semibold">
            <span>Helpline: {OFFICIAL_PHONE}</span>
            <span>•</span>
            <span>Email: {OFFICIAL_EMAIL}</span>
            <span>•</span>
            <span>Hyderabad, Telangana</span>
          </div>
          <button
            onClick={onExploreProducts}
            className="mt-6 bg-gradient-to-r from-amber-400 to-orange-400 text-stone-950 font-black px-8 py-3 rounded-2xl text-xs sm:text-sm shadow-lg hover:from-amber-300 hover:to-orange-300 transition-all"
          >
            Explore Wholesome Products
          </button>
        </div>
      </div>
    </div>
  );
};
