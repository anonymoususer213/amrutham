// src/data/products.js
// Comprehensive catalog data for Amrutham traditional masalas, flours and health mixes

export const PRODUCTS = [
  {
    id: 'traditional-health-mix',
    name: 'Traditional Health Mix',
    tamilName: 'பாரம்பரிய சத்து மாவு',
    category: 'HERITAGE HEALTH MIX',
    tagline: 'A wholesome blend of millets, pulses, nuts & seeds',
    shortDescription: 'A wholesome nourishing breakfast porridge crafted with a rich blend of millets, whole grains, pulses, and nutrient-dense nuts. Slow-roasted over firewood to maximize bioavailability and digestive wellness for all age groups.',
    fullDescription: 'Amrutham Sathu Maavu is prepared strictly without added sugar, maltodextrin, milk solids, or synthetic flavoring. A complete wholesome meal for growing children, active adults, and elders seeking authentic sustained energy.',
    dietaryClassification: '100% Vegetarian (Green dot mark)',
    isVegetarian: true,
    defaultSize: '250g',
    packSizes: [
      { size: '250g', price: 125, label: '250g (Pouch)' },
      { size: '500g', price: 260, label: '500g (Family Pack)' }
    ],
    images: [
      {
        url: '/assets/product-health-mix.png',
        alt: 'Amrutham Traditional Health Mix Sathu Maavu pack'
      },
      {
        url: '/assets/health-mix-nutrition.jpg',
        alt: 'Amrutham Traditional Health Mix Nutritional Information'
      }
    ],
    topBadges: [
      {
        title: 'Made with',
        subtitle: 'Millets, Pulses & Nuts',
        icon: 'grain'
      },
      {
        title: 'Crafted with',
        subtitle: 'Zero Refined Sugar',
        icon: 'sugar-free'
      }
    ],
    benefits: [
      {
        id: 'b1',
        title: 'Sprouted grains',
        subtitle: 'Higher protein & easy digestion'
      },
      {
        id: 'b2',
        title: '100% natural',
        subtitle: 'Zero preservatives, milk solids or chemicals'
      },
      {
        id: 'b3',
        title: 'Wholesome nutrition',
        subtitle: 'Rich in iron, calcium, fiber & complex carbs'
      },
      {
        id: 'b4',
        title: 'Firewood roasted',
        subtitle: 'Slow artisan roasting for golden nutty aroma'
      }
    ],
    accordions: [
      {
        id: 'ingredients',
        title: 'INGREDIENTS',
        content: 'Millets, Ragi, Bajra, Corn, Jowar, Wheat, Red Rice, Barley, Sago, Green Gram, Fried Gram, Groundnut, Almond, Cashewnut, and Cardamom.'
      },
      {
        id: 'nutritional-info',
        title: 'NUTRITIONAL INFORMATION',
        table: [
          { label: 'Energy', value: '364 kcal' },
          { label: 'Protein', value: '9 g' },
          { label: 'Carbohydrates', value: '76 g' },
          { label: 'Total Sugars', value: '2 g' },
          { label: 'Added Sugars', value: '0 g' },
          { label: 'Dietary Fibre', value: '8 g' },
          { label: 'Total Fat', value: '1 g' },
          { label: 'Saturated Fat', value: '0.8 g' },
          { label: 'Trans Fat', value: '0 g' },
          { label: 'Cholesterol', value: '0 mg' },
          { label: 'Calcium', value: '85 mg' },
          { label: 'Iron', value: '3.5 mg' },
          { label: 'Sodium', value: '15 mg' }
        ]
      },
      {
        id: 'recipes',
        title: 'SUGGESTED PREPARATIONS / RECIPES',
        content: 'Health Mix Porridge (Kanji), Wholesome Milk Drink, Sathu Maavu Ladoo, Sathu Maavu Dosa'
      },
      {
        id: 'storage-shelf-life',
        title: 'STORAGE & SHELF LIFE',
        content: 'Keep in an airtight container in a cool, dry place. Best consumed within 6 months from packaging for maximum sprouted nutrient freshness.'
      }
    ]
  },
  {
    id: 'pearl-millet-flour',
    name: 'Pearl Millet Flour',
    tamilName: 'கம்பு மாவு',
    category: 'TRADITIONAL MILLET FLOUR',
    tagline: 'Ancient stone-ground Bajra / Kambu flour for daily energy & gut wellness',
    shortDescription: 'Amrutham Pearl Millet Flour (கம்பு மாவு) is rich in dietary fibre, iron, protein, and magnesium. Helps improve digestion, manage body weight, maintain healthy blood sugar levels, and provide sustained energy to the body.',
    fullDescription: 'Crafted from 100% selected whole pearl millets (Kambu / Bajra), this stone-ground heritage flour is a staple of traditional Tamil wellness. Packed with essential iron, protein, and bioavailable magnesium, it naturally supports cardiovascular health, digestive balance, and energetic well-being.',
    dietaryClassification: '100% Vegetarian (Green dot mark)',
    isVegetarian: true,
    packagingNote: 'Note: Printed as "Net Wight 500g" on the front design',
    defaultSize: '500g',
    packSizes: [
      { size: '500g', price: 49, label: '500g (Standard Pack)' }
    ],
    images: [
      {
        url: '/assets/product-pearl-millet.png',
        alt: 'Amrutham Pearl Millet Flour (கம்பு மாவு) 500g box'
      },
      {
        url: '/assets/pearl-millet-nutrition.jpg',
        alt: 'Amrutham Pearl Millet Flour Nutritional & Recipe Information'
      }
    ],
    topBadges: [
      {
        title: 'Made with',
        subtitle: '100% Pearl Millet',
        icon: 'grain'
      },
      {
        title: 'Crafted with',
        subtitle: 'Zero Additives',
        icon: 'sugar-free'
      }
    ],
    benefits: [
      {
        id: 'b1',
        title: 'Rich in dietary fibre',
        subtitle: 'Improves digestion & promotes gut health'
      },
      {
        id: 'b2',
        title: 'Iron, protein & magnesium',
        subtitle: 'Replenishes endurance, strength & muscle recovery'
      },
      {
        id: 'b3',
        title: 'Blood sugar balance',
        subtitle: 'Complex low-GI carbs maintain steady energy levels'
      },
      {
        id: 'b4',
        title: 'Heart & weight health',
        subtitle: 'Supports cardiovascular vitality and healthy body weight'
      }
    ],
    accordions: [
      {
        id: 'ingredients',
        title: 'INGREDIENTS',
        content: '100% Pure Whole Pearl Millet (Kambu / Bajra).'
      },
      {
        id: 'nutritional-info',
        title: 'NUTRITIONAL INFORMATION',
        table: [
          { label: 'Calories (Approx. Per 100g)', value: '350–380 kcal' },
          { label: 'Protein', value: '10–12 g' },
          { label: 'Carbohydrates', value: '65–75 g' },
          { label: 'Dietary Fiber', value: '8–12 g' },
          { label: 'Fat', value: '4–6 g' },
          { label: 'Iron', value: '3–8 mg' },
          { label: 'Calcium', value: '10–40 mg' },
          { label: 'Magnesium', value: '100–140 mg' }
        ]
      },
      {
        id: 'recipes',
        title: 'SUGGESTED PREPARATIONS / RECIPES',
        content: 'Kambu Roti, Kambu Porridge, Kambu Dosa, Kambu Cookies'
      },
      {
        id: 'storage-shelf-life',
        title: 'STORAGE & SHELF LIFE',
        content: 'Keep in an airtight container in a dry pantry. Best consumed within 6 months from milling for maximum nutrient potency.'
      }
    ]
  },
  {
    id: 'finger-millet-flour',
    name: 'Finger Millet Flour',
    tamilName: 'ராகி மாவு',
    category: 'TRADITIONAL MILLET FLOUR',
    tagline: 'Calcium-rich whole finger millet (Ragi) flour for bone strength & satiety',
    shortDescription: 'Amrutham Finger Millet Flour (ராகி மாவு) is rich in calcium, iron, and dietary fiber. Helps strengthen bones, supports healthy digestion, and keeps you feeling full for longer — an excellent addition to a healthy, balanced diet.',
    fullDescription: 'Stone-ground from 100% whole finger millets (Ragi / Kezhvaragu), Amrutham Ragi Flour is a trusted traditional staple. Naturally packed with bone-strengthening calcium, iron, and fiber, it delivers wholesome sustenance for active individuals, elders, and growing families.',
    dietaryClassification: '100% Vegetarian (Green dot mark)',
    isVegetarian: true,
    packagingNote: 'Note: Printed as "Net Wight 500g" on the front design',
    defaultSize: '500g',
    packSizes: [
      { size: '500g', price: 54, label: '500g (Standard Pack)' }
    ],
    images: [
      {
        url: '/assets/product-finger-millet.png',
        alt: 'Amrutham Finger Millet Flour (ராகி மாவு) 500g box'
      },
      {
        url: '/assets/finger-millet-nutrition.jpg',
        alt: 'Amrutham Finger Millet Flour Nutritional & Recipe Information'
      }
    ],
    topBadges: [
      {
        title: 'Made with',
        subtitle: '100% Finger Millet',
        icon: 'grain'
      },
      {
        title: 'Rich in',
        subtitle: 'Natural Calcium & Iron',
        icon: 'fiber'
      }
    ],
    benefits: [
      {
        id: 'b1',
        title: 'Rich in calcium & iron',
        subtitle: 'Helps strengthen bones, teeth & supports hemoglobin'
      },
      {
        id: 'b2',
        title: 'High dietary fiber',
        subtitle: 'Supports healthy digestion & gentle gut motility'
      },
      {
        id: 'b3',
        title: 'Long-lasting satiety',
        subtitle: 'Complex slow-release carbohydrates keep you feeling full for longer'
      },
      {
        id: 'b4',
        title: 'Wholesome balanced diet',
        subtitle: 'An excellent nourishing addition to your daily healthy lifestyle'
      }
    ],
    accordions: [
      {
        id: 'ingredients',
        title: 'INGREDIENTS',
        content: '100% Pure Whole Finger Millet (Ragi / Kezhvaragu).'
      },
      {
        id: 'nutritional-info',
        title: 'NUTRITIONAL INFORMATION',
        table: [
          { label: 'Calories (Approx. Per 100g)', value: '350–380 kcal' },
          { label: 'Protein', value: '10–12 g' },
          { label: 'Carbohydrates', value: '65–75 g' },
          { label: 'Dietary Fiber', value: '8–12 g' },
          { label: 'Fat', value: '4–6 g' },
          { label: 'Iron', value: '3–8 mg' },
          { label: 'Calcium', value: '10–40 mg' },
          { label: 'Magnesium', value: '100–140 mg' }
        ]
      },
      {
        id: 'recipes',
        title: 'SUGGESTED PREPARATIONS / RECIPES',
        content: 'Ragi Dosa, Ragi Roti, Ragi Mudde, Ragi Porridge'
      },
      {
        id: 'storage-shelf-life',
        title: 'STORAGE & SHELF LIFE',
        content: 'Keep in an airtight container in a dry pantry. Best consumed within 6 months from milling for maximum nutrient freshness.'
      }
    ]
  },
  {
    id: 'black-urad-dal-powder',
    name: 'Black Urad Dal Powder',
    tamilName: 'பாரம்பரிய கருப்பு உளுந்து கஞ்சி மாவு',
    category: 'TRADITIONAL SUPERFOOD',
    tagline: '100% pure whole unpolished black gram (with skin)',
    shortDescription: 'Our Karuppu Ulundhu flour is an ancient Tamil superfood renowned for bone density, lower-back strengthening, and maternal nourishment. Ground with whole black husk to retain maximum fiber and antioxidants.',
    fullDescription: 'Handcrafted by Amrutham with 100% premium whole unpolished black urad dal (with skin). Ideal for making traditional sweet or savory kali, porridge, and kanji.',
    dietaryClassification: '100% Vegetarian (Green dot mark)',
    isVegetarian: true,
    defaultSize: '500g',
    packSizes: [
      { size: '500g', price: 250, label: '500g (Standard Pack)' }
    ],
    images: [
      {
        url: '/assets/product-black-urad.png',
        alt: 'Amrutham Black Urad Dal Powder pack'
      },
      {
        url: '/assets/black-urad-nutrition.jpg',
        alt: 'Amrutham Black Urad Dal Powder Nutritional Information'
      }
    ],
    topBadges: [
      {
        title: 'Made with',
        subtitle: 'Unpolished Black Urad',
        icon: 'urad'
      },
      {
        title: 'Crafted with',
        subtitle: 'Husk-Rich Fiber',
        icon: 'fiber'
      }
    ],
    benefits: [
      {
        id: 'b1',
        title: 'Bone health',
        subtitle: 'Natural calcium & magnesium powerhouse'
      },
      {
        id: 'b2',
        title: 'Women’s wellness',
        subtitle: 'Traditional nourishment for spinal & joint strength'
      },
      {
        id: 'b3',
        title: 'Unpolished purity',
        subtitle: 'Retains wholesome outer skin & essential minerals'
      },
      {
        id: 'b4',
        title: 'Single-origin purity',
        subtitle: '100% pure whole black gram without additives'
      }
    ],
    accordions: [
      {
        id: 'ingredients',
        title: 'INGREDIENTS',
        content: 'Whole Unpolished Black Urad Dal (with skin).'
      },
      {
        id: 'nutritional-info',
        title: 'NUTRITIONAL INFORMATION',
        table: [
          { label: 'Calories (Per 100g)', value: '341 kcal' },
          { label: 'Protein', value: '25.21 g' },
          { label: 'Carbohydrates', value: '58.99 g' },
          { label: 'Dietary Fiber', value: '18.3 g' },
          { label: 'Total Fat', value: '1.64 g' },
          { label: 'Sugars', value: '0 g' }
        ]
      },
      {
        id: 'recipes',
        title: 'SUGGESTED PREPARATIONS / RECIPES',
        content: 'Ulundhu Kali, Ulundhu Kanji (Sweet / Savory), Black Urad Dosa, Ulundhangali'
      },
      {
        id: 'storage-shelf-life',
        title: 'STORAGE & SHELF LIFE',
        content: 'Store in an airtight container in a dry pantry. Best consumed within 6 months of milling.'
      }
    ]
  }
];

export const AMRUTHAM_PHONE = '+919445831616';
export const AMRUTHAM_PHONE_RAW = '919445831616';
