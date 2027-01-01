export type Language = "ar" | "en";

export const translations = {
  ar: {
    dir: "rtl" as const,
    brandName: "المرجع السياحي العالمي",
    brandTagline: "وجهات وتجارب موثقة",
    switchLang: "English",
    homeLink: "الدول",
    hero: {
      badge: "اختر وجهتك القادمة",
      title: "استكشف الدول والمدن بتجارب حقيقية",
      subtitle:
        "مرجع سياحي موثوق يجمع المدن، الفنادق، السائقين، المعالم، المطاعم، والكافيهات بناءً على تجارب حقيقية ومراجعة دقيقة.",
      searchPlaceholder: "ابحث عن دولة...",
      suggestCountry: "اقترح إضافة دولة جديدة",
    },
    countriesSection: {
      title: "الدول المتاحة حالياً",
      subtitle: "نبدأ حالياً بدليل جورجيا الشامل، ونتوسع تدريجياً لباقي دول العالم",
      exploreCities: "استعرض المدن السياحية",
    },
    countryPage: {
      backToCountries: "← العودة إلى الدول",
      citiesTitle: "المدن والمناطق السياحية في",
      citiesSubtitle: "اختر المدينة لاستعراض الفنادق، السائقين، المعالم، المطاعم، والكافيهات",
      suggestCity: "+ اقترح إضافة مدينة جديدة",
      enterCity: "دخول المدينة",
      bestTime: "أفضل وقت للزيارة",
      currency: "العملة",
      language: "اللغة",
    },
    cityPage: {
      backToCountry: "← العودة إلى مدن",
      tabs: {
        hotels: "الفنادق",
        drivers: "السائقون",
        attractions: "المعالم والأنشطة",
        restaurants: "المطاعم",
        cafes: "الكافيهات",
      },
      addButtons: {
        hotels: "+ اقترح إضافة فندق",
        drivers: "+ أضف سائقاً تعاملت معه",
        attractions: "+ اقترح معلماً سياحياً",
        restaurants: "+ اقترح إضافة مطعم",
        cafes: "+ اقترح إضافة كافيه",
      },
      emptyState: {
        title: "لا توجد عناصر منشورة في هذا القسم بعد",
        desc: "سيتم إضافة البيانات الموثقة من قِبل الإدارة قريباً، أو يمكنك اقتراح إضافة جديدة ليتم مراجعتها واعتمادها.",
      },
      moderationNotice:
        "ملاحظة: جميع الإضافات تخضع لمراجعة وموافقة إدارة المنصة قبل النشر لضمان دقة المعلومات.",
      modals: {
        suggestCountryTitle: "اقتراح إضافة دولة جديدة (للمراجعة)",
        suggestCityTitle: "اقتراح إضافة مدينة جديدة في جورجيا (للمراجعة)",
        addPlaceTitle: "إرسال طلب إضافة (تخضع لموافقة الإدارة)",
        nameLabel: "الاسم الكامل",
        detailsLabel: "التفاصيل / الملاحظات / الموقع",
        phoneLabel: "رقم الهاتف (مع رمز الدولة)",
        carLabel: "نوع السيارة وموديلها",
        languagesLabel: "اللغات التي يتحدثها",
        idUploadLabel: "صورة الهوية أو جواز السفر أو رخصة القيادة (إلزامي للسائقين)",
        idPrivacyNote:
          "خصوصية وأمان: الوثائق المرفقة سرية تماماً وتظهر للإدارة فقط للتحقق ولا تُنشر للعامة أبداً.",
        submit: "إرسال للمراجعة والموافقة",
        cancel: "إلغاء",
        successMsg:
          "تم استلام طلبك بنجاح! حالته الآن: بانتظار مراجعة وموافقة الإدارة (Pending Approval) قبل النشر.",
      },
    },
  },
  en: {
    dir: "ltr" as const,
    brandName: "Global Travel Reference",
    brandTagline: "Verified Destinations & Reviews",
    switchLang: "العربية",
    homeLink: "Countries",
    hero: {
      badge: "Choose Your Next Destination",
      title: "Explore Countries & Cities Through Real Experiences",
      subtitle:
        "A trusted travel reference featuring cities, hotels, verified drivers, attractions, restaurants, and cafes.",
      searchPlaceholder: "Search for a country...",
      suggestCountry: "Suggest a New Country",
    },
    countriesSection: {
      title: "Currently Available Destinations",
      subtitle: "Starting with our comprehensive Georgia guide, expanding globally soon",
      exploreCities: "Explore Tourist Cities",
    },
    countryPage: {
      backToCountries: "← Back to Countries",
      citiesTitle: "Tourist Cities & Regions in",
      citiesSubtitle: "Select a city to explore hotels, drivers, attractions, restaurants, and cafes",
      suggestCity: "+ Suggest a New City",
      enterCity: "Enter City",
      bestTime: "Best Time to Visit",
      currency: "Currency",
      language: "Language",
    },
    cityPage: {
      backToCountry: "← Back to Cities of",
      tabs: {
        hotels: "Hotels",
        drivers: "Drivers",
        attractions: "Attractions",
        restaurants: "Restaurants",
        cafes: "Cafes",
      },
      addButtons: {
        hotels: "+ Suggest a Hotel",
        drivers: "+ Add a Driver You Used",
        attractions: "+ Suggest an Attraction",
        restaurants: "+ Suggest a Restaurant",
        cafes: "+ Suggest a Cafe",
      },
      emptyState: {
        title: "No published listings in this section yet",
        desc: "Verified listings will be added by Admin soon, or you can submit a new suggestion for review.",
      },
      moderationNotice:
        "Note: All submissions require Admin review and approval before being published.",
      modals: {
        suggestCountryTitle: "Suggest a New Country (For Admin Review)",
        suggestCityTitle: "Suggest a New City in Georgia (For Admin Review)",
        addPlaceTitle: "Submit New Listing (Subject to Admin Approval)",
        nameLabel: "Full Name",
        detailsLabel: "Details / Notes / Location",
        phoneLabel: "Phone Number (with country code)",
        carLabel: "Car Make & Model",
        languagesLabel: "Spoken Languages",
        idUploadLabel: "ID Card, Passport, or Driver License Photo (Required for Drivers)",
        idPrivacyNote:
          "Privacy & Security: Uploaded documents are strictly confidential, visible only to Admins, and never published.",
        submit: "Submit for Approval",
        cancel: "Cancel",
        successMsg:
          "Your submission has been received! Status: Pending Admin Approval before publishing.",
      },
    },
  },
};

