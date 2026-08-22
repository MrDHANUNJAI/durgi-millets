export type SupportedLanguage = 'en' | 'te' | 'ta' | 'kn' | 'hi';

export interface LanguageOption {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' }
];

export interface HowToCookTranslations {
  badge: string;
  pageTitle: string;
  pageSubtitle: string;
  inlineDivisionTitle: string;
  hideDivision: string;
  openDivision: string;
  storyboardMinimizedTitle: string;
  storyboardMinimizedSub: string;
  coreMasterclassesTitle: string;
  coreMasterclassesSub: string;
  openInStoryboard: string;
  loadedInStoryboard: string;
  soakingGuideTitle: string;
  soakingGuideSubtitle: string;
  soakingNote: string;
  tableHeaderVariety: string;
  tableHeaderSoak: string;
  tableHeaderRatio: string;
  tableHeaderCookTime: string;
  tableHeaderBestDishes: string;
  recipeLibraryTitle: string;
  recipeLibraryCount: string;
  searchPlaceholder: string;
  filterAll: string;
  filterDrinks: string;
  filterBreakfast: string;
  filterLunch: string;
  filterSnacks: string;
  filterDesserts: string;
  quickSteps: string;
  collapseSteps: string;
  stepIllustrated: string;
  openInStoryboardBtn: string;
  noRecipesFound: string;
  resetFilterBtn: string;
  bottomBannerTitle: string;
  bottomBannerSubtitle: string;
  bottomBannerBtn: string;
  activeStepLabel: string;
  completePercent: string;
  chefProTip: string;
  actionGuideline: string;
  kitchenTimer: string;
  startTimer: string;
  pauseTimer: string;
  prevStep: string;
  nextStep: string;
  completedRestart: string;
  viewModeStepByStep: string;
  viewModeAllSteps: string;
  ingredientsChecklist: string;
  checkedCount: string;
  farmFreshTitle: string;
  farmFreshDesc: string;
  orderWhatsAppBtn: string;
  preparationTime: string;
  cookingDuration: string;
  portionSize: string;
  healthBenefitLabel: string;
  servingsUnit: string;
}

