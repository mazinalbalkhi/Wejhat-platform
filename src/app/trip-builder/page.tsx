"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { translations, initialCountries, ACTIVE_COUNTRY_SLUGS, Language } from "@/lib/translations";
import { supabase } from "@/lib/supabase";
import LanguageSelector from "@/components/LanguageSelector";
import BrandLogo from "@/components/BrandLogo";

const COUNTRY_AIRPORTS: Record<string, { code: string; nameAr: string; nameEn: string }[]> = {
  georgia: [
    { code: "TBS", nameAr: "مطار تبليسي الدولي (Tbilisi)", nameEn: "Tbilisi International Airport (TBS)" },
    { code: "BUS", nameAr: "مطار باتومي الدولي (Batumi)", nameEn: "Batumi International Airport (BUS)" },
    { code: "KUT", nameAr: "مطار كوتايسي الدولي (Kutaisi)", nameEn: "Kutaisi International Airport (KUT)" }
  ],
  turkey: [
    { code: "IST", nameAr: "مطار إسطنبول الدولي (Istanbul)", nameEn: "Istanbul Airport (IST)" },
    { code: "SAW", nameAr: "مطار صبيحة كوكجن (Sabiha)", nameEn: "Sabiha Gökçen Airport (SAW)" },
    { code: "TZX", nameAr: "مطار طرابزون الدولي (Trabzon)", nameEn: "Trabzon Airport (TZX)" },
    { code: "AYT", nameAr: "مطار أنطاليا الدولي (Antalya)", nameEn: "Antalya Airport (AYT)" }
  ],
  azerbaijan: [
    { code: "GYD", nameAr: "مطار حيدر علييف الدولي - باكو (Baku)", nameEn: "Heydar Aliyev Airport - Baku (GYD)" },
    { code: "GBB", nameAr: "مطار غابالا الدولي (Gabala)", nameEn: "Qabala Airport (GBB)" }
  ],
  bosnia: [
    { code: "SJJ", nameAr: "مطار سراييفو الدولي (Sarajevo)", nameEn: "Sarajevo International Airport (SJJ)" },
    { code: "OMO", nameAr: "مطار موستار الدولي (Mostar)", nameEn: "Mostar Airport (OMO)" }
  ],
  qatar: [{ code: "DOH", nameAr: "مطار حمد الدولي - الدوحة (Doha)", nameEn: "Hamad International Airport (DOH)" }],
  uae: [
    { code: "DXB", nameAr: "مطار دبي الدولي (Dubai)", nameEn: "Dubai International Airport (DXB)" },
    { code: "AUH", nameAr: "مطار زايد الدولي - أبوظبي (Abu Dhabi)", nameEn: "Zayed International Airport (AUH)" }
  ],
  "saudi-arabia": [
    { code: "RUH", nameAr: "مطار الملك خالد - الرياض (Riyadh)", nameEn: "King Khalid Airport - Riyadh (RUH)" },
    { code: "JED", nameAr: "مطار الملك عبدالعزيز - جدة (Jeddah)", nameEn: "King Abdulaziz Airport - Jeddah (JED)" },
    { code: "ULH", nameAr: "مطار العلا الدولي (AlUla)", nameEn: "AlUla International Airport (ULH)" }
  ],
  thailand: [
    { code: "BKK", nameAr: "مطار سوفارنابومي - بانكوك (Bangkok)", nameEn: "Suvarnabhumi Airport - Bangkok (BKK)" },
    { code: "HKT", nameAr: "مطار بوكيت الدولي (Phuket)", nameEn: "Phuket International Airport (HKT)" }
  ],
  malaysia: [
    { code: "KUL", nameAr: "مطار كوالالمبور الدولي (Kuala Lumpur)", nameEn: "Kuala Lumpur Airport (KUL)" },
    { code: "LGK", nameAr: "مطار لنكاوي الدولي (Langkawi)", nameEn: "Langkawi Airport (LGK)" }
  ],
  indonesia: [
    { code: "DPS", nameAr: "مطار بالي الدولي (Bali)", nameEn: "Ngurah Rai Airport - Bali (DPS)" },
    { code: "CGK", nameAr: "مطار جاكرتا الدولي (Jakarta)", nameEn: "Soekarno-Hatta Airport - Jakarta (CGK)" }
  ],
  maldives: [{ code: "MLE", nameAr: "مطار فيلانا الدولي - ماليه (Malé)", nameEn: "Velana Airport - Malé (MLE)" }],
  austria: [
    { code: "VIE", nameAr: "مطار فيينا الدولي (Vienna)", nameEn: "Vienna International Airport (VIE)" },
    { code: "SZG", nameAr: "مطار سالزبورغ الدولي (Salzburg)", nameEn: "Salzburg Airport (SZG)" }
  ],
  switzerland: [
    { code: "ZRH", nameAr: "مطار زيورخ الدولي (Zurich)", nameEn: "Zurich Airport (ZRH)" },
    { code: "GVA", nameAr: "مطار جنيف الدولي (Geneva)", nameEn: "Geneva Airport (GVA)" }
  ],
  italy: [
    { code: "FCO", nameAr: "مطار روما الدولي (Rome)", nameEn: "Rome Fiumicino Airport (FCO)" },
    { code: "MXP", nameAr: "مطار ميلانو مالبينسا (Milan)", nameEn: "Milan Malpensa Airport (MXP)" }
  ],
  france: [
    { code: "CDG", nameAr: "مطار باريس شارل ديغول (Paris)", nameEn: "Paris Charles de Gaulle Airport (CDG)" },
    { code: "NCE", nameAr: "مطار نيس الدولي (Nice)", nameEn: "Nice Côte d'Azur Airport (NCE)" }
  ],
  spain: [
    { code: "BCN", nameAr: "مطار برشلونة الدولي (Barcelona)", nameEn: "Barcelona Airport (BCN)" },
    { code: "MAD", nameAr: "مطار مدريد الدولي (Madrid)", nameEn: "Madrid Airport (MAD)" }
  ]
};

const TB_I18N: Record<string, {
  navBadge: string;
  heroBadge: string;
  heroTitle: string;
  heroSub: string;
  sec1Title: string;
  destCountry: string;
  selectCities: string;
  sec2Title: string;
  hotelClass: string;
  hotelTiers: { key: string; label: string }[];
  vehicleType: string;
  vehicleOptions: { key: string; label: string }[];
  loadingOptions: string;
  selectHotels: string;
  outskirts: string;
  cityCenter: string;
  selectAttractions: string;
  selectDriver: string;
  sec3Title: string;
  arrivalAirport: string;
  notBookedYet: string;
  flightTime: string;
  flightPlaceholder: string;
  arrivalDate: string;
  departureDate: string;
  adults: string;
  childrenUnder6: string;
  roomCategory: string;
  roomCategories: { key: string; label: string }[];
  tripStyle: string;
  specialTags: { key: string; label: string }[];
  notesLabel: string;
  notesPlaceholder: string;
  summaryTitle: string;
  sumCities: string;
  openSuggestions: string;
  sumAirport: string;
  sumDates: string;
  sumTravelers: string;
  adultsUnit: string;
  kidsUnit: string;
  sumHotels: string;
  sumRooms: string;
  sumRequests: string;
  sumSelectedHotels: string;
  sumAttractions: string;
  sumTransport: string;
  contactTitle: string;
  namePlaceholder: string;
  phonePlaceholder: string;
  sendBtn: string;
  sendNote: string;
  leadFallback: string;
}> = {
  ar: {
    navBadge: "نظام بناء الرحلة",
    heroBadge: "صمّم برنامجك السياحي خطوة بخطوة",
    heroTitle: "ابنِ رحلتك الخاصة وأرسلها للإدارة فوراً",
    heroSub: "حدد وجهتك، المدن، الفنادق، المعالم، النقل، التواريخ، وعدد المسافرين، ثم أرسل خطتك مباشرة عبر واتساب.",
    sec1Title: "اختر الدولة والمدن التي ترغب بزيارتها",
    destCountry: "الدولة الوجهة:",
    selectCities: "حدد المدن والمناطق السياحية (يمكنك اختيار أكثر من مدينة):",
    sec2Title: "الفنادق والمعالم وخدمة النقل",
    hotelClass: "مستوى الفنادق المفضل:",
    hotelTiers: [
      { key: "5star", label: "فنادق 5 نجوم فاخرة" },
      { key: "4star", label: "فنادق 4 نجوم مميزة" },
      { key: "3star", label: "فنادق 3 نجوم اقتصادية" },
      { key: "cottages", label: "أكواخ ومنتجعات" },
      { key: "apartments", label: "شقق فندقية عائلية" }
    ],
    vehicleType: "نوع السيارة / النقل المطلوب:",
    vehicleOptions: [
      { key: "sedan", label: "سيدان خاص مع سائق (1-2 ركاب)" },
      { key: "minivan", label: "ميني فان عائلي مع سائق (3-4 ركاب)" },
      { key: "vito", label: "مرسيدس فيتو VIP (5-8 ركاب)" },
      { key: "sprinter", label: "سبرنتر للمجموعات (9+ ركاب)" },
      { key: "airport", label: "توصيل من وإلى المطار فقط" }
    ],
    loadingOptions: "جاري تحميل الفنادق والمعالم المتاحة...",
    selectHotels: "اختر من الفنادق المدرجة في المنصة (اختياري):",
    outskirts: "طرف المدينة",
    cityCenter: "وسط المدينة",
    selectAttractions: "اختر المعالم والأنشطة التي أعجبتك (اختياري):",
    selectDriver: "اختر سائقاً معتمداً بعينه (اختياري):",
    sec3Title: "بيانات الوصول والتواريخ وعدد المسافرين",
    arrivalAirport: "مدينة / مطار الوصول:",
    notBookedYet: "لم أحجز الطيران بعد",
    flightTime: "موعد هبوط الطائرة (أو رقم الرحلة):",
    flightPlaceholder: "مثال: الساعة 3:30 عصراً - طيران العربية",
    arrivalDate: "تاريخ الوصول:",
    departureDate: "تاريخ المغادرة:",
    adults: "عدد البالغين:",
    childrenUnder6: "الأطفال (تحت 6 سنوات):",
    roomCategory: "فئة الغرف المطلوبة:",
    roomCategories: [
      { key: "standard", label: "غرف ستاندرد (Standard)" },
      { key: "deluxe", label: "غرف هاي كاتيجوري / ديلوكس وأجنحة" },
      { key: "cottages", label: "أكواخ ومنتجعات" }
    ],
    tripStyle: "طبيعة الرحلة والطلبات الخاصة (اختر ما يناسبك):",
    specialTags: [
      { key: "honeymoon", label: "💍 رحلة شهر عسل" },
      { key: "family", label: "👨‍👩‍👧‍👦 رحلة عائلية" },
      { key: "youth", label: "🎒 رحلة شبابية" },
      { key: "connecting", label: "🚪 غرف متصلة" }
    ],
    notesLabel: "ملاحظات إضافية حرة (اختياري):",
    notesPlaceholder: "اكتب أي تفاصيل أخرى ترغب بإضافتها لبرنامجك...",
    summaryTitle: "ملخص رحلتي",
    sumCities: "المدن:",
    openSuggestions: "حسب اقتراح الإدارة",
    sumAirport: "مطار الوصول:",
    sumDates: "التاريخ:",
    sumTravelers: "المسافرون:",
    adultsUnit: "بالغين",
    kidsUnit: "أطفال (<6)",
    sumHotels: "الفنادق:",
    sumRooms: "فئة الغرف:",
    sumRequests: "طلبات خاصة:",
    sumSelectedHotels: "فنادق مختارة:",
    sumAttractions: "المعالم:",
    sumTransport: "النقل:",
    contactTitle: "بياناتك للتواصل وإرسال عرض السعر:",
    namePlaceholder: "الاسم الكريم (اختياري)",
    phonePlaceholder: "رقم الواتساب / الهاتف (مثال: +9665...)",
    sendBtn: "أرسل الخطة إلى الإدارة عبر واتساب",
    sendNote: "يفتح تطبيق واتساب مباشرة مع فريق الحجوزات (+971 50 510 1514) متضمناً تفاصيل رحلتك كاملة.",
    leadFallback: "عميل من منشئ الرحلات"
  },
  en: {
    navBadge: "Trip Builder",
    heroBadge: "Build Your Custom Travel Itinerary",
    heroTitle: "Customize Your Trip & Send via WhatsApp",
    heroSub: "Select your destination, cities, hotels, attractions, transport, dates, and travelers, then send your plan directly via WhatsApp.",
    sec1Title: "Choose Destination Country & Cities",
    destCountry: "Destination Country:",
    selectCities: "Select Cities (Multi-select):",
    sec2Title: "Hotels, Attractions & Transport",
    hotelClass: "Preferred Hotel Class:",
    hotelTiers: [
      { key: "5star", label: "5-Star Luxury Hotels" },
      { key: "4star", label: "4-Star Superior Hotels" },
      { key: "3star", label: "3-Star Budget Hotels" },
      { key: "cottages", label: "Cottages & Resorts" },
      { key: "apartments", label: "Family Hotel Apartments" }
    ],
    vehicleType: "Transport / Vehicle Type:",
    vehicleOptions: [
      { key: "sedan", label: "Private Sedan (1-2 Pax)" },
      { key: "minivan", label: "Family Minivan (3-4 Pax)" },
      { key: "vito", label: "Mercedes Vito VIP (5-8 Pax)" },
      { key: "sprinter", label: "Sprinter Group Van (9+ Pax)" },
      { key: "airport", label: "Airport Transfers Only" }
    ],
    loadingOptions: "Loading available options...",
    selectHotels: "Select Listed Hotels (Optional):",
    outskirts: "Outskirts",
    cityCenter: "City Center",
    selectAttractions: "Select Attractions & Activities (Optional):",
    selectDriver: "Select a Verified Driver (Optional):",
    sec3Title: "Arrival Airport, Dates & Travelers",
    arrivalAirport: "Arrival City / Airport:",
    notBookedYet: "Flight not booked yet",
    flightTime: "Flight Arrival Time / Flight No:",
    flightPlaceholder: "e.g. 3:30 PM - Air Arabia",
    arrivalDate: "Arrival Date:",
    departureDate: "Departure Date:",
    adults: "Adults:",
    childrenUnder6: "Children (Under 6 yrs):",
    roomCategory: "Room Category:",
    roomCategories: [
      { key: "standard", label: "Standard Rooms" },
      { key: "deluxe", label: "High Category / Deluxe & Suites" },
      { key: "cottages", label: "Cottages & Resorts" }
    ],
    tripStyle: "Trip Style & Special Requests:",
    specialTags: [
      { key: "honeymoon", label: "💍 Honeymoon Trip" },
      { key: "family", label: "👨‍👩‍👧‍👦 Family Trip" },
      { key: "youth", label: "🎒 Youth / Friends Trip" },
      { key: "connecting", label: "🚪 Connecting Rooms" }
    ],
    notesLabel: "Additional Notes (Optional):",
    notesPlaceholder: "Write any extra details for your trip...",
    summaryTitle: "My Trip Summary",
    sumCities: "Cities:",
    openSuggestions: "Open to suggestions",
    sumAirport: "Arrival Airport:",
    sumDates: "Dates:",
    sumTravelers: "Travelers:",
    adultsUnit: "Adults",
    kidsUnit: "Kids (<6)",
    sumHotels: "Hotels:",
    sumRooms: "Rooms:",
    sumRequests: "Requests:",
    sumSelectedHotels: "Selected Hotels:",
    sumAttractions: "Attractions:",
    sumTransport: "Transport:",
    contactTitle: "Your Contact Details:",
    namePlaceholder: "Your Name (Optional)",
    phonePlaceholder: "WhatsApp / Phone Number",
    sendBtn: "Send Plan to Admin via WhatsApp",
    sendNote: "Opens WhatsApp directly with our concierge (+971 50 510 1514) with your complete trip plan.",
    leadFallback: "Trip Builder Lead"
  },
  tr: {
    navBadge: "Tur Oluşturucu",
    heroBadge: "Kendi Seyahat Programınızı Adım Adım Oluşturun",
    heroTitle: "Turunuzu Özelleştirin ve WhatsApp ile Gönderin",
    heroSub: "Ülke, şehirler, oteller, gezilecek yerler, ulaşım, tarihler ve yolcu sayısını seçin; planınızı tek tıkla WhatsApp üzerinden gönderin.",
    sec1Title: "Hedef Ülke ve Şehirleri Seçin",
    destCountry: "Hedef Ülke:",
    selectCities: "Şehirleri Seçin (Birden fazla seçebilirsiniz):",
    sec2Title: "Oteller, Gezilecek Yerler ve Ulaşım",
    hotelClass: "Tercih Edilen Otel Sınıfı:",
    hotelTiers: [
      { key: "5star", label: "5 Yıldızlı Lüks Oteller" },
      { key: "4star", label: "4 Yıldızlı Seçkin Oteller" },
      { key: "3star", label: "3 Yıldızlı Ekonomik Oteller" },
      { key: "cottages", label: "Bungalovlar ve Tatil Köyleri" },
      { key: "apartments", label: "Aile Apart Otelleri" }
    ],
    vehicleType: "Araç / Ulaşım Türü:",
    vehicleOptions: [
      { key: "sedan", label: "Özel Şoförlü Sedan (1-2 Kişi)" },
      { key: "minivan", label: "Aile Minivanı (3-4 Kişi)" },
      { key: "vito", label: "Mercedes Vito VIP (5-8 Kişi)" },
      { key: "sprinter", label: "Gruplar İçin Sprinter (9+ Kişi)" },
      { key: "airport", label: "Sadece Havalimanı Transferi" }
    ],
    loadingOptions: "Mevcut seçenekler yükleniyor...",
    selectHotels: "Listelenen Otellerden Seçin (İsteğe Bağlı):",
    outskirts: "Şehir Dışı",
    cityCenter: "Şehir Merkezi",
    selectAttractions: "Gezilecek Yerleri ve Aktiviteleri Seçin (İsteğe Bağlı):",
    selectDriver: "Onaylı Bir Şoför Seçin (İsteğe Bağlı):",
    sec3Title: "Varış Havalimanı, Tarihler ve Yolcular",
    arrivalAirport: "Varış Şehri / Havalimanı:",
    notBookedYet: "Uçak bileti henüz alınmadı",
    flightTime: "Uçuş Varış Saati / Uçuş No:",
    flightPlaceholder: "Örn: 15:30 - Türk Hava Yolları",
    arrivalDate: "Giriş Tarihi:",
    departureDate: "Dönüş Tarihi:",
    adults: "Yetişkin Sayısı:",
    childrenUnder6: "Çocuklar (6 Yaş Altı):",
    roomCategory: "Oda Kategorisi:",
    roomCategories: [
      { key: "standard", label: "Standart Odalar" },
      { key: "deluxe", label: "Üst Kategori / Deluxe ve Süitler" },
      { key: "cottages", label: "Bungalovlar ve Tatil Köyleri" }
    ],
    tripStyle: "Seyahat Tarzı ve Özel İstekler:",
    specialTags: [
      { key: "honeymoon", label: "💍 Balayı Seyahati" },
      { key: "family", label: "👨‍👩‍👧‍👦 Aile Seyahati" },
      { key: "youth", label: "🎒 Gençlik / Arkadaş Grubu" },
      { key: "connecting", label: "🚪 Bağlantılı Odalar" }
    ],
    notesLabel: "Ek Notlar (İsteğe Bağlı):",
    notesPlaceholder: "Programınıza eklemek istediğiniz detayları yazın...",
    summaryTitle: "Seyahat Özeti",
    sumCities: "Şehirler:",
    openSuggestions: "Önerilere açık",
    sumAirport: "Varış Havalimanı:",
    sumDates: "Tarihler:",
    sumTravelers: "Yolcular:",
    adultsUnit: "Yetişkin",
    kidsUnit: "Çocuk (<6)",
    sumHotels: "Oteller:",
    sumRooms: "Oda Tipi:",
    sumRequests: "Özel İstekler:",
    sumSelectedHotels: "Seçilen Oteller:",
    sumAttractions: "Gezilecek Yerler:",
    sumTransport: "Ulaşım:",
    contactTitle: "İletişim Bilgileriniz:",
    namePlaceholder: "Adınız Soyadınız (İsteğe Bağlı)",
    phonePlaceholder: "WhatsApp / Telefon Numarası",
    sendBtn: "Planı WhatsApp ile Gönder",
    sendNote: "Tüm seyahat planınızla birlikte doğrudan rezervasyon ekibimizle (+971 50 510 1514) WhatsApp sohbeti açar.",
    leadFallback: "Tur Oluşturucu Talebi"
  },
  sv: {
    navBadge: "Reseplanerare",
    heroBadge: "Skapa din skräddarsydda resplan steg för steg",
    heroTitle: "Anpassa din resa och skicka via WhatsApp",
    heroSub: "Välj destination, städer, hotell, sevärdheter, transport, datum och resenärer och skicka din plan direkt via WhatsApp.",
    sec1Title: "Välj destinationsland och städer",
    destCountry: "Destinationsland:",
    selectCities: "Välj städer (Flerval):",
    sec2Title: "Hotell, sevärdheter och transport",
    hotelClass: "Önskad hotellklass:",
    hotelTiers: [
      { key: "5star", label: "5-stjärniga lyxhotell" },
      { key: "4star", label: "4-stjärniga förstklasshotell" },
      { key: "3star", label: "3-stjärniga budgethotell" },
      { key: "cottages", label: "Stugor och resorter" },
      { key: "apartments", label: "Familjelägenhetshotell" }
    ],
    vehicleType: "Transport / Fordonstyp:",
    vehicleOptions: [
      { key: "sedan", label: "Privat sedan med chaufför (1-2 pers)" },
      { key: "minivan", label: "Familjeminivan (3-4 pers)" },
      { key: "vito", label: "Mercedes Vito VIP (5-8 pers)" },
      { key: "sprinter", label: "Sprinter gruppbuss (9+ pers)" },
      { key: "airport", label: "Endast flygplatstransfer" }
    ],
    loadingOptions: "Laddar tillgängliga alternativ...",
    selectHotels: "Välj listade hotell (Valfritt):",
    outskirts: "Utkanten",
    cityCenter: "Centrum",
    selectAttractions: "Välj sevärdheter och aktiviteter (Valfritt):",
    selectDriver: "Välj en verifierad chaufför (Valfritt):",
    sec3Title: "Ankomstflygplats, datum och resenärer",
    arrivalAirport: "Ankomststad / Flygplats:",
    notBookedYet: "Flyg inte bokat ännu",
    flightTime: "Ankomsttid / Flightnummer:",
    flightPlaceholder: "t.ex. 15:30 - SAS",
    arrivalDate: "Ankomstdatum:",
    departureDate: "Avresedatum:",
    adults: "Vuxna:",
    childrenUnder6: "Barn (under 6 år):",
    roomCategory: "Rumskategori:",
    roomCategories: [
      { key: "standard", label: "Standardrum" },
      { key: "deluxe", label: "Hög kategori / Deluxe & Sviter" },
      { key: "cottages", label: "Stugor och resorter" }
    ],
    tripStyle: "Resestil och särskilda önskemål:",
    specialTags: [
      { key: "honeymoon", label: "💍 Smekmånadsresa" },
      { key: "family", label: "👨‍👩‍👧‍👦 Familjeresa" },
      { key: "youth", label: "🎒 Ungdoms- / Vänresa" },
      { key: "connecting", label: "🚪 Anslutande rum" }
    ],
    notesLabel: "Ytterligare anteckningar (Valfritt):",
    notesPlaceholder: "Skriv eventuella extra önskemål för din resa...",
    summaryTitle: "Min resesammanfattning",
    sumCities: "Städer:",
    openSuggestions: "Öppen för förslag",
    sumAirport: "Ankomstflygplats:",
    sumDates: "Datum:",
    sumTravelers: "Resenärer:",
    adultsUnit: "Vuxna",
    kidsUnit: "Barn (<6)",
    sumHotels: "Hotell:",
    sumRooms: "Rum:",
    sumRequests: "Önskemål:",
    sumSelectedHotels: "Valda hotell:",
    sumAttractions: "Sevärdheter:",
    sumTransport: "Transport:",
    contactTitle: "Dina kontaktuppgifter:",
    namePlaceholder: "Ditt namn (Valfritt)",
    phonePlaceholder: "WhatsApp / Telefonnummer",
    sendBtn: "Skicka planen via WhatsApp",
    sendNote: "Öppnar WhatsApp direkt med vårt team (+971 50 510 1514) med hela din resplan.",
    leadFallback: "Reseplanerare Lead"
  },
  ka: {
    navBadge: "ტურის დამგეგმავი",
    heroBadge: "შექმენით თქვენი ინდივიდუალური ტური ნაბიჯ-ნაბიჯ",
    heroTitle: "დაგეგმეთ მოგზაურობა და გაგზავნეთ WhatsApp-ით",
    heroSub: "აირჩიეთ ქვეყანა, ქალაქები, სასტუმროები, ღირსშესანიშნაობები, ტრანსპორტი, თარიღები და მგზავრები და გაგზავნეთ გეგმა WhatsApp-ით.",
    sec1Title: "აირჩიეთ დანიშნულების ქვეყანა და ქალაქები",
    destCountry: "დანიშნულების ქვეყანა:",
    selectCities: "აირჩიეთ ქალაქები (შესაძლებელია რამდენიმეს არჩევა):",
    sec2Title: "სასტუმროები, ღირსშესანიშნაობები და ტრანსპორტი",
    hotelClass: "სასურველი სასტუმროს კლასი:",
    hotelTiers: [
      { key: "5star", label: "5-ვარსკვლავიანი ლუქს სასტუმროები" },
      { key: "4star", label: "4-ვარსკვლავიანი სასტუმროები" },
      { key: "3star", label: "3-ვარსკვლავიანი ბიუჯეტური სასტუმროები" },
      { key: "cottages", label: "კოტეჯები და კურორტები" },
      { key: "apartments", label: "საოჯახო აპარტ-სასტუმროები" }
    ],
    vehicleType: "ტრანსპორტის / ავტომობილის ტიპი:",
    vehicleOptions: [
      { key: "sedan", label: "კერძო სედანი მძღოლით (1-2 მგზავრი)" },
      { key: "minivan", label: "საოჯახო მინივენი (3-4 მგზავრი)" },
      { key: "vito", label: "Mercedes Vito VIP (5-8 მგზავრი)" },
      { key: "sprinter", label: "Sprinter ჯგუფებისთვის (9+ მგზავრი)" },
      { key: "airport", label: "მხოლოდ აეროპორტის ტრანსფერი" }
    ],
    loadingOptions: "იტვირთება ხელმისაწვდომი ვარიანტები...",
    selectHotels: "აირჩიეთ სასტუმროები პლატფორმიდან (არასავალდებულო):",
    outskirts: "ქალაქის გარეუბანი",
    cityCenter: "ქალაქის ცენტრი",
    selectAttractions: "აირჩიეთ ღირსშესანიშნაობები (არასავალდებულო):",
    selectDriver: "აირჩიეთ გადამოწმებული მძღოლი (არასავალდებულო):",
    sec3Title: "ჩამოფრენის აეროპორტი, თარიღები და მგზავრები",
    arrivalAirport: "ჩამოფრენის ქალაქი / აეროპორტი:",
    notBookedYet: "ავიაბილეთი ჯერ არ არის დაჯავშნილი",
    flightTime: "ჩამოფრენის დრო / რეისის ნომერი:",
    flightPlaceholder: "მაგ: 15:30 - Georgian Airways",
    arrivalDate: "ჩამოსვლის თარიღი:",
    departureDate: "გამგზავრების თარიღი:",
    adults: "მოზრდილები:",
    childrenUnder6: "ბავშვები (6 წლამდე):",
    roomCategory: "ოთახის კატეგორია:",
    roomCategories: [
      { key: "standard", label: "სტანდარტული ოთახები" },
      { key: "deluxe", label: "მაღალი კატეგორია / დელუქსი და ლუქსი" },
      { key: "cottages", label: "კოტეჯები და კურორტები" }
    ],
    tripStyle: "მოგზაურობის სტილი და სპეციალური მოთხოვნები:",
    specialTags: [
      { key: "honeymoon", label: "💍 თაფლობის თვე" },
      { key: "family", label: "👨‍👩‍👧‍👦 საოჯახო ტური" },
      { key: "youth", label: "🎒 ახალგაზრდული / მეგობრების ტური" },
      { key: "connecting", label: "🚪 დაკავშირებული ოთახები" }
    ],
    notesLabel: "დამატებითი შენიშვნები (არასავალდებულო):",
    notesPlaceholder: "დაწერეთ ნებისმიერი დამატებითი დეტალი თქვენი ტურისთვის...",
    summaryTitle: "ჩემი ტურის შეჯამება",
    sumCities: "ქალაქები:",
    openSuggestions: "ადმინისტრაციის შეთავაზებით",
    sumAirport: "ჩამოფრენის აეროპორტი:",
    sumDates: "თარიღები:",
    sumTravelers: "მგზავრები:",
    adultsUnit: "მოზრდილი",
    kidsUnit: "ბავშვი (<6)",
    sumHotels: "სასტუმროები:",
    sumRooms: "ოთახები:",
    sumRequests: "მოთხოვნები:",
    sumSelectedHotels: "არჩეული სასტუმროები:",
    sumAttractions: "ღირსშესანიშნაობები:",
    sumTransport: "ტრანსპორტი:",
    contactTitle: "თქვენი საკონტაქტო მონაცემები:",
    namePlaceholder: "თქვენი სახელი (არასავალდებულო)",
    phonePlaceholder: "WhatsApp / ტელეფონის ნომერი",
    sendBtn: "გეგმის გაგზავნა WhatsApp-ით",
    sendNote: "პირდაპირ ხსნის WhatsApp-ს ჩვენს გუნდთან (+971 50 510 1514) თქვენი სრული ტურის გეგმით.",
    leadFallback: "ტურის დამგეგმავის განაცხადი"
  },
  ru: {
    navBadge: "Конструктор тура",
    heroBadge: "Соберите свой индивидуальный маршрут шаг за шагом",
    heroTitle: "Настройте поездку и отправьте в WhatsApp",
    heroSub: "Выберите страну, города, отели, достопримечательности, транспорт, даты и количество туристов, затем отправьте план в WhatsApp.",
    sec1Title: "Выберите страну и города поездки",
    destCountry: "Страна назначения:",
    selectCities: "Выберите города (можно несколько):",
    sec2Title: "Отели, достопримечательности и транспорт",
    hotelClass: "Предпочитаемый класс отелей:",
    hotelTiers: [
      { key: "5star", label: "Отели 5 звёзд Люкс" },
      { key: "4star", label: "Отели 4 звезды Премиум" },
      { key: "3star", label: "Отели 3 звезды Эконом" },
      { key: "cottages", label: "Коттеджи и курорты" },
      { key: "apartments", label: "Семейные апарт-отели" }
    ],
    vehicleType: "Тип автомобиля / трансфера:",
    vehicleOptions: [
      { key: "sedan", label: "Частный седан с водителем (1-2 чел.)" },
      { key: "minivan", label: "Семейный минивэн с водителем (3-4 чел.)" },
      { key: "vito", label: "Mercedes Vito VIP (5-8 чел.)" },
      { key: "sprinter", label: "Sprinter для групп (9+ чел.)" },
      { key: "airport", label: "Только трансфер из/в аэропорт" }
    ],
    loadingOptions: "Загрузка доступных вариантов...",
    selectHotels: "Выберите отели из каталога (необязательно):",
    outskirts: "Окраина города",
    cityCenter: "Центр города",
    selectAttractions: "Выберите достопримечательности и экскурсии (необязательно):",
    selectDriver: "Выберите проверенного водителя (необязательно):",
    sec3Title: "Аэропорт прилёта, даты и туристы",
    arrivalAirport: "Город / аэропорт прилёта:",
    notBookedYet: "Авиабилеты ещё не куплены",
    flightTime: "Время прилёта / номер рейса:",
    flightPlaceholder: "напр.: 15:30 - Flydubai",
    arrivalDate: "Дата прилёта:",
    departureDate: "Дата вылета:",
    adults: "Взрослые:",
    childrenUnder6: "Дети (до 6 лет):",
    roomCategory: "Категория номеров:",
    roomCategories: [
      { key: "standard", label: "Стандартные номера (Standard)" },
      { key: "deluxe", label: "Высокая категория / Делюкс и Люксы" },
      { key: "cottages", label: "Коттеджи и курорты" }
    ],
    tripStyle: "Формат поездки и особые пожелания:",
    specialTags: [
      { key: "honeymoon", label: "💍 Свадебное путешествие" },
      { key: "family", label: "👨‍👩‍👧‍👦 Семейный отдых" },
      { key: "youth", label: "🎒 Молодёжный / с друзьями" },
      { key: "connecting", label: "🚪 Смежные номера" }
    ],
    notesLabel: "Дополнительные пожелания (необязательно):",
    notesPlaceholder: "Укажите любые дополнительные детали для вашего маршрута...",
    summaryTitle: "Сводка моей поездки",
    sumCities: "Города:",
    openSuggestions: "По рекомендации менеджера",
    sumAirport: "Аэропорт прилёта:",
    sumDates: "Даты:",
    sumTravelers: "Туристы:",
    adultsUnit: "Взр.",
    kidsUnit: "Дети (<6)",
    sumHotels: "Отели:",
    sumRooms: "Номера:",
    sumRequests: "Пожелания:",
    sumSelectedHotels: "Выбранные отели:",
    sumAttractions: "Локации:",
    sumTransport: "Транспорт:",
    contactTitle: "Ваши контактные данные:",
    namePlaceholder: "Ваше имя (необязательно)",
    phonePlaceholder: "Номер WhatsApp / телефона",
    sendBtn: "Отправить план в WhatsApp",
    sendNote: "Открывает чат WhatsApp с нашим консьержем (+971 50 510 1514) и готовым планом поездки.",
    leadFallback: "Заявка из конструктора туров"
  },
  zh: {
    navBadge: "行程定制器",
    heroBadge: "一步步打造您的专属旅行路线",
    heroTitle: "定制专属行程并通过 WhatsApp 发送",
    heroSub: "选择目的地、城市、酒店、景点、交通、日期和人数，一键通过 WhatsApp 发送给我们的团队。",
    sec1Title: "选择目的地国家和城市",
    destCountry: "目的地国家：",
    selectCities: "选择城市（可多选）：",
    sec2Title: "酒店、景点与交通服务",
    hotelClass: "偏好酒店星级：",
    hotelTiers: [
      { key: "5star", label: "五星级豪华酒店" },
      { key: "4star", label: "四星级精选酒店" },
      { key: "3star", label: "三星级经济酒店" },
      { key: "cottages", label: "木屋与度假村" },
      { key: "apartments", label: "家庭式酒店公寓" }
    ],
    vehicleType: "用车 / 交通方式：",
    vehicleOptions: [
      { key: "sedan", label: "专车轿车含司机（1-2人）" },
      { key: "minivan", label: "家庭商务车含司机（3-4人）" },
      { key: "vito", label: "奔驰威霆 VIP（5-8人）" },
      { key: "sprinter", label: "斯宾特团队中巴（9人以上）" },
      { key: "airport", label: "仅需机场接送机" }
    ],
    loadingOptions: "正在加载可选酒店和景点...",
    selectHotels: "从平台收录酒店中选择（可选）：",
    outskirts: "郊区/周边",
    cityCenter: "市中心",
    selectAttractions: "选择感兴趣的景点和活动（可选）：",
    selectDriver: "指定认证司机（可选）：",
    sec3Title: "抵达机场、日期与出行人数",
    arrivalAirport: "抵达城市 / 机场：",
    notBookedYet: "暂未预订机票",
    flightTime: "航班抵达时间 / 航班号：",
    flightPlaceholder: "例如：下午 3:30 - 卡塔尔航空",
    arrivalDate: "抵达日期：",
    departureDate: "离开日期：",
    adults: "成人人数：",
    childrenUnder6: "儿童（6岁以下）：",
    roomCategory: "房型偏好：",
    roomCategories: [
      { key: "standard", label: "标准客房 (Standard)" },
      { key: "deluxe", label: "高级房 / 豪华房及套房" },
      { key: "cottages", label: "木屋与度假村" }
    ],
    tripStyle: "旅行风格与特殊需求：",
    specialTags: [
      { key: "honeymoon", label: "💍 蜜月旅行" },
      { key: "family", label: "👨‍👩‍👧‍👦 家庭亲子游" },
      { key: "youth", label: "🎒 青年 / 好友结伴" },
      { key: "connecting", label: "🚪 连通房" }
    ],
    notesLabel: "补充备注（可选）：",
    notesPlaceholder: "请填写您希望添加到行程中的任何其他要求...",
    summaryTitle: "我的行程摘要",
    sumCities: "城市：",
    openSuggestions: "由团队推荐安排",
    sumAirport: "抵达机场：",
    sumDates: "日期：",
    sumTravelers: "人数：",
    adultsUnit: "成人",
    kidsUnit: "儿童(<6岁)",
    sumHotels: "酒店：",
    sumRooms: "房型：",
    sumRequests: "特殊需求：",
    sumSelectedHotels: "已选酒店：",
    sumAttractions: "已选景点：",
    sumTransport: "交通：",
    contactTitle: "您的联系方式：",
    namePlaceholder: "您的姓名（可选）",
    phonePlaceholder: "WhatsApp / 联系电话",
    sendBtn: "通过 WhatsApp 发送行程计划",
    sendNote: "将直接打开与我们客服团队（+971 50 510 1514）的 WhatsApp 对话并附带完整行程。",
    leadFallback: "行程定制客户"
  },
  hi: {
    navBadge: "ट्रिप बिल्डर",
    heroBadge: "कदम-दर-कदम अपना कस्टम यात्रा कार्यक्रम बनाएं",
    heroTitle: "अपनी यात्रा कस्टमाइज़ करें और WhatsApp से भेजें",
    heroSub: "अपना गंतव्य, शहर, होटल, आकर्षण, परिवहन, तिथियां और यात्री चुनें, फिर सीधे WhatsApp पर अपनी योजना भेजें।",
    sec1Title: "गंतव्य देश और शहर चुनें",
    destCountry: "गंतव्य देश:",
    selectCities: "शहर चुनें (एक से अधिक चुन सकते हैं):",
    sec2Title: "होटल, आकर्षण और परिवहन",
    hotelClass: "पसंदीदा होटल श्रेणी:",
    hotelTiers: [
      { key: "5star", label: "5-स्टार लक्ज़री होटल" },
      { key: "4star", label: "4-स्टार सुपीरियर होटल" },
      { key: "3star", label: "3-स्टार बजट होटल" },
      { key: "cottages", label: "कॉटेज और रिसॉर्ट्स" },
      { key: "apartments", label: "फैमिली होटल अपार्टमेंट" }
    ],
    vehicleType: "परिवहन / वाहन का प्रकार:",
    vehicleOptions: [
      { key: "sedan", label: "ड्राइवर के साथ निजी सेडान (1-2 यात्री)" },
      { key: "minivan", label: "फैमिली मिनीवैन (3-4 यात्री)" },
      { key: "vito", label: "मर्सिडीज वीटो VIP (5-8 यात्री)" },
      { key: "sprinter", label: "समूहों के लिए स्प्रिंटर वैन (9+ यात्री)" },
      { key: "airport", label: "केवल एयरपोर्ट ट्रांसफर" }
    ],
    loadingOptions: "उपलब्ध विकल्प लोड हो रहे हैं...",
    selectHotels: "सूचीबद्ध होटलों में से चुनें (वैकल्पिक):",
    outskirts: "बाहरी क्षेत्र",
    cityCenter: "सिटी सेंटर",
    selectAttractions: "आकर्षण और गतिविधियां चुनें (वैकल्पिक):",
    selectDriver: "एक सत्यापित ड्राइवर चुनें (वैकल्पिक):",
    sec3Title: "आगमन हवाई अड्डा, तिथियां और यात्री",
    arrivalAirport: "आगमन शहर / हवाई अड्डा:",
    notBookedYet: "फ्लाइट अभी बुक नहीं हुई है",
    flightTime: "फ्लाइट आगमन समय / फ्लाइट नंबर:",
    flightPlaceholder: "उदा. दोपहर 3:30 - एयर अरेबिया",
    arrivalDate: "आगमन तिथि:",
    departureDate: "प्रस्थान तिथि:",
    adults: "वयस्क:",
    childrenUnder6: "बच्चे (6 वर्ष से कम):",
    roomCategory: "कमरे की श्रेणी:",
    roomCategories: [
      { key: "standard", label: "स्टैंडर्ड रूम" },
      { key: "deluxe", label: "हाई कैटेगरी / डीलक्स और सुइट्स" },
      { key: "cottages", label: "कॉटेज और रिसॉर्ट्स" }
    ],
    tripStyle: "यात्रा शैली और विशेष अनुरोध:",
    specialTags: [
      { key: "honeymoon", label: "💍 हनीमून यात्रा" },
      { key: "family", label: "👨‍👩‍👧‍👦 पारिवारिक यात्रा" },
      { key: "youth", label: "🎒 युवा / दोस्तों की यात्रा" },
      { key: "connecting", label: "🚪 कनेक्टिंग रूम" }
    ],
    notesLabel: "अतिरिक्त नोट्स (वैकल्पिक):",
    notesPlaceholder: "अपनी यात्रा के लिए कोई अतिरिक्त विवरण लिखें...",
    summaryTitle: "मेरी यात्रा का सारांश",
    sumCities: "शहर:",
    openSuggestions: "सुझावों के लिए खुला",
    sumAirport: "आगमन हवाई अड्डा:",
    sumDates: "तिथियां:",
    sumTravelers: "यात्री:",
    adultsUnit: "वयस्क",
    kidsUnit: "बच्चे (<6)",
    sumHotels: "होटल:",
    sumRooms: "कमरे:",
    sumRequests: "अनुरोध:",
    sumSelectedHotels: "चयनित होटल:",
    sumAttractions: "आकर्षण:",
    sumTransport: "परिवहन:",
    contactTitle: "आपका संपर्क विवरण:",
    namePlaceholder: "आपका नाम (वैकल्पिक)",
    phonePlaceholder: "WhatsApp / फ़ोन नंबर",
    sendBtn: "WhatsApp पर योजना भेजें",
    sendNote: "आपकी पूरी यात्रा योजना के साथ सीधे हमारी टीम (+971 50 510 1514) के साथ WhatsApp खोलता है।",
    leadFallback: "ट्रिप बिल्डर लीड"
  }
};

