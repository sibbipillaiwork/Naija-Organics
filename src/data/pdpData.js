export const OUDH_PDP_PRODUCT = {
  id: 'oudh-green-tea-body-cleanser',
  handle: 'oudh-green-tea-body-cleanser',
  title: 'Oudh & Green Tea Body Cleanser',
  subtitle: 'Refreshing antioxidant wash with Glycerin & Vitamin E',
  category: 'body-care',
  categoryLabel: 'Body Care',
  badge: 'COSMOS Organic',
  isEcocertCertified: true,
  rating: 4.8,
  reviewCount: 138,
  organicStats: {
    totalOrganic: '41.20%',
    plantOrganic: '95.80%',
    naturalOrigin: '98.75%',
  },
  image: '/images/prod-oudh-hero.jpg',
  gallery: [
    {
      id: 'slide-hero',
      type: 'image',
      label: 'Hero Bottle',
      src: '/images/prod-oudh-hero.jpg',
      alt: 'Oudh & Green Tea Body Cleanser 200 ml dark amber apothecary bottle with fresh green tea leaves and agarwood chips',
    },
    {
      id: 'slide-lather',
      type: 'image',
      label: 'Botanical Lather',
      src: '/images/prod-oudh-lather.jpg',
      alt: 'Silky creamy botanical foam lather with green tea leaves and golden herbal droplets',
    },
    {
      id: 'slide-back',
      type: 'image',
      label: 'Botanical Sourcing',
      src: '/images/prod-oudh-back.jpg',
      alt: 'Oudh & Green Tea Body Cleanser ingredient botanicals including green tea, grapefruit, rosemary, and agarwood',
    },
    {
      id: 'slide-ecocert',
      type: 'certCard',
      label: 'ECOCERT Seal',
      alt: 'ECOCERT COSMOS-Organic certification breakdown for Oudh & Green Tea Body Cleanser',
    },
  ],
  variants: [
    {
      id: 'single-200',
      label: '200 ml Single',
      packTitle: '200 ml',
      packSub: 'Single',
      shortLabel: 'Single • 200 ml',
      price: 575,
      compareAtPrice: null,
      badge: null,
      sku: 'NO-OGBW-200',
      imageIndex: 0,
      stockNote: 'In stock • Ships in 24–48 hrs',
    },
    {
      id: 'duo-400',
      label: '200 ml × 2 Duo',
      packTitle: '2 × 200 ml',
      packSub: 'Duo Pack',
      shortLabel: 'Duo • 2 × 200 ml',
      price: 1010,
      compareAtPrice: 1150,
      badge: 'Save 12%',
      sku: 'NO-OGBW-DUO',
      imageIndex: 2,
      stockNote: 'Free Pan-India Shipping Unlocked',
    },
    {
      id: 'trio-600',
      label: '200 ml × 3 Value Pack',
      packTitle: '3 × 200 ml',
      packSub: 'Best Value',
      shortLabel: 'Value Pack • 3 × 200 ml',
      price: 1449,
      compareAtPrice: 1725,
      badge: 'Save 16%',
      sku: 'NO-OGBW-TRIO',
      imageIndex: 0,
      stockNote: 'Best value per ml • Free Shipping',
    },
  ],
  visualBenefits: [
    {
      id: 'ben-1',
      tag: 'Active Botanicals',
      title: 'Organic Oudh & Green Tea',
      subline: 'Antioxidant-rich daily refresh',
      image: '/images/prod-oudh-back.jpg',
      metricLabel: 'Botanical Purity',
      metricValue: '41.2% Organic',
      originNote:
        'Resinous Agarwood (Oudh) and antioxidant-dense Camellia sinensis leaves calm oxidative stress and leave a grounded, woody-fresh trail.',
      skinFeel:
        'Wakes up tired skin without synthetic perfume sting — rinses clean with an earthy, lingering serenity ideal for humid and dry climates alike.',
      sensory: [
        { label: 'Antioxidant Calm', level: 92 },
        { label: 'Aroma Longevity', level: 84 },
      ],
      hotspot: {
        x: 68,
        y: 62,
        badge: 'Key Botanical',
        title: 'Agarwood & Leaf Infusion',
        detail: 'Paired with grapefruit & spearmint oils for a crisp, unisex finish.',
      },
    },
    {
      id: 'ben-2',
      tag: 'Barrier Moisture',
      title: 'Plant Glycerin & Vit E',
      subline: 'Locks moisture, zero tightness',
      image: '/images/ecocert-editorial.jpg',
      metricLabel: 'Moisture Lock',
      metricValue: 'Plant Humectant',
      originNote:
        'Non-palm vegetable glycerin draws ambient hydration into the upper epidermis while plant-derived Tocopherol (Vitamin E) cushions the lipid barrier.',
      skinFeel:
        'Silky slip during your shower that leaves skin supple and comfortable even before applying body lotion — zero squeaky dryness.',
      sensory: [
        { label: 'Post-Wash Softness', level: 95 },
        { label: 'Barrier Cushion', level: 90 },
      ],
      hotspot: {
        x: 42,
        y: 44,
        badge: 'Humectant Drop',
        title: 'Glycerin + Tocopherol',
        detail: 'Binds water to skin cells while gently emulsifying daily sweat and SPF.',
      },
    },
    {
      id: 'ben-3',
      tag: 'Verified Standard',
      title: 'COSMOS-Organic Certified',
      subline: 'Strict natural origin standards',
      image: '/images/prod-oudh-hero.jpg',
      metricLabel: 'Natural Origin',
      metricValue: '98.75% Pure',
      originNote:
        'Independently audited by Ecocert Greenlife — from traceable organic sourcing in Karnataka to biodegradable surfactants and recyclable amber bottles.',
      skinFeel:
        'Complete peace of mind for daily whole-body use: no hidden silicones, artificial dyes, phthalates, or petrochemical shortcuts.',
      sensory: [
        { label: 'Natural Origin', level: 99 },
        { label: 'Biodegradability', level: 96 },
      ],
      hotspot: {
        x: 50,
        y: 52,
        badge: 'Small-Batch',
        title: 'ECOCERT Audited Formula',
        detail: 'Crafted in Ankola, Karnataka under strict COSMOS-Organic compliance.',
      },
    },
    {
      id: 'ben-4',
      tag: 'Cloud-Soft Foam',
      title: 'Zero Harsh Sulphates',
      subline: 'Gentle pH-balanced daily cleanse',
      image: '/images/prod-oudh-lather.jpg',
      metricLabel: 'Skin-Friendly pH',
      metricValue: '0% SLS / SLES',
      originNote:
        'Powered by mild coconut-derived glucosides (Coco-Glucoside & Decyl Glucoside) instead of harsh anionic detergents that strip natural oils.',
      skinFeel:
        'Transforms with warm water into a cushiony, micro-bubble lather that lifts impurities effortlessly while keeping sensitive skin calm.',
      sensory: [
        { label: 'Lather Cushion', level: 88 },
        { label: 'Barrier Gentleness', level: 97 },
      ],
      hotspot: {
        x: 56,
        y: 50,
        badge: 'Texture Close-Up',
        title: 'Coco-Glucoside Micro-Foam',
        detail: 'Creamy, sulphate-free slip engineered for twice-daily gentle cleansing.',
      },
    },
  ],
  craftImages: [
    {
      id: 'ing-oudh-greentea',
      src: '/images/ing-oudh-greentea.jpg',
      alt: 'Dewy emerald green tea leaves, resinous agarwood (oudh) wood chips, and cold-pressed botanical oil on travertine',
    },
    {
      id: 'ing-aloe-vite',
      src: '/images/ing-aloe-vite.jpg',
      alt: 'Freshly sliced organic aloe vera fillet with crystal plant gel, vegetable glycerin, and golden Vitamin E droplets',
    },
    {
      id: 'ing-citrus-herbs',
      src: '/images/ing-citrus-herbs.jpg',
      alt: 'Pink grapefruit, garden spearmint, rosemary sprigs, shaved ginger root, and golden essential oil droplets',
    },
    {
      id: 'ing-eucalyptus-mint',
      src: '/images/ing-eucalyptus-mint.jpg',
      alt: 'Fresh silvery-green eucalyptus leaves and crisp garden spearmint sprigs on sunlit travertine',
    },
    {
      id: 'ing-glycerin-rosemary',
      src: '/images/ing-glycerin-rosemary.jpg',
      alt: 'Pure plant glycerin and golden botanical essential oils in carved travertine with rosemary sprigs',
    },
  ],
  ritualSteps: [
    {
      step: '01',
      title: 'Apply',
      caption: 'Dispense onto wet skin',
      cue: '1–2 Pumps',
      image: '/images/ritual-step-apply.jpg',
    },
    {
      step: '02',
      title: 'Lather',
      caption: 'Massage into a gentle lather',
      cue: '30s Massage',
      image: '/images/prod-oudh-lather.jpg',
    },
    {
      step: '03',
      title: 'Rinse',
      caption: 'Rinse clean & pat dry',
      cue: 'Pat Dry',
      image: '/images/ritual-step-rinse.jpg',
    },
  ],
  accordions: [
    {
      id: 'description',
      title: 'Description',
      summary: 'Oudh & Green Tea Organic Body Cleanser',
      body: 'Elevate your daily cleansing routine with Naija ORGANICS Oudh & Green Tea Body Cleanser. Infused with warm Agarwood (Oudh) and antioxidant-rich Green Tea extracts, this sulphate-free wash respects your moisture barrier with organic Aloe juice, plant Glycerin, and Vitamin E.',
    },
    {
      id: 'key-benefits',
      title: 'Key Benefits',
      summary: 'Botanical nourishment for every skin type',
      bullets: [
        {
          heading: 'Organic & Luxury Infusion',
          text: 'Combines grounding Oudh with antioxidant Green Tea for a refreshing daily ritual.',
        },
        {
          heading: 'Deep Hydration',
          text: 'Organic aloe juice and plant glycerin lock in softness with zero post-rinse tightness.',
        },
        {
          heading: 'Zero Harsh Sulphates',
          text: 'Gentle coco-glucoside cleansers respect sensitive, dry, and balanced skin alike.',
        },
      ],
    },
    {
      id: 'why-choose-naija',
      title: 'Why Choose Naija',
      summary: 'Certified organic purity without compromise',
      bullets: [
        {
          heading: 'ECOCERT COSMOS Certified',
          text: 'Independently audited organic integrity crafted in small batches in Ankola, Karnataka.',
        },
        {
          heading: '100% Vegan & Cruelty-Free',
          text: 'Zero animal derivatives, never tested on animals, and free from parabens or synthetic dyes.',
        },
      ],
    },
    {
      id: 'how-to-use',
      title: 'How to Use',
      summary: '3 simple steps for daily cleansing',
      steps: [
        'Dispense 1–2 pumps onto wet skin or a damp loofah.',
        'Massage gently into a soft botanical lather.',
        'Rinse thoroughly with water and pat dry.',
      ],
    },
    {
      id: 'ingredients',
      title: 'Ingredients',
      summary: '98.75% Natural Origin • 41.20% Organic',
      body: 'Reconstituted Aloe Barbadensis Juice*, Org Glycerin**, Coco-Glucoside, Spearmint Oil*, Grapefruit Peel Oil*, Green Tea Extract*, Rosemary Oil*, Eucalyptus Leaf Oil*, Ginger Root Oil*, Agarwood (Oudh) Oil, Tocopherol (Vitamin E). *Ingredient from organic farming.',
    },
  ],
};

