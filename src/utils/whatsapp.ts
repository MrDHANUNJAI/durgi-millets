import { CartItem, Product } from '../types';
import { OFFICIAL_PHONE_RAW, OFFICIAL_PHONE, OFFICIAL_ADDRESS } from '../data/products';

export interface CustomerOrderInfo {
  orderId?: string;
  name?: string;
  phone?: string;
  altPhone?: string;
  email?: string;
  address?: string;
  landmark?: string;
  city?: string;
  state?: string;
  pincode?: string;
  coupon?: string;
  notes?: string;
}

export const generateOrderId = (): string => {
  const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `DM-${dateStr}-${rand}`;
};

export const buildProductWhatsAppLink = (product: Product, quantity = 1): string => {
  const lineTotal = product.price * quantity;
  const originalTotal = product.originalPrice * quantity;
  const savings = originalTotal - lineTotal;
  const orderId = generateOrderId();
  const dateStr = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const lines = [
    '========================================',
    '           DURGI MILLETS MART',
    '      Direct Farm-Gate Retail Store',
    '   Nadergul, R.R. Dist, Telangana - 501510',
    `   Helpline / Orders: ${OFFICIAL_PHONE}`,
    '========================================',
    'RETAIL PURCHASE SLIP / DIRECT ORDER',
    '----------------------------------------',
    `ORDER ID   : ${orderId}`,
    `DATE / TIME: ${dateStr}`,
    'PAYMENT    : Direct UPI / Online Payment',
    '----------------------------------------',
    'ITEM PARTICULARS:',
    `Item Name  : ${product.name}`,
    `Variant    : ${product.weight}`,
    `Unit Price : Rs. ${product.price.toFixed(2)} (MRP: Rs. ${product.originalPrice.toFixed(2)})`,
    `Quantity   : ${quantity} Unit(s)`,
    '----------------------------------------',
    `Subtotal   : Rs. ${lineTotal.toFixed(2)}`,
    savings > 0 ? `Savings    : Rs. ${savings.toFixed(2)} (Direct Mart Discount)` : '',
    'Delivery   : FREE on orders above Rs. 499 (Standard Rs. 50)',
    '----------------------------------------',
    `ESTIMATED TOTAL : Rs. ${lineTotal >= 499 ? lineTotal.toFixed(2) : (lineTotal + 50).toFixed(2)}`,
    '========================================',
    'CUSTOMER ACTION:',
    'Please confirm this order, share delivery address, and provide UPI payment QR code for instant dispatch.',
    '========================================'
  ].filter(Boolean);

  const message = lines.join('\n');
  return `https://wa.me/${OFFICIAL_PHONE_RAW}?text=${encodeURIComponent(message)}`;
};