export const HOW_TO_COOK_I18N: Record<SupportedLanguage, HowToCookTranslations> = {
  en: {
    badge: 'Culinary Masterclasses • 45+ Visual Step Guides',
    pageTitle: 'How to Cook Durgi Millets',
    pageSubtitle: 'Explore step-by-step visual cooking storyboards with photographic guides for every step—from soaking and grinding to crispy tawa roasting, creamy malts, and one-pot comfort meals.',
    inlineDivisionTitle: 'Active Inline Masterclass Division',
    hideDivision: 'Hide Division ▲',
    openDivision: 'Open Storyboard Division ▼',
    storyboardMinimizedTitle: 'Interactive Step-by-Step Storyboard Division is Minimized',
    storyboardMinimizedSub: 'Select any recipe below to open its visual step division.',
    coreMasterclassesTitle: 'Core Cooking Masterclasses',
    coreMasterclassesSub: 'Signature Dishes',
    openInStoryboard: 'Open Division →',
    loadedInStoryboard: 'Loaded in Division ✓',
    soakingGuideTitle: 'Water Ratios & Soaking Timetable',
    soakingGuideSubtitle: 'Universal Ratio Guide',
    soakingNote: '*Soaking activates natural phytases for maximum nutrient bioavailability.',
    tableHeaderVariety: 'Millet Variety',
    tableHeaderSoak: 'Min. Soaking',
    tableHeaderRatio: 'Water Ratio',
    tableHeaderCookTime: 'Cooking Time',
    tableHeaderBestDishes: 'Best Dishes',
    recipeLibraryTitle: '45+ Authentic Millet Recipes',
    recipeLibraryCount: 'Recipe Library',
    searchPlaceholder: 'Search recipe or millet type (e.g. Dosa, Malt, Foxtail)...',
    filterAll: 'All 45+ Recipes',
    filterDrinks: 'Malt & Milkshakes',
    filterBreakfast: 'Dosa & Breakfast',
    filterLunch: 'Rice & Meals',
    filterSnacks: 'Crispy Snacks',
    filterDesserts: 'Traditional Sweets',
    quickSteps: 'Quick Steps',
    collapseSteps: 'Collapse Steps',
    stepIllustrated: 'Illustrated Steps',
    openInStoryboardBtn: 'Open in Storyboard Division',
    noRecipesFound: 'No recipes found matching your search.',
    resetFilterBtn: 'Reset filters to see all 45+ recipes',
    bottomBannerTitle: 'Ready to Cook Authentic Organic Millets?',
    bottomBannerSubtitle: 'Order fresh unpolished millets directly from Telangana farm-gate through Durgi Millets.',
    bottomBannerBtn: 'Explore All 10+ Durgi Products',
    activeStepLabel: 'Active Step',
    completePercent: 'Complete',
    chefProTip: 'Chef Pro-Tip',
    actionGuideline: 'Action Guideline',
    kitchenTimer: 'Kitchen Step Timer',
    startTimer: 'Start',
    pauseTimer: 'Pause Timer',
    prevStep: 'Previous Step',
    nextStep: 'Next Step',
    completedRestart: 'Completed! Restart Walkthrough',
    viewModeStepByStep: 'Step-by-Step',
    viewModeAllSteps: 'All Steps',
    ingredientsChecklist: 'Required Ingredients Checklist',
    checkedCount: 'checked',
    farmFreshTitle: 'Need fresh organic millets?',
    farmFreshDesc: 'Cook authentic dishes with 100% pesticide-free, unpolished millets sourced directly from organic Telangana farmers.',
    orderWhatsAppBtn: 'Order Ingredients on WhatsApp',
    preparationTime: 'Preparation',
    cookingDuration: 'Cooking Duration',
    portionSize: 'Portion Size',
    healthBenefitLabel: 'Health Benefit',
    servingsUnit: 'Servings'
  },
  te: {
    badge: 'వంటల మాస్టర్‌క్లాస్ • 45+ ఫోటో దశల గైడ్‌లు',
    pageTitle: 'దుర్గి మిల్లెట్స్ ఎలా వండాలి (కుకింగ్ గైడ్)',
    pageSubtitle: 'నానబెట్టడం, రుబ్బడం నుండి పెనంపై క్రిస్పీ దోశల వరకు, రుచికరమైన మాల్ట్ & అన్నం వండే వరకు ప్రతి దశనూ ఫోటోలతో స్పష్టంగా నేర్చుకోండి.',
    inlineDivisionTitle: 'ప్రత్యక్ష కుకింగ్ స్టోరీబోర్డ్ విభాగం',
    hideDivision: 'విభాగాన్ని మూసివేయి ▲',
    openDivision: 'స్టోరీబోర్డ్ విభాగాన్ని తెరవండి ▼',
    storyboardMinimizedTitle: 'స్టోరీబోర్డ్ విభాగం కనిష్టించబడింది',
    storyboardMinimizedSub: 'ఏదైనా వంటకాన్ని ఎంచుకుని ఫోటోలతో కూడిన దశల వారీ గైడ్ చూడండి.',
    coreMasterclassesTitle: 'ప్రధాన సిగ్నేచర్ వంటకాలు',
    coreMasterclassesSub: 'సిగ్నేచర్ డిషెస్',
    openInStoryboard: 'విభాగంలో చూడండి →',
    loadedInStoryboard: 'విభాగంలో సిద్ధంగా ఉంది ✓',
    soakingGuideTitle: 'నీటి కొలతలు & నానబెట్టే సమయ పట్టిక',
    soakingGuideSubtitle: 'సార్వత్రిక కొలతల గైడ్',
    soakingNote: '*నానబెట్టడం వల్ల సహజ పోషకాలు సులభంగా జీర్ణమవుతాయి.',
    tableHeaderVariety: 'చిరుధాన్యాల రకం',
    tableHeaderSoak: 'కనీస నానబెట్టే సమయం',
    tableHeaderRatio: 'నీటి నిష్పత్తి',
    tableHeaderCookTime: 'వండే సమయం',
    tableHeaderBestDishes: 'అనువైన వంటకాలు',
    recipeLibraryTitle: '45+ సంప్రదాయ మిల్లెట్ వంటకాలు',
    recipeLibraryCount: 'వంటకాల నిధి',
    searchPlaceholder: 'వంటకం లేదా మిల్లెట్ పేరు వెతకండి (ఉదా: దోశ, మాల్ట్, కొర్రలు)...',
    filterAll: 'అన్ని 45+ వంటకాలు',
    filterDrinks: 'మాల్ట్ & షేక్స్',
    filterBreakfast: 'దోశ & అల్పాహారం',
    filterLunch: 'అన్నం & భోజనం',
    filterSnacks: 'క్రిస్పీ స్నాక్స్',
    filterDesserts: 'సంప్రదాయ స్వీట్స్',
    quickSteps: 'దశలు చూడండి',
    collapseSteps: 'దశలను దాచు',
    stepIllustrated: 'దశల ఫోటోలు',
    openInStoryboardBtn: 'స్టోరీబోర్డ్ విభాగంలో తెరవండి',
    noRecipesFound: 'మీ శోధనకు తగిన వంటకాలు దొరకలేదు.',
    resetFilterBtn: 'అన్ని 45+ వంటకాలను చూడటానికి ఫిల్టర్లను రీసెట్ చేయండి',
    bottomBannerTitle: 'స్వచ్ఛమైన ఆర్గానిక్ మిల్లెట్లను వండడానికి సిద్ధమా?',
    bottomBannerSubtitle: 'తెలంగాణ రైతుల నుండి నేరుగా పాలిష్ చేయని సహజ చిరుధాన్యాలను ఆర్డర్ చేయండి.',
    bottomBannerBtn: 'అన్ని 10+ దుర్గి ఉత్పత్తులను చూడండి',
    activeStepLabel: 'ప్రస్తుత దశ',
    completePercent: 'పూర్తయింది',
    chefProTip: 'చెఫ్ అమూల్యమైన చిట్కా',
    actionGuideline: 'వంట మార్గదర్శకం',
    kitchenTimer: 'కిచెన్ స్టెప్ టైమర్',
    startTimer: 'ప్రారంభించు',
    pauseTimer: 'ఆపండి',
    prevStep: 'మునుపటి దశ',
    nextStep: 'తదుపరి దశ',
    completedRestart: 'పూర్తయింది! మళ్లీ ప్రారంభించండి',
    viewModeStepByStep: 'దశల వారీగా',
    viewModeAllSteps: 'అన్ని దశలు',
    ingredientsChecklist: 'కావలసిన పదార్థాల చెక్‌లిస్ట్',
    checkedCount: 'ఎంచుకున్నారు',
    farmFreshTitle: 'తాజా ఆర్గానిక్ మిల్లెట్స్ కావాలా?',
    farmFreshDesc: '100% పురుగుమందులు లేని, పాలిష్ చేయని స్వచ్ఛమైన చిరుధాన్యాలతో ఆరోగ్యకరమైన వంటకాలు చేయండి.',
    orderWhatsAppBtn: 'వాట్సాప్‌లో పదార్థాలను ఆర్డర్ చేయండి',
    preparationTime: 'సిద్ధం చేసే సమయం',
    cookingDuration: 'వండే సమయం',
    portionSize: 'వ్యక్తుల సంఖ్య',
    healthBenefitLabel: 'ఆరోగ్య ప్రయోజనం',
    servingsUnit: 'మందికి'
  },
  ta: {
    badge: 'சமையல் கலை • 45+ புகைப்பட படிகள் வழிகாட்டி',
    pageTitle: 'துர்கி சிறுதானியங்களை எப்படி சமைப்பது?',
    pageSubtitle: 'ஊறவைத்தல், அரைத்தல் முதல் மொறுமொறு தோசை, ஆரோக்கிய மால்ட் மற்றும் சுவையான சாதம் வரை ஒவ்வொரு படியையும் படங்களுடன் கற்றுக்கொள்ளுங்கள்.',
    inlineDivisionTitle: 'நேரடி சமையல் வழிகாட்டி பிரிவு',
    hideDivision: 'பிரிவை மறைக்கவும் ▲',
    openDivision: 'வழிகாட்டி பிரிவை திறக்கவும் ▼',
    storyboardMinimizedTitle: 'வழிகாட்டி பிரிவு சுருக்கப்பட்டுள்ளது',
    storyboardMinimizedSub: 'கீழே உள்ள எந்த செய்முறையையும் தேர்ந்தெடுத்து படங்களுடன் கூடிய வழிகாட்டியைப் பார்க்கவும்.',
    coreMasterclassesTitle: 'முக்கிய சிறப்பு சமையல் குறிப்புகள்',
    coreMasterclassesSub: 'சிறப்பு உணவுகள்',
    openInStoryboard: 'பிரிவில் திறக்கவும் →',
    loadedInStoryboard: 'பிரிவில் ஏற்றப்பட்டது ✓',
    soakingGuideTitle: 'தண்ணீர் அளவு & ஊறவைக்கும் நேர அட்டவணை',
    soakingGuideSubtitle: 'பொதுவான விகித வழிகாட்டி',
    soakingNote: '*ஊறவைப்பது ஊட்டச்சத்துக்களை எளிதில் கிரகிக்க உதவுகிறது.',
    tableHeaderVariety: 'சிறுதானிய வகை',
    tableHeaderSoak: 'குறைந்தபட்ச ஊறவைக்கும் நேரம்',
    tableHeaderRatio: 'தண்ணீர் விகிதம்',
    tableHeaderCookTime: 'சமைக்கும் நேரம்',
    tableHeaderBestDishes: 'சிறந்த உணவுகள்',
    recipeLibraryTitle: '45+ பாரம்பரிய சிறுதானிய உணவுகள்',
    recipeLibraryCount: 'செய்முறை நூலகம்',
    searchPlaceholder: 'செய்முறை அல்லது தானிய பெயரைத் தேடுங்கள் (எ.கா: தோசை, மால்ட், தினை)...',
    filterAll: 'அனைத்து 45+ உணவுகள்',
    filterDrinks: 'மால்ட் & பானங்கள்',
    filterBreakfast: 'தோசை & காலை உணவு',
    filterLunch: 'சாதம் & மதிய உணவு',
    filterSnacks: 'மொறுமொறு சிற்றுண்டி',
    filterDesserts: 'பாரம்பரிய இனிப்புகள்',
    quickSteps: 'படிகள் காண்க',
    collapseSteps: 'படிகளை மறை',
    stepIllustrated: 'விளக்கப்பட படிகள்',
    openInStoryboardBtn: 'வழிகாட்டி பிரிவில் திறக்கவும்',
    noRecipesFound: 'நீங்கள் தேடிய செய்முறை எதுவும் கிடைக்கவில்லை.',
    resetFilterBtn: 'அனைத்து உணவுகளையும் பார்க்க மீட்டமைக்கவும்',
    bottomBannerTitle: 'சுத்தமான ஆர்கானிக் சிறுதானியங்களை சமைக்க தயாரா?',
    bottomBannerSubtitle: 'தெலுங்கானா விவசாயிகளிடமிருந்து நேரடியாக பாலீஷ் செய்யப்படாத இயற்கை தானியங்களை ஆர்டர் செய்யுங்கள்.',
    bottomBannerBtn: 'அனைத்து துர்கி தயாரிப்புகளையும் காண்க',
    activeStepLabel: 'செயலில் உள்ள படி',
    completePercent: 'முடிந்தது',
    chefProTip: 'செஃப் சிறப்பு குறிப்பு',
    actionGuideline: 'சமையல் வழிகாட்டுதல்',
    kitchenTimer: 'சமையலறை டைமர்',
    startTimer: 'தொடங்கு',
    pauseTimer: 'நிறுத்து',
    prevStep: 'முந்தைய படி',
    nextStep: 'அடுத்த படி',
    completedRestart: 'முடிந்தது! மீண்டும் தொடங்குங்கள்',
    viewModeStepByStep: 'படி படியாக',
    viewModeAllSteps: 'அனைத்து படிகள்',
    ingredientsChecklist: 'தேவையான பொருட்கள் பட்டியல்',
    checkedCount: 'தேர்ந்தெடுக்கப்பட்டது',
    farmFreshTitle: 'புதிய ஆர்கானிக் தானியங்கள் தேவையா?',
    farmFreshDesc: '100% பூச்சிக்கொல்லி இல்லாத, பாலீஷ் செய்யப்படாத தூய சிறுதானியங்களுடன் சமையுங்கள்.',
    orderWhatsAppBtn: 'வாட்ஸ்அப்பில் ஆர்டர் செய்யுங்கள்',
    preparationTime: 'தயாரிப்பு நேரம்',
    cookingDuration: 'சமைக்கும் நேரம்',
    portionSize: 'பரிமாறும் அளவு',
    healthBenefitLabel: 'ஆரோக்கிய நன்மை',
    servingsUnit: 'நபர்கள்'
  },
  kn: {
    badge: 'ಅಡುಗೆ ಮಾಸ್ಟರ್‌ಕ್ಲಾಸ್ • 45+ ಫೋಟೋ ಹಂತಗಳ ಗೈಡ್',
    pageTitle: 'ದುರ್ಗಿ ಸಿರಿಧಾನ್ಯಗಳನ್ನು ಹೇಗೆ ಬೇಯಿಸುವುದು?',
    pageSubtitle: 'ನೆನೆಸುವುದು, ರುಬ್ಬುವುದರಿಂದ ಹಿಡಿದು ಗರಿಗರಿಯಾದ ದೋಸೆ, ಪೌಷ್ಟಿಕ ಮಾಲ್ಟ್ ಹಾಗೂ ರುಚಿಕರ ಊಟದವರೆಗೂ ಪ್ರತಿಯೊಂದು ಹಂತವನ್ನು ಫೋಟೋಗಳೊಂದಿಗೆ ಸುಲಭವಾಗಿ ಕಲಿಯಿರಿ.',
    inlineDivisionTitle: 'ಲೈವ್ ಅಡುಗೆ ಸ್ಟೋರಿಬೋರ್ಡ್ ವಿಭಾಗ',
    hideDivision: 'ವಿಭಾಗವನ್ನು ಮರೆಮಾಡಿ ▲',
    openDivision: 'ಸ್ಟೋರಿಬೋರ್ಡ್ ತೆರೆಯಿರಿ ▼',
    storyboardMinimizedTitle: 'ಸ್ಟೋರಿಬೋರ್ಡ್ ವಿಭಾಗವನ್ನು ಮರೆಮಾಡಲಾಗಿದೆ',
    storyboardMinimizedSub: 'ಫೋಟೋ ಸಹಿತ ಹಂತ ಹಂತದ ಗೈಡ್ ನೋಡಲು ಕೆಳಗಿನ ಯಾವುದೇ ರೆಸಿಪಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    coreMasterclassesTitle: 'ಪ್ರಮುಖ ಸಿಗ್ನೇಚರ್ ರೆಸಿಪಿಗಳು',
    coreMasterclassesSub: 'ಸಿಗ್ನೇಚರ್ ಖಾದ್ಯಗಳು',
    openInStoryboard: 'ವಿಭಾಗದಲ್ಲಿ ನೋಡಿ →',
    loadedInStoryboard: 'ವಿಭಾಗದಲ್ಲಿ ಲೋಡ್ ಆಗಿದೆ ✓',
    soakingGuideTitle: 'ನೀರಿನ ಪ್ರಮಾಣ & ನೆನೆಸುವ ಸಮಯದ ಪಟ್ಟಿ',
    soakingGuideSubtitle: 'ಸಾರ್ವತ್ರಿಕ ಪ್ರಮಾಣ ಗೈಡ್',
    soakingNote: '*ನೆನೆಸುವುದರಿಂದ ನೈಸರ್ಗಿಕ ಪೋಷಕಾಂಶಗಳು ದೇಹಕ್ಕೆ ಸುಲಭವಾಗಿ ಸಿಗುತ್ತವೆ.',
    tableHeaderVariety: 'ಸಿರಿಧಾನ್ಯದ ವಿಧ',
    tableHeaderSoak: 'ಕನಿಷ್ಠ ನೆನೆಸುವ ಸಮಯ',
    tableHeaderRatio: 'ನೀರಿನ ಅನುಪಾತ',
    tableHeaderCookTime: 'ಬೇಯಿಸುವ ಸಮಯ',
    tableHeaderBestDishes: 'ಉತ್ತಮ ಖಾದ್ಯಗಳು',
    recipeLibraryTitle: '45+ ಸಾಂಪ್ರದಾಯಿಕ ಸಿರಿಧಾನ್ಯ ರೆಸಿಪಿಗಳು',
    recipeLibraryCount: 'ರೆಸಿಪಿ ಲೈಬ್ರರಿ',
    searchPlaceholder: 'ರೆಸಿಪಿ ಅಥವಾ ಸಿರಿಧಾನ್ಯದ ಹೆಸರು ಹುಡುಕಿ (ಉದಾ: ದೋಸೆ, ಮಾಲ್ಟ್, ನವಣೆ)...',
    filterAll: 'ಎಲ್ಲಾ 45+ ರೆಸಿಪಿಗಳು',
    filterDrinks: 'ಮಾಲ್ಟ್ & ಶೇಕ್ಸ್',
    filterBreakfast: 'ದೋಸೆ & ತಿಂಡಿಗಳು',
    filterLunch: 'ಅನ್ನ & ಊಟದ ಖಾದ್ಯಗಳು',
    filterSnacks: 'ಗರಿಗರಿ ಸ್ನ್ಯಾಕ್ಸ್',
    filterDesserts: 'ಸಾಂಪ್ರದಾಯಿಕ ಸಿಹಿಗಳು',
    quickSteps: 'ಹಂತಗಳನ್ನು ನೋಡಿ',
    collapseSteps: 'ಹಂತಗಳನ್ನು ಮುಚ್ಚಿ',
    stepIllustrated: 'ವಿವರಿಸಿದ ಹಂತಗಳು',
    openInStoryboardBtn: 'ಸ್ಟೋರಿಬೋರ್ಡ್ ವಿಭಾಗದಲ್ಲಿ ತೆರೆಯಿರಿ',
    noRecipesFound: 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ತಕ್ಕ ರೆಸಿಪಿಗಳು ಸಿಗಲಿಲ್ಲ.',
    resetFilterBtn: 'ಎಲ್ಲಾ 45+ ರೆಸಿಪಿಗಳನ್ನು ನೋಡಲು ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ',
    bottomBannerTitle: 'ಶುದ್ಧ ಆರ್ಗ್ಯಾನಿಕ್ ಸಿರಿಧಾನ್ಯಗಳನ್ನು ಬೇಯಿಸಲು ಸಿದ್ಧರೇ?',
    bottomBannerSubtitle: 'ತೆಲಂಗಾಣದ ರೈತರಿಂದ ನೇರವಾಗಿ ಪಾಲಿಶ್ ರಹಿತ ಶುದ್ಧ ಸಿರಿಧಾನ್ಯಗಳನ್ನು ಆರ್ಡರ್ ಮಾಡಿ.',
    bottomBannerBtn: 'ಎಲ್ಲಾ 10+ ದುರ್ಗಿ ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಿ',
    activeStepLabel: 'ಪ್ರಸ್ತುತ ಹಂತ',
    completePercent: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
    chefProTip: 'ಶೆಫ್ ಮಹತ್ವದ ಸಲಹೆ',
    actionGuideline: 'ಅಡುಗೆ ಮಾರ್ಗಸೂಚಿ',
    kitchenTimer: 'ಕಿಚನ್ ಸ್ಟೆಪ್ ಟೈಮರ್',
    startTimer: 'ಪ್ರಾರಂಭಿಸಿ',
    pauseTimer: 'ವಿರಾಮಗೊಳಿಸಿ',
    prevStep: 'ಹಿಂದಿನ ಹಂತ',
    nextStep: 'ಮುಂದಿನ ಹಂತ',
    completedRestart: 'ಮುಕ್ತಾಯವಾಯಿತು! ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ',
    viewModeStepByStep: 'ಹಂತ ಹಂತವಾಗಿ',
    viewModeAllSteps: 'ಎಲ್ಲಾ ಹಂತಗಳು',
    ingredientsChecklist: 'ಅಗತ್ಯವಿರುವ ಸಾಮಗ್ರಿಗಳ ಪಟ್ಟಿ',
    checkedCount: 'ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ',
    farmFreshTitle: 'ತಾಜಾ ಆರ್ಗ್ಯಾನಿಕ್ ಸಿರಿಧಾನ್ಯ ಬೇಕೇ?',
    farmFreshDesc: '100% ಕೀಟನಾಶಕ ಮುಕ್ತ, ಪಾಲಿಶ್ ರಹಿತ ನೈಸರ್ಗಿಕ ಧಾನ್ಯಗಳಿಂದ ಆರೋಗ್ಯಕರ ಅಡುಗೆ ಮಾಡಿ.',
    orderWhatsAppBtn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಾಮಗ್ರಿಗಳನ್ನು ಆರ್ಡರ್ ಮಾಡಿ',
    preparationTime: 'ಸಿದ್ಧತಾ ಸಮಯ',
    cookingDuration: 'ಬೇಯಿಸುವ ಸಮಯ',
    portionSize: 'ಪ್ರಮಾಣ',
    healthBenefitLabel: 'ಆರೋಗ್ಯ ಪ್ರಯೋಜನ',
    servingsUnit: 'ಜನರಿಗೆ'
  },
  hi: {
    badge: 'पाक कला मास्टरक्लास • 45+ सचित्र चरण गाइड',
    pageTitle: 'दुर्गी मिलेट्स कैसे पकाएं? (कुकरी गाइड)',
    pageSubtitle: 'भिगोने, पीसने से लेकर कुरकुरा डोसा, पौष्टिक माल्ट और स्वादिष्ट पौष्टिक भोजन बनाने के हर चरण को तस्वीरों के साथ आसानी से सीखें।',
    inlineDivisionTitle: 'लाइव कुकिंग स्टोरीबोर्ड अनुभाग',
    hideDivision: 'अनुभाग छुपाएं ▲',
    openDivision: 'स्टोरीबोर्ड अनुभाग खोलें ▼',
    storyboardMinimizedTitle: 'स्टोरीबोर्ड अनुभाग छोटा किया गया है',
    storyboardMinimizedSub: 'तस्वीरों के साथ चरण-दर-चरण गाइड देखने के लिए नीचे कोई भी रेसिपी चुनें।',
    coreMasterclassesTitle: 'प्रमुख सिग्नेचर रेसिपीज',
    coreMasterclassesSub: 'सिग्नेचर डिशेज',
    openInStoryboard: 'अनुभाग में देखें →',
    loadedInStoryboard: 'अनुभाग में लोड किया गया ✓',
    soakingGuideTitle: 'पानी का अनुपात और भिगोने की समय सारणी',
    soakingGuideSubtitle: 'सार्वभौमिक अनुपात गाइड',
    soakingNote: '*भिगोने से प्राकृतिक पोषक तत्व आसानी से पचते हैं।',
    tableHeaderVariety: 'मिलेट का प्रकार',
    tableHeaderSoak: 'न्यूनतम भिगोने का समय',
    tableHeaderRatio: 'पानी का अनुपात',
    tableHeaderCookTime: 'पकाने का समय',
    tableHeaderBestDishes: 'सर्वोत्तम व्यंजन',
    recipeLibraryTitle: '45+ प्रामाणिक मिलेट रेसिपीज',
    recipeLibraryCount: 'रेसिपी लाइब्रेरी',
    searchPlaceholder: 'रेसिपी या मिलेट का नाम खोजें (उदा: डोसा, माल्ट, फॉक्सटेल)...',
    filterAll: 'सभी 45+ रेसिपीज',
    filterDrinks: 'माल्ट और शेक्स',
    filterBreakfast: 'डोसा और नाश्ता',
    filterLunch: 'चावल और मुख्य भोजन',
    filterSnacks: 'कुरकुरे स्नैक्स',
    filterDesserts: 'पारंपरिक मिठाइयाँ',
    quickSteps: 'चरण देखें',
    collapseSteps: 'चरण छुपाएं',
    stepIllustrated: 'सचित्र चरण',
    openInStoryboardBtn: 'स्टोरीबोर्ड अनुभाग में खोलें',
    noRecipesFound: 'आपकी खोज के अनुसार कोई रेसिपी नहीं मिली।',
    resetFilterBtn: 'सभी 45+ रेसिपी देखने के लिए फ़िल्टर रीसेट करें',
    bottomBannerTitle: 'शुद्ध ऑर्गेनिक मिलेट्स पकाने के लिए तैयार हैं?',
    bottomBannerSubtitle: 'तेलंगाना के किसानों से सीधे बिना पॉलिश किए प्राकृतिक मिलेट्स ऑर्डर करें।',
    bottomBannerBtn: 'सभी 10+ दुर्गी उत्पाद देखें',
    activeStepLabel: 'सक्रिय चरण',
    completePercent: 'पूर्ण',
    chefProTip: 'शेफ प्रो-टिप',
    actionGuideline: 'पकाने के निर्देश',
    kitchenTimer: 'किचन स्टेप टाइमर',
    startTimer: 'शुरू करें',
    pauseTimer: 'रोकें',
    prevStep: 'पिछला चरण',
    nextStep: 'अगला चरण',
    completedRestart: 'पूर्ण हुआ! पुनः प्रारंभ करें',
    viewModeStepByStep: 'चरण-दर-चरण',
    viewModeAllSteps: 'सभी चरण',
    ingredientsChecklist: 'आवश्यक सामग्री चेकलिस्ट',
    checkedCount: 'चुना गया',
    farmFreshTitle: 'ताजा ऑर्गेनिक मिलेट्स चाहिए?',
    farmFreshDesc: '100% कीटनाशक मुक्त, अनपॉलिश्ड मिलेट्स से पौष्टिक और स्वादिष्ट भोजन बनाएं।',
    orderWhatsAppBtn: 'व्हाट्सएप पर सामग्री ऑर्डर करें',
    preparationTime: 'तैयारी का समय',
    cookingDuration: 'पकाने का समय',
    portionSize: 'मात्रा',
    healthBenefitLabel: 'स्वास्थ्य लाभ',
    servingsUnit: 'लोगों के लिए'
  }
};

