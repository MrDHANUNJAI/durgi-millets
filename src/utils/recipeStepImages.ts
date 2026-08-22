// Authentic High-Resolution Photographic Assets for Every Recipe Step
export const RECIPE_STEP_IMAGES = {
  soaking: '/src/assets/images/recipe_step_soaking_1787420633440.jpg',
  grinding: '/src/assets/images/recipe_step_grinding_1787420651118.jpg',
  dosa: '/src/assets/images/recipe_step_dosa_1787420668020.jpg',
  malt: '/src/assets/images/recipe_step_malt_1787420684408.jpg',
  shake: '/src/assets/images/recipe_step_shake_1787420707624.jpg',
  rice: '/src/assets/images/recipe_step_rice_1787420726368.jpg',
  tadka: '/src/assets/images/recipe_step_tadka_1787420743548.jpg',
  dough: '/src/assets/images/recipe_step_dough_1787420762251.jpg'
};

/**
 * Returns an authentic photo image for any cooking recipe step based on step context and recipe details.
 */
export function getRecipeStepImage(
  stepInstruction: string,
  stepTitle?: string,
  recipeCategory?: string,
  stepIndex: number = 0
): string {
  const text = `${stepTitle || ''} ${stepInstruction}`.toLowerCase();

  // 1. Dough, kneading, flatbread, rotte, bhakri, shaping
  if (
    text.includes('dough') ||
    text.includes('knead') ||
    text.includes('rotte') ||
    text.includes('roti') ||
    text.includes('bhakri') ||
    text.includes('patting') ||
    text.includes('roll') ||
    text.includes('shape') ||
    text.includes('balls')
  ) {
    return RECIPE_STEP_IMAGES.dough;
  }

  // 2. Tempering, tadka, mustard, cumin, curry leaves, sautéing, spices
  if (
    text.includes('temper') ||
    text.includes('tadka') ||
    text.includes('mustard') ||
    text.includes('curry leave') ||
    text.includes('cumin') ||
    text.includes('sauté') ||
    text.includes('saute') ||
    text.includes('ghee fry') ||
    text.includes('seasoning')
  ) {
    return RECIPE_STEP_IMAGES.tadka;
  }

  // 3. Tawa roasting, dosa, pancake, cheela, crisping, pan fry
  if (
    text.includes('tawa') ||
    text.includes('dosa') ||
    text.includes('cheela') ||
    text.includes('crisp') ||
    text.includes('roast on') ||
    text.includes('spread thin') ||
    text.includes('spiral') ||
    text.includes('golden brown')
  ) {
    return RECIPE_STEP_IMAGES.dosa;
  }

  // 4. Steaming, rice, pressure cooker, khichdi, pulao, biryani, pongal, fluff
  if (
    text.includes('cooker') ||
    text.includes('whistle') ||
    text.includes('steam') ||
    text.includes('fluff') ||
    text.includes('khichdi') ||
    text.includes('pulao') ||
    text.includes('biryani') ||
    text.includes('table rice') ||
    text.includes('simmer 12-14') ||
    text.includes('pressure cook')
  ) {
    return RECIPE_STEP_IMAGES.rice;
  }

  // 5. Milkshake, smoothie, cold blend, frothing, chilled drink
  if (
    text.includes('shake') ||
    text.includes('smoothie') ||
    text.includes('chilled') ||
    text.includes('froth') ||
    text.includes('blend on high') ||
    text.includes('tall glass') ||
    text.includes('banana') ||
    text.includes('dates')
  ) {
    return RECIPE_STEP_IMAGES.shake;
  }

  // 6. Malt, porridge, java, ambali, boiling liquid, simmering slurry
  if (
    text.includes('malt') ||
    text.includes('porridge') ||
    text.includes('java') ||
    text.includes('ambali') ||
    text.includes('boil') ||
    text.includes('simmer') ||
    text.includes('slurry') ||
    text.includes('glossy') ||
    text.includes('jaggery')
  ) {
    return RECIPE_STEP_IMAGES.malt;
  }

  // 7. Grinding, mixer, blender, batter, fermentation, fine paste
  if (
    text.includes('grind') ||
    text.includes('mixer') ||
    text.includes('blender') ||
    text.includes('batter') ||
    text.includes('ferment') ||
    text.includes('paste') ||
    text.includes('smooth')
  ) {
    return RECIPE_STEP_IMAGES.grinding;
  }

  // 8. Soaking, washing, rinsing grains, measuring water
  if (
    text.includes('soak') ||
    text.includes('wash') ||
    text.includes('rinse') ||
    text.includes('water') ||
    text.includes('drain') ||
    stepIndex === 0
  ) {
    return RECIPE_STEP_IMAGES.soaking;
  }

  // Category fallback
  if (recipeCategory === 'Drink') {
    return stepIndex % 2 === 0 ? RECIPE_STEP_IMAGES.malt : RECIPE_STEP_IMAGES.shake;
  }
  if (recipeCategory === 'Breakfast') {
    return stepIndex % 2 === 0 ? RECIPE_STEP_IMAGES.soaking : RECIPE_STEP_IMAGES.dosa;
  }
  if (recipeCategory === 'Lunch') {
    return stepIndex % 2 === 0 ? RECIPE_STEP_IMAGES.rice : RECIPE_STEP_IMAGES.tadka;
  }

  // Index based fallback
  const fallbackList = [
    RECIPE_STEP_IMAGES.soaking,
    RECIPE_STEP_IMAGES.grinding,
    RECIPE_STEP_IMAGES.dosa,
    RECIPE_STEP_IMAGES.rice,
    RECIPE_STEP_IMAGES.tadka,
    RECIPE_STEP_IMAGES.malt
  ];
  return fallbackList[stepIndex % fallbackList.length];
}