export const initialCountries = [
  {
    slug: "georgia",
    name: { ar: "جورجيا", en: "Georgia" },
    desc: {
      ar: "وجهتك المتكاملة في قلب القوقاز: طبيعة خلابة، مدن تاريخية، وضيافة أصيلة.",
      en: "Your complete destination in the heart of the Caucasus: scenic nature, historic cities, and warm hospitality.",
    },
    bestTime: { ar: "مايو - أكتوبر (والشتاء للتزلج)", en: "May - October (Winter for Skiing)" },
    currency: { ar: "لاري جورجي (GEL)", en: "Georgian Lari (GEL)" },
    language: { ar: "الجورجية", en: "Georgian" },
    cities: [
      {
        slug: "tbilisi",
        name: { ar: "تبليسي", en: "Tbilisi" },
        desc: {
          ar: "العاصمة السياحية والثقافية، تجمع بين البلدة القديمة والحداثة.",
          en: "The cultural capital blending historic Old Town charm with modern life.",
        },
      },
      {
        slug: "batumi",
        name: { ar: "باتومي", en: "Batumi" },
        desc: {
          ar: "عروس البحر الأسود والمنتجعات الساحلية والحديقة النباتية.",
          en: "Pearl of the Black Sea, coastal resorts, and the Botanical Garden.",
        },
      },
      {
        slug: "gudauri",
        name: { ar: "غوداوري", en: "Gudauri" },
        desc: {
          ar: "أشهر منتجع للتزلج على الثلوج والأنشطة الجبلية في جبال القوقاز.",
          en: "Georgia's premier ski resort and alpine adventure destination in the Caucasus.",
        },
      },
      {
        slug: "kazbegi",
        name: { ar: "كازبيجي (ستيبانتسميندا)", en: "Kazbegi (Stepantsminda)" },
        desc: {
          ar: "جبال القوقاز الشاهقة والطبيعة الجبلية الساحرة.",
          en: "Towering Caucasus peaks and breathtaking alpine nature.",
        },
      },
      {
        slug: "borjomi",
        name: { ar: "بورجومي", en: "Borjomi" },
        desc: {
          ar: "مدينة المياه المعدنية والغابات والمنتجعات الهادئة.",
          en: "Famous for mineral springs, lush forests, and tranquil resorts.",
        },
      },
      {
        slug: "bakuriani",
        name: { ar: "باكورياني", en: "Bakuriani" },
        desc: {
          ar: "الوجهة الأولى للعائلات والتزلج على الثلوج والطبيعة الخضراء.",
          en: "Top family destination for skiing, snow activities, and green hills.",
        },
      },
      {
        slug: "kutaisi",
        name: { ar: "كوتايسي", en: "Kutaisi" },
        desc: {
          ar: "بوابة غرب جورجيا، كهف بروميثيوس ووادي مارتفيلي.",
          en: "Gateway to western Georgia, Prometheus Cave, and Martvili Canyon.",
        },
      },
    ],
  },
];