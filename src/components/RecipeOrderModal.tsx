import React, { useState, useEffect, useMemo } from 'react';
import { Recipe, Product } from '../types';
import { PRODUCTS, OFFICIAL_PHONE, OFFICIAL_PHONE_RAW } from '../data/products';
import { ProductPackageVisual } from './ProductPackageVisual';
import {
  ChefHat,
  ShoppingBag,
  Plus,
  Minus,
  CheckCircle2,
  Phone,
  User,
  MapPin,
  FileText,
  Truck,
  Sparkles,
  ArrowRight,
  X,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

interface RecipeOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  recipe: Recipe | null;
  onAddToCart?: (product: Product, quantity?: number) => void;
  onProceedToCheckout?: () => void;
}

export const RecipeOrderModal: React.FC<RecipeOrderModalProps> = ({
  isOpen,
  onClose,
  recipe,
  onAddToCart,
  onProceedToCheckout
}) => {
  // Selected product quantities: { [productId: string]: number }
  const [selectedQuantities, setSelectedQuantities] = useState<{ [id: string]: number }>({});
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'all' | 'grains' | 'health-mix' | 'bars'>('all');

  // Customer Form State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [customerState, setCustomerState] = useState('Telangana');
  const [customerPincode, setCustomerPincode] = useState('');
  const [cookingNote, setCookingNote] = useState('');
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Helper to find matching primary product from recipe milletType
  const primaryProductId = useMemo(() => {
    if (!recipe) return 'sprouted-multi-millet-health-mix';
    const mt = (recipe.milletType || '').toLowerCase();
    const title = (recipe.title || '').toLowerCase();

    if (mt.includes('barnyard') || mt.includes('udalu') || title.includes('udalu')) return 'barnyard-millet-udalu';
    if (mt.includes('foxtail') || mt.includes('korralu') || title.includes('korralu')) return 'foxtail-millet-korralu';
    if (mt.includes('finger') || mt.includes('ragi') || mt.includes('ragulu') || title.includes('ragi')) return 'finger-millet-ragulu';
    if (mt.includes('browntop') || mt.includes('andu') || title.includes('andu')) return 'browntop-millet-andu-korralu';
    if (mt.includes('little') || mt.includes('samulu') || title.includes('samulu')) return 'little-millet-samulu';
    if (mt.includes('kodo') || mt.includes('arikelu') || title.includes('arikelu')) return 'kodo-millet-arikelu';
    if (mt.includes('pearl') || mt.includes('bajra') || mt.includes('sajjalu') || title.includes('sajja')) return 'pearl-millet-sajjalu';
    if (mt.includes('jowar') || mt.includes('sorghum') || mt.includes('jonnalu') || title.includes('jonna')) return 'white-jowar-jonnalu';
    if (mt.includes('bar') || title.includes('bar')) return 'nutri-millet-bar-box';
    if (mt.includes('health mix') || mt.includes('sprouted') || mt.includes('drink') || mt.includes('malt') || title.includes('malt') || title.includes('drink')) return 'sprouted-multi-millet-health-mix';

    return 'barnyard-millet-udalu';
  }, [recipe]);

  // When recipe opens, set default primary product with qty: 1
  useEffect(() => {
    if (isOpen && recipe) {
      setSelectedQuantities({
        [primaryProductId]: 1
      });
      setFormErrors({});
      setCookingNote(`Ingredients for recipe: ${recipe.title} (${recipe.milletType})`);
    }
  }, [isOpen, recipe, primaryProductId]);

  if (!isOpen || !recipe) return null;

  // Curated millet and staple products list
  const availableProducts = PRODUCTS.filter(p => {
    if (activeCategoryFilter === 'all') return true;
    return p.category === activeCategoryFilter;
  });

  const handleQuantityChange = (productId: string, delta: number) => {
    setSelectedQuantities(prev => {
      const current = prev[productId] || 0;
      const next = Math.max(0, current + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: next };
    });
  };

  const handleSetDirectQuantity = (productId: string, qty: number) => {
    setSelectedQuantities(prev => {
      if (qty <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: qty };
    });
  };

  // Calculations
  const selectedProductsList = Object.entries(selectedQuantities)
    .map(([id, qty]) => {
      const prod = PRODUCTS.find(p => p.id === id);
      return prod && qty > 0 ? { product: prod, quantity: qty } : null;
    })
    .filter(Boolean) as { product: Product; quantity: number }[];

  const totalItemsCount = selectedProductsList.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = selectedProductsList.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeDeliveryThreshold = 500;
  const isFreeDelivery = subtotal >= freeDeliveryThreshold;
  const amountNeededForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!customerName.trim()) errors.name = 'Please enter your full name';
    if (!customerPhone.trim() || customerPhone.replace(/\D/g, '').length < 10) {
      errors.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (!customerAddress.trim()) errors.address = 'Please enter delivery address';
    if (!customerCity.trim()) errors.city = 'Please enter your city/town';
    if (!customerPincode.trim() || customerPincode.replace(/\D/g, '').length !== 6) {
      errors.pincode = 'Please enter a valid 6-digit pincode';
    }
    if (selectedProductsList.length === 0) {
      errors.products = 'Please select at least one ingredient/product to order';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Construct high-converting, crystal-clear WhatsApp order message
    let itemsText = '';
    selectedProductsList.forEach((item, idx) => {
      itemsText += `${idx + 1}. *${item.product.name}* (${item.product.weight})\n   ↳ Qty: ${item.quantity} × ₹${item.product.price} = *₹${item.quantity * item.product.price}*\n`;
    });

    const message = `🌿 *DURGI MILLETS - RECIPE INGREDIENTS ORDER* 🌿
------------------------------------------
🍲 *Cooking Recipe:* ${recipe.title}
🌾 *Millet Type:* ${recipe.milletType}

📦 *Selected Fresh Farm Ingredients:*
${itemsText}
💰 *Total Amount:* ₹${subtotal} ${isFreeDelivery ? '(Eligible for Free Delivery 🎉)' : ''}

👤 *Customer Details:*
• *Name:* ${customerName.trim()}
• *Mobile:* ${customerPhone.trim()}
• *Address:* ${customerAddress.trim()}
• *City / State:* ${customerCity.trim()}, ${customerState}
• *Pincode:* ${customerPincode.trim()}
${cookingNote.trim() ? `• *Special Note:* ${cookingNote.trim()}\n` : ''}
------------------------------------------
Namaste Durgi Millets! Please confirm my recipe ingredients order and dispatch fresh stock! 🙏`;

    const url = `https://wa.me/${OFFICIAL_PHONE_RAW}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleAddAllToCartAndCheckout = () => {
    if (selectedProductsList.length === 0) {
      setFormErrors({ products: 'Please select at least 1 item to add' });
      return;
    }
    if (onAddToCart) {
      selectedProductsList.forEach(item => {
        onAddToCart(item.product, item.quantity);
      });
    }
    onClose();
    if (onProceedToCheckout) {
      onProceedToCheckout();
    }
  };

  return (
    <div
      id="recipe-order-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-stone-900 border-2 border-amber-500/50 rounded-3xl w-full max-w-4xl shadow-2xl text-stone-100 overflow-hidden my-6 transition-all duration-300 max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-orange-950 p-5 sm:p-6 border-b border-amber-500/30 flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-stone-950 flex items-center justify-center shrink-0 shadow-lg font-bold">
              <ChefHat className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Recipe Ingredients Order
                </span>
                <span className="bg-emerald-900/80 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                  🌾 {recipe.milletType}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-serif font-black text-amber-100 mt-1">
                Order Farm-Fresh Ingredients for &ldquo;{recipe.title}&rdquo;
              </h2>
              {recipe.teluguTitle && (
                <p className="text-xs sm:text-sm text-amber-300/90 font-medium">
                  {recipe.teluguTitle}
                </p>
              )}
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white border border-stone-700 transition-colors cursor-pointer shrink-0"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-7 flex-1">
          
          {/* 1. SELECTION BAR & PRODUCT CARDS */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-stone-800">
              <div>
                <h3 className="text-base font-bold text-amber-200 flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-amber-400" />
                  <span>Step 1: Select Millet Ingredients & Quantities</span>
                </h3>
                <p className="text-xs text-stone-400">
                  Select the unpolished grains, sprouted mix, or crunchy protein bars needed for this recipe.
                </p>
              </div>

              {/* Category Filter Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                {[
                  { id: 'all', label: 'All Items' },
                  { id: 'grains', label: 'Raw Millets' },
                  { id: 'health-mix', label: 'Sprouted Mix' },
                  { id: 'bars', label: 'Protein Bars (₹22)' }
                ].map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategoryFilter(cat.id as any)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      activeCategoryFilter === cat.id
                        ? 'bg-amber-500 text-stone-950 font-bold shadow'
                        : 'bg-stone-800 text-stone-300 hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Error if no product selected */}
            {formErrors.products && (
              <div className="p-3 bg-red-950/60 border border-red-500/50 rounded-xl text-red-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{formErrors.products}</span>
              </div>
            )}

            {/* Product Selection Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
              {availableProducts.map(product => {
                const qty = selectedQuantities[product.id] || 0;
                const isSelected = qty > 0;
                const isPrimary = product.id === primaryProductId;

                return (
                  <div
                    key={product.id}
                    className={`p-3.5 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-gradient-to-r from-amber-950/60 to-stone-900 border-amber-400/80 shadow-md ring-1 ring-amber-400/40'
                        : 'bg-stone-950/70 border-stone-800 hover:border-stone-700'
                    }`}
                  >
                    {/* Visual Package Thumbnail */}
                    <div className="w-12 h-12 rounded-xl shrink-0 flex items-center justify-center p-1 bg-stone-900 border border-stone-800 relative overflow-hidden">
                      <ProductPackageVisual imageType={product.imageType} name={product.name} />
                      {isPrimary && (
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-stone-900" title="Key Recipe Ingredient" />
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <strong className="text-xs sm:text-sm font-bold text-white truncate block">
                          {product.name}
                        </strong>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-stone-400 mt-0.5">
                        <span>{product.weight}</span>
                        <span>•</span>
                        <span className="text-amber-300 font-bold">₹{product.price}</span>
                        {product.originalPrice > product.price && (
                          <span className="line-through text-stone-500 text-[10px]">₹{product.originalPrice}</span>
                        )}
                        {isPrimary && (
                          <span className="bg-emerald-900/60 text-emerald-300 text-[9px] font-bold px-1.5 py-0.2 rounded">
                            Recipe Match
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Interactive Quantity Selection Bar */}
                    <div className="shrink-0 flex items-center gap-1.5 bg-stone-900/90 p-1 rounded-xl border border-stone-700">
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(product.id, 1)}
                          className="px-2.5 py-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 text-xs font-black rounded-lg transition-all active:scale-95 flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Add</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleQuantityChange(product.id, -1)}
                            className="w-6 h-6 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 flex items-center justify-center transition-colors cursor-pointer text-xs"
                            title="Decrease Quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-5 text-center font-mono font-bold text-xs text-amber-200">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleQuantityChange(product.id, 1)}
                            className="w-6 h-6 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 flex items-center justify-center font-bold transition-colors cursor-pointer text-xs"
                            title="Increase Quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Order Summary Strip */}
            <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-stone-300">Selected Items:</span>
                    <strong className="text-white font-bold">{totalItemsCount} Packs</strong>
                    <span className="text-stone-500">•</span>
                    <span className="text-stone-300">Estimated Total:</span>
                    <strong className="text-amber-300 font-mono text-sm font-black">₹{subtotal}</strong>
                  </div>
                  <div className="text-[11px] mt-0.5">
                    {isFreeDelivery ? (
                      <span className="text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Qualified for FREE Express Door Delivery!
                      </span>
                    ) : (
                      <span className="text-amber-300/80">
                        Add ₹{amountNeededForFreeDelivery} more to get <strong className="text-amber-200">FREE Delivery</strong> (Min ₹500)
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {totalItemsCount > 0 && (
                <button
                  type="button"
                  onClick={handleAddAllToCartAndCheckout}
                  className="px-3.5 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-200 hover:text-white border border-stone-700 transition-all text-xs font-semibold flex items-center gap-1.5 cursor-pointer self-end sm:self-auto"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
                  <span>Add to Cart ({totalItemsCount})</span>
                </button>
              )}
            </div>
          </div>

          {/* 2. CUSTOMER DELIVERY FORM */}
          <form onSubmit={handleWhatsAppOrder} className="space-y-4 pt-4 border-t border-stone-800">
            <h3 className="text-base font-bold text-amber-200 flex items-center gap-2">
              <User className="w-4 h-4 text-amber-400" />
              <span>Step 2: Enter Delivery Details for WhatsApp Confirmation</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              
              {/* Full Name */}
              <div>
                <label className="block text-stone-300 font-semibold mb-1">
                  Full Name <span className="text-amber-400">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Ramesh Reddy / Priya Sharma"
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl pl-9 pr-3 py-2.5 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
                {formErrors.name && (
                  <p className="text-red-400 text-[11px] mt-1">{formErrors.name}</p>
                )}
              </div>

              {/* Mobile / WhatsApp */}
              <div>
                <label className="block text-stone-300 font-semibold mb-1">
                  Mobile / WhatsApp Number <span className="text-amber-400">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-stone-500 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl pl-9 pr-3 py-2.5 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>
                {formErrors.phone && (
                  <p className="text-red-400 text-[11px] mt-1">{formErrors.phone}</p>
                )}
              </div>

              {/* Delivery Address */}
              <div className="sm:col-span-2">
                <label className="block text-stone-300 font-semibold mb-1">
                  Delivery Address (Flat / House No., Street, Colony) <span className="text-amber-400">*</span>
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-stone-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="House No, Landmark, Street / Apartment name"
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl pl-9 pr-3 py-2.5 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
                {formErrors.address && (
                  <p className="text-red-400 text-[11px] mt-1">{formErrors.address}</p>
                )}
              </div>

              {/* City */}
              <div>
                <label className="block text-stone-300 font-semibold mb-1">
                  City / Town <span className="text-amber-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  placeholder="e.g. Hyderabad / Guntur / Bengaluru"
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2.5 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-400"
                />
                {formErrors.city && (
                  <p className="text-red-400 text-[11px] mt-1">{formErrors.city}</p>
                )}
              </div>

              {/* Pincode & State */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-stone-300 font-semibold mb-1">
                    Pincode <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    required
                    value={customerPincode}
                    onChange={(e) => setCustomerPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="6 Digits"
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2.5 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-400 font-mono"
                  />
                  {formErrors.pincode && (
                    <p className="text-red-400 text-[11px] mt-1">{formErrors.pincode}</p>
                  )}
                </div>

                <div>
                  <label className="block text-stone-300 font-semibold mb-1">
                    State
                  </label>
                  <select
                    value={customerState}
                    onChange={(e) => setCustomerState(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2.5 text-stone-100 focus:outline-none focus:border-amber-400 cursor-pointer"
                  >
                    <option value="Telangana">Telangana</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Other">Other State in India</option>
                  </select>
                </div>
              </div>

              {/* Cooking / Delivery Note */}
              <div className="sm:col-span-2">
                <label className="block text-stone-300 font-semibold mb-1">
                  Optional Cooking / Grain Notes
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 text-stone-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={cookingNote}
                    onChange={(e) => setCookingNote(e.target.value)}
                    placeholder="e.g. Please send freshly unpolished grain batch, need for diabetic diet"
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl pl-9 pr-3 py-2.5 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

            </div>

            {/* Farm Trust Bar */}
            <div className="bg-amber-950/30 border border-amber-500/20 p-3 rounded-2xl flex items-center justify-between gap-2 text-xs text-amber-200/90">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Unpolished Single-Origin Deccan Millets • Zero Preservatives • Direct Farm Gate Supply</span>
              </div>
              <span className="text-[11px] font-mono text-amber-300 font-bold hidden sm:inline">
                Helpline: {OFFICIAL_PHONE}
              </span>
            </div>

            {/* Modal Bottom Action Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleAddAllToCartAndCheckout}
                  className="flex-1 sm:flex-initial px-5 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-200 hover:text-white border border-stone-600 transition-all text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-amber-400" />
                  <span>Add to Cart & Checkout</span>
                </button>

                <button
                  type="submit"
                  className="flex-1 sm:flex-initial px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white text-xs font-black shadow-lg hover:shadow-emerald-900/40 transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Order via WhatsApp (₹{subtotal})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </form>

        </div>

      </div>
    </div>
  );
};
