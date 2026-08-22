import { Recipe } from '../types';

export const RECIPES_DATA: Recipe[] = [
  // 1. Signature Drinks & Malts
  {
    id: 'multi-millet-crispy-dosa',
    title: 'Crispy Multi Millet Dosa',
    teluguTitle: 'మల్టీ మిల్లెట్ క్రిస్పీ గోల్డెన్ దోశ',
    category: 'Breakfast',
    badge: 'Popular Breakfast',
    prepTime: '15 mins (Fermentation: 6-8 hrs)',
    cookTime: '3 mins per dosa',
    servings: 4,
    milletType: 'Foxtail / Kodo / Little Millet or Durgi Health Mix',
    description: 'A crispy, golden brown, naturally gluten-free South Indian breakfast made from unpolished millets and whole urad dal.',
    imageUrl: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1000&q=80',
    ingredients: [
      '2 cups Durgi Unpolished Millets (Foxtail, Little or Kodo)',
      '1/2 cup Whole Urad Dal (Minappappu)',
      '1/4 cup Chana Dal for crispiness',
      '1 tsp Fenugreek seeds (Menthulu)',
      'Salt to taste and pure Desi Ghee / Cold-pressed Sesame oil',
      'Filtered water for smooth batter consistency'
    ],
    steps: [
      'Wash millets, urad dal, chana dal, and fenugreek seeds. Soak in water for 4 to 6 hours.',
      'Grind with chilled water until light, airy, and velvety smooth.',
      'Add rock salt, mix with hands to aerate, and ferment for 6-8 hours.',
      'Heat cast iron tawa, pour batter, spread outward spirals, drizzle ghee, and roast until golden crisp!'
    ],
    stepDetails: [
      { stepNum: 1, title: 'Soak Grains & Lentils', instruction: 'Combine unpolished millets with urad dal, chana dal, and fenugreek seeds. Soak for 4-6 hours to soften the bran.', tip: 'Chana dal adds rich golden color.' },
      { stepNum: 2, title: 'Grind into Fluffy Batter', instruction: 'Grind soaked grains with cold water until airy, smooth, and lump-free.', tip: 'Cold water prevents blender motor heat from souring batter.' },
      { stepNum: 3, title: 'Natural Fermentation', instruction: 'Add rock salt, stir with clean fingers, cover and let rest in a warm spot for 6-8 hours until doubled in volume.', tip: 'Fermentation produces natural B-complex vitamins.' },
      { stepNum: 4, title: 'Tawa Roasting to Golden Perfection', instruction: 'Pour a ladleful on a hot seasoned cast-iron pan, spread thin, drizzle desi ghee, and roast until super crispy!', tip: 'Cast iron gives 2x crispiness compared to nonstick pans.' }
    ],
    healthBenefit: 'Low glycemic index prevents post-meal blood sugar surges and keeps satiety high.',
    proTip: 'Instant Hack: Mix 1 cup Durgi Sprouted Health Mix with 1/2 cup rice flour, sour curd, and water for instant 5-minute dosa batter!'
  },
  {
    id: 'sprouted-millet-power-milkshake',
    title: 'Sprouted Multi Millet Power Milkshake',
    teluguTitle: 'స్ప్రౌటెడ్ మిల్లెట్ హై-ప్రొటీన్ మిల్క్‌షేక్ / స్మూతీ',
    category: 'Drink',
    badge: 'Kids & Fitness Favorite',
    prepTime: '3 mins',
    cookTime: '2 mins',
    servings: 2,
    milletType: 'Durgi Sprouted Multi Millet Health Mix',
    description: 'A creamy, high-protein energy shake made with sprouted millets, roasted almonds, ripe bananas or dates, and pure cardamom.',
    imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1000&q=80',
    ingredients: [
      '3 tbsp DurgiMillets Sprouted Multi Millet Health Mix (Malt)',
      '250 ml chilled whole milk, almond milk, or oat milk',
      '1 ripe banana or 3-4 soft Medjool dates',
      '1 tbsp organic honey or palm jaggery',
      '1/4 tsp green cardamom powder or 1 tsp raw cacao',
      'Crushed almonds & walnuts for garnish'
    ],
    steps: [
      'Mix 3 tbsp Durgi Health Mix with 1/4 cup water, simmer 2 mins, and let cool 5 mins.',
      'Add the cooked slurry, chilled milk, banana slices, and dates into blender.',
      'Blend on high speed for 60 seconds until thick, silky, and frothy.',
      'Pour into glasses, garnish with roasted dry fruits and serve chilled!'
    ],
    stepDetails: [
      { stepNum: 1, title: 'Malt Slurry Activation', instruction: 'Simmer 3 tbsp Health Mix in 50ml water for 2 mins to activate natural nutty aroma.', tip: 'Quick cooking gives restaurant-thick smoothie texture.' },
      { stepNum: 2, title: 'Add Natural Sweetness', instruction: 'Add ripe bananas or soaked dates for natural iron and potassium without refined sugar.', tip: 'Dates enhance bioavailability of millet minerals.' },
      { stepNum: 3, title: 'High-Speed Frothing', instruction: 'Blend with cold milk for 60 seconds until smooth, rich, and frothy.', tip: 'Drop an ice cube for an extra frosty head.' },
      { stepNum: 4, title: 'Nutty Garnish & Serve', instruction: 'Top with crushed roasted almonds, walnuts, or chia seeds and enjoy post-workout.', tip: 'Provides 12g+ bioavailable plant protein.' }
    ],
    healthBenefit: 'Packed with bioavailable iron, dietary fiber, and plant proteins to build endurance.',
    proTip: 'Add 1 tsp unsweetened raw cocoa powder for a guilt-free chocolate malt kids adore.'
  },
  {
    id: 'traditional-ragi-malt-java',
    title: 'Traditional Ragi Malt & Fermented Ragi Java',
    teluguTitle: 'సంప్రదాయ రాగి మాల్ట్ & చలువ చేసే రాగి అంబలి / జావా',
    category: 'Drink',
    badge: 'Deccan Classic',
    prepTime: '5 mins',
    cookTime: '6-8 mins',
    servings: 3,
    milletType: 'Durgi Finger Millet (Ragulu / Ragi)',
    description: 'The legendary Deccan calcium drink. Enjoy it sweet (warm with milk & organic jaggery) or savory (cooling with fresh churned buttermilk and onions).',
    imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=80',
    ingredients: [
      '3 tbsp Durgi Finger Millet (Ragi) Flour / Sprouted Ragi Powder',
      '2.5 cups clean water',
      'Sweet Style: 1 cup boiled milk + 2 tbsp grated jaggery + pinch elaichi',
      'Savory Style: 1 cup fresh sour buttermilk + chopped onions + salt + cumin'
    ],
    steps: [
      'Dissolve 3 tbsp Ragi flour in 1/2 cup cold water to make a smooth lump-free slurry.',
      'Bring 2 cups water to a boil in a pot.',
      'Pour slurry into boiling water while whisking continuously.',
      'Simmer on low flame for 6-8 minutes until glossy and thick.',
      'Sweeten with milk and jaggery OR cool and whisk with buttermilk and onions.'
    ],
    stepDetails: [
      { stepNum: 1, title: 'Make Cold Slurry', instruction: 'Whisk 3 tbsp Ragi flour with cold water until completely dissolved.', tip: 'Never add dry ragi powder directly into hot water to avoid lumps.' },
      { stepNum: 2, title: 'Whisk into Boiling Water', instruction: 'Pour into boiling water while continuously stirring. Simmer for 6-8 minutes.', tip: 'Look for a shiny, glossy sheen indicating full starch gelatinization.' },
      { stepNum: 3, title: 'Flavor Profile Selection', instruction: 'For sweet: stir in warm milk and jaggery. For savory: let cool and stir with churned buttermilk.', tip: 'Add jaggery only after switching off flame.' },
      { stepNum: 4, title: 'Sip for Vitality', instruction: 'Serve warm in winter or chilled with chopped onions in summer.', tip: 'Provides 344mg of natural calcium per 100g.' }
    ],
    healthBenefit: 'Highest plant calcium of any grain on earth (344mg/100g) for bone density and joint lubrication.',
    proTip: 'Traditional Clay Pot Ambali: Leave cooked ragi covered overnight in a clay pot, then mix with buttermilk next morning for natural gut probiotics.'
  },
  {
    id: 'durgi-sprouted-multi-millet-malt',
    title: 'Durgi Sprouted Multi Millet Health Drink (Malt)',
    teluguTitle: 'దుర్గి స్ప్రౌటెడ్ మల్టీ మిల్లెట్ మాల్ట్ హెల్త్ డ్రింక్',
    category: 'Drink',
    badge: 'Signature Daily Health',
    prepTime: '2 mins',
    cookTime: '4 mins',
    servings: 2,
    milletType: 'Durgi Sprouted Multi Millet Health Mix',
    description: 'The complete morning wellness drink made from sprouted Foxtail, Finger, Pearl, Little, Browntop & Barnyard millets infused with Moringa and Ashwagandha.',
    imageUrl: 'https://images.unsplash.com/photo-1514733670139-4d87a1941d55?auto=format&fit=crop&w=1000&q=80',
    ingredients: [
      '2-3 tbsp DurgiMillets Sprouted Multi Millet Health Mix',
      '50 ml room temperature water',
      '200 ml boiled milk or water',
      '1 tbsp organic grated jaggery or palm sugar',
      'Roasted chopped almonds and cardamom powder'
    ],
    steps: [
      'Dissolve 2-3 tbsp Health Mix in 50ml water without lumps.',
      'Bring 200ml milk or water to a boil in a saucepan.',
      'Pour slurry into boiling liquid while stirring continuously.',
      'Simmer on medium-low for 3 to 4 minutes until rich and fragrant.',
      'Turn off flame, stir in jaggery, garnish with roasted dry fruits and enjoy!'
    ],
    stepDetails: [
      { stepNum: 1, title: 'Dissolve Sprouted Mix', instruction: 'Mix 2-3 tbsp Durgi Health Mix in 50ml normal water into smooth paste.', tip: 'Sprouted grains cook quickly with no raw aftertaste.' },
      { stepNum: 2, title: 'Boil & Whisk', instruction: 'Bring milk to a boil and slowly pour slurry while stirring.', tip: 'Continuous stirring ensures silky smooth malt.' },
      { stepNum: 3, title: 'Simmer 3-4 Minutes', instruction: 'Let malt bubble gently until the roasted aroma fills the kitchen.', tip: '3-4 mins preserves heat-sensitive antioxidants.' },
      { stepNum: 4, title: 'Sweeten & Garnish', instruction: 'Turn off flame, stir in natural jaggery and top with roasted nuts.', tip: 'Provides all 9 essential amino acids for all-day energy.' }
    ],
    healthBenefit: 'Sprouted formulation unlocks 3x higher micronutrient bioavailability, strengthens immunity, and lowers glycemic load.',
    proTip: 'Perfect replacement for commercial sugary malt drinks like Horlicks/Bournvita for kids and elders alike.'
  },
  {
    id: 'foxtail-korralu-upma',
    title: 'Vegetable Foxtail Millet (Korralu) Upma',
    teluguTitle: 'కొర్రల వెజిటబుల్ ఉప్మా',
    category: 'Breakfast',
    badge: 'Diabetic Friendly',
    prepTime: '10 mins (soaking: 1 hr)',
    cookTime: '15 mins',
    servings: 3,
    milletType: 'Foxtail Millet (Korralu)',
    description: 'A colorful, diabetic-friendly breakfast packed with carrots, beans, green peas, ginger, and aromatic curry leaves.',
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=80',
    ingredients: [
      '1 cup Durgi Foxtail Millet (Korralu), soaked 1 hr',
      '2.5 cups water',
      '1 onion chopped, 2 green chillies, 1 inch ginger grated',
      '1/2 cup mixed veggies (carrots, green peas, beans)',
      '1 tsp mustard seeds, 1 tsp chana dal, curry leaves, 1 tbsp cold-pressed groundnut oil'
    ],
    steps: [
      'Rinse soaked Korralu and drain well.',
      'Heat oil in a pan; add mustard seeds, chana dal, chillies, ginger, and curry leaves.',
      'Add chopped onions and vegetables; sauté for 3 minutes.',
      'Pour 2.5 cups water and salt; bring to a boil.',
      'Add Foxtail Millet; simmer covered on low heat for 12-14 minutes.',
      'Garnish with fresh coriander and squeeze fresh lemon juice!'
    ],
    stepDetails: [
      { stepNum: 1, title: 'Temper Spices', instruction: 'Splutter mustard seeds, chana dal, ginger, and curry leaves in hot oil.', tip: 'Mustard seeds release essential aromatic oils.' },
      { stepNum: 2, title: 'Sauté Crunchy Veggies', instruction: 'Add diced carrots, beans, peas, and onions; cook for 3 mins.', tip: 'Keep veggies slightly crunchy for bite.' },
      { stepNum: 3, title: 'Simmer with Grains', instruction: 'Pour water, add salt, bring to rolling boil, then stir in drained foxtail millets.', tip: '1:2.5 water ratio gives fluffy, non-sticky grains.' },
      { stepNum: 4, title: 'Rest & Fluff', instruction: 'Cover with tight lid on low flame for 12 mins. Rest 5 mins before opening.', tip: 'Resting allows grains to separate gracefully.' }
    ],
    healthBenefit: 'High dietary fiber keeps you full until lunchtime without insulin crashes.',
    proTip: 'Let the upma rest covered for 5 minutes after turning off flame so grains fluff up perfectly.'
  },
  {
    id: 'barnyard-udalu-khichdi',
    title: 'Nutritious Barnyard (Udalu) Moong Dal Khichdi',
    teluguTitle: 'ఊదల పెసరపప్పు కిచిడీ',
    category: 'Lunch',
    badge: 'Light & Comforting',
    prepTime: '15 mins (soaking: 2 hrs)',
    cookTime: '15 mins',
    servings: 3,
    milletType: 'Barnyard Millet (Udalu)',
    description: 'A comforting, one-pot wholesome meal that is light on the stomach and deeply nourishing for digestion.',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80',
    ingredients: [
      '1 cup Durgi Barnyard Millet (Udalu)',
      '1/2 cup Yellow Moong Dal',
      '4 cups water',
      '1 tsp cumin seeds, 1 tsp black peppercorns, 1 inch ginger',
      '2 tbsp pure A2 desi cow ghee, hing, curry leaves'
    ],
    steps: [
      'Wash and soak Barnyard Millet and Moong Dal together for 2 hours.',
      'In a cooker, heat 2 tbsp desi ghee; temper cumin seeds, crushed black pepper, ginger, hing, and curry leaves.',
      'Add drained millet and dal, roast gently for 1 minute.',
      'Pour 4 cups water and salt. Pressure cook for 3 whistles on medium flame.',
      'Let steam release naturally. Drizzle extra ghee and serve with curd or pickle!'
    ],
    stepDetails: [
      { stepNum: 1, title: 'Soak Millet & Moong Dal', instruction: 'Soak 1 cup Udalu and 1/2 cup Moong Dal for 2 hours.', tip: 'Moong dal pairs with Barnyard millet for complete amino acid profile.' },
      { stepNum: 2, title: 'Desi Ghee Tadka', instruction: 'Temper cumin, whole black peppercorns, ginger, and asafoetida in desi ghee.', tip: 'Black pepper activates turmeric and aids digestive enzyme secretion.' },
      { stepNum: 3, title: 'Pressure Cook', instruction: 'Add water (4 cups) and salt. Cook for 3-4 whistles on medium flame.', tip: 'Barnyard millet absorbs 4x water for a melt-in-mouth texture.' },
      { stepNum: 4, title: 'Serve Warm', instruction: 'Whisk gently, top with a spoonful of hot ghee, and serve with cucumber raita.', tip: 'Super light on stomach during fasting or detox days.' }
    ],
    healthBenefit: 'Super easy to digest, rich in bioavailable iron (18.6mg) and high protein.',
    proTip: 'Serve with roasted papad and fresh homemade ginger pickle for an authentic comfort meal.'
  },
  {
    id: 'kodo-millet-biryani',
    title: 'Hyderabadi Spiced Kodo Millet (Arikelu) Biryani',
    teluguTitle: 'హైదరాబాదీ సుగంధభరిత అరికెలు బిర్యానీ',
    category: 'Lunch',
    badge: 'Royal Healthy Feast',
    prepTime: '20 mins (soaking: 2 hrs)',
    cookTime: '20 mins',
    servings: 4,
    milletType: 'Kodo Millet (Arikelu)',
    description: 'A fragrant, royal dum-style vegetable biryani made with long-grain unpolished Kodo millet, saffron milk, fresh mint, and whole spices.',
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
    ingredients: [
      '2 cups Durgi Kodo Millet (Arikelu)',
      '1.5 cups mixed vegetables (cauliflower, carrots, green beans, potato, paneer)',
      '1/2 cup fresh curd / yogurt',
      'Whole Biryani Spices: 2 bay leaves, 4 cloves, 2 green cardamoms, 1 star anise, 1 inch cinnamon',
      '1 cup fried sliced brown onions (Birista)',
      '1/2 cup fresh mint leaves & coriander, 2 tbsp desi ghee, saffron milk'
    ],
    steps: [
      'Wash and soak Kodo Millet for 2 hours.',
      'Marinate vegetables in yogurt, biryani masala, turmeric, red chilli, ginger-garlic paste, and mint for 20 mins.',
      'In a heavy-bottomed handi, heat ghee and whole spices; layer marinated vegetables and soaked drained Kodo millet.',
      'Add 4 cups warm water, salt, saffron milk, mint, and fried onions.',
      'Cover with tight lid and seal with dough; cook on low flame dum for 18-20 minutes. Rest 10 mins and gently fluff!'
    ],
    stepDetails: [
      { stepNum: 1, title: 'Veggie Marinade', instruction: 'Coat veggies and paneer in seasoned spiced curd with mint and coriander.', tip: 'Marination tenderizes vegetables and locks in aroma.' },
      { stepNum: 2, title: 'Layering in Handi', instruction: 'Layer spices, marinated vegetables, and soaked Kodo millet evenly.', tip: 'Kodo grains absorb masala without turning mushy.' },
      { stepNum: 3, title: 'Dum Cooking', instruction: 'Pour warm saffron water, seal lid tightly, and cook on low dum for 20 mins.', tip: 'Use a tawa underneath the handi to prevent bottom scorching.' },
      { stepNum: 4, title: 'Royal Plating', instruction: 'Fluff with a flat wooden spatula and serve with chilled onion pomegranate raita.', tip: 'Delivers 0g refined carbs and rich blood-purifying antioxidants.' }
    ],
    healthBenefit: 'Rich in polyphenols, anthocyanins, and low glycemic carbohydrates to support heart and vascular health.',
    proTip: 'Never stir vigorously when hot; allow the steam to subside for 10 minutes to maintain intact individual grains.'
  },
  {
    id: 'pearl-millet-sajja-rotte',
    title: 'Authentic Pearl Millet (Sajja Rotte / Bajra Roti)',
    teluguTitle: 'సంప్రదాయ సజ్జ రొట్టెలు (బజ్రా రోటీ)',
    category: 'Breakfast',
    badge: 'Traditional Power Roti',
    prepTime: '10 mins',
    cookTime: '3 mins per roti',
    servings: 4,
    milletType: 'Pearl Millet (Sajjalu / Bajra)',
    description: 'Rustic, gluten-free flatbread hand-patted the traditional village way. Packed with natural iron and earthy flavor.',
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=80',
    ingredients: [
      '2 cups Durgi Pearl Millet (Sajja) Flour',
      '1 cup hot boiling water',
      '1/2 tsp rock salt',
      '1 tbsp white sesame seeds (Nuvvulu)',
      'Fresh homemade butter (Venna) or Desi Ghee for serving'
    ],
    steps: [
      'Add salt to boiling water; slowly pour into Sajja flour and mix with a wooden spoon.',
      'When warm, knead vigorously with palms for 5 minutes until soft and pliable.',
      'Dust board with flour, sprinkle sesame seeds, place a dough ball and gently hand-pat in circular motions into a thin round roti.',
      'Transfer carefully onto hot cast iron tawa. Dab top surface with wet cloth or water.',
      'Flip once bubbles appear, roast both sides until puffed and dotted with golden spots. Serve hot with dollop of fresh butter!'
    ],
    stepDetails: [
      { stepNum: 1, title: 'Hot Water Kneading', instruction: 'Pour boiling water into flour and knead vigorously for 5 minutes.', tip: 'Hot water gelatinizes millet starches, making dough pliable without gluten.' },
      { stepNum: 2, title: 'Hand Patting & Sesame', instruction: 'Pat dough ball gently with flat palm into a round circle with sesame seeds.', tip: 'Sesame adds crunch and extra dietary calcium.' },
      { stepNum: 3, title: 'Tawa Water Glaze', instruction: 'Place on hot tawa and apply wet palm or cloth over top surface.', tip: 'Water prevents dry cracks and gives glossy traditional crust.' },
      { stepNum: 4, title: 'Puffing & Buttering', instruction: 'Flip and press gently with cloth until roti puffs like a balloon. Top with fresh desi butter.', tip: 'Serve with spicy brinjal curry (Gutti Vankaya) or garlic chutney.' }
    ],
    healthBenefit: 'Contains 8mg iron per 100g to eliminate chronic fatigue and rebuild hemoglobin levels.',
    proTip: 'Kneading in small single-roti portions with warm water prevents the dough from drying out.'
  },
  {
    id: 'little-millet-lemon-rice',
    title: 'Tangy Little Millet (Samulu) Chitrannam',
    teluguTitle: 'సామల లెమన్ రైస్ (చిత్రాన్నం)',
    category: 'Lunch',
    badge: 'Quick 15-Min Meal',
    prepTime: '5 mins (soaking: 30 mins)',
    cookTime: '10 mins',
    servings: 3,
    milletType: 'Little Millet (Samulu)',
    description: 'A vibrant South Indian temple-style lemon rice made with fluffy unpolished Little Millet, roasted crunchy peanuts, curry leaves, and green chillies.',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80',
    ingredients: [
      '1.5 cups Durgi Little Millet (Samulu), cooked and cooled',
      '3 tbsp fresh lemon juice',
      '1/4 cup roasted peanuts & cashew nuts',
      '1 tsp mustard seeds, 1 tsp urad dal, 1 tsp chana dal',
      '2 slit green chillies, 1 inch ginger finely chopped, 1/2 tsp turmeric powder, curry leaves',
      '2 tbsp cold-pressed sesame / groundnut oil, salt to taste'
    ],
    steps: [
      'Cook Little Millet in 1:2 water ratio for 10 mins; spread on wide plate to cool completely.',
      'Heat oil in a kadai; add mustard seeds, urad dal, chana dal, peanuts, and cashews; fry till golden.',
      'Add ginger, green chillies, curry leaves, hing, and turmeric; sauté for 30 seconds.',
      'Turn off flame, mix in salt and fresh lemon juice.',
      'Pour hot seasoning over cooled millet grains; toss gently with a fork until yellow and fragrant!'
    ],
    stepDetails: [
      { stepNum: 1, title: 'Cook & Cool Grains', instruction: 'Cook Little Millet in 1:2 water and spread on wide plate to cool.', tip: 'Cooling prevents grains from mashing during mixing.' },
      { stepNum: 2, title: 'Crunchy Nut Tadka', instruction: 'Roast peanuts, cashews, mustard seeds, and lentils in sesame oil until crunchy.', tip: 'Sesame oil gives traditional temple prasadam aroma.' },
      { stepNum: 3, title: 'Citrus Emulsion', instruction: 'Add turmeric, chillies, curry leaves, remove from flame, and stir in fresh lemon juice.', tip: 'Never boil lemon juice to prevent bitterness.' },
      { stepNum: 4, title: 'Gentle Toss', instruction: 'Toss seasoning into grains with a light fork.', tip: 'Tastes even better after resting for 30 minutes!' }
    ],
    healthBenefit: 'Little millet supports endocrine and hormonal balance while providing sustained vitamin C and B-complex energy.',
    proTip: 'Add 1 tbsp grated raw mango when in season for authentic Andhra Mamidikaya Chitrannam flavor.'
  },
  {
    id: 'browntop-millet-pulao',
    title: 'Royal Garden Browntop (Andu Korralu) Veg Pulao',
    teluguTitle: 'అండు కొర్రల రాయల్ వెజిటబుల్ పులావ్',
    category: 'Lunch',
    badge: 'Gut Detoxifying Special',
    prepTime: '15 mins (soaking: 3 hrs)',
    cookTime: '18 mins',
    servings: 4,
    milletType: 'Browntop Millet (Andu Korralu)',
    description: 'A wholesome, detoxifying vegetable pulao made with rare unpolished Browntop millet, fragrant cardamom, cloves, cinnamon, and fresh garden vegetables.',
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
    ingredients: [
      '1.5 cups Durgi Browntop Millet (Andu Korralu)',
      '1 cup diced carrots, green beans, sweet corn, green peas',
      '1 large onion thinly sliced, 2 green chillies slit',
      'Whole spices: 1 bay leaf, 3 cloves, 2 cardamoms, 1 cinnamon stick',
      '1 tbsp ginger-garlic paste, 2 tbsp desi ghee or cold-pressed oil, salt to taste'
    ],
    steps: [
      'Soak Browntop Millet for 3 hours and drain well.',
      'In a pot, heat ghee and sauté whole spices until fragrant.',
      'Add sliced onions and sauté until translucent; add ginger-garlic paste and diced veggies.',
      'Add drained Browntop Millet, 4 cups boiling water, and rock salt.',
      'Cover with lid and simmer on low flame for 16-18 minutes until water is absorbed. Rest 5 mins and serve hot!'
    ],
    stepDetails: [
      { stepNum: 1, title: 'Soaking for Gut Cleanse', instruction: 'Soak Browntop grains for 3 hours to soften the 12.5% natural crude fiber.', tip: 'Browntop is the highest fiber positive millet.' },
      { stepNum: 2, title: 'Aromatic Base', instruction: 'Sauté bay leaf, cinnamon, cardamom, and onions in ghee.', tip: 'Ghee enhances nutrient absorption from whole spices.' },
      { stepNum: 3, title: 'Slow Steam Cooking', instruction: 'Add boiling water (1:2.7 ratio) and simmer covered on low heat.', tip: 'Browntop requires steady low heat to cook fluffy.' },
      { stepNum: 4, title: 'Rest & Serve', instruction: 'Rest 5 minutes, fluff with fork, and serve with cucumber mint raita.', tip: 'Supports natural digestive cleansing.' }
    ],
    healthBenefit: 'Highest crude fiber (12.5g/100g) of all millets; thoroughly cleanses intestines and balances metabolic disorders.',
    proTip: 'Cooking in an open heavy pot produces distinctly fluffier grains than pressure cooking.'
  },
  {
    id: 'foxtail-millet-payasam-kheer',
    title: 'Festive Foxtail Millet (Korralu) Payasam / Kheer',
    teluguTitle: 'కొర్రల బెల్లం పాయసం / పరమాన్నం',
    category: 'Dessert',
    badge: 'Festive Sweet',
    prepTime: '10 mins (soaking: 1 hr)',
    cookTime: '20 mins',
    servings: 4,
    milletType: 'Foxtail Millet (Korralu)',
    description: 'A decadent, traditional South Indian dessert cooked in creamy cow milk, sweetened with golden organic jaggery, and garnished with ghee-roasted cashews and raisins.',
    imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=80',
    ingredients: [
      '1/2 cup Durgi Foxtail Millet (Korralu), soaked 1 hr',
      '3 cups full-cream milk (or coconut milk for vegan)',
      '1 cup grated organic jaggery (Bella)',
      '1/2 tsp fresh green cardamom powder, pinch of edible camphor (Pacha Karpooram)',
      '2 tbsp pure A2 Desi Ghee, 12 cashew nuts, 1 tbsp golden raisins'
    ],
    steps: [
      'Cook soaked Foxtail Millet in 1.5 cups water until soft and mashable.',
      'Pour in 3 cups boiled full-cream milk; simmer on low heat for 10 minutes until thick and creamy.',
      'In a separate pan, melt jaggery with 3 tbsp water to make a syrup; strain to remove impurities.',
      'Roast cashews and raisins in desi ghee until golden brown.',
      'Turn off heat under milk-millet mixture, let cool 2 mins, then stir in warm jaggery syrup, cardamom, and roasted nuts!'
    ],
    stepDetails: [
      { stepNum: 1, title: 'Soft Grain Boil', instruction: 'Cook soaked Foxtail millets until tender and easily mashable with fingers.', tip: 'Soft cooking ensures grains blend seamlessly into milk.' },
      { stepNum: 2, title: 'Creamy Milk Simmer', instruction: 'Simmer with full-cream milk for 10 minutes until pudding-thick.', tip: 'Stir regularly to prevent bottom sticking.' },
      { stepNum: 3, title: 'Desi Ghee Nut Roast', instruction: 'Fry cashews and raisins in ghee until plump and golden.', tip: 'Adds heavenly festive aroma.' },
      { stepNum: 4, title: 'Jaggery Blend & Serve', instruction: 'Cool milk mixture slightly, stir in strained jaggery syrup, elaichi, and nuts.', tip: 'Adding jaggery off-heat guarantees zero milk curdling!' }
    ],
    healthBenefit: '100% refined sugar-free; rich in iron, zinc, and magnesium from unpolished grains and mineral jaggery.',
    proTip: 'Never boil jaggery directly in hot boiling milk; always turn off flame and let cool 2 minutes before blending.'
  },
  {
    id: 'ragi-masala-idli',
    title: 'Soft Spongy Ragi (Finger Millet) Idlis',
    teluguTitle: 'మెత్తని రాగి ఇడ్లీలు (Finger Millet Idli)',
    category: 'Breakfast',
    badge: 'Bone Strength Breakfast',
    prepTime: '15 mins (fermentation: 8 hrs)',
    cookTime: '12 mins',
    servings: 4,
    milletType: 'Finger Millet (Ragulu / Ragi)',
    description: 'Fluffy, steamed calcium-rich purple idlis made with fermented Ragi flour, whole urad dal, and fenugreek seeds.',
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
    ingredients: [
      '2 cups Durgi Finger Millet (Ragi) Flour',
      '1 cup whole white Urad Dal (Minappappu)',
      '1 tsp fenugreek seeds, salt to taste',
      'Ghee / sesame oil for greasing idli plates'
    ],
    steps: [
      'Soak urad dal and fenugreek seeds for 5 hours; grind into an airy, fluffy batter.',
      'Whisk Ragi flour with warm water into a smooth paste; fold gently into urad dal batter.',
      'Add rock salt and let ferment for 8 hours until doubled and bubbly.',
      'Grease idli plates with ghee, pour batter, and steam for 10-12 minutes on medium flame. Serve hot with coconut chutney!'
    ],
    stepDetails: [
      { stepNum: 1, title: 'Grind Urad Dal Fluffy', instruction: 'Grind soaked urad dal with ice water until cloud-like and airy.', tip: 'Aeration creates ultra-soft idlis.' },
      { stepNum: 2, title: 'Fold Ragi Paste', instruction: 'Whisk Ragi flour with warm water and fold into dal batter.', tip: 'Gentle folding traps fermentation bubbles.' },
      { stepNum: 3, title: 'Warm Fermentation', instruction: 'Let batter rise for 8 hours in a cozy spot until doubled in volume.', tip: 'Natural fermentation boosts bioavailable B12.' },
      { stepNum: 4, title: 'Steam & Unmold', instruction: 'Pour in greased idli molds, steam 12 mins, rest 2 mins, and scoop with wet spoon.', tip: 'Serve with spicy allam pachadi (ginger chutney).' }
    ],
    healthBenefit: 'Naturally high in calcium and amino acids, completely oil-free steamed breakfast.',
    proTip: 'Dip your spoon in water before scooping idlis out of plates for silky-smooth edges.'
  },
  {
    id: 'kodo-millet-pongal',
    title: 'Temple-Style Ghee Kodo (Arikelu) Pongal',
    teluguTitle: 'గుడి స్టైల్ అరిసెల నెయ్యి పొంగల్ (Katte Pongali)',
    category: 'Breakfast',
    badge: 'Temple Style Comfort',
    prepTime: '10 mins (soaking: 1 hr)',
    cookTime: '15 mins',
    servings: 3,
    milletType: 'Kodo Millet (Arikelu)',
    description: 'Melt-in-mouth traditional Ven Pongal cooked with yellow moong dal, crushed black pepper, fresh ginger, and generous desi cow ghee.',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80',
    ingredients: [
      '1 cup Durgi Kodo Millet (Arikelu)',
      '1/2 cup Yellow Moong Dal (lightly dry roasted)',
      '4.5 cups water + 1/2 cup milk',
      '3 tbsp pure A2 Desi Cow Ghee',
      '1 tsp whole black peppercorns, 1 tsp cumin seeds, 1.5 inch ginger grated, 10 cashew nuts, curry leaves, hing'
    ],
    steps: [
      'Dry roast moong dal until nutty aroma rises; wash and soak with Kodo millet for 1 hour.',
      'Pressure cook millet and dal with 4.5 cups water, milk, and salt for 4 whistles until soft and creamy.',
      'In a pan, heat 3 tbsp ghee; fry cashews, cumin seeds, crushed black pepper, ginger, hing, and curry leaves.',
      'Pour sizzing ghee tadka over the cooked pongal; mix thoroughly and serve steaming hot with coconut chutney and sambar!'
    ],
    stepDetails: [
      { stepNum: 1, title: 'Roast Moong Dal', instruction: 'Dry roast moong dal on low flame until aromatic and golden.', tip: 'Roasting prevents slime and adds nutty depth.' },
      { stepNum: 2, title: 'Creamy Pressure Cook', instruction: 'Cook with 4.5 cups water and milk for 4 whistles until porridge-soft.', tip: 'Adding milk creates authentic temple texture.' },
      { stepNum: 3, title: 'Ghee & Pepper Tadka', instruction: 'Fry cashews, crushed pepper, cumin, ginger, and curry leaves in 3 tbsp ghee.', tip: 'Crush pepper coarsely rather than using fine powder.' },
      { stepNum: 4, title: 'Combine & Savor', instruction: 'Pour aromatic ghee tadka, stir gently, and serve steaming hot.', tip: 'Ultimate grounding comfort for mind and body.' }
    ],
    healthBenefit: 'Rich in easily digestible plant proteins and gut-friendly spices that boost metabolism.',
    proTip: 'Adding half a cup of warm milk while cooking produces that signature Tirupati temple creamy texture.'
  },
  {
    id: 'sprouted-millet-energy-laddu',
    title: 'Sprouted Multi Millet & Dry Fruit Laddu',
    teluguTitle: 'స్ప్రౌటెడ్ మల్టీ మిల్లెట్ డ్రై ఫ్రూట్ లడ్డు',
    category: 'Dessert',
    badge: 'Zero Sugar Energy Bite',
    prepTime: '15 mins',
    cookTime: '10 mins',
    servings: 12,
    milletType: 'Durgi Sprouted Multi Millet Health Mix',
    description: 'Wholesome, protein-packed laddus made from roasted sprouted multi-millet flour, pure dates/palm jaggery, almonds, and desi cow ghee.',
    imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=80',
    ingredients: [
      '2 cups Durgi Sprouted Multi Millet Health Mix',
      '1 cup soft Medjool dates paste or grated palm jaggery',
      '1/2 cup roasted chopped almonds, cashews, pistachios',
      '1/3 cup warm A2 Desi Cow Ghee',
      '1/2 tsp cardamom powder, 1 tbsp toasted sesame seeds'
    ],
    steps: [
      'In a heavy pan, dry roast Durgi Health Mix on low flame for 6-8 minutes until rich aroma releases.',
      'Add roasted nuts, cardamom powder, and sesame seeds into the flour.',
      'Blend dates into smooth sticky paste; add into warm flour mixture.',
      'Pour warm desi ghee gradually and mix with hands while warm.',
      'Shape into round compact laddus. Store in an airtight glass container for up to 30 days!'
    ],
    stepDetails: [
      { stepNum: 1, title: 'Slow Roast Sprouted Mix', instruction: 'Roast sprouted health mix in dry pan on low heat until fragrant.', tip: 'Low heat preserves active vitamins while bringing out nutty flavor.' },
      { stepNum: 2, title: 'Blend Dates Paste', instruction: 'Blend pitted soft dates with a spoon of warm water into a rich puree.', tip: 'Dates provide natural binding without sugar syrup.' },
      { stepNum: 3, title: 'Add Ghee & Nuts', instruction: 'Pour warm desi ghee over flour, nuts, and date paste; mix evenly.', tip: 'Ghee acts as a natural preservative and carrier for nutrients.' },
      { stepNum: 4, title: 'Roll into Laddus', instruction: 'Press firmly between palms to shape round laddus. Let cool 15 mins to set.', tip: 'Perfect 4 PM snack for school kids and working professionals.' }
    ],
    healthBenefit: 'No refined sugar, rich in natural iron, calcium, and good fats for sustained physical endurance.',
    proTip: 'Shape laddus while the mixture is pleasantly warm for tight, shiny, smooth balls.'
  },
  {
    id: 'little-millet-curd-rice',
    title: 'Temple Style Cooling Little Millet (Samulu) Curd Rice',
    teluguTitle: 'సామల దద్దోజనం / పెరుగన్నం (Daddojanam)',
    category: 'Lunch',
    badge: 'Cooling Summer Superfood',
    prepTime: '5 mins (soaking: 30 mins)',
    cookTime: '10 mins',
    servings: 3,
    milletType: 'Little Millet (Samulu)',
    description: 'Refreshing, gut-healing South Indian curd rice made with soft Little Millet, fresh churned yogurt, pomegranate pearls, and mustard-ginger tadka.',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80',
    ingredients: [
      '1.5 cups Durgi Little Millet (Samulu), cooked soft',
      '1.5 cups fresh thick curd / yogurt + 1/2 cup cold milk',
      '1/4 cup fresh pomegranate seeds, 1 tbsp grated raw cucumber',
      '1 tsp mustard seeds, 1 tsp urad dal, 1 inch ginger finely minced',
      '2 green chillies chopped, curry leaves, 1 tbsp cold-pressed oil, salt to taste'
    ],
    steps: [
      'Mash freshly cooked warm Little Millet with a ladle until soft and smooth.',
      'Allow to cool slightly; mix in milk, fresh thick curd, and salt.',
      'Heat oil in small pan; splutter mustard seeds, urad dal, ginger, green chillies, and curry leaves.',
      'Pour tadka into the curd rice, fold in pomegranate pearls and grated cucumber. Chill for 15 minutes before serving!'
    ],
    stepDetails: [
      { stepNum: 1, title: 'Warm Mash', instruction: 'Mash cooked Little Millet while warm for creamy consistency.', tip: 'Soft texture mimics traditional rice curd bowl.' },
      { stepNum: 2, title: 'Fold Curd & Milk', instruction: 'Stir in fresh curd and a splash of milk.', tip: 'Adding milk prevents curd rice from turning sour over hours.' },
      { stepNum: 3, title: 'Ginger Mustard Tadka', instruction: 'Splutter mustard, urad dal, ginger, and curry leaves in hot oil.', tip: 'Ginger neutralizes cold qualities of curd for balanced digestion.' },
      { stepNum: 4, title: 'Pomegranate Jewels', instruction: 'Top with juicy pomegranate seeds and chill.', tip: 'Ultimate soothing food for acidity and hot weather.' }
    ],
    healthBenefit: 'Packed with live probiotics, natural electrolytes, and cooling minerals to soothe acidity and gut inflammation.',
    proTip: 'Mixing half a cup of milk with the curd keeps the dish fresh and creamy for hours without souring in lunchboxes.'
  },
  // 16 to 50: Adding 35+ more authentic regional millet recipes
  {
    id: 'white-jowar-bhakri',
    title: 'Traditional White Jowar (Jonnalu) Bhakri / Rotte',
    teluguTitle: 'తెల్ల జొన్న రొట్టెలు (Jowar Bhakri)',
    category: 'Breakfast',
    badge: 'Deccan Staple',
    prepTime: '10 mins',
    cookTime: '10 mins',
    servings: 3,
    milletType: 'White Jowar (Jonnalu)',
    description: 'Soft, layered gluten-free flatbread made with hot-water kneaded white jowar flour, perfect with spicy brinjal curry.',
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['2 cups Durgi White Jowar Flour', '1.25 cups boiling water', '1/2 tsp salt', 'Desi ghee'],
    steps: ['Mix boiling water into flour.', 'Knead with palms for 5 mins.', 'Hand-pat thin rotis.', 'Roast on high heat tawa with water glaze.'],
    stepDetails: [
      { stepNum: 1, title: 'Hot Water Gel', instruction: 'Pour boiling water to activate starch.', tip: 'Essential for pliable gluten-free dough.' },
      { stepNum: 2, title: 'Rhythmic Kneading', instruction: 'Knead with base of palm until elastic.', tip: '5 minutes kneading produces softest rotis.' },
      { stepNum: 3, title: 'Water Glaze Tawa', instruction: 'Cook on hot tawa with wet surface.', tip: 'Prevents dry cracks.' },
      { stepNum: 4, title: 'Puff over Open Flame', instruction: 'Flip and watch it puff into double layers.', tip: 'Enjoy with peanut garlic chutney.' }
    ],
    healthBenefit: 'Lowers bad cholesterol and maintains steady insulin sensitivity.',
    proTip: 'Serve with spicy Gutti Vankaya curry for authentic Rayalaseema dinner.'
  },
  {
    id: 'ragi-sangati-mudde',
    title: 'Rayalaseema Ragi Sangati (Ragi Mudde)',
    teluguTitle: 'రాయలసీమ రాగి సంగటి (Ragi Mudde)',
    category: 'Lunch',
    badge: 'Village Classic',
    prepTime: '5 mins',
    cookTime: '15 mins',
    servings: 3,
    milletType: 'Finger Millet (Ragulu / Ragi)',
    description: 'Nutritious steamed ragi balls cooked with broken rice and finger millet flour, served with spicy country chicken or dal.',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1 cup Durgi Ragi Flour', '1/2 cup cooked rice / broken rice', '3 cups water', '1 tsp salt', '1 tbsp ghee'],
    steps: ['Boil water with salt and rice.', 'Add ragi flour in a heap without stirring.', 'Let steam 5 mins, then beat vigorously with wooden stick.', 'Shape into smooth round balls.'],
    stepDetails: [
      { stepNum: 1, title: 'Rice Water Boil', instruction: 'Boil water with broken rice until soft.', tip: 'Broken rice gives structure to the mudde.' },
      { stepNum: 2, title: 'The Flour Mound', instruction: 'Add ragi flour in a heap in the center without stirring.', tip: 'Letting it steam cooks the flour before mixing.' },
      { stepNum: 3, title: 'Vigorous Beating (Tiddi)', instruction: 'Beat with wooden sangati stick until lump-free and glossy.', tip: 'Continuous beating activates elasticity.' },
      { stepNum: 4, title: 'Ghee Ball Shaping', instruction: 'Roll into shiny balls using wet bowl and ghee.', tip: 'Swallow with spicy sambar or natukodi pulusu.' }
    ],
    healthBenefit: 'Sustained energy release for intense physical labor and sports performance.',
    proTip: 'Shape using a wet round bowl with a dab of desi ghee for silky smooth balls.'
  },
  {
    id: 'little-millet-paniyaram',
    title: 'Crispy Little Millet (Samulu) Gunta Ponganalu / Paniyaram',
    teluguTitle: 'సామల గుంత పొంగనాలు (Millet Paniyaram)',
    category: 'Breakfast',
    badge: 'Kids Evening Snack',
    prepTime: '10 mins',
    cookTime: '10 mins',
    servings: 4,
    milletType: 'Little Millet (Samulu)',
    description: 'Crispy on the outside, fluffy and spongy on the inside dumplings cooked in a traditional cast iron appe pan with onions and coriander.',
    imageUrl: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['2 cups Fermented Little Millet Dosa Batter', '1 onion finely chopped', '2 green chillies', '1 tsp mustard & cumin', 'Curry leaves & coriander', 'Desi ghee / sesame oil'],
    steps: ['Mix chopped onions, chillies, curry leaves, and cumin into fermented batter.', 'Heat paniyaram pan and add few drops of ghee in each cavity.', 'Pour batter to 3/4th level.', 'Cook on medium low until edges turn golden brown, flip with skewer and cook other side!'],
    stepDetails: [
      { stepNum: 1, title: 'Batter Seasoning', instruction: 'Fold chopped onions, chillies, and ginger into fermented batter.', tip: 'Do not overmix to preserve fermentation bubbles.' },
      { stepNum: 2, title: 'Cavity Greasing', instruction: 'Add 2 drops ghee to each hole in hot appe pan.', tip: 'Cast iron appe pan yields crispiest exterior.' },
      { stepNum: 3, title: 'Pour & Cover', instruction: 'Fill cavities, cover with lid on medium flame for 3 mins.', tip: 'Steam cooks interior while bottom crisps.' },
      { stepNum: 4, title: 'Flip & Golden Roast', instruction: 'Flip using wooden skewer and roast underside.', tip: 'Serve with spicy tomato onion chutney.' }
    ],
    healthBenefit: 'Gluten-free, light on digestion, provides quick natural stamina.',
    proTip: 'Use sour 2nd-day dosa batter for maximum tang and fluffy lift.'
  },
  {
    id: 'barnyard-millet-tomato-rice',
    title: 'Spicy Barnyard Millet (Udalu) Tomato Bath',
    teluguTitle: 'ఊదల టమాటో బాత్ (Spicy Tomato Rice)',
    category: 'Lunch',
    badge: 'Lunchbox Favorite',
    prepTime: '10 mins (soaking: 1 hr)',
    cookTime: '15 mins',
    servings: 3,
    milletType: 'Barnyard Millet (Udalu)',
    description: 'A tangy and aromatic one-pot tomato rice cooked with unpolished Barnyard Millet, ripe tomatoes, cloves, mint, and roasted cashews.',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1.5 cups Durgi Barnyard Millet (Udalu)', '4 ripe red tomatoes pureed', '1 onion sliced', 'Whole spices (bay leaf, cloves, cinnamon)', '1 tsp sambar powder, fresh mint, ghee'],
    steps: ['Sauté whole spices and onions in ghee.', 'Add pureed tomatoes, mint, and spices; cook until oil separates.', 'Add drained Barnyard millet and 3 cups water.', 'Simmer covered for 12-14 minutes on low flame.'],
    stepDetails: [
      { stepNum: 1, title: 'Spiced Tomato Gravy', instruction: 'Cook pureed tomatoes with ginger, garlic, and sambar masala until thick.', tip: 'Ripe country tomatoes give the best tang.' },
      { stepNum: 2, title: 'Add Barnyard Grain', instruction: 'Stir in soaked Barnyard millet to coat with spiced tomato reduction.', tip: 'Barnyard grains absorb tomato acid beautifully.' },
      { stepNum: 3, title: 'Simmer on Low', instruction: 'Add 3 cups boiling water, cover tightly, and simmer 14 mins.', tip: 'Low flame prevents bottom sticking.' },
      { stepNum: 4, title: 'Rest & Fluff', instruction: 'Rest 5 mins, garnish with coriander and roasted cashews.', tip: 'Stays moist and tasty in lunchbox for hours.' }
    ],
    healthBenefit: 'Rich in lycopene antioxidants and high bioavailable iron to prevent anemia.',
    proTip: 'Pack in insulated stainless steel tiffin with cool onion raita.'
  },
  {
    id: 'foxtail-millet-murukku',
    title: 'Crunchy Foxtail Millet (Korralu) Murukku / Chakli',
    teluguTitle: 'కొర్రల జంతికలు / మురుకులు (Millet Chakli)',
    category: 'Snack',
    badge: 'Festive Crispy Snack',
    prepTime: '15 mins',
    cookTime: '15 mins',
    servings: 6,
    milletType: 'Foxtail Millet (Korralu)',
    description: 'Crispy, crunchy festive spiral snacks made with foxtail millet flour, roasted gram flour, sesame seeds, ajwain, and butter.',
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['2 cups Durgi Foxtail Millet Flour', '1/2 cup Roasted Gram Flour (Putnala Podi)', '2 tbsp soft white butter', '1 tbsp sesame seeds, 1 tsp ajwain (Vamu), 1/2 tsp red chilli powder', 'Cold-pressed groundnut oil for deep frying'],
    steps: ['Mix flours, spices, sesame, and butter; knead into soft non-sticky dough with water.', 'Fill into murukku press with star disc.', 'Press spirals onto greased ladles.', 'Slide into hot oil and fry on medium heat until golden brown and bubble stops!'],
    stepDetails: [
      { stepNum: 1, title: 'Dough Kneading with Butter', instruction: 'Rub soft butter into flours before adding water.', tip: 'Butter ensures crispiness without making it hard.' },
      { stepNum: 2, title: 'Pressing Spirals', instruction: 'Press through star nozzle directly on greased flat ladle.', tip: 'Ladle transfer keeps circular shape intact.' },
      { stepNum: 3, title: 'Medium Heat Frying', instruction: 'Fry in hot cold-pressed oil on medium flame.', tip: 'Do not crowd the kadai for even crunch.' },
      { stepNum: 4, title: 'Cool & Store', instruction: 'Drain on paper, cool completely, store in airtight tin.', tip: 'Zero maida, 100% natural snack for tea-time.' }
    ],
    healthBenefit: 'Zero maida, zero palm oil; healthy complex carbs for evening hunger pangs.',
    proTip: 'Add a pinch of hing and roasted ajwain for easy digestion and heavenly aroma.'
  },
  {
    id: 'ragi-ribbon-pakoda',
    title: 'Crispy Ragi (Finger Millet) Ribbon Pakoda',
    teluguTitle: 'రాగి రిబ్బన్ పకోడా (Ragi Ribbon Pakoda)',
    category: 'Snack',
    badge: 'Teatime Favorite',
    prepTime: '10 mins',
    cookTime: '15 mins',
    servings: 6,
    milletType: 'Finger Millet (Ragulu / Ragi)',
    description: 'Delicate, crispy ribbon-shaped snacks packed with finger millet calcium, garlic, and cumin.',
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1.5 cups Durgi Ragi Flour', '1/2 cup Besan', '2 tbsp hot ghee', '1 tsp crushed garlic paste, 1 tsp red chilli powder, salt', 'Oil for frying'],
    steps: ['Make smooth dough with flours, spices, and warm water.', 'Press through ribbon slotted mould into hot oil.', 'Fry on medium heat until crisp.', 'Drain and store in airtight jar.'],
    stepDetails: [
      { stepNum: 1, title: 'Garlic Spice Dough', instruction: 'Infuse garlic and chilli into ragi besan mix with hot ghee.', tip: 'Hot ghee creates flaky ribbons.' },
      { stepNum: 2, title: 'Direct Press into Oil', instruction: 'Press ribbon disc evenly over hot oil.', tip: 'Keep press 6 inches above oil surface.' },
      { stepNum: 3, title: 'Crisp Fry', instruction: 'Fry 2 mins per side until bubbles subside.', tip: 'Ragi turns dark brown quickly; watch heat.' },
      { stepNum: 4, title: 'Drain & Enjoy', instruction: 'Toss with fried curry leaves.', tip: 'Rich calcium crunch.' }
    ],
    healthBenefit: 'High calcium and iron, superior alternative to commercial packaged chips.',
    proTip: 'Fry some fresh curry leaves in the same oil and toss with the hot pakodas.'
  },
  {
    id: 'sprouted-millet-pesarattu',
    title: 'High-Protein Sprouted Millet & Moong Pesarattu',
    teluguTitle: 'స్ప్రౌటెడ్ మిల్లెట్ పెసరట్టు (High Protein Pesarattu)',
    category: 'Breakfast',
    badge: 'High Protein Breakfast',
    prepTime: '10 mins (soaking: 3 hrs)',
    cookTime: '3 mins per dosa',
    servings: 4,
    milletType: 'Sprouted Millets + Whole Green Moong',
    description: 'Authentic Andhra green gram crepe fortified with sprouted multi-millets, ginger, and green chillies, topped with finely diced onions.',
    imageUrl: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1 cup Whole Green Gram (Pesalu)', '1/2 cup Durgi Sprouted Health Mix or Foxtail Millet', '1 inch ginger, 3 green chillies, 1 tsp cumin', 'Finely chopped onions & ginger for topping', 'Desi ghee for roasting'],
    steps: ['Soak green gram and millets for 3 hours; grind with ginger, chillies, and cumin into smooth pouring batter.', 'Pour ladleful on hot tawa, spread thin.', 'Sprinkle diced onions, ginger, and cumin on top, press gently.', 'Drizzle ghee, roast till crisp, fold and serve with ginger chutney!'],
    stepDetails: [
      { stepNum: 1, title: 'Coarse Grind with Ginger', instruction: 'Grind soaked green gram and millets with fresh ginger and cumin.', tip: 'Do not ferment; pesarattu is made instantly.' },
      { stepNum: 2, title: 'Tawa Spreading', instruction: 'Pour on hot cast-iron tawa and spread outward.', tip: 'Keep tawa moderately hot for thin crispy crust.' },
      { stepNum: 3, title: 'Onion Upma Topping', instruction: 'Press chopped onions and green chillies into wet batter.', tip: 'Traditional Andhra MLA style adds hot upma inside.' },
      { stepNum: 4, title: 'Golden Roast', instruction: 'Drizzle ghee, roast till base is golden, fold and serve.', tip: 'Provides 16g protein per serving.' }
    ],
    healthBenefit: '16g bioavailable plant protein per serving, zero fermentation needed, instant energizer.',
    proTip: 'Serve with traditional sweet-and-sour ginger chutney (Allam Pachadi).'
  },
  {
    id: 'foxtail-millet-lemon-sevai',
    title: 'Quick Foxtail Millet (Korralu) Lemon Sevai / Idiyappam',
    teluguTitle: 'కొర్రల నిమ్మకాయ సెవై / ఇడియాప్పం',
    category: 'Breakfast',
    badge: 'Quick 10-Min Meal',
    prepTime: '5 mins',
    cookTime: '10 mins',
    servings: 3,
    milletType: 'Foxtail Millet (Korralu)',
    description: 'Delicate steamed millet string hoppers tossed in tangy lemon seasoning with crunchy peanuts, ginger, and curry leaves.',
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['2 cups Steamed Foxtail Millet Sevai / Noodles', '2 tbsp lemon juice', '1/4 cup roasted peanuts', '1 tsp mustard, 1 tsp urad dal, ginger, chillies, turmeric, curry leaves, oil'],
    steps: ['Steam millet sevai for 5 minutes and fluff with fork.', 'Make lemon tadka with mustard, dal, peanuts, chillies, and turmeric.', 'Turn off flame, add lemon juice and salt.', 'Toss into warm sevai and serve!'],
    stepDetails: [
      { stepNum: 1, title: 'Gentle Steam', instruction: 'Steam millet noodles for 5 mins until tender.', tip: 'Do not oversteam to avoid sticking.' },
      { stepNum: 2, title: 'Peanut Seasoning', instruction: 'Roast peanuts and spices in cold-pressed oil.', tip: 'Peanuts provide nutty crunch.' },
      { stepNum: 3, title: 'Lemon Emulsion', instruction: 'Stir lemon juice and salt into warm tadka.', tip: 'Mix off heat to retain fresh vitamin C.' },
      { stepNum: 4, title: 'Fork Toss', instruction: 'Toss with two forks to coat every noodle strand evenly.', tip: 'Delicious hot or packed in tiffin.' }
    ],
    healthBenefit: 'Easily digestible, gluten-free, rich in vitamin C and B-complex vitamins.',
    proTip: 'Use cold-pressed sesame oil for that signature South Indian temple flavor.'
  },
  {
    id: 'ragi-halwa-desi-ghee',
    title: 'Deccan Ragi Halwa with Pure Desi Ghee & Jaggery',
    teluguTitle: 'సంప్రదాయ రాగి హల్వా (Pure Desi Ghee Ragi Halwa)',
    category: 'Dessert',
    badge: 'Guilt-Free Sweet',
    prepTime: '5 mins',
    cookTime: '15 mins',
    servings: 4,
    milletType: 'Finger Millet (Ragulu / Ragi)',
    description: 'Glossy, melt-in-mouth traditional halwa made by slow-roasting finger millet flour in pure desi ghee, sweetened with organic jaggery and cardamom.',
    imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1 cup Durgi Ragi Flour', '1 cup organic grated jaggery', '1/2 cup A2 Desi Cow Ghee', '2.5 cups warm water / milk', '1/2 tsp cardamom powder, 15 cashews & almonds'],
    steps: ['Roast cashews and almonds in ghee; set aside.', 'In same ghee, roast Ragi flour on low heat for 7-8 mins until nutty aroma rises.', 'Gradually add warm water/milk while whisking continuously to avoid lumps.', 'Add jaggery and remaining ghee; stir until halwa leaves pan sides. Garnish with nuts and serve warm!'],
    stepDetails: [
      { stepNum: 1, title: 'Ghee Roasting of Ragi', instruction: 'Slow-roast ragi flour in desi ghee on low flame until color deepens and aroma spreads.', tip: 'Proper roasting eliminates raw earthy taste.' },
      { stepNum: 2, title: 'Whisking in Warm Liquid', instruction: 'Pour warm water or milk while stirring vigorously with a whisk.', tip: 'Warm liquid prevents lump formation.' },
      { stepNum: 3, title: 'Jaggery Glossing', instruction: 'Add grated jaggery and watch the halwa turn dark, glossy, and fragrant.', tip: 'Jaggery adds natural iron and rich caramel notes.' },
      { stepNum: 4, title: 'Pan Release & Nut Garnish', instruction: 'Stir until halwa rolls together and releases ghee from edges. Top with roasted nuts.', tip: 'Serve warm for bone-strengthening nourishment.' }
    ],
    healthBenefit: 'Packed with bioavailable calcium, natural iron, and healthy ghee fats for joint lubrication.',
    proTip: 'Use organic dark palm jaggery for a richer caramel taste and lower glycemic index.'
  },
  {
    id: 'kodo-millet-sambar-rice',
    title: 'Karnataka Style Kodo (Arikelu) Bisi Bele Bath',
    teluguTitle: 'కర్ణాటక స్పెషల్ అరిసెల బిసిబేలే బాత్',
    category: 'Lunch',
    badge: 'One-Pot Meal',
    prepTime: '15 mins (soaking: 1 hr)',
    cookTime: '20 mins',
    servings: 4,
    milletType: 'Kodo Millet (Arikelu)',
    description: 'A comforting, spicy, and tangy one-pot meal cooked with unpolished Kodo millet, toor dal, mixed country vegetables, and aromatic homemade Bisi Bele Bath masala.',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1 cup Durgi Kodo Millet (Arikelu)', '1/2 cup Toor Dal (Kandipappu)', '1.5 cups mixed vegetables (drumstick, carrots, beans, shallots, pumpkin)', '2 tbsp Bisi Bele Bath Masala powder, 2 tbsp tamarind pulp, 1 tbsp jaggery', '3 tbsp Desi Ghee, mustard seeds, curry leaves, roasted cashews'],
    steps: ['Pressure cook Kodo millet, toor dal, and vegetables with 5 cups water for 3 whistles.', 'Add tamarind pulp, jaggery, salt, and Bisi Bele Bath powder; simmer for 8 minutes on low flame.', 'In a small pan, heat 3 tbsp ghee; fry mustard seeds, curry leaves, hing, and cashews.', 'Pour hot ghee tadka over simmering bisi bele bath, mix well, and serve steaming hot with potato chips or boondi!'],
    stepDetails: [
      { stepNum: 1, title: 'Pressure Cook Dal & Millet', instruction: 'Cook Kodo millet, toor dal, and vegetables with 5 cups water until soft.', tip: 'Drumstick and shallots give authentic Udupi flavor.' },
      { stepNum: 2, title: 'Spice & Tamarind Simmer', instruction: 'Stir in homemade masala powder, tamarind pulp, and jaggery; boil for 8 mins.', tip: 'Simmering allows spices to permeate the grains.' },
      { stepNum: 3, title: 'Desi Ghee Cashew Tadka', instruction: 'Temper mustard, curry leaves, hing, and cashews in generous ghee.', tip: 'Ghee brings the entire dish to life.' },
      { stepNum: 4, title: 'Garnish & Boondi Crunch', instruction: 'Mix tadka into bath and serve hot with spicy mixture or raita.', tip: 'Complete, balanced nutritional meal in one bowl.' }
    ],
    healthBenefit: 'Combines positive millet fiber with toor dal amino acids for a complete balanced meal.',
    proTip: 'Serve with a generous spoonful of pure desi ghee on top for authentic taste.'
  },
  {
    id: 'pearl-millet-summer-cooler-ambali',
    title: 'Cooling Pearl Millet (Sajja Java / Bajra Ambali)',
    teluguTitle: 'చలువ చేసే సజ్జ జావ / అంబలి (Pearl Millet Summer Drink)',
    category: 'Drink',
    badge: 'Beat the Summer Heat',
    prepTime: '5 mins',
    cookTime: '8 mins',
    servings: 3,
    milletType: 'Pearl Millet (Sajjalu / Bajra)',
    description: 'The ultimate Deccan heat-buster. Cooked pearl millet porridge blended with fresh sour buttermilk, crushed green chillies, onions, and roasted cumin.',
    imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['3 tbsp Durgi Pearl Millet (Sajja) Flour', '2 cups water', '1 cup fresh churned sour buttermilk (Majjiga)', '1/2 small onion finely chopped, 1 green chilli minced, roasted cumin powder, rock salt'],
    steps: ['Dissolve Sajja flour in 1/2 cup water.', 'Bring 1.5 cups water to boil; pour slurry and simmer 6-8 minutes until thick and glossy.', 'Let cool completely to room temperature.', 'Whisk in sour buttermilk, salt, onions, chillies, and roasted cumin. Serve in clay tumblers!'],
    stepDetails: [
      { stepNum: 1, title: 'Lump-Free Boil', instruction: 'Whisk flour with cold water, pour into boiling pot, and cook 8 mins.', tip: 'Pearl millet cooks into a thick, aromatic porridge.' },
      { stepNum: 2, title: 'Cool to Room Temperature', instruction: 'Allow the porridge to cool completely.', tip: 'Never add buttermilk to hot porridge to avoid curdling.' },
      { stepNum: 3, title: 'Buttermilk Whisk', instruction: 'Whisk in churned majjiga with rock salt and roasted jeera.', tip: 'Jeera stimulates appetite and digestive fire.' },
      { stepNum: 4, title: 'Clay Glass Serving', instruction: 'Pour in earthen glasses, top with chopped raw onions, and drink chilled.', tip: 'Naturally cools the core body temperature by 2-3 degrees.' }
    ],
    healthBenefit: 'Instant hydration, rich in potassium, iron, and gut-replenishing probiotics.',
    proTip: 'Let the cooked porridge ferment overnight in a clay pot before mixing buttermilk for 10x gut probiotics.'
  },
  {
    id: 'browntop-millet-kashayam',
    title: 'Herbal Browntop Millet (Andu Korralu) Detox Kashayam',
    teluguTitle: 'అండు కొర్రల హెర్బల్ డిటాక్స్ కషాయం',
    category: 'Drink',
    badge: 'Ayurvedic Detox',
    prepTime: '2 mins',
    cookTime: '6 mins',
    servings: 2,
    milletType: 'Browntop Millet (Andu Korralu)',
    description: 'An ancient Ayurvedic wellness decoction made by boiling whole unpolished Browntop millets with tulsi leaves, crushed black pepper, ginger, and turmeric.',
    imageUrl: 'https://images.unsplash.com/photo-1514733670139-4d87a1941d55?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['2 tbsp Durgi Browntop Millet grains', '3 cups clean water', '5-6 fresh Tulsi leaves', '1/2 inch crushed ginger, 3 black peppercorns crushed, pinch of organic turmeric', '1 tsp raw organic honey (optional)'],
    steps: ['Crush Browntop millet lightly in a mortar.', 'Add to 3 cups boiling water along with tulsi, ginger, crushed pepper, and turmeric.', 'Simmer on low flame until reduced to 1.5 cups (about 6 minutes).', 'Strain into cups, stir in raw honey when warm, and sip early morning on an empty stomach!'],
    stepDetails: [
      { stepNum: 1, title: 'Light Crushing of Grains', instruction: 'Crush grains lightly to expose bran layers.', tip: 'Releases therapeutic lignans into the water.' },
      { stepNum: 2, title: 'Herbal Infusion', instruction: 'Boil with fresh tulsi, ginger, black pepper, and turmeric.', tip: 'Turmeric and pepper work synergistically for inflammation.' },
      { stepNum: 3, title: 'Slow Reduction', instruction: 'Simmer on low flame until liquid reduces to half.', tip: 'Concentrates bio-active herbal compounds.' },
      { stepNum: 4, title: 'Morning Detox Sip', instruction: 'Strain, stir in organic honey when warm, and sip slowly.', tip: 'Flush out deep-seated metabolic toxins.' }
    ],
    healthBenefit: 'Deep cleanses the digestive tract, boosts liver detox enzymes, and enhances cellular immunity.',
    proTip: 'Drink on an empty stomach 30 minutes before your morning walk for optimal lymphatic drainage.'
  },
  {
    id: 'little-millet-kesari-bath',
    title: 'Festive Little Millet (Samulu) Kesari Bath',
    teluguTitle: 'సామల కేసరి బాత్ (Millet Kesari)',
    category: 'Dessert',
    badge: 'Prasadam Sweet',
    prepTime: '5 mins',
    cookTime: '15 mins',
    servings: 4,
    milletType: 'Little Millet (Samulu)',
    description: 'A glowing, fragrant temple sweet made with roasted Little Millet rava, pure saffron strands, cardamom, and ghee-roasted cashews.',
    imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1 cup Durgi Little Millet (coarsely ground into rava)', '3/4 cup organic jaggery or raw sugar', '1/3 cup Desi Ghee', '2.5 cups water', 'Pinch of Kashmiri saffron, 1/2 tsp cardamom powder, 12 cashew nuts & raisins'],
    steps: ['Roast coarsely ground Little Millet in 2 tbsp ghee on low flame until aromatic.', 'Bring 2.5 cups water with saffron to a rolling boil.', 'Slowly pour roasted millet rava into boiling water while stirring to prevent lumps.', 'Cover and cook on low heat for 5 minutes until grains are soft.', 'Add jaggery powder and remaining ghee; stir until kesari turns glossy and pulls away from pan!'],
    stepDetails: [
      { stepNum: 1, title: 'Ghee Rava Roast', instruction: 'Roast coarse millet rava in desi ghee for 5 mins.', tip: 'Roasting prevents sticky mush and gives separate grains.' },
      { stepNum: 2, title: 'Saffron Boiling Water', instruction: 'Infuse saffron in boiling water before adding rava.', tip: 'Saffron imparts natural golden glow and royal aroma.' },
      { stepNum: 3, title: 'Soft Simmer', instruction: 'Cook covered on low flame until water is absorbed.', tip: 'Grain must be fully cooked before adding sweetener.' },
      { stepNum: 4, title: 'Jaggery Glaze & Plating', instruction: 'Fold in jaggery and ghee until glossy and aromatic.', tip: 'Classic prasadam sweet for festivals and poojas.' }
    ],
    healthBenefit: 'Zero maida, zero artificial food coloring; naturally energized with saffron and unpolished grains.',
    proTip: 'Always ensure the millet rava is 100% cooked and soft before adding jaggery; sugar halts further grain softening.'
  },
  {
    id: 'barnyard-millet-paneer-tikki',
    title: 'Crispy Barnyard Millet & Paneer Cutlets / Tikkis',
    teluguTitle: 'ఊదల పనీర్ కట్లెట్స్ / టిక్కీలు',
    category: 'Snack',
    badge: 'High Protein Snack',
    prepTime: '15 mins',
    cookTime: '10 mins',
    servings: 4,
    milletType: 'Barnyard Millet (Udalu)',
    description: 'Golden, pan-seared healthy tikkis made with cooked Barnyard millet, fresh crumbled paneer, grated carrots, green chillies, and chaat masala.',
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1.5 cups Cooked Barnyard Millet (Udalu)', '1 cup fresh crumbled Paneer', '1/2 cup grated carrot & boiled mashed peas', '1 tsp garam masala, 1 tsp amchur (dry mango powder), green chillies, coriander', '2 tbsp cold-pressed oil for pan searing'],
    steps: ['In a mixing bowl, combine mashed cooked barnyard millet, paneer, veggies, and spices.', 'Shape into round flattened patties / tikkis.', 'Heat a flat cast-iron tawa with 1 tbsp oil.', 'Place tikkis and cook on medium flame for 4-5 mins per side until crisp and golden brown. Serve hot with mint chutney!'],
    stepDetails: [
      { stepNum: 1, title: 'Combine Mash & Paneer', instruction: 'Mix cooked barnyard millet with crumbled paneer, veggies, and spices.', tip: 'Barnyard millet binds the patty naturally without cornflour.' },
      { stepNum: 2, title: 'Shape Patties', instruction: 'Press between palms into 1/2-inch thick discs.', tip: 'Even thickness ensures uniform browning.' },
      { stepNum: 3, title: 'Pan Searing', instruction: 'Shallow fry on medium flame with a drizzle of cold-pressed oil.', tip: 'Do not flip too early; allow golden crust to form.' },
      { stepNum: 4, title: 'Mint Chutney Pairing', instruction: 'Serve smoking hot with fresh homemade mint-coriander dip.', tip: 'Delivers 14g protein per serving.' }
    ],
    healthBenefit: 'High in bioavailable iron, dietary fiber, and complete milk protein from paneer.',
    proTip: 'Shallow pan-sear on cast iron rather than deep frying to retain crispy texture with 80% less oil.'
  },
  {
    id: 'sprouted-millet-chekkalu',
    title: 'Traditional Andhra Sprouted Millet Chekkalu / Pappu Chekkalu',
    teluguTitle: 'ఆంధ్ర సంప్రదాయ పప్పు చెక్కలు (Millet Chekkalu)',
    category: 'Snack',
    badge: 'Andhra Village Crisps',
    prepTime: '20 mins',
    cookTime: '15 mins',
    servings: 8,
    milletType: 'Sprouted Multi Millet Mix + Rice Flour',
    description: 'Traditional crunchy tea-time crackers made with sprouted millet flour, soaked chana dal, crushed green chillies, ginger, and curry leaves.',
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1.5 cups Durgi Sprouted Health Mix / Millet Flour', '1/2 cup Rice flour', '3 tbsp soaked Chana Dal (Senagapappu)', '2 tbsp hot butter/oil', 'Crushed paste of 4 green chillies, 1 inch ginger, curry leaves, salt', 'Oil for frying'],
    steps: ['Mix flours, soaked dal, chilli-ginger paste, curry leaves, and hot butter.', 'Knead with warm water into a stiff smooth dough.', 'Grease a plastic sheet; press small dough balls flat into thin round discs.', 'Prick with fork; deep fry in hot oil on medium heat until crunchy and golden!'],
    stepDetails: [
      { stepNum: 1, title: 'Stiff Spiced Dough', instruction: 'Mix flours with soaked crunchy chana dal, green chilli ginger paste, and hot butter.', tip: 'Hot butter creates tender crispiness.' },
      { stepNum: 2, title: 'Pressing Thin Discs', instruction: 'Flatten balls on a greased sheet and prick with fork.', tip: 'Fork pricks prevent puffing so they stay flat and crisp.' },
      { stepNum: 3, title: 'Medium Oil Fry', instruction: 'Slide into hot oil and fry on steady medium heat.', tip: 'Fry until the sizzling bubbles completely subside.' },
      { stepNum: 4, title: 'Crispy Teatime Storage', instruction: 'Cool on wire rack and store in airtight steel tin.', tip: 'Stays crisp for up to 3 weeks.' }
    ],
    healthBenefit: '100% natural unrefined flour snack packed with fiber and digestive spices.',
    proTip: 'Pricking each disc with a fork before dropping in oil ensures they stay flat, crunchy, and never puff like puris.'
  },
  {
    id: 'kodo-millet-methi-mathri',
    title: 'Crispy Kodo Millet & Fresh Methi Mathri',
    teluguTitle: 'అరిసెల మేథీ మఠ్రీ (Crispy Methi Mathri)',
    category: 'Snack',
    badge: 'Digestive Snack',
    prepTime: '15 mins',
    cookTime: '15 mins',
    servings: 6,
    milletType: 'Kodo Millet (Arikelu)',
    description: 'Flaky, savory tea-time crackers made with unpolished Kodo millet flour, fresh fenugreek leaves (methi), crushed black peppercorns, and ajwain.',
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['2 cups Durgi Kodo Millet Flour', '1/2 cup finely chopped fresh Methi leaves', '3 tbsp hot desi ghee', '1 tsp crushed black peppercorns, 1 tsp ajwain, 1/2 tsp turmeric, rock salt', 'Cold-pressed oil for frying'],
    steps: ['Rub hot ghee into flour until it resembles breadcrumbs.', 'Add chopped methi, crushed pepper, ajwain, and salt; knead into tight dough with little water.', 'Roll and cut into diamonds or hand-press small discs.', 'Fry on low-medium flame for 6-8 minutes until crisp and golden brown.'],
    stepDetails: [
      { stepNum: 1, title: 'Ghee Flour Crumble', instruction: 'Rub hot ghee into kodo flour with fingertips.', tip: 'Even fat distribution makes flaky layers.' },
      { stepNum: 2, title: 'Tight Methi Dough', instruction: 'Knead with fresh methi and ajwain into a stiff dough.', tip: 'Do not make dough soft; stiff dough prevents oil absorption.' },
      { stepNum: 3, title: 'Low Heat Frying', instruction: 'Fry on low flame so the interior cooks completely crisp.', tip: 'Low flame is the secret to bakery-style mathri.' },
      { stepNum: 4, title: 'Chai Time Pairing', instruction: 'Serve with hot ginger chai or pickle.', tip: 'Methi naturally aids glucose metabolism.' }
    ],
    healthBenefit: 'Fresh methi leaves work with Kodo millet to support healthy blood sugar regulation.',
    proTip: 'Fry on low heat for the first 4 minutes to ensure the inside cooks crisp without over-browning the outside.'
  },
  {
    id: 'multi-millet-garlic-appam',
    title: 'Soft Lacy Multi-Millet Appam with Coconut Milk',
    teluguTitle: 'మల్టీ మిల్లెట్ ఆప్పం & కొబ్బరి పాలు',
    category: 'Breakfast',
    badge: 'Lacy Kerala Style',
    prepTime: '15 mins (fermentation: 8 hrs)',
    cookTime: '3 mins per appam',
    servings: 4,
    milletType: 'Little & Foxtail Millets',
    description: 'Lacy, crispy-edged, spongy-centered fermented pancakes made from soaked Little and Foxtail millets with fresh coconut, served with cardamom sweet coconut milk.',
    imageUrl: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['2 cups Durgi Little / Foxtail Millets', '1/2 cup fresh grated coconut', '1/2 cup cooked millet rice', '1/2 tsp yeast or 2 tbsp fermented batter', '1 tbsp sugar, salt to taste', 'Sweet coconut milk for serving'],
    steps: ['Soak millets 4 hrs; grind with grated coconut and cooked rice into silky batter.', 'Add yeast/ferment starter, sugar, salt; ferment 8 hours.', 'Heat appam chatti (curved pan), pour a ladleful, swirl to coat edges in a lace.', 'Cover and cook on medium flame for 2 mins until center is spongy and edges are crisp!'],
    stepDetails: [
      { stepNum: 1, title: 'Grind with Fresh Coconut', instruction: 'Grind soaked millets with fresh grated coconut and cooked grains.', tip: 'Coconut creates a naturally sweet, silky batter.' },
      { stepNum: 2, title: '8-Hour Fermentation', instruction: 'Ferment overnight in warm spot until foamy and doubled.', tip: 'Foamy batter produces signature bubbles in center.' },
      { stepNum: 3, title: 'The Appam Swirl', instruction: 'Pour in curved pan and swirl pan 360 degrees to spread thin batter on walls.', tip: 'Swirling creates paper-thin crispy lace on edges.' },
      { stepNum: 4, title: 'Serve with Coconut Milk', instruction: 'Lift out with spatula and serve with warm cardamom-infused coconut milk.', tip: 'Naturally gluten-free and vegan breakfast.' }
    ],
    healthBenefit: 'Light on the stomach, rich in medium-chain triglycerides (MCTs) from fresh coconut.',
    proTip: 'Swirl the appam pan with one smooth circular motion and cover immediately with a dome lid.'
  },
  {
    id: 'foxtail-millet-capsicum-bath',
    title: 'Karnataka Style Foxtail (Korralu) Capsicum Bath',
    teluguTitle: 'కొర్రల క్యాప్సికమ్ బాత్ (Spiced Bell Pepper Rice)',
    category: 'Lunch',
    badge: 'Aromatic Lunchbox',
    prepTime: '10 mins (soaking: 1 hr)',
    cookTime: '15 mins',
    servings: 3,
    milletType: 'Foxtail Millet (Korralu)',
    description: 'Fluffy Foxtail millet cooked with crunchy green bell peppers, freshly roasted peanut-coconut spice powder, and aromatic curry leaves.',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1.5 cups Durgi Foxtail Millet (Korralu)', '2 large green Capsicums diced', 'Fresh spice powder: 2 tbsp roasted peanuts, 1 tbsp dry coconut, 1 tbsp coriander seeds, 3 dry red chillies', '1 onion sliced, 1 tsp mustard, curry leaves, oil, salt'],
    steps: ['Cook Foxtail millet in 1:2.5 water ratio; cool grains.', 'Dry roast peanuts, coconut, coriander seeds, red chillies and grind to coarse powder.', 'Heat oil in pan; sauté mustard, curry leaves, onions, and diced capsicum for 3 mins.', 'Add ground spice powder, salt, and cooked millet; toss gently on medium heat for 2 mins!'],
    stepDetails: [
      { stepNum: 1, title: 'Cook Fluffy Korralu', instruction: 'Cook soaked foxtail millet and spread on wide platter.', tip: 'Fluffy grains absorb the roasted peanut masala evenly.' },
      { stepNum: 2, title: 'Fresh Peanut Vangi Masala', instruction: 'Roast peanuts, dry coconut, and red chillies; grind coarsely.', tip: 'Freshly roasted powder gives unbeatable aroma.' },
      { stepNum: 3, title: 'Sauté Crunchy Bell Peppers', instruction: 'Cook capsicum on high flame for 3 mins to retain crisp bite.', tip: 'Do not overcook capsicum to retain vibrant green color.' },
      { stepNum: 4, title: 'Combine & Infuse', instruction: 'Toss cooked millet and spice powder together with a light spoon.', tip: 'Stays aromatic and fresh in school lunchboxes.' }
    ],
    healthBenefit: 'Loaded with vitamin A, vitamin C, dietary fiber, and nervous-system supporting B-complex vitamins.',
    proTip: 'Keep the capsicum slightly crunchy for delightful texture contrast with soft fluffy millet grains.'
  },
  {
    id: 'ragi-dry-fruit-modak',
    title: 'Festive Steamed Ragi & Jaggery Modak (Kudumulu)',
    teluguTitle: 'వినాయక చవితి రాగి కుడుములు / మోదకాలు',
    category: 'Dessert',
    badge: 'Ganesh Chaturthi Prasadam',
    prepTime: '20 mins',
    cookTime: '12 mins',
    servings: 10,
    milletType: 'Finger Millet (Ragulu / Ragi)',
    description: 'Wholesome steamed festive dumplings filled with fresh coconut, organic jaggery, cardamom, and roasted nuts, encased in soft ragi dough.',
    imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1.5 cups Durgi Ragi Flour', '1 cup boiling water with pinch salt & ghee', 'Stuffing: 1 cup fresh grated coconut, 3/4 cup organic jaggery, 1/2 tsp cardamom, 2 tbsp roasted cashews & sesame seeds'],
    steps: ['Cook coconut and jaggery in a pan with ghee until thick; add cardamom and roasted nuts for filling.', 'Make soft pliable ragi dough with boiling water and ghee.', 'Flatten small balls of dough into thin cups, place a spoonful of filling in center, and pleat edges into modak shape.', 'Steam in idli cooker for 10-12 minutes. Offer as sacred Sattvic prasadam!'],
    stepDetails: [
      { stepNum: 1, title: 'Coconut Jaggery Poornam', instruction: 'Cook grated coconut and jaggery with cardamom until sticky.', tip: 'Do not overcook filling so it remains juicy inside.' },
      { stepNum: 2, title: 'Hot Water Ragi Dough', instruction: 'Knead ragi flour with hot water and ghee into soft dough.', tip: 'Keep covered with damp cloth to prevent drying.' },
      { stepNum: 3, title: 'Modak Pleating', instruction: 'Form small cups, add filling, pleat edges and pinch top to seal.', tip: 'Use a modak mould for effortless uniform shapes.' },
      { stepNum: 4, title: 'Steam to Glossy Finish', instruction: 'Steam for 10-12 mins until glossy and firm to touch.', tip: '100% refined sugar-free, pure festive blessing.' }
    ],
    healthBenefit: 'Sattvic, oil-free steamed festive sweet offering rich in plant calcium and minerals.',
    proTip: 'Cover the ragi dough with a damp muslin cloth while shaping to keep it pliable and crack-free.'
  },
  {
    id: 'foxtail-coconut-rice',
    title: 'Temple-Style Foxtail (Korralu) Coconut Rice',
    teluguTitle: 'కొర్రల కొబ్బరి అన్నం (Kobbari Annam)',
    category: 'Lunch',
    badge: 'Fragrant Festive Rice',
    prepTime: '10 mins',
    cookTime: '15 mins',
    servings: 4,
    milletType: 'Foxtail Millet (Korralu)',
    description: 'Aromatic unpolished Foxtail millet tossed with fresh grated coconut, cashews, ginger, curry leaves, and green chillies in cold-pressed coconut oil.',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1.5 cups Cooked Foxtail Millet', '1 cup fresh grated coconut', '12 cashew nuts', '1 tsp mustard, 1 tsp urad dal, 1 tsp chana dal', '2 green chillies, 1 inch ginger minced, curry leaves, 2 tbsp cold-pressed coconut oil, salt'],
    steps: ['Cool cooked Foxtail millet completely.', 'In coconut oil, roast cashews, mustard seeds, urad dal, and chana dal till golden.', 'Add ginger, green chillies, and curry leaves; sauté for 30 seconds.', 'Add fresh coconut and salt, stir on low flame for 1 minute.', 'Toss with cooked millets gently and serve!'],
    stepDetails: [
      { stepNum: 1, title: 'Cool Fluffy Grains', instruction: 'Spread cooked Korralu on wide plate to cool.', tip: 'Prevents grain breakage during tossing.' },
      { stepNum: 2, title: 'Coconut Oil Seasoning', instruction: 'Fry cashews and dals in virgin coconut oil.', tip: 'Coconut oil enhances authentic South Indian aroma.' },
      { stepNum: 3, title: 'Fresh Coconut Sauté', instruction: 'Warm grated coconut lightly without browning.', tip: 'Retains sweet coconut milkiness.' },
      { stepNum: 4, title: 'Gentle Toss & Plate', instruction: 'Fold grains into coconut mixture gently.', tip: 'Serve with spicy potato roast or vegetable kurma.' }
    ],
    healthBenefit: 'Rich in healthy medium-chain fats and sustained slow-burning carbohydrates.',
    proTip: 'Use freshly grated juicy coconut rather than desiccated dry coconut.'
  },
  {
    id: 'barnyard-millet-idli',
    title: 'Steamed Soft Barnyard Millet (Udalu) Idlis',
    teluguTitle: 'మెత్తని ఊదల ఇడ్లీలు (Barnyard Millet Idlis)',
    category: 'Breakfast',
    badge: 'Zero Guilt Steamed',
    prepTime: '15 mins (fermentation: 8 hrs)',
    cookTime: '10 mins',
    servings: 4,
    milletType: 'Barnyard Millet (Udalu)',
    description: 'Ultra-soft, pure white steamed idlis made with unpolished Barnyard millet and whole urad dal. Extremely light on digestion.',
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['2 cups Durgi Barnyard Millet (Udalu)', '1 cup whole Urad Dal', '1 tsp fenugreek seeds', 'Salt to taste, water as needed'],
    steps: ['Soak Barnyard millet and urad dal separately for 4 hours.', 'Grind urad dal until fluffy and airy; grind Barnyard millet to fine rava texture.', 'Mix both with salt and ferment for 8 hours.', 'Pour into idli moulds and steam for 10 minutes on medium flame!'],
    stepDetails: [
      { stepNum: 1, title: 'Separate Soaking', instruction: 'Soak grains 4 hours in clean water.', tip: 'Barnyard millet grinds faster than urad dal.' },
      { stepNum: 2, title: 'Fluffy Grinding', instruction: 'Grind dal airy and millet into fine grain.', tip: 'Fine texture creates spongy idlis.' },
      { stepNum: 3, title: 'Overnight Rise', instruction: 'Ferment 8 hours until doubled in volume.', tip: 'Natural wild yeast enriches with B-vitamins.' },
      { stepNum: 4, title: 'Steam & Savor', instruction: 'Steam 10 mins and serve with peanut chutney.', tip: 'Pure white, feather-light texture.' }
    ],
    healthBenefit: 'Lowest carbohydrate content among all grains, ideal for strict diabetes management.',
    proTip: 'Steam in traditional cotton cloth-lined plates for cloud-like softness.'
  },
  {
    id: 'browntop-millet-cutlets',
    title: 'Crispy Browntop Millet (Andu Korralu) Veg Cutlets',
    teluguTitle: 'అండు కొర్రల క్రిస్పీ వెజిటబుల్ కట్లెట్స్',
    category: 'Snack',
    badge: 'Evening Detox Snack',
    prepTime: '15 mins',
    cookTime: '10 mins',
    servings: 4,
    milletType: 'Browntop Millet (Andu Korralu)',
    description: 'Crispy, pan-roasted vegetable cutlets made with cooked Browntop millet, boiled potatoes, sweet corn, grated carrots, and fragrant chaat spices.',
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1.5 cups Cooked Browntop Millet', '2 boiled potatoes mashed', '1/2 cup sweet corn & grated carrot', '1 tsp chaat masala, 1 tsp garam masala, green chillies, coriander', '2 tbsp cold-pressed oil for pan roasting'],
    steps: ['Combine cooked Browntop millet, mashed potatoes, veggies, and spices.', 'Knead into uniform dough and shape into heart or round cutlets.', 'Shallow fry on cast iron tawa with minimal oil until both sides are crisp and golden.', 'Serve hot with tamarind and green chutney!'],
    stepDetails: [
      { stepNum: 1, title: 'Cutlet Mash Prep', instruction: 'Mix cooked browntop millet with potatoes, corn, and spices.', tip: 'Potato provides binding while browntop adds crunch.' },
      { stepNum: 2, title: 'Shape Cutlets', instruction: 'Form uniform 1-inch thick patties.', tip: 'Even thickness ensures crisp edges.' },
      { stepNum: 3, title: 'Tawa Pan Roasting', instruction: 'Cook on medium heat with a spoon of oil until golden brown.', tip: 'Avoid high heat so center cooks thoroughly.' },
      { stepNum: 4, title: 'Chutney Pairing', instruction: 'Serve with spicy coriander chutney.', tip: 'Zero deep frying, 100% wholesome.' }
    ],
    healthBenefit: '12.5% crude fiber absorbs excess cholesterol and assists in digestive cleansing.',
    proTip: 'Add 1 tbsp roasted crushed peanuts for delightful crunch in every bite.'
  },
  {
    id: 'little-millet-sweet-pongal',
    title: 'Temple-Style Little Millet (Samulu) Sakkarai Pongal',
    teluguTitle: 'సామల బెల్లం పొంగల్ (చక్కెర పొంగలి)',
    category: 'Dessert',
    badge: 'Sankranti Special',
    prepTime: '10 mins (soaking: 30 mins)',
    cookTime: '18 mins',
    servings: 4,
    milletType: 'Little Millet (Samulu)',
    description: 'Traditional sweet festive pongal cooked with tender Little Millet, yellow moong dal, rich organic jaggery, cardamom, and generous A2 cow ghee.',
    imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1 cup Durgi Little Millet (Samulu)', '1/3 cup Yellow Moong Dal', '1.25 cups organic jaggery grated', '1/3 cup Desi Ghee', '1/2 tsp cardamom powder, pinch edible camphor, 15 cashews & raisins', '3 cups water + 1 cup milk'],
    steps: ['Roast moong dal golden; cook with Little Millet in water and milk until soft.', 'Melt jaggery with 1/4 cup water, strain syrup.', 'Add jaggery syrup and cardamom to cooked millet; simmer on low heat for 5 mins.', 'Fry cashews and raisins in ghee; pour hot over sweet pongal and mix well!'],
    stepDetails: [
      { stepNum: 1, title: 'Dal & Grain Cook', instruction: 'Cook roasted moong dal and Little Millet in milk and water until creamy.', tip: 'Milk gives rich temple texture.' },
      { stepNum: 2, title: 'Jaggery Reduction', instruction: 'Melt jaggery with water and strain impurities.', tip: 'Straining ensures clean silky sweetness.' },
      { stepNum: 3, title: 'Ghee Tadka of Nuts', instruction: 'Fry cashews, raisins, and edible camphor in desi ghee.', tip: 'Edible camphor gives signature Tirupati temple prasadam aroma.' },
      { stepNum: 4, title: 'Simmer & Serve', instruction: 'Combine jaggery, grains, and ghee nuts; simmer 5 mins.', tip: 'Serve warm on auspicious days.' }
    ],
    healthBenefit: 'Natural unrefined iron from organic jaggery paired with easily digestible grain protein.',
    proTip: 'Add a tiny pinch of edible camphor (Pacha Karpooram) for authentic South Indian temple prasadam aroma.'
  },
  {
    id: 'pearl-millet-sajja-vada',
    title: 'Crispy Pearl Millet (Sajja Garelu / Bajra Vada)',
    teluguTitle: 'సజ్జ గారెలు / వడలు (Crispy Sajja Vada)',
    category: 'Snack',
    badge: 'Village Special Snack',
    prepTime: '15 mins',
    cookTime: '15 mins',
    servings: 6,
    milletType: 'Pearl Millet (Sajjalu / Bajra)',
    description: 'Crispy, savory fritters made with pearl millet flour, crushed onions, green chillies, ginger, curry leaves, and sesame seeds.',
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['2 cups Durgi Pearl Millet (Sajja) Flour', '1 onion finely chopped', '3 green chillies, 1 inch ginger minced, curry leaves, coriander', '1 tbsp white sesame seeds, 1 tsp cumin', 'Warm water and salt, oil for deep frying'],
    steps: ['Mix Sajja flour, chopped onions, chillies, ginger, coriander, sesame seeds, and salt.', 'Knead with warm water into soft pliable dough.', 'Flatten small balls on greased palm or banana leaf into flat round vadas with hole in center.', 'Slide into hot oil; fry on medium flame until dark golden brown and crispy!'],
    stepDetails: [
      { stepNum: 1, title: 'Aromatic Onion Dough', instruction: 'Mix flour with onions, chillies, sesame seeds, and warm water.', tip: 'Onions release moisture, making vadas moist inside.' },
      { stepNum: 2, title: 'Shape Vada Discs', instruction: 'Flatten dough on greased sheet and make a center hole.', tip: 'Center hole ensures uniform cooking throughout.' },
      { stepNum: 3, title: 'Golden Frying', instruction: 'Deep fry in hot oil on medium flame.', tip: 'Pearl millet vadas turn deep amber brown when done.' },
      { stepNum: 4, title: 'Chutney Pairing', instruction: 'Drain and serve piping hot with spicy peanut or ginger chutney.', tip: 'Traditional festival snack in rural Telangana.' }
    ],
    healthBenefit: '8mg iron per 100g, builds stamina, naturally warming in cold and monsoon weather.',
    proTip: 'Serve with homemade spicy raw mango or peanut chutney for traditional village feast flavor.'
  },
  {
    id: 'white-jowar-upma',
    title: 'Nutritious White Jowar (Jonnalu) Rava Upma',
    teluguTitle: 'జొన్న రవ్వ ఉప్మా (White Jowar Upma)',
    category: 'Breakfast',
    badge: 'Heart Health Choice',
    prepTime: '10 mins',
    cookTime: '15 mins',
    servings: 3,
    milletType: 'White Jowar (Jonnalu)',
    description: 'Heart-healthy breakfast made with coarse unpolished White Jowar rava, sautéed mixed vegetables, mustard seeds, and fresh ginger.',
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1.5 cups Durgi White Jowar Rava (coarse)', '3 cups water', '1 onion chopped, 1/2 cup carrots & beans, 2 green chillies, ginger', '1 tsp mustard, 1 tsp chana dal, curry leaves, 1 tbsp cold-pressed oil, salt'],
    steps: ['Dry roast jowar rava for 4 minutes until warm and fragrant.', 'Heat oil in pan; temper mustard seeds, chana dal, ginger, chillies, and curry leaves.', 'Add onions and vegetables; sauté 3 mins. Pour 3 cups water and salt; bring to rolling boil.', 'Slowly pour roasted jowar rava while stirring; cover with lid and simmer on low heat for 12 mins. Fluff and serve!'],
    stepDetails: [
      { stepNum: 1, title: 'Dry Roast Jowar Rava', instruction: 'Roast coarse jowar rava in dry pan for 4 mins.', tip: 'Prevents sogginess and creates individual grain texture.' },
      { stepNum: 2, title: 'Veggie Sauté', instruction: 'Sauté carrots, beans, and onions in tempered spices.', tip: 'Adds vibrant color and micronutrients.' },
      { stepNum: 3, title: 'Boiling Water Pour', instruction: 'Stir roasted rava into boiling seasoned water.', tip: 'Stir continuously to avoid lumps.' },
      { stepNum: 4, title: 'Low Steam Simmer', instruction: 'Cover tightly on lowest flame for 12 minutes.', tip: 'Let rest 5 minutes before opening.' }
    ],
    healthBenefit: 'Lowers LDL cholesterol, high in magnesium to support healthy heart rhythm.',
    proTip: 'Serve with cool curd or spiced lime pickle for an energizing breakfast.'
  },
  {
    id: 'sprouted-millet-banana-pancakes',
    title: 'Fluffy Sprouted Multi Millet & Banana Pancakes',
    teluguTitle: 'స్ప్రౌటెడ్ మిల్లెట్ బనానా పాన్‌కేక్స్ (No Sugar / No Maida)',
    category: 'Breakfast',
    badge: 'Kids Weekend Breakfast',
    prepTime: '5 mins',
    cookTime: '8 mins',
    servings: 3,
    milletType: 'Durgi Sprouted Multi Millet Health Mix',
    description: 'Golden, naturally sweet pancakes made with sprouted multi-millet flour, mashed ripe bananas, cinnamon, and pure honey. Zero refined sugar, zero maida.',
    imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['1.5 cups Durgi Sprouted Health Mix', '2 ripe bananas mashed', '1 cup milk (dairy or almond)', '1/2 tsp cinnamon powder, 1/2 tsp baking powder, pinch of salt', 'Pure organic honey or maple syrup and butter for cooking'],
    steps: ['In a bowl, mash bananas thoroughly; whisk with milk, cinnamon, and honey.', 'Fold in Durgi Sprouted Health Mix and baking powder into a smooth pouring pancake batter.', 'Heat a non-stick or cast iron pan, brush lightly with butter.', 'Pour 1/4 cup batter, cook on medium heat until bubbles form on top, flip and cook 2 mins more. Drizzle honey and serve!'],
    stepDetails: [
      { stepNum: 1, title: 'Mash Ripe Bananas', instruction: 'Mash bananas into smooth puree with milk and cinnamon.', tip: 'Ripe bananas provide natural sweetness without white sugar.' },
      { stepNum: 2, title: 'Fold Sprouted Mix', instruction: 'Gently fold Durgi health mix into wet batter.', tip: 'Do not overmix to keep pancakes fluffy.' },
      { stepNum: 3, title: 'Pan Griddling', instruction: 'Cook on medium flame until bubbles appear on surface.', tip: 'Flip once edges look set.' },
      { stepNum: 4, title: 'Honey Drizzle & Fruit', instruction: 'Stack pancakes, top with sliced strawberries, bananas, and pure honey.', tip: 'Complete healthy breakfast kids adore.' }
    ],
    healthBenefit: 'Loaded with natural potassium, prebiotics, and complete plant proteins for active kids.',
    proTip: 'Add dark chocolate chips or blueberries directly onto the wet batter while cooking in the pan.'
  },
  {
    id: 'kodo-millet-lemon-poha',
    title: 'Wholesome Kodo Millet (Arikelu) Poha / Aval Upma',
    teluguTitle: 'అరిసెల అటుకుల ఉప్మా (Kodo Millet Poha)',
    category: 'Breakfast',
    badge: 'Light 10-Min Breakfast',
    prepTime: '5 mins',
    cookTime: '8 mins',
    servings: 3,
    milletType: 'Kodo Millet (Arikelu Flakes)',
    description: 'A light, fluffy breakfast made from unpolished Kodo millet flakes tossed with crunchy peanuts, onions, green chillies, and fresh lemon juice.',
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['2 cups Kodo Millet Poha / Flakes', '1 onion chopped, 2 green chillies, 1/4 cup roasted peanuts', '1 tsp mustard, 1/2 tsp turmeric, curry leaves, 2 tbsp oil, salt', '2 tbsp fresh lemon juice and fresh coriander'],
    steps: ['Rinse Kodo millet poha in a colander under running water for 30 seconds; drain completely.', 'Heat oil in pan; fry peanuts until crunchy, add mustard seeds, chillies, and onions; sauté 3 mins.', 'Add turmeric, salt, and drained poha; toss gently on low heat for 2 minutes.', 'Turn off flame, squeeze lemon juice, garnish with coriander and serve!'],
    stepDetails: [
      { stepNum: 1, title: 'Quick Rinse & Drain', instruction: 'Rinse flakes briefly in colander and drain.', tip: 'Do not soak in standing water to prevent sogginess.' },
      { stepNum: 2, title: 'Peanut Onion Tadka', instruction: 'Roast peanuts, mustard seeds, curry leaves, and onions in oil.', tip: 'Peanuts provide protein and crunch.' },
      { stepNum: 3, title: 'Gentle Toss', instruction: 'Add softened poha and turmeric; mix with gentle lifting motion.', tip: 'Turmeric gives vibrant sunshine yellow.' },
      { stepNum: 4, title: 'Lemon Finish', instruction: 'Turn off flame, squeeze fresh lemon, and top with coriander.', tip: 'Light on stomach, full of energy.' }
    ],
    healthBenefit: 'Blood-purifying antioxidants, light on digestion, provides instant stamina without sleepiness.',
    proTip: 'Rinse the flakes quickly and leave them in a colander for 5 minutes; this keeps every flake fluffy and separate.'
  },
  {
    id: 'ragi-soup-broth',
    title: 'Immunity-Boosting Ragi & Garlic Health Soup',
    teluguTitle: 'రోగనిరోధక శక్తిని పెంచే రాగి వెల్లుల్లి సూప్',
    category: 'Drink',
    badge: 'Winter Wellness Soup',
    prepTime: '5 mins',
    cookTime: '10 mins',
    servings: 3,
    milletType: 'Finger Millet (Ragulu / Ragi)',
    description: 'A soothing, restorative warm soup made with finger millet flour, sautéed garlic, crushed black pepper, finely chopped carrots, and sweet corn.',
    imageUrl: 'https://images.unsplash.com/photo-1514733670139-4d87a1941d55?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['2 tbsp Durgi Ragi Flour', '3 cups vegetable stock or water', '6 cloves garlic finely minced, 1 inch ginger', '1/2 cup finely diced carrots, beans, sweet corn', '1 tsp crushed black pepper, 1 tsp butter or olive oil, salt, fresh coriander'],
    steps: ['Dissolve Ragi flour in 1/2 cup cold water.', 'In a pot, heat butter; sauté minced garlic, ginger, and vegetables for 2 minutes.', 'Add 2.5 cups water and bring to a boil.', 'Pour ragi slurry while stirring; simmer for 5 minutes until soup thickens.', 'Add black pepper, salt, coriander, and serve hot in soup bowls!'],
    stepDetails: [
      { stepNum: 1, title: 'Garlic Sauté', instruction: 'Sauté generous minced garlic in butter until aromatic.', tip: 'Garlic contains allicin for immune defense.' },
      { stepNum: 2, title: 'Veggie Stock Boil', instruction: 'Add diced veggies and water; bring to rolling boil.', tip: 'Keeps veggies bright and crunchy.' },
      { stepNum: 3, title: 'Ragi Thickening', instruction: 'Whisk in ragi slurry and simmer for 5 minutes.', tip: 'Ragi creates natural silky broth body without cornstarch.' },
      { stepNum: 4, title: 'Black Pepper Sip', instruction: 'Season with freshly crushed black pepper and coriander.', tip: 'Instant comfort for cold, cough, and fatigue.' }
    ],
    healthBenefit: 'High calcium and allicin from garlic strengthen immune defenses against seasonal cough and flu.',
    proTip: 'Sip piping hot in the evening to relieve throat irritation and promote sound sleep.'
  },
  {
    id: 'pearl-millet-methi-thepla',
    title: 'Gujarati Style Pearl Millet (Bajra) Methi Thepla',
    teluguTitle: 'బజ్రా మేథీ థెప్లా (Pearl Millet Methi Thepla)',
    category: 'Breakfast',
    badge: 'Travel Friendly Flatbread',
    prepTime: '15 mins',
    cookTime: '10 mins',
    servings: 4,
    milletType: 'Pearl Millet (Sajjalu / Bajra)',
    description: 'Soft, flavorful spiced flatbreads made with pearl millet flour, fresh fenugreek leaves, ginger-garlic paste, yogurt, and sesame seeds. Stays soft for 3 days.',
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['2 cups Durgi Pearl Millet Flour', '1 cup finely chopped fresh Methi leaves', '2 tbsp fresh curd / yogurt', '1 tbsp sesame seeds, 1 tsp ajwain, 1 tsp ginger-green chilli paste, turmeric, salt', 'Oil / ghee for roasting'],
    steps: ['In a bowl, mix flour, methi leaves, yogurt, spices, sesame seeds, and 1 tbsp oil.', 'Knead with warm water into soft dough.', 'Roll out thin circles on floured board.', 'Roast on hot tawa applying oil on both sides until soft and speckled with golden dots. Pack for travel!'],
    stepDetails: [
      { stepNum: 1, title: 'Methi Curd Knead', instruction: 'Knead flour with fresh methi, curd, sesame, and spices.', tip: 'Curd keeps the theplas extraordinarily soft.' },
      { stepNum: 2, title: 'Roll Thin Theplas', instruction: 'Roll out thin discs dusting with dry millet flour.', tip: 'Roll with gentle hand pressure.' },
      { stepNum: 3, title: 'Hot Tawa Roasting', instruction: 'Roast on high heat tawa with a drizzle of oil on both sides.', tip: 'High heat roasting locks in moisture.' },
      { stepNum: 4, title: 'Pack & Travel', instruction: 'Stack and wrap in foil or banana leaf.', tip: 'Stays soft and fresh for up to 3 days without refrigeration.' }
    ],
    healthBenefit: 'Rich in iron, dietary fiber, and blood-sugar stabilizing fenugreek alkaloids.',
    proTip: 'Adding 2 tablespoons of yogurt during kneading keeps the theplas exceptionally soft for long train journeys.'
  },
  {
    id: 'sprouted-millet-cocoa-shake',
    title: 'Choco-Malt Sprouted Multi Millet Fitness Shake',
    teluguTitle: 'స్ప్రౌటెడ్ మిల్లెట్ చాక్లెట్ హెల్త్ డ్రింక్',
    category: 'Drink',
    badge: 'Kids Chocolate Favorite',
    prepTime: '2 mins',
    cookTime: '2 mins',
    servings: 2,
    milletType: 'Durgi Sprouted Multi Millet Health Mix',
    description: 'A rich, chocolatey, and wholesome breakfast drink made with sprouted multi-millet health mix, raw cacao powder, warm milk, and palm jaggery.',
    imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['3 tbsp Durgi Sprouted Health Mix', '1.5 tbsp unsweetened raw cocoa powder', '300 ml warm or cold milk', '2 tbsp organic jaggery powder or honey', '1/4 tsp cinnamon or vanilla extract'],
    steps: ['Cook 3 tbsp Durgi Health Mix and cocoa in 1/2 cup water for 2 mins.', 'Pour in warm or cold milk, sweeten with jaggery or honey.', 'Blend or whisk vigorously until frothy and smooth.', 'Pour into mugs, dust with extra cocoa powder, and serve!'],
    stepDetails: [
      { stepNum: 1, title: 'Cocoa Malt Simmer', instruction: 'Simmer sprouted health mix and cocoa powder in water for 2 mins.', tip: 'Activates rich chocolate flavor and eliminates raw grain notes.' },
      { stepNum: 2, title: 'Combine with Milk', instruction: 'Add milk and pure palm jaggery or honey.', tip: 'Use chilled milk for a frosty shake or warm milk for hot cocoa.' },
      { stepNum: 3, title: 'Froth & Aerate', instruction: 'Whisk with a milk frother or blender for 30 seconds.', tip: 'Creates a rich cafe-style chocolate foam.' },
      { stepNum: 4, title: 'Dust & Enjoy', instruction: 'Top with a light dusting of cocoa and serve.', tip: 'Healthiest alternative to commercial high-sugar cocoa powders.' }
    ],
    healthBenefit: 'Raw cacao flavonoids boost cognitive focus and mood while sprouted millets deliver sustained physical energy.',
    proTip: 'Serve warm in winter mornings or blended with ice cubes for an afternoon refreshing cooler.'
  },
  {
    id: 'foxtail-millet-pulao-biryani',
    title: 'Deccan Royal Foxtail (Korralu) Veg Dum Pulao',
    teluguTitle: 'దక్కన్ రాయల్ కొర్రల దమ్ పులావ్',
    category: 'Lunch',
    badge: 'Diabetic Party Feast',
    prepTime: '15 mins (soaking: 1.5 hrs)',
    cookTime: '18 mins',
    servings: 4,
    milletType: 'Foxtail Millet (Korralu)',
    description: 'A fragrant, royal dum pulao made with unpolished Foxtail millet, golden fried paneer cubes, green peas, mint, and saffron water.',
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
    ingredients: ['2 cups Durgi Foxtail Millet (Korralu)', '1 cup golden fried paneer cubes', '1/2 cup green peas & diced carrots', 'Whole spices (bay leaf, star anise, cinnamon, shahi jeera, cardamom)', '2 tbsp Desi Ghee, mint leaves, saffron milk, salt'],
    steps: ['Soak Foxtail millet for 1.5 hours.', 'In a handi, heat ghee and sizzle whole spices.', 'Add onions, ginger-garlic paste, vegetables, and fried paneer; sauté 3 mins.', 'Add drained Foxtail millet, 4.5 cups boiling water, mint, and saffron.', 'Cover with tight lid and cook on low heat for 16 mins. Rest 10 mins and fluff with fork!'],
    stepDetails: [
      { stepNum: 1, title: 'Soak Foxtail Grains', instruction: 'Soak Korralu grains for 1.5 hours to ensure elongated separate grains.', tip: 'Proper soaking prevents sticky clumped grains.' },
      { stepNum: 2, title: 'Ghee Spices & Paneer', instruction: 'Sauté whole spices, paneer cubes, and garden vegetables in desi ghee.', tip: 'Lightly golden paneer adds rich protein bite.' },
      { stepNum: 3, title: 'Saffron Water Pour', instruction: 'Pour boiling saffron water and cover with heavy lid on low flame.', tip: 'Saffron imparts royal golden color and aroma.' },
      { stepNum: 4, title: 'Dum Rest & Fluff', instruction: 'Rest covered for 10 minutes before fluffing.', tip: 'Each grain remains distinct and aromatic.' }
    ],
    healthBenefit: 'High dietary fiber keeps postprandial glucose levels flat while delivering high magnesium and B-vitamins.',
    proTip: 'Place a flat tawa under your cooking vessel for the last 10 minutes of cooking for perfect dum without burning the bottom.'
  }
];

export const TOTAL_RECIPES_COUNT = RECIPES_DATA.length;

