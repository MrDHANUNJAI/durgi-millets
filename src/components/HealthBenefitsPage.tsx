import React, { useState } from 'react';
import { Product } from '../types';

interface HealthBenefitsPageProps {
  onSelectProductById: (productId: string) => void;
  onExploreProducts: () => void;
}

export const HealthBenefitsPage: React.FC<HealthBenefitsPageProps> = ({
  onSelectProductById,
  onExploreProducts
}) => {
  const [selectedMillet, setSelectedMillet] = useState('foxtail');

  const milletsData = [
    {
      id: 'foxtail',
      productId: 'foxtail-millet-korralu',
      name: 'Foxtail Millet',
      telugu: 'కొర్రలు (Korralu)',
      category: 'Positive Siridhanya',
      fiber: '8.0g / 100g',
      protein: '12.3g / 100g',
      gi: 'Low (50)',
      keyBenefit: 'Nervous system strengthening & Cardiac wellness',
      organs: 'Nerves, Heart, Lungs',
      description: 'Foxtail millet is exceptionally rich in magnesium, thiamine (B1), and complex slow-release carbohydrates. It stabilizes heart rhythm, soothes neuropathy, and is an ideal diabetic table rice replacement.',
      traditionalUses: 'Replaces white rice for diabetic meals, daily upma, lemon rice, and idli batter.'
    },
    {
      id: 'barnyard',
      productId: 'barnyard-millet-udalu',
      name: 'Barnyard Millet',
      telugu: 'ఊదలు (Udalu)',
      category: 'Positive Siridhanya',
      fiber: '10.1g / 100g',
      protein: '11.2g / 100g',
      gi: 'Very Low (42)',
      keyBenefit: 'Liver & Kidney detoxification, High bioavailable iron (18.6mg)',
      organs: 'Liver, Kidneys, Endocrine glands',
      description: 'Barnyard millet holds the highest iron content among positive grains and cleanses internal metabolic filters. Its exceptionally low glycemic index makes it the gold standard for weight loss and fatty liver recovery.',
      traditionalUses: 'Creamy millet khichdi, porridge, and fasting meals.'
    },
    {
      id: 'browntop',
      productId: 'browntop-millet-andu-korralu',
      name: 'Browntop Millet',
      telugu: 'అండు కొర్రలు (Andu Korralu)',
      category: 'Positive Siridhanya',
      fiber: '12.5g / 100g',
      protein: '11.5g / 100g',
      gi: 'Very Low (44)',
      keyBenefit: 'Deep intestinal cleansing, Ulcers, Gastric relief & Constipation',
      organs: 'Digestive tract, Large intestine, Bowel',
      description: 'Browntop millet has the highest crude fiber of any cereal on earth (12.5%). It functions like a gentle brush inside the digestive tract, trapping toxins and healing chronic gastric inflammation.',
      traditionalUses: 'Cooked grain with curries, vegetable pulao, and wholesome grain salads.'
    },
    {
      id: 'little',
      productId: 'little-millet-samulu',
      name: 'Little Millet',
      telugu: 'సామలు (Samulu)',
      category: 'Positive Siridhanya',
      fiber: '7.6g / 100g',
      protein: '9.7g / 100g',
      gi: 'Low (48)',
      keyBenefit: 'Reproductive health & Hormonal balance in men and women',
      organs: 'Reproductive system, Lymph nodes',
      description: 'Little millet cooks quickly and contains balanced lipids, flavonoids, and zinc that support fertility, menstrual balance, and thyroid function.',
      traditionalUses: 'Soft curd rice, pongal, kheer, and quick breakfast porridge.'
    },
    {
      id: 'kodo',
      productId: 'kodo-millet-arikelu',
      name: 'Kodo Millet',
      telugu: 'అరికెలు (Arikelu)',
      category: 'Positive Siridhanya',
      fiber: '9.0g / 100g',
      protein: '8.3g / 100g',
      gi: 'Very Low (45)',
      keyBenefit: 'Blood purification, Bone marrow health, Anti-inflammatory',
      organs: 'Blood, Bone marrow, Spleen',
      description: 'Kodo millet is rich in polyphenolic antioxidants and lecithin. It purifies the bloodstream, regulates uric acid, and protects against lifestyle inflammation.',
      traditionalUses: 'Millet biryani, spiced khichdi, and fermented dosa batter.'
    },
    {
      id: 'finger',
      productId: 'finger-millet-ragulu',
      name: 'Finger Millet',
      telugu: 'రాగులు (Ragulu / Ragi)',
      category: 'Neutral Grain',
      fiber: '11.5g / 100g',
      protein: '7.3g / 100g',
      gi: 'Low (52)',
      keyBenefit: 'Highest natural Calcium (344mg), Bone density & Kids growth',
      organs: 'Bones, Teeth, Connective tissue',
      description: 'Finger millet delivers more calcium than dairy milk without lactose or saturated fats. Crucial for children bone development, lactating mothers, and preventing osteoporosis.',
      traditionalUses: 'Traditional fermented Ragi Ambali, Ragi Sangati, and soft rotis.'
    },
    {
      id: 'pearl',
      productId: 'pearl-millet-sajjalu',
      name: 'Pearl Millet',
      telugu: 'సజ్జలు (Sajjalu / Bajra)',
      category: 'Neutral Grain',
      fiber: '8.5g / 100g',
      protein: '11.6g / 100g',
      gi: 'Low (54)',
      keyBenefit: 'Stamina, Phosphorus, High Iron (8.0mg) & Energy',
      organs: 'Muscles, Blood circulation',
      description: 'Pearl millet sustains rigorous physical energy, boosts hemoglobin, and is loaded with magnesium and phosphorus for cellular energy production.',
      traditionalUses: 'Sajja Rotte, cooling summer java, and savory snacks.'
    },
    {
      id: 'jowar',
      productId: 'white-jowar-jonnalu',
      name: 'White Jowar',
      telugu: 'తెల్ల జొన్నలు (Jonnalu / Sorghum)',
      category: 'Neutral Grain',
      fiber: '6.7g / 100g',
      protein: '10.4g / 100g',
      gi: 'Medium-Low (58)',
      keyBenefit: 'Gluten-free grain for soft rotis, Weight management',
      organs: 'Cardiovascular system, Digestive tract',
      description: 'White Jowar contains unique tannins and polyphenols that inhibit starch absorption, making it a reliable staple for weight reduction and diabetes control.',
      traditionalUses: 'Hand-patted Jonna Rotte, soft chapatis, and whole grain porridge.'
    }
  ];

  const activeMillet = milletsData.find(m => m.id === selectedMillet) || milletsData[0];

  return (
    <div className="py-10 sm:py-16 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-950 via-stone-900 to-amber-950 text-white p-8 sm:p-12 mb-12 shadow-xl border border-emerald-500/30">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 max-w-3xl">
            <span className="inline-block bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
              Doctor & Ayurvedic Science Guide
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-black text-white tracking-tight">
              Health Benefits of Siridhanya Millets
            </h1>
            <p className="text-sm sm:text-base text-stone-300 mt-2 font-light leading-relaxed">
              Understand why unpolished Siridhanya millets and sprouted health mixes are scientifically proven to reverse lifestyle diseases, stabilize blood sugar, and nourish vital organs.
            </p>
          </div>
        </div>

        {/* Grain Classification Breakdown: Positive vs Neutral vs Negative */}
        <div className="mb-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-950">
              The Grain Classification Science
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              According to nutritional biochemistry and Dr. Khadar Vali's research, grains are categorized by their fiber-to-carbohydrate ratio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Positive Grains */}
            <div className="bg-white rounded-2xl p-6 border-t-4 border-emerald-600 shadow-sm border border-stone-200">
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                Positive Grains (Siridhanya)
              </span>
              <h3 className="font-serif font-bold text-lg text-emerald-950 mt-3">
                Foxtail, Barnyard, Browntop, Little, Kodo
              </h3>
              <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                Fiber content ranges from 8% to 12.5%. Carbohydrate-to-fiber ratio is less than 10. They actively heal metabolic diseases and slowly release glucose over 6 hours.
              </p>
              <div className="mt-4 pt-3 border-t border-stone-100 text-xs font-bold text-emerald-700">
                Action: Disease Reversal & Cellular Cleansing
              </div>
            </div>

            {/* Neutral Grains */}
            <div className="bg-white rounded-2xl p-6 border-t-4 border-amber-600 shadow-sm border border-stone-200">
              <span className="bg-amber-100 text-amber-900 text-xs font-bold px-2.5 py-0.5 rounded-full">
                Neutral Grains
              </span>
              <h3 className="font-serif font-bold text-lg text-amber-950 mt-3">
                Finger Millet (Ragi), Pearl (Sajja), Jowar
              </h3>
              <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                Fiber content is 3% to 6%. Great source of nutrition, stamina, calcium, and minerals for healthy individuals without causing diseases.
              </p>
              <div className="mt-4 pt-3 border-t border-stone-100 text-xs font-bold text-amber-800">
                Action: High Energy, Bone Density & Stamina
              </div>
            </div>

            {/* Negative Grains */}
            <div className="bg-white rounded-2xl p-6 border-t-4 border-rose-600 shadow-sm border border-stone-200">
              <span className="bg-rose-100 text-rose-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                Negative Grains
              </span>
              <h3 className="font-serif font-bold text-lg text-rose-950 mt-3">
                Polished White Rice, Refined Wheat (Maida)
              </h3>
              <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                Fiber content is less than 0.5%. Carbohydrate-to-fiber ratio is above 50. They flood glucose into the bloodstream in under 30 minutes, contributing to insulin resistance.
              </p>
              <div className="mt-4 pt-3 border-t border-stone-100 text-xs font-bold text-rose-700">
                Action: Rapid Blood Sugar Spike & Inflammation
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Millet Explorer */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-amber-200/80 mb-14">
          <h2 className="text-2xl font-serif font-bold text-amber-950 mb-2">
            Detailed Nutritional Matrix: 8 Key Millets
          </h2>
          <p className="text-xs text-stone-600 mb-6">
            Click on any millet below to view its clinical benefits, primary targeted organs, and traditional cooking methods.
          </p>

          {/* Millet Buttons Tab */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
            {milletsData.map(m => (
              <button
                key={m.id}
                onClick={() => setSelectedMillet(m.id)}
                className={`p-3 rounded-xl text-left border transition-all duration-200 ${
                  selectedMillet === m.id
                    ? 'bg-gradient-to-r from-amber-700 to-amber-900 text-white border-amber-900 shadow-md font-bold'
                    : 'bg-stone-50 hover:bg-amber-50 text-stone-800 border-stone-200'
                }`}
              >
                <div className="text-xs font-bold">{m.name}</div>
                <div className={`text-[11px] ${selectedMillet === m.id ? 'text-amber-200' : 'text-amber-800 font-semibold'}`}>
                  {m.telugu}
                </div>
              </button>
            ))}
          </div>

          {/* Active Millet Detailed Card */}
          <div className="bg-gradient-to-br from-amber-50/50 via-stone-50 to-orange-50/40 rounded-2xl p-6 sm:p-8 border border-amber-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-amber-200/60">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                  {activeMillet.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-black text-amber-950 mt-2">
                  {activeMillet.name} — {activeMillet.telugu}
                </h3>
                <p className="text-sm font-semibold text-amber-800 mt-1">
                  Primary Benefit: {activeMillet.keyBenefit}
                </p>
              </div>

              <button
                onClick={() => onSelectProductById(activeMillet.productId)}
                className="bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-600 hover:to-amber-800 text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow-md transition-all whitespace-nowrap self-start sm:self-auto"
              >
                Order {activeMillet.name} &rarr;
              </button>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6 text-center">
              <div className="bg-white rounded-xl p-3 border border-amber-100 shadow-xs">
                <span className="text-[10px] uppercase font-bold text-stone-500 block">Dietary Fiber</span>
                <strong className="text-emerald-800 text-base font-black">{activeMillet.fiber}</strong>
              </div>
              <div className="bg-white rounded-xl p-3 border border-amber-100 shadow-xs">
                <span className="text-[10px] uppercase font-bold text-stone-500 block">Plant Protein</span>
                <strong className="text-amber-950 text-base font-black">{activeMillet.protein}</strong>
              </div>
              <div className="bg-white rounded-xl p-3 border border-amber-100 shadow-xs">
                <span className="text-[10px] uppercase font-bold text-stone-500 block">Glycemic Index</span>
                <strong className="text-emerald-800 text-base font-black">{activeMillet.gi}</strong>
              </div>
              <div className="bg-white rounded-xl p-3 border border-amber-100 shadow-xs">
                <span className="text-[10px] uppercase font-bold text-stone-500 block">Target Organs</span>
                <strong className="text-stone-800 text-xs font-bold leading-tight block mt-1">{activeMillet.organs}</strong>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <p>{activeMillet.description}</p>
              <div className="bg-white/80 rounded-xl p-4 border border-amber-100">
                <strong className="text-amber-950 font-bold block mb-1">Traditional Telugu Kitchen Preparation:</strong>
                <span>{activeMillet.traditionalUses}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Why Unpolished & Sprouting Matter */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-sm">
            <span className="bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-full uppercase">
              100% Unpolished Process
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-amber-950 mt-3">
              Why Unpolished Grains Save Lives
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed">
              Commercial millets are often machine-polished to appear glossy white. However, the outer aleurone and bran layer contains 80% of the grain fiber, lignans, phytosterols, and micronutrients. Durgi Millets guarantees unpolished grains with the vital bran layer completely intact.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-sm">
            <span className="bg-emerald-100 text-emerald-900 text-xs font-bold px-3 py-1 rounded-full uppercase">
              Sprouted Malt Bioavailability
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-emerald-950 mt-3">
              The Science of Sprouting
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed">
              Sprouting naturally breaks down phytic acid (which blocks nutrient absorption). This multiplies bioavailable iron and calcium by 300% and converts complex starches into easily digestible maltose. Fortified with Moringa and Ashwagandha for stamina and immunity.
            </p>
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="text-center bg-gradient-to-r from-amber-800 to-amber-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-serif font-black">
            Ready to Experience True Health with Durgi Millets?
          </h2>
          <p className="text-xs sm:text-sm text-amber-200/90 max-w-xl mx-auto mt-2">
            Switch from polished white rice to organic unpolished Siridhanya. Order directly with home delivery across India.
          </p>
          <button
            onClick={onExploreProducts}
            className="mt-6 bg-gradient-to-r from-amber-400 to-orange-400 text-stone-950 font-black px-8 py-3 rounded-2xl text-xs sm:text-sm shadow-lg hover:from-amber-300 hover:to-orange-300 transition-all"
          >
            Browse Products & Order Now
          </button>
        </div>
      </div>
    </div>
  );
};