/**
 * Builds a complete PDP payload when switching to any catalog SKU from storeData.js
 */
export function buildPdpProduct(catalogItem) {
  if (!catalogItem || catalogItem.id === OUDH_PDP_PRODUCT.id) {
    return OUDH_PDP_PRODUCT;
  }

  const isEcocert = Boolean(catalogItem.isEcocertCertified);
  const singlePrice = catalogItem.price;
  const twoPackRegular = singlePrice * 2;
  const twoPackPrice = Math.round(twoPackRegular * 0.88);
  const threePackRegular = singlePrice * 3;
  const threePackPrice = Math.round(threePackRegular * 0.84);

  const gallerySlides = [
    {
      id: 'slide-hero',
      type: 'image',
      label: 'Product View',
      src: catalogItem.image,
      alt: catalogItem.title,
    },
    {
      id: 'slide-texture',
      type: 'image',
      label: 'Botanical Texture',
      src: '/images/prod-oudh-lather.jpg',
      alt: `${catalogItem.title} botanical texture`,
    },
    {
      id: 'slide-editorial',
      type: 'image',
      label: 'Pure Actives',
      src: '/images/ecocert-editorial.jpg',
      alt: `${catalogItem.title} organic botanicals`,
    },
  ];

  if (isEcocert) {
    gallerySlides.push({
      id: 'slide-ecocert',
      type: 'certCard',
      label: 'ECOCERT Seal',
      alt: `ECOCERT COSMOS-Organic certification for ${catalogItem.title}`,
    });
  }

  return {
    ...OUDH_PDP_PRODUCT,
    id: catalogItem.id,
    handle: catalogItem.id,
    title: catalogItem.title,
    subtitle: catalogItem.subtitle,
    category: catalogItem.category,
    categoryLabel: catalogItem.categoryLabel,
    badge: catalogItem.badge || (isEcocert ? 'COSMOS Organic' : 'Pure Botanical'),
    isEcocertCertified: isEcocert,
    rating: catalogItem.rating || 4.8,
    reviewCount: catalogItem.reviewCount || 96,
    image: catalogItem.image,
    gallery: gallerySlides,
    variants: [
      {
        id: 'single',
        label: `${catalogItem.volume} Single`,
        packTitle: catalogItem.volume,
        packSub: 'Single',
        price: singlePrice,
        compareAtPrice: null,
        badge: null,
        sku: catalogItem.sku,
        imageIndex: 0,
        stockNote: 'In stock • Ships in 24–48 hrs',
      },
      {
        id: 'duo',
        label: `${catalogItem.volume} × 2 Duo`,
        packTitle: `2 × ${catalogItem.volume}`,
        packSub: 'Duo Pack',
        price: twoPackPrice,
        compareAtPrice: twoPackRegular,
        badge: 'Save 12%',
        sku: `${catalogItem.sku}-DUO`,
        imageIndex: 0,
        stockNote: 'Free Pan-India Shipping Unlocked',
      },
      {
        id: 'trio',
        label: `${catalogItem.volume} × 3 Value Pack`,
        packTitle: `3 × ${catalogItem.volume}`,
        packSub: 'Best Value',
        price: threePackPrice,
        compareAtPrice: threePackRegular,
        badge: 'Save 16%',
        sku: `${catalogItem.sku}-TRIO`,
        imageIndex: 0,
        stockNote: 'Best value per ml • Free Shipping',
      },
    ],
    visualBenefits: [
      {
        id: 'ben-1',
        tag: 'Active Botanicals',
        title: catalogItem.highlights?.[0] || 'Pure Plant Actives',
        subline: 'Pure plant-derived formulation',
        image: catalogItem.image,
        metricLabel: 'Botanical Focus',
        metricValue: 'Small-Batch',
        originNote: `${catalogItem.subtitle}. Formulated with cold-processed and steam-extracted Indian botanicals in Ankola, Karnataka.`,
        skinFeel: `Delivers comfortable daily nourishment tailored for ${catalogItem.category.toLowerCase()} without heavy residue or artificial fragrance.`,
        sensory: [
          { label: 'Botanical Potency', level: 92 },
          { label: 'Daily Comfort', level: 94 },
        ],
        hotspot: {
          x: 52,
          y: 48,
          badge: 'Signature Blend',
          title: catalogItem.highlights?.[0] || 'Organic Actives',
          detail: catalogItem.subtitle,
        },
      },
      {
        id: 'ben-2',
        tag: 'Barrier Moisture',
        title: 'Plant Glycerin & Vit E',
        subline: 'Locks moisture, zero tightness',
        image: '/images/ecocert-editorial.jpg',
        metricLabel: 'Moisture Lock',
        metricValue: 'Plant Humectant',
        originNote:
          'Vegetable glycerin and Vitamin E work synergistically to replenish hydration levels after every wash or application.',
        skinFeel:
          'Leaves skin and scalp soft, balanced, and hydrated with zero dry or stripped after-feel.',
        sensory: [
          { label: 'Hydration Retention', level: 94 },
          { label: 'Barrier Cushion', level: 90 },
        ],
        hotspot: {
          x: 44,
          y: 44,
          badge: 'Moisture Care',
          title: 'Glycerin + Tocopherol',
          detail: 'Plant humectants help lock in essential moisture post-routine.',
        },
      },
      isEcocert
        ? {
            id: 'ben-3',
            tag: 'Verified Standard',
            title: 'COSMOS-Organic Certified',
            subline: 'Strict natural origin standards',
            image: '/images/prod-oudh-hero.jpg',
            metricLabel: 'Purity Audit',
            metricValue: '100% Vegan',
            originNote:
              'Certified to ECOCERT COSMOS-Organic standards with full ingredient transparency and cruelty-free sourcing.',
            skinFeel:
              'Clean, trustworthy daily care free from parabens, mineral oil, silicones, and synthetic colourants.',
            sensory: [
              { label: 'Natural Origin', level: 98 },
              { label: 'Clean Transparency', level: 97 },
            ],
            hotspot: {
              x: 50,
              y: 52,
              badge: 'Certified Pure',
              title: 'ECOCERT COSMOS Standard',
              detail: 'Audited formulation crafted in small batches in Karnataka.',
            },
          }
        : {
            id: 'ben-3',
            tag: 'Small-Batch Craft',
            title: 'Ankola Botanical Craft',
            subline: 'Pure plant extracts in small batches',
            image: '/images/prod-oudh-hero.jpg',
            metricLabel: 'Botanical Standard',
            metricValue: '100% Vegan',
            originNote:
              'Small-batch crafted in Ankola, Karnataka using cold-processed and steam-extracted oils with full ingredient honesty.',
            skinFeel:
              'Clean, gentle daily care free from parabens, mineral oil, silicones, and synthetic colourants.',
            sensory: [
              { label: 'Botanical Purity', level: 98 },
              { label: 'Clean Transparency', level: 97 },
            ],
            hotspot: {
              x: 50,
              y: 52,
              badge: 'Small-Batch',
              title: 'Crafted in Karnataka',
              detail: 'Honest, cruelty-free botanical formulation poured fresh in small batches.',
            },
          },
      {
        id: 'ben-4',
        tag: 'Gentle Formula',
        title: 'Zero Harsh Sulphates',
        subline: 'Gentle pH-balanced daily care',
        image: '/images/prod-oudh-lather.jpg',
        metricLabel: 'Barrier Care',
        metricValue: '0% SLS / SLES',
        originNote:
          'Uses mild plant-origin cleansing and conditioning agents that respect your natural skin and scalp microbiome.',
        skinFeel:
          'Soft, cushiony glide and easy rinse-off suitable for everyday use across sensitive skin types.',
        sensory: [
          { label: 'Texture Slip', level: 89 },
          { label: 'Daily Gentleness', level: 96 },
        ],
        hotspot: {
          x: 55,
          y: 50,
          badge: 'Gentle Texture',
          title: 'Mild Plant Glucosides',
          detail: 'Zero harsh detergents, designed for calm everyday rituals.',
        },
      },
    ],
    accordions: [
      {
        id: 'description',
        title: 'Description',
        summary: catalogItem.title,
        body: isEcocert
          ? `Elevate your daily routine with Naija ORGANICS ${catalogItem.title}. ${catalogItem.subtitle}. Crafted in small batches in Ankola, Karnataka under ECOCERT COSMOS-Organic standards—100% vegan, cruelty-free, and free from harsh sulphates or parabens.`
          : `Elevate your daily routine with Naija ORGANICS ${catalogItem.title}. ${catalogItem.subtitle}. Handcrafted in small batches in Ankola, Karnataka using pure botanical extracts—100% vegan, cruelty-free, and free from harsh sulphates or parabens.`,
      },
      OUDH_PDP_PRODUCT.accordions[1],
      isEcocert
        ? OUDH_PDP_PRODUCT.accordions[2]
        : {
            id: 'why-choose-naija',
            title: 'Why Choose Naija',
            summary: 'Honest botanical purity without compromise',
            bullets: [
              {
                heading: 'Small-Batch Karnataka Craft',
                text: 'Formulated and poured fresh in Ankola, Karnataka with traceable plant extracts and cold-pressed oils.',
              },
              {
                heading: '100% Vegan & Cruelty-Free',
                text: 'Zero animal derivatives, never tested on animals, and free from sulphates, parabens, or synthetic dyes.',
              },
            ],
          },
      {
        id: 'how-to-use',
        title: 'How to Use',
        summary: 'Simple daily botanical ritual',
        steps: [
          catalogItem.directions || 'Apply a small amount onto damp skin or hair.',
          'Gently massage to activate the natural botanical extracts.',
          'Rinse thoroughly with clean water and pat dry.',
        ],
      },
      {
        id: 'ingredients',
        title: 'Ingredients',
        summary: catalogItem.organicPercent || '100% Pure Botanical Extracts',
        body:
          catalogItem.ingredients ||
          'Crafted with pure botanical extracts, cold-pressed oils, vegetable glycerin, and Vitamin E.',
      },
    ],
  };
}

