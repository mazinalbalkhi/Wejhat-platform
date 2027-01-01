"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { translations, initialCountries, type Language } from "@/lib/translations";
import { translateTravelPhrase, getApproxPrefix, getAndLandmarkConnector, hasArabic } from "@/lib/listingTranslator";
import { supabase } from "@/lib/supabase";
import LanguageSelector from "@/components/LanguageSelector";
import BrandLogo from "@/components/BrandLogo";
import { getRealPlacePhoto } from "@/lib/realPlacePhotos";

type Category = "hotels" | "resorts" | "cottages" | "attractions" | "restaurants" | "cafes" | "malls";

const ALL_TABS: Category[] = [
  "hotels",
  "resorts",
  "cottages",
  "attractions",
  "restaurants",
  "cafes",
  "malls"
];

const categoryCriteria: Record<Category, Record<Language, string[]>> = {
  hotels: {
    ar: ["النظافة", "الموقع", "تعامل الموظفين", "القيمة مقابل السعر"],
    en: ["Cleanliness", "Location", "Staff Friendliness", "Value for Money"],
    tr: ["Temizlik", "Konum", "Personel İlgisi", "Fiyat / Performans"],
    sv: ["Städning", "Läge", "Personalens bemötande", "Prisvärdhet"],
    ka: ["სისუფთავე", "მდებარეობა", "პერსონალის მომსახურება", "ფასისა და ხარისხის შესაბამისობა"],
    ru: ["Чистота", "Расположение", "Персонал", "Цена / Качество"],
    zh: ["清洁卫生", "地理位置", "员工服务", "性价比"],
    hi: ["स्वच्छता", "स्थान", "कर्मचारी व्यवहार", "पैसे का मूल्य"]
  },
  resorts: {
    ar: ["الإطلالة والمرافق", "المسبح والسبا", "النظافة والخدمة", "مناسب للعائلات"],
    en: ["Views & Facilities", "Pool & Spa", "Cleanliness & Service", "Family Friendly"],
    tr: ["Manzara ve Olanaklar", "Havuz ve Spa", "Temizlik ve Hizmet", "Aileye Uygunluk"],
    sv: ["Utsikt & Faciliteter", "Pool & Spa", "Städning & Service", "Familjevänligt"],
    ka: ["ხედი და ინფრასტრუქტურა", "აუზი და სპა", "სისუფთავე და სერვისი", "საოჯახო გარემო"],
    ru: ["Вид и инфраструктура", "Бассейн и СПА", "Чистота и сервис", "Для семей"],
    zh: ["景观与设施", "泳池与水疗", "清洁与服务", "适合家庭"],
    hi: ["दृश्य और सुविधाएं", "पूल और स्पा", "स्वच्छता और सेवा", "परिवार के अनुकूल"]
  },
  cottages: {
    ar: ["الطبيعة والإطلالة", "الخصوصية والهدوء", "النظافة والتدفئة", "مرافق الشواء والحديقة"],
    en: ["Nature & View", "Privacy & Calm", "Cleanliness & Heating", "Garden & BBQ"],
    tr: ["Doğa ve Manzara", "Mahremiyet ve Huzur", "Temizlik ve Isıtma", "Bahçe ve Barbekü"],
    sv: ["Natur & Utsikt", "Avskildhet & Lugn", "Städning & Värme", "Trädgård & Grill"],
    ka: ["ბუნება და ხედი", "სიმშვიდე და პრივატულობა", "სისუფთავე და გათბობა", "ეზო და ბარბექიუ"],
    ru: ["Природа и вид", "Приватность и тишина", "Чистота и отопление", "Двор и барбекю"],
    zh: ["自然风光", "私密与安静", "清洁与供暖", "花园与烧烤"],
    hi: ["प्रकृति और दृश्य", "निजता और शांति", "स्वच्छता और हीटिंग", "बगीचा और बीबीक्यू"]
  },
  attractions: {
    ar: ["جمال التجربة", "التنظيم والأمان", "سهولة الوصول", "مناسب للعائلات"],
    en: ["Beauty & Experience", "Organization & Safety", "Accessibility", "Family Friendly"],
    tr: ["Güzellik ve Deneyim", "Düzen ve Güvenlik", "Ulaşım Kolaylığı", "Aileye Uygunluk"],
    sv: ["Upplevelse", "Organisation & Säkerhet", "Tillgänglighet", "Familjevänligt"],
    ka: ["შთაბეჭდილება", "ორგანიზება და უსაფრთხოება", "მისადგომობა", "საოჯახო გარემო"],
    ru: ["Впечатления", "Организация и безопасность", "Доступность", "Для семей"],
    zh: ["体验感", "组织与安全", "交通便利", "适合家庭"],
    hi: ["सुंदरता और अनुभव", "व्यवस्था और सुरक्षा", "पहुंच", "परिवार के अनुकूल"]
  },
  restaurants: {
    ar: ["جودة الطعام", "النظافة", "سرعة الخدمة", "الأسعار"],
    en: ["Food Quality", "Cleanliness", "Service Speed", "Pricing"],
    tr: ["Yemek Kalitesi", "Temizlik", "Servis Hızı", "Fiyatlar"],
    sv: ["Matkvalitet", "Städning", "Snabb service", "Prisnivå"],
    ka: ["კერძების ხარისხი", "სისუფთავე", "მომსახურების სისწრაფე", "ფასები"],
    ru: ["Качество еды", "Чистота", "Скорость обслуживания", "Цены"],
    zh: ["食物品质", "环境卫生", "上菜速度", "价格"],
    hi: ["भोजन की गुणवत्ता", "स्वच्छता", "सेवा की गति", "कीमत"]
  },
  cafes: {
    ar: ["جودة القهوة والمشروبات", "جودة الحلويات", "الجلسات والإطلالة", "النظافة والخدمة"],
    en: ["Coffee & Drinks Quality", "Desserts Quality", "Seating & View", "Cleanliness & Service"],
    tr: ["Kahve ve İçecek Kalitesi", "Tatlı Kalitesi", "Oturma Alanı ve Manzara", "Temizlik ve Hizmet"],
    sv: ["Kaffe & Drycker", "Bakverk & Desserter", "Sittplatser & Utsikt", "Städning & Service"],
    ka: ["ყავისა და სასმელების ხარისხი", "დესერტების ხარისხი", "გარემო და ხედი", "სისუფთავე და სერვისი"],
    ru: ["Качество кофе и напитков", "Качество десертов", "Атмосфера и вид", "Чистота и сервис"],
    zh: ["咖啡与饮品品质", "甜点品质", "座位与景观", "清洁与服务"],
    hi: ["कॉफी और पेय की गुणवत्ता", "मिठाई की गुणवत्ता", "बैठने की व्यवस्था और दृश्य", "स्वच्छता और सेवा"]
  },
  malls: {
    ar: ["نظافة المول", "كبر ومساحة المول", "تنوع المتاجر والمطاعم", "المواقف والخدمات"],
    en: ["Mall Cleanliness", "Size & Spaciousness", "Shops & Dining Variety", "Parking & Facilities"],
    tr: ["AVM Temizliği", "Büyüklük ve Ferahlık", "Mağaza ve Restoran Çeşitliliği", "Otopark ve Hizmetler"],
    sv: ["Renlighet", "Storlek & Rymd", "Utbud av butiker & mat", "Parkering & Service"],
    ka: ["მოლის სისუფთავე", "სივრცე და მასშტაბი", "მაღაზიებისა და კვების მრავალფეროვნება", "პარკინგი და სერვისები"],
    ru: ["Чистота ТЦ", "Размер и простор", "Выбор магазинов и кафе", "Парковка и удобства"],
    zh: ["商场清洁度", "规模与空间", "店铺与餐饮丰富度", "停车与配套服务"],
    hi: ["मॉल की स्वच्छता", "आकार और विशालता", "दुकानों और भोजन की विविधता", "पार्किंग और सुविधाएं"]
  }
};

const quickTagsByCategory: Record<Category, Record<Language, string[]>> = {
  hotels: {
    ar: ["✨ نظيف جداً", "👨‍👩‍👧‍👦 مناسب للعائلات", "📍 موقع ممتاز", "😊 طاقم ودود", "🛏️ غرف واسعة"],
    en: ["✨ Very Clean", "👨‍👩‍👧‍👦 Family Friendly", "📍 Great Location", "😊 Friendly Staff", "🛏️ Spacious Rooms"],
    tr: ["✨ Çok Temiz", "👨‍👩‍👧‍👦 Aileye Uygun", "📍 Harika Konum", "😊 Güler Yüzlü Personel", "🛏️ Geniş Odalar"],
    sv: ["✨ Mycket rent", "👨‍👩‍👧‍👦 Familjevänligt", "📍 Bra läge", "😊 Trevlig personal", "🛏️ Rymliga rum"],
    ka: ["✨ ძალიან სუფთა", "👨‍👩‍👧‍👦 საოჯახო", "📍 საუკეთესო მდებარეობა", "😊 მეგობრული პერსონალი"],
    ru: ["✨ Очень чисто", "👨‍👩‍👧‍👦 Для семей", "📍 Отличное место", "😊 Приветливый персонал"],
    zh: ["✨ 非常干净", "👨‍👩‍👧‍👦 适合家庭", "📍 位置极佳", "😊 员工热情"],
    hi: ["✨ बहुत साफ", "👨‍👩‍👧‍👦 परिवार के अनुकूल", "📍 शानदार स्थान", "😊 मित्रवत स्टाफ"]
  },
  resorts: {
    ar: ["🏊 مسبح رائع", "🌄 إطلالة ساحرة", "👨‍👩‍👧‍👦 منتجع عائلي متكامل", "🧖 سبا واستجمام", "✨ خدمة فاخرة"],
    en: ["🏊 Great Pool", "🌄 Stunning View", "👨‍👩‍👧‍👦 All-in-One Family Resort", "🧖 Spa & Wellness", "✨ Luxury Service"],
    tr: ["🏊 Harika Havuz", "🌄 Muhteşem Manzara", "👨‍👩‍👧‍👦 Aile Tatil Köyü", "🧖 Spa & Rahatlama", "✨ Lüks Hizmet"],
    sv: ["🏊 Härlig pool", "🌄 Fantastisk utsikt", "👨‍👩‍👧‍👦 Familjeresort", "🧖 Spa & Avkoppling"],
    ka: ["🏊 საუკეთესო აუზი", "🌄 ულამაზესი ხედი", "👨‍👩‍👧‍👦 საოჯახო კურორტი", "🧖 სპა და დასვენება"],
    ru: ["🏊 Отличный бассейн", "🌄 Потрясающий вид", "👨‍👩‍👧‍👦 Семейный курорт", "🧖 СПА и отдых"],
    zh: ["🏊 泳池很棒", "🌄 风景绝美", "👨‍👩‍👧‍👦 家庭度假胜地", "🧖 水疗放松"],
    hi: ["🏊 शानदार पूल", "🌄 अद्भुत दृश्य", "👨‍👩‍👧‍👦 पारिवारिक रिसॉर्ट", "🧖 स्पा"]
  },
  cottages: {
    ar: ["🌲 وسط الطبيعة", "🔒 خصوصية تامة", "🔥 تدفئة ممتازة", "🍖 جلسة شواء وحديقة", "✨ كوخ نظيف ومرتب"],
    en: ["🌲 Surrounded by Nature", "🔒 Complete Privacy", "🔥 Great Heating", "🍖 Garden & BBQ", "✨ Spotless Cottage"],
    tr: ["🌲 Doğa İçinde", "🔒 Tam Mahremiyet", "🔥 Harika Isıtma", "🍖 Bahçe ve Barbekü", "✨ Tertemiz Bungalov"],
    sv: ["🌲 Mitt i naturen", "🔒 Helt avskilt", "🔥 Bra värme", "🍖 Trädgård & Grill"],
    ka: ["🌲 ბუნებაში", "🔒 სრული სიმშვიდე", "🔥 კარგი გათბობა", "🍖 ეზო და ბარბექიუ"],
    ru: ["🌲 Среди природы", "🔒 Полная приватность", "🔥 Отличное отопление", "🍖 Двор и барбекю"],
    zh: ["🌲 亲近自然", "🔒 私密性极佳", "🔥 暖气充足", "🍖 花园烧烤"],
    hi: ["🌲 प्रकृति के बीच", "🔒 पूर्ण निजता", "🔥 बेहतरीन हीटिंग", "🍖 बगीचा और बीबीक्यू"]
  },
  attractions: {
    ar: ["📸 إطلالة ساحرة", "👨‍👩‍👧‍👦 مناسب للعائلات", "🚗 سهل الوصول", "🛡️ آمن ومنظم"],
    en: ["📸 Stunning View", "👨‍👩‍👧‍👦 Great for Families", "🚗 Easy Access", "🛡️ Safe & Organized"],
    tr: ["📸 Muhteşem Manzara", "👨‍👩‍👧‍👦 Aileler İçin Harika", "🚗 Kolay Ulaşım", "🛡️ Güvenli ve Düzenli"],
    sv: ["📸 Fantastisk utsikt", "👨‍👩‍👧‍👦 Bra för familjer", "🚗 Lätt att nå", "🛡️ Tryggt & välorganiserat"],
    ka: ["📸 ულამაზესი ხედი", "👨‍👩‍👧‍👦 საოჯახო აქტივობა", "🚗 მარტივი მისასვლელი", "🛡️ უსაფრთხო"],
    ru: ["📸 Потрясающий вид", "👨‍👩‍👧‍👦 Отлично для семей", "🚗 Удобный подъезд", "🛡️ Безопасно"],
    zh: ["📸 风景绝美", "👨‍👩‍👧‍👦 适合家庭", "🚗 交通方便", "🛡️ 安全有序"],
    hi: ["📸 शानदार दृश्य", "👨‍👩‍👧‍👦 परिवार के लिए बेहतरीन", "🚗 आसान पहुंच", "🛡️ सुरक्षित"]
  },
  restaurants: {
    ar: ["🍽️ أكل لذيذ", "🕌 خيارات حلال", "⚡ خدمة سريعة", "💰 أسعار مناسبة", "🧼 نظيف جداً"],
    en: ["🍽️ Delicious Food", "🕌 Halal Options", "⚡ Fast Service", "💰 Fair Prices", "🧼 Very Clean"],
    tr: ["🍽️ Lezzetli Yemekler", "🕌 Helal Seçenekler", "⚡ Hızlı Servis", "💰 Uygun Fiyat", "🧼 Çok Temiz"],
    sv: ["🍽️ God mat", "🕌 Halal-alternativ", "⚡ Snabb service", "💰 Rimliga priser"],
    ka: ["🍽️ გემრიელი კერძები", "🕌 ჰალალ არჩევანი", "⚡ სწრაფი მომსახურება", "💰 მისაღები ფასები"],
    ru: ["🍽️ Вкусная еда", "🕌 Халяль меню", "⚡ Быстрое обслуживание", "💰 Хорошие цены"],
    zh: ["🍽️ 美食可口", "🕌 清真选项", "⚡ 上菜很快", "💰 价格公道"],
    hi: ["🍽️ स्वादिष्ट भोजन", "🕌 हलाल विकल्प", "⚡ तेज़ सेवा", "💰 उचित मूल्य"]
  },
  cafes: {
    ar: ["☕ قهوة مختصة رائعة", "🍰 حلويات لذيذة", "🌄 إطلالة وجلسات جميلة", "🤫 هادئ ومريح"],
    en: ["☕ Great Specialty Coffee", "🍰 Tasty Desserts", "🌄 Nice View & Seating", "🤫 Calm & Cozy"],
    tr: ["☕ Harika Nitelikli Kahve", "🍰 Lezzetli Tatlılar", "🌄 Güzel Manzara", "🤫 Sakin ve Rahat"],
    sv: ["☕ Fantastiskt kaffe", "🍰 Goda bakverk", "🌄 Fin utsikt", "🤫 Lugnt & mysigt"],
    ka: ["☕ საუკეთესო ყავა", "🍰 გემრიელი დესერტი", "🌄 ლამაზი ხედი", "🤫 მშვიდი გარემო"],
    ru: ["☕ Отличный кофе", "🍰 Вкусные десерты", "🌄 Красивый вид", "🤫 Спокойно и уютно"],
    zh: ["☕ 精品咖啡很棒", "🍰 甜点美味", "🌄 景观座位", "🤫 安静舒适"],
    hi: ["☕ बेहतरीन कॉफी", "🍰 स्वादिष्ट मिठाई", "🌄 सुंदर दृश्य", "🤫 शांत और आरामदायक"]
  },
  malls: {
    ar: ["🛍️ ماركات متنوعة", "🧼 نظيف ومرتب", "🏢 كبير وواسع", "🍔 مطاعم وكافيهات متنوعة", "🅿️ مواقف متوفرة"],
    en: ["🛍️ Diverse Brands", "🧼 Clean & Tidy", "🏢 Big & Spacious", "🍔 Great Food Court", "🅿️ Easy Parking"],
    tr: ["🛍️ Çeşitli Markalar", "🧼 Temiz ve Düzenli", "🏢 Büyük ve Ferah", "🍔 Zengin Yeme İçme Alanı", "🅿️ Kolay Otopark"],
    sv: ["🛍️ Stort utbud", "🧼 Rent & snyggt", "🏢 Stort & rymligt", "🍔 Bra restauranger", "🅿️ Bra parkering"],
    ka: ["🛍️ მრავალფეროვანი ბრენდები", "🧼 სუფთა გარემო", "🏢 დიდი და სივრცული", "🍔 კვების ობიექტები", "🅿️ პარკინგი"],
    ru: ["🛍️ Много брендов", "🧼 Чисто и аккуратно", "🏢 Большой и просторный", "🍔 Отличный фудкорт", "🅿️ Удобная парковка"],
    zh: ["🛍️ 品牌丰富", "🧼 干净整洁", "🏢 宽敞大气", "🍔 餐饮选择多", "🅿️ 停车方便"],
    hi: ["🛍️ विभिन्न ब्रांड", "🧼 साफ-सुथरा", "🏢 बड़ा और विशाल", "🍔 शानदार फूड कोर्ट", "🅿️ आसान पार्किंग"]
  }
};

function CityContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const countrySlug = String(params?.slug || "georgia");
  const citySlug = String(params?.city || "tbilisi");

  const rawLang = String(searchParams.get("lang") || "ar");
  const validLangs: Language[] = ["ar", "en", "tr", "sv", "ka", "ru", "zh", "hi"];
  const initialLang: Language = validLangs.includes(rawLang as Language) ? (rawLang as Language) : "ar";

  const [lang, setLang] = useState<Language>(initialLang);

  const handleSelectLanguage = (nextLang: Language) => {
    setLang(nextLang);
    try {
      localStorage.setItem("preferred_lang", nextLang);
      document.documentElement.lang = nextLang;
      document.documentElement.dir = nextLang === "ar" ? "rtl" : "ltr";
      window.dispatchEvent(new Event("wejhat_lang_change"));
    } catch {}
  };

  useEffect(() => {
    const syncLang = () => {
      try {
        const saved = localStorage.getItem("preferred_lang") as Language | null;
        if (saved && saved !== lang) {
          setLang(saved);
        }
      } catch {}
    };
    syncLang();
    window.addEventListener("pageshow", syncLang);
    window.addEventListener("storage", syncLang);
    window.addEventListener("wejhat_lang_change", syncLang);
    return () => {
      window.removeEventListener("pageshow", syncLang);
      window.removeEventListener("storage", syncLang);
      window.removeEventListener("wejhat_lang_change", syncLang);
    };
  }, [lang]);

  const t = translations[lang] || translations.en;

  const country = initialCountries.find((c) => c.slug === countrySlug) || initialCountries[0];
  const city = country.cities.find((ct) => ct.slug === citySlug) || country.cities[0];

  const [activeTab, setActiveTab] = useState<Category>("hotels");
  const [listings, setListings] = useState<any[]>([]);
  const [dynamicTranslations, setDynamicTranslations] = useState<Record<string, string>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const saved = window.localStorage.getItem("wejhat_full_tr_v2");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const getLocalizedField = (rawText: string | undefined | null): string => {
    if (!rawText) return "";
    const trimmed = rawText.trim();
    if (!trimmed || lang === "ar") return trimmed;
    if (!/[\u0600-\u06FF]/.test(trimmed)) return trimmed;
    return dynamicTranslations[`${lang}::${trimmed}`] || trimmed;
  };

  useEffect(() => {
    if (lang === "ar" || listings.length === 0) return;
    let cancelled = false;

    const translateAllArabicFields = async () => {
      const missingSet = new Set<string>();

      for (const item of listings) {
        const fields = [
          item.area_name,
          item.distance_label,
          item.translations?.details?.[lang] || item.translations?.details?.en || item.details,
          item.translations?.distanceToCenter,
          item.translations?.nearbyLandmark,
          item.translations?.hotelTierLabel?.[lang] || item.translations?.hotelTierLabel?.ar || item.translations?.hotelTierLabel?.en
        ];

        for (const f of fields) {
          if (typeof f === "string" && /[\u0600-\u06FF]/.test(f.trim())) {
            const key = `${lang}::${f.trim()}`;
            if (!dynamicTranslations[key]) {
              missingSet.add(f.trim());
            }
          }
        }
      }

      const batch = Array.from(missingSet);
      if (batch.length === 0) return;

      try {
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            texts: batch,
            targetLang: lang,
            sourceLang: "ar"
          })
        });
        if (!res.ok || cancelled) return;
        const data = await res.json();
        if (Array.isArray(data?.translations)) {
          setDynamicTranslations((prev) => {
            const next = { ...prev };
            batch.forEach((orig, i) => {
              const tr = data.translations[i];
              if (tr && typeof tr === "string") {
                next[`${lang}::${orig}`] = tr;
              }
            });
            try {
              window.localStorage.setItem("wejhat_full_tr_v2", JSON.stringify(next));
            } catch {}
            return next;
          });
        }
      } catch {}
    };

    translateAllArabicFields();

  return () => { cancelled = true; };
  }, [lang, listings]);
  const [loading, setLoading] = useState(true);

  const [showAddModal, setShowAddModal] = useState(false);
  const [addForm, setAddForm] = useState({ name: "", details: "", locationArea: "center", distanceToCenter: "", nearbyLandmark: "" });
  const [hotelLocFilter, setHotelLocFilter] = useState<"all" | "center" | "outskirts">("all");
  const [hotelTierFilter, setHotelTierFilter] = useState<string>("all");
  const [placePhoto, setPlacePhoto] = useState<File | null>(null);
  const [placePhotoPreview, setPlacePhotoPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [ratingListing, setRatingListing] = useState<any | null>(null);
  const [scores, setScores] = useState<number[]>([9, 9, 9, 9]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewPhoto, setReviewPhoto] = useState<File | null>(null);
  const [reviewPhotoPreview, setReviewPhotoPreview] = useState<string | null>(null);

  const [viewReviewsListing, setViewReviewsListing] = useState<any | null>(null);
  const [editPhotoListing, setEditPhotoListing] = useState<any | null>(null);
  const [editLocListing, setEditLocListing] = useState<any | null>(null);
  const [editLocArea, setEditLocArea] = useState<string>("center");
  const [editLocDist, setEditLocDist] = useState<string>("");
  const [editLocLandmark, setEditLocLandmark] = useState<string>("");
  const [savingLoc, setSavingLoc] = useState(false);
  const [calculatingDist, setCalculatingDist] = useState(false);

  const autoCalculateHotelLocation = async (hotelName: string, mode: "add" | "edit") => {
    if (!hotelName.trim()) {
      alert(lang === "ar" ? "اكتب اسم الفندق أولاً ليتم حساب مسافته تلقائياً" : "Enter hotel name first");
      return;
    }
    setCalculatingDist(true);
    try {
      const res = await fetch("/api/hotel-distance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hotelName,
          citySlug,
          cityNameEn: city.name.en,
          countryNameEn: country.name.en
        })
      });
      const data = await res.json();
      if (data.found) {
        if (mode === "add") {
          setAddForm((prev) => ({
            ...prev,
            locationArea: data.locationArea,
            distanceToCenter: data.distanceToCenter,
            nearbyLandmark: data.nearbyLandmark || prev.nearbyLandmark
          }));
        } else {
          setEditLocArea(data.locationArea);
          setEditLocDist(data.distanceToCenter);
          if (data.nearbyLandmark) setEditLocLandmark(data.nearbyLandmark);
        }
      } else {
        alert(lang === "ar" ? "لم نتمكن من تحديد إحداثيات هذا الفندق تلقائياً، يمكنك إدخال المسافة يدوياً." : "Could not auto-locate hotel, please enter manually.");
      }
    } catch {}
    setCalculatingDist(false);
  };

  const handleSaveHotelLocation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editLocListing) return;
    setSavingLoc(true);
    const updatedTranslations = {
      ...(editLocListing.translations || {}),
      locationArea: editLocArea,
      distanceToCenter: editLocDist.trim(),
      nearbyLandmark: editLocLandmark.trim()
    };
    const { error } = await supabase
      .from("listings")
      .update({ translations: updatedTranslations })
      .eq("id", editLocListing.id);
    setSavingLoc(false);
    if (error) {
      alert("Error: " + error.message);
      return;
    }
    setEditLocListing(null);
    fetchListings();
  };
  const [editPhotoUrl, setEditPhotoUrl] = useState("");
  const [editPhotoFile, setEditPhotoFile] = useState<File | null>(null);
  const [reviewsList, setReviewsList] = useState<any[]>([]);

  const fetchListings = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("listings")
      .select("*")
      .eq("country_slug", countrySlug)
      .eq("city_slug", citySlug)
      .eq("category", activeTab)
      .eq("status", "approved")
      .order("avg_rating", { ascending: false });
    setListings(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchListings();
  }, [countrySlug, citySlug, activeTab]);

  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
  }, [lang, t.dir]);

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      let finalImageUrl = "";

      if (placePhoto) {
        const ext = placePhoto.name.split(".").pop() || "jpg";
        const filePath = activeTab + "/" + Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;
        const { error: uploadErr } = await supabase.storage
          .from("listing-images")
          .upload(filePath, placePhoto, { upsert: true });

        if (!uploadErr) {
          const { data: pubData } = supabase.storage.from("listing-images").getPublicUrl(filePath);
          finalImageUrl = pubData.publicUrl;
        }
      }

      let autoTranslations: any = {};
      try {
        const trRes = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: addForm.name, details: addForm.details })
        });
        if (trRes.ok) autoTranslations = await trRes.json();
      } catch {}

      if (!finalImageUrl) {
        try {
          const searchName = autoTranslations?.name?.en || addForm.name;
          const autoRes = await fetch("/api/auto-photo", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: searchName,
              city: city.name.en,
              country: country.name.en,
              category: activeTab
            })
          });
          if (autoRes.ok) {
            const autoData = await autoRes.json();
            finalImageUrl = autoData.imageUrl || "";
          }
        } catch {}
      }



      let finalLocArea = addForm.locationArea || "center";
      let finalDistToCenter = addForm.distanceToCenter.trim();
      let finalNearbyLandmark = addForm.nearbyLandmark.trim();

      if (activeTab === "hotels" && !finalDistToCenter) {
        try {
          const searchHotel = autoTranslations?.name?.en || addForm.name;
          const distRes = await fetch("/api/hotel-distance", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              hotelName: searchHotel,
              citySlug,
              cityNameEn: city.name.en,
              countryNameEn: country.name.en
            })
          });
          if (distRes.ok) {
            const distData = await distRes.json();
            if (distData.found) {
              finalLocArea = distData.locationArea;
              finalDistToCenter = distData.distanceToCenter;
              if (!finalNearbyLandmark) finalNearbyLandmark = distData.nearbyLandmark || "";
            }
          }
        } catch {}
      }

      const enrichedTranslations =
        activeTab === "hotels"
          ? {
              ...(autoTranslations || {}),
              locationArea: finalLocArea,
              distanceToCenter: finalDistToCenter,
              nearbyLandmark: finalNearbyLandmark
            }
          : autoTranslations;

      const { error } = await supabase.from("listings").insert([
        {
          country_slug: countrySlug,
          city_slug: citySlug,
          category: activeTab,
          name: addForm.name,
          details: addForm.details,
          translations: enrichedTranslations,
          image_url: finalImageUrl,
          status: "pending"
        }
      ]);

      if (error) {
        alert("Error: " + error.message);
        return;
      }

      alert(t.cityPage.modals.successMsg);
      setShowAddModal(false);
      setAddForm({ name: "", details: "", locationArea: "center", distanceToCenter: "", nearbyLandmark: "" });
      setPlacePhoto(null);
      setPlacePhotoPreview(null);
    } finally {
      setSubmitting(false);
    }
  };

  const openRatingModal = (item: any) => {
    setRatingListing(item);
    setScores([9, 9, 9, 9]);
    setSelectedTags([]);
    setReviewerName("");
    setReviewComment("");
    setReviewPhoto(null);
    setReviewPhotoPreview(null);
  };

  const handleRatingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ratingListing) return;
    setSubmitting(true);
    try {
      let evidenceUrl: string | null = null;
      if (reviewPhoto) {
        const ext = reviewPhoto.name.split(".").pop() || "jpg";
        const filePath = "reviews/" + Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;
        const { error: upErr } = await supabase.storage
          .from("listing-images")
          .upload(filePath, reviewPhoto, { upsert: true });
        if (!upErr) {
          const { data: pub } = supabase.storage.from("listing-images").getPublicUrl(filePath);
          evidenceUrl = pub.publicUrl;
        }
      }

      const avg = Number((scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1));
      const criteriaLabels = categoryCriteria[activeTab]?.[lang] || categoryCriteria[activeTab]?.en || [];
      const criteriaMap: Record<string, number> = {};
      criteriaLabels.forEach((label, i) => {
        criteriaMap[label] = scores[i] ?? avg;
      });

      const { error: revErr } = await supabase.from("reviews").insert([
        {
          listing_id: ratingListing.id,
          reviewer_name: reviewerName.trim() || null,
          overall_score: avg,
          criteria_scores: criteriaMap,
          quick_tags: selectedTags,
          comment: reviewComment.trim() || null,
          image_url: evidenceUrl
        }
      ]);

      if (revErr) {
        alert("Error: " + revErr.message);
        return;
      }

      const { data: allRevs } = await supabase
        .from("reviews")
        .select("overall_score")
        .eq("listing_id", ratingListing.id);

      const count = allRevs?.length || 1;
      const totalAvg = Number(
        ((allRevs || []).reduce((acc, r) => acc + Number(r.overall_score || 0), 0) / count).toFixed(1)
      );

      await supabase
        .from("listings")
        .update({ avg_rating: totalAvg, reviews_count: count })
        .eq("id", ratingListing.id);

      setRatingListing(null);
      fetchListings();
    } finally {
      setSubmitting(false);
    }
  };

  const compressImageToDataUrl = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const maxW = 900;
          const scale = img.width > maxW ? maxW / img.width : 1;
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;
          const ctx = canvas.getContext("2d");
          ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.onerror = reject;
        img.src = String(reader.result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleUpdateListingPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editPhotoListing) return;
    setSubmitting(true);
    try {
      let finalUrl = editPhotoUrl.trim();
      if (editPhotoFile) {
        const ext = editPhotoFile.name.split(".").pop() || "jpg";
        const filePath = activeTab + "/" + Date.now() + "-" + Math.random().toString(36).slice(2, 7) + "." + ext;
        const { error: upErr } = await supabase.storage
          .from("listing-images")
          .upload(filePath, editPhotoFile, { upsert: true });

        if (!upErr) {
          const { data: pub } = supabase.storage.from("listing-images").getPublicUrl(filePath);
          finalUrl = pub.publicUrl;
        } else {
          finalUrl = await compressImageToDataUrl(editPhotoFile);
        }
      }

      if (!finalUrl) {
        alert("يرجى اختيار صورة من جهازك أو لصق رابط الصورة");
        return;
      }

      const res = await fetch("/api/update-listing-photo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editPhotoListing.id, imageUrl: finalUrl })
      });

      const result = await res.json();
      if (!res.ok) {
        alert("تعذر الحفظ: " + (result.message || result.error));
        return;
      }

      setEditPhotoListing(null);
      setEditPhotoUrl("");
      setEditPhotoFile(null);
      fetchListings();
    } finally {
      setSubmitting(false);
    }
  };

  const openReviewsViewer = async (item: any) => {
    setViewReviewsListing(item);
    const { data } = await supabase
      .from("reviews")
      .select("*")
      .eq("listing_id", item.id)
      .order("created_at", { ascending: false });
    setReviewsList(data || []);
  };

  const resolveImageUrl = (item: any) => {
    const realMatch = getRealPlacePhoto(typeof item === "string" ? "" : (item?.name || item?.translations?.name?.en));
    if (realMatch) return realMatch;
const nameLower = String(item?.name || "").toLowerCase();
    if (nameLower.includes("lopota")) return "/images/resorts/lopota-lake-resort.jpg?v=54";
    if (nameLower.includes("kvareli")) return "/images/resorts/kvareli-lake-resort.jpg";
    if (nameLower.includes("ambassadori") && nameLower.includes("kachreti")) {
      return "/images/resorts/ambassadori-kachreti.jpg?v=15";
    }

    const raw = item?.image_url || item?.photo_url || item?.image || "";
    if (!raw || raw.includes("unsplash.com")) return null;
    if (raw.startsWith("/") || raw.startsWith("http://") || raw.startsWith("https://") || raw.startsWith("data:")) {
      return raw;
    }
    const { data } = supabase.storage.from("listing-images").getPublicUrl(raw);
    return data?.publicUrl || null;
  };

  const criteria = categoryCriteria[activeTab]?.[lang] || categoryCriteria[activeTab]?.en || [];
  const tagsList = quickTagsByCategory[activeTab]?.[lang] || quickTagsByCategory[activeTab]?.en || [];
  const liveAvg = Number((scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1));

  return (
    <div
      dir={t.dir}
      className={
        "min-h-screen bg-[#FAF8FC] text-slate-900 " +
        (lang === "ar"
          ? "font-[family-name:var(--font-cairo)]"
          : "font-[family-name:var(--font-jakarta)]")
      }
    >
      {/* الشريط العلوي */}
      <header className="bg-white/95 backdrop-blur-md border-b border-purple-100 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto">
            <Link href={"/?lang=" + lang} className="shrink-0">
              <BrandLogo brandName={t.brandName} />
            </Link>
            <span className="text-purple-200">/</span>
            <Link
              href={"/country/" + countrySlug + "?lang=" + lang}
              className="text-xs sm:text-sm font-bold text-slate-600 hover:text-purple-800 whitespace-nowrap"
            >
              {country.name[lang] || country.name.en}
            </Link>
            <span className="text-purple-200">/</span>
            <span className="text-xs sm:text-sm font-extrabold text-purple-900 bg-purple-50 px-2.5 py-1 rounded-lg whitespace-nowrap">
              {city.name[lang] || city.name.en}
            </span>
          </div>

          <LanguageSelector lang={lang} onChange={handleSelectLanguage} />
        </div>
      </header>

      {/* رأس صفحة المدينة */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1E0B36] via-[#3B1266] to-[#581C87] text-white py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-200 text-xs font-bold">
              {country.name[lang] || country.name.en}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold">{city.name[lang] || city.name.en}</h1>
            <p className="text-purple-100/90 text-sm max-w-2xl leading-relaxed">
              {(city as any).desc?.[lang] || (city as any).desc?.en || ""}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] font-black shadow-lg shadow-[#C9A227]/25 hover:-translate-y-0.5 transition duration-300 text-xs sm:text-sm cursor-pointer self-start md:self-auto"
          >
            + {t.cityPage.addInSection} {t.cityPage.tabs[activeTab]}
          </button>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* شريط الأقسام الستة الكاملة */}
        <div className="flex flex-wrap gap-2.5 bg-white p-2.5 rounded-3xl border border-purple-100 shadow-sm">
          {ALL_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={
                "px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition cursor-pointer " +
                (activeTab === tab
                  ? "bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] text-[#1E0B36] font-black shadow-md shadow-[#C9A227]/30"
                  : "text-slate-700 hover:bg-purple-50 hover:text-purple-900")
              }
            >
              {t.cityPage.tabs[tab]}
            </button>
          ))}
        </div>

        {/* قائمة العناصر */}
        {loading ? (
          <div className="bg-white rounded-3xl border border-purple-100 p-12 text-center text-sm font-bold text-purple-800">
            {t.cityPage.loading}
          </div>
        ) : listings.length === 0 ? (
          <div className="bg-white rounded-3xl border border-purple-100 p-12 text-center space-y-4">
            <p className="text-slate-600 font-semibold text-sm">{t.cityPage.emptyTitle}</p>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] font-black shadow-lg shadow-[#C9A227]/25 hover:-translate-y-0.5 transition duration-300 text-xs sm:text-sm cursor-pointer"
            >
              + {t.cityPage.addFirst} {t.cityPage.tabs[activeTab]}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {activeTab === "hotels" && (() => {
              const getTierBucket = (item: any): string => {
                const tEn = String(item.translations?.hotelTierLabel?.en || "").toLowerCase();
                if (tEn.includes("resort") || tEn.includes("cottage")) return "resorts_cottages";
                if (tEn.includes("5 star vip") || tEn.includes("special request")) return "5_vip";
                if (tEn.includes("5 star")) return "5_star";
                if (tEn.includes("4 star plus")) return "4_plus";
                if (tEn.includes("4 star eco") || tEn.includes("budget")) return "4_eco";
                return "other";
              };

              const tierButtons = [
                { id: "all", ar: "الكل", en: "All", count: listings.length },
                { id: "4_eco", ar: "💰 أربع نجوم توفيري", en: "💰 4-Star Budget / Eco", count: listings.filter((i) => getTierBucket(i) === "4_eco").length },
                { id: "4_plus", ar: "⭐ أربع نجوم مميز", en: "⭐ 4-Star Plus", count: listings.filter((i) => getTierBucket(i) === "4_plus").length },
                { id: "5_star", ar: "🌟 خمس نجوم", en: "🌟 5-Star", count: listings.filter((i) => getTierBucket(i) === "5_star").length },
                { id: "5_vip", ar: "👑 خمس نجوم VIP", en: "👑 5-Star VIP", count: listings.filter((i) => getTierBucket(i) === "5_vip").length },
                { id: "resorts_cottages", ar: "🏡 منتجعات وأكواخ", en: "🏡 Resorts & Cottages", count: listings.filter((i) => getTierBucket(i) === "resorts_cottages").length }
              ].filter((b) => b.id === "all" || b.count > 0);

              return (
                <div className="bg-white rounded-2xl p-3.5 border border-purple-100 shadow-xs flex flex-wrap items-center gap-2">
                  <span className="text-xs font-black text-[#2A0E4D] ml-1">
                    {lang === "ar" ? "اختر تصنيف الفندق:" : "Filter by Tier:"}
                  </span>
                  {tierButtons.map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setHotelTierFilter(btn.id)}
                      className={
                        "px-3.5 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer flex items-center gap-1.5 " +
                        (hotelTierFilter === btn.id
                          ? "bg-[#2A0E4D] text-[#C9A227] border-[#C9A227] shadow-sm"
                          : "bg-purple-50/60 text-slate-700 border-purple-100 hover:bg-purple-100/70")
                      }
                    >
                      <span>{lang === "ar" ? btn.ar : btn.en}</span>
                      <span
                        className={
                          "px-1.5 py-0.5 rounded-md text-[10px] font-black " +
                          (hotelTierFilter === btn.id
                            ? "bg-[#C9A227] text-[#2A0E4D]"
                            : "bg-white text-purple-900 border border-purple-200")
                        }
                      >
                        {btn.count}
                      </span>
                    </button>
                  ))}
                </div>
              );
            })()}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {listings.filter((item) => {
              if (activeTab !== "hotels") return true;
              const locMatch = hotelLocFilter === "all" || (item.translations?.locationArea || "center") === hotelLocFilter;
              if (!locMatch) return false;
              if (hotelTierFilter === "all") return true;
              const tEn = String(item.translations?.hotelTierLabel?.en || "").toLowerCase();
              if (hotelTierFilter === "resorts_cottages") return tEn.includes("resort") || tEn.includes("cottage");
              if (hotelTierFilter === "5_vip") return tEn.includes("5 star vip") || tEn.includes("special request");
              if (hotelTierFilter === "5_star") return tEn.includes("5 star") && !tEn.includes("vip");
              if (hotelTierFilter === "4_plus") return tEn.includes("4 star plus");
              if (hotelTierFilter === "4_eco") return tEn.includes("4 star eco") || tEn.includes("budget");
              return true;
            }).map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-3xl border border-purple-100 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-purple-900/10 transition flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 bg-purple-950 overflow-hidden">
                    {resolveImageUrl(item) ? (
                      <img
                        src={resolveImageUrl(item)!}
                        alt={item.translations?.name?.[lang] || item.name}
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.display = "none";
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    ) : (
                      <div
                        onClick={() => {
                          setEditPhotoListing(item);
                          setEditPhotoUrl("");
                          setEditPhotoFile(null);
                        }}
                        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-purple-950 via-purple-900 to-indigo-950 text-purple-100 cursor-pointer hover:opacity-95 transition px-4 text-center"
                      >
                        <span className="text-3xl">📷</span>
                        <span className="text-xs font-bold text-amber-200">
                          اضغط هنا لإضافة صورة {item.translations?.name?.[lang] || item.name} الحقيقية
                        </span>
                      </div>
                    )}
                    <div className="absolute top-3 right-3 px-3 py-1 rounded-xl bg-amber-50/95 backdrop-blur-xs border border-amber-200 text-amber-900 text-xs font-extrabold shadow-xs">
                      ⭐ {Number(item.avg_rating || 0) > 0 ? item.avg_rating + " / 10" : t.cityPage.newBadge}
                    </div>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {item.translations?.name?.[lang] || item.name}
                    </h3>
                    {item.category === "hotels" && item.translations?.hotelTierLabel && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#2A0E4D] text-[#C9A227] border border-[#C9A227] text-[11px] font-extrabold">
                              ⭐ {item.translations.hotelTierLabel[lang] || getLocalizedField(item.translations.hotelTierLabel.ar || item.translations.hotelTierLabel.en)}
                            </span>
                          )}
                          {item.category === "hotels" && (
                      <div className="flex flex-wrap items-center gap-2">
{item.area_name || item.distance_label ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold border bg-purple-50 text-[#2A0E4D] border-purple-200">
                            {item.area_name ? `📍 ${getLocalizedField(item.area_name)}` : ""}
                            {item.distance_label && (
                              <span className="font-bold opacity-95">
                                {item.area_name ? " • " : "📍 "}
                                {getLocalizedField(item.distance_label)}
                              </span>
                            )}
                          </span>
                        ) : item.translations?.locationArea ? (
                          <span
                            className={
                              "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold border " +
                              (item.translations.locationArea === "outskirts"
                                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                                : "bg-purple-50 text-[#2A0E4D] border-purple-200")
                            }
                          >
                            {item.translations.locationArea === "outskirts"
                              ? `🌿 ${translateTravelPhrase("طرف المدينة", lang)}`
                              : `📍 ${translateTravelPhrase("وسط المدينة", lang)}`}
                            {item.translations.distanceToCenter && (
                              <span className="font-bold opacity-95">
                                {" • "}
                                {`${getApproxPrefix(lang)}${getLocalizedField(item.translations.distanceToCenter)}`}
                              </span>
                            )}
                            {item.translations.nearbyLandmark && (
                              <span className="font-semibold opacity-90">
                                {`${getAndLandmarkConnector(lang)}${getLocalizedField(item.translations.nearbyLandmark)}`}
                              </span>
                            )}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200">
                            📍 {lang === "ar" ? "لم يُحدد البعد عن السنتر بعد" : "Center distance not set"}
                          </span>
                        )}                        <button
                          type="button"
                          onClick={() => {
                            setEditLocListing(item);
                            setEditLocArea(item.translations?.locationArea || "center");
                            setEditLocDist(item.translations?.distanceToCenter || "");
                            setEditLocLandmark(item.translations?.nearbyLandmark || "");
                          }}
                          className="text-[11px] font-extrabold text-purple-700 hover:text-purple-950 underline cursor-pointer"
                        >
                          {lang === "ar" ? "تحديد الموقع/المسافة" : "Set Location"}
                        </button>
                      </div>
                    )}
                    {(() => {
                      const rawDetail =
                        item.translations?.details?.[lang] ||
                        (lang !== "ar" ? item.translations?.details?.en : "") ||
                        item.details;
                      const finalDetail = getLocalizedField(rawDetail);
                      if (!finalDetail) return null;
                      return (
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {finalDetail}
                        </p>
                      );
                    })()}
                  </div>
                </div>

                <div className="p-5 pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-purple-50 mt-2">
                  <button
                    type="button"
                    onClick={() => openReviewsViewer(item)}
                    className="text-xs font-bold text-purple-800 hover:underline cursor-pointer"
                  >
                    {Number(item.reviews_count || 0) > 0
                      ? item.reviews_count + " " + t.cityPage.reviewsAndPhotos
                      : t.cityPage.noReviews}
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditPhotoListing(item);
                        setEditPhotoUrl("");
                        setEditPhotoFile(null);
                      }}
                      title="تحديث الصورة الحقيقية"
                      className="px-2.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 text-xs font-bold cursor-pointer transition"
                    >
                      📷
                    </button>
                    <Link
                      href={(() => {
                        const placeTitle = item.translations?.name?.[lang] || item.name || "";
                        const q = new URLSearchParams({
                          country: countrySlug,
                          city: citySlug,
                          lang
                        });
                        if (["hotels", "resorts", "cottages"].includes(activeTab)) {
                          q.set("hotel", placeTitle);
                        } else if (activeTab === "attractions") {
                          q.set("attraction", placeTitle);
                        } else {
                          q.set("place", placeTitle);
                        }
                        return "/trip-builder?" + q.toString();
                      })()}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-xs transition"
                    >
                      {{
                        ar: "🎒 أضف لرحلتي",
                        en: "🎒 Add to Trip",
                        tr: "🎒 Tura Ekle",
                        sv: "🎒 Lägg till resa",
                        ka: "🎒 ტურში დამატება",
                        ru: "🎒 В маршрут",
                        zh: "🎒 加入行程",
                        hi: "🎒 यात्रा में जोड़ें"
                      }[lang] || "🎒 Add to Trip"}
                    </Link>
                    <button
                      type="button"
                      onClick={() => openRatingModal(item)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] font-black shadow-lg shadow-[#C9A227]/25 hover:-translate-y-0.5 transition duration-300 text-xs cursor-pointer"
                    >
                      ⭐ {t.cityPage.rateBtn}
                    </button>
                  </div>
                </div>
              </div>
            ))}
            </div>
          </div>
        )}
      </main>

      {/* نافذة إضافة عنصر جديد */}
      {showAddModal && (
        <div className="fixed inset-0 bg-purple-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleAddSubmit}
            className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-purple-100 pb-3">
              <h3 className="text-lg font-extrabold text-purple-950">
                + {t.cityPage.addInSection} {t.cityPage.tabs[activeTab]}
              </h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="font-bold cursor-pointer">
                ✕
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-purple-50 border border-purple-200 space-y-2">
              <label className="block text-xs font-extrabold text-purple-950">
                📸 {t.cityPage.placePhotoReq.replace("*", "")} (اختياري — يجلبها الموقع تلقائياً من الاسم)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0] || null;
                  setPlacePhoto(f);
                  setPlacePhotoPreview(f ? URL.createObjectURL(f) : null);
                }}
                className="w-full text-xs bg-white border border-purple-200 rounded-lg p-1.5"
              />
              {placePhotoPreview && (
                <img
                  src={placePhotoPreview}
                  alt="Preview"
                  className="w-full h-36 object-cover rounded-xl border border-purple-200"
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">{t.cityPage.modals.nameLabel} *</label>
              <input
                required
                type="text"
                value={addForm.name}
                onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>

            {activeTab === "hotels" && (
              <div className="p-3.5 rounded-2xl bg-purple-50/70 border border-purple-100 space-y-3">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label className="block text-xs font-extrabold text-[#2A0E4D]">
                      📍 {lang === "ar" ? "موقع الفندق بالنسبة للمدينة:" : "Hotel Location in City:"}
                    </label>
                    <button
                      type="button"
                      disabled={calculatingDist}
                      onClick={() => autoCalculateHotelLocation(addForm.name, "add")}
                      className="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 text-[11px] font-extrabold cursor-pointer transition"
                    >
                      {calculatingDist ? "⏳..." : (lang === "ar" ? "✨ احسب البعد تلقائياً" : "✨ Auto Calculate")}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setAddForm({ ...addForm, locationArea: "center" })}
                      className={
                        "py-2 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer " +
                        (addForm.locationArea === "center"
                          ? "bg-[#2A0E4D] text-[#C9A227] border-[#C9A227]"
                          : "bg-white text-slate-700 border-slate-200")
                      }
                    >
                      📍 {translateTravelPhrase("وسط المدينة", lang)}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAddForm({ ...addForm, locationArea: "outskirts" })}
                      className={
                        "py-2 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer " +
                        (addForm.locationArea === "outskirts"
                          ? "bg-emerald-700 text-white border-emerald-800"
                          : "bg-white text-slate-700 border-slate-200")
                      }
                    >
                      🌿 {translateTravelPhrase("طرف المدينة", lang)}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    📏 {lang === "ar" ? "البعد عن سنتر المدينة (بالكم والوقت بالسيارة):" : "Distance & Drive Time from Center:"}
                  </label>
                  <input
                    type="text"
                    placeholder={lang === "ar" ? "مثال: 2.5 كم (8 دقائق بالسيارة عن ساحة الحرية)" : "e.g. 2.5 km (8 mins drive from center)"}
                    value={addForm.distanceToCenter}
                    onChange={(e) => setAddForm({ ...addForm, distanceToCenter: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-2 text-xs bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    🏛️ {lang === "ar" ? "البعد عن أقرب معلم سياحي رئيسي (اختياري):" : "Distance to Nearest Landmark (Optional):"}
                  </label>
                  <input
                    type="text"
                    placeholder={lang === "ar" ? "مثال: 1.5 كم عن جسر السلام والبلدة القديمة" : "e.g. 1.5 km from Bridge of Peace & Old Town"}
                    value={addForm.nearbyLandmark}
                    onChange={(e) => setAddForm({ ...addForm, nearbyLandmark: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-2 text-xs bg-white"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold mb-1">{t.cityPage.modals.detailsLabel}</label>
              <textarea
                rows={3}
                value={addForm.details}
                onChange={(e) => setAddForm({ ...addForm, details: e.target.value })}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>

            <p className="text-xs text-slate-500">{t.cityPage.moderationNotice}</p>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold cursor-pointer"
              >
                {t.cityPage.modals.cancel}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] font-black shadow-lg shadow-[#C9A227]/25 hover:-translate-y-0.5 transition duration-300 text-xs cursor-pointer"
              >
                {submitting ? "..." : t.cityPage.modals.submit}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* نافذة التقييم بالـ 10 نجوم */}
      {ratingListing && (
        <div className="fixed inset-0 bg-purple-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleRatingSubmit}
            className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-purple-100 pb-3">
              <div>
                <h3 className="text-base font-extrabold text-purple-950">
                  {t.cityPage.quickRating}: {ratingListing.translations?.name?.[lang] || ratingListing.name}
                </h3>
                <p className="text-[11px] text-slate-500">{t.cityPage.tapStarsHint}</p>
              </div>
              <button type="button" onClick={() => setRatingListing(null)} className="font-bold cursor-pointer">
                ✕
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-amber-50 border border-amber-200">
              <span className="text-xs font-extrabold text-amber-950">{t.cityPage.overallSatisfaction}</span>
              <span className="text-lg font-black text-amber-900">⭐ {liveAvg} / 10</span>
            </div>

            <div className="space-y-3">
              {criteria.map((label, idx) => (
                <div key={label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>{label}</span>
                    <span className="text-purple-800 font-extrabold">{scores[idx]} / 10</span>
                  </div>
                  <div className="flex items-center gap-1" dir="ltr">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => {
                          const next = [...scores];
                          next[idx] = star;
                          setScores(next);
                        }}
                        className={
                          "text-lg sm:text-xl transition cursor-pointer " +
                          (star <= scores[idx] ? "text-amber-400 scale-105" : "text-slate-200 hover:text-amber-200")
                        }
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">{t.cityPage.quickTagsLabel}</label>
              <div className="flex flex-wrap gap-1.5">
                {tagsList.map((tag) => {
                  const active = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() =>
                        setSelectedTags((prev) =>
                          prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag]
                        )
                      }
                      className={
                        "px-2.5 py-1 rounded-full text-xs font-bold border transition cursor-pointer " +
                        (active
                          ? "bg-purple-800 text-white border-purple-800"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:border-purple-400")
                      }
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                placeholder={t.cityPage.reviewerPlaceholder}
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                className="border border-slate-300 rounded-xl p-2.5 text-xs"
              />
              <input
                type="text"
                placeholder={t.cityPage.notePlaceholder}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                className="border border-slate-300 rounded-xl p-2.5 text-xs"
              />
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
              <label className="block text-[11px] font-bold text-slate-700">
                📷 {t.cityPage.attachReviewPhoto}
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0] || null;
                  setReviewPhoto(f);
                  setReviewPhotoPreview(f ? URL.createObjectURL(f) : null);
                }}
                className="w-full text-xs"
              />
              {reviewPhotoPreview && (
                <img src={reviewPhotoPreview} alt="Evidence" className="h-24 rounded-xl object-cover" />
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] font-black shadow-lg shadow-[#C9A227]/25 hover:-translate-y-0.5 transition duration-300 text-sm cursor-pointer"
            >
              {submitting ? "..." : t.cityPage.submitRating}
            </button>
          </form>
        </div>
      )}

      {/* نافذة تحديث صورة الفندق/المكان الحقيقية */}
      {editPhotoListing && (
        <div className="fixed inset-0 bg-purple-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleUpdateListingPhoto}
            className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-purple-100 pb-3">
              <h3 className="text-base font-extrabold text-purple-950">
                📷 تحديث صورة: {editPhotoListing.translations?.name?.[lang] || editPhotoListing.name}
              </h3>
              <button type="button" onClick={() => setEditPhotoListing(null)} className="font-bold cursor-pointer">
                ✕
              </button>
            </div>

            <a
              href={"https://www.google.com/search?tbm=isch&q=" + encodeURIComponent((editPhotoListing.translations?.name?.en || editPhotoListing.name) + " " + city.name.en + " " + country.name.en)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 text-xs font-extrabold transition"
            >
              🔍 افتح صور "{editPhotoListing.translations?.name?.en || editPhotoListing.name}" الحقيقية في Google
            </a>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                1. ارفع صورة الفندق الحقيقية من جهازك:
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setEditPhotoFile(e.target.files?.[0] || null)}
                className="w-full text-xs border border-purple-200 rounded-xl p-2 bg-purple-50/40"
              />
            </div>

            <div className="text-center text-xs font-bold text-slate-400">— أو —</div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                2. الصق رابط الصورة المباشر (URL):
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={editPhotoUrl}
                onChange={(e) => setEditPhotoUrl(e.target.value)}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-xs"
                dir="ltr"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditPhotoListing(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold cursor-pointer"
              >
                {t.cityPage.modals.cancel}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] font-black shadow-lg shadow-[#C9A227]/25 hover:-translate-y-0.5 transition duration-300 text-xs cursor-pointer"
              >
                {submitting ? "..." : "حفظ الصورة"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* نافذة عرض تقييمات وصور المسافرين */}
      {viewReviewsListing && (
        <div className="fixed inset-0 bg-purple-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-purple-100 pb-3">
              <h3 className="text-base font-extrabold text-purple-950">
                {t.cityPage.travelerReviewsTitle}: {viewReviewsListing.translations?.name?.[lang] || viewReviewsListing.name}
              </h3>
              <button type="button" onClick={() => setViewReviewsListing(null)} className="font-bold cursor-pointer">
                ✕
              </button>
            </div>

            {reviewsList.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-6">{t.cityPage.noReviews}</p>
            ) : (
              <div className="space-y-3">
                {reviewsList.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-purple-950">
                        {rev.reviewer_name || t.cityPage.verifiedTraveler}
                      </span>
                      <span className="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-extrabold">
                        ⭐ {rev.overall_score} / 10
                      </span>
                    </div>
                    {Array.isArray(rev.quick_tags) && rev.quick_tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {rev.quick_tags.map((tg: string, i: number) => (
                          <span key={i} className="px-2 py-0.5 rounded-full bg-white text-purple-800 text-[11px] font-bold border border-purple-100">
                            {tg}
                          </span>
                        ))}
                      </div>
                    )}
                    {rev.comment && <p className="text-xs text-slate-700">{rev.comment}</p>}
                    {rev.image_url && (
                      <img src={rev.image_url} alt="Review" className="w-full max-h-48 object-cover rounded-xl border border-purple-100" />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      {editLocListing && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveHotelLocation}
            className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-purple-100"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-lg font-extrabold text-[#2A0E4D]">
                📍 {lang === "ar" ? "تحديد موقع الفندق:" : "Set Hotel Location:"}{" "}
                {editLocListing.translations?.name?.[lang] || editLocListing.name}
              </h3>
              <button
                type="button"
                disabled={calculatingDist}
                onClick={() =>
                  autoCalculateHotelLocation(
                    editLocListing.translations?.name?.en || editLocListing.name,
                    "edit"
                  )
                }
                className="shrink-0 px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 text-xs font-extrabold cursor-pointer transition"
              >
                {calculatingDist ? "⏳ جاري الحساب..." : (lang === "ar" ? "✨ احسب تلقائياً" : "✨ Auto Calculate")}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setEditLocArea("center")}
                className={
                  "py-2.5 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer " +
                  (editLocArea === "center"
                    ? "bg-[#2A0E4D] text-[#C9A227] border-[#C9A227]"
                    : "bg-slate-50 text-slate-700 border-slate-200")
                }
              >
                📍 {translateTravelPhrase("وسط المدينة", lang)}
              </button>
              <button
                type="button"
                onClick={() => setEditLocArea("outskirts")}
                className={
                  "py-2.5 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer " +
                  (editLocArea === "outskirts"
                    ? "bg-emerald-700 text-white border-emerald-800"
                    : "bg-slate-50 text-slate-700 border-slate-200")
                }
              >
                🌿 {translateTravelPhrase("طرف المدينة", lang)}
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                📏 {lang === "ar" ? "البعد عن سنتر المدينة (بالكم والوقت بالسيارة):" : "Distance & Drive Time from Center:"}
              </label>
              <input
                type="text"
                placeholder={lang === "ar" ? "مثال: 2.5 كم (8 دقائق بالسيارة عن ساحة الحرية)" : "e.g. 2.5 km (8 mins drive from Freedom Square)"}
                value={editLocDist}
                onChange={(e) => setEditLocDist(e.target.value)}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                🏛️ {lang === "ar" ? "البعد عن أقرب معلم سياحي رئيسي (اختياري):" : "Distance to Nearest Landmark (Optional):"}
              </label>
              <input
                type="text"
                placeholder={lang === "ar" ? "مثال: 1.5 كم عن جسر السلام والبلدة القديمة" : "e.g. 1.5 km from Bridge of Peace & Old Town"}
                value={editLocLandmark}
                onChange={(e) => setEditLocLandmark(e.target.value)}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditLocListing(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold cursor-pointer"
              >
                {lang === "ar" ? "إلغاء" : "Cancel"}
              </button>
              <button
                type="submit"
                disabled={savingLoc}
                className="px-5 py-2 rounded-xl bg-[#2A0E4D] hover:bg-purple-900 text-[#C9A227] text-xs font-extrabold cursor-pointer"
              >
                {savingLoc ? "..." : (lang === "ar" ? "حفظ الموقع" : "Save Location")}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

const getVerifiedDestinationPhoto = (item: any) => {
  const key = (item?.slug || item?.id || "").toLowerCase();
  const map: Record<string, string> = {
    "qatar": "/images/destinations/qatar-lusail.jpg?v=3",
    "doha": "/images/destinations/doha-souq-waqif.jpg?v=3",
      "kakheti": "/images/destinations/kakheti.jpg?v=33",
    "uae": "/images/destinations/uae.jpg",
    "dubai": "/images/destinations/dubai.jpg",
    "abu-dhabi": "/images/destinations/abu-dhabi.jpg",
    "saudi-arabia": "/images/destinations/saudi-arabia.jpg",
    "riyadh": "/images/destinations/riyadh.jpg",
    "jeddah": "/images/destinations/jeddah.jpg",
    "alula": "/images/destinations/alula.jpg",
    "thailand": "/images/destinations/thailand.jpg",
    "bangkok": "/images/destinations/bangkok.jpg",
    "phuket": "/images/destinations/phuket.jpg",
    "malaysia": "/images/destinations/malaysia.jpg",
    "kuala-lumpur": "/images/destinations/kuala-lumpur.jpg",
    "langkawi": "/images/destinations/langkawi.jpg",
    "indonesia": "/images/destinations/indonesia.jpg",
    "bali": "/images/destinations/bali.jpg",
    "jakarta": "/images/destinations/jakarta.jpg",
    "maldives": "/images/destinations/maldives.jpg",
    "male": "/images/destinations/male.jpg",
    "austria": "/images/destinations/austria.jpg",
    "vienna": "/images/destinations/vienna.jpg",
    "zell-am-see": "/images/destinations/zell-am-see.jpg",
    "switzerland": "/images/destinations/switzerland.jpg",
    "interlaken": "/images/destinations/interlaken.jpg",
    "zurich": "/images/destinations/zurich.jpg",
    "italy": "/images/destinations/italy.jpg",
    "rome": "/images/destinations/rome.jpg",
    "milan": "/images/destinations/milan.jpg",
    "france": "/images/destinations/france.jpg",
    "paris": "/images/destinations/paris.jpg",
    "nice": "/images/destinations/nice.jpg",
    "spain": "/images/destinations/spain.jpg",
    "barcelona": "/images/destinations/barcelona.jpg",
    "madrid": "/images/destinations/madrid.jpg",
  };
  return map[key] || item?.image || item?.coverImage || item?.heroImage || "";
};

const resolveRealCityOrCountryPhoto = (entity: any, fallbackUrl?: string) => {
  if (!entity) return fallbackUrl || "";
  const rawImg = entity.image || entity.coverImage || entity.heroImage || entity.img || entity.photo || entity.banner || "";
  // إذا كان المستخدم قد رفع صورة مخصصة بنفسه عبر زر الكاميرا، نحافظ عليها
  if (typeof rawImg === "string" && (rawImg.startsWith("data:") || rawImg.includes("supabase"))) {
    return rawImg;
  }

  const key = String(entity.slug || entity.id || "").toLowerCase().trim();
  const realPhotos: Record<string, string> = {
    "qatar": "/images/destinations/qatar-lusail.jpg?v=3",
    "doha": "/images/destinations/doha-souq-waqif.jpg?v=3",
      "kakheti": "/images/destinations/kakheti.jpg?v=33",
    "uae": "/images/destinations/uae.jpg",
    "dubai": "/images/destinations/dubai.jpg",
    "abu-dhabi": "/images/destinations/abu-dhabi.jpg",
    "saudi-arabia": "/images/destinations/saudi-arabia.jpg",
    "riyadh": "/images/destinations/riyadh.jpg",
    "jeddah": "/images/destinations/jeddah.jpg",
    "alula": "/images/destinations/alula.jpg",
    "thailand": "/images/destinations/thailand.jpg",
    "bangkok": "/images/destinations/bangkok.jpg",
    "phuket": "/images/destinations/phuket.jpg",
    "malaysia": "/images/destinations/malaysia.jpg",
    "kuala-lumpur": "/images/destinations/kuala-lumpur.jpg",
    "langkawi": "/images/destinations/langkawi.jpg",
    "indonesia": "/images/destinations/indonesia.jpg",
    "bali": "/images/destinations/bali.jpg",
    "jakarta": "/images/destinations/jakarta.jpg",
    "maldives": "/images/destinations/maldives.jpg",
    "male": "/images/destinations/male.jpg",
    "austria": "/images/destinations/austria.jpg",
    "vienna": "/images/destinations/vienna.jpg",
    "zell-am-see": "/images/destinations/zell-am-see.jpg",
    "switzerland": "/images/destinations/switzerland.jpg",
    "interlaken": "/images/destinations/interlaken.jpg",
    "zurich": "/images/destinations/zurich.jpg",
    "italy": "/images/destinations/italy.jpg",
    "rome": "/images/destinations/rome.jpg",
    "milan": "/images/destinations/milan.jpg",
    "france": "/images/destinations/france.jpg",
    "paris": "/images/destinations/paris.jpg",
    "nice": "/images/destinations/nice.jpg",
    "spain": "/images/destinations/spain.jpg",
    "barcelona": "/images/destinations/barcelona.jpg",
    "madrid": "/images/destinations/madrid.jpg",
  };

  if (realPhotos[key]) return realPhotos[key];
  return rawImg || fallbackUrl || "";
};

export default function CityPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-purple-800 font-bold">Loading...</div>}>
      <CityContent />
    </Suspense>
  );
}






