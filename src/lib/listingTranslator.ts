import type { Language } from "./translations";

const EXACT_PHRASES: Record<string, Partial<Record<Language, string>>> = {
  "وسط المدينة": {
    ar: "وسط المدينة",
    en: "City Center",
    tr: "Şehir Merkezi",
    sv: "Stadskärnan",
    ka: "ქალაქის ცენტრი",
    ru: "Центр города",
    zh: "市中心",
    hi: "शहर का केंद्र"
  },
  "طرف المدينة": {
    ar: "طرف المدينة",
    en: "City Outskirts",
    tr: "Şehir Çevresi",
    sv: "Utkanten av staden",
    ka: "ქალაქის გარეუბანი",
    ru: "Окраина города",
    zh: "城市郊区",
    hi: "शहर का बाहरी इलाका"
  },
  "اقتصادي": {
    ar: "اقتصادي",
    en: "Budget",
    tr: "Ekonomik",
    sv: "Budget",
    ka: "ბიუჯეტური",
    ru: "Бюджетный",
    zh: "经济型",
    hi: "बजट"
  },
  "متوسط": {
    ar: "متوسط",
    en: "Mid-Range",
    tr: "Orta Segment",
    sv: "Mellanklass",
    ka: "საშუალო კლასი",
    ru: "Средний класс",
    zh: "舒适型",
    hi: "मध्यम श्रेणी"
  },
  "فاخر": {
    ar: "فاخر",
    en: "Luxury",
    tr: "Lüks",
    sv: "Lyx",
    ka: "ლუქსი",
    ru: "Люкс",
    zh: "豪华型",
    hi: "लक्ज़री"
  },
  "منتجع": {
    ar: "منتجع",
    en: "Resort",
    tr: "Tatil Köyü",
    sv: "Resort",
    ka: "კურორტი",
    ru: "Курорт",
    zh: "度假村",
    hi: "रिसॉर्ट"
  }
};

const DICTIONARY_REPLACEMENTS: Array<{
  arPattern: RegExp;
  translations: Record<Language, string>;
}> = [
  {
    arPattern: /مباشر(?:ة)? على بحر تبليسي/g,
    translations: {
      ar: "مباشرة على بحر تبليسي",
      en: "Right on the Tbilisi Sea",
      tr: "Tiflis Denizi kıyısında",
      sv: "Direkt vid Tbilisihavet",
      ka: "უშუალოდ თბილისის ზღვაზე",
      ru: "Прямо на Тбилисском море",
      zh: "紧邻第比利斯海",
      hi: "सीधे त्बिलिसी सागर पर"
    }
  },
  {
    arPattern: /مباشر(?:ة)? على البحر/g,
    translations: {
      ar: "مباشرة على البحر",
      en: "Beachfront",
      tr: "Denize sıfır",
      sv: "Direkt vid havet",
      ka: "უშუალოდ ზღვის პირას",
      ru: "Прямо на берегу моря",
      zh: "海滨一线",
      hi: "समुद्र के बिल्कुल सामने"
    }
  },
  {
    arPattern: /جسر السلام والبلدة القديمة/g,
    translations: {
      ar: "جسر السلام والبلدة القديمة",
      en: "the Bridge of Peace and Old Town",
      tr: "Barış Köprüsü ve Eski Şehir",
      sv: "Fredsbron och Gamla stan",
      ka: "მშვიდობის ხიდი და ძველი თბილისი",
      ru: "Моста Мира и Старого города",
      zh: "和平桥和老城区",
      hi: "ब्रिज ऑफ पीस और ओल्ड टाउन"
    }
  },
  {
    arPattern: /جسر السلام/g,
    translations: {
      ar: "جسر السلام",
      en: "the Bridge of Peace",
      tr: "Barış Köprüsü",
      sv: "Fredsbron",
      ka: "მშვიდობის ხიდი",
      ru: "Мост Мира",
      zh: "和平桥",
      hi: "ब्रिज ऑफ पीस"
    }
  },
  {
    arPattern: /البلدة القديمة/g,
    translations: {
      ar: "البلدة القديمة",
      en: "Old Town",
      tr: "Eski Şehir",
      sv: "Gamla stan",
      ka: "ძველი ქალაქი",
      ru: "Старый город",
      zh: "老城区",
      hi: "ओल्ड टाउन"
    }
  },
  {
    arPattern: /مركز المدينة|وسط المدينة/g,
    translations: {
      ar: "مركز المدينة",
      en: "City Center",
      tr: "Şehir Merkezi",
      sv: "Stadskärnan",
      ka: "ქალაქის ცენტრი",
      ru: "центра города",
      zh: "市中心",
      hi: "शहर का केंद्र"
    }
  },
  {
    arPattern: /ساحة الحرية/g,
    translations: {
      ar: "ساحة الحرية",
      en: "Freedom Square",
      tr: "Özgürlük Meydanı",
      sv: "Frihetstorget",
      ka: "თავისუფლების მოედანი",
      ru: "Площадь Свободы",
      zh: "自由广场",
      hi: "फ्रीडम स्क्वायर"
    }
  },
  {
    arPattern: /ساحة أوروبا/g,
    translations: {
      ar: "ساحة أوروبا",
      en: "Europe Square",
      tr: "Avrupa Meydanı",
      sv: "Europatorget",
      ka: "ევროპის მოედანი",
      ru: "Площадь Европы",
      zh: "欧洲广场",
      hi: "यूरोप स्क्वायर"
    }
  },
  {
    arPattern: /شارع روستافيلي/g,
    translations: {
      ar: "شارع روستافيلي",
      en: "Rustaveli Avenue",
      tr: "Rustaveli Bulvarı",
      sv: "Rustaveli-avenyn",
      ka: "რუსთაველის გამზირი",
      ru: "проспект Руставели",
      zh: "鲁斯塔韦利大道",
      hi: "रुस्तवेली एवेन्यू"
    }
  },
  {
    arPattern: /شارع أغماشينيبيلي/g,
    translations: {
      ar: "شارع أغماشينيبيلي",
      en: "Aghmashenebeli Avenue",
      tr: "Aghmashenebeli Caddesi",
      sv: "Aghmashenebeli-avenyn",
      ka: "აღმაშენებლის გამზირი",
      ru: "проспект Агмашенебели",
      zh: "阿格马舍内贝利大道",
      hi: "अघमाशनेबेली एवेन्यू"
    }
  },
  {
    arPattern: /بوليفارد باتومي/g,
    translations: {
      ar: "بوليفارد باتومي",
      en: "Batumi Boulevard",
      tr: "Batum Bulvarı",
      sv: "Batumis boulevard",
      ka: "ბათუმის ბულვარი",
      ru: "Батумский бульвар",
      zh: "巴统海滨大道",
      hi: "बातुमी बुलेवार्ड"
    }
  },
  {
    arPattern: /برج الأبجدية/g,
    translations: {
      ar: "برج الأبجدية",
      en: "Alphabetic Tower",
      tr: "Alfabe Kulesi",
      sv: "Alfabetstornet",
      ka: "ანბანის კოშკი",
      ru: "Башня Азбуки",
      zh: "字母塔",
      hi: "अल्फाबेटिक टावर"
    }
  },
  {
    arPattern: /بحيرة نوريغيلي/g,
    translations: {
      ar: "بحيرة نوريغيلي",
      en: "Nurigeli Lake",
      tr: "Nurigeli Gölü",
      sv: "Nurigelisjön",
      ka: "ნურიგელის ტბა",
      ru: "озеро Нуригели",
      zh: "努里格利湖",
      hi: "नुरीगेली झील"
    }
  },
  {
    arPattern: /بحيرة السلاحف/g,
    translations: {
      ar: "بحيرة السلاحف",
      en: "Turtle Lake",
      tr: "Kaplumbağa Gölü",
      sv: "Sköldpaddssjön",
      ka: "კუს ტბა",
      ru: "Черепашье озеро",
      zh: "龟湖",
      hi: "टर्टल लेक"
    }
  },
  {
    arPattern: /حديقة ريك/g,
    translations: {
      ar: "حديقة ريك",
      en: "Rike Park",
      tr: "Rike Parkı",
      sv: "Rikeparken",
      ka: "რიყის პარკი",
      ru: "парк Рике",
      zh: "里克公园",
      hi: "रिके पार्क"
    }
  },
  {
    arPattern: /محطة مترو فاركيتيلي/g,
    translations: {
      ar: "محطة مترو فاركيتيلي",
      en: "Varketili Metro Station",
      tr: "Varketili Metro İstasyonu",
      sv: "Varketili tunnelbanestation",
      ka: "მეტრო ვარკეთილი",
      ru: "станция метро Варкетили",
      zh: "瓦尔凯蒂利地铁站",
      hi: "वारकेतिली मेट्रो स्टेशन"
    }
  },
  {
    arPattern: /كاتدرائية ساميبا/g,
    translations: {
      ar: "كاتدرائية ساميبا",
      en: "Sameba Cathedral",
      tr: "Sameba Katedrali",
      sv: "Samebakatedralen",
      ka: "სამების საკათედრო ტაძარი",
      ru: "Собор Самеба",
      zh: "圣三一大教堂",
      hi: "समेबा कैथेड्रल"
    }
  },
  {
    arPattern: /قلعة ناريكالا/g,
    translations: {
      ar: "قلعة ناريكالا",
      en: "Narikala Fortress",
      tr: "Narikala Kalesi",
      sv: "Narikala fästning",
      ka: "ნარიყალას ციხე",
      ru: "Крепость Нарикала",
      zh: "纳里卡拉要塞",
      hi: "नारिकला किला"
    }
  },
  {
    arPattern: /وادي مارتفيلي/g,
    translations: {
      ar: "وادي مارتفيلي",
      en: "Martvili Canyon",
      tr: "Martvili Kanyonu",
      sv: "Martvilikanjonen",
      ka: "მარტვილის კანიონი",
      ru: "Каньон Мартвили",
      zh: "马尔特维利峡谷",
      hi: "मार्टविली घाटी"
    }
  },
  {
    arPattern: /بالقرب من|قرب/g,
    translations: {
      ar: "بالقرب من",
      en: "Near",
      tr: "Yakınında:",
      sv: "Nära",
      ka: "ახლოს:",
      ru: "Рядом с",
      zh: "靠近",
      hi: "के पास"
    }
  },
  {
    arPattern: /دقيقة بالسيارة عن|دقائق بالسيارة عن/g,
    translations: {
      ar: "دقائق بالسيارة عن",
      en: "mins drive from",
      tr: "dk sürüş mesafesinde:",
      sv: "min bilresa från",
      ka: "წუთი მანქანით:",
      ru: "мин на машине от",
      zh: "分钟车程距",
      hi: "मिनट की ड्राइव"
    }
  },
  {
    arPattern: /دقيقة بالسيارة|دقائق بالسيارة/g,
    translations: {
      ar: "دقائق بالسيارة",
      en: "mins drive",
      tr: "dk sürüş",
      sv: "min bilresa",
      ka: "წუთი მანქანით",
      ru: "мин на машине",
      zh: "分钟车程",
      hi: "मिनट की ड्राइव"
    }
  },
  {
    arPattern: /دقيقة سيراً على الأقدام عن|دقائق سيراً على الأقدام عن|دقيقة مشي عن|دقائق مشي عن/g,
    translations: {
      ar: "دقائق سيراً على الأقدام عن",
      en: "mins walk from",
      tr: "dk yürüme mesafesinde:",
      sv: "min promenad från",
      ka: "წუთი ფეხით:",
      ru: "мин пешком от",
      zh: "分钟步行距",
      hi: "मिनट पैदल दूरी"
    }
  },
  {
    arPattern: /دقيقة سيراً على الأقدام|دقائق سيراً على الأقدام|دقيقة مشي|دقائق مشي/g,
    translations: {
      ar: "دقائق سيراً على الأقدام",
      en: "mins walk",
      tr: "dk yürüme",
      sv: "min promenad",
      ka: "წუთი ფეხით",
      ru: "мин пешком",
      zh: "分钟步行",
      hi: "मिनट पैदल"
    }
  },
  {
    arPattern: /\bعن\b/g,
    translations: {
      ar: "عن",
      en: "from",
      tr: "uzaklıkta:",
      sv: "från",
      ka: "-დან",
      ru: "от",
      zh: "距离",
      hi: "से"
    }
  },
  {
    arPattern: /\bكم\b/g,
    translations: {
      ar: "كم",
      en: "km",
      tr: "km",
      sv: "km",
      ka: "კმ",
      ru: "км",
      zh: "公里",
      hi: "किमी"
    }
  },
  {
    arPattern: /\bمتر\b/g,
    translations: {
      ar: "متر",
      en: "m",
      tr: "m",
      sv: "m",
      ka: "მ",
      ru: "м",
      zh: "米",
      hi: "मीटर"
    }
  }
];

export function hasArabic(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}

export function translateTravelPhrase(rawText: string | undefined | null, lang: Language): string {
  if (!rawText) return "";
  const trimmed = rawText.trim();
  if (!trimmed) return "";
  if (lang === "ar") return trimmed;

  const exact = EXACT_PHRASES[trimmed]?.[lang];
  if (exact) return exact;

  if (!hasArabic(trimmed)) return trimmed;

  let result = trimmed;
  for (const rule of DICTIONARY_REPLACEMENTS) {
    result = result.replace(rule.arPattern, rule.translations[lang] || rule.translations.en);
  }
  return result.replace(/\s{2,}/g, " ").trim();
}

export function getApproxPrefix(lang: Language): string {
  const map: Record<Language, string> = {
    ar: "يبعد حوالي ",
    en: "Approx. ",
    tr: "Yaklaşık ",
    sv: "Ca ",
    ka: "დაახლოებით ",
    ru: "Около ",
    zh: "约 ",
    hi: "लगभग "
  };
  return map[lang] || map.en;
}

export function getAndLandmarkConnector(lang: Language): string {
  const map: Record<Language, string> = {
    ar: "، ",
    en: " • ",
    tr: " • ",
    sv: " • ",
    ka: " • ",
    ru: " • ",
    zh: " • ",
    hi: " • "
  };
  return map[lang] || " • ";
}