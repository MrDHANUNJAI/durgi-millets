import React, { useState } from 'react';
import { ShieldCheck, HeartPulse, Activity, Zap, CheckCircle2, Sparkles, HelpCircle } from 'lucide-react';

export const MilletsGuideSection: React.FC = () => {
  const [selectedMillet, setSelectedMillet] = useState<string>('foxtail');

  const milletsData = [
    {
      id: 'foxtail',
      name: 'Foxtail Millet',
      telugu: 'కొర్రలు (Korralu)',
      type: 'Positive Grain (Siridhanya)',
      color: 'bg-yellow-100 text-yellow-900 border-yellow-300',
      fiber: '8.0g',
      protein: '12.3g',
      iron: '2.8mg',
      calcium: '31mg',
      gi: 'Low (50)',
      target: 'Nervous System, Heart Health & Anti-Inflammatory',
      why: 'Rich in magnesium and thiamine (Vitamin B1). Excellent rice replacement for diabetic patients to prevent sudden sugar surges.'
    },
    {
      id: 'barnyard',
      name: 'Barnyard Millet',
      telugu: 'ఊదలు (Udalu)',
      type: 'Positive Grain (Siridhanya)',
      color: 'bg-amber-100 text-amber-900 border-amber-300',
      fiber: '10.1g',
      protein: '11.2g',
      iron: '18.6mg',
      calcium: '22mg',
      gi: 'Very Low (45)',
      target: 'Liver, Kidneys, Endocrine System & Blood Sugar',
      why: 'Highest iron content among common millets (18.6mg). Fast-acting liver detoxifier and ideal for low carbohydrate diets.'
    },
    {
      id: 'browntop',
      name: 'Browntop Millet',
      telugu: 'అండు కొర్రలు (Andu Korralu)',
      type: 'Positive Grain (Siridhanya)',
      color: 'bg-stone-200 text-stone-900 border-stone-400',
      fiber: '12.5g',
      protein: '11.5g',
      iron: '7.7mg',
      calcium: '28mg',
      gi: 'Very Low (42)',
      target: 'Digestive Tract Detox, Ulcers & Constipation Relief',
      why: 'Remarkably high 12.5% insoluble and soluble prebiotic fiber that scrubs intestinal walls and heals gastric lining.'
    },
    {
      id: 'little',
      name: 'Little Millet',
      telugu: 'సామలు (Samulu)',
      type: 'Positive Grain (Siridhanya)',
      color: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      fiber: '7.6g',
      protein: '9.7g',
      iron: '9.3mg',
      calcium: '17mg',
      gi: 'Low (52)',
      target: 'Reproductive System & Hormonal Balance (PCOS/Thyroid)',
      why: 'Traditional Ayurvedic powerhouse for female and male reproductive health, PCOS, and thyroid regulation.'
    },
    {
      id: 'kodo',
      name: 'Kodo Millet',
      telugu: 'అరికెలు (Arikelu)',
      type: 'Positive Grain (Siridhanya)',
      color: 'bg-orange-100 text-orange-900 border-orange-300',
      fiber: '9.0g',
      protein: '8.3g',
      iron: '2.6mg',
      calcium: '35mg',
      gi: 'Very Low (48)',
      target: 'Blood Purification, Bone Marrow & Cardiovascular Health',
      why: 'High in lecithin and anthocyanins. Cleanses circulatory system and strengthens cardiac muscles.'
    },
    {
      id: 'finger',
      name: 'Finger Millet (Ragi)',
      telugu: 'రాగులు (Ragulu / తైదలు)',
      type: 'Neutral Grain (High Calcium)',
      color: 'bg-rose-100 text-rose-900 border-rose-300',
      fiber: '11.5g',
      protein: '7.3g',
      iron: '3.9mg',
      calcium: '344mg',
      gi: 'Low (54)',
      target: 'Bone Density, Osteoporosis, Kids Growth & Lactation',
      why: 'Contains 344mg Calcium per 100g — more than any other grain or milk! Natural coolant when made as Ambali/Java.'
    },
    {
      id: 'pearl',
      name: 'Pearl Millet (Bajra)',
      telugu: 'సజ్జలు (Sajjalu)',
      type: 'Neutral Grain (High Energy)',
      color: 'bg-lime-100 text-lime-900 border-lime-300',
      fiber: '8.5g',
      protein: '11.6g',
      iron: '8.0mg',
      calcium: '42mg',
      gi: 'Low (54)',
      target: 'High Energy, Anemia, Acidity Relief & Muscle Strength',
      why: 'Dense with phosphorus and iron. Excellent for stamina building, winter warming, and reducing stomach hyperacidity.'
    },
    {
      id: 'jowar',
      name: 'White Jowar (Sorghum)',
      telugu: 'తెల్ల జొన్నలు (Jonnalu)',
      type: 'Neutral Grain (Gluten-Free Flour)',
      color: 'bg-slate-100 text-slate-900 border-slate-300',
      fiber: '6.7g',
      protein: '10.4g',
      iron: '4.1mg',
      calcium: '25mg',
      gi: 'Medium-Low (62)',
      target: 'Gluten-Free Soft Rotis, Weight Loss & Cholesterol',
      why: 'The traditional staple of Deccan & Rayalaseema. Kneads into remarkably soft pliable rotis that support fat metabolism.'
    }
  ];

  const current = milletsData.find(m => m.id === selectedMillet) || milletsData[0];

  return (
    <section id="millets-health-guide" className="py-12 lg:py-16 bg-[#faf6ee]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-900 border border-emerald-300 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            <HeartPulse className="w-4 h-4 text-emerald-700" />
            <span>Ayurvedic & Nutritional Science</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-amber-950 tracking-tight">
            The Millets (Siridhanya) Health Guide
          </h2>
          <p className="text-base text-amber-900/80 mt-2 font-medium">
            Explore why ancient unpolished millets outperform polished white rice and wheat for diabetes, gut health, and daily energy.
          </p>
        </div>

        {/* 3 Grain Types Comparison Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Positive Grains */}
          <div className="bg-white rounded-2xl p-5 border-2 border-emerald-400 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-sm">
                ✓
              </div>
              <div>
                <h3 className="font-extrabold text-emerald-950 text-base">Positive Grains (Siridhanya)</h3>
                <span className="text-[11px] text-emerald-700 font-bold">Fiber:Carb Ratio &lt; 10:1</span>
              </div>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed mb-3">
              Grains that actively heal chronic conditions, detox organs, and stabilize blood sugar.
            </p>
            <div className="flex flex-wrap gap-1.5 text-xs font-bold text-emerald-900">
              <span className="bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-md">Korralu (Foxtail)</span>
              <span className="bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-md">Udalu (Barnyard)</span>
              <span className="bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-md">Andu Korralu (Browntop)</span>
              <span className="bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-md">Arikelu (Kodo)</span>
              <span className="bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-md">Samulu (Little)</span>
            </div>
          </div>

          {/* Neutral Grains */}
          <div className="bg-white rounded-2xl p-5 border-2 border-amber-300 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-amber-600 text-white font-bold flex items-center justify-center text-sm">
                •
              </div>
              <div>
                <h3 className="font-extrabold text-amber-950 text-base">Neutral Grains</h3>
                <span className="text-[11px] text-amber-700 font-bold">Fiber:Carb Ratio 10:1 to 50:1</span>
              </div>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed mb-3">
              Wholesome nourishment for daily maintenance, bone density, high energy, and soft rotis.
            </p>
            <div className="flex flex-wrap gap-1.5 text-xs font-bold text-amber-900">
              <span className="bg-amber-50 border border-amber-200 px-2 py-1 rounded-md">Ragulu / Ragi (344mg Calcium)</span>
              <span className="bg-amber-50 border border-amber-200 px-2 py-1 rounded-md">Sajjalu / Bajra (High Iron)</span>
              <span className="bg-amber-50 border border-amber-200 px-2 py-1 rounded-md">Jonnalu / Jowar (Gluten Free)</span>
            </div>
          </div>

          {/* Negative Grains */}
          <div className="bg-white rounded-2xl p-5 border-2 border-rose-300 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-rose-600 text-white font-bold flex items-center justify-center text-sm">
                ✗
              </div>
              <div>
                <h3 className="font-extrabold text-rose-950 text-base">Negative Grains (Avoid)</h3>
                <span className="text-[11px] text-rose-700 font-bold">Fiber:Carb Ratio &gt; 50:1</span>
              </div>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed mb-3">
              Stripped of bran & fiber. Cause instant glucose spikes, visceral fat storage, and chronic sluggishness.
            </p>
            <div className="flex flex-wrap gap-1.5 text-xs font-bold text-rose-900">
              <span className="bg-rose-50 border border-rose-200 px-2 py-1 rounded-md line-through">Polished White Rice</span>
              <span className="bg-rose-50 border border-rose-200 px-2 py-1 rounded-md line-through">Refined Maida Flour</span>
              <span className="bg-rose-50 border border-rose-200 px-2 py-1 rounded-md line-through">White Sugar Products</span>
            </div>
          </div>

        </div>

        {/* Interactive Millet Selector & Deep Dive */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-lg">
          <h3 className="text-xl font-bold font-serif text-amber-950 mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-600" />
            <span>Select a Millet to View Specific Health Benefits & Nutrition:</span>
          </h3>

          {/* Selector Pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {milletsData.map(m => (
              <button
                key={m.id}
                onClick={() => setSelectedMillet(m.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  selectedMillet === m.id
                    ? 'bg-amber-800 text-white shadow-sm scale-105'
                    : 'bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200'
                }`}
              >
                <span>{m.name}</span>
                <span className="text-[11px] opacity-80 ml-1">({m.telugu.split(' ')[0]})</span>
              </button>
            ))}
          </div>

          {/* Detailed Box for Active Selection */}
          <div className="bg-amber-50/60 rounded-2xl p-5 sm:p-6 border border-amber-200/80">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-amber-200">
              <div>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 inline-block mb-1">
                  {current.type}
                </span>
                <h4 className="text-2xl font-black font-serif text-amber-950">
                  {current.name} — <span className="text-amber-800">{current.telugu}</span>
                </h4>
              </div>

              <div className="bg-amber-950 text-amber-100 px-3.5 py-1.5 rounded-xl text-xs font-bold text-center">
                Primary Target: <span className="text-amber-300">{current.target}</span>
              </div>
            </div>

            {/* Nutrition Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 my-5">
              <div className="bg-white p-3 rounded-xl border border-amber-200 text-center">
                <span className="text-[11px] text-zinc-500 font-bold block uppercase">Dietary Fiber</span>
                <span className="text-xl font-black text-emerald-700">{current.fiber}</span>
                <span className="text-[10px] text-zinc-400 block">per 100g</span>
              </div>

              <div className="bg-white p-3 rounded-xl border border-amber-200 text-center">
                <span className="text-[11px] text-zinc-500 font-bold block uppercase">Plant Protein</span>
                <span className="text-xl font-black text-amber-900">{current.protein}</span>
                <span className="text-[10px] text-zinc-400 block">per 100g</span>
              </div>

              <div className="bg-white p-3 rounded-xl border border-amber-200 text-center">
                <span className="text-[11px] text-zinc-500 font-bold block uppercase">Natural Iron</span>
                <span className="text-xl font-black text-red-700">{current.iron}</span>
                <span className="text-[10px] text-zinc-400 block">per 100g</span>
              </div>

              <div className="bg-white p-3 rounded-xl border border-amber-200 text-center">
                <span className="text-[11px] text-zinc-500 font-bold block uppercase">Calcium</span>
                <span className="text-xl font-black text-indigo-700">{current.calcium}</span>
                <span className="text-[10px] text-zinc-400 block">per 100g</span>
              </div>

              <div className="bg-white p-3 rounded-xl border border-amber-200 text-center col-span-2 sm:col-span-1">
                <span className="text-[11px] text-zinc-500 font-bold block uppercase">Glycemic Index</span>
                <span className="text-xl font-black text-emerald-800">{current.gi}</span>
                <span className="text-[10px] text-zinc-400 block">Diabetic Safe</span>
              </div>
            </div>

            {/* Why Doctor & Ayurveda Recommends */}
            <div className="bg-white p-4 rounded-xl border border-amber-200 text-sm text-zinc-700 leading-relaxed">
              <strong className="text-amber-950 block mb-1">🌿 Clinical & Nutritional Impact:</strong>
              {current.why}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