function TripBuilderContent() {
  const searchParams = useSearchParams();
  const initialCountryParam = searchParams.get("country") || "georgia";
  const rawLang = String(searchParams.get("lang") || "ar");
  const validLangs: Language[] = ["ar", "en", "tr", "sv", "ka", "ru", "zh", "hi"];
  const initialLang: Language = validLangs.includes(rawLang as Language) ? (rawLang as Language) : "ar";

  const [lang, setLang] = useState<Language>(initialLang);
  const t = translations[lang] || translations.en;
  const tb = TB_I18N[lang] || TB_I18N.en;
  const isAr = lang === "ar";

  const activeCountries = initialCountries.filter((c) => ACTIVE_COUNTRY_SLUGS.includes(c.slug));
  const [selectedCountrySlug, setSelectedCountrySlug] = useState<string>(
    activeCountries.some((c) => c.slug === initialCountryParam) ? initialCountryParam : "georgia"
  );
  const country = activeCountries.find((c) => c.slug === selectedCountrySlug) || activeCountries[0] || initialCountries[0];
  const COUNTRIES_WITH_COTTAGES = [
    "georgia",
    "azerbaijan",
    "turkey",
    "bosnia",
    "austria",
    "switzerland",
    "indonesia",
    "malaysia",
    "thailand",
    "maldives"
  ];
  const hasCottages = COUNTRIES_WITH_COTTAGES.includes(selectedCountrySlug);

  const initialCityParam = searchParams.get("city") || "";
  const initialHotelParam = searchParams.get("hotel") || "";
  const initialAttractionParam = searchParams.get("attraction") || "";
  const initialPlaceNote = searchParams.get("place") || "";

  const [selectedCities, setSelectedCities] = useState<string[]>(initialCityParam ? [initialCityParam] : []);
  const [listings, setListings] = useState<any[]>([]);
  const [loadingListings, setLoadingListings] = useState(false);

  const [selectedHotels, setSelectedHotels] = useState<string[]>(initialHotelParam ? [initialHotelParam] : []);
  const [selectedAttractions, setSelectedAttractions] = useState<string[]>(initialAttractionParam ? [initialAttractionParam] : []);
  const [selectedDrivers, setSelectedDrivers] = useState<string[]>([]);

  const [hotelTierKey, setHotelTierKey] = useState<string>("4star");
  const [vehiclePrefKey, setVehiclePrefKey] = useState<string>("sedan");
  const [arrivalAirportCode, setArrivalAirportCode] = useState<string>("");
  const [arrivalDate, setArrivalDate] = useState<string>("");
  const [departureDate, setDepartureDate] = useState<string>("");
  const [flightTime, setFlightTime] = useState<string>("");
  const [adults, setAdults] = useState<number>(2);
  const [childrenUnder6, setChildrenUnder6] = useState<number>(0);
  const [roomCategoryKey, setRoomCategoryKey] = useState<string>("standard");
  const [specialRequestKeys, setSpecialRequestKeys] = useState<string[]>([]);
  const [notes, setNotes] = useState<string>(initialPlaceNote ? (initialLang === "ar" ? "مهتم بإضافة: " + initialPlaceNote : "Interested in: " + initialPlaceNote) : "");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");

  const hotelTierLabel = (tb.hotelTiers.find((x) => x.key === hotelTierKey) || tb.hotelTiers[0]).label;
  const vehiclePrefLabel = (tb.vehicleOptions.find((x) => x.key === vehiclePrefKey) || tb.vehicleOptions[0]).label;
  const roomCategoryLabel = (tb.roomCategories.find((x) => x.key === roomCategoryKey) || tb.roomCategories[0]).label;
  const specialRequestLabels = specialRequestKeys
    .map((k) => tb.specialTags.find((tag) => tag.key === k)?.label)
    .filter(Boolean) as string[];

  const getAirportLabel = (ap: { code: string; nameAr: string; nameEn: string }) => {
    return isAr ? ap.nameAr : ap.nameEn;
  };

  const arrivalAirportLabel = (() => {
    if (arrivalAirportCode === "NOT_BOOKED") return tb.notBookedYet;
    const found = (COUNTRY_AIRPORTS[selectedCountrySlug] || []).find((a) => a.code === arrivalAirportCode);
    return found ? getAirportLabel(found) : "";
  })();

  const [didInitParams, setDidInitParams] = useState(false);
  useEffect(() => {
    if (!didInitParams) {
      setDidInitParams(true);
      return;
    }
    setSelectedCities([]);
    setSelectedHotels([]);
    setSelectedAttractions([]);
    setSelectedDrivers([]);
    if (!COUNTRIES_WITH_COTTAGES.includes(selectedCountrySlug)) {
      setRoomCategoryKey((prev) => (prev === "cottages" ? "standard" : prev));
      setHotelTierKey((prev) => (prev === "cottages" ? "4star" : prev));
    }
    const airports = COUNTRY_AIRPORTS[selectedCountrySlug] || [];
    setArrivalAirportCode(airports[0] ? airports[0].code : "NOT_BOOKED");

    setListings([]);
    setLoadingListings(true);
    let active = true;
    supabase
      .from("listings")
      .select("*")
      .eq("country_slug", selectedCountrySlug)
      .eq("status", "approved")
      .then(({ data }) => {
        if (!active) return;
        const strictFiltered = (data || []).filter(
          (item: any) => String(item.country_slug || "").toLowerCase() === selectedCountrySlug.toLowerCase()
        );
        setListings(strictFiltered);
        setLoadingListings(false);
      });

    return () => {
      active = false;
    };
  }, [selectedCountrySlug]);

  const toggleItem = (list: string[], setList: (v: string[]) => void, value: string) => {
    if (list.includes(value)) {
      setList(list.filter((item) => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  const cityFilteredListings =
    selectedCities.length === 0
      ? listings
      : listings.filter((l) => l.city_slug === "all" || selectedCities.includes(l.city_slug));

  const hotelsList = cityFilteredListings.filter((l) => l.category === "hotels");
  const attractionsList = cityFilteredListings.filter((l) => l.category === "attractions" || l.category === "activities");
  const driversList = listings.filter((l) => l.category === "drivers");

  const getCityName = (cSlug: string) => {
    const found = country.cities.find((c) => c.slug === cSlug);
    return found ? (found.name[lang] || found.name.en) : cSlug;
  };

  const handleSendWhatsApp = () => {
    const phone = "971505101514";
    const vid = typeof window !== "undefined" ? localStorage.getItem("wejhat_vid") || "" : "";

    fetch("/api/control-center", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create_lead",
        customer_name: customerName.trim() || tb.leadFallback,
        phone: customerPhone.trim(),
        source: "trip_builder",
        country_slug: selectedCountrySlug,
        interest_summary: `${country.name.ar} (${selectedCities.length} مدن - ${adults} بالغين)`,
        trip_details: {
          country: country.name.ar,
          cities: selectedCities,
          hotelTier: hotelTierLabel,
          roomCategory: roomCategoryLabel,
          hotels: selectedHotels,
          attractions: selectedAttractions,
          drivers: selectedDrivers,
          arrivalAirport: arrivalAirportLabel,
          arrivalDate,
          departureDate,
          adults,
          childrenUnder6,
          specialRequests: specialRequestLabels,
          notes
        }
      })
    }).catch(() => {});

    fetch("/api/control-center", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "track_event",
        event_type: "trip_request",
        country_slug: selectedCountrySlug,
        visitor_id: vid
      })
    }).catch(() => {});

    const WA_MSG: Record<string, {
      title: string; name: string; phone: string; dest: string; cities: string;
      noCities: string; airport: string; arrDate: string; depDate: string;
      flight: string; notSet: string; travelers: string; adults: string;
      children: string; hotelTier: string; roomCat: string; special: string;
      hotels: string; attractions: string; transport: string; driver: string;
      notes: string; footer: string; sep: string;
    }> = {
      ar: {
        title: "\u2728 *\u0637\u0644\u0628 \u062a\u0635\u0645\u064a\u0645 \u0631\u062d\u0644\u0629 \u0633\u064a\u0627\u062d\u064a\u0629 - \u0645\u0646\u0635\u0629 \u0648\u062c\u0647\u0627\u062a*",
        name: "\ud83d\udc64 *\u0627\u0644\u0627\u0633\u0645:*", phone: "\ud83d\udcf1 *\u0631\u0642\u0645 \u0627\u0644\u062a\u0648\u0627\u0635\u0644:*", dest: "\ud83c\udf0d *\u0627\u0644\u0648\u062c\u0647\u0629:*",
        cities: "\ud83c\udfd9\ufe0f *\u0627\u0644\u0645\u062f\u0646 \u0627\u0644\u0645\u062e\u062a\u0627\u0631\u0629:*", noCities: "\u0644\u0645 \u064a\u062a\u0645 \u062a\u062d\u062f\u064a\u062f \u0645\u062f\u0646 \u0645\u0639\u064a\u0646\u0629 \u0628\u0639\u062f (\u0623\u0631\u063a\u0628 \u0628\u0627\u0642\u062a\u0631\u0627\u062d\u0643\u0645)",
        airport: "\u2708\ufe0f *\u0645\u0637\u0627\u0631 \u0627\u0644\u0648\u0635\u0648\u0644:*", arrDate: "\ud83d\udcc5 *\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0648\u0635\u0648\u0644:*", depDate: "\ud83d\udcc5 *\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0645\u063a\u0627\u062f\u0631\u0629:*",
        flight: "\ud83d\udd52 *\u0648\u0642\u062a/\u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0637\u064a\u0631\u0627\u0646:*", notSet: "\u063a\u064a\u0631 \u0645\u062d\u062f\u062f", travelers: "\ud83d\udc65 *\u0639\u062f\u062f \u0627\u0644\u0645\u0633\u0627\u0641\u0631\u064a\u0646:*",
        adults: "\u0628\u0627\u0644\u063a\u064a\u0646", children: "\u0623\u0637\u0641\u0627\u0644 (\u062a\u062d\u062a 6 \u0633\u0646\u0648\u0627\u062a)", hotelTier: "\ud83c\udfe8 *\u062a\u0635\u0646\u064a\u0641 \u0627\u0644\u0641\u0646\u0627\u062f\u0642 \u0627\u0644\u0645\u0641\u0636\u0644:*",
        roomCat: "\ud83d\udecf\ufe0f *\u0641\u0626\u0629 \u0627\u0644\u063a\u0631\u0641:*", special: "\u2728 *\u0637\u0644\u0628\u0627\u062a \u062e\u0627\u0635\u0629:*", hotels: "   \u2022 *\u0641\u0646\u0627\u062f\u0642 \u0645\u062e\u062a\u0627\u0631\u0629:*",
        attractions: "\ud83c\udfa1 *\u0645\u0639\u0627\u0644\u0645 \u0648\u0623\u0646\u0634\u0637\u0629 \u0645\u062e\u062a\u0627\u0631\u0629:*", transport: "\ud83d\ude98 *\u062e\u062f\u0645\u0629 \u0627\u0644\u0646\u0642\u0644 / \u0627\u0644\u0633\u0627\u0626\u0642:*",
        driver: "   \u2022 *\u0633\u0627\u0626\u0642 \u0645\u0641\u0636\u0644:*", notes: "\ud83d\udcdd *\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0625\u0636\u0627\u0641\u064a\u0629:*",
        footer: "\u064a\u0631\u062c\u0649 \u062a\u0632\u0648\u064a\u062f\u064a \u0628\u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644 \u0648\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0628\u0631\u0646\u0627\u0645\u062c\u064a \u0627\u0644\u0633\u064a\u0627\u062d\u064a.", sep: "\u060c "
      },
      en: {
        title: "\u2728 *Custom Trip Design Request - Wejhat Platform*",
        name: "\ud83d\udc64 *Name:*", phone: "\ud83d\udcf1 *Contact Phone:*", dest: "\ud83c\udf0d *Destination:*",
        cities: "\ud83c\udfd9\ufe0f *Selected Cities:*", noCities: "Not decided yet (Please suggest the best route)",
        airport: "\u2708\ufe0f *Arrival Airport:*", arrDate: "\ud83d\udcc5 *Arrival Date:*", depDate: "\ud83d\udcc5 *Departure Date:*",
        flight: "\ud83d\udd52 *Flight Time / Details:*", notSet: "Not specified", travelers: "\ud83d\udc65 *Travelers:*",
        adults: "Adults", children: "Children (under 6)", hotelTier: "\ud83c\udfe8 *Preferred Hotel Tier:*",
        roomCat: "\ud83d\udecf\ufe0f *Room Category:*", special: "\u2728 *Special Requests:*", hotels: "   \u2022 *Selected Hotels:*",
        attractions: "\ud83c\udfa1 *Selected Attractions & Activities:*", transport: "\ud83d\ude98 *Transport / Driver:*",
        driver: "   \u2022 *Preferred Driver:*", notes: "\ud83d\udcdd *Additional Notes:*",
        footer: "Please send me the details and best rates for my travel itinerary.", sep: ", "
      },
      tr: {
        title: "\u2728 *\u00d6zel Tur Tasar\u0131m Talebi - Wejhat Platformu*",
        name: "\ud83d\udc64 *Ad Soyad:*", phone: "\ud83d\udcf1 *\u0130leti\u015fim Numaras\u0131:*", dest: "\ud83c\udf0d *Destinasyon:*",
        cities: "\ud83c\udfd9\ufe0f *Se\u00e7ilen \u015eehirler:*", noCities: "Hen\u00fcz belirlenmedi (\u00d6nerinizi bekliyorum)",
        airport: "\u2708\ufe0f *Var\u0131\u015f Havaliman\u0131:*", arrDate: "\ud83d\udcc5 *Var\u0131\u015f Tarihi:*", depDate: "\ud83d\udcc5 *D\u00f6n\u00fc\u015f Tarihi:*",
        flight: "\ud83d\udd52 *U\u00e7u\u015f Saati / Bilgisi:*", notSet: "Belirtilmedi", travelers: "\ud83d\udc65 *Yolcu Say\u0131s\u0131:*",
        adults: "Yeti\u015fkin", children: "\u00c7ocuk (6 ya\u015f alt\u0131)", hotelTier: "\ud83c\udfe8 *Tercih Edilen Otel S\u0131n\u0131f\u0131:*",
        roomCat: "\ud83d\udecf\ufe0f *Oda Kategorisi:*", special: "\u2728 *\u00d6zel \u0130stekler:*", hotels: "   \u2022 *Se\u00e7ilen Oteller:*",
        attractions: "\ud83c\udfa1 *Se\u00e7ilen Yerler ve Aktiviteler:*", transport: "\ud83d\ude98 *Ula\u015f\u0131m / \u015eof\u00f6r:*",
        driver: "   \u2022 *Tercih Edilen \u015eof\u00f6r:*", notes: "\ud83d\udcdd *Ek Notlar:*",
        footer: "L\u00fctfen seyahat program\u0131m i\u00e7in detaylar\u0131 ve uygun fiyatlar\u0131 payla\u015f\u0131n.", sep: ", "
      },
      sv: {
        title: "\u2728 *F\u00f6rfr\u00e5gan om skr\u00e4ddarsydd resa - Wejhat*",
        name: "\ud83d\udc64 *Namn:*", phone: "\ud83d\udcf1 *Telefonnummer:*", dest: "\ud83c\udf0d *Destination:*",
        cities: "\ud83c\udfd9\ufe0f *Valda st\u00e4der:*", noCities: "Inte best\u00e4mt \u00e4nnu (F\u00f6resl\u00e5 g\u00e4rna en rutt)",
        airport: "\u2708\ufe0f *Ankomstflygplats:*", arrDate: "\ud83d\udcc5 *Ankomstdatum:*", depDate: "\ud83d\udcc5 *Avresedatum:*",
        flight: "\ud83d\udd52 *Flygtid / Detaljer:*", notSet: "Ej angivet", travelers: "\ud83d\udc65 *Antal resen\u00e4rer:*",
        adults: "Vuxna", children: "Barn (under 6 \u00e5r)", hotelTier: "\ud83c\udfe8 *\u00d6nskad hotellstandard:*",
        roomCat: "\ud83d\udecf\ufe0f *Rumskategori:*", special: "\u2728 *S\u00e4rskilda \u00f6nskem\u00e5l:*", hotels: "   \u2022 *Valda hotell:*",
        attractions: "\ud83c\udfa1 *Valda sev\u00e4rdheter & aktiviteter:*", transport: "\ud83d\ude98 *Transport / Chauff\u00f6r:*",
        driver: "   \u2022 *\u00d6nskad chauff\u00f6r:*", notes: "\ud83d\udcdd *Ytterligare anteckningar:*",
        footer: "V\u00e4nligen skicka detaljer och prisf\u00f6rslag f\u00f6r min resplan.", sep: ", "
      },
      ka: {
        title: "\u2728 *\u10e2\u10e3\u10e0\u10d8\u10e1 \u10d3\u10d0\u10d2\u10d4\u10d2\u10db\u10d5\u10d8\u10e1 \u10db\u10dd\u10d7\u10ee\u10dd\u10d5\u10dc\u10d0 - \u10de\u10da\u10d0\u10e2\u10e4\u10dd\u10e0\u10db\u10d0 Wejhat*",
        name: "\ud83d\udc64 *\u10e1\u10d0\u10ee\u10d4\u10da\u10d8:*", phone: "\ud83d\udcf1 *\u10e1\u10d0\u10d9\u10dd\u10dc\u10e2\u10d0\u10e5\u10e2\u10dd \u10dc\u10dd\u10db\u10d4\u10e0\u10d8:*", dest: "\ud83c\udf0d *\u10db\u10d8\u10db\u10d0\u10e0\u10d7\u10e3\u10da\u10d4\u10d1\u10d0:*",
        cities: "\ud83c\udfd9\ufe0f *\u10d0\u10e0\u10e9\u10d4\u10e3\u10da\u10d8 \u10e5\u10d0\u10da\u10d0\u10e5\u10d4\u10d1\u10d8:*", noCities: "\u10ef\u10d4\u10e0 \u10d0\u10e0 \u10d0\u10e0\u10d8\u10e1 \u10e8\u10d4\u10e0\u10e9\u10d4\u10e3\u10da\u10d8 (\u10d2\u10d7\u10ee\u10dd\u10d5\u10d7 \u10e8\u10d4\u10db\u10dd\u10d2\u10d5\u10d7\u10d0\u10d5\u10d0\u10d6\u10dd\u10d7)",
        airport: "\u2708\ufe0f *\u10e9\u10d0\u10db\u10dd\u10e4\u10e0\u10d4\u10dc\u10d8\u10e1 \u10d0\u10d4\u10e0\u10dd\u10de\u10dd\u10e0\u10e2\u10d8:*", arrDate: "\ud83d\udcc5 *\u10e9\u10d0\u10db\u10dd\u10e1\u10d5\u10da\u10d8\u10e1 \u10d7\u10d0\u10e0\u10d8\u10e6\u10d8:*", depDate: "\ud83d\udcc5 *\u10d2\u10d0\u10db\u10d2\u10d6\u10d0\u10d5\u10e0\u10d4\u10d1\u10d8\u10e1 \u10d7\u10d0\u10e0\u10d8\u10e6\u10d8:*",
        flight: "\ud83d\udd52 *\u10e0\u10d4\u10d8\u10e1\u10d8\u10e1 \u10d3\u10e0\u10dd / \u10d3\u10d4\u10e2\u10d0\u10da\u10d4\u10d1\u10d8:*", notSet: "\u10d0\u10e0 \u10d0\u10e0\u10d8\u10e1 \u10db\u10d8\u10d7\u10d8\u10d7\u10d4\u10d1\u10e3\u10da\u10d8", travelers: "\ud83d\udc65 *\u10db\u10dd\u10d2\u10d6\u10d0\u10e3\u10e0\u10d7\u10d0 \u10e0\u10d0\u10dd\u10d3\u10d4\u10dc\u10dd\u10d1\u10d0:*",
        adults: "\u10d6\u10e0\u10d3\u10d0\u10e1\u10e0\u10e3\u10da\u10d8", children: "\u10d1\u10d0\u10d5\u10e8\u10d5\u10d8 (6 \u10ec\u10da\u10d0\u10db\u10d3\u10d4)", hotelTier: "\ud83c\udfe8 *\u10e1\u10d0\u10e1\u10e2\u10e3\u10db\u10e0\u10dd\u10e1 \u10d9\u10d0\u10e2\u10d4\u10d2\u10dd\u10e0\u10d8\u10d0:*",
        roomCat: "\ud83d\udecf\ufe0f *\u10dc\u10dd\u10db\u10e0\u10d8\u10e1 \u10d9\u10d0\u10e2\u10d4\u10d2\u10dd\u10e0\u10d8\u10d0:*", special: "\u2728 *\u10d2\u10d0\u10dc\u10e1\u10d0\u10d9\u10e3\u10d7\u10e0\u10d4\u10d1\u10e3\u10da\u10d8 \u10db\u10dd\u10d7\u10ee\u10dd\u10d5\u10dc\u10d4\u10d1\u10d8:*", hotels: "   \u2022 *\u10d0\u10e0\u10e9\u10d4\u10e3\u10da\u10d8 \u10e1\u10d0\u10e1\u10e2\u10e3\u10db\u10e0\u10dd\u10d4\u10d1\u10d8:*",
        attractions: "\ud83c\udfa1 *\u10d0\u10e0\u10e9\u10d4\u10e3\u10da\u10d8 \u10d0\u10d3\u10d2\u10d8\u10da\u10d4\u10d1\u10d8 \u10d3\u10d0 \u10d0\u10e5\u10e2\u10d8\u10d5\u10dd\u10d1\u10d4\u10d1\u10d8:*", transport: "\ud83d\ude98 *\u10e2\u10e0\u10d0\u10dc\u10e1\u10de\u10dd\u10e0\u10e2\u10d8 / \u10db\u10eb\u10e6\u10dd\u10da\u10d8:*",
        driver: "   \u2022 *\u10e1\u10d0\u10e1\u10e3\u10e0\u10d5\u10d4\u10da\u10d8 \u10db\u10eb\u10e6\u10dd\u10da\u10d8:*", notes: "\ud83d\udcdd *\u10d3\u10d0\u10db\u10d0\u10e2\u10d4\u10d1\u10d8\u10d7\u10d8 \u10e8\u10d4\u10dc\u10d8\u10e8\u10d5\u10dc\u10d4\u10d1\u10d8:*",
        footer: "\u10d2\u10d7\u10ee\u10dd\u10d5\u10d7 \u10d2\u10d0\u10db\u10dd\u10db\u10d8\u10d2\u10d6\u10d0\u10d5\u10dc\u10dd\u10d7 \u10d3\u10d4\u10e2\u10d0\u10da\u10d4\u10d1\u10d8 \u10d3\u10d0 \u10e4\u10d0\u10e1\u10d4\u10d1\u10d8 \u10e9\u10d4\u10db\u10d8 \u10e2\u10e3\u10e0\u10d8\u10e1\u10e2\u10e3\u10da\u10d8 \u10de\u10e0\u10dd\u10d2\u10e0\u10d0\u10db\u10d8\u10e1\u10d7\u10d5\u10d8\u10e1.", sep: ", "
      },
      ru: {
        title: "\u2728 *\u0417\u0430\u043f\u0440\u043e\u0441 \u043d\u0430 \u0441\u043e\u0441\u0442\u0430\u0432\u043b\u0435\u043d\u0438\u0435 \u0442\u0443\u0440\u0430 - \u041f\u043b\u0430\u0442\u0444\u043e\u0440\u043c\u0430 Wejhat*",
        name: "\ud83d\udc64 *\u0418\u043c\u044f:*", phone: "\ud83d\udcf1 *\u041a\u043e\u043d\u0442\u0430\u043a\u0442\u043d\u044b\u0439 \u0442\u0435\u043b\u0435\u0444\u043e\u043d:*", dest: "\ud83c\udf0d *\u041d\u0430\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u0435:*",
        cities: "\ud83c\udfd9\ufe0f *\u0412\u044b\u0431\u0440\u0430\u043d\u043d\u044b\u0435 \u0433\u043e\u0440\u043e\u0434\u0430:*", noCities: "\u041f\u043e\u043a\u0430 \u043d\u0435 \u0432\u044b\u0431\u0440\u0430\u043d\u044b (\u043d\u0443\u0436\u043d\u0430 \u0432\u0430\u0448\u0430 \u0440\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0430\u0446\u0438\u044f)",
        airport: "\u2708\ufe0f *\u0410\u044d\u0440\u043e\u043f\u043e\u0440\u0442 \u043f\u0440\u0438\u043b\u0451\u0442\u0430:*", arrDate: "\ud83d\udcc5 *\u0414\u0430\u0442\u0430 \u043f\u0440\u0438\u043b\u0451\u0442\u0430:*", depDate: "\ud83d\udcc5 *\u0414\u0430\u0442\u0430 \u0432\u044b\u043b\u0435\u0442\u0430:*",
        flight: "\ud83d\udd52 *\u0412\u0440\u0435\u043c\u044f / \u0434\u0430\u043d\u043d\u044b\u0435 \u0440\u0435\u0439\u0441\u0430:*", notSet: "\u041d\u0435 \u0443\u043a\u0430\u0437\u0430\u043d\u043e", travelers: "\ud83d\udc65 *\u041a\u043e\u043b\u0438\u0447\u0435\u0441\u0442\u0432\u043e \u0442\u0443\u0440\u0438\u0441\u0442\u043e\u0432:*",
        adults: "\u0412\u0437\u0440\u043e\u0441\u043b\u044b\u0445", children: "\u0414\u0435\u0442\u0435\u0439 (\u0434\u043e 6 \u043b\u0435\u0442)", hotelTier: "\ud83c\udfe8 *\u041f\u0440\u0435\u0434\u043f\u043e\u0447\u0438\u0442\u0430\u0435\u043c\u044b\u0439 \u0443\u0440\u043e\u0432\u0435\u043d\u044c \u043e\u0442\u0435\u043b\u0435\u0439:*",
        roomCat: "\ud83d\udecf\ufe0f *\u041a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u044f \u043d\u043e\u043c\u0435\u0440\u0430:*", special: "\u2728 *\u041e\u0441\u043e\u0431\u044b\u0435 \u043f\u043e\u0436\u0435\u043b\u0430\u043d\u0438\u044f:*", hotels: "   \u2022 *\u0412\u044b\u0431\u0440\u0430\u043d\u043d\u044b\u0435 \u043e\u0442\u0435\u043b\u0438:*",
        attractions: "\ud83c\udfa1 *\u0412\u044b\u0431\u0440\u0430\u043d\u043d\u044b\u0435 \u043c\u0435\u0441\u0442\u0430 \u0438 \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0441\u0442\u0438:*", transport: "\ud83d\ude98 *\u0422\u0440\u0430\u043d\u0441\u043f\u043e\u0440\u0442 / \u0412\u043e\u0434\u0438\u0442\u0435\u043b\u044c:*",
        driver: "   \u2022 *\u041f\u0440\u0435\u0434\u043f\u043e\u0447\u0438\u0442\u0430\u0435\u043c\u044b\u0439 \u0432\u043e\u0434\u0438\u0442\u0435\u043b\u044c:*", notes: "\ud83d\udcdd *\u0414\u043e\u043f\u043e\u043b\u043d\u0438\u0442\u0435\u043b\u044c\u043d\u044b\u0435 \u0437\u0430\u043c\u0435\u0442\u043a\u0438:*",
        footer: "\u041f\u043e\u0436\u0430\u043b\u0443\u0439\u0441\u0442\u0430, \u043e\u0442\u043f\u0440\u0430\u0432\u044c\u0442\u0435 \u0434\u0435\u0442\u0430\u043b\u0438 \u0438 \u0441\u0442\u043e\u0438\u043c\u043e\u0441\u0442\u044c \u0434\u043b\u044f \u043c\u043e\u0435\u0439 \u043f\u0440\u043e\u0433\u0440\u0430\u043c\u043c\u044b \u0442\u0443\u0440\u0430.", sep: ", "
      },
      zh: {
        title: "\u2728 *\u5b9a\u5236\u65c5\u6e38\u884c\u7a0b\u8bf7\u6c42 - Wejhat \u5e73\u53f0*",
        name: "\ud83d\udc64 *\u59d3\u540d:*", phone: "\ud83d\udcf1 *\u8054\u7cfb\u7535\u8bdd:*", dest: "\ud83c\udf0d *\u76ee\u7684\u5730:*",
        cities: "\ud83c\udfd9\ufe0f *\u5df2\u9009\u57ce\u5e02:*", noCities: "\u5c1a\u672a\u786e\u5b9a\uff08\u5e0c\u671b\u83b7\u5f97\u60a8\u7684\u63a8\u8350\uff09",
        airport: "\u2708\ufe0f *\u62b5\u8fbe\u673a\u573a:*", arrDate: "\ud83d\udcc5 *\u62b5\u8fbe\u65e5\u671f:*", depDate: "\ud83d\udcc5 *\u79bb\u5f00\u65e5\u671f:*",
        flight: "\ud83d\udd52 *\u822a\u73ed\u65f6\u95f4/\u4fe1\u606f:*", notSet: "\u672a\u6307\u5b9a", travelers: "\ud83d\udc65 *\u51fa\u884c\u4eba\u6570:*",
        adults: "\u6210\u4eba", children: "\u513f\u7ae5\uff086\u5c81\u4ee5\u4e0b\uff09", hotelTier: "\ud83c\udfe8 *\u504f\u597d\u9152\u5e97\u661f\u7ea7:*",
        roomCat: "\ud83d\udecf\ufe0f *\u623f\u578b\u7c7b\u522b:*", special: "\u2728 *\u7279\u6b8a\u9700\u6c42:*", hotels: "   \u2022 *\u5df2\u9009\u9152\u5e97:*",
        attractions: "\ud83c\udfa1 *\u5df2\u9009\u666f\u70b9\u4e0e\u6d3b\u52a8:*", transport: "\ud83d\ude98 *\u4ea4\u901a / \u53f8\u5bfc\u670d\u52a1:*",
        driver: "   \u2022 *\u504f\u597d\u53f8\u673a:*", notes: "\ud83d\udcdd *\u8865\u5145\u5907\u6ce8:*",
        footer: "\u8bf7\u4e3a\u6211\u7684\u65c5\u6e38\u884c\u7a0b\u63d0\u4f9b\u8be6\u7ec6\u65b9\u6848\u53ca\u5408\u9002\u62a5\u4ef7\u3002", sep: "\u3001"
      },
      hi: {
        title: "\u2728 *\u0915\u0938\u094d\u091f\u092e \u091f\u0942\u0930 \u0921\u093f\u091c\u093c\u093e\u0907\u0928 \u0905\u0928\u0941\u0930\u094b\u0927 - Wejhat \u092a\u094d\u0932\u0947\u091f\u092b\u093c\u0949\u0930\u094d\u092e*",
        name: "\ud83d\udc64 *\u0928\u093e\u092e:*", phone: "\ud83d\udcf1 *\u0938\u0902\u092a\u0930\u094d\u0915 \u0928\u0902\u092c\u0930:*", dest: "\ud83c\udf0d *\u0917\u0902\u0924\u0935\u094d\u092f (\u0926\u0947\u0936):*",
        cities: "\ud83c\udfd9\ufe0f *\u091a\u092f\u0928\u093f\u0924 \u0936\u0939\u0930:*", noCities: "\u0905\u092d\u0940 \u0924\u092f \u0928\u0939\u0940\u0902 (\u0915\u0943\u092a\u092f\u093e \u0938\u0941\u091d\u093e\u0935 \u0926\u0947\u0902)",
        airport: "\u2708\ufe0f *\u0906\u0917\u092e\u0928 \u0939\u0935\u093e\u0908 \u0905\u0921\u094d\u0921\u093e:*", arrDate: "\ud83d\udcc5 *\u0906\u0917\u092e\u0928 \u0924\u093f\u0925\u093f:*", depDate: "\ud83d\udcc5 *\u092a\u094d\u0930\u0938\u094d\u0925\u093e\u0928 \u0924\u093f\u0925\u093f:*",
        flight: "\ud83d\udd52 *\u092b\u093c\u094d\u0932\u093e\u0907\u091f \u0938\u092e\u092f / \u0935\u093f\u0935\u0930\u0923:*", notSet: "\u0928\u093f\u0930\u094d\u0926\u093f\u0937\u094d\u091f \u0928\u0939\u0940\u0902", travelers: "\ud83d\udc65 *\u092f\u093e\u0924\u094d\u0930\u093f\u092f\u094b\u0902 \u0915\u0940 \u0938\u0902\u0916\u094d\u092f\u093e:*",
        adults: "\u0935\u092f\u0938\u094d\u0915", children: "\u092c\u091a\u094d\u091a\u0947 (6 \u0935\u0930\u094d\u0937 \u0938\u0947 \u0915\u092e)", hotelTier: "\ud83c\udfe8 *\u092a\u0938\u0902\u0926\u0940\u0926\u093e \u0939\u094b\u091f\u0932 \u0936\u094d\u0930\u0947\u0923\u0940:*",
        roomCat: "\ud83d\udecf\ufe0f *\u0915\u092e\u0930\u0947 \u0915\u0940 \u0936\u094d\u0930\u0947\u0923\u0940:*", special: "\u2728 *\u0935\u093f\u0936\u0947\u0937 \u0905\u0928\u0941\u0930\u094b\u0927:*", hotels: "   \u2022 *\u091a\u092f\u0928\u093f\u0924 \u0939\u094b\u091f\u0932:*",
        attractions: "\ud83c\udfa1 *\u091a\u092f\u0928\u093f\u0924 \u0906\u0915\u0930\u094d\u0937\u0923 \u0914\u0930 \u0917\u0924\u093f\u0935\u093f\u0927\u093f\u092f\u093e\u0901:*", transport: "\ud83d\ude98 *\u092a\u0930\u093f\u0935\u0939\u0928 / \u0921\u094d\u0930\u093e\u0907\u0935\u0930:*",
        driver: "   \u2022 *\u092a\u0938\u0902\u0926\u0940\u0926\u093e \u0921\u094d\u0930\u093e\u0907\u0935\u0930:*", notes: "\ud83d\udcdd *\u0905\u0924\u093f\u0930\u093f\u0915\u094d\u0924 \u0928\u094b\u091f\u094d\u0938:*",
        footer: "\u0915\u0943\u092a\u092f\u093e \u092e\u0947\u0930\u0947 \u091f\u0942\u0930 \u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e \u0915\u0947 \u0932\u093f\u090f \u0935\u093f\u0935\u0930\u0923 \u0914\u0930 \u0938\u0930\u094d\u0935\u094b\u0924\u094d\u0924\u092e \u0926\u0930\u0947\u0902 \u092d\u0947\u091c\u0947\u0902\u0964", sep: ", "
      }
    };

    const wm = WA_MSG[lang] || WA_MSG.en;
    const countryLocalizedName = country.name[lang] || country.name.en;
    const countryTitle = lang === "ar"
      ? `${country.name.ar} (${country.name.en})`
      : countryLocalizedName;

    const citiesText =
      selectedCities.length > 0
        ? selectedCities.map((s) => getCityName(s)).join(wm.sep)
        : wm.noCities;

    const lines = [
      wm.title,
      "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500",
      customerName.trim() ? `${wm.name} ${customerName.trim()}` : "",
      customerPhone.trim() ? `${wm.phone} ${customerPhone.trim()}` : "",
      `${wm.dest} ${countryTitle}`,
      `${wm.cities} ${citiesText}`,
      `${wm.airport} ${arrivalAirportLabel || wm.notSet}`,
      `${wm.arrDate} ${arrivalDate || wm.notSet}`,
      `${wm.depDate} ${departureDate || wm.notSet}`,
      `${wm.flight} ${flightTime || wm.notSet}`,
      `${wm.travelers} ${adults} ${wm.adults} | ${childrenUnder6} ${wm.children}`,
      `${wm.hotelTier} ${hotelTierLabel}`,
      `${wm.roomCat} ${roomCategoryLabel}`,
      specialRequestLabels.length > 0 ? `${wm.special} ${specialRequestLabels.join(wm.sep)}` : "",
      selectedHotels.length > 0 ? `${wm.hotels} ${selectedHotels.join(wm.sep)}` : "",
      selectedAttractions.length > 0 ? `${wm.attractions} ${selectedAttractions.join(wm.sep)}` : "",
      `${wm.transport} ${vehiclePrefLabel}`,
      selectedDrivers.length > 0 ? `${wm.driver} ${selectedDrivers.join(wm.sep)}` : "",
      notes.trim() ? `${wm.notes} ${notes.trim()}` : "",
      "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500",
      wm.footer
    ].filter(Boolean);

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`;
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) {
      window.location.href = url;
    }
  };

  return (
    <div dir={t.dir} className="min-h-screen bg-[#FAF8FC] text-slate-900 font-[family-name:var(--font-cairo)]">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md border-b border-purple-100 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href={"/?lang=" + lang}>
              <BrandLogo brandName={t.brandName} />
            </Link>
            <span className="text-purple-200">/</span>
            <span className="text-xs sm:text-sm font-extrabold text-[#2A0E4D] bg-amber-100/80 border border-amber-300/60 px-3 py-1 rounded-lg">
              🧭 {tb.navBadge}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={"/?lang=" + lang}
              className="text-xs sm:text-sm font-bold text-purple-800 hover:bg-purple-50 px-3 py-1.5 rounded-xl border border-purple-200 transition"
            >
              {t.countryPage.backHome}
            </Link>
            <LanguageSelector lang={lang} onChange={setLang} />
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-[#2A0E4D] via-[#3E1673] to-[#2A0E4D] text-white py-10 px-4 border-b-2 border-[#C9A227]">
        <div className="max-w-7xl mx-auto text-center space-y-2">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#C9A227]/60 text-[#F5D77F] text-xs font-extrabold">
            ✦ {tb.heroBadge}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            {tb.heroTitle}
          </h1>
          <p className="text-purple-100/90 text-xs sm:text-sm max-w-2xl mx-auto">
            {tb.heroSub}
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Right/Main Column: Step-by-Step Builder */}
        <div className="lg:col-span-2 space-y-6">
          {/* Section 1: Destination & Cities */}
          <section className="bg-white rounded-3xl border border-purple-100 p-6 shadow-sm space-y-5">
            <div className="flex items-center gap-3 border-b border-purple-50 pb-3">
              <span className="w-8 h-8 rounded-xl bg-[#2A0E4D] text-[#C9A227] font-extrabold text-sm flex items-center justify-center">1</span>
              <h2 className="text-lg font-extrabold text-[#2A0E4D]">
                {tb.sec1Title}
              </h2>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-2">
                {tb.destCountry}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {activeCountries.map((c) => {
                  const active = c.slug === selectedCountrySlug;
                  return (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => setSelectedCountrySlug(c.slug)}
                      className={
                        "px-3 py-2.5 rounded-2xl text-xs font-extrabold border text-center transition cursor-pointer " +
                        (active
                          ? "bg-[#2A0E4D] text-[#C9A227] border-[#C9A227] shadow-md"
                          : "bg-[#FAF8FC] text-slate-800 border-purple-100 hover:border-purple-300")
                      }
                    >
                      {c.name[lang] || c.name.en}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-2">
                {tb.selectCities}
              </label>
              <div className="flex flex-wrap gap-2">
                {country.cities.map((city) => {
                  const active = selectedCities.includes(city.slug);
                  return (
                    <button
                      key={city.slug}
                      type="button"
                      onClick={() => toggleItem(selectedCities, setSelectedCities, city.slug)}
                      className={
                        "px-3.5 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer " +
                        (active
                          ? "bg-purple-800 text-white border-purple-800 shadow-xs"
                          : "bg-white text-slate-700 border-purple-200 hover:border-purple-400")
                      }
                    >
                      {active ? "✓ " : "+ "}{city.name[lang] || city.name.en}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Step 2: Hotels, Attractions & Transport */}
          <section className="bg-white rounded-3xl border border-purple-100 p-6 shadow-sm space-y-5">
            <div className="flex items-center gap-3 border-b border-purple-50 pb-3">
              <span className="w-8 h-8 rounded-xl bg-[#2A0E4D] text-[#C9A227] font-extrabold text-sm flex items-center justify-center">2</span>
              <h2 className="text-lg font-extrabold text-[#2A0E4D]">
                {tb.sec2Title}
              </h2>
            </div>

            {/* Hotel Tier & Vehicle Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  🏨 {tb.hotelClass}
                </label>
                <select
                  value={hotelTierKey}
                  onChange={(e) => setHotelTierKey(e.target.value)}
                  className="w-full border border-purple-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold bg-[#FAF8FC]"
                >
                  {tb.hotelTiers
                    .filter((tier) => tier.key !== "cottages" || hasCottages)
                    .map((tier) => (
                      <option key={tier.key} value={tier.key}>
                        {tier.label}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  🚘 {tb.vehicleType}
                </label>
                <select
                  value={vehiclePrefKey}
                  onChange={(e) => setVehiclePrefKey(e.target.value)}
                  className="w-full border border-purple-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold bg-[#FAF8FC]"
                >
                  {tb.vehicleOptions.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {loadingListings ? (
              <p className="text-xs text-purple-700 font-bold">{tb.loadingOptions}</p>
            ) : (
              <div className="space-y-5">
                {hotelsList.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-extrabold text-purple-950">
                      🏨 {tb.selectHotels}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {hotelsList.map((h) => {
                        const baseName = h.translations?.name?.[lang] || h.name;
                        const dist = h.translations?.distanceToCenter ? " - " + h.translations.distanceToCenter : "";
                        const locTag =
                          h.translations?.locationArea === "outskirts"
                            ? ` [${tb.outskirts}${dist}]`
                            : h.translations?.locationArea === "center"
                            ? ` [${tb.cityCenter}${dist}]`
                            : "";
                        const label = baseName + locTag;
                        const active = selectedHotels.includes(label);
                        return (
                          <button
                            key={h.id}
                            type="button"
                            onClick={() => toggleItem(selectedHotels, setSelectedHotels, label)}
                            className={
                              "px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer " +
                              (active
                                ? "bg-amber-400 text-purple-950 border-amber-500"
                                : "bg-white text-slate-700 border-slate-200 hover:border-purple-300")
                            }
                          >
                            {active ? "✓ " : "+ "}
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {attractionsList.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-extrabold text-purple-950">
                      🎡 {tb.selectAttractions}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {attractionsList.map((a) => {
                        const label = a.translations?.name?.[lang] || a.name;
                        const active = selectedAttractions.includes(label);
                        return (
                          <button
                            key={a.id}
                            type="button"
                            onClick={() => toggleItem(selectedAttractions, setSelectedAttractions, label)}
                            className={
                              "px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer " +
                              (active
                                ? "bg-purple-800 text-white border-purple-900"
                                : "bg-white text-slate-700 border-slate-200 hover:border-purple-300")
                            }
                          >
                            {active ? "✓ " : "+ "}
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {driversList.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-extrabold text-purple-950">
                      🚘 {tb.selectDriver}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {driversList.map((d) => {
                        const label = d.translations?.name?.[lang] || d.name;
                        const active = selectedDrivers.includes(label);
                        return (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => toggleItem(selectedDrivers, setSelectedDrivers, label)}
                            className={
                              "px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer " +
                              (active
                                ? "bg-emerald-700 text-white border-emerald-800"
                                : "bg-white text-slate-700 border-slate-200 hover:border-purple-300")
                            }
                          >
                            {active ? "✓ " : "+ "}
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Step 3: Flight, Dates & Travelers */}
          <section className="bg-white rounded-3xl border border-purple-100 p-6 shadow-sm space-y-5">
            <div className="flex items-center gap-3 border-b border-purple-50 pb-3">
              <span className="w-8 h-8 rounded-xl bg-[#2A0E4D] text-[#C9A227] font-extrabold text-sm flex items-center justify-center">3</span>
              <h2 className="text-lg font-extrabold text-[#2A0E4D]">
                {tb.sec3Title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  ✈️ {tb.arrivalAirport}
                </label>
                <select
                  value={arrivalAirportCode}
                  onChange={(e) => setArrivalAirportCode(e.target.value)}
                  className="w-full border border-purple-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold bg-[#FAF8FC]"
                >
                  {(COUNTRY_AIRPORTS[selectedCountrySlug] || []).map((ap) => (
                    <option key={ap.code} value={ap.code}>
                      {getAirportLabel(ap)}
                    </option>
                  ))}
                  <option value="NOT_BOOKED">{tb.notBookedYet}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  🕒 {tb.flightTime}
                </label>
                <input
                  type="text"
                  value={flightTime}
                  onChange={(e) => setFlightTime(e.target.value)}
                  placeholder={tb.flightPlaceholder}
                  className="w-full border border-purple-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold bg-[#FAF8FC]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  📅 {tb.arrivalDate}
                </label>
                <input
                  type="date"
                  value={arrivalDate}
                  onChange={(e) => setArrivalDate(e.target.value)}
                  className="w-full border border-purple-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold bg-[#FAF8FC]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  📅 {tb.departureDate}
                </label>
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full border border-purple-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold bg-[#FAF8FC]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  🧑 {tb.adults}
                </label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={adults}
                  onChange={(e) => setAdults(Math.max(1, Number(e.target.value)))}
                  className="w-full border border-purple-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold bg-[#FAF8FC]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  👶 {tb.childrenUnder6}
                </label>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={childrenUnder6}
                  onChange={(e) => setChildrenUnder6(Math.max(0, Number(e.target.value)))}
                  className="w-full border border-purple-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold bg-[#FAF8FC]"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-purple-50 space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  🛏️ {tb.roomCategory}
                </label>
                <div className="flex flex-wrap gap-2">
                  {tb.roomCategories
                    .filter((rc) => rc.key !== "cottages" || hasCottages)
                    .map((rc) => {
                      const active = roomCategoryKey === rc.key;
                      return (
                        <button
                          key={rc.key}
                          type="button"
                          onClick={() => setRoomCategoryKey(rc.key)}
                          className={
                            "px-3.5 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer " +
                            (active
                              ? "bg-[#2A0E4D] text-[#C9A227] border-[#C9A227]"
                              : "bg-[#FAF8FC] text-slate-700 border-purple-100 hover:border-purple-300")
                          }
                        >
                          {active ? "✓ " : ""}{rc.label}
                        </button>
                      );
                    })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  ✨ {tb.tripStyle}
                </label>
                <div className="flex flex-wrap gap-2">
                  {tb.specialTags.map((tag) => {
                    const active = specialRequestKeys.includes(tag.key);
                    return (
                      <button
                        key={tag.key}
                        type="button"
                        onClick={() => toggleItem(specialRequestKeys, setSpecialRequestKeys, tag.key)}
                        className={
                          "px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer " +
                          (active
                            ? "bg-amber-400 text-purple-950 border-amber-500 shadow-xs"
                            : "bg-white text-slate-700 border-purple-100 hover:border-purple-300")
                        }
                      >
                        {active ? "✓ " : "+ "}{tag.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  📝 {tb.notesLabel}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={tb.notesPlaceholder}
                  className="w-full border border-purple-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold bg-[#FAF8FC]"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Left/Sticky Column: "My Trip" Summary & WhatsApp Send */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-3xl bg-gradient-to-b from-[#2A0E4D] via-[#351361] to-[#230B40] text-white p-6 shadow-2xl border border-[#C9A227]/40 space-y-5">
            <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
              <h3 className="text-lg font-extrabold text-[#F5D77F]">
                🎒 {tb.summaryTitle}
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-[#C9A227]/20 border border-[#C9A227]/50 text-[#F5D77F] text-xs font-bold">
                {country.name[lang] || country.name.en}
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-purple-200">{tb.sumCities}</span>
                <span className="font-bold text-end">
                  {selectedCities.length > 0
                    ? selectedCities.map((s) => getCityName(s)).join(isAr ? "، " : ", ")
                    : tb.openSuggestions}
                </span>
              </div>

              <div className="flex justify-between gap-2">
                <span className="text-purple-200">{tb.sumAirport}</span>
                <span className="font-bold text-end">{arrivalAirportLabel || "-"}</span>
              </div>

              <div className="flex justify-between gap-2">
                <span className="text-purple-200">{tb.sumDates}</span>
                <span className="font-bold text-end" dir="ltr">
                  {arrivalDate || "?"} → {departureDate || "?"}
                </span>
              </div>

              <div className="flex justify-between gap-2">
                <span className="text-purple-200">{tb.sumTravelers}</span>
                <span className="font-bold">
                  {adults} {tb.adultsUnit} | {childrenUnder6} {tb.kidsUnit}
                </span>
              </div>

              <div className="flex justify-between gap-2">
                <span className="text-purple-200">{tb.sumHotels}</span>
                <span className="font-bold text-end">{hotelTierLabel}</span>
              </div>

              <div className="flex justify-between gap-2">
                <span className="text-purple-200">{tb.sumRooms}</span>
                <span className="font-bold text-end">{roomCategoryLabel}</span>
              </div>

              {specialRequestLabels.length > 0 && (
                <div className="flex justify-between gap-2">
                  <span className="text-purple-200">{tb.sumRequests}</span>
                  <span className="font-bold text-end text-amber-300">
                    {specialRequestLabels.join(isAr ? "، " : ", ")}
                  </span>
                </div>
              )}

              {selectedHotels.length > 0 && (
                <div className="flex justify-between gap-2">
                  <span className="text-purple-200">{tb.sumSelectedHotels}</span>
                  <span className="font-bold text-end text-emerald-300">{selectedHotels.length}</span>
                </div>
              )}

              {selectedAttractions.length > 0 && (
                <div className="flex justify-between gap-2">
                  <span className="text-purple-200">{tb.sumAttractions}</span>
                  <span className="font-bold text-end text-amber-300">{selectedAttractions.length}</span>
                </div>
              )}

              <div className="flex justify-between gap-2">
                <span className="text-purple-200">{tb.sumTransport}</span>
                <span className="font-bold text-end">{vehiclePrefLabel}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-white/15 space-y-2.5">
              <label className="block text-xs font-extrabold text-[#F5D77F]">
                {tb.contactTitle}
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder={tb.namePlaceholder}
                className="w-full rounded-xl bg-white/10 border border-white/20 px-3.5 py-2.5 text-xs font-semibold text-white placeholder:text-purple-200/70 focus:outline-none focus:border-[#C9A227]"
              />
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder={tb.phonePlaceholder}
                className="w-full rounded-xl bg-white/10 border border-white/20 px-3.5 py-2.5 text-xs font-semibold text-white placeholder:text-purple-200/70 focus:outline-none focus:border-[#C9A227]"
              />
            </div>

            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="w-full py-3.5 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-purple-950 font-black text-sm shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="text-lg">💬</span>
              <span>{tb.sendBtn}</span>
            </button>

            <p className="text-[11px] text-purple-200/80 text-center leading-relaxed">
              {tb.sendNote}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function TripBuilderPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-purple-900 font-bold">Loading Trip Builder...</div>}>
      <TripBuilderContent />
    </Suspense>
  );
}