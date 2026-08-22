import React, { useState, useMemo, useRef } from 'react';
import { RECIPES } from '../data/products';
import { Recipe } from '../types';
import { RecipeStoryboardDivision } from './RecipeStoryboardDivision';
import { getRecipeStepImage } from '../utils/recipeStepImages';
import {
  SupportedLanguage,
  SUPPORTED_LANGUAGES,
  HOW_TO_COOK_I18N,
  SOAKING_DATA_I18N,
  getLocalizedRecipeContent
} from '../utils/translations';
import {
  ChefHat,
  Search,
  SlidersHorizontal,
  Sparkles,
  Flame,
  Clock,
  Utensils,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Layers,
  Image as ImageIcon,
  Languages,
  Globe
} from 'lucide-react';

interface HowToCookPageProps {
  onExploreProducts: () => void;
}

export const HowToCookPage: React.FC<HowToCookPageProps> = ({ onExploreProducts }) => {
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>('en');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Active Storyboard Division Recipe (Inline Division, NOT floating modal)
  const [activeStoryboardRecipe, setActiveStoryboardRecipe] = useState<Recipe | null>(RECIPES[0]);
  const [isStoryboardOpen, setIsStoryboardOpen] = useState<boolean>(true);
  const [expandedRecipeCardId, setExpandedRecipeCardId] = useState<string | null>(null);

  const storyboardAnchorRef = useRef<HTMLDivElement>(null);

  const i18n = HOW_TO_COOK_I18N[selectedLang] || HOW_TO_COOK_I18N.en;
  const cookingGuidelines = SOAKING_DATA_I18N[selectedLang] || SOAKING_DATA_I18N.en;

  const filterOptions = [
    { id: 'all', label: i18n.filterAll },
    { id: 'drinks', label: i18n.filterDrinks },
    { id: 'breakfast', label: i18n.filterBreakfast },
    { id: 'lunch', label: i18n.filterLunch },
    { id: 'snacks', label: i18n.filterSnacks },
    { id: 'desserts', label: i18n.filterDesserts }
  ];

  const filteredRecipes = useMemo(() => {
    return RECIPES.filter(recipe => {
      // Category filter
      if (activeFilter === 'drinks' && recipe.category !== 'Drink') return false;
      if (activeFilter === 'breakfast' && recipe.category !== 'Breakfast') return false;
      if (activeFilter === 'lunch' && recipe.category !== 'Lunch') return false;
      if (activeFilter === 'snacks' && recipe.category !== 'Snack') return false;
      if (activeFilter === 'desserts' && recipe.category !== 'Dessert') return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const localized = getLocalizedRecipeContent(recipe.id, selectedLang, recipe.title, recipe.description, recipe.teluguTitle);
        const matchesTitle = recipe.title.toLowerCase().includes(q) || localized.title.toLowerCase().includes(q);
        const matchesTelugu = recipe.teluguTitle?.toLowerCase().includes(q) || (localized.subTitle && localized.subTitle.toLowerCase().includes(q));
        const matchesMillet = recipe.milletType.toLowerCase().includes(q);
        const matchesDesc = recipe.description.toLowerCase().includes(q) || localized.description.toLowerCase().includes(q);
        return matchesTitle || matchesTelugu || matchesMillet || matchesDesc;
      }

      return true;
    });
  }, [activeFilter, searchQuery, selectedLang]);

  const handleSelectRecipeForStoryboard = (recipe: Recipe) => {
    setActiveStoryboardRecipe(recipe);
    setIsStoryboardOpen(true);
    if (storyboardAnchorRef.current) {
      storyboardAnchorRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleExpandRecipeCard = (recipeId: string) => {
    setExpandedRecipeCardId(prev => (prev === recipeId ? null : recipeId));
  };

  return (
    <div className="py-8 sm:py-14 bg-gradient-to-b from-stone-50 via-amber-50/30 to-stone-100 min-h-screen text-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 0. Multi-Language Selection Bar */}
        <div className="mb-6 bg-gradient-to-r from-amber-950 via-stone-900 to-orange-950 text-white rounded-2xl p-4 sm:p-5 border border-amber-500/30 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-stone-950 flex items-center justify-center font-bold shadow">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <strong className="text-sm font-bold text-amber-200">
                  Select Cooking Guide Language / భాషను ఎంచుకోండి:
                </strong>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded-full border border-amber-400/30">
                  5 Languages
                </span>
              </div>
              <p className="text-xs text-stone-300">
                Translations available for all recipes, step instructions, and soaking ratios.
              </p>
            </div>
          </div>

          {/* Language Pills Selector */}
          <div className="flex flex-wrap items-center gap-1.5 bg-stone-900/90 p-1.5 rounded-xl border border-stone-800">
            {SUPPORTED_LANGUAGES.map((lang) => {
              const isSelected = selectedLang === lang.code;
              return (
                <button
                  key={lang.code}
                  onClick={() => setSelectedLang(lang.code)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-stone-950 shadow-md font-black scale-105'
                      : 'text-stone-300 hover:text-white hover:bg-stone-800'
                  }`}
                >
                  <span>{lang.nativeName}</span>
                  <span className="text-[10px] opacity-80">({lang.name})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 1. Hero Header Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-950 via-stone-900 to-orange-950 text-white p-8 sm:p-12 mb-10 shadow-xl border border-amber-500/30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 max-w-3xl">
            <span className="inline-block bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 border border-amber-300 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider mb-3 shadow">
              {i18n.badge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-black text-white tracking-tight">
              {i18n.pageTitle}
            </h1>
            <p className="text-sm sm:text-base text-amber-200/90 mt-2 font-light leading-relaxed">
              {i18n.pageSubtitle}
            </p>
          </div>
        </div>

        {/* 2. Anchor Ref for Storyboard Division */}
        <div ref={storyboardAnchorRef} />

        {/* 3. In-Page Storyboard Division (Integrated Division, NOT floating modal) */}
        {isStoryboardOpen && activeStoryboardRecipe && (
          <div className="mb-14">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
                <h3 className="text-xs font-bold text-amber-900 uppercase tracking-widest">
                  {i18n.inlineDivisionTitle}
                </h3>
              </div>
              <button
                onClick={() => setIsStoryboardOpen(false)}
                className="text-xs font-bold text-stone-500 hover:text-stone-800 transition-colors cursor-pointer"
              >
                {i18n.hideDivision}
              </button>
            </div>

            <RecipeStoryboardDivision
              recipe={activeStoryboardRecipe}
              onClose={() => setIsStoryboardOpen(false)}
              onSelectAnotherRecipe={(id) => {
                const found = RECIPES.find(r => r.id === id);
                if (found) setActiveStoryboardRecipe(found);
              }}
              allRecipes={RECIPES}
              lang={selectedLang}
            />
          </div>
        )}

        {!isStoryboardOpen && (
          <div className="mb-10 bg-gradient-to-r from-amber-100 via-amber-50 to-orange-100 border border-amber-300 p-4 rounded-2xl flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <ChefHat className="w-5 h-5 text-amber-800" />
              <div>
                <strong className="text-xs sm:text-sm font-bold text-amber-950 block">
                  {i18n.storyboardMinimizedTitle}
                </strong>
                <span className="text-xs text-amber-900/80">
                  {i18n.storyboardMinimizedSub}
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsStoryboardOpen(true)}
              className="px-4 py-2 bg-gradient-to-r from-amber-900 to-stone-900 hover:from-amber-800 hover:to-stone-800 text-amber-200 hover:text-white rounded-xl text-xs font-bold transition-all shadow cursor-pointer"
            >
              {i18n.openDivision}
            </button>
          </div>
        )}

        {/* 4. Core Masterclasses Quick Select Strip */}
        <div className="mb-14">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-widest block">
                {i18n.coreMasterclassesSub}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-stone-900">
                {i18n.coreMasterclassesTitle}
              </h2>
            </div>
            <span className="text-xs font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded-full border border-amber-200">
              {i18n.openInStoryboard}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RECIPES.slice(0, 4).map((rec) => {
              const isSelected = activeStoryboardRecipe?.id === rec.id && isStoryboardOpen;
              const localized = getLocalizedRecipeContent(rec.id, selectedLang, rec.title, rec.description, rec.teluguTitle);

              return (
                <div
                  key={rec.id}
                  onClick={() => handleSelectRecipeForStoryboard(rec)}
                  className={`group relative bg-white rounded-2xl p-5 border-2 transition-all duration-300 shadow-sm hover:shadow-xl cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'border-amber-600 bg-amber-50/40 ring-2 ring-amber-500/20'
                      : 'border-stone-200 hover:border-amber-400'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-amber-100 text-amber-900 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-amber-200">
                        {rec.badge}
                      </span>
                      {isSelected && (
                        <span className="text-[10px] font-black text-amber-700 bg-amber-200/80 px-2 py-0.5 rounded-md">
                          ACTIVE
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-stone-900 group-hover:text-amber-800 transition-colors">
                      {localized.title}
                    </h3>
                    {localized.subTitle && (
                      <p className="text-xs text-amber-700 font-medium mt-0.5">
                        {localized.subTitle}
                      </p>
                    )}
                    <p className="text-xs text-stone-600 mt-2 line-clamp-2 leading-relaxed">
                      {localized.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-stone-500">
                      ⏱ {rec.prepTime.split('(')[0]}
                    </span>
                    <span className="text-xs font-bold text-amber-800 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                      {isSelected ? i18n.loadedInStoryboard : `${i18n.openInStoryboard} →`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5. Soaking & Ratio Guidelines Table */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm mb-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-widest block">
                {i18n.soakingGuideSubtitle}
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-black text-stone-900">
                {i18n.soakingGuideTitle}
              </h2>
            </div>
            <p className="text-xs text-stone-500">
              {i18n.soakingNote}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-stone-100 text-stone-700 font-bold uppercase text-[11px] tracking-wider border-b border-stone-200">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">{i18n.tableHeaderVariety}</th>
                  <th className="py-3 px-4">{i18n.tableHeaderSoak}</th>
                  <th className="py-3 px-4">{i18n.tableHeaderRatio}</th>
                  <th className="py-3 px-4">{i18n.tableHeaderCookTime}</th>
                  <th className="py-3 px-4 rounded-r-xl">{i18n.tableHeaderBestDishes}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-medium text-stone-700">
                {cookingGuidelines.map((item, idx) => (
                  <tr key={idx} className="hover:bg-amber-50/50 transition-colors">
                    <td className="py-3 px-4 font-bold text-stone-900">{item.name}</td>
                    <td className="py-3 px-4 text-amber-800">{item.soakTime}</td>
                    <td className="py-3 px-4 font-mono font-bold text-stone-900">{item.waterRatio}</td>
                    <td className="py-3 px-4">{item.cookTime}</td>
                    <td className="py-3 px-4 text-stone-500">{item.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 6. Filter & Search Bar for 45+ Recipes */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-widest block">
                {i18n.recipeLibraryTitle} ({filteredRecipes.length} {i18n.recipeLibraryCount})
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-stone-900">
                45+ Authentic Millet Recipes
              </h2>
            </div>

            {/* Live Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder={i18n.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 bg-white border-2 border-stone-200 focus:border-amber-500 rounded-xl text-xs sm:text-sm outline-none transition-colors shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-600 font-bold text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setActiveFilter(opt.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeFilter === opt.id
                    ? 'bg-gradient-to-r from-amber-900 via-stone-900 to-amber-950 text-amber-100 shadow-md'
                    : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 7. 45+ Recipes Grid with Step Previews & Step Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredRecipes.map((recipe) => {
            const isCardExpanded = expandedRecipeCardId === recipe.id;
            const isLoadedInStoryboard = activeStoryboardRecipe?.id === recipe.id && isStoryboardOpen;
            const localized = getLocalizedRecipeContent(recipe.id, selectedLang, recipe.title, recipe.description, recipe.teluguTitle);

            return (
              <div
                key={recipe.id}
                className={`bg-white rounded-3xl border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group ${
                  isLoadedInStoryboard
                    ? 'border-amber-500 ring-2 ring-amber-400/30'
                    : 'border-stone-200 hover:border-amber-400'
                }`}
              >
                <div>
                  {/* Recipe Main Image Header */}
                  <div className="relative h-44 w-full overflow-hidden bg-stone-100">
                    <img
                      src={recipe.imageUrl}
                      alt={localized.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent"></div>
                    
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="bg-amber-900/90 text-amber-200 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm border border-amber-400/30">
                        {recipe.category}
                      </span>
                      {recipe.badge && (
                        <span className="bg-emerald-900/90 text-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-sm">
                          {recipe.badge}
                        </span>
                      )}
                    </div>

                    <span className="absolute bottom-3 right-3 bg-stone-900/90 text-stone-200 text-[10px] font-semibold px-2.5 py-1 rounded-lg backdrop-blur-sm">
                      ⏱ {recipe.prepTime.split('(')[0]}
                    </span>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-5">
                    <h3 className="text-base sm:text-lg font-bold text-stone-900 group-hover:text-amber-800 transition-colors">
                      {localized.title}
                    </h3>
                    {localized.subTitle && (
                      <p className="text-xs text-amber-700 font-semibold mt-0.5">
                        {localized.subTitle}
                      </p>
                    )}

                    <p className="text-xs text-stone-600 mt-2 leading-relaxed line-clamp-2">
                      {localized.description}
                    </p>

                    {/* Millet Type Tag */}
                    <div className="mt-3 inline-block bg-amber-50 text-amber-900 text-[11px] font-medium px-2.5 py-1 rounded-lg border border-amber-200/80">
                      🌾 {recipe.milletType}
                    </div>

                    {/* Step Visual Preview Pill */}
                    <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-stone-600 flex items-center gap-1">
                        <ImageIcon className="w-3.5 h-3.5 text-amber-700" />
                        <span>{recipe.steps.length} {i18n.stepIllustrated}</span>
                      </span>
                      <button
                        onClick={() => toggleExpandRecipeCard(recipe.id)}
                        className="text-xs font-bold text-amber-800 hover:text-amber-950 transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <span>{isCardExpanded ? i18n.collapseSteps : i18n.quickSteps}</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isCardExpanded ? 'rotate-180' : ''}`} />
                      </button>
                    </div>

                    {/* Expanded Quick Step List with Step Thumbnails */}
                    {isCardExpanded && (
                      <div className="mt-3 space-y-2.5 pt-2 border-t border-stone-100">
                        {recipe.steps.map((stepText, idx) => {
                          const stepDetail = recipe.stepDetails && recipe.stepDetails[idx];
                          const stepImg = stepDetail?.image || getRecipeStepImage(
                            stepText,
                            stepDetail?.title,
                            recipe.category,
                            idx
                          );

                          return (
                            <div
                              key={idx}
                              className="flex items-start gap-2.5 bg-stone-50 p-2.5 rounded-xl border border-stone-200"
                            >
                              <img
                                src={stepImg}
                                alt={`Step ${idx + 1}`}
                                referrerPolicy="no-referrer"
                                className="w-12 h-12 rounded-lg object-cover flex-shrink-0 border border-stone-300"
                              />
                              <div className="flex-1 min-w-0">
                                <span className="text-[10px] font-bold text-amber-800 block">
                                  Step {idx + 1}: {stepDetail?.title || 'Instruction'}
                                </span>
                                <p className="text-[11px] text-stone-700 leading-snug line-clamp-2">
                                  {stepDetail?.instruction || stepText}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Action: Load in Storyboard Division */}
                <div className="p-5 pt-0">
                  <button
                    onClick={() => handleSelectRecipeForStoryboard(recipe)}
                    className="w-full py-2.5 px-4 bg-gradient-to-r from-amber-900 via-stone-900 to-amber-950 hover:from-amber-800 hover:to-stone-800 text-amber-200 hover:text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                    <span>{i18n.openInStoryboardBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 8. Empty Search State */}
        {filteredRecipes.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 my-8">
            <p className="text-stone-500 text-sm font-medium">
              {i18n.noRecipesFound} "{searchQuery}".
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('all');
              }}
              className="mt-3 text-xs font-bold text-amber-800 underline cursor-pointer"
            >
              {i18n.resetFilterBtn}
            </button>
          </div>
        )}

        {/* 9. Bottom Banner CTA */}
        <div className="rounded-3xl bg-gradient-to-r from-amber-950 via-stone-900 to-orange-950 text-white p-8 sm:p-10 text-center shadow-xl border border-amber-500/30">
          <h3 className="text-2xl font-serif font-bold text-amber-200">
            {i18n.bottomBannerTitle}
          </h3>
          <p className="text-xs sm:text-sm text-stone-300 max-w-xl mx-auto mt-2">
            {i18n.bottomBannerSubtitle}
          </p>
          <button
            onClick={onExploreProducts}
            className="mt-6 px-8 py-3 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-stone-950 font-black rounded-xl text-xs sm:text-sm shadow-lg transition-all cursor-pointer active:scale-95"
          >
            {i18n.bottomBannerBtn}
          </button>
        </div>

      </div>
    </div>
  );
};
