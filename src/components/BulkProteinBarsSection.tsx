import React, { useState } from 'react';
import { OFFICIAL_PHONE, OFFICIAL_PHONE_RAW } from '../data/products';
import {
  Sparkles,
  School,
  Building2,
  Gift,
  Trophy,
  CheckCircle2,
  Calculator,
  MessageCircle,
  Truck,
  ShieldCheck,
  Send,
  PhoneCall,
  Flame,
  Award,
  Layers
} from 'lucide-react';

interface BulkProteinBarsSectionProps {
  onExploreProducts?: () => void;
}

export const BulkProteinBarsSection: React.FC<BulkProteinBarsSectionProps> = () => {
  // Bulk Calculator State
  const [selectedQty, setSelectedQty] = useState<number>(100);
  const [customQtyInput, setCustomQtyInput] = useState<string>('');
  const [selectedEventType, setSelectedEventType] = useState<string>('school');
  const [selectedFlavorMix, setSelectedFlavorMix] = useState<string>('assorted');
  const [needCustomBranding, setNeedCustomBranding] = useState<boolean>(true);
  
  // Custom Form Details
  const [eventName, setEventName] = useState<string>('');
  const [deliveryCity, setDeliveryCity] = useState<string>('');
  const [eventDate, setEventDate] = useState<string>('');
  const [contactPerson, setContactPerson] = useState<string>('');
  const [contactPhone, setContactPhone] = useState<string>('');
  const [isQuoteSent, setIsQuoteSent] = useState<boolean>(false);

  const eventTypes = [
    {
      id: 'school',
      title: 'School & College Events',
      icon: School,
      tag: '100% Kid-Safe & Healthy',
      desc: 'Sports Meets, Annual Day Celebrations, Kid Gift Packs, & Healthy Exam Snacks. 0% Maida, 0% Refined Sugar, Rich in Natural Calcium.',
      badge: 'Popular for Schools'
    },
    {
      id: 'corporate',
      title: 'Corporate & Office Events',
      icon: Building2,
      tag: 'Executive Wellness',
      desc: 'Tech Conferences, Team Offsites, Daily Office Pantry Jars, & High-Energy Welcome Kits with Custom Logo Sleeves.',
      badge: 'B2B Top Choice'
    },
    {
      id: 'wedding',
      title: 'Weddings & Festive Gifting',
      icon: Gift,
      tag: 'Traditional & Modern',
      desc: 'Eco-luxury Return Gifts, Mehendi Goody Bags, Housewarming Hampers, & Golden Tin Boxes with Personalized Names.',
      badge: 'Luxury Return Gifts'
    },
    {
      id: 'sports',
      title: 'Marathons & Sports Clubs',
      icon: Trophy,
      tag: 'Peak Athletic Nutrition',
      desc: 'Running Clubs, Gym Tournaments, Football & Cricket Camps. Clean plant protein + complex carbohydrates for endurance.',
      badge: 'High Endurance'
    }
  ];

  const flavorOptions = [
    { id: 'assorted', name: 'Assorted Bestseller Mix (All Flavors Equally Mixed)' },
    { id: 'ragi-almond', name: 'Sprouted Ragi & Roasted Almond Crunch (High Calcium)' },
    { id: 'dark-cacao', name: 'Multi-Millet & Dark Cacao Seed Bar (Kids & Youth Favorite)' },
    { id: 'chia-honey', name: 'Chia, Pumpkin Seed & Palm Jaggery Energy Bar (High Protein)' },
    { id: 'berries-kodo', name: 'Kodo Millet Berries & Crunchy Cashew Bar (Tangy Sweet)' }
  ];

  const tierPacks = [
    { qty: 50, label: '50 Bars', discount: 20, pricePerBar: 20, mrp: 25, bestFor: 'Classroom / Small Meetings' },
    { qty: 100, label: '100 Bars', discount: 24, pricePerBar: 19, mrp: 25, bestFor: 'Department Offsites / Sports Meet' },
    { qty: 250, label: '250 Bars', discount: 28, pricePerBar: 18, mrp: 25, bestFor: 'Annual Day / Conference Kits' },
    { qty: 500, label: '500 Bars', discount: 32, pricePerBar: 17, mrp: 25, bestFor: 'Large School / Corporate Fest' },
    { qty: 1000, label: '1000+ Bars', discount: 40, pricePerBar: 15, mrp: 25, bestFor: 'Marathons & Enterprise Events' }
  ];

  // Active quantity calculation
  const currentQty = customQtyInput && parseInt(customQtyInput) > 0 ? parseInt(customQtyInput) : selectedQty;

  // Determine pricing tier
  const getPricePerBar = (qty: number) => {
    if (qty >= 1000) return 15;
    if (qty >= 500) return 17;
    if (qty >= 250) return 18;
    if (qty >= 100) return 19;
    if (qty >= 50) return 20;
    return 22;
  };

  const getDiscountPercent = (qty: number) => {
    if (qty >= 1000) return 40;
    if (qty >= 500) return 32;
    if (qty >= 250) return 28;
    if (qty >= 100) return 24;
    if (qty >= 50) return 20;
    return 12;
  };

  const pricePerBar = getPricePerBar(currentQty);
  const discountPercent = getDiscountPercent(currentQty);
  const baseMrpTotal = currentQty * 25;
  const bulkTotalPrice = currentQty * pricePerBar;
  const totalSavings = baseMrpTotal - bulkTotalPrice;

  const handleWhatsAppBulkEnquiry = () => {
    const selectedEvent = eventTypes.find(e => e.id === selectedEventType)?.title || 'Special Event';
    const selectedFlavor = flavorOptions.find(f => f.id === selectedFlavorMix)?.name || 'Assorted Mix';
    
    const text = `Namaste Durgi Millets Team! 🌾
I would like to place a BULK EVENT ORDER for Durgi Nutri Millet & Protein Bars:

📋 Event Type: ${selectedEvent} ${eventName ? `(${eventName})` : ''}
📦 Quantity Required: ${currentQty} Protein Bars
🥜 Flavor Preference: ${selectedFlavor}
🏷️ Custom Branding / Event Logo Sleeve: ${needCustomBranding ? 'YES, Please include custom branding' : 'Standard Durgi Packing'}
📍 Delivery Destination: ${deliveryCity || 'Please share shipping timeframe'}
📅 Event Date: ${eventDate || 'Upcoming'}
👤 Contact: ${contactPerson || 'Event Organizer'} ${contactPhone ? `(${contactPhone})` : ''}

💰 Estimated Bulk Price: Rs. ${bulkTotalPrice} (Rs. ${pricePerBar}/bar with ${discountPercent}% Bulk Discount)

Please share official invoice, sample pack options, and dispatch schedule!`;

    const url = `https://wa.me/${OFFICIAL_PHONE_RAW}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleQuickFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleWhatsAppBulkEnquiry();
    setIsQuoteSent(true);
  };

  return (
    <section
      id="bulk-protein-bars-section"
      className="my-12 relative rounded-3xl overflow-hidden border-2 border-amber-400/50 shadow-2xl bg-gradient-to-br from-amber-50 via-white to-amber-100/60 p-6 sm:p-10 text-stone-900"
    >
      {/* Decorative Light Gold & Marigold Ambient Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-300/30 via-orange-300/20 to-transparent rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-yellow-300/30 via-amber-200/20 to-transparent rounded-full blur-2xl pointer-events-none"></div>

      {/* 1. Header Banner with Marigold & Light Gold Gradient */}
      <div className="relative z-10 text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-white text-xs font-black px-4 py-1.5 rounded-full shadow-md uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-yellow-200 animate-spin" style={{ animationDuration: '4s' }} />
          <span>Bulk & Event Catering • Pan-India Dispatch</span>
        </div>
        
        <h2 className="text-3xl sm:text-5xl font-serif font-black text-amber-950 tracking-tight leading-tight">
          Bulk Orders: Nutri Millet & Protein Bars
        </h2>
        
        <p className="text-sm sm:text-base text-amber-900/90 mt-2 font-medium leading-relaxed">
          Energize your school sports days, corporate conferences, wedding return gifts, and athletic events with 100% natural, unpolished millet energy bars.
        </p>

        {/* Quality Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-4 text-xs font-bold">
          <span className="bg-white text-amber-950 px-3 py-1 rounded-full border border-amber-300 shadow-xs flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> 0% Maida & 0% White Sugar
          </span>
          <span className="bg-white text-amber-950 px-3 py-1 rounded-full border border-amber-300 shadow-xs flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Free Custom Logo Sleeves (100+ units)
          </span>
          <span className="bg-white text-amber-950 px-3 py-1 rounded-full border border-amber-300 shadow-xs flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Up to 35% Bulk Tier Savings
          </span>
        </div>
      </div>

      {/* 2. Event Types Showcase Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {eventTypes.map((event) => {
          const Icon = event.icon;
          const isSelected = selectedEventType === event.id;
          return (
            <div
              key={event.id}
              onClick={() => setSelectedEventType(event.id)}
              className={`p-5 rounded-2xl border-2 transition-all duration-300 cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                isSelected
                  ? 'bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 text-white border-amber-600 shadow-xl scale-[1.02]'
                  : 'bg-white hover:bg-amber-50/80 text-stone-900 border-amber-200/90 shadow-sm hover:border-amber-400'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-900'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                    isSelected ? 'bg-white text-stone-950' : 'bg-amber-100 text-amber-900 border border-amber-200'
                  }`}>
                    {event.badge}
                  </span>
                </div>

                <h3 className={`text-base font-bold font-serif leading-snug ${
                  isSelected ? 'text-white' : 'text-amber-950'
                }`}>
                  {event.title}
                </h3>
                
                <p className={`text-xs mt-2 leading-relaxed ${
                  isSelected ? 'text-amber-100' : 'text-stone-600'
                }`}>
                  {event.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-black/10 flex items-center justify-between text-xs font-bold">
                <span className={isSelected ? 'text-yellow-200' : 'text-amber-800'}>
                  {event.tag}
                </span>
                <span className={`text-[11px] font-black underline ${
                  isSelected ? 'text-white' : 'text-amber-700'
                }`}>
                  {isSelected ? 'Selected ✓' : 'Select Event'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Interactive Bulk Price Calculator & Order Builder */}
      <div className="relative z-10 bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-300 shadow-xl mb-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-amber-200">
          <div>
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-amber-600" />
              <h3 className="text-xl sm:text-2xl font-serif font-black text-amber-950">
                Interactive Bulk Quantity & Price Calculator
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              Select standard event tier packs or enter custom count for instant transparent bulk pricing.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-gradient-to-r from-amber-100 to-yellow-100 px-4 py-2 rounded-2xl border border-amber-300">
            <Flame className="w-4 h-4 text-orange-600" />
            <span className="text-xs font-black text-amber-950">
              Fresh Batch Baked Against Order • 6 Months Shelf Life
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
          
          {/* Left Column: Configuration Controls */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Quantity Selection Pills */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-amber-900 mb-2">
                1. Select Event Quantity Pack:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                {tierPacks.map((pack) => {
                  const isSelected = !customQtyInput && selectedQty === pack.qty;
                  return (
                    <button
                      key={pack.qty}
                      type="button"
                      onClick={() => {
                        setSelectedQty(pack.qty);
                        setCustomQtyInput('');
                      }}
                      className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-br from-amber-600 to-orange-600 text-white border-amber-700 shadow-md scale-105'
                          : 'bg-stone-50 hover:bg-amber-100/60 text-stone-800 border-stone-200'
                      }`}
                    >
                      <strong className="block text-sm font-black">{pack.label}</strong>
                      <span className={`text-[10px] font-bold block mt-0.5 ${
                        isSelected ? 'text-yellow-200' : 'text-emerald-700'
                      }`}>
                        {pack.discount}% OFF
                      </span>
                      <span className={`text-[11px] font-mono font-bold block mt-1 ${
                        isSelected ? 'text-white' : 'text-stone-700'
                      }`}>
                        Rs. {pack.pricePerBar}/bar
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Quantity Input */}
              <div className="mt-3 flex items-center gap-3">
                <span className="text-xs font-bold text-stone-600 whitespace-nowrap">Or Custom Quantity:</span>
                <input
                  type="number"
                  placeholder="e.g. 750 or 1500"
                  min="20"
                  value={customQtyInput}
                  onChange={(e) => setCustomQtyInput(e.target.value)}
                  className="bg-stone-50 border-2 border-amber-200 rounded-xl px-3 py-1.5 text-xs font-bold text-stone-900 w-36 outline-none focus:border-amber-600"
                />
                <span className="text-[11px] text-stone-500">Bars</span>
              </div>
            </div>

            {/* Step 2: Flavor Mix Selection */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-amber-900 mb-2">
                2. Flavor Preference:
              </label>
              <select
                value={selectedFlavorMix}
                onChange={(e) => setSelectedFlavorMix(e.target.value)}
                className="w-full bg-stone-50 border-2 border-amber-200 rounded-xl p-3 text-xs sm:text-sm font-bold text-stone-800 outline-none focus:border-amber-600 cursor-pointer"
              >
                {flavorOptions.map((flavor) => (
                  <option key={flavor.id} value={flavor.id}>
                    {flavor.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 3: Event Custom Branding Option */}
            <div className="bg-amber-50/80 p-4 rounded-2xl border border-amber-200 flex items-start gap-3">
              <input
                type="checkbox"
                id="branding-checkbox"
                checked={needCustomBranding}
                onChange={(e) => setNeedCustomBranding(e.target.checked)}
                className="mt-1 w-4 h-4 text-amber-600 rounded cursor-pointer"
              />
              <label htmlFor="branding-checkbox" className="text-xs text-stone-700 cursor-pointer">
                <strong className="text-amber-950 font-bold block text-sm">
                  Include Free Custom Event / School / Corporate Logo Sleeves
                </strong>
                We will print your institution name, event logo, wedding greetings, or sponsor branding directly on the individual packaging sleeves for orders above 100 bars at zero extra design cost.
              </label>
            </div>

            {/* Step 4: Quick Event Details for Proforma / WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-[11px] font-bold text-stone-600 mb-1">Event / Institution Name:</label>
                <input
                  type="text"
                  placeholder="e.g. Hyderabad Public School Sports Meet"
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-amber-600"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-stone-600 mb-1">Delivery City / Pincode:</label>
                <input
                  type="text"
                  placeholder="e.g. Bangalore, 560034"
                  value={deliveryCity}
                  onChange={(e) => setDeliveryCity(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-amber-600"
                />
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Pricing Summary & Action Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-amber-950 via-stone-900 to-amber-950 rounded-3xl p-6 sm:p-7 text-white flex flex-col justify-between border border-amber-500/40 shadow-2xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-amber-800/60">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Bulk Order Estimate
                </span>
                <span className="bg-emerald-900/80 text-emerald-300 text-[10px] font-extrabold px-2.5 py-1 rounded-full border border-emerald-500/40">
                  {discountPercent}% SAVED
                </span>
              </div>

              {/* Big Price Display */}
              <div>
                <span className="text-xs text-stone-300 block">Total Bulk Amount</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl sm:text-4xl font-serif font-black text-amber-300">
                    Rs. {bulkTotalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm text-stone-400 line-through">
                    Rs. {baseMrpTotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-xs text-emerald-400 font-bold mt-1">
                  🎉 You Save Rs. {totalSavings.toLocaleString('en-IN')} on this bulk event tier!
                </p>
              </div>

              {/* Detailed Breakdown */}
              <div className="bg-stone-900/80 rounded-2xl p-3.5 border border-stone-800 text-xs space-y-2">
                <div className="flex justify-between text-stone-300">
                  <span>Selected Quantity:</span>
                  <strong className="text-white">{currentQty} Nutri Millet Bars</strong>
                </div>
                <div className="flex justify-between text-stone-300">
                  <span>Bulk Rate per Bar:</span>
                  <strong className="text-amber-300">Rs. {pricePerBar} / bar <span className="text-[10px] text-stone-400 font-normal">(MRP Rs. 25)</span></strong>
                </div>
                <div className="flex justify-between text-stone-300">
                  <span>Custom Event Sleeves:</span>
                  <strong className="text-emerald-400">{needCustomBranding ? 'Included FREE ✓' : 'Standard Pack'}</strong>
                </div>
                <div className="flex justify-between text-stone-300">
                  <span>Pan-India Dispatch:</span>
                  <strong className="text-amber-200">Express Insured Courier</strong>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={handleWhatsAppBulkEnquiry}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 text-white font-black rounded-xl text-xs sm:text-sm shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-emerald-200" />
                <span>Instant WhatsApp Bulk Booking ({currentQty} Bars)</span>
              </button>

              <a
                href={`tel:${OFFICIAL_PHONE_RAW}`}
                className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-amber-200 hover:text-white border border-amber-500/30 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
                <span>Call Bulk Manager: {OFFICIAL_PHONE}</span>
              </a>

              <p className="text-[10px] text-stone-400 text-center leading-tight">
                Official GST Invoice & Sample Packs available on request for schools and corporate purchases.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* 4. Four Pillars of Durgi Bulk Quality */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-amber-200/80 flex items-start gap-3">
          <Truck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong className="text-stone-900 font-bold block mb-0.5">Pan-India Timed Dispatch</strong>
            <p className="text-stone-600">Dispatched directly to school campuses, convention centers, and wedding venues.</p>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-amber-200/80 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <strong className="text-stone-900 font-bold block mb-0.5">FSSAI Certified & Pure</strong>
            <p className="text-stone-600">Zero artificial preservatives, zero refined sugars, pure jaggery and roasted millets.</p>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-amber-200/80 flex items-start gap-3">
          <Award className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
          <div>
            <strong className="text-stone-900 font-bold block mb-0.5">Custom Event Sleeves</strong>
            <p className="text-stone-600">Add your school shield, tech company logo, or wedding card monogram.</p>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-amber-200/80 flex items-start gap-3">
          <Layers className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong className="text-stone-900 font-bold block mb-0.5">Assorted Flavor Mix</strong>
            <p className="text-stone-600">Choose custom flavor proportions to suit children, adults, and athletes.</p>
          </div>
        </div>
      </div>

    </section>
  );
};
