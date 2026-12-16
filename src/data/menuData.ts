export const WHATSAPP_NUMBER = '923300233995';
export const WHATSAPP_DISPLAY = '0330 0233995';

export const FOUNDERS_PHOTO_URL =
  'https://i.ibb.co/ZRhZXxT1/Gemini-Generated-Image-4e1070f6120ce07d.webp';
export const FOUNDERS_FALLBACK_URL =
  '/src/assets/images/founders_dawood_shoaib_1797413574289.jpg';

export const RESTAURANT_INFO = {
  name: 'DASH',
  tagline: 'Modern Chinese Dining & Wok Kitchen',
  address:
    'Lahore–Sheikhupura–Faisalabad Road (near Sada Hussain, Begum Kot Shahdara Town)',
  hours: 'Mon–Sun: 11:30 AM–12:00 AM',
  phoneDisplay: '0330 0233995',
  tiktokUrl: 'https://www.tiktok.com/@dawoodhamid',
  tiktokHandle: '@dawoodhamid',
  instagramUrl: 'https://www.instagram.com/',
  instagramHandle: '@dash.dining',
};

export type MenuCategory =
  | 'All'
  | 'Signature Wok'
  | 'Dim Sum & Starters'
  | 'Noodles & Rice'
  | 'Drinks & Desserts';

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Signature Wok',
  'Dim Sum & Starters',
  'Noodles & Rice',
  'Drinks & Desserts',
];

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  description: string;
  price: number;
  image: string;
  imagePosition?: string;
  cropClass?: string;
  isChefSignature?: boolean;
  isSpicy?: boolean;
  visualTone?: 'photo' | 'elixir-crimson' | 'elixir-matcha' | 'dessert-gold';
}

const IMG_HERO = '/src/assets/images/hero_dash_dining_1797413571026.jpg';
const IMG_WOK = '/src/assets/images/dish_signature_wok_1797413573653.jpg';
const IMG_DIMSUM = '/src/assets/images/dish_dim_sum_1797413572054.jpg';
const IMG_NOODLES = '/src/assets/images/dish_noodles_rice_1797413572741.jpg';
const IMG_AMBIANCE = '/src/assets/images/ambiance_lantern_dining_1797413573079.jpg';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'kung-pao-chicken',
    name: 'DASH Imperial Kung Pao Chicken',
    category: 'Signature Wok',
    description:
      'Wok-seared chicken thighs tossed with roasted peanuts, blistered Szechuan chilies, scallions, and aged black vinegar glaze.',
    price: 1650,
    image: IMG_WOK,
    cropClass: 'scale-[1.5] origin-[22%_62%]',
    isChefSignature: true,
    isSpicy: true,
    visualTone: 'photo',
  },
  {
    id: 'crispy-honey-chili-beef',
    name: 'Crispy Honey Chili Beef',
    category: 'Signature Wok',
    description:
      'Velveted prime beef strips flash-fried until shatter-crisp, lacquered in wildflower honey, charred red chili, and toasted white sesame.',
    price: 2150,
    image: IMG_WOK,
    cropClass: 'scale-[1.6] origin-[82%_52%]',
    isChefSignature: true,
    isSpicy: true,
    visualTone: 'photo',
  },
  {
    id: 'mongolian-black-pepper-tenderloin',
    name: 'Mongolian Black Pepper Tenderloin',
    category: 'Signature Wok',
    description:
      'Wok-charred beef tenderloin medallions seared over high flame with crushed Tellicherry pepper, crispy shallots, and dark soy reduction.',
    price: 2450,
    image: IMG_HERO,
    cropClass: 'scale-[1.7] origin-[65%_82%]',
    visualTone: 'photo',
  },
  {
    id: 'szechuan-dynamite-prawns',
    name: 'Szechuan Dynamite Prawns',
    category: 'Signature Wok',
    description:
      'Jumbo tiger prawns glazed in smoky chili-garlic butter, tingling Szechuan peppercorn oil, and pickled ginger curls.',
    price: 2350,
    image: IMG_DIMSUM,
    cropClass: 'scale-[1.85] origin-[72%_78%]',
    isSpicy: true,
    visualTone: 'photo',
  },
  {
    id: 'truffle-hargow',
    name: 'Truffle Chicken & Prawn Hargow',
    category: 'Dim Sum & Starters',
    description:
      'Translucent crystal-skin dumplings filled with hand-chopped prawn, tender chicken, and shaved black truffle, steamed in charred bamboo.',
    price: 1450,
    image: IMG_DIMSUM,
    cropClass: 'scale-[1.65] origin-[22%_58%]',
    isChefSignature: true,
    visualTone: 'photo',
  },
  {
    id: 'chili-oil-dumplings',
    name: 'Pan-Seared Chili Oil Dumplings',
    category: 'Dim Sum & Starters',
    description:
      'Golden skirted potstickers steeped in house-infused crimson chili oil, aromatic black vinegar, and crisp garlic flakes.',
    price: 1350,
    image: IMG_DIMSUM,
    cropClass: 'scale-[1.7] origin-[82%_72%]',
    isSpicy: true,
    visualTone: 'photo',
  },
  {
    id: 'peking-duck-spring-rolls',
    name: 'Crispy Peking Duck Spring Rolls',
    category: 'Dim Sum & Starters',
    description:
      'Delicate hand-rolled pastry cigars stuffed with slow-roasted shredded duck, julienne cucumber, and sweet hoisin plum dip.',
    price: 1550,
    image: IMG_HERO,
    cropClass: 'scale-[1.85] origin-[92%_58%]',
    visualTone: 'photo',
  },
  {
    id: 'hot-sour-imperial-soup',
    name: 'Hot & Sour Imperial Soup',
    category: 'Dim Sum & Starters',
    description:
      'Slow-simmered shiitake and bamboo shoot broth balanced with white pepper warmth, aged rice vinegar, and silky egg ribbons.',
    price: 980,
    image: IMG_HERO,
    cropClass: 'scale-[1.65] origin-[40%_65%]',
    isSpicy: true,
    visualTone: 'photo',
  },
  {
    id: 'hakka-chicken-chow-mein',
    name: 'Wok-Charred Hakka Chicken Chow Mein',
    category: 'Noodles & Rice',
    description:
      'Hand-pulled wheat noodles kiss-seared in a smoking carbon-steel wok with charred scallions, julienne peppers, and savory dark soy.',
    price: 1490,
    image: IMG_NOODLES,
    cropClass: 'scale-[1.9] origin-[12%_56%]',
    isChefSignature: true,
    visualTone: 'photo',
  },
  {
    id: 'golden-egg-fried-rice',
    name: 'DASH Special Golden Egg Fried Rice',
    category: 'Noodles & Rice',
    description:
      'Fluffy jasmine grains coated in golden free-range egg yolk, roasted garlic confit, crisp spring onions, and toasted sesame.',
    price: 1250,
    image: IMG_NOODLES,
    cropClass: 'scale-[1.9] origin-[88%_56%]',
    visualTone: 'photo',
  },
  {
    id: 'dan-dan-noodles',
    name: 'Dan Dan Spicy Sesame Noodles',
    category: 'Noodles & Rice',
    description:
      'Silky noodles bathed in roasted tahini-chili broth, spiced minced chicken, preserved mustard greens, and crushed peanuts.',
    price: 1550,
    image: IMG_NOODLES,
    cropClass: 'scale-[2.1] origin-[24%_44%]',
    isSpicy: true,
    visualTone: 'photo',
  },
  {
    id: 'crimson-lychee-sparkler',
    name: 'Crimson Lychee & Rose Sparkler',
    category: 'Drinks & Desserts',
    description:
      'Chilled lychee nectar shaken with Damascus rose water, muddled ruby pomegranate, and crisp botanical sparkling tonic.',
    price: 680,
    image: IMG_HERO,
    cropClass: 'scale-[2.2] origin-[10%_58%]',
    isChefSignature: true,
    visualTone: 'elixir-crimson',
  },
  {
    id: 'iced-matcha-jasmine-tea',
    name: 'Iced Matcha Jasmine Tea',
    category: 'Drinks & Desserts',
    description:
      'Ceremonial Uji matcha whisked over cold-brewed Imperial jasmine blossoms and subtle wildflower honey ice.',
    price: 750,
    image: IMG_AMBIANCE,
    cropClass: 'scale-[1.8] origin-[48%_56%]',
    visualTone: 'elixir-matcha',
  },
  {
    id: 'sesame-banana-fritters',
    name: 'Caramelized Sesame Banana Fritters',
    category: 'Drinks & Desserts',
    description:
      'Crisp spun-sugar glazed banana medallions dusted with toasted black sesame and served with Madagascar vanilla bean cream.',
    price: 950,
    image: IMG_HERO,
    cropClass: 'scale-[1.85] origin-[36%_66%]',
    visualTone: 'dessert-gold',
  },
];

