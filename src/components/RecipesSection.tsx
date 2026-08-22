import React, { useState } from 'react';
import { RECIPES } from '../data/products';
import { getRecipeStepImage } from '../utils/recipeStepImages';
import { Clock, Utensils, Flame, Sparkles, ChefHat, ArrowRight, BookOpen, ChevronDown } from 'lucide-react';

interface RecipesSectionProps {
  onNavigateToHowToCook?: () => void;
}

export const RecipesSection: React.FC<RecipesSectionProps> = ({ onNavigateToHowToCook }) => {
  const [activeRecipeId, setActiveRecipeId] = useState<string>(RECIPES[0].id);

  const activeRecipe = RECIPES.find(r => r.id === activeRecipeId) || RECIPES[0];

  return (
    <section id="recipes-section" className="py-12 lg:py-16 bg-[#f7f2e7] border-t border-amber-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 bg-amber-200/90 text-amber-900 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            <ChefHat className="w-3.5 h-3.5 text-amber-800" />
            <span>Kitchen & Cooking Masterclass</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-amber-950 tracking-tight">
            Delicious & Easy Millet Recipes
          </h2>
          <p className="text-base text-amber-900/80 mt-2 font-medium">
            Step-by-step traditional recipes illustrated with photographic technique guides for every step.
          </p>
        </div>

        {/* Recipe Selection Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {RECIPES.slice(0, 4).map(recipe => (
            <button
              key={recipe.id}
              onClick={() => setActiveRecipeId(recipe.id)}
              className={`p-4 rounded-2xl text-left transition-all duration-200 border cursor-pointer ${
                activeRecipeId === recipe.id
                  ? 'bg-amber-900 text-white border-amber-950 shadow-md scale-[1.02]'
                  : 'bg-white text-amber-950 border-amber-200 hover:bg-amber-100/70'
              }`}
            >
              <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full inline-block mb-1.5 ${
                activeRecipeId === recipe.id ? 'bg-amber-800 text-amber-100' : 'bg-amber-100 text-amber-900'
              }`}>
                {recipe.category} • {recipe.prepTime.split('(')[0]}
              </span>
              <h4 className="font-bold text-sm leading-snug">
                {recipe.title}
              </h4>
              {recipe.teluguTitle && (
                <p className={`text-xs mt-1 font-medium ${
                  activeRecipeId === recipe.id ? 'text-amber-200' : 'text-amber-700'
                }`}>
                  {recipe.teluguTitle}
                </p>
              )}
            </button>
          ))}
        </div>

        {/* Active Recipe Full Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-300 shadow-xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-amber-200">
            <div>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full border border-emerald-300 inline-block mb-2">
                🌾 Made with {activeRecipe.milletType}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black font-serif text-amber-950">
                {activeRecipe.title}
              </h3>
              {activeRecipe.teluguTitle && (
                <p className="text-base font-bold text-amber-800 mt-1">
                  {activeRecipe.teluguTitle}
                </p>
              )}
            </div>

            {/* Quick Meta Pills */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-amber-950">
              <div className="flex items-center gap-1.5 bg-amber-50 px-3 py-2 rounded-xl border border-amber-200">
                <Clock className="w-4 h-4 text-amber-700" />
                <span>Prep: {activeRecipe.prepTime}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-amber-50 px-3 py-2 rounded-xl border border-amber-200">
                <Flame className="w-4 h-4 text-orange-600" />
                <span>Cook: {activeRecipe.cookTime}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-amber-50 px-3 py-2 rounded-xl border border-amber-200">
                <Utensils className="w-4 h-4 text-emerald-700" />
                <span>Servings: {activeRecipe.servings} People</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
            
            {/* Ingredients Column */}
            <div className="lg:col-span-5 bg-amber-50/70 p-5 rounded-2xl border border-amber-200/80 flex flex-col justify-between">
              <div>
                <h4 className="font-extrabold text-amber-950 text-base mb-3 flex items-center gap-2">
                  <span>🛒 Ingredients Required:</span>
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-zinc-800">
                  {activeRecipe.ingredients.map((ing, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-700 mt-1.5 flex-shrink-0"></span>
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>

                {/* Health Benefit Callout */}
                <div className="mt-5 p-3.5 bg-emerald-50 rounded-xl border border-emerald-300 text-xs text-emerald-950">
                  <strong className="block text-emerald-900 mb-1 font-extrabold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Key Health Benefit:
                  </strong>
                  {activeRecipe.healthBenefit}
                </div>
              </div>

              {onNavigateToHowToCook && (
                <button
                  onClick={onNavigateToHowToCook}
                  className="mt-6 w-full py-3 bg-gradient-to-r from-amber-900 to-stone-900 hover:from-amber-800 hover:to-stone-800 text-amber-200 hover:text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Open Full 45+ Recipes Masterclass</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Preparation Steps Column with High-Resolution Step Images */}
            <div className="lg:col-span-7 space-y-4">
              <h4 className="font-extrabold text-amber-950 text-base flex items-center justify-between">
                <span>👨‍🍳 Step-by-Step Cooking Illustrated:</span>
                <span className="text-xs font-normal text-stone-500">
                  {activeRecipe.steps.length} Steps with Visuals
                </span>
              </h4>

              <div className="space-y-3">
                {activeRecipe.steps.map((step, idx) => {
                  const stepDetail = activeRecipe.stepDetails && activeRecipe.stepDetails[idx];
                  const stepTitle = stepDetail?.title || `Step ${idx + 1}`;
                  const stepImg = stepDetail?.image || getRecipeStepImage(
                    step,
                    stepTitle,
                    activeRecipe.category,
                    idx
                  );

                  return (
                    <div
                      key={idx}
                      className="flex flex-col sm:flex-row items-start gap-3.5 bg-white p-4 rounded-2xl border border-amber-200/90 shadow-2xs hover:border-amber-400 transition-all"
                    >
                      {/* Step Image Thumbnail */}
                      <div className="w-full sm:w-28 h-24 rounded-xl overflow-hidden relative flex-shrink-0 bg-stone-100 border border-stone-200">
                        <img
                          src={stepImg}
                          alt={stepTitle}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-1.5 left-1.5 w-6 h-6 rounded-full bg-amber-900 text-white font-extrabold text-xs flex items-center justify-center shadow">
                          {idx + 1}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0 space-y-1">
                        <strong className="text-xs sm:text-sm font-bold text-amber-950 block">
                          {stepTitle}
                        </strong>
                        <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                          {stepDetail?.instruction || step}
                        </p>
                        {stepDetail?.tip && (
                          <span className="inline-block text-[11px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60 mt-1">
                            💡 {stepDetail.tip}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
