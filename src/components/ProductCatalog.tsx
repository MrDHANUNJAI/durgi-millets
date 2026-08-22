import React, { useState, useMemo } from 'react';
import { Product, ProductCategory } from '../types';
import { ProductCard } from './ProductCard';
import { BulkProteinBarsSection } from './BulkProteinBarsSection';
import { buildProductWhatsAppLink } from '../utils/whatsapp';
import { Sparkles, ArrowDown, PackageCheck } from 'lucide-react';

interface ProductCatalogProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  onAddToCart,
  onSelectProduct
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'bulk-bars'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');

  const categories: { id: ProductCategory | 'bulk-bars'; label: string; count?: number; isSpecial?: boolean }[] = [
    { id: 'all', label: 'All Products', count: products.length },
    { id: 'health-mix', label: 'Sprouted Health Mix', count: products.filter(p => p.category === 'health-mix').length },
    { id: 'bars', label: 'Nutri Energy Bars', count: products.filter(p => p.category === 'bars').length },
    { id: 'bulk-bars', label: '⚡ Bulk & Event Bars', isSpecial: true },
    { id: 'grains', label: 'Unpolished Grains', count: products.filter(p => p.category === 'grains' || p.category === 'millet').length },
    { id: 'festive-gifts', label: 'Festive Gift Hampers', count: products.filter(p => p.category === 'festive-gifts').length }
  ];

  const rakhiProduct = products.find(p => p.id === 'raksha-bandhan-gift-box' || p.festivalCode === 'RAKHI10');

  const filteredProducts = useMemo(() => {
    return products
      .filter(product => {
        if (selectedCategory === 'bulk-bars') {
          return product.category === 'bars';
        }
        const matchesCategory =
          selectedCategory === 'all' ||
          product.category === selectedCategory ||
          (selectedCategory === 'grains' && product.category === 'millet');
        const matchesSearch =
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (product.teluguName && product.teluguName.includes(searchQuery)) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
      });
  }, [products, selectedCategory, searchQuery, sortBy]);

  const handleRakhiWhatsAppOrder = () => {
    if (!rakhiProduct) return;
    const link = buildProductWhatsAppLink(rakhiProduct, 1);
    window.open(link, '_blank');
  };

  const scrollToBulkSection = () => {
    const el = document.getElementById('bulk-protein-bars-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="py-10 sm:py-16 bg-gradient-to-b from-amber-50/40 via-white to-amber-50/60 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header with Light Gold, Marigold & White Gradients */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-950 via-amber-900 to-orange-950 text-white p-8 sm:p-12 mb-8 shadow-2xl border-2 border-amber-400/40">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-400/20 via-orange-400/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-block bg-gradient-to-r from-amber-400 to-orange-400 text-stone-950 font-black text-xs px-3.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                100% Unpolished & Pure
              </span>
              <button
                onClick={scrollToBulkSection}
                className="bg-white/10 hover:bg-white/20 text-amber-200 border border-amber-300/40 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <PackageCheck className="w-3.5 h-3.5 text-amber-300" />
                <span>Bulk School & Office Orders &darr;</span>
              </button>
            </div>

            <h1 className="text-3xl sm:text-5xl font-serif font-black text-white tracking-tight">
              Durgi Millets Products
            </h1>
            <p className="text-sm sm:text-base text-amber-100/90 mt-2 font-normal leading-relaxed">
              Explore our range of sprouted health malt, unpolished positive Siridhanya grains, crunchy nutri energy bars, festive celebration hampers, and bulk event packs.
            </p>
          </div>
        </div>

        {/* PROMINENT RAKSHA BANDHAN GIFT SPOTLIGHT HIGHLIGHT BANNER */}
        {rakhiProduct && (
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-rose-950 via-amber-950 to-orange-950 text-white p-6 sm:p-8 mb-10 shadow-xl border-2 border-amber-300/50">
            <div className="absolute -top-10 -right-10 w-60 h-60 bg-amber-400/20 rounded-full blur-2xl pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                    Festive Spotlight: Raksha Bandhan Gift
                  </span>
                  <span className="bg-white text-amber-950 text-[11px] font-black px-2.5 py-0.5 rounded-full border border-amber-300">
                    Use Code: RAKHI10 for 10% OFF
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-serif font-black text-white leading-tight">
                  Gift Health. Share Love. Nutri Millet Sibling Care Hamper
                </h2>
                <p className="text-xs sm:text-sm text-amber-100/90 mt-2 leading-relaxed max-w-2xl">
                  Celebrate the sacred bond with wholesome nutrition instead of sugary sweets! Contains <strong>10 Nutri Millet Bars + 500g Foxtail Millet + 500g Finger Millet + Festive Rakhi Greeting Card</strong> in an eco-luxury gift box.
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-4 pt-3 border-t border-amber-800/60">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-serif font-black text-amber-300">
                      Rs. {rakhiProduct.price}
                    </span>
                    <span className="text-sm text-stone-400 line-through">
                      Rs. {rakhiProduct.originalPrice}
                    </span>
                    <span className="text-xs font-bold text-emerald-300 bg-emerald-900/60 px-2 py-0.5 rounded-md border border-emerald-500/30">
                      Save Rs. {rakhiProduct.originalPrice - rakhiProduct.price}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onAddToCart(rakhiProduct)}
                      className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 hover:from-amber-300 hover:to-orange-300 text-stone-950 font-black px-5 py-2.5 rounded-xl text-xs shadow-md transition-all active:scale-95 cursor-pointer"
                    >
                      Add Rakhi Box to Cart
                    </button>
                    <button
                      onClick={handleRakhiWhatsAppOrder}
                      className="bg-stone-900 hover:bg-stone-800 text-amber-300 border border-amber-500/40 hover:border-amber-300 font-bold px-4 py-2.5 rounded-xl text-xs shadow-md transition-all active:scale-95 cursor-pointer"
                    >
                      Direct Mart WhatsApp Order
                    </button>
                  </div>
                </div>
              </div>

              {/* High-Resolution Raksha Bandhan Hamper Box Image */}
              <div className="lg:col-span-4 flex justify-center">
                <div
                  onClick={() => onSelectProduct(rakhiProduct)}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border-2 border-amber-300/60 text-center cursor-pointer hover:bg-white/20 transition-all max-w-xs w-full group shadow-2xl"
                >
                  <div className="w-full h-48 rounded-xl overflow-hidden mb-2 relative border border-amber-400/50 shadow-md">
                    <img
                      src="/src/assets/images/durgi_rakhi_gift_box_1787420378486.jpg"
                      alt="Raksha Bandhan Millet Health Gift Hamper"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-2 right-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white text-[10px] font-black px-2 py-0.5 rounded shadow">
                      Rakhi Special
                    </span>
                  </div>
                  <strong className="text-sm font-bold text-white block">
                    Sibling Health Care Pack
                  </strong>
                  <span className="text-[11px] text-amber-200 block mt-0.5">
                    100% Maida-Free • Pan-India Delivery
                  </span>
                  <span className="mt-2 inline-block text-[11px] font-bold text-amber-300 group-hover:underline">
                    View Complete Box Details &rarr;
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filters & Search Controls with Light Gold / Marigold Styling */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-md border-2 border-amber-200/90 mb-8 bg-gradient-to-br from-white via-amber-50/30 to-amber-50/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search products (e.g. Foxtail, Sprouted Malt, Ragi, Rakhi, Bars)..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-stone-50/90 border-2 border-amber-200 rounded-2xl px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-amber-950">Sort by:</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as any)}
                className="bg-stone-50 border-2 border-amber-200 rounded-2xl px-3.5 py-2 text-xs font-bold text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
              >
                <option value="featured">Featured / Bestsellers</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Customer Rating</option>
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pt-4 mt-4 border-t border-amber-100 no-scrollbar">
            {categories.map(cat => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    if (cat.id === 'bulk-bars') {
                      scrollToBulkSection();
                    }
                  }}
                  className={`px-4 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-white shadow-md scale-105'
                      : cat.isSpecial
                      ? 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-950 border border-amber-300 hover:bg-amber-200'
                      : 'bg-stone-100 text-stone-700 hover:bg-amber-100/70 border border-stone-200'
                  }`}
                >
                  {cat.label} {cat.count !== undefined && `(${cat.count})`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Count & Notice */}
        <div className="flex items-center justify-between mb-6 px-1">
          <p className="text-xs font-bold text-amber-950">
            Showing <span className="font-black text-amber-950">{filteredProducts.length}</span> wholesome products
          </p>
          <span className="text-xs font-bold text-amber-950 bg-amber-100/90 px-3.5 py-1 rounded-full border border-amber-300">
            All Products Include Visible Nutrition Facts Below
          </span>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border-2 border-amber-200 shadow-sm">
            <h3 className="text-lg font-bold text-stone-800">No products found matching your search.</h3>
            <p className="text-xs text-stone-500 mt-1">Try clearing your search query or selecting another category.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white px-5 py-2.5 rounded-2xl text-xs font-bold shadow-md cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        )}

        {/* DEDICATED BULK ORDER OF PROTEIN BARS FOR EVENTS (Schools, Offices, Weddings, Sports) */}
        <BulkProteinBarsSection />

      </div>
    </div>
  );
};