export interface AmbianceSlide {
  id: string;
  title: string;
  subtitle: string;
  caption: string;
  image: string;
  imagePosition?: string;
  cropClass?: string;
}

export const AMBIANCE_SHOWCASE: AmbianceSlide[] = [
  {
    id: 'silk-lanterns',
    title: 'Crimson Silk Lanterns',
    subtitle: 'Architectural Glow',
    caption:
      'Hand-stretched crimson silk lanterns suspended beneath charred timber beams cast an intimate, cinema-grade warmth across every booth.',
    image: IMG_AMBIANCE,
    cropClass: 'scale-[1.35] origin-[50%_10%]',
  },
  {
    id: 'cherry-blossom-centerpiece',
    title: 'The Sakura Sanctuary',
    subtitle: 'Midnight Botanicals',
    caption:
      'Our sculptural dark cherry blossom centerpiece sits uplighted in brushed brass, anchoring late-night conversations and celebratory feasts.',
    image: IMG_AMBIANCE,
    cropClass: 'scale-[1.65] origin-[50%_58%]',
  },
  {
    id: 'wok-heirloom-craft',
    title: 'Wok Hei Mastery',
    subtitle: '900°F Carbon Steel',
    caption:
      'Every Kung Pao, tenderloin, and Hakka noodle order is flash-seared to order for unmistakable smoky wok breath and crisp caramelization.',
    image: IMG_WOK,
    imagePosition: '50% 50%',
  },
  {
    id: 'dim-sum-ritual',
    title: 'Bamboo Steamer Rituals',
    subtitle: 'Hand-Pleated Daily',
    caption:
      'Delicate truffle hargow and pan-seared chili oil potstickers arrive steaming at the table on obsidian slate with house-cured sauces.',
    image: IMG_DIMSUM,
    imagePosition: '50% 50%',
  },
];

export interface GuestReview {
  id: string;
  guestName: string;
  role: string;
  dateLabel: string;
  dishOrdered: string;
  quote: string;
}

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    guestName: 'Zainab Tariq',
    role: 'Culinary Critic · Lahore Table Guide',
    dateLabel: 'December 2026',
    dishOrdered: 'Crispy Honey Chili Beef & Truffle Hargow',
    quote:
      'Most Chinese spots compromise either on ambiance or authentic wok heat. DASH nails both—the Crispy Honey Chili Beef stays shatter-crisp to the last bite, and the crimson lantern room feels transported straight from Shanghai.',
  },
  {
    id: 'rev-2',
    guestName: 'Hamza & Ayesha Siddiqui',
    role: 'Anniversary Dinner Guests',
    dateLabel: 'November 2026',
    dishOrdered: 'Mongolian Black Pepper Tenderloin',
    quote:
      'Shoaib personally checked on our table twice and Dawood stopped by with stories that had our whole family laughing. Warm, genuine hospitality paired with the best Hakka chow mein on this side of Lahore.',
  },
  {
    id: 'rev-3',
    guestName: 'Bilal Mansoor',
    role: 'Creative Director · Studio Nine',
    dateLabel: 'November 2026',
    dishOrdered: 'Pan-Seared Chili Oil Dumplings & Lychee Sparkler',
    quote:
      'From the obsidian marble tables to the golden chopsticks and smoky Dan Dan noodles, every detail feels intentional. Ordering ahead on WhatsApp for late-night takeaway has become our studio Friday ritual.',
  },
];