/**
 * Multilingual grain & dish names for Soaking Table
 */
export const SOAKING_DATA_I18N: Record<SupportedLanguage, Array<{
  name: string;
  soakTime: string;
  waterRatio: string;
  cookTime: string;
  bestFor: string;
}>> = {
  en: [
    { name: 'Foxtail Millet (Korralu / Kangni)', soakTime: '1 - 2 Hours', waterRatio: '1 : 2.5', cookTime: '12 - 15 Mins', bestFor: 'Dosa, Upma, Pulao, Curd Rice' },
    { name: 'Barnyard Millet (Udalu / Sanwa)', soakTime: '2 - 3 Hours', waterRatio: '1 : 2.5', cookTime: '12 - 14 Mins', bestFor: 'Khichdi, Porridge, Soft Rice, Idli' },
    { name: 'Browntop Millet (Andu Korralu / Hari Kangni)', soakTime: '3 - 4 Hours', waterRatio: '1 : 3.0', cookTime: '15 - 18 Mins', bestFor: 'Table Rice, Salads, Pulao, Kashayam' },
    { name: 'Little Millet (Samulu / Kutki)', soakTime: '1 Hour', waterRatio: '1 : 2.0', cookTime: '10 - 12 Mins', bestFor: 'Dosa, Lemon Rice, Pongal, Kheer' },
    { name: 'Kodo Millet (Arikelu / Kodra)', soakTime: '2 - 3 Hours', waterRatio: '1 : 2.5', cookTime: '14 - 16 Mins', bestFor: 'Crispy Dosa, Biryani, Pongal, Poha' },
    { name: 'Finger Millet (Ragulu / Ragi / Mandua)', soakTime: 'Powder Form', waterRatio: '1 : 3.5 (Liquid)', cookTime: '6 - 8 Mins', bestFor: 'Ragi Malt, Ambali, Ragi Mudde, Halwa' },
    { name: 'Pearl Millet (Sajjalu / Bajra)', soakTime: 'Hot Water Knead', waterRatio: '1 : 1.5 (Boil)', cookTime: '8 - 10 Mins', bestFor: 'Sajja Rotte, Ambali, Vada, Thepla' },
    { name: 'White Jowar (Jonnalu / Sorghum)', soakTime: 'Hot Water Knead', waterRatio: '1 : 2.0 (Rava)', cookTime: '10 - 15 Mins', bestFor: 'Jowar Bhakri, Upma, Sankati' },
    { name: 'Durgi Sprouted Health Mix', soakTime: 'Instant Slurry', waterRatio: '1 : 4.0 (Milk/Water)', cookTime: '3 - 4 Mins', bestFor: 'Health Malt, Milkshake, Porridge' }
  ],
  te: [
    { name: 'కొర్రలు (Foxtail Millet)', soakTime: '1 - 2 గంటలు', waterRatio: '1 : 2.5', cookTime: '12 - 15 నిమిషాలు', bestFor: 'దోశ, ఉప్మా, పులావ్, దద్దోజనం' },
    { name: 'ఊదలు (Barnyard Millet)', soakTime: '2 - 3 గంటలు', waterRatio: '1 : 2.5', cookTime: '12 - 14 నిమిషాలు', bestFor: 'కిచిడీ, జావ, మెత్తటి అన్నం, ఇడ్లీ' },
    { name: 'అండుకొర్రలు (Browntop Millet)', soakTime: '3 - 4 గంటలు', waterRatio: '1 : 3.0', cookTime: '15 - 18 నిమిషాలు', bestFor: 'రోజూ తినే అన్నం, సలాడ్స్, పులావ్' },
    { name: 'సామలు (Little Millet)', soakTime: '1 గంట', waterRatio: '1 : 2.0', cookTime: '10 - 12 నిమిషాలు', bestFor: 'దోశ, నిమ్మకాయ అన్నం, పొంగల్, పాయసం' },
    { name: 'అరికెలు (Kodo Millet)', soakTime: '2 - 3 గంటలు', waterRatio: '1 : 2.5', cookTime: '14 - 16 నిమిషాలు', bestFor: 'క్రిస్పీ దోశ, బిర్యానీ, పొంగల్, పోహా' },
    { name: 'రాగులు / తైదలు (Finger Millet)', soakTime: 'పిండి రూపం', waterRatio: '1 : 3.5 (ద్రవం)', cookTime: '6 - 8 నిమిషాలు', bestFor: 'రాగి మాల్ట్, అంబలి, రాగి ముద్ద, హల్వా' },
    { name: 'సజ్జలు (Pearl Millet / Bajra)', soakTime: 'వేడి నీటితో కలపాలి', waterRatio: '1 : 1.5 (ఉడకబెట్టడం)', cookTime: '8 - 10 నిమిషాలు', bestFor: 'సజ్జ రొట్టె, అంబలి, వడలు, తేప్లా' },
    { name: 'తెల్ల జొన్నలు (White Jowar)', soakTime: 'వేడి నీటితో కలపాలి', waterRatio: '1 : 2.0 (రవ్వ)', cookTime: '10 - 15 నిమిషాలు', bestFor: 'జొన్న రొట్టె, ఉప్మా, సంకటి' },
    { name: 'దుర్గి మొలకెత్తిన హెల్త్ మిక్స్', soakTime: 'తక్షణ మిశ్రమం', waterRatio: '1 : 4.0 (పాలు/నీరు)', cookTime: '3 - 4 నిమిషాలు', bestFor: 'హెల్త్ మాల్ట్, మిల్క్‌షేక్, జావ' }
  ],
  ta: [
    { name: 'தினை (Foxtail Millet)', soakTime: '1 - 2 மணி நேரம்', waterRatio: '1 : 2.5', cookTime: '12 - 15 நிமிடங்கள்', bestFor: 'தோசை, உப்புமா, புலாவ், தயிர் சாதம்' },
    { name: 'குதிரைவாலி (Barnyard Millet)', soakTime: '2 - 3 மணி நேரம்', waterRatio: '1 : 2.5', cookTime: '12 - 14 நிமிடங்கள்', bestFor: 'கிச்சடி, கஞ்சி, மென்மையான சாதம், இட்லி' },
    { name: 'பழுப்பு தினை (Browntop Millet)', soakTime: '3 - 4 மணி நேரம்', waterRatio: '1 : 3.0', cookTime: '15 - 18 நிமிடங்கள்', bestFor: 'சாதம், சாலட், புலாவ், கஷாயம்' },
    { name: 'சாமை (Little Millet)', soakTime: '1 மணி நேரம்', waterRatio: '1 : 2.0', cookTime: '10 - 12 நிமிடங்கள்', bestFor: 'தோசை, எலுமிச்சை சாதம், பொங்கல், பாயாசம்' },
    { name: 'வரகு (Kodo Millet)', soakTime: '2 - 3 மணி நேரம்', waterRatio: '1 : 2.5', cookTime: '14 - 16 நிமிடங்கள்', bestFor: 'மொறுமொறு தோசை, பிரியாணி, பொங்கல்' },
    { name: 'கேழ்வரகு / ராகி (Finger Millet)', soakTime: 'மாவு வடிவம்', waterRatio: '1 : 3.5 (திரவம்)', cookTime: '6 - 8 நிமிடங்கள்', bestFor: 'ராகி மால்ட், கூழ், ராகி களி, அல்வா' },
    { name: 'கம்பு (Pearl Millet / Bajra)', soakTime: 'சுடுநீரில் பிசையவும்', waterRatio: '1 : 1.5 (வேகவைக்க)', cookTime: '8 - 10 நிமிடங்கள்', bestFor: 'கம்பங்கூழ், கம்பு ரொட்டி, வடை' },
    { name: 'சோளம் (White Jowar)', soakTime: 'சுடுநீரில் பிசையவும்', waterRatio: '1 : 2.0 (ரவை)', cookTime: '10 - 15 நிமிடங்கள்', bestFor: 'சோள ரொட்டி, உப்புமா, களி' },
    { name: 'துர்கி முளைகட்டிய சத்து மாவு', soakTime: 'உடனடி கலவை', waterRatio: '1 : 4.0 (பால்/தண்ணீர்)', cookTime: '3 - 4 நிமிடங்கள்', bestFor: 'ஹெல்த் மால்ட், மில்க் ஷேக், கஞ்சி' }
  ],
  kn: [
    { name: 'ನವಣೆ (Foxtail Millet)', soakTime: '1 - 2 ಗಂಟೆ', waterRatio: '1 : 2.5', cookTime: '12 - 15 ನಿಮಿಷ', bestFor: 'ದೋಸೆ, ಉಪ್ಪಿಟ್ಟು, ಪುಲಾವ್, ಮೊಸರನ್ನ' },
    { name: 'ಊದಲು (Barnyard Millet)', soakTime: '2 - 3 ಗಂಟೆ', waterRatio: '1 : 2.5', cookTime: '12 - 14 ನಿಮಿಷ', bestFor: 'ಖಿಚಡಿ, ಗಂಜಿ, ಮೃದು ಅನ್ನ, ಇಡ್ಲಿ' },
    { name: 'ಕಾಡು ಕೊರಲೆ (Browntop Millet)', soakTime: '3 - 4 ಗಂಟೆ', waterRatio: '1 : 3.0', cookTime: '15 - 18 ನಿಮಿಷ', bestFor: 'ಊಟದ ಅನ್ನ, ಸಲಾಡ್, ಪುಲಾವ್' },
    { name: 'ಸಾಮೆ (Little Millet)', soakTime: '1 ಗಂಟೆ', waterRatio: '1 : 2.0', cookTime: '10 - 12 ನಿಮಿಷ', bestFor: 'ದೋಸೆ, ಚಿತ್ರಾನ್ನ, ಪೊಂಗಲ್, ಪಾಯಸ' },
    { name: 'ಹಾರಕ (Kodo Millet)', soakTime: '2 - 3 ಗಂಟೆ', waterRatio: '1 : 2.5', cookTime: '14 - 16 ನಿಮಿಷ', bestFor: 'ಗರಿಗರಿ ದೋಸೆ, ಬಿರಿಯಾನಿ, ಪೊಂಗಲ್, ಅವಲಕ್ಕಿ' },
    { name: 'ರಾಗಿ (Finger Millet)', soakTime: 'ಹಿಟ್ಟಿನ ರೂಪ', waterRatio: '1 : 3.5 (ದ್ರವ)', cookTime: '6 - 8 ನಿಮಿಷ', bestFor: 'ರಾಗಿ ಮಾಲ್ಟ್, ಅಂಬಲಿ, ರಾಗಿ ಮುದ್ದೆ, ಹಲ್ವಾ' },
    { name: 'ಸಜ್ಜೆ (Pearl Millet / Bajra)', soakTime: 'ಬಿಸಿ ನೀರಿನಲ್ಲಿ ಕಲಸಿ', waterRatio: '1 : 1.5 (ಬೇಯಿಸಲು)', cookTime: '8 - 10 ನಿಮಿಷ', bestFor: 'ಸಜ್ಜೆ ರೊಟ್ಟಿ, ಅಂಬಲಿ, ವಡೆ' },
    { name: 'ಬಿಳಿ ಜೋಳ (White Jowar)', soakTime: 'ಬಿಸಿ ನೀರಿನಲ್ಲಿ ಕಲಸಿ', waterRatio: '1 : 2.0 (ರವೆ)', cookTime: '10 - 15 ನಿಮಿಷ', bestFor: 'ಜೋಳದ ರೊಟ್ಟಿ, ಉಪ್ಪಿಟ್ಟು, ನುಚ್ಚು' },
    { name: 'ದುರ್ಗಿ ಮೊಳಕೆಯೊಡೆದ ಹೆಲ್ತ್ ಮಿಕ್ಸ್', soakTime: 'ತಕ್ಷಣದ ಮಿಶ್ರಣ', waterRatio: '1 : 4.0 (ಹಾಲು/ನೀರು)', cookTime: '3 - 4 ನಿಮಿಷ', bestFor: 'ಹೆಲ್ತ್ ಮಾಲ್ಟ್, ಮಿಲ್ಕ್‌ಶೇಕ್, ಗಂಜಿ' }
  ],
  hi: [
    { name: 'कंगनी / काकुन (Foxtail Millet)', soakTime: '1 - 2 घंटे', waterRatio: '1 : 2.5', cookTime: '12 - 15 मिनट', bestFor: 'डोसा, उपमा, पुलाव, कर्ड राइस' },
    { name: 'सांवा / झंगोरा (Barnyard Millet)', soakTime: '2 - 3 घंटे', waterRatio: '1 : 2.5', cookTime: '12 - 14 मिनट', bestFor: 'खिचड़ी, दलिया, चावल, इडली' },
    { name: 'हरी कंगनी (Browntop Millet)', soakTime: '3 - 4 घंटे', waterRatio: '1 : 3.0', cookTime: '15 - 18 मिनट', bestFor: 'चावल, सलाद, पुलाव, काढ़ा' },
    { name: 'कुटकी (Little Millet)', soakTime: '1 घंटा', waterRatio: '1 : 2.0', cookTime: '10 - 12 मिनट', bestFor: 'डोसा, लेमन राइस, पोंगल, खीर' },
    { name: 'कोदरा / कोदो (Kodo Millet)', soakTime: '2 - 3 घंटे', waterRatio: '1 : 2.5', cookTime: '14 - 16 मिनट', bestFor: 'कुरकुरा डोसा, बिरयानी, पोंगल' },
    { name: 'रागी / मडुआ (Finger Millet)', soakTime: 'आटा रूप', waterRatio: '1 : 3.5 (तरल)', cookTime: '6 - 8 मिनट', bestFor: 'रागी माल्ट, अंबली, रागी मुड्डे, हलवा' },
    { name: 'बाजरा (Pearl Millet)', soakTime: 'गर्म पानी से गूंधें', waterRatio: '1 : 1.5 (उबालना)', cookTime: '8 - 10 मिनट', bestFor: 'बाजरे की रोटी, अंबली, वड़ा, थेपला' },
    { name: 'सफेद ज्वार (White Jowar)', soakTime: 'गर्म पानी से गूंधें', waterRatio: '1 : 2.0 (रवा)', cookTime: '10 - 15 मिनट', bestFor: 'ज्वार भाकरी, उपमा, दलिया' },
    { name: 'दुर्गी अंकुरित हेल्थ मिक्स', soakTime: 'त्वरित घोल', waterRatio: '1 : 4.0 (दूध/पानी)', cookTime: '3 - 4 मिनट', bestFor: 'हेल्थ माल्ट, मिल्कशेक, दलिया' }
  ]
};

