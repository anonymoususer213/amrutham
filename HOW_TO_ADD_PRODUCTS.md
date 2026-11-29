# How to Add a Product Manually — Step-by-Step Guide

This guide walks you from top to bottom through adding a new product to the **Amrutham** web application.

---

## Table of Contents
1. [Architecture Overview](#1-architecture-overview)
2. [Step 1: Prepare and Add Product Images](#step-1-prepare-and-add-product-images)
3. [Step 2: Add Product Data to `products.js`](#step-2-add-product-data-to-productsjs)
4. [Step 3: Add to Homepage Carousel (`App.jsx`)](#step-3-add-to-homepage-carousel-appjsx)
5. [Step 4: Verification and Testing](#step-4-verification-and-testing)
6. [Ready-to-Use Copy-Paste Template](#ready-to-use-copy-paste-template)
7. [Troubleshooting & FAQs](#troubleshooting--faqs)

---

## 1. Architecture Overview

Adding a product involves **two files** and **one asset folder**:

| File / Folder | Purpose |
| :--- | :--- |
| **`public/assets/`** | Contains product packaging images (transparent PNG cutouts) and nutrition cards. |
| **`src/data/products.js`** | **Single source of truth**: contains identity, pricing, nutrition, benefits, ingredients, and recipes. Automatically syncs with Cart, WhatsApp ordering, and Product Detail views. |
| **`src/App.jsx`** | Lists products displayed on the homepage showcase carousel (`CAROUSEL_PRODUCTS`). |

---

## Step 1: Prepare and Add Product Images

Each product supports up to two images in the gallery:
1. **Primary Pack Image** (Required): A transparent PNG cutout of the 3D product box (recommended size: `~700 × 980 px`).
2. **Nutrition / Recipe Card** (Optional): A branded JPEG card showing the nutrition table and recipe ideas (recommended size: `~800 × 1000 px`).

### Where to save them
Place your images in:
```text
public/assets/product-<your-product-slug>.png
public/assets/<your-product-slug>-nutrition.jpg
```
*(Example: `product-pearl-millet.png` and `pearl-millet-nutrition.jpg`)*

> [!TIP]
> **Removing black backgrounds automatically using Python (Pillow):**
> If you have a 3D box mockup with a solid black background, you can convert it to transparent PNG with this snippet:
> ```python
> from PIL import Image
> 
> img = Image.open("input_mockup.jpg").convert("RGBA")
> new_data = []
> for item in img.getdata():
>     brightness = max(item[0], item[1], item[2])
>     if brightness <= 18:
>         new_data.append((item[0], item[1], item[2], 0))  # Transparent
>     elif brightness < 32:
>         alpha = int(((brightness - 18) / (32 - 18)) * 255)
>         new_data.append((item[0], item[1], item[2], alpha))
>     else:
>         new_data.append((item[0], item[1], item[2], 255))
> 
> img.putdata(new_data)
> bbox = img.getbbox()
> if bbox:
>     img = img.crop(bbox)
> img.save("public/assets/product-new-item.png", "PNG")
> ```

---

## Step 2: Add Product Data to `products.js`

Open [`src/data/products.js`](file:///c:/Users/raghu/OneDrive/Desktop/Amrutham/code/src/data/products.js).

Add a new product object inside the `export const PRODUCTS = [...]` array.

### Field Explanation

| Field | Type | Description | Example |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Unique URL-friendly slug | `'finger-millet-flour'` |
| `name` | `string` | English product name | `'Finger Millet Flour'` |
| `tamilName` | `string` | Tamil product name | `'ராகி மாவு'` |
| `category` | `string` | Uppercase category badge | `'TRADITIONAL MILLET FLOUR'` |
| `tagline` | `string` | Short subtitle | `'Calcium-rich whole finger millet...'` |
| `shortDescription` | `string` | Paragraph shown under product title | `'Amrutham Finger Millet Flour...'` |
| `fullDescription` | `string` | Expanded description | `'Stone-ground from 100% whole...'` |
| `dietaryClassification` | `string` | Vegetarian text | `'100% Vegetarian (Green dot mark)'` |
| `isVegetarian` | `boolean` | `true` renders green veg symbol badge | `true` |
| `packagingNote` | `string` | Optional note on package text | `'Note: Printed as "Net Wight 500g"'` |
| `defaultSize` | `string` | Default pack size selected | `'500g'` |
| `packSizes` | `array` | Pack sizes and prices | `[{ size: '500g', price: 54, label: '500g (Standard Pack)' }]` |
| `images` | `array` | Gallery image objects | `[{ url: '/assets/...png', alt: '...' }]` |
| `topBadges` | `array` | 2 cards at the top right | `[{ title: 'Made with', subtitle: '100% Ragi', icon: 'grain' }]` |
| `benefits` | `array` | 4 benefit cards | `[{ id: 'b1', title: '...', subtitle: '...' }]` |
| `accordions` | `array` | Accordion sections: `ingredients`, `nutritional-info`, `recipes`, `storage-shelf-life` | *(See template below)* |

---

## Step 3: Add to Homepage Carousel (`App.jsx`)

To display your new product in the **"Made for Every Kitchen"** interactive carousel on the homepage:

1. Open [`src/App.jsx`](file:///c:/Users/raghu/OneDrive/Desktop/Amrutham/code/src/App.jsx).
2. Locate `CAROUSEL_PRODUCTS` at lines 15–35:
```javascript
const CAROUSEL_PRODUCTS = [
  {
    id: 'traditional-health-mix',
    name: 'TRADITIONAL HEALTH MIX',
    image: '/assets/product-health-mix.png',
    alt: 'Amrutham Traditional Health Mix Sathu Maavu'
  },
  {
    id: 'pearl-millet-flour',
    name: 'PEARL MILLET FLOUR',
    image: '/assets/product-pearl-millet.png',
    alt: 'Amrutham Pearl Millet Flour Kambu Maavu'
  },
  {
    id: 'finger-millet-flour',
    name: 'FINGER MILLET FLOUR',
    image: '/assets/product-finger-millet.png',
    alt: 'Amrutham Finger Millet Flour Ragi Maavu'
  },
  {
    id: 'black-urad-dal-powder',
    name: 'BLACK URAD DAL POWDER',
    image: '/assets/product-black-urad.png',
    alt: 'Amrutham Black Urad Dal Kanji Powder'
  }
];
```
3. Add your new item matching the exact `id` used in `products.js`.

---

## Step 4: Verification and Testing

1. **Start the local dev server**:
   ```bash
   npm run dev
   ```
2. **Check the product in browser**:
   - Homepage carousel: `http://localhost:5173/`
   - Direct product detail view: `http://localhost:5173/#product/<your-product-slug>`
3. **Verify features**:
   - [ ] Price and weight tag render accurately.
   - [ ] Vegetarian green dot badge is visible.
   - [ ] Image gallery clicks between pack image and nutrition card.
   - [ ] "Order on WhatsApp" button creates a pre-filled WhatsApp link with the correct item name and price.
   - [ ] "Add to Cart" increments cart badge and displays in the slide-out Cart panel.
   - [ ] Recipe badges render inside the accordion.
4. **Compile production build** (ensures zero syntax errors):
   ```bash
   npm run build
   ```

---

## Ready-to-Use Copy-Paste Template

Copy this template, replace the placeholders, and paste it into `src/data/products.js`:

```javascript
  {
    id: 'your-product-slug', // e.g., 'foxtail-millet-flour'
    name: 'Product Name', // e.g., 'Foxtail Millet Flour'
    tamilName: 'பொருளின் தமிழ் பெயர்', // e.g., 'தினை மாவு'
    category: 'TRADITIONAL MILLET FLOUR',
    tagline: 'Short catchy tagline describing the product',
    shortDescription: '1 to 2 sentences describing the core health benefits, taste, and everyday utility.',
    fullDescription: 'Detailed paragraph elaborating on heritage, slow processing, firewood roasting, or stone milling.',
    dietaryClassification: '100% Vegetarian (Green dot mark)',
    isVegetarian: true,
    packagingNote: 'Note: Printed as "Net Wight 500g" on the front design', // Optional
    defaultSize: '500g',
    packSizes: [
      { size: '500g', price: 60, label: '500g (Standard Pack)' }
      // If product has multiple sizes, add more objects here:
      // { size: '1kg', price: 115, label: '1kg (Value Pack)' }
    ],
    images: [
      {
        url: '/assets/product-your-product-slug.png',
        alt: 'Amrutham Product Name pack'
      },
      {
        url: '/assets/your-product-slug-nutrition.jpg',
        alt: 'Amrutham Product Name Nutritional Information'
      }
    ],
    topBadges: [
      {
        title: 'Made with',
        subtitle: '100% Pure Ingredient',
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
        title: 'First Key Benefit',
        subtitle: 'Supporting explanation of benefit 1'
      },
      {
        id: 'b2',
        title: 'Second Key Benefit',
        subtitle: 'Supporting explanation of benefit 2'
      },
      {
        id: 'b3',
        title: 'Third Key Benefit',
        subtitle: 'Supporting explanation of benefit 3'
      },
      {
        id: 'b4',
        title: 'Fourth Key Benefit',
        subtitle: 'Supporting explanation of benefit 4'
      }
    ],
    accordions: [
      {
        id: 'ingredients',
        title: 'INGREDIENTS',
        content: '100% Pure Whole Grains / Seeds / Pulses.'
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
        content: 'Recipe 1, Recipe 2, Recipe 3, Recipe 4'
      },
      {
        id: 'storage-shelf-life',
        title: 'STORAGE & SHELF LIFE',
        content: 'Store in an airtight container in a cool, dry place. Best consumed within 6 months from packaging.'
      }
    ]
  },
```

---

## Troubleshooting & FAQs

### Q1: The product image is broken / not loading
- Make sure the image file is placed in `public/assets/`.
- Ensure the image URL path in `products.js` starts with a leading forward slash: `/assets/product-name.png` (not `./assets/` or `assets/`).
- Vite serves everything in `public/` directly from root `/`.

### Q2: How do I support multiple pack sizes with different prices?
Simply define multiple entries in `packSizes`:
```javascript
packSizes: [
  { size: '250g', price: 35, label: '250g (Pouch)' },
  { size: '500g', price: 65, label: '500g (Standard Pack)' },
  { size: '1kg', price: 125, label: '1kg (Family Pack)' }
]
```
The UI automatically renders pack size pill buttons, recalculates totals, and updates cart pricing dynamically!

### Q3: How do recipes render in the UI?
Any comma-separated string inside `id: 'recipes'` in the `accordions` list is automatically split and formatted as interactive pill badges with star icons.
