import React, { useState } from 'react';
import { CartItem, OrderDetails } from '../types';
import { OFFICIAL_PHONE, OFFICIAL_PHONE_RAW } from '../data/products';
import { buildCartWhatsAppLink } from '../utils/whatsapp';
import { CheckCircle2, QrCode, Printer, ShoppingBag, ShieldCheck, ArrowRight, Truck } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onClearCart
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    altPhone: '',
    email: '',
    address: '',
    landmark: '',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500001',
    coupon: '',
    notes: ''
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderDetails | null>(null);
  const [showUpiScanner, setShowUpiScanner] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shippingFee = subtotal >= 499 ? 0 : 50;
  const grandTotal = subtotal + shippingFee;

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Full name is required';
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      errors.phone = 'Please enter a valid 10-digit Indian mobile number';
    }
    if (!formData.address.trim()) errors.address = 'Street address is required';
    if (!formData.pincode.trim() || !/^\d{6}$/.test(formData.pincode.trim())) {
      errors.pincode = 'Please enter a valid 6-digit Pincode';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const generatedId = `DM-${Date.now().toString().slice(-6)}`;
    const newOrder: OrderDetails = {
      orderId: generatedId,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      customerName: formData.name,
      phone: formData.phone,
      altPhone: formData.altPhone,
      email: formData.email,
      address: `${formData.address}${formData.landmark ? `, Near: ${formData.landmark}` : ''}`,
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode,
      paymentMethod: 'whatsapp',
      items: [...items],
      subtotal,
      discount: 0,
      shippingFee,
      total: grandTotal,
      status: 'confirmed'
    };

    setTimeout(() => {
      setCompletedOrder(newOrder);
      setIsSubmitting(false);
      onClearCart();

      // Open WhatsApp automatically with professional Mart Billing format
      const link = buildCartWhatsAppLink(items, subtotal, 0, grandTotal, {
        orderId: generatedId,
        name: formData.name,
        phone: formData.phone,
        altPhone: formData.altPhone,
        email: formData.email,
        address: formData.address,
        landmark: formData.landmark,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        coupon: formData.coupon,
        notes: formData.notes
      });
      window.open(link, '_blank');
    }, 400);
  };

  const handlePrint = () => {
    window.print();
  };

  const upiId = '7207012233@ybl';
  const upiPayableAmount = completedOrder ? completedOrder.total : grandTotal;
  const upiString = `upi://pay?pa=${upiId}&pn=Durgi%20Millets%20Mart&am=${upiPayableAmount}&cu=INR&tn=Order-${completedOrder?.orderId || 'DM-CHECKOUT'}`;
  const upiQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiString)}&bgcolor=ffffff&color=292524&margin=1`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-stone-50 rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto border border-amber-300 shadow-2xl relative flex flex-col">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950 text-amber-50 flex items-center justify-between border-b border-amber-900 sticky top-0 z-10">
          <h3 className="font-black text-base sm:text-lg font-serif text-amber-100">
            {completedOrder ? 'Order Invoice Generated' : 'Direct Mart Order & Doorstep Delivery'}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-amber-800 text-amber-200 font-bold text-lg leading-none cursor-pointer"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-8">
          {completedOrder ? (
            /* Order Success View */
            <div className="space-y-6 text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-800 font-black text-2xl shadow-inner">
                <CheckCircle2 className="w-8 h-8 text-emerald-700" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-extrabold text-emerald-800 uppercase tracking-wider bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  Retail Order Logged Successfully
                </span>
                <h2 className="text-2xl sm:text-3xl font-black font-serif text-amber-950 mt-2">
                  Thank You, {completedOrder.customerName}!
                </h2>
                <p className="text-xs sm:text-sm text-stone-600">
                  Your retail invoice <strong>#{completedOrder.orderId}</strong> has been created and sent to our dispatch team on WhatsApp.
                </p>
              </div>

              {/* Order Receipt Box (Mart Invoice Style) */}
              <div className="bg-white p-5 rounded-2xl border border-amber-200 text-left text-xs space-y-3 shadow-xs">
                <div className="flex justify-between border-b border-amber-100 pb-2">
                  <div>
                    <span className="text-stone-400 block text-[10px]">INVOICE NUMBER</span>
                    <strong className="font-mono text-amber-950 font-bold">{completedOrder.orderId}</strong>
                  </div>
                  <div className="text-right">
                    <span className="text-stone-400 block text-[10px]">DATE & TIME</span>
                    <strong className="text-stone-800">{completedOrder.date}</strong>
                  </div>
                </div>

                {/* Items Summary */}
                <div className="space-y-1 py-1">
                  <span className="text-stone-500 font-bold text-[11px] block">Itemized Particulars:</span>
                  {completedOrder.items.map(item => (
                    <div key={item.product.id} className="flex justify-between text-stone-700">
                      <span>• {item.product.name} ({item.product.weight}) x {item.quantity}</span>
                      <span className="font-bold text-amber-950">Rs. {(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-amber-100 pt-2 flex justify-between font-extrabold text-sm text-amber-950">
                  <span>Net Payable Amount:</span>
                  <span>Rs. {completedOrder.total.toFixed(2)}</span>
                </div>

                <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-[11px] text-amber-900 leading-relaxed">
                  <strong>Delivery Destination:</strong> {completedOrder.address}, {completedOrder.city}, {completedOrder.state} - {completedOrder.pincode}
                  <br />
                  <strong>Customer Contact:</strong> {completedOrder.phone}
                </div>
              </div>

              {/* Instant UPI Scanner Toggle */}
              <div className="bg-stone-900 text-amber-100 rounded-2xl p-4 border border-amber-500/30 text-left space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <QrCode className="w-5 h-5 text-amber-400" />
                    <div>
                      <strong className="text-sm font-bold text-white block">
                        Scan & Pay via UPI QR
                      </strong>
                      <span className="text-[11px] text-stone-400">
                        Pay Rs. {completedOrder.total.toFixed(2)} using Google Pay, PhonePe, Paytm or BHIM
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowUpiScanner(!showUpiScanner)}
                    className="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-lg transition-colors cursor-pointer"
                  >
                    {showUpiScanner ? 'Hide QR' : 'Show UPI QR'}
                  </button>
                </div>

                {showUpiScanner && (
                  <div className="pt-3 border-t border-white/10 text-center space-y-3">
                    <div className="p-3 bg-white rounded-xl inline-block shadow-lg">
                      <img
                        src={upiQrUrl}
                        alt="UPI Payment QR Code"
                        className="w-40 h-40 mx-auto"
                      />
                    </div>
                    <div className="text-xs text-stone-300">
                      Merchant VPA: <strong className="text-amber-300 font-mono">{upiId}</strong>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <a
                  href={buildCartWhatsAppLink(
                    completedOrder.items,
                    completedOrder.subtotal,
                    completedOrder.discount,
                    completedOrder.total,
                    {
                      orderId: completedOrder.orderId,
                      name: completedOrder.customerName,
                      phone: completedOrder.phone,
                      address: completedOrder.address,
                      city: completedOrder.city,
                      state: completedOrder.state,
                      pincode: completedOrder.pincode
                    }
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-600 hover:to-teal-700 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 text-center cursor-pointer"
                >
                  <span>Verify Bill on WhatsApp ({OFFICIAL_PHONE})</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <div className="flex gap-2">
                  <button
                    onClick={handlePrint}
                    className="flex-1 py-2.5 bg-white border border-amber-300 text-amber-950 font-bold rounded-xl text-xs hover:bg-amber-50 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Bill</span>
                  </button>

                  <button
                    onClick={onClose}
                    className="flex-1 py-2.5 bg-gradient-to-r from-amber-700 to-amber-900 text-white font-bold rounded-xl text-xs hover:from-amber-600 hover:to-amber-800 cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Checkout Form View */
            <form onSubmit={handlePlaceOrder} className="space-y-5">
              {/* Order Quick Summary */}
              <div className="bg-amber-100/70 p-3.5 rounded-2xl border border-amber-300 text-xs flex items-center justify-between">
                <div>
                  <span className="font-bold text-amber-950 block">
                    {items.length} item(s) in Cart
                  </span>
                  <span className="text-stone-600">
                    {items.map(i => i.product.name.split(' ')[0]).join(', ')}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-stone-500 block">Total Payable</span>
                  <span className="text-base font-black text-amber-950">Rs. {grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Direct WhatsApp Ordering Notice */}
              <div className="bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 p-4 rounded-2xl border border-amber-500/40 text-amber-100 flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center flex-shrink-0 border border-amber-400/30">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-xs">
                  <strong className="text-white font-black block text-sm">
                    Professional Mart Invoice Generation
                  </strong>
                  <p className="text-stone-300 mt-0.5 leading-relaxed">
                    Provide your delivery destination below. Your retail cash memo will be formatted automatically and dispatched to our official support team at <strong>{OFFICIAL_PHONE}</strong>.
                  </p>
                </div>
              </div>

              {/* Delivery Details */}
              <div className="space-y-3">
                <h4 className="font-bold text-amber-950 text-sm">
                  Doorstep Delivery Address:
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Full Customer Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Reddy"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-white border border-amber-300 rounded-xl focus:ring-1 focus:ring-amber-700 focus:outline-none"
                    />
                    {formErrors.name && <span className="text-[11px] text-red-600 font-semibold">{formErrors.name}</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Contact Phone (WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-white border border-amber-300 rounded-xl focus:ring-1 focus:ring-amber-700 focus:outline-none"
                    />
                    {formErrors.phone && <span className="text-[11px] text-red-600 font-semibold">{formErrors.phone}</span>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Street Address / Flat No / House Name *
                  </label>
                  <textarea
                    rows={2}
                    placeholder="House / Flat No, Street name, Colony, Locality"
                    value={formData.address}
                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-white border border-amber-300 rounded-xl focus:ring-1 focus:ring-amber-700 focus:outline-none"
                  />
                  {formErrors.address && <span className="text-[11px] text-red-600 font-semibold">{formErrors.address}</span>}
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={e => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-white border border-amber-300 rounded-xl focus:ring-1 focus:ring-amber-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      State *
                    </label>
                    <select
                      value={formData.state}
                      onChange={e => setFormData({ ...formData, state: e.target.value })}
                      className="w-full px-2 py-2 text-xs bg-white border border-amber-300 rounded-xl focus:ring-1 focus:ring-amber-700 focus:outline-none font-semibold text-stone-800"
                    >
                      <option value="Telangana">Telangana</option>
                      <option value="Andhra Pradesh">Andhra Pradesh</option>
                      <option value="Karnataka">Karnataka</option>
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Other State">Other State (India)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Pincode *
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={formData.pincode}
                      onChange={e => setFormData({ ...formData, pincode: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-white border border-amber-300 rounded-xl focus:ring-1 focus:ring-amber-700 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-emerald-700 via-teal-800 to-emerald-900 hover:from-emerald-600 hover:to-teal-700 text-white rounded-2xl font-black text-sm sm:text-base shadow-xl hover:shadow-2xl transition-all active:scale-95 text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? 'Generating Invoice...' : `Generate WhatsApp Mart Bill (Rs. ${grandTotal.toFixed(2)})`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
