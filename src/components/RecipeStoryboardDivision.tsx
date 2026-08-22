import React, { useState, useEffect, useRef } from 'react';
import { Recipe, Product } from '../types';
import { OFFICIAL_PHONE_RAW } from '../data/products';
import { getRecipeStepImage } from '../utils/recipeStepImages';
import { SupportedLanguage, HOW_TO_COOK_I18N, getLocalizedRecipeContent } from '../utils/translations';
import { RecipeOrderModal } from './RecipeOrderModal';
import {
  ChefHat,
  Clock,
  Flame,
  Utensils,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Play,
  Pause,
  RotateCcw,
  ShoppingBag,
  Grid,
  Layers,
  X,
  PackageCheck
} from 'lucide-react';

interface RecipeStoryboardDivisionProps {
  recipe: Recipe;
  onClose?: () => void;
  onSelectAnotherRecipe?: (recipeId: string) => void;
  allRecipes?: Recipe[];
  lang?: SupportedLanguage;
  onAddToCart?: (product: Product, quantity?: number) => void;
  onProceedToCheckout?: () => void;
}

export const RecipeStoryboardDivision: React.FC<RecipeStoryboardDivisionProps> = ({
  recipe,
  onClose,
  onSelectAnotherRecipe,
  allRecipes = [],
  lang = 'en',
  onAddToCart,
  onProceedToCheckout
}) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'walkthrough' | 'all-steps'>('walkthrough');
  const [checkedIngredients, setCheckedIngredients] = useState<{ [key: number]: boolean }>({});
  const [isRecipeOrderModalOpen, setIsRecipeOrderModalOpen] = useState<boolean>(false);
  
  const activeLang: SupportedLanguage = (lang as SupportedLanguage) || 'en';
  const i18n = HOW_TO_COOK_I18N[activeLang] || HOW_TO_COOK_I18N.en;
  const localizedInfo = getLocalizedRecipeContent(recipe.id, activeLang, recipe.title, recipe.description, recipe.teluguTitle);

  // Kitchen Timer State
  const [timerSeconds, setTimerSeconds] = useState<number>(180);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const timerIntervalRef = useRef<any>(null);
  const divisionRef = useRef<HTMLDivElement>(null);

  // Reset step & timer when recipe changes
  useEffect(() => {
    setCurrentStep(0);
    setCheckedIngredients({});
    setIsTimerRunning(false);
    setTimerSeconds(180);

    // Smooth scroll division into view
    if (divisionRef.current) {
      divisionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [recipe.id]);

  // Kitchen Timer Effect
  useEffect(() => {
    if (isTimerRunning) {
      timerIntervalRef.current = setInterval(() => {
        setTimerSeconds(prev => {
          if (prev <= 1) {
            clearInterval(timerIntervalRef.current);
            setIsTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    }
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [isTimerRunning]);

  const toggleTimer = () => setIsTimerRunning(prev => !prev);
  const resetTimer = (secs: number = 180) => {
    setIsTimerRunning(false);
    setTimerSeconds(secs);
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  const stepsList = recipe.steps || [];
  const totalSteps = stepsList.length > 0 ? stepsList.length : 1;

  const currentStepDetail = recipe.stepDetails && recipe.stepDetails[currentStep]
    ? recipe.stepDetails[currentStep]
    : {
        stepNum: currentStep + 1,
        title: `Step ${currentStep + 1}: Preparation`,
        instruction: stepsList[currentStep] || 'Follow standard preparation steps.',
        tip: recipe.proTip || 'Cook on medium flame for highest nutritional retention.'
      };

  const currentStepImage = currentStepDetail.image || getRecipeStepImage(
    currentStepDetail.instruction,
    currentStepDetail.title,
    recipe.category,
    currentStep
  );

  const toggleIngredient = (idx: number) => {
    setCheckedIngredients(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const handleWhatsAppOrder = () => {
    const text = `Namaste Durgi Millets team! I am cooking "${localizedInfo.title}" (${recipe.milletType}) and want to order unpolished authentic millets. Please share fresh farm-gate stock and delivery details!`;
    const url = `https://wa.me/${OFFICIAL_PHONE_RAW}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div
      ref={divisionRef}
      id="recipe-storyboard-division"
      className="my-10 bg-stone-900 rounded-3xl border-2 border-amber-400/50 shadow-2xl overflow-hidden text-stone-100 transition-all duration-300"
    >
      {/* 1. Header Banner with Marigold & Light Gold Accent */}
      <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-orange-950 p-6 sm:p-8 border-b border-amber-500/30">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center flex-wrap gap-2 mb-2">
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 border border-amber-300 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                <ChefHat className="w-3.5 h-3.5 text-stone-950" />
                <span>{i18n.inlineDivisionTitle}</span>
              </span>
              <span className="bg-emerald-900/60 text-emerald-300 border border-emerald-500/30 text-xs font-semibold px-3 py-1 rounded-full">
                🌾 {recipe.milletType}
              </span>
              <span className="text-xs text-amber-200/80">
                {recipe.category} • {recipe.prepTime}
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-serif font-black text-amber-100">
              {localizedInfo.title}
            </h2>
            {localizedInfo.subTitle && (
              <p className="text-sm sm:text-base text-amber-300/90 font-medium mt-1">
                {localizedInfo.subTitle}
              </p>
            )}
          </div>

          {/* Action & View Mode Toggles */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="bg-stone-800/90 p-1 rounded-2xl border border-stone-700 flex items-center">
              <button
                onClick={() => setViewMode('walkthrough')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'walkthrough'
                    ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-stone-950 font-black shadow'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{i18n.viewModeStepByStep}</span>
              </button>
              <button
                onClick={() => setViewMode('all-steps')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'all-steps'
                    ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-stone-950 font-black shadow'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>{i18n.viewModeAllSteps} ({totalSteps})</span>
              </button>
            </div>

            {onClose && (
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white border border-stone-700 transition-colors cursor-pointer"
                title="Collapse Storyboard"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Meta Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-4 border-t border-amber-900/50 text-xs">
          <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-800">
            <span className="text-stone-400 block text-[10px] uppercase tracking-wider">{i18n.preparationTime}</span>
            <div className="flex items-center gap-1.5 font-bold text-amber-200 mt-0.5">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>{recipe.prepTime}</span>
            </div>
          </div>

          <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-800">
            <span className="text-stone-400 block text-[10px] uppercase tracking-wider">{i18n.cookingDuration}</span>
            <div className="flex items-center gap-1.5 font-bold text-orange-400 mt-0.5">
              <Flame className="w-3.5 h-3.5 text-orange-500" />
              <span>{recipe.cookTime}</span>
            </div>
          </div>

          <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-800">
            <span className="text-stone-400 block text-[10px] uppercase tracking-wider">{i18n.portionSize}</span>
            <div className="flex items-center gap-1.5 font-bold text-emerald-300 mt-0.5">
              <Utensils className="w-3.5 h-3.5 text-emerald-400" />
              <span>{recipe.servings} {i18n.servingsUnit}</span>
            </div>
          </div>

          <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-800">
            <span className="text-stone-400 block text-[10px] uppercase tracking-wider">{i18n.healthBenefitLabel}</span>
            <div className="flex items-center gap-1.5 font-semibold text-amber-100 text-[11px] truncate mt-0.5">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
              <span className="truncate">{recipe.healthBenefit}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-8">
        
        {/* 2. MAIN INTERACTIVE CONTENT AREA */}
        {viewMode === 'walkthrough' ? (
          <div className="space-y-6">
            
            {/* Step Progress Stepper Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-amber-300">
                  {i18n.activeStepLabel} {currentStep + 1} of {totalSteps}
                </span>
                <span className="text-stone-400">
                  {Math.round(((currentStep + 1) / totalSteps) * 100)}% {i18n.completePercent}
                </span>
              </div>
              
              {/* Stepper Dots & Line */}
              <div className="grid grid-cols-5 gap-1.5">
                {stepsList.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentStep(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === currentStep
                        ? 'bg-gradient-to-r from-amber-400 to-orange-400 shadow-sm'
                        : idx < currentStep
                        ? 'bg-emerald-500'
                        : 'bg-stone-700 hover:bg-stone-600'
                    }`}
                    title={`Go to Step ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Visual Step Display: Image + Live Kitchen Controls */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-stone-950/70 p-5 sm:p-7 rounded-3xl border border-stone-800">
              
              {/* Left: High-Res Step Photographic Guide */}
              <div className="lg:col-span-6 relative rounded-2xl overflow-hidden shadow-2xl border border-stone-700 bg-stone-900 group">
                <div className="w-full h-64 sm:h-80 relative overflow-hidden">
                  <img
                    src={currentStepImage}
                    alt={currentStepDetail.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent"></div>
                  
                  {/* Step Badge */}
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-amber-400 to-orange-500 text-stone-950 font-black text-xs px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5">
                    <span>Step {currentStep + 1}</span>
                  </div>

                  {/* Scene Title in Overlay */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-xs text-amber-300 font-bold uppercase tracking-wider block">
                      {i18n.actionGuideline}
                    </span>
                    <h3 className="text-lg font-bold text-white leading-tight">
                      {currentStepDetail.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Right: Step Description, Chef Pro-Tip, and Kitchen Timer */}
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif font-black text-amber-100">
                    {currentStepDetail.title}
                  </h3>
                  <p className="text-sm sm:text-base text-stone-300 mt-2 leading-relaxed font-light">
                    {currentStepDetail.instruction}
                  </p>
                </div>

                {/* Chef Pro-Tip Box */}
                {currentStepDetail.tip && (
                  <div className="bg-amber-950/40 border border-amber-500/30 p-3.5 rounded-2xl text-xs text-amber-200/90 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-300 block mb-0.5 font-bold">
                        {i18n.chefProTip}:
                      </strong>
                      <span>{currentStepDetail.tip}</span>
                    </div>
                  </div>
                )}

                {/* Interactive Kitchen Step Timer */}
                <div className="bg-stone-900/90 p-4 rounded-2xl border border-stone-800 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono font-bold text-xs">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-stone-400 uppercase tracking-wider block">
                        {i18n.kitchenTimer}
                      </span>
                      <strong className="text-xl font-mono font-bold text-amber-100">
                        {formatTimer(timerSeconds)}
                      </strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={toggleTimer}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                        isTimerRunning
                          ? 'bg-amber-500 hover:bg-amber-400 text-stone-950 font-black'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                      }`}
                    >
                      {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      <span>{isTimerRunning ? i18n.pauseTimer : i18n.startTimer}</span>
                    </button>
                    <button
                      onClick={() => resetTimer(180)}
                      className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors cursor-pointer"
                      title="Reset Timer to 3 Mins"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Step Walkthrough Prev / Next Buttons */}
                <div className="flex items-center justify-between gap-3 pt-3">
                  <button
                    onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
                    disabled={currentStep === 0}
                    className="px-4 py-2.5 bg-stone-800 hover:bg-stone-700 disabled:opacity-40 disabled:cursor-not-allowed text-stone-200 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>{i18n.prevStep}</span>
                  </button>

                  {currentStep < totalSteps - 1 ? (
                    <button
                      onClick={() => setCurrentStep(prev => Math.min(totalSteps - 1, prev + 1))}
                      className="px-5 py-2.5 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 hover:from-amber-300 hover:to-orange-400 text-stone-950 font-black rounded-xl text-xs shadow-md transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{i18n.nextStep}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setCurrentStep(0)}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{i18n.completedRestart}</span>
                    </button>
                  )}
                </div>

              </div>

            </div>

          </div>
        ) : (
          /* View Mode: ALL STEPS VISUAL GALLERY GRID */
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-amber-200 font-serif">
                {localizedInfo.title} • {totalSteps} Visual Preparation Stages
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {stepsList.map((step, idx) => {
                const stepDetail = recipe.stepDetails && recipe.stepDetails[idx]
                  ? recipe.stepDetails[idx]
                  : {
                      stepNum: idx + 1,
                      title: `Step ${idx + 1}`,
                      instruction: step,
                      tip: recipe.proTip
                    };
                const stepImg = stepDetail.image || getRecipeStepImage(
                  stepDetail.instruction,
                  stepDetail.title,
                  recipe.category,
                  idx
                );

                return (
                  <div
                    key={idx}
                    onClick={() => {
                      setCurrentStep(idx);
                      setViewMode('walkthrough');
                    }}
                    className="bg-stone-950/80 rounded-2xl overflow-hidden border border-stone-800 hover:border-amber-500/50 transition-all cursor-pointer group shadow-lg flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-full h-40 relative overflow-hidden bg-stone-900">
                        <img
                          src={stepImg}
                          alt={stepDetail.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-2 left-2 bg-gradient-to-r from-amber-400 to-orange-500 text-stone-950 text-xs font-black px-2.5 py-0.5 rounded shadow">
                          Step {idx + 1}
                        </span>
                      </div>
                      <div className="p-4 space-y-2">
                        <strong className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors block">
                          {stepDetail.title}
                        </strong>
                        <p className="text-xs text-stone-300 leading-relaxed line-clamp-3">
                          {stepDetail.instruction}
                        </p>
                      </div>
                    </div>

                    {stepDetail.tip && (
                      <div className="p-3 bg-amber-950/30 border-t border-stone-800 text-[11px] text-amber-200/90">
                        <strong className="text-amber-400 block font-bold">{i18n.chefProTip}:</strong>
                        {stepDetail.tip}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. Bottom Interactive Division: Ingredients Checklist & Farm-Fresh Order */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-stone-800">
          
          {/* Ingredients Checklist */}
          <div className="lg:col-span-7 bg-stone-950/80 p-5 sm:p-6 rounded-2xl border border-stone-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                  <span>🛒 {i18n.ingredientsChecklist}</span>
                </h4>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-normal text-stone-400">
                    {Object.values(checkedIngredients).filter(Boolean).length} / {recipe.ingredients.length} {i18n.checkedCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsRecipeOrderModalOpen(true)}
                    className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <PackageCheck className="w-3.5 h-3.5" />
                    <span>Order Ingredients Pack</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {recipe.ingredients.map((ing, idx) => {
                  const isChecked = !!checkedIngredients[idx];
                  return (
                    <label
                      key={idx}
                      onClick={() => toggleIngredient(idx)}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl border transition-all cursor-pointer select-none ${
                        isChecked
                          ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200 line-through opacity-80'
                          : 'bg-stone-900 border-stone-800 text-stone-200 hover:border-amber-500/40'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {}}
                        className="mt-0.5 rounded text-amber-500 focus:ring-0 cursor-pointer"
                      />
                      <span className="leading-snug">{ing}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between text-xs text-stone-400">
              <span>🌾 Unpolished positive grains guarantee optimal nutrient retention.</span>
            </div>
          </div>

          {/* Farm-Fresh Order Card with Interactive Selection Bar & Form Trigger */}
          <div className="lg:col-span-5 bg-gradient-to-br from-amber-950 via-stone-900 to-orange-950 p-5 sm:p-6 rounded-2xl border border-amber-500/40 flex flex-col justify-between shadow-xl">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-stone-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Farm Gate Direct Supply
                </span>
                <span className="text-[10px] text-amber-300 font-semibold bg-amber-900/50 px-2 py-0.5 rounded-md border border-amber-500/30">
                  Form & Live Rates
                </span>
              </div>
              <h4 className="text-base font-bold text-white font-serif">
                {i18n.farmFreshTitle} ({recipe.milletType})
              </h4>
              <p className="text-xs text-amber-100/80 leading-relaxed font-light">
                {i18n.farmFreshDesc}
              </p>
            </div>

            <button
              onClick={() => setIsRecipeOrderModalOpen(true)}
              className="mt-4 w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white rounded-xl text-xs font-bold shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Order Ingredients & Fresh Millets (Customize Form)</span>
            </button>
          </div>

        </div>

      </div>

      {/* Interactive Recipe Order Modal with Product Selection Bar & Form */}
      {isRecipeOrderModalOpen && (
        <RecipeOrderModal
          isOpen={isRecipeOrderModalOpen}
          onClose={() => setIsRecipeOrderModalOpen(false)}
          recipe={recipe}
          onAddToCart={onAddToCart}
          onProceedToCheckout={onProceedToCheckout}
        />
      )}
    </div>
  );
};