export const buildCartWhatsAppLink = (
  items: CartItem[],
  subtotal: number,
  discount: number,
  total: number,
  customerInfo?: CustomerOrderInfo
): string => {
  const orderId = customerInfo?.orderId || generateOrderId();
  const dateStr = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const totalUnits = items.reduce((acc, item) => acc + item.quantity, 0);
  const isFreeShipping = subtotal >= 499 || total === subtotal - discount;
  const shippingCharges = isFreeShipping ? 0 : 50;

  const itemLines = items.map((item, idx) => {
    const num = (idx + 1).toString().padStart(2, ' ');
    const name = item.product.name.length > 28 ? item.product.name.slice(0, 25) + '...' : item.product.name;
    const qty = item.quantity.toString().padStart(2, ' ');
    const rate = item.product.price.toFixed(0).padStart(4, ' ');
    const amt = (item.product.price * item.quantity).toFixed(2).padStart(8, ' ');
    return `${num}. ${name}\n    Qty: ${qty} | Rate: Rs.${rate} | Amount: Rs.${amt}`;
  });

  const lines = [
    '========================================',
    '           DURGI MILLETS MART',
    '      Direct Farm-Gate Retail Store',
    '   Plot No. 68, Venkatadhri Nivas, Nadergul,',
    '   Balapur, R.R. Dist, Telangana - 501510',
    `   Helpline / Orders: ${OFFICIAL_PHONE}`,
    '========================================',
    'TAX INVOICE / RETAIL ORDER BILL',
    '----------------------------------------',
    `INVOICE NO : ${orderId}`,
    `DATE / TIME: ${dateStr}`,
    'PAYMENT    : WhatsApp Order (UPI / Cash on Delivery)',
    'STATUS     : Order Logged (Pending Dispatch)',
    '----------------------------------------',
    'CUSTOMER & DELIVERY PARTICULARS:'
  ];

  if (customerInfo && customerInfo.name) {
    lines.push(`Customer Name : ${customerInfo.name}`);
    lines.push(`Contact Phone : ${customerInfo.phone || 'Provided in chat'}`);
    if (customerInfo.altPhone) {
      lines.push(`Alternate Tel : ${customerInfo.altPhone}`);
    }
    if (customerInfo.email) {
      lines.push(`Email Address : ${customerInfo.email}`);
    }
    const fullAddress = [
      customerInfo.address,
      customerInfo.landmark ? `Near: ${customerInfo.landmark}` : '',
      customerInfo.city ? `${customerInfo.city}, ${customerInfo.state || 'Telangana'}` : '',
      customerInfo.pincode ? `Pincode: ${customerInfo.pincode}` : ''
    ].filter(Boolean).join(', ');

    lines.push(`Delivery Addr : ${fullAddress}`);
  } else {
    lines.push('Customer Name : Direct WhatsApp Shopper');
    lines.push('Delivery Addr : (Address to be confirmed in chat)');
  }

  lines.push('----------------------------------------');
  lines.push('ITEMIZED BILLING PARTICULARS:');
  lines.push('----------------------------------------');
  lines.push(...itemLines);
  lines.push('----------------------------------------');
  lines.push(`Total Item Types : ${items.length} Products`);
  lines.push(`Total Quantity   : ${totalUnits} Units`);
  lines.push(`Gross Subtotal   : Rs. ${subtotal.toFixed(2)}`);

  if (discount > 0) {
    const couponLabel = customerInfo?.coupon ? ` (Coupon: ${customerInfo.coupon})` : '';
    lines.push(`Discount Applied : -Rs. ${discount.toFixed(2)}${couponLabel}`);
  }

  lines.push(`Delivery Charges : Rs. ${shippingCharges.toFixed(2)} ${isFreeShipping ? '(FREE DELIVERY)' : '(Standard)'}`);
  lines.push('----------------------------------------');
  lines.push(`NET AMOUNT DUE   : Rs. ${total.toFixed(2)}`);
  lines.push('========================================');
  
  if (customerInfo?.notes) {
    lines.push(`Customer Notes   : ${customerInfo.notes}`);
    lines.push('----------------------------------------');
  }

  lines.push('ORDER VERIFICATION & DISPATCH:');
  lines.push('1. All millets are 100% unpolished and farm-fresh.');
  lines.push('2. Goods dispatched within 24 hours from Hyderabad.');
  lines.push('3. Please reply with payment confirmation (GPay/PhonePe/UPI) to start packing.');
  lines.push('========================================');
  lines.push('Thank you for shopping at Durgi Millets Mart!');
  lines.push('========================================');

  const message = lines.join('\n');
  return `https://wa.me/${OFFICIAL_PHONE_RAW}?text=${encodeURIComponent(message)}`;
};

export const buildRecipeOrderWhatsAppLink = (recipeTitle: string, milletType: string): string => {
  const lines = [
    '========================================',
    '           DURGI MILLETS MART',
    '      Recipe Ingredient Order Slip',
    '========================================',
    `Recipe Target : ${recipeTitle}`,
    `Required Grain: ${milletType}`,
    '----------------------------------------',
    'Request Type  : Fresh Farm Unpolished Grain Order',
    'Helpline      : +91 7207012233',
    '========================================',
    'Please share fresh stock availability, pouch weights, and pricing for this recipe.',
    '========================================'
  ];
  return `https://wa.me/${OFFICIAL_PHONE_RAW}?text=${encodeURIComponent(lines.join('\n'))}`;
};