/**
 * Helper to get localized title and step details for any recipe
 */
export function getLocalizedRecipeContent(
  recipeId: string,
  lang: SupportedLanguage,
  fallbackTitle: string,
  fallbackDesc: string,
  fallbackTelTitle?: string
) {
  if (lang === 'en') {
    return {
      title: fallbackTitle,
      subTitle: fallbackTelTitle || '',
      desc: fallbackDesc,
      description: fallbackDesc
    };
  }

  if (lang === 'te') {
    return {
      title: fallbackTelTitle || fallbackTitle,
      subTitle: fallbackTitle,
      desc: fallbackDesc,
      description: fallbackDesc
    };
  }

  const titlesTamil: Record<string, string> = {
    'multi-millet-crispy-dosa': 'மொறுமொறு பல தானிய தோசை',
    'sprouted-millet-power-milkshake': 'முளைகட்டிய மல்டி மில்லெட் புரோட்டீன் மில்க் ஷேக்',
    'traditional-ragi-malt-java': 'பாரம்பரிய ராகி மால்ட் & குளிர்ச்சியான ராகி கூழ்',
    'durgi-sprouted-multi-millet-malt': 'துர்கி ஸ்ப்ரௌட்டட் மல்டி மில்லெட் ஹெல்த் டிரிங்க்',
    'foxtail-korralu-upma': 'தினை காய்கறி உப்புமா',
    'barnyard-udalu-khichdi': 'குதிரைவாலி பாசிப்பருப்பு கிச்சடி'
  };

  const titlesKannada: Record<string, string> = {
    'multi-millet-crispy-dosa': 'ಗರಿಗರಿಯಾದ ಮಲ್ಟಿ ಸಿರಿಧಾನ್ಯ ದೋಸೆ',
    'sprouted-millet-power-milkshake': 'ಮೊಳಕೆಯೊಡೆದ ಸಿರಿಧಾನ್ಯ ಪ್ರೋಟೀನ್ ಮಿಲ್ಕ್‌ಶೇಕ್',
    'traditional-ragi-malt-java': 'ಸಾಂಪ್ರದಾಯಿಕ ರಾಗಿ ಮಾಲ್ಟ್ & ತಂಪಾದ ರಾಗಿ ಅಂಬಲಿ',
    'durgi-sprouted-multi-millet-malt': 'ದುರ್ಗಿ ಮೊಳಕೆಯೊಡೆದ ಮಲ್ಟಿ ಸಿರಿಧಾನ್ಯ ಹೆಲ್ತ್ ಮಾಲ್ಟ್',
    'foxtail-korralu-upma': 'ನವಣೆ ತರಕಾರಿ ಉಪ್ಪಿಟ್ಟು',
    'barnyard-udalu-khichdi': 'ಊದಲು ಹೆಸರುಬೇಳೆ ಕಿಚಡಿ'
  };

  const titlesHindi: Record<string, string> = {
    'multi-millet-crispy-dosa': 'कुरकुरा मल्टी मिलेट डोसा',
    'sprouted-millet-power-milkshake': 'अंकुरित मल्टी मिलेट हाई-प्रोटीन मिल्कशेक',
    'traditional-ragi-malt-java': 'पारंपरिक रागी माल्ट और शीतल रागी अंबली',
    'durgi-sprouted-multi-millet-malt': 'दुर्गी अंकुरित मल्टी मिलेट हेल्थ ड्रिंक',
    'foxtail-korralu-upma': 'कंगनी (फॉक्सटेल) वेजिटेबल उपमा',
    'barnyard-udalu-khichdi': 'सांवा (बारनयार्ड) मूंग दाल खिचड़ी'
  };

  if (lang === 'ta') {
    return {
      title: titlesTamil[recipeId] || fallbackTitle,
      subTitle: fallbackTitle,
      desc: fallbackDesc,
      description: fallbackDesc
    };
  }

  if (lang === 'kn') {
    return {
      title: titlesKannada[recipeId] || fallbackTitle,
      subTitle: fallbackTitle,
      desc: fallbackDesc,
      description: fallbackDesc
    };
  }

  if (lang === 'hi') {
    return {
      title: titlesHindi[recipeId] || fallbackTitle,
      subTitle: fallbackTitle,
      desc: fallbackDesc,
      description: fallbackDesc
    };
  }

  return {
    title: fallbackTitle,
    subTitle: fallbackTelTitle || '',
    desc: fallbackDesc,
    description: fallbackDesc
  };
}
