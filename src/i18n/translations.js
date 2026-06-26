export const LANGUAGES = {
  en: { label: 'English', dir: 'ltr', locale: 'en' },
  ckb: { label: 'کوردی (سۆرانی)', dir: 'rtl', locale: 'ckb' },
  ar: { label: 'العربية', dir: 'rtl', locale: 'ar' },
};

export const translations = {
  en: {
    nav: {
      home: 'Home',
      collection: 'Collection',
      about: 'About',
      followUs: 'Follow Us',
      shopNow: 'Shop Now',
      cart: 'Cart',
    },
    hero: {
      eyebrow: "Men's Autumn / Winter 2026",
      title: 'Refined Style for',
      titleAccent: 'the Modern Man',
      description:
        'SHAZAR crafts premium menswear that blends heritage tailoring with contemporary minimalism. Discover pieces designed for the man who values understated luxury.',
      cta: 'Explore Collection',
      secondary: 'Our Story',
      caption: 'AW26 Campaign',
      stats: [
        { value: '50+', label: 'Designs' },
        { value: '12', label: 'Fabrics' },
        { value: '100%', label: 'Handcrafted' },
      ],
    },
    about: {
      eyebrow: 'Our Story',
      title: 'Tailored for Distinguished Men',
      paragraph1:
        'Founded on the belief that true luxury lies in restraint, SHAZAR creates menswear for those who lead with confidence and dress with intention. Every garment is cut from the finest fabrics and finished by master craftsmen.',
      paragraph2:
        'From boardrooms to evenings out, our collections are designed to move seamlessly through every chapter of a modern gentleman\'s life.',
      values: [
        'Premium Italian & British fabrics',
        'Heritage tailoring techniques',
        'Timeless, seasonless design',
      ],
    },
    products: {
      eyebrow: "Men's Collection",
      title: 'Curated Essentials',
      description:
        'Each piece is crafted from the finest materials, designed for men who appreciate understated luxury.',
      addToCart: 'Add to Cart',
      added: 'Added',
      filterBy: 'Shop by Category',
      noResults: 'No items found in this category.',
      viewAll: 'View All',
      selectSize: 'Size',
      viewDetails: 'View Details',
      material: 'Material',
    },
    categories: {
      all: 'All',
      outerwear: 'Outerwear',
      shirts: 'Shirts',
      trousers: 'Trousers',
      blazers: 'Blazers',
      knitwear: 'Knitwear',
    },
    cart: {
      title: 'Your Cart',
      empty: 'Your cart is empty.',
      total: 'Total',
      checkout: 'Proceed to Buy',
      remove: 'Remove',
      close: 'Close',
      increase: 'Increase quantity',
      decrease: 'Decrease quantity',
      addedToCart: 'Added to cart',
      viewCart: 'View Cart',
    },
    checkout: {
      title: 'Complete Your Order',
      subtitle: 'Please provide your details and we will contact you to confirm.',
      name: 'Full Name',
      namePlaceholder: 'Enter your full name',
      location: 'Location',
      locationPlaceholder: 'City, address, or area',
      phone: 'Phone Number',
      phonePlaceholder: 'Your contact number',
      submit: 'Place Order',
      successTitle: 'Order Received',
      successMessage: 'Thank you! We will contact you shortly to confirm your order.',
      close: 'Continue Shopping',
      item: 'item',
      items: 'items',
    },
    footer: {
      tagline: "Luxury menswear, redefined.",
      rights: 'All rights reserved.',
      followTitle: 'Follow Us',
      instagram: 'Instagram',
      tiktok: 'TikTok',
      comingSoon: 'Coming soon',
    },
    items: {
      cashmereCoat: {
        name: 'Heritage Cashmere Overcoat',
        category: 'Outerwear',
        description:
          'A timeless double-breasted overcoat cut from pure Mongolian cashmere. Fully canvassed with horn buttons and a relaxed yet refined silhouette.',
        material: '100% Mongolian Cashmere',
      },
      oxfordShirt: {
        name: 'Premium Oxford Shirt',
        category: 'Shirts',
        description:
          'A crisp Oxford cloth shirt with a structured collar and mother-of-pearl buttons. Versatile enough for the office or weekend elegance.',
        material: 'Egyptian Cotton Oxford',
      },
      woolTrousers: {
        name: 'Tailored Wool Trousers',
        category: 'Trousers',
        description:
          'Flat-front trousers with a mid-rise and tapered leg. Pressed creases and hand-finished hems for a sharp, polished look.',
        material: 'Super 120s Wool',
      },
      leatherJacket: {
        name: 'Italian Leather Jacket',
        category: 'Outerwear',
        description:
          'Crafted from supple full-grain lambskin with a minimalist racer silhouette. Ages beautifully, developing a unique patina over time.',
        material: 'Italian Full-Grain Lambskin',
      },
      woolBlazer: {
        name: 'Structured Wool Blazer',
        category: 'Blazers',
        description:
          'A half-canvassed blazer with peak lapels and a structured shoulder. The foundation of a refined modern wardrobe.',
        material: 'Virgin Wool Blend',
      },
      merinoSweater: {
        name: 'Merino Roll-Neck Sweater',
        category: 'Knitwear',
        description:
          'Fine-gauge merino roll-neck with a close fit and ribbed cuffs. An essential layering piece for transitional seasons.',
        material: 'Extra-Fine Merino Wool',
      },
    },
  },
  ckb: {
    nav: {
      home: 'سەرەکی',
      collection: 'کۆلێکشن',
      about: 'دەربارە',
      followUs: 'فۆڵۆومان بکە',
      shopNow: 'ئێستا بکڕە',
      cart: 'سەبەتە',
    },
    hero: {
      eyebrow: 'پیاو — پاییز / زستان ٢٠٢٦',
      title: 'شێوازی ڕەوان بۆ',
      titleAccent: 'پیاوی هاوچەرخ',
      description:
        'شازار جلوبەرگی پیاوانە دروست دەکات کە خێزانی دروستکردن لەگەڵ مینیمالیزیتی هاوچەرخ تێکەڵ دەکات. پارچەکان بدۆزەرەوە بۆ پیاوێک کە لوکسی بێدەنگ بە نرخ دەزانێت.',
      cta: 'کۆلێکشن ببینە',
      secondary: 'چیرۆکەکەمان',
      caption: 'کەمپەینی پاییز/زستان ٢٠٢٦',
      stats: [
        { value: '٥٠+', label: 'دیزاین' },
        { value: '١٢', label: 'قوماش' },
        { value: '١٠٠٪', label: 'دەستی' },
      ],
    },
    about: {
      eyebrow: 'چیرۆکەکەمان',
      title: 'بۆ پیاوی جیاواز دروستکراوە',
      paragraph1:
        'شازار جلوبەرگی پیاوان دروست دەکات بۆ ئەوانەی بە متمانە سەرکردایەتی دەکەن و بە مەبەست جل لەبەر دەکەن. هەر جلێک لە باشترین قوماش دروستکراوە و لەلایەن پیشەوەرانی شارەزاوە تەواو دەکرێت.',
      paragraph2:
        'لە کۆڕە کارگێڕییەکانەوە تا شەوان، کۆلێکشنەکانمان بۆ هەموو بەشێکی ژیانی پیاوێکی مۆدێرن دیزاین کراون.',
      values: [
        'قوماشی ئیتاڵی و بەریتانیی پڕیمیۆم',
        'تەکنیکی خێزانی دروستکردن',
        'دیزاینی هەمیشەیی و بێ وەرز',
      ],
    },
    products: {
      eyebrow: 'کۆلێکشنی پیاوان',
      title: 'پێداویستییە هەڵبژێردراوەکان',
      description:
        'هەر پارچەیەک لە باشترین ماددەکان دروستکراوە، بۆ پیاوانی کە لوکسی بێدەنگ بە نرخ دەزانن.',
      addToCart: 'زیادکردن بۆ سەبەتە',
      added: 'زیادکرا',
      filterBy: 'کڕین بەپێی جۆر',
      noResults: 'هیچ بەرهەمێک لەم جۆرەدا نییە.',
      viewAll: 'هەموو ببینە',
      selectSize: 'قەبارە',
      viewDetails: 'وردەکاری ببینە',
      material: 'ماددە',
    },
    categories: {
      all: 'هەموو',
      outerwear: 'جلوبەرگی دەرەوە',
      shirts: 'کراس',
      trousers: 'پانتۆڵ',
      blazers: 'بلیزەر',
      knitwear: 'بافت',
    },
    cart: {
      title: 'سەبەتەکەت',
      empty: 'سەبەتەکەت بەتاڵە.',
      total: 'کۆی گشتی',
      checkout: 'بەردەوامبوون بۆ کڕین',
      remove: 'لابردن',
      close: 'داخستن',
      increase: 'زیادکردنی بڕ',
      decrease: 'کەمکردنەوەی بڕ',
      addedToCart: 'زیادکرا بۆ سەبەتە',
      viewCart: 'سەبەتە ببینە',
    },
    checkout: {
      title: 'تەواوکردنی داواکاری',
      subtitle: 'تکایە زانیارییەکانت بنووسە و ئێمە پەیوەندیت پێوە دەکەین بۆ پشتڕاستکردنەوە.',
      name: 'ناوی تەواو',
      namePlaceholder: 'ناوی تەواوت بنووسە',
      location: 'شوێن',
      locationPlaceholder: 'شار، ناونیشان، یان ناوچە',
      phone: 'ژمارەی تەلەفۆن',
      phonePlaceholder: 'ژمارەی پەیوەندیت',
      submit: 'ناردنی داواکاری',
      successTitle: 'داواکاری وەرگیرا',
      successMessage: 'سوپاس! بەم زووانە پەیوەندیت پێوە دەکەین بۆ پشتڕاستکردنەوەی داواکارییەکەت.',
      close: 'بەردەوامبوون لە کڕین',
      item: 'بەرهەم',
      items: 'بەرهەم',
    },
    footer: {
      tagline: 'جلوبەرگی لوکسی پیاوان، نوێکراوەتەوە.',
      rights: 'هەموو مافەکان پارێزراون.',
      followTitle: 'فۆڵۆومان بکە',
      instagram: 'ئینستاگرام',
      tiktok: 'تیکتۆک',
      comingSoon: 'بەزووی دێت',
    },
    items: {
      cashmereCoat: {
        name: 'پاڵتووی کەشمێری میراتی',
        category: 'جلوبەرگی دەرەوە',
        description:
          'پاڵتووی هەمیشەیی دوو دەستە لە کەشمێری خاوێنی مەنگۆلی. بە تەواوی دروستکراوە لەگەڵ دوگمەی قەرن و شێوەیەکی ئارام بەڵام ڕەوان.',
        material: '١٠٠٪ کەشمێری مەنگۆلی',
      },
      oxfordShirt: {
        name: 'کراسی ئۆکسفۆردی پڕیمیۆم',
        category: 'کراس',
        description:
          'کراسێکی ئۆکسفۆردی پاک لەگەڵ گەردەنی ڕێکخراو و دوگمەی مەرجان. گونجاو بۆ ئۆفیس یان جوانی کۆتایی هەفتە.',
        material: 'لۆکەی ئۆکسفۆردی میسری',
      },
      woolTrousers: {
        name: 'پانتۆڵی پەڕی دروستکراو',
        category: 'پانتۆڵ',
        description:
          'پانتۆڵێکی ڕوون لەگەڵ بەرزایی ناوەند و قاچی تەسک. چاککراوە بە دەست بۆ دیمەنێکی تیژ و ڕێک.',
        material: 'پەڕی سوپەر ١٢٠',
      },
      leatherJacket: {
        name: 'جاکێتی چەرمی ئیتاڵی',
        category: 'جلوبەرگی دەرەوە',
        description:
          'لە چەرمی تەواوی بەرگی بەراز ساختکراوە بە شێوەی ڕەیسەری مینیمال. بە تێپەڕبوونی کات جوانی تایبەتی دەبێت.',
        material: 'چەرمی ئیتاڵی بەرگی بەراز',
      },
      woolBlazer: {
        name: 'بلیزەری پەڕی ڕێکخراو',
        category: 'بلیزەر',
        description:
          'بلیزەرێکی نیوە دروستکراو لەگەڵ لاپەلی لووت بەرز و شانی ڕێکخراو. بنەڕەتی گاردڕۆبی مۆدێرنی ڕەوان.',
        material: 'تێکەڵەی پەڕی ڤێرجین',
      },
      merinoSweater: {
        name: 'سویتەری مێرینۆی گەردەنی',
        category: 'بافت',
        description:
          'سویتەری مێرینۆی ورد لەگەڵ گەردەنی بەرز و دەستی پچڕپچڕ. پارچەیەکی گرنگ بۆ چینەکانی جل لە نێوان وەرزەکان.',
        material: 'پەڕی مێرینۆی زۆر ورد',
      },
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      collection: 'المجموعة',
      about: 'من نحن',
      followUs: 'تابعنا',
      shopNow: 'تسوق الآن',
      cart: 'السلة',
    },
    hero: {
      eyebrow: 'رجال — خريف / شتاء ٢٠٢٦',
      title: 'أناقة راقية',
      titleAccent: 'للرجل العصري',
      description:
        'تصنع شازار ملابس رجالية فاخرة تجمع بين خياطة التراث والبساطة المعاصرة. اكتشف قطعاً مصممة للرجل الذي يقدّر الفخامة الهادئة.',
      cta: 'استكشف المجموعة',
      secondary: 'قصتنا',
      caption: 'حملة خريف/شتاء ٢٠٢٦',
      stats: [
        { value: '٥٠+', label: 'تصاميم' },
        { value: '١٢', label: 'أقمشة' },
        { value: '١٠٠٪', label: 'يدوي' },
      ],
    },
    about: {
      eyebrow: 'قصتنا',
      title: 'مصممة للرجل المميز',
      paragraph1:
        'تؤمن شازار بأن الفخامة الحقيقية تكمن في البساطة، لذا نصنع ملابس رجالية لمن يقود بثقة ويلبس بقصد. كل قطعة مقطوعة من أجود الأقمشة وأنجزها حرفيون ماهرون.',
      paragraph2:
        'من قاعات الاجتماعات إلى الأمسيات، صُممت مجموعاتنا لتناسب كل فصل في حياة الرجل العصري.',
      values: [
        'أقمشة إيطالية وبريطانية فاخرة',
        'تقنيات خياطة تراثية',
        'تصميم خالد بلا مواسم',
      ],
    },
    products: {
      eyebrow: 'مجموعة الرجال',
      title: 'أساسيات منتقاة',
      description:
        'كل قطعة مصنوعة من أجود المواد، مصممة للرجال الذين يقدّرون الفخامة الهادئة.',
      addToCart: 'أضف إلى السلة',
      added: 'تمت الإضافة',
      filterBy: 'تسوق حسب الفئة',
      noResults: 'لا توجد منتجات في هذه الفئة.',
      viewAll: 'عرض الكل',
      selectSize: 'المقاس',
      viewDetails: 'عرض التفاصيل',
      material: 'الخامة',
    },
    categories: {
      all: 'الكل',
      outerwear: 'ملابس خارجية',
      shirts: 'قمصان',
      trousers: 'بناطيل',
      blazers: 'بليزرات',
      knitwear: 'محبوكات',
    },
    cart: {
      title: 'سلتك',
      empty: 'سلتك فارغة.',
      total: 'المجموع',
      checkout: 'متابعة الشراء',
      remove: 'إزالة',
      close: 'إغلاق',
      increase: 'زيادة الكمية',
      decrease: 'تقليل الكمية',
      addedToCart: 'تمت الإضافة إلى السلة',
      viewCart: 'عرض السلة',
    },
    checkout: {
      title: 'أكمل طلبك',
      subtitle: 'يرجى تقديم بياناتك وسنتواصل معك للتأكيد.',
      name: 'الاسم الكامل',
      namePlaceholder: 'أدخل اسمك الكامل',
      location: 'الموقع',
      locationPlaceholder: 'المدينة أو العنوان أو المنطقة',
      phone: 'رقم الهاتف',
      phonePlaceholder: 'رقم التواصل',
      submit: 'تأكيد الطلب',
      successTitle: 'تم استلام الطلب',
      successMessage: 'شكراً لك! سنتواصل معك قريباً لتأكيد طلبك.',
      close: 'متابعة التسوق',
      item: 'منتج',
      items: 'منتجات',
    },
    footer: {
      tagline: 'ملابس رجالية فاخرة بمفهوم جديد.',
      rights: 'جميع الحقوق محفوظة.',
      followTitle: 'تابعنا',
      instagram: 'إنستغرام',
      tiktok: 'تيك توك',
      comingSoon: 'قريباً',
    },
    items: {
      cashmereCoat: {
        name: 'معطف كشمير تراثي',
        category: 'ملابس خارجية',
        description:
          'معطف كلاسيكي مزدوج الصدر من الكشمير المنغولي الخالص. مبطّن بالكامل مع أزرار قرنية وقصة أنيقة ومريحة.',
        material: 'كشمير منغولي ١٠٠٪',
      },
      oxfordShirt: {
        name: 'قميص أكسفورد فاخر',
        category: 'قمصان',
        description:
          'قميص أكسفورد أنيق بياقة مهيكلة وأزرار من عرق اللؤلؤ. مثالي للمكتب أو الأناقة في عطلة نهاية الأسبوع.',
        material: 'قطن مصري أكسفورد',
      },
      woolTrousers: {
        name: 'بنطال صوف مفصّل',
        category: 'بناطيل',
        description:
          'بنطال بمقدمة مسطحة وخصر متوسط وساق مدببة. مطوي يدوياً لإطلالة حادة ومصقولة.',
        material: 'صوف سوبر ١٢٠',
      },
      leatherJacket: {
        name: 'سترة جلد إيطالية',
        category: 'ملابس خارجية',
        description:
          'مصنوعة من جلد الحمل الكامل المرن بقصة سباق بسيطة. تكتسب لمعاناً فريداً مع مرور الوقت.',
        material: 'جلد حمل إيطالي كامل',
      },
      woolBlazer: {
        name: 'بليزر صوف منظم',
        category: 'بليزرات',
        description:
          'بليزر نصف مبطّن بياقة ذروة وكتف مهيكل. حجر الأساس لخزانة الرجل العصري الأنيق.',
        material: 'مزيج صوف فيرجن',
      },
      merinoSweater: {
        name: 'سترة ميرينو برقبة عالية',
        category: 'محبوكات',
        description:
          'سترة ميرينو ناعمة برقبة عالية وملاءمة دقيقة. قطعة أساسية للتنسيق بين المواسم.',
        material: 'صوف ميرينو فائق النعومة',
      },
    },
  },
};

export const products = [
  {
    id: 1,
    key: 'cashmereCoat',
    categoryKey: 'outerwear',
    price: 890,
    image:
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80',
    imageAlt: "Men's heritage cashmere overcoat",
  },
  {
    id: 2,
    key: 'oxfordShirt',
    categoryKey: 'shirts',
    price: 185,
    image:
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
    imageAlt: "Men's premium oxford dress shirt",
  },
  {
    id: 3,
    key: 'woolTrousers',
    categoryKey: 'trousers',
    price: 275,
    image:
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80',
    imageAlt: "Men's tailored wool trousers",
  },
  {
    id: 4,
    key: 'leatherJacket',
    categoryKey: 'outerwear',
    price: 1250,
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
    imageAlt: "Men's Italian leather jacket",
  },
  {
    id: 5,
    key: 'woolBlazer',
    categoryKey: 'blazers',
    price: 520,
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
    imageAlt: "Men's structured wool blazer",
  },
  {
    id: 6,
    key: 'merinoSweater',
    categoryKey: 'knitwear',
    price: 195,
    image:
      'https://images.unsplash.com/photo-1578587018453-42aa19adfab9?w=800&q=80',
    imageAlt: "Men's merino roll-neck sweater",
  },
];
