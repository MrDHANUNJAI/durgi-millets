import { Product, FestiveCoupon, Recipe } from '../types';
import { RECIPES_DATA } from './recipes';

export const OFFICIAL_PHONE = '+91 7207012233';
export const OFFICIAL_PHONE_RAW = '917207012233';
export const OFFICIAL_EMAIL = 'durgifoods@gmail.com';
export const OFFICIAL_ADDRESS = 'Plot No. 68, Venkatadhri Nivas, Nadergul, Balapur, R.R Dist, Telangana - 501510';

export const FESTIVE_COUPONS: FestiveCoupon[] = [
  {
    code: 'BATHUKAMMA15',
    festivalName: 'Bathukamma Festival',
    discountPercent: 15,
    minOrder: 500,
    description: 'Flat 15% OFF on all Durgi gift packs & health mixes',
    validity: 'Valid across Telangana & Andhra Pradesh',
    badgeColor: 'bg-rose-600 text-white'
  },
  {
    code: 'VICTORY15',
    festivalName: 'Dussehra Special',
    discountPercent: 15,
    minOrder: 500,
    description: 'Flat 15% OFF on all Gift Packs. Celebrate good health!',
    validity: 'Festive Season Special',
    badgeColor: 'bg-amber-600 text-white'
  },
  {
    code: 'GANESH100',
    festivalName: 'Ganesh Chaturthi Offer',
    flatDiscount: 100,
    minOrder: 999,
    description: 'Flat ₹100 OFF on orders above ₹999',
    validity: 'Special Festive Offer',
    badgeColor: 'bg-orange-600 text-white'
  },
  {
    code: 'RAKHI10',
    festivalName: 'Raksha Bandhan Healthy Gifting',
    discountPercent: 10,
    minOrder: 400,
    description: 'Get 10% OFF on your healthy sibling gifting box',
    validity: 'Special Sibling Health Pack',
    badgeColor: 'bg-pink-600 text-white'
  },
  {
    code: 'UGADI15',
    festivalName: 'Ugadi Telugu New Year',
    discountPercent: 15,
    minOrder: 500,
    description: 'Flat 15% OFF on all Gift Packs for a Healthy New Year',
    validity: 'New Beginnings, Healthy Choices',
    badgeColor: 'bg-emerald-700 text-white'
  },
  {
    code: 'FREEDOM15',
    festivalName: 'Independence Day & Republic Day',
    discountPercent: 15,
    minOrder: 500,
    description: 'Flat 15% OFF on all gift packs. Proud to be Indian, Eat Natural!',
    validity: 'National Celebration Offer',
    badgeColor: 'bg-emerald-600 text-white'
  },
  {
    code: 'DURGI10',
    festivalName: 'First Order Welcome',
    discountPercent: 10,
    minOrder: 300,
    description: '10% OFF on your first pure millet health order',
    validity: 'All New Customers',
    badgeColor: 'bg-amber-700 text-white'
  }
];

