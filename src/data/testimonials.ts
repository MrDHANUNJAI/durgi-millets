export interface Testimonial {
  id: string;
  customerName: string;
  location: string;
  productPurchased: string;
  rating: number;
  date: string;
  comment: string;
  highlightTag: string;
  healthOutcome: string;
}

export const SOCIAL_PROOF_METRICS = [
  {
    number: '10,000+',
    label: 'Happy Customers',
    subtext: 'Families across Telangana, AP & South India'
  },
  {
    number: '1,000+',
    label: 'Orders Dispatched',
    subtext: 'Fast doorstep delivery with fresh batches'
  },
  {
    number: '10+',
    label: 'Wholesome Products',
    subtext: 'Sprouted malts, positive grains & nutri bars'
  },
  {
    number: '4.9 ★',
    label: 'Average Rating',
    subtext: 'Based on 500+ verified customer reviews'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    customerName: 'Srinivasa Rao K.',
    location: 'Kukatpally, Hyderabad',
    productPurchased: 'Sprouted Multi Millet Health Mix (Malt)',
    rating: 5,
    date: 'August 2024',
    highlightTag: 'Diabetes & Energy',
    comment: 'My morning fasting sugar dropped from 158 to 118 mg/dL within 6 weeks of replacing white rice and sugary tea with Durgi Sprouted Health Mix. Very light on the stomach, no morning lethargy!',
    healthOutcome: 'Controlled blood sugar & zero morning fatigue'
  },
  {
    id: 't-2',
    customerName: 'Padmaja Varma',
    location: 'Banjara Hills, Hyderabad',
    productPurchased: 'Raksha Bandhan Health Gift Hamper',
    rating: 5,
    date: 'August 2024',
    highlightTag: 'Festive Gifting',
    comment: 'Ordered the Rakhi Special Hamper for my brothers in Bengaluru. The packaging with greeting note and nutritious millet bars was so heartwarming! Much healthier than traditional sweets.',
    healthOutcome: 'Perfect healthy alternative to refined sugar sweets'
  },
  {
    id: 't-3',
    customerName: 'Dr. Anand Kumar (MD)',
    location: 'Gachibowli, Hyderabad',
    productPurchased: 'Unpolished Foxtail & Browntop Millets',
    rating: 5,
    date: 'July 2024',
    highlightTag: 'Doctor Verified',
    comment: 'As a physician, I check the bran layer integrity carefully. Durgi Millets are genuinely 100% unpolished Siridhanya. The natural fiber retention and digestive benefits are outstanding.',
    healthOutcome: 'High prebiotic dietary fiber & lower GI'
  },
  {
    id: 't-4',
    customerName: 'Anusha & Ramesh',
    location: 'Vijayawada, Andhra Pradesh',
    productPurchased: 'Nutri Millet Bar (Pack of 10) & Ragi Malt',
    rating: 5,
    date: 'July 2024',
    highlightTag: 'Kids Favorite',
    comment: 'My 7-year-old twin kids love the millet energy bars in their school snack box. No palm oil, no artificial preservatives. And the Ragi Java is a staple for our parents every morning.',
    healthOutcome: 'Kids healthy snacking without junk or refined sugar'
  },
  {
    id: 't-5',
    customerName: 'Kalyan Chakravarthy',
    location: 'Whitefield, Bengaluru',
    productPurchased: '5 Siridhanya Millets Combo Pack',
    rating: 5,
    date: 'August 2024',
    highlightTag: 'Weight Loss',
    comment: 'Lost 4 kgs in 2 months with Khichdi and Dosa recipes from Durgi How to Cook guide! Prompt delivery to Bengaluru within 48 hours of placing WhatsApp order.',
    healthOutcome: 'Sustained satiety & effortless weight management'
  },
  {
    id: 't-6',
    customerName: 'Sunitha Reddy',
    location: 'MVP Colony, Visakhapatnam',
    productPurchased: 'Sprouted Multi Millet Health Mix',
    rating: 5,
    date: 'August 2024',
    highlightTag: 'Post-Workout Shake',
    comment: 'I blend 3 tablespoons of Durgi Sprouted Mix with chilled almond milk and banana after my morning yoga. Tastes heavenly with natural cardamom aroma and zero added sugar!',
    healthOutcome: 'Fast muscle recovery & all-natural stamina'
  }
];
