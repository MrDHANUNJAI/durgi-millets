export type ProductCategory = 'all' | 'health-mix' | 'bars' | 'grains' | 'festive-gifts';

export interface Product {
  id: string;
  name: string;
  teluguName?: string;
  englishAltName?: string;
  category: 'health-mix' | 'bars' | 'grains' | 'festive-gifts';
  price: number;
  originalPrice: number;
  weight: string;
  badge?: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  description: string;
  shortDesc: string;
  benefits: string[];
  nutritionPer100g: {
    energy?: string;
    protein: string;
    fiber: string;
    carbs?: string;
    calcium?: string;
    iron?: string;
    potassium?: string;
    phosphorus?: string;
  };
  glycemicIndex?: 'Low' | 'Very Low' | 'Medium' | 'Medium-Low';
  ingredients: string[];
  howToUse?: string;
  colorTheme: {
    bgLight: string;
    border: string;
    accent: string;
    grainColor: string;
  };
  imageType: 'hero_malt' | 'millet_bar' | 'gift_box' | 'pouch_barnyard' | 'pouch_foxtail' | 'pouch_finger' | 'pouch_browntop' | 'pouch_pearl' | 'pouch_jowar' | 'pouch_kodo' | 'pouch_little';
  festivalCode?: string;
  discountNote?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedWeight?: string;
}

export interface FestiveCoupon {
  code: string;
  festivalName: string;
  discountPercent?: number;
  flatDiscount?: number;
  minOrder: number;
  description: string;
  validity: string;
  badgeColor: string;
}

export interface OrderDetails {
  orderId: string;
  date: string;
  customerName: string;
  phone: string;
  altPhone?: string;
  email?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: 'whatsapp';
  items: CartItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shippingFee: number;
  total: number;
  status: 'confirmed' | 'processing' | 'out_for_delivery' | 'delivered';
}

export interface RecipeStepDetail {
  stepNum: number;
  title: string;
  instruction: string;
  tip?: string;
  image?: string;
}

export interface Recipe {
  id: string;
  title: string;
  teluguTitle?: string;
  category: 'Drink' | 'Breakfast' | 'Snack' | 'Lunch' | 'Dessert';
  prepTime: string;
  cookTime: string;
  servings: number;
  milletType: string;
  description: string;
  imageUrl: string;
  badge?: string;
  ingredients: string[];
  steps: string[];
  stepDetails?: RecipeStepDetail[];
  healthBenefit: string;
  proTip?: string;
}