export const PRODUCTS: Product[] = [
  // Sprouted Multi Millet Health Mix
  {
    id: 'sprouted-multi-millet-health-mix',
    name: 'DurgiMillets Sprouted Multi Millet Health Mix (Malt)',
    teluguName: 'స్ప్రౌటెడ్ మల్టీ మిల్లెట్స్ హెల్త్ మిక్స్ (మాల్ట్)',
    englishAltName: 'Premium Sprouted Millet Health Drink with Moringa & Ashwagandha',
    category: 'health-mix',
    price: 225,
    originalPrice: 250,
    weight: '500 grams',
    badge: 'Bestseller',
    rating: 4.9,
    reviewsCount: 342,
    inStock: true,
    shortDesc: 'A Good Food Makes You Healthy. 100% Natural, Sprouted multi-grains infused with Moringa & Ashwagandha. 500g at ₹225.',
    description: 'DurgiMillets Sprouted Multi Millet Health Mix is scientifically crafted with sprouted whole grains to unlock maximum bioavailability of iron, calcium, and dietary fiber. Fortified with natural Moringa leaves and Ashwagandha for stamina, immunity, and sustained energy for children, adults, and seniors.',
    benefits: [
      'Sprouted for 3x higher bioavailable micronutrients & easy digestion',
      'Infused with pure Moringa Leaves & immunity-boosting Ashwagandha',
      'Zero added white sugar, zero preservatives, 100% natural ingredients',
      'Ideal breakfast health drink for diabetes, weight management & growing kids',
      'Provides sustained energy without insulin spikes'
    ],
    nutritionPer100g: {
      energy: '372 kcal',
      protein: '14.8g',
      fiber: '12.5g',
      carbs: '68.2g',
      calcium: '280mg',
      iron: '6.4mg',
      potassium: '340mg'
    },
    glycemicIndex: 'Low',
    ingredients: [
      'Sprouted Foxtail Millet (Korralu)',
      'Sprouted Finger Millet (Ragulu)',
      'Sprouted Pearl Millet (Sajjalu)',
      'Sprouted Little Millet (Samulu)',
      'Sprouted Browntop Millet (Andu Korralu)',
      'Sprouted Barnyard Millet (Udalu)',
      'Moringa Leaves',
      'Ashwagandha',
      'Sprouted Green Gram & Bengal Gram',
      'Almonds & Walnuts',
      'Cardamom for natural aroma'
    ],
    howToUse: 'Mix 2 tablespoons of DurgiMillets Health Mix with a little water to form a smooth paste. Boil 200ml water or milk, stir in the paste, and cook for 3-4 minutes on medium flame. Enjoy with pure jaggery, honey, or a pinch of salt and buttermilk!',
    colorTheme: {
      bgLight: 'bg-amber-50',
      border: 'border-amber-400',
      accent: 'text-amber-700',
      grainColor: '#d97706'
    },
    imageType: 'hero_malt'
  },
  {
    id: 'sprouted-health-mix-1kg',
    name: 'DurgiMillets Sprouted Multi Millet Health Mix (Family Pack)',
    teluguName: 'మల్టీ మిల్లెట్స్ హెల్త్ మిక్స్ - 1 కేజీ ఫ్యామిలీ ప్యాక్',
    englishAltName: '100% Natural Family Value Pack (1 KG)',
    category: 'health-mix',
    price: 440,
    originalPrice: 480,
    weight: '1000 grams (1 kg)',
    badge: 'Value Pack (Save ₹40)',
    rating: 4.9,
    reviewsCount: 188,
    inStock: true,
    shortDesc: 'Complete 1 KG family supply of pure sprouted multi-millet goodness with Moringa & Ashwagandha.',
    description: 'Our jumbo 1 KG value pack ensures your entire family starts every morning with wholesome traditional vitality. Made from unpolished sprouted grains ground using traditional slow-mill processes to retain vital nutrients.',
    benefits: [
      'Economical 1 Month family health pack',
      'Natural energy booster for school children & working professionals',
      '100% Chemical-free, no maltodextrin, no artificial sweeteners',
      'High in plant protein & dietary prebiotic fiber'
    ],
    nutritionPer100g: {
      energy: '372 kcal',
      protein: '14.8g',
      fiber: '12.5g',
      carbs: '68.2g',
      calcium: '280mg',
      iron: '6.4mg',
      potassium: '340mg'
    },
    glycemicIndex: 'Low',
    ingredients: [
      'Sprouted Korralu, Ragulu, Sajjalu, Samulu, Udalu, Andu Korralu',
      'Moringa Leaf Powder',
      'Ashwagandha Root Extract',
      'Almonds, Walnuts & Roasted Pulses',
      'Elaichi'
    ],
    howToUse: 'Cook 2 tablespoons in warm water or milk for 3-5 mins. Serve warm with jaggery or salted buttermilk.',
    colorTheme: {
      bgLight: 'bg-orange-50',
      border: 'border-orange-400',
      accent: 'text-orange-700',
      grainColor: '#ea580c'
    },
    imageType: 'hero_malt'
  },

  // Nutri Millet Energy Bar
  {
    id: 'nutri-millet-bar-box',
    name: 'Durgi Nutri Millet Protein Bar (Pack of 10 Pcs)',
    teluguName: 'న్యూట్రి మిల్లెట్ ప్రోటీన్ బార్ (10 పీసెస్ బాక్స్)',
    englishAltName: 'All Natural Multi-Millet Energy Protein Snack Bar',
    category: 'bars',
    price: 220,
    originalPrice: 250,
    weight: '250 grams (25g x 10 pcs)',
    badge: '10 Pcs Box (₹22/bar)',
    rating: 4.8,
    reviewsCount: 215,
    inStock: true,
    shortDesc: 'All Natural, No Preservatives, No Maida. 10 individual 25g protein bars at ₹22 per piece (₹220 total).',
    description: 'Durgi Nutri Millet Protein Bar is the guilt-free on-the-go snack crafted from wholesome finger millet (ragi), foxtail millet, crunchy peanuts, and pure desi jaggery. Free of refined sugar, maida, artificial binders, and chemical preservatives. 1 Pcs is only ₹22.',
    benefits: [
      'Only ₹22 per piece - pure wholesome nutrition',
      'No Maida, No Palm Oil, No Corn Syrup, No Artificial Colors',
      'Rich in natural iron & sustained energy for mid-day cravings',
      'Pre-portioned 25g bars for school lunchboxes and workout refueling',
      'Deliciously crunchy with natural nutty aroma'
    ],
    nutritionPer100g: {
      energy: '420 kcal',
      protein: '11.5g',
      fiber: '8.2g',
      carbs: '62.0g',
      calcium: '210mg',
      iron: '4.8mg'
    },
    glycemicIndex: 'Medium',
    ingredients: [
      'Popped Finger Millet (Ragi)',
      'Foxtail Millet Flakes',
      'Roasted Peanuts',
      'Pure Jaggery (Gud)',
      'Honey & Liquid Glucose',
      'Cardamom'
    ],
    howToUse: 'Ready to eat anytime! Perfect for quick breakfast, post-workout energy, or evening tea-time snack.',
    colorTheme: {
      bgLight: 'bg-blue-50',
      border: 'border-blue-700',
      accent: 'text-blue-900',
      grainColor: '#1e3a8a'
    },
    imageType: 'millet_bar'
  },
  {
    id: 'nutri-millet-bar-single',
    name: 'Durgi Nutri Millet Protein Bar (1 Pcs)',
    teluguName: 'న్యూట్రి మిల్లెట్ ప్రోటీన్ బార్ (1 పీస్)',
    englishAltName: 'Individual 25g Energy Snack (1 Piece)',
    category: 'bars',
    price: 22,
    originalPrice: 25,
    weight: '25 grams (1 pc)',
    badge: '₹22 / Piece',
    rating: 4.8,
    reviewsCount: 89,
    inStock: true,
    shortDesc: 'Single 25g serving of crunchy sprouted millet and roasted peanut protein energy bar at ₹22.',
    description: 'Grab on the move! 1 piece is only ₹22. Made with 100% natural ingredients, wholesome grains, roasted peanuts, and pure jaggery.',
    benefits: [
      'Only ₹22 per piece - pure wholesome nutrition',
      'Instant natural stamina boost',
      'Child-safe clean ingredients',
      'No white sugar or artificial preservatives'
    ],
    nutritionPer100g: {
      energy: '105 kcal/bar',
      protein: '2.9g',
      fiber: '2.1g',
      carbs: '15.5g'
    },
    ingredients: ['Sprouted Millets', 'Roasted Peanuts', 'Pure Desi Jaggery', 'Elaichi'],
    colorTheme: {
      bgLight: 'bg-indigo-50',
      border: 'border-indigo-600',
      accent: 'text-indigo-900',
      grainColor: '#1e1b4b'
    },
    imageType: 'millet_bar'
  },

  // Raw Unpolished Millets (Grains)
  {
    id: 'barnyard-millet-udalu',
    name: 'Barnyard Millet (Udalu)',
    teluguName: 'ఊదలు (Barnyard Millet)',
    englishAltName: '100% Natural Unpolished Udalu Grain',
    category: 'grains',
    price: 92,
    originalPrice: 110,
    weight: '500 grams',
    badge: 'High Fiber (10g/100g)',
    rating: 4.9,
    reviewsCount: 164,
    inStock: true,
    shortDesc: 'Rich in Fiber, Rich in Protein, Gluten Free & Wholesome Nutrition. Pure unpolished golden grains.',
    description: 'Durgi Foods Barnyard Millet (Udalu) is a premier positive grain (Siridhanya) packed with bioavailable iron, fiber, and low glycemic carbohydrates. Unpolished to preserve the bran layer where 80% of nutrients reside.',
    benefits: [
      'Extraordinarily high dietary fiber (helps regulate blood sugar)',
      'Low Glycemic Index (GI) makes it the ideal rice replacement for diabetes',
      'Helps maintain liver and kidney health according to traditional Ayurveda',
      'Unpolished process guarantees zero chemical polishing or bleaching'
    ],
    nutritionPer100g: {
      protein: '11.2g',
      fiber: '10.1g',
      carbs: '65.5g',
      iron: '18.6mg',
      calcium: '22mg',
      potassium: '290mg'
    },
    glycemicIndex: 'Very Low',
    ingredients: ['100% Pure Unpolished Barnyard Millet (Udalu)'],
    howToUse: 'Soak for 2-3 hours before cooking. Cook with 1:2.5 water ratio for soft fluffy millet rice, khichdi, or porridge.',
    colorTheme: {
      bgLight: 'bg-amber-50/60',
      border: 'border-amber-300',
      accent: 'text-amber-800',
      grainColor: '#fef3c7'
    },
    imageType: 'pouch_barnyard'
  },
  {
    id: 'foxtail-millet-korralu',
    name: 'Foxtail Millet (Korralu)',
    teluguName: 'కొర్రలు (Foxtail Millet)',
    englishAltName: 'Traditional Positive Grain for Heart & Nervous System',
    category: 'grains',
    price: 55,
    originalPrice: 70,
    weight: '500 grams',
    badge: 'Popular Grain',
    rating: 4.9,
    reviewsCount: 289,
    inStock: true,
    shortDesc: 'Rich in Fiber & Protein, Gluten Free, Unpolished Goodness. Golden delicious table rice substitute.',
    description: 'Durgi Foods Foxtail Millet (Korralu) has been cultivated in the Deccan plateau for thousands of years. Known for its pleasant nutty taste and golden hue, it is rich in B-complex vitamins, magnesium, and slow-release starch.',
    benefits: [
      'Strengthens the nervous system and supports cardiac health',
      'Rich in Magnesium which regulates heart rhythm and blood pressure',
      'Gluten-free, light on the stomach, and eliminates post-meal sluggishness',
      'Perfect for Upma, Dosa, Idli, Pulao, and Millet Payasam'
    ],
    nutritionPer100g: {
      protein: '12.3g',
      fiber: '8.0g',
      carbs: '60.9g',
      iron: '2.8mg',
      calcium: '31mg'
    },
    glycemicIndex: 'Low',
    ingredients: ['100% Pure Unpolished Foxtail Millet (Korralu)'],
    howToUse: 'Soak for 1-2 hours. Cook 1 cup Korralu in 2 cups water in an open pot or pressure cook for 2 whistles.',
    colorTheme: {
      bgLight: 'bg-yellow-50',
      border: 'border-yellow-300',
      accent: 'text-yellow-800',
      grainColor: '#fde047'
    },
    imageType: 'pouch_foxtail'
  },
  {
    id: 'finger-millet-ragulu',
    name: 'Finger Millet (Ragulu / Ragi)',
    teluguName: 'రాగులు / తైదలు (Finger Millet)',
    englishAltName: 'Calcium Powerhouse for Bone Strength & Kids Growth',
    category: 'grains',
    price: 60,
    originalPrice: 75,
    weight: '500 grams',
    badge: 'Highest Calcium (344mg)',
    rating: 4.9,
    reviewsCount: 310,
    inStock: true,
    shortDesc: 'Rich in Calcium & Potassium, Unpolished Process, Gluten Free. Essential for bone density and stamina.',
    description: 'Durgi Foods Finger Millet (Ragulu) contains the highest calcium content of any grain on earth (344mg per 100g — 3x more than milk). Perfect for children bone development, women bone density, and natural cooling Ragi Java/Ambali.',
    benefits: [
      'Contains 344mg Calcium per 100g for strong teeth and bones',
      'Natural coolant for the body when prepared as traditional Ambali',
      'Rich in Polyphenols and amino acids like Methionine',
      'Prevents osteoporosis in adults and boosts breastmilk in lactating mothers'
    ],
    nutritionPer100g: {
      protein: '7.3g',
      fiber: '11.5g',
      carbs: '72.0g',
      calcium: '344mg',
      iron: '3.9mg',
      potassium: '408mg'
    },
    glycemicIndex: 'Low',
    ingredients: ['100% Pure Unpolished Finger Millet (Ragulu)'],
    howToUse: 'Grind into flour for Ragi Sangati, Ragi Roti, Ragi Dosa, or boil into refreshing Ragi Java with buttermilk and onions.',
    colorTheme: {
      bgLight: 'bg-red-50',
      border: 'border-red-300',
      accent: 'text-red-900',
      grainColor: '#7f1d1d'
    },
    imageType: 'pouch_finger'
  },
  {
    id: 'browntop-millet-andu-korralu',
    name: 'Browntop Millet (Andu Korralu)',
    teluguName: 'అండు కొర్రలు (Browntop Millet)',
    englishAltName: 'Rare Positive Millet - Wholesome Millets, Wholesome You!',
    category: 'grains',
    price: 65,
    originalPrice: 80,
    weight: '500 grams',
    badge: 'Gut Detoxifier',
    rating: 4.9,
    reviewsCount: 142,
    inStock: true,
    shortDesc: 'Rich in Fiber & Potassium, Unpolished Process, Gluten Free. Aids digestion and body detox.',
    description: 'Durgi Foods Browntop Millet (Andu Korralu) is one of the rarest and most potent positive millets. Renowned for its deep cleansing action on the digestive tract, it effectively absorbs toxins and supports metabolic equilibrium.',
    benefits: [
      'Contains 12.5% crude fiber that cleanses intestines and relieves constipation',
      'Helps manage ulcers, piles, and gastric inflammation',
      'Rich in essential trace minerals and antioxidants',
      'Delicious substitute for brown rice or quinoa in salads and pulaos'
    ],
    nutritionPer100g: {
      protein: '11.5g',
      fiber: '12.5g',
      carbs: '60.1g',
      potassium: '310mg',
      iron: '7.7mg'
    },
    glycemicIndex: 'Very Low',
    ingredients: ['100% Pure Unpolished Browntop Millet (Andu Korralu)'],
    howToUse: 'Soak for 3-4 hours. Cook with 1:3 water ratio in a slow pot or cooker for wholesome fluffy grain.',
    colorTheme: {
      bgLight: 'bg-stone-50',
      border: 'border-amber-600',
      accent: 'text-amber-900',
      grainColor: '#78350f'
    },
    imageType: 'pouch_browntop'
  },
  {
    id: 'little-millet-samulu',
    name: 'Little Millet (Samulu)',
    teluguName: 'సామలు (Little Millet)',
    englishAltName: 'Ideal for Reproductive Health & Hormonal Balance',
    category: 'grains',
    price: 85,
    originalPrice: 100,
    weight: '500 grams',
    badge: 'Hormonal Balance',
    rating: 4.8,
    reviewsCount: 118,
    inStock: true,
    shortDesc: 'Rich in Fiber & Protein, Gluten Free, Wholesome Nutrition. Delicate texture, quick to cook.',
    description: 'Durgi Foods Little Millet (Samulu) is a tiny round grain that cooks in minutes. Celebrated in traditional wellness for balancing reproductive hormones in both men and women, while delivering crisp, clean energy.',
    benefits: [
      'Supports endocrine health and healthy hormonal balance',
      'Quickest cooking millet — ready in under 12 minutes',
      'Extremely versatile for lemon rice, curd rice, pongal, and kheer',
      'Low fat, high dietary fiber for weight control'
    ],
    nutritionPer100g: {
      protein: '9.7g',
      fiber: '7.6g',
      carbs: '65.5g',
      iron: '9.3mg',
      calcium: '17mg'
    },
    glycemicIndex: 'Low',
    ingredients: ['100% Pure Unpolished Little Millet (Samulu)'],
    howToUse: 'Soak for 1 hour. Cook with 1:2 water for 10-12 mins. Makes the ultimate soft curd rice or tamarind rice!',
    colorTheme: {
      bgLight: 'bg-emerald-50',
      border: 'border-emerald-300',
      accent: 'text-emerald-800',
      grainColor: '#d1fae5'
    },
    imageType: 'pouch_little'
  },
  {
    id: 'kodo-millet-arikelu',
    name: 'Kodo Millet (Arikelu)',
    teluguName: 'అరికెలు (Kodo Millet)',
    englishAltName: 'Blood Purifier & High Antioxidant Positive Grain',
    category: 'grains',
    price: 75,
    originalPrice: 90,
    weight: '500 grams',
    badge: 'Blood Purifier',
    rating: 4.8,
    reviewsCount: 153,
    inStock: true,
    shortDesc: 'Rich in Potassium & Fiber, Unpolished Process, Gluten Free. Traditional grain for blood circulation.',
    description: 'Durgi Foods Kodo Millet (Arikelu) contains rich polyphenolic compounds and anthocyanins that support blood purification and reduce chronic bodily inflammation. Unpolished with natural seed coat intact.',
    benefits: [
      'Supports healthy blood circulation and vascular wellness',
      'High in Lecithin for nerve protection and brain function',
      'Slow sugar release prevents postprandial glucose surges',
      '100% Unpolished farm quality'
    ],
    nutritionPer100g: {
      protein: '8.3g',
      fiber: '9.0g',
      carbs: '65.9g',
      iron: '2.6mg',
      potassium: '300mg'
    },
    glycemicIndex: 'Very Low',
    ingredients: ['100% Pure Unpolished Kodo Millet (Arikelu)'],
    howToUse: 'Soak for 2-3 hours. Use 1:2.5 water ratio for making fluffy millet biryani, khichdi, or dosa batter.',
    colorTheme: {
      bgLight: 'bg-orange-50',
      border: 'border-orange-300',
      accent: 'text-orange-900',
      grainColor: '#9a3412'
    },
    imageType: 'pouch_kodo'
  },
  {
    id: 'pearl-millet-sajjalu',
    name: 'Pearl Millet (Sajjalu / Bajra)',
    teluguName: 'సజ్జలు (Pearl Millet / Bajra)',
    englishAltName: 'High Energy & Iron Champion for Winter & Summer Health',
    category: 'grains',
    price: 43,
    originalPrice: 55,
    weight: '500 grams',
    badge: 'High Iron (8mg)',
    rating: 4.8,
    reviewsCount: 197,
    inStock: true,
    shortDesc: 'Rich in Fiber & Protein, Gluten Free, Wholesome Nutrition. Super affordable powerhouse grain.',
    description: 'Durgi Foods Pearl Millet (Sajjalu) is a hearty, nutrient-dense grain packed with iron, phosphorus, and zinc. Perfect for traditional Sajja Rotte (Bajra Roti) and cooling Sajja Java summer drink.',
    benefits: [
      'High iron content combats anemia and chronic fatigue',
      'Rich in complex carbohydrates that sustain physical labor and sports',
      'Contains phytic acid and tannins which act as potent antioxidants',
      'Ideal for making traditional Sajja Rotte and Sajja Vada'
    ],
    nutritionPer100g: {
      protein: '11.6g',
      fiber: '8.5g',
      carbs: '67.5g',
      iron: '8.0mg',
      phosphorus: '296mg'
    },
    glycemicIndex: 'Low',
    ingredients: ['100% Pure Unpolished Pearl Millet (Sajjalu)'],
    howToUse: 'Grind into flour for delicious Sajja Rotte, or coarse grind for wholesome morning porridge.',
    colorTheme: {
      bgLight: 'bg-lime-50',
      border: 'border-lime-300',
      accent: 'text-lime-900',
      grainColor: '#a1a1aa'
    },
    imageType: 'pouch_pearl'
  },
  {
    id: 'white-jowar-jonnalu',
    name: 'White Jowar (Jonnalu / Sorghum)',
    teluguName: 'తెల్ల జొన్నలు (White Jowar / Jonnalu)',
    englishAltName: 'Gluten-Free King Grain for Soft Rotis & Porridge',
    category: 'grains',
    price: 44,
    originalPrice: 60,
    weight: '500 grams',
    badge: 'Soft Rotis',
    rating: 4.8,
    reviewsCount: 220,
    inStock: true,
    shortDesc: 'Rich in Fiber & Protein, Gluten Free, Wholesome Nutrition. Makes soft, healthy Jowar rotis.',
    description: 'Durgi Foods White Jowar (Jonnalu) is harvested from fertile rain-fed soils. A staple grain in Telangana and Rayalaseema, Jonna Roti is deeply ingrained in culture for heart health and diabetes control.',
    benefits: [
      'Completely gluten-free alternative to wheat flour',
      'High in dietary fiber that promotes satiety and natural weight loss',
      'Rich in copper and magnesium to improve iron absorption',
      'Produces super soft, pliable Jonna Rotte with hot water kneading'
    ],
    nutritionPer100g: {
      protein: '10.4g',
      fiber: '6.7g',
      carbs: '72.6g',
      iron: '4.1mg',
      calcium: '25mg'
    },
    glycemicIndex: 'Medium-Low',
    ingredients: ['100% Pure Unpolished White Jowar (Jonnalu)'],
    howToUse: 'Grind to fine flour. Mix with warm water to hand-pat authentic Jonna Rotte or cook whole grain like rice.',
    colorTheme: {
      bgLight: 'bg-amber-50/50',
      border: 'border-zinc-300',
      accent: 'text-zinc-800',
      grainColor: '#f4f4f5'
    },
    imageType: 'pouch_jowar'
  },

  // Festive Gift Packs & Special Combo Boxes
  {
    id: 'bathukamma-festive-gift-box',
    name: 'Bathukamma Festival Special Millet Gift Pack',
    teluguName: 'బతుకమ్మ పండుగ స్పెషల్ మిల్లెట్ గిఫ్ట్ బాక్స్',
    englishAltName: 'Celebrating Our Culture, Honoring Our Women - 5 Millets + Nutri Bar',
    category: 'festive-gifts',
    price: 799,
    originalPrice: 999,
    weight: 'Luxury Box (2.5 KG Assorted)',
    badge: 'Festive Box',
    rating: 5.0,
    reviewsCount: 94,
    inStock: true,
    festivalCode: 'BATHUKAMMA15',
    discountNote: 'Use Code: BATHUKAMMA15 for 15% Instant Discount',
    shortDesc: 'Celebrating the festival of flowers & femininity. 5 Assorted unpolished millets (500g each) + Nutri Millet Bar + Gift Card.',
    description: 'Celebrate Bathukamma with the strength, grace, and goodness of traditional millets! This handcrafted luxury gift box contains 5 premium unpolished millet pouches (Barnyard, Browntop, Foxtail, Finger, Little/Pearl) and Durgi Nutri Millet Energy Bar, beautifully arranged with a traditional greeting message: "For Her. For Family. For Good Health. Always."',
    benefits: [
      'Premium festive presentation with auspicious floral design',
      'Includes 5 different 500g organic unpolished millet packs (2.5kg total)',
      'Includes 1 Durgi Nutri Millet Bar (25g) + Custom Greetings Card',
      '100% Natural, Traditional Goodness, Pure Gifting without empty sweets'
    ],
    nutritionPer100g: {
      protein: '11.0g Avg',
      fiber: '9.8g Avg',
      calcium: 'High',
      iron: 'High'
    },
    ingredients: [
      'Barnyard Millet (Udalu) 500g',
      'Browntop Millet (Andu Korralu) 500g',
      'Foxtail Millet (Korralu) 500g',
      'Finger Millet (Ragulu) 500g',
      'Nutri Millet Bar (25g)',
      'Festive Greeting Envelope & Recipe booklet'
    ],
    howToUse: 'Perfect for gifting to mothers, sisters, daughters, relatives, and corporate colleagues.',
    colorTheme: {
      bgLight: 'bg-rose-50',
      border: 'border-rose-300',
      accent: 'text-rose-900',
      grainColor: '#be123c'
    },
    imageType: 'gift_box'
  },
  {
    id: 'dussehra-victory-gift-box',
    name: 'Dussehra Victory & Health Special Gift Pack',
    teluguName: 'దసరా స్పెషల్ మిల్లెట్ గిఫ్ట్ బాక్స్',
    englishAltName: 'Celebrate Victory of Good Over Evil - Gift Good Health',
    category: 'festive-gifts',
    price: 799,
    originalPrice: 999,
    weight: 'Luxury Box (2.5 KG Assorted)',
    badge: 'Festive Box',
    rating: 5.0,
    reviewsCount: 78,
    inStock: true,
    festivalCode: 'VICTORY15',
    discountNote: 'Use Code: VICTORY15 for 15% Instant Discount',
    shortDesc: 'This Dussehra, gift good health & share happiness! 5 Unpolished millets + Nutri Millet Bar in golden celebratory box.',
    description: 'Wishing you & your family a Healthy Dussehra! May this festival bring you strength, health, happiness & prosperity. Packed with pure natural unpolished millets to victory over lifestyle diseases.',
    benefits: [
      'Auspicious golden festive hamper packaging',
      'Contains 5 assorted wholesome 500g millet grain packs',
      '1 Nutri Millet Bar + "A Healthy Bond is a Forever Bond" greeting card',
      'Ideal alternative to sugary Diwali/Dussehra gift hampers'
    ],
    nutritionPer100g: {
      protein: '11.2g Avg',
      fiber: '10.0g Avg',
      calcium: 'Rich',
      iron: 'Rich'
    },
    ingredients: [
      'Barnyard Millet (Udalu) 500g',
      'Browntop Millet (Andu Korralu) 500g',
      'Foxtail Millet (Korralu) 500g',
      'Finger Millet (Ragulu) 500g',
      'Nutri Millet Bar 25g',
      'Festive Greeting Envelope'
    ],
    colorTheme: {
      bgLight: 'bg-amber-50',
      border: 'border-amber-400',
      accent: 'text-amber-900',
      grainColor: '#b45309'
    },
    imageType: 'gift_box'
  },
  {
    id: 'ganesh-chaturthi-festive-pack',
    name: 'Ganesh Chaturthi Prosperity Gift Hamper',
    teluguName: 'వినాయక చవితి ప్రాస్పరిటీ గిఫ్ట్ హ్యాంపర్',
    englishAltName: 'Wishing You & Your Family a Happy & Prosperous Ganesh Chaturthi',
    category: 'festive-gifts',
    price: 899,
    originalPrice: 1099,
    weight: 'Grand Box (2.5 KG + Health Mix)',
    badge: 'Festive Box',
    rating: 4.9,
    reviewsCount: 65,
    inStock: true,
    festivalCode: 'GANESH100',
    discountNote: 'Use Code: GANESH100 for ₹100 OFF on orders > ₹999',
    shortDesc: 'May Lord Ganesha bless you with good health and success! Complete millet pack + Nutri bar + festive greetings.',
    description: 'Celebrate Vinayaka Chavithi with pure, prasadam-worthy unpolished millets. Crafted with love, zero preservatives, 100% natural and wholesome.',
    benefits: [
      'Full festive celebration collection for making healthy Modaks, Kudumulu & Prasadam',
      'Includes 5 assorted 500g grain packs + Nutri bar',
      '100% Sattvic & Pure quality certified'
    ],
    nutritionPer100g: {
      protein: '11.5g',
      fiber: '9.5g',
      calcium: 'High',
      iron: 'High'
    },
    ingredients: [
      'Foxtail (Korralu) 500g',
      'Finger Millet (Ragulu) 500g',
      'Barnyard (Udalu) 500g',
      'Browntop (Andu Korralu) 500g',
      'Nutri Millet Bar 25g'
    ],
    colorTheme: {
      bgLight: 'bg-orange-50',
      border: 'border-orange-400',
      accent: 'text-orange-800',
      grainColor: '#c2410c'
    },
    imageType: 'gift_box'
  },
  {
    id: 'raksha-bandhan-gift-box',
    name: 'Rakhi Gifts - Nutri Millet Bar & Health Hamper',
    teluguName: 'రాఖీ స్పెషల్ హెల్త్ గిఫ్ట్ బాక్స్',
    englishAltName: 'Gift Health. Share Love. Healthy Treats for Your Siblings',
    category: 'festive-gifts',
    price: 699,
    originalPrice: 850,
    weight: 'Sibling Care Pack (10 Bars + Millets)',
    badge: 'Festive Box',
    rating: 5.0,
    reviewsCount: 82,
    inStock: true,
    festivalCode: 'RAKHI10',
    discountNote: 'Use Code: RAKHI10 for 10% Instant Discount',
    shortDesc: 'Ready for delivery! Beautifully packed healthy treats for your siblings wrapped with love and nutrition.',
    description: 'Celebrate the bond of love with health & happiness! Premium Millet Gift Pack for a stronger bond and a healthier tomorrow. No maida, no preservatives, made with love.',
    benefits: [
      'Delivered in beautiful gift box with custom Rakhi ribbon & card',
      'Includes Nutri Millet Bars + assorted health millets',
      'Guaranteed timely delivery with personalized greeting note'
    ],
    nutritionPer100g: {
      protein: '12g',
      fiber: '8g'
    },
    ingredients: [
      'Nutri Millet Bar 10-pack Box',
      'Finger Millet (Ragulu) 500g',
      'Foxtail Millet (Korralu) 500g',
      'Festive Rakhi Card'
    ],
    colorTheme: {
      bgLight: 'bg-pink-50',
      border: 'border-pink-400',
      accent: 'text-pink-900',
      grainColor: '#db2777'
    },
    imageType: 'gift_box'
  },
  {
    id: 'ugadi-telugu-new-year-pack',
    name: 'Ugadi Telugu New Year Gift Pack',
    teluguName: 'ఉగాది తెలుగు నూతన సంవత్సర కానుక బాక్స్',
    englishAltName: 'New Beginnings. Healthy Choices. Stronger Bonds.',
    category: 'festive-gifts',
    price: 799,
    originalPrice: 999,
    weight: 'Celebration Hamper (2.5 KG)',
    badge: 'Festive Box',
    rating: 5.0,
    reviewsCount: 56,
    inStock: true,
    festivalCode: 'UGADI15',
    discountNote: 'Use Code: UGADI15 for 15% OFF',
    shortDesc: 'Wishing your family a Happy Ugadi! New year full of health, happiness & prosperity. 5 Millets + Nutri Bar.',
    description: 'Celebrating traditions, nourishing generations! Start the Telugu New Year with healthy, traditional dietary habits. Contains Barnyard, Browntop, Foxtail, Finger millets and Nutri Bar.',
    benefits: [
      'Fresh new crop grains specially packaged for Ugadi festival',
      'Traditional green festive eco-box packaging',
      'Nourishing bonds naturally across generations'
    ],
    nutritionPer100g: {
      protein: '11g',
      fiber: '10g'
    },
    ingredients: [
      'Barnyard Millet (Udalu) 500g',
      'Browntop Millet (Andu Korralu) 500g',
      'Foxtail Millet (Korralu) 500g',
      'Finger Millet (Ragulu) 500g',
      'Nutri Millet Bar 25g'
    ],
    colorTheme: {
      bgLight: 'bg-emerald-50',
      border: 'border-emerald-400',
      accent: 'text-emerald-900',
      grainColor: '#047857'
    },
    imageType: 'gift_box'
  }
];

export const RECIPES: Recipe[] = RECIPES_DATA;