export const PDP_REVIEWS = [
  {
    id: 'pdp-rev-1',
    name: 'Siddharth Nair',
    initials: 'SN',
    location: 'Bengaluru',
    badge: 'Verified Buyer',
    rating: 5,
    hasPhoto: true,
    photoSrc: '/images/prod-oudh-lather.jpg',
    date: '18 Nov 2026',
    isoDate: '2026-11-18',
    helpfulYes: 14,
    helpfulNo: 0,
    title: 'Finally a real woody oudh cleanser without synthetic headache',
    quote: 'Balances earthy agarwood with crisp green tea and spearmint. Leaves my skin clean without that tight, dry feeling.',
  },
  {
    id: 'pdp-rev-2',
    name: 'Meera Krishnan',
    initials: 'MK',
    location: 'Kochi',
    badge: 'Verified Buyer',
    rating: 5,
    hasPhoto: true,
    photoSrc: '/images/prod-oudh-hero.jpg',
    date: '09 Nov 2026',
    isoDate: '2026-11-09',
    helpfulYes: 11,
    helpfulNo: 0,
    title: 'Zero irritation and ECOCERT purity I can verify',
    quote: 'The aloe juice and glycerin base makes a noticeable difference—gentle creamy foam and calming spa aroma.',
  },
  {
    id: 'pdp-rev-3',
    name: 'Rohan Malhotra',
    initials: 'RM',
    location: 'Gurugram',
    badge: 'Verified Buyer',
    rating: 5,
    hasPhoto: false,
    date: '27 Oct 2026',
    isoDate: '2026-10-27',
    helpfulYes: 8,
    helpfulNo: 0,
    title: 'Switched to the Pack of 2 after finishing my first bottle',
    quote: 'The rosemary and eucalyptus notes refresh after a workout while the oudh keeps it grounded.',
  },
];

export const RATING_BREAKDOWN = [
  { stars: 5, percent: 84, count: 116 },
  { stars: 4, percent: 12, count: 17 },
  { stars: 3, percent: 4, count: 5 },
  { stars: 2, percent: 0, count: 0 },
  { stars: 1, percent: 0, count: 0 },
];
