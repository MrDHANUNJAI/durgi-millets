export interface FAQItem {
  id: string;
  category: 'General' | 'Products' | 'Health' | 'Ordering' | 'Storage';
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'What makes Durgi Millets different from market-available millets?',
    answer: 'Unlike commercial millets that undergo mechanical chemical scouring and polishing to look white, Durgi Millets are 100% unpolished. We retain the nutrient-rich outer bran layer, which contains vital prebiotic fiber, natural vitamins, and minerals.'
  },
  {
    id: 'faq-2',
    category: 'Products',
    question: 'What is the benefit of Sprouted Multi Millet Health Mix?',
    answer: 'Sprouting activates dormant plant enzymes, breaks down complex starches into readily absorbable nutrients, reduces anti-nutrients like phytic acid, and increases bioavailable iron and calcium by up to 300%. Our malt is also enriched with pure Moringa leaves and Ashwagandha.'
  },
  {
    id: 'faq-3',
    category: 'Health',
    question: 'Are Durgi Millets suitable for diabetic and BP patients?',
    answer: 'Yes, absolutely. Positive Siridhanya millets (Foxtail, Barnyard, Browntop, Little, Kodo) have a low glycemic index (GI 42–52) and a high dietary fiber-to-carbohydrate ratio. They release glucose slowly into the bloodstream, preventing sugar spikes.'
  },
  {
    id: 'faq-4',
    category: 'Ordering',
    question: 'How do I place an order via WhatsApp or Online?',
    answer: 'You can browse products and click "Order via WhatsApp" on any product or cart to send a pre-filled message directly to our helpline (+91 7207012233). You can also complete your order through the website checkout using Cash on Delivery (COD) or instant UPI.'
  },
  {
    id: 'faq-5',
    category: 'Ordering',
    question: 'What are the delivery timelines and shipping charges?',
    answer: 'We deliver across Telangana and Andhra Pradesh within 24 to 48 hours, and pan-India within 3 to 5 business days. Delivery is completely FREE on all orders of ₹499 and above.'
  },
  {
    id: 'faq-6',
    category: 'Storage',
    question: 'What is the shelf life and how should I store the products?',
    answer: 'Our Sprouted Health Mix has a shelf life of 6 months, Nutri Energy Bars have 4 months, and Unpolished Whole Millets have 9 months. Once opened, store in an airtight container in a cool, dry place away from direct sunlight.'
  },
  {
    id: 'faq-7',
    category: 'Products',
    question: 'Are there any added sugars, maida, or preservatives in Nutri Millet Bars?',
    answer: 'No. Durgi Nutri Millet Bars contain ZERO maida, ZERO white refined sugar, and ZERO artificial preservatives. They are naturally sweetened with pure desi jaggery and packed with roasted peanuts and popped ragi.'
  },
  {
    id: 'faq-8',
    category: 'General',
    question: 'Do you provide bulk or customized gift boxes for corporate events and festivals?',
    answer: 'Yes! We customize festive gift hampers with personalized company branding or family greetings for weddings, corporate gifting, and festivals. Contact us directly on +91 7207012233 for tiered wholesale pricing.'
  }
];
