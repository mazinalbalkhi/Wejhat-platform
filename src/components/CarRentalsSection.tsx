"use client";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";

const WHATSAPP_NUMBER = "971505101514";

export default function CarRentalsSection({ countrySlug, countryName, lang = "ar" }: { countrySlug: string; countryName: string; lang?: string }) {
  const I18N: Record<string, any> = {
    ar: {
      title: "تأجير السيارات في",
      selfDrive: "بدون سائق",
      subtitle: "{tx.subtitle}",
      terms: "الشروط والأحكام",
      allBrands: "كل الماركات",
      allTypes: "كل الأنواع",
      sedan: "سيدان",
      suv: "دفع رباعي (4x4)",
      family: "عائلية",
      luxury: "فاخرة",
      allFuels: "نوع الوقود",
      hybrid: "هايبرد",
      petrol: "بنزين",
      diesel: "ديزل",
      electric: "كهرباء",
      yearFrom: "من سنة",
      yearTo: "إلى سنة",
      priceFrom: "السعر من",
      priceTo: "السعر إلى",
      sortAsc: "الأقل سعراً",
      sortDesc: "الأعلى سعراً",
      sortRating: "الأعلى تقييماً",
      payNote: "ملاحظة: الدفع يتم حصراً باللاري الجورجي (GEL) أو الدولار الأمريكي (USD). أسعار باقي العملات للعرض التقريبي فقط.",
      perDay: "/ يوم",
      model: "موديل",
      auto: "أوتوماتيك",
      insurance: "تأمين شامل",
      whatsapp: "تواصل للحجز عبر واتساب",
      rateBtn: "تقييم السيارة",
      close: "إغلاق",
    },
    en: {
      title: "Car Rental in",
      selfDrive: "Self-Drive",
      subtitle: "Fully automatic cars with full insurance, unlimited mileage, and instant WhatsApp booking",
      terms: "Terms & Conditions",
      allBrands: "All Brands",
      allTypes: "All Types",
      sedan: "Sedan",
      suv: "4x4 / SUV",
      family: "Family",
      luxury: "Luxury",
      allFuels: "Fuel Type",
      hybrid: "Hybrid",
      petrol: "Petrol",
      diesel: "Diesel",
      electric: "Electric",
      yearFrom: "From Year",
      yearTo: "To Year",
      priceFrom: "Min Price",
      priceTo: "Max Price",
      sortAsc: "Lowest Price",
      sortDesc: "Highest Price",
      sortRating: "Top Rated",
      payNote: "Note: Payment is accepted in Georgian Lari (GEL) or US Dollar (USD) only. Other currencies are for approximate display.",
      perDay: "/ day",
      model: "Model",
      auto: "Automatic",
      insurance: "Full Insurance",
      whatsapp: "Book via WhatsApp",
      rateBtn: "Rate Car",
      close: "Close",
    },
    tr: {
      title: "Araç Kiralama:",
      selfDrive: "Şoförsüz",
      subtitle: "Tam kasko, sınırsız kilometre ve anında WhatsApp rezervasyonu ile tam otomatik araçlar",
      terms: "Şartlar ve Koşullar",
      allBrands: "Tüm Markalar",
      allTypes: "Tüm Tipler",
      sedan: "Sedan",
      suv: "4x4 / SUV",
      family: "Aile",
      luxury: "Lüks",
      allFuels: "Yakıt Türü",
      hybrid: "Hibrit",
      petrol: "Benzin",
      diesel: "Dizel",
      electric: "Elektrik",
      yearFrom: "Yıldan",
      yearTo: "Yıla",
      priceFrom: "Min Fiyat",
      priceTo: "Max Fiyat",
      sortAsc: "En Düşük Fiyat",
      sortDesc: "En Yüksek Fiyat",
      sortRating: "En Yüksek Puan",
      payNote: "Not: Ödeme yalnızca Gürcistan Larisi (GEL) veya ABD Doları (USD) ile yapılır. Diğer para birimleri tahminidir.",
      perDay: "/ gün",
      model: "Model",
      auto: "Otomatik",
      insurance: "Tam Kasko",
      whatsapp: "WhatsApp ile Rezerve Et",
      rateBtn: "Değerlendir",
      close: "Kapat",
    },
    sv: {
      title: "Biluthyrning i",
      selfDrive: "Utan förare",
      subtitle: "Helautomatiska bilar med helförsäkring, fria mil och snabb bokning via WhatsApp",
      terms: "Villkor",
      allBrands: "Alla märken",
      allTypes: "Alla typer",
      sedan: "Sedan",
      suv: "4x4 / SUV",
      family: "Familj",
      luxury: "Lyx",
      allFuels: "Bränsletyp",
      hybrid: "Hybrid",
      petrol: "Bensin",
      diesel: "Diesel",
      electric: "El",
      yearFrom: "Från år",
      yearTo: "Till år",
      priceFrom: "Min pris",
      priceTo: "Max pris",
      sortAsc: "Lägsta pris",
      sortDesc: "Högsta pris",
      sortRating: "Högst betyg",
      payNote: "Obs: Betalning sker endast i Georgisk Lari (GEL) eller US Dollar (USD). Övriga valutor är ungefärliga.",
      perDay: "/ dag",
      model: "Modell",
      auto: "Automat",
      insurance: "Helförsäkring",
      whatsapp: "Boka via WhatsApp",
      rateBtn: "Betygsätt",
      close: "Stäng",
    },
    ru: {
      title: "Аренда авто в",
      selfDrive: "Без водителя",
      subtitle: "Автомобили с автоматом, полным страхованием, безлимитным пробегом и бронью в WhatsApp",
      terms: "Условия аренды",
      allBrands: "Все марки",
      allTypes: "Все типы",
      sedan: "Седан",
      suv: "Внедорожник (4x4)",
      family: "Семейный",
      luxury: "Люкс",
      allFuels: "Тип топлива",
      hybrid: "Гибрид",
      petrol: "Бензин",
      diesel: "Дизель",
      electric: "Электро",
      yearFrom: "Год от",
      yearTo: "Год до",
      priceFrom: "Цена от",
      priceTo: "Цена до",
      sortAsc: "Сначала дешёвые",
      sortDesc: "Сначала дорогие",
      sortRating: "Высокий рейтинг",
      payNote: "Примечание: оплата только в грузинских лари (GEL) или долларах США (USD). Остальные валюты показаны ориентировочно.",
      perDay: "/ день",
      model: "Год",
      auto: "Автомат",
      insurance: "Полная страховка",
      whatsapp: "Забронировать в WhatsApp",
      rateBtn: "Оценить",
      close: "Закрыть",
    },
    zh: {
      title: "租车服务：",
      selfDrive: "自驾",
      subtitle: "全自动挡车型，含全险、不限里程，支持 WhatsApp 即时预订",
      terms: "条款与条件",
      allBrands: "所有品牌",
      allTypes: "所有车型",
      sedan: "轿车",
      suv: "四驱 (4x4)",
      family: "家庭车",
      luxury: "豪华车",
      allFuels: "燃料类型",
      hybrid: "混动",
      petrol: "汽油",
      diesel: "柴油",
      electric: "电动",
      yearFrom: "起始年份",
      yearTo: "截止年份",
      priceFrom: "最低价",
      priceTo: "最高价",
      sortAsc: "价格从低到高",
      sortDesc: "价格从高到低",
      sortRating: "评分最高",
      payNote: "注意：仅接受格鲁吉亚拉里 (GEL) 或美元 (USD) 付款。其他货币仅供参考。",
      perDay: "/ 天",
      model: "年份",
      auto: "自动挡",
      insurance: "全险",
      whatsapp: "通过 WhatsApp 预订",
      rateBtn: "评价车辆",
      close: "关闭",
    },
    hi: {
      title: "कार रेंटल:",
      selfDrive: "सेल्फ-ड्राइव",
      subtitle: "पूर्ण बीमा, असीमित माइलेज और तुरंत WhatsApp बुकिंग के साथ ऑटोमैटिक कारें",
      terms: "नियम और शर्तें",
      allBrands: "सभी ब्रांड",
      allTypes: "सभी प्रकार",
      sedan: "सेडान",
      suv: "4x4 / SUV",
      family: "फ़ैमिली",
      luxury: "लग्ज़री",
      allFuels: "ईंधन प्रकार",
      hybrid: "हाइब्रिड",
      petrol: "पेट्रोल",
      diesel: "डीज़ल",
      electric: "इलेक्ट्रिक",
      yearFrom: "वर्ष से",
      yearTo: "वर्ष तक",
      priceFrom: "न्यूनतम कीमत",
      priceTo: "अधिकतम कीमत",
      sortAsc: "सबसे कम कीमत",
      sortDesc: "सबसे अधिक कीमत",
      sortRating: "सर्वोच्च रेटिंग",
      payNote: "नोट: भुगतान केवल जॉर्जियाई लारी (GEL) या अमेरिकी डॉलर (USD) में स्वीकार किया जाता है। अन्य मुद्राएं अनुमानित हैं।",
      perDay: "/ दिन",
      model: "मॉडल",
      auto: "ऑटोमैटिक",
      insurance: "पूर्ण बीमा",
      whatsapp: "WhatsApp पर बुक करें",
      rateBtn: "रेट करें",
      close: "बंद करें",
    },
    ka: {
      title: "ავტომობილების გაქირავება:",
      selfDrive: "მძღოლის გარეშე",
      subtitle: "სრულად ავტომატიკა, სრული დაზღვევით, ულიმიტო გარბენით და მყისიერი WhatsApp ჯავშნით",
      terms: "წესები და პირობები",
      allBrands: "ყველა მარკა",
      allTypes: "ყველა ტიპი",
      sedan: "სედანი",
      suv: "ჯიპი (4x4)",
      family: "საოჯახო",
      luxury: "ლუქსი",
      allFuels: "საწვავის ტიპი",
      hybrid: "ჰიბრიდი",
      petrol: "ბენზინი",
      diesel: "დიზელი",
      electric: "ელექტრო",
      yearFrom: "წლიდან",
      yearTo: "წლამდე",
      priceFrom: "ფასიდან",
      priceTo: "ფასამდე",
      sortAsc: "დაბალი ფასი",
      sortDesc: "მაღალი ფასი",
      sortRating: "მაღალი რეიტინგი",
      payNote: "შენიშვნა: გადახდა ხდება მხოლოდ ქართულ ლარში (GEL) ან აშშ დოლარში (USD). სხვა ვალუტები სავარაუდოა.",
      perDay: "/ დღე",
      model: "წელი",
      auto: "ავტომატიკა",
      insurance: "სრული დაზღვევა",
      whatsapp: "WhatsApp-ით დაჯავშნა",
      rateBtn: "შეფასება",
      close: "დახურვა",
    },
  };
  const tx = I18N[lang] || I18N.en;
  const TERMS_I18N: Record<string, {
    sub: string;
    insTitle: string; insText: string;
    depTitle: string; depText: string;
    kmTitle: string; kmText: string;
    fuelTitle: string; fuelText: string;
    ageTitle: string; ageText: string;
    pickTitle: string; pickText: string;
    fineTitle: string; fineText: string;
    payTitle: string;
    accTitle: string; accText: string;
    closeBtn: string;
  }> = {
    ar: {
      sub: "أوتوماتيك بالكامل • تأمين شامل • {trTerms.sub}",
      insTitle: "🛡️ التأمين الشامل", insText: "السيارة مؤمنة تأميناً شاملاً لراحتك وأمانك طوال فترة الرحلة.",
      depTitle: "💰 الوديعة المستردة", depText: "يُدفع مبلغ تأمين (وديعة) مسترد بالكامل يُعاد للعميل آخر الرحلة عند إرجاع السيارة سليمة وخالية من المخالفات.",
      kmTitle: "♾️ الكيلومترات", kmText: "الحد اليومي للكيلومترات مفتوح بالكامل، تنقّل بحرية في جميع أنحاء جورجيا.",
      fuelTitle: "⛽ سياسة الوقود", fuelText: "تُستلم السيارة وتُسلّم بنفس مستوى الوقود الموجود عند الاستلام.",
      ageTitle: "🪪 العمر والوثائق", ageText: "العمر الأدنى للسائق 21 سنة، مع إبراز جواز سفر ساري ورخصة قيادة سارية المفعول عند الاستلام.",
      pickTitle: "📍 الاستلام والتسليم", pickText: "الاستلام من موقعنا مجاني. تتوفر خدمة التوصيل للمطار أو الفندق مقابل رسوم إضافية تُحدّد عبر واتساب.",
      fineTitle: "📸 المخالفات والكاميرات", fineText: "يتحمل المستأجر كافة مخالفات المرور والرادار والكاميرات المسجّلة خلال فترة الإيجار.",
      payTitle: "💵 عملة الدفع",
      accTitle: "⚠️ تنبيه مهم في حال وقوع حادث", accText: "يجب عدم تحريك السيارة من مكانها والاتصال بالشرطة وشركة التأمين فوراً لاستخراج تقرير رسمي، لأن التأمين الشامل يشترط وجود التقرير لتغطية الأضرار.",
      closeBtn: "فهمت، إغلاق",
    },
    en: {
      sub: "Fully Automatic • Full Insurance • Instant WhatsApp Booking",
      insTitle: "🛡️ Full Insurance", insText: "The car is fully insured for your comfort and safety throughout the trip.",
      depTitle: "💰 Refundable Deposit", depText: "A fully refundable security deposit is paid at pickup and returned at drop-off if the car is undamaged and fine-free.",
      kmTitle: "♾️ Mileage", kmText: "Daily mileage is completely unlimited — drive freely across all of Georgia.",
      fuelTitle: "⛽ Fuel Policy", fuelText: "Return the car with the same fuel level as received at pickup.",
      ageTitle: "🪪 Age & Documents", ageText: "Minimum driver age is 21, with a valid passport and valid driver's license required at pickup.",
      pickTitle: "📍 Pickup & Delivery", pickText: "Pickup at our location is free. Airport or hotel delivery is available for an extra fee confirmed via WhatsApp.",
      fineTitle: "📸 Fines & Speed Cameras", fineText: "The renter is responsible for all traffic fines, radar, and camera tickets issued during the rental period.",
      payTitle: "💵 Payment Currency",
      accTitle: "⚠️ Important Notice in Case of an Accident", accText: "Do not move the vehicle. Call the police and the insurance company immediately to obtain an official report, as full insurance requires it to cover damages.",
      closeBtn: "Got it, Close",
    },
    tr: {
      sub: "Tam Otomatik • Tam Kasko • Anında WhatsApp Rezervasyonu",
      insTitle: "🛡️ Tam Kasko", insText: "Seyahatiniz boyunca konforunuz ve güvenliğiniz için araç tam kaskoludur.",
      depTitle: "💰 İade Edilebilir Depozito", depText: "Teslimatta tamamen iade edilebilir bir depozito alınır; araç hasarsız ve cezasız teslim edildiğinde iade edilir.",
      kmTitle: "♾️ Kilometre", kmText: "Günlük kilometre tamamen sınırsızdır — Gürcistan'ın her yerinde özgürce sürün.",
      fuelTitle: "⛽ Yakıt Politikası", fuelText: "Araç, teslim alındığı yakıt seviyesinde geri teslim edilmelidir.",
      ageTitle: "🪪 Yaş ve Belgeler", ageText: "Minimum sürücü yaşı 21'dir; teslimatta geçerli pasaport ve ehliyet gereklidir.",
      pickTitle: "📍 Teslim Alma ve Bırakma", pickText: "Ofisimizden teslim alma ücretsizdir. Havalimanı veya otel teslimatı WhatsApp üzerinden belirlenen ek ücretle yapılır.",
      fineTitle: "📸 Trafik Cezaları", fineText: "Kiralama süresince kesilen tüm trafik, radar ve kamera cezaları kiracıya aittir.",
      payTitle: "💵 Ödeme Para Birimi",
      accTitle: "⚠️ Kaza Durumunda Önemli Uyarı", accText: "Aracı hareket ettirmeyin. Resmi rapor almak için derhal polisi ve sigorta şirketini arayın; tam kasko hasarı yalnızca rapor ile karşılar.",
      closeBtn: "Anladım, Kapat",
    },
    sv: {
      sub: "Helautomat • Helförsäkring • Snabb bokning via WhatsApp",
      insTitle: "🛡️ Helförsäkring", insText: "Bilen är helförsäkrad för din trygghet och komfort under hela resan.",
      depTitle: "💰 Återbetalningsbar deposition", depText: "En deposition betalas vid hämtning och återbetalas helt vid återlämning utan skador eller böter.",
      kmTitle: "♾️ Körsträcka", kmText: "Obegränsad daglig körsträcka — kör fritt i hela Georgien.",
      fuelTitle: "⛽ Bränslepolicy", fuelText: "Bilen återlämnas med samma bränslenivå som vid hämtning.",
      ageTitle: "🪪 Ålder och dokument", ageText: "Minimiålder är 21 år. Giltigt pass och körkort krävs vid hämtning.",
      pickTitle: "📍 Hämtning och lämning", pickText: "Hämtning på vår plats är gratis. Leverans till flygplats eller hotell erbjuds mot en extra avgift via WhatsApp.",
      fineTitle: "📸 Böter och kameror", fineText: "Hyrestagaren ansvarar för alla trafikböter och kameraböter under hyresperioden.",
      payTitle: "💵 Betalningsvaluta",
      accTitle: "⚠️ Viktigt vid olycka", accText: "Flytta inte fordonet. Ring polis och försäkringsbolag omedelbart för en officiell rapport — helförsäkringen kräver den.",
      closeBtn: "Förstått, Stäng",
    },
    ru: {
      sub: "Полный автомат • Полная страховка • Бронь в WhatsApp",
      insTitle: "🛡️ Полная страховка", insText: "Автомобиль полностью застрахован для вашего комфорта и безопасности на всю поездку.",
      depTitle: "💰 Возвратный депозит", depText: "Вносится полностью возвратный залог, который возвращается при сдаче авто без повреждений и штрафов.",
      kmTitle: "♾️ Пробег", kmText: "Дневной пробег полностью безлимитный — путешествуйте свободно по всей Грузии.",
      fuelTitle: "⛽ Топливная политика", fuelText: "Автомобиль возвращается с тем же уровнем топлива, что и при получении.",
      ageTitle: "🪪 Возраст и документы", ageText: "Минимальный возраст водителя — 21 год. Нужны действующий паспорт и водительское удостоверение.",
      pickTitle: "📍 Получение и возврат", pickText: "Получение на нашей точке бесплатно. Доставка в аэропорт или отель доступна за доплату через WhatsApp.",
      fineTitle: "📸 Штрафы и камеры", fineText: "Арендатор несёт ответственность за все штрафы ПДД, радары и камеры за период аренды.",
      payTitle: "💵 Валюта оплаты",
      accTitle: "⚠️ Важно при ДТП", accText: "Не перемещайте автомобиль. Сразу вызовите полицию и страховую для составления отчёта — без него полная страховка не покрывает ущерб.",
      closeBtn: "Понятно, Закрыть",
    },
    zh: {
      sub: "全自动挡 • 全险 • WhatsApp 即时预订",
      insTitle: "🛡️ 全险保障", insText: "车辆已投保全险，确保您全程安全无忧。",
      depTitle: "💰 可退还押金", depText: "取车时支付可全额退还的押金，还车时如无损坏和违章将全额退回。",
      kmTitle: "♾️ 不限里程", kmText: "每日里程完全不限，畅行格鲁吉亚全境。",
      fuelTitle: "⛽ 燃油政策", fuelText: "还车时请保持与取车时相同的油量。",
      ageTitle: "🪪 年龄与证件", ageText: "驾驶员须年满21岁，取车时需出示有效护照及驾驶证。",
      pickTitle: "📍 取还车服务", pickText: "门店自取免费。可提供机场或酒店送车服务，额外费用通过 WhatsApp 确认。",
      fineTitle: "📸 违章与罚单", fineText: "租车期间产生的所有交通违章、雷达及摄像头罚款由租车人承担。",
      payTitle: "💵 付款货币",
      accTitle: "⚠️ 发生事故重要提示", accText: "请勿移动车辆，立即联系警方及保险公司开具正式报告，全险理赔须以此报告为准。",
      closeBtn: "知道了，关闭",
    },
    hi: {
      sub: "ऑटोमैटिक • पूर्ण बीमा • तुरंत WhatsApp बुकिंग",
      insTitle: "🛡️ पूर्ण बीमा", insText: "आपकी पूरी यात्रा के दौरान आराम और सुरक्षा के लिए कार का पूर्ण बीमा है।",
      depTitle: "💰 रिफंडेबल डिपॉज़िट", depText: "पिकअप पर पूरी तरह रिफंडेबल सुरक्षा जमा राशि ली जाती है, जो बिना नुकसान/चालान लौटाने पर वापस कर दी जाती है।",
      kmTitle: "♾️ असीमित माइलेज", kmText: "दैनिक माइलेज पूरी तरह असीमित है — पूरे जॉर्जिया में आज़ादी से ड्राइव करें।",
      fuelTitle: "⛽ ईंधन नीति", fuelText: "पिकअप के समय जितना ईंधन था, उतने ही स्तर पर कार वापस करें।",
      ageTitle: "🪪 आयु और दस्तावेज़", ageText: "न्यूनतम ड्राइवर आयु 21 वर्ष है। पिकअप पर वैध पासपोर्ट और ड्राइविंग लाइसेंस आवश्यक है।",
      pickTitle: "📍 पिकअप और डिलीवरी", pickText: "हमारे स्थान से पिकअप निःशुल्क है। WhatsApp के माध्यम से अतिरिक्त शुल्क पर एयरपोर्ट या होटल डिलीवरी उपलब्ध है।",
      fineTitle: "📸 चालान और कैमरे", fineText: "किराये की अवधि के दौरान सभी ट्रैफ़िक, रडार और कैमरा चालान किरायेदार की ज़िम्मेदारी हैं।",
      payTitle: "💵 भुगतान मुद्रा",
      accTitle: "⚠️ दुर्घटना की स्थिति में महत्वपूर्ण सूचना", accText: "वाहन को न हिलाएं। आधिकारिक रिपोर्ट के लिए तुरंत पुलिस और बीमा कंपनी को कॉल करें, क्योंकि पूर्ण बीमा के लिए रिपोर्ट आवश्यक है।",
      closeBtn: "समझ गया, बंद करें",
    },
    ka: {
      sub: "სრულად ავტომატიკა • სრული დაზღვევა • მყისიერი WhatsApp ჯავშანი",
      insTitle: "🛡️ სრული დაზღვევა", insText: "ავტომობილი სრულად დაზღვეულია თქვენი უსაფრთხოებისა და კომფორტისთვის.",
      depTitle: "💰 დაბრუნებადი დეპოზიტი", depText: "აყვანისას იხდით სრულად დაბრუნებად დეპოზიტს, რომელიც ბრუნდება დაუზიანებელი და უჯარიმო დაბრუნებისას.",
      kmTitle: "♾️ ულიმიტო გარბენი", kmText: "დღიური გარბენი შეუზღუდავია — იმოგზაურეთ თავისუფლად მთელ საქართველოში.",
      fuelTitle: "⛽ საწვავის პოლიტიკა", fuelText: "ავტომობილი ბრუნდება იმავე საწვავის დონით, როგორიც იყო აყვანისას.",
      ageTitle: "🪪 ასაკი და დოკუმენტები", ageText: "მინიმალური ასაკი 21 წელია. საჭიროა მოქმედი პასპორტი და მართვის მოწმობა.",
      pickTitle: "📍 აყვანა და მიწოდება", pickText: "ჩვენი ლოკაციიდან აყვანა უფასოა. აეროპორტში ან სასტუმროში მიწოდება ფასიანია (შეთანხმდება WhatsApp-ით).",
      fineTitle: "📸 ჯარიმები და კამერები", fineText: "ქირაობის პერიოდში მიღებული ყველა საგზაო და კამერის ჯარიმა ეკისრება დამქირავებელს.",
      payTitle: "💵 გადახდის ვალუტა",
      accTitle: "⚠️ მნიშვნელოვანი გაფრთხილება ავარიის შემთხვევაში", accText: "არ გადააადგილოთ ავტომობილი. დაუყოვნებლივ დარეკეთ პოლიციასა და სადაზღვევოში ოფიციალური ოქმისთვის.",
      closeBtn: "გასაგებია, დახურვა",
    },
  };
  const trTerms = TERMS_I18N[lang] || TERMS_I18N.en;
  const [cars, setCars] = useState<any[]>([]);
  const [reviewsMap, setReviewsMap] = useState<Record<string, any[]>>({});
  const [loading, setLoading] = useState(true);
  const [showTerms, setShowTerms] = useState(false);

  const [brandFilter, setBrandFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [fuelFilter, setFuelFilter] = useState("all");
  const [yearFrom, setYearFrom] = useState("");
  const [yearTo, setYearTo] = useState("");
  const [priceFrom, setPriceFrom] = useState("");
    const [priceTo, setPriceTo] = useState("");
  type CurrencyCode = "GEL" | "USD" | "EUR" | "SAR" | "AED" | "KWD" | "QAR" | "BHD" | "OMR" | "TRY" | "SEK" | "RUB" | "CNY" | "INR";
  const [currency, setCurrency] = useState<CurrencyCode>("GEL");

  // أسعار صرف تقريبية (الأساس في قاعدة البيانات: USD)
  const RATES: Record<CurrencyCode, { rate: number; symbol: string; label: string; enLabel: string; decimals?: number }> = {
    GEL: { rate: 2.75, symbol: "₾", label: "لاري جورجي (GEL)", enLabel: "GEL (₾) - Georgian Lari" },
    USD: { rate: 1, symbol: "$", label: "دولار أمريكي (USD)", enLabel: "USD ($) - US Dollar" },
    EUR: { rate: 0.92, symbol: "€", label: "يورو (EUR)", enLabel: "EUR (€) - Euro" },
    SAR: { rate: 3.75, symbol: "ر.س", label: "ريال سعودي (SAR)", enLabel: "SAR - Saudi Riyal" },
    AED: { rate: 3.67, symbol: "د.إ", label: "درهم إماراتي (AED)", enLabel: "AED - UAE Dirham" },
    KWD: { rate: 0.31, symbol: "د.ك", label: "دينار كويتي (KWD)", enLabel: "KWD - Kuwaiti Dinar", decimals: 2 },
    QAR: { rate: 3.64, symbol: "ر.ق", label: "ريال قطري (QAR)", enLabel: "QAR - Qatari Riyal" },
    BHD: { rate: 0.38, symbol: "د.ب", label: "دينار بحريني (BHD)", enLabel: "BHD - Bahraini Dinar", decimals: 2 },
    OMR: { rate: 0.38, symbol: "ر.ع", label: "ريال عُماني (OMR)", enLabel: "OMR - Omani Rial", decimals: 2 },
    TRY: { rate: 35.0, symbol: "₺", label: "ليرة تركية (TRY)", enLabel: "TRY (₺) - Turkish Lira" },
    SEK: { rate: 10.6, symbol: "kr", label: "كرونا سويدية (SEK)", enLabel: "SEK (kr) - Swedish Krona" },
    RUB: { rate: 95.0, symbol: "₽", label: "روبل روسي (RUB)", enLabel: "RUB (₽) - Russian Ruble" },
    CNY: { rate: 7.25, symbol: "¥", label: "يوان صيني (CNY)", enLabel: "CNY (¥) - Chinese Yuan" },
    INR: { rate: 84.5, symbol: "₹", label: "روبية هندية (INR)", enLabel: "INR (₹) - Indian Rupee" },
  };

  const formatPrice = (usdAmount: number) => {
    const info = RATES[currency];
    const raw = Number(usdAmount || 0) * info.rate;
    const val = info.decimals ? raw.toFixed(info.decimals) : Math.round(raw);
    return `${val} ${info.symbol}`;
  };
  const [sortPrice, setSortPrice] = useState("asc");

  // نافذة التقييم
  const [reviewCar, setReviewCar] = useState<any | null>(null);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  const loadData = async () => {
    setLoading(true);
    const { data: carsData, error } = await supabase
      .from("car_rentals")
      .select("*")
      .eq("country_slug", countrySlug)
      .order("price_per_day", { ascending: true });

    if (error) console.error("Car rentals fetch error:", error);

    const list = carsData || [];
    setCars(list);

    if (list.length > 0) {
      const { data: revData } = await supabase
        .from("car_rental_reviews")
        .select("*")
        .in("car_id", list.map((c) => c.id))
        .order("created_at", { ascending: false });

      const map: Record<string, any[]> = {};
      (revData || []).forEach((r) => {
        if (!map[r.car_id]) map[r.car_id] = [];
        map[r.car_id].push(r);
      });
      setReviewsMap(map);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [countrySlug]);

  const brands = useMemo(() => Array.from(new Set(cars.map((c) => c.brand).filter(Boolean))), [cars]);

  const filteredCars = useMemo(() => {
    let list = [...cars];
    if (brandFilter !== "all") list = list.filter((c) => c.brand === brandFilter);
    if (typeFilter !== "all") list = list.filter((c) => c.car_type === typeFilter);
    if (fuelFilter !== "all") list = list.filter((c) => c.fuel_type === fuelFilter);
    if (yearFrom) list = list.filter((c) => Number(c.year) >= Number(yearFrom));
    if (yearTo) list = list.filter((c) => Number(c.year) <= Number(yearTo));
    if (priceFrom) list = list.filter((c) => Number(c.price_per_day || 0) * RATES[currency].rate >= Number(priceFrom));
    if (priceTo) list = list.filter((c) => Number(c.price_per_day || 0) * RATES[currency].rate <= Number(priceTo));
    list.sort((a, b) => { if (sortPrice === "asc") return (a.price_per_day || 0) - (b.price_per_day || 0); if (sortPrice === "desc") return (b.price_per_day || 0) - (a.price_per_day || 0); const ra = (reviewsMap[a.id] || []).length; const rb = (reviewsMap[b.id] || []).length; return rb - ra || (b.year || 0) - (a.year || 0); });
    return list;
  }, [cars, brandFilter, typeFilter, fuelFilter, yearFrom, yearTo, priceFrom, priceTo, sortPrice, reviewsMap, currency]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewCar || !reviewerName.trim()) return;
    setSubmittingReview(true);
    const { error } = await supabase.from("car_rental_reviews").insert({
      car_id: reviewCar.id,
      reviewer_name: reviewerName.trim(),
      rating: reviewRating,
      comment: reviewComment.trim(),
    });
    setSubmittingReview(false);
    if (!error) {
      setReviewerName("");
      setReviewRating(5);
      setReviewComment("");
      await loadData();
    }
  };

  return (
    <section id="car-rentals" className="space-y-6 pt-8 border-t border-purple-100 scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            🚗 {tx.title} <span className="text-purple-800">{countryName}</span> <span className="text-base font-bold text-slate-500">({tx.selfDrive})</span>
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {tx.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowTerms(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] text-xs sm:text-sm font-black shadow-lg shadow-[#C9A227]/25 hover:-translate-y-0.5 transition duration-300 cursor-pointer self-start sm:self-auto"
        >
          <span>📋</span>
          <span>{tx.terms}</span>
        </button>
      </div>

      {/* الفلاتر */}
      <div className="bg-white rounded-3xl border border-purple-100 p-4 sm:p-5 shadow-sm grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-8 gap-3">
        <select value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)} className="px-3 py-2.5 rounded-xl border border-purple-100 text-xs font-bold text-slate-700 bg-[#FAF8FC]">
          <option value="all">{tx.allBrands}</option>
          {brands.map((b) => <option key={b} value={b}>{b}</option>)}
        </select>

        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-3 py-2.5 rounded-xl border border-purple-100 text-xs font-bold text-slate-700 bg-[#FAF8FC]">
          <option value="all">{tx.allTypes}</option>
          <option value="sedan">{tx.sedan}</option>
          <option value="4x4">{tx.suv}</option>
          <option value="family">{tx.family}</option>
          <option value="luxury">{tx.luxury}</option>
        </select>

        <select value={fuelFilter} onChange={(e) => setFuelFilter(e.target.value)} className="px-3 py-2.5 rounded-xl border border-purple-100 text-xs font-bold text-slate-700 bg-[#FAF8FC]">
          <option value="all">{tx.allFuels}</option>
          <option value="hybrid">{tx.hybrid}</option>
          <option value="petrol">{tx.petrol}</option>
          <option value="diesel">{tx.diesel}</option>
          <option value="electric">{tx.electric}</option>
        </select>

        <input type="number" placeholder={tx.yearFrom} value={yearFrom} onChange={(e) => setYearFrom(e.target.value)} className="px-3 py-2.5 rounded-xl border border-purple-100 text-xs font-bold text-slate-700 bg-[#FAF8FC]" />
                <input type="number" placeholder={tx.yearTo} value={yearTo} onChange={(e) => setYearTo(e.target.value)} className="px-3 py-2.5 rounded-xl border border-purple-100 text-xs font-bold text-slate-700 bg-[#FAF8FC]" />
        <input type="number" min="0" placeholder={`${tx.priceFrom} (${RATES[currency].symbol})`} value={priceFrom} onChange={(e) => setPriceFrom(e.target.value)} className="px-3 py-2.5 rounded-xl border border-purple-100 text-xs font-bold text-slate-700 bg-[#FAF8FC]" />
        <input type="number" min="0" placeholder={`${tx.priceTo} (${RATES[currency].symbol})`} value={priceTo} onChange={(e) => setPriceTo(e.target.value)} className="px-3 py-2.5 rounded-xl border border-purple-100 text-xs font-bold text-slate-700 bg-[#FAF8FC]" />

                <select value={currency} onChange={(e) => { setCurrency(e.target.value as CurrencyCode); setPriceFrom(""); setPriceTo(""); }} className="px-3 py-2.5 rounded-xl border border-[#C9A227]/60 text-xs font-bold text-[#2A0E4D] bg-amber-50/70">
          {Object.entries(RATES).map(([code, info]) => (
            <option key={code} value={code}>{lang === "ar" ? info.label : info.enLabel}</option>
          ))}
        </select>

        <select value={sortPrice} onChange={(e) => setSortPrice(e.target.value)} className="px-3 py-2.5 rounded-xl border border-purple-100 text-xs font-bold text-slate-700 bg-[#FAF8FC]">
          <option value="asc">{tx.sortAsc}</option>
          <option value="desc">{tx.sortDesc}</option>
          <option value="rating">{tx.sortRating}</option>
        </select>
      </div>
      {/* ملاحظة العملة والدفع */}
      <div className="mt-3 px-4 py-2.5 rounded-2xl bg-amber-50 border border-amber-200/80 text-[#2A0E4D] text-xs font-bold flex items-center gap-2">
        <span>ℹ️</span>
        <span>{tx.payNote}</span>
      </div>

      {/* عرض السيارات */}
      {loading ? (
        <div className="bg-white rounded-3xl border border-purple-100 p-10 text-center text-sm text-slate-500">جاري تحميل السيارات...</div>
      ) : filteredCars.length === 0 ? (
        <div className="bg-white rounded-3xl border border-purple-100 p-10 text-center text-sm text-slate-500">لا توجد سيارات مطابقة للبحث حالياً.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map((car) => {
            const revs = reviewsMap[car.id] || [];
            const avgRating = revs.length > 0 ? (revs.reduce((s, r) => s + r.rating, 0) / revs.length).toFixed(1) : null;

            const msg = `مرحباً، أرغب في حجز سيارة:\n- ${car.brand} ${car.model} (${car.year})\n- السعر: ${formatPrice(car.price_per_day)}/يوم\n- من تاريخ: \n- إلى تاريخ: `;

            return (
              <div key={car.id} className="bg-white rounded-3xl border border-purple-100 overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col justify-between">
                <div>
                  <div className="h-52 bg-slate-100 overflow-hidden relative">
                    {car.image_url ? (
                      <img src={car.image_url} alt={`${car.brand} ${car.model}`} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl">🚗</div>
                    )}
                    {avgRating && (
                      <div className="absolute top-3 left-3 bg-[#1E0B36]/90 text-[#F5D77F] px-2.5 py-1 rounded-full text-xs font-extrabold flex items-center gap-1 shadow">
                        <span>⭐</span>
                        <span>{avgRating}</span>
                        <span className="opacity-75">({revs.length})</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-extrabold text-[#2A0E4D]">{car.brand} {car.model}</h3>
                        <p className="text-xs text-slate-500 font-semibold">{tx.model} {car.year}</p>
                      </div>
                      <div className="text-left">
                        <span className="text-xl font-black text-[#2A0E4D]">{formatPrice(car.price_per_day)}</span>
                        <span className="block text-[10px] text-slate-500 font-bold">{tx.perDay}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <span className="text-xs bg-amber-50 border border-amber-200/70 text-amber-900 px-3 py-1 rounded-full font-bold">{tx.auto}</span>
                      <span className="text-xs bg-sky-50 border border-sky-200/70 text-sky-900 px-3 py-1 rounded-full font-bold">{tx.insurance}</span>
                      {car.fuel_type && <span className="text-xs bg-purple-50 border border-purple-200/70 text-purple-900 px-3 py-1 rounded-full font-bold">{car.fuel_type}</span>}
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 space-y-2">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] text-xs font-black shadow-md transition"
                  >
                    <span>{tx.whatsapp}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setReviewCar(car)}
                    className="w-full py-2 rounded-xl border border-purple-200 hover:bg-purple-50 text-purple-900 text-xs font-bold transition cursor-pointer"
                  >
                    ⭐ {tx.rateBtn} ({revs.length})
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* نافذة الشروط والأحكام */}
      {showTerms && (
        <div className="fixed inset-0 z-50 bg-[#1E0B36]/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowTerms(false)}>
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-purple-100 p-6 sm:p-8 space-y-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-purple-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-[#2A0E4D] text-[#C9A227] flex items-center justify-center text-lg">📋</span>
                <div>
                  <h2 className="text-xl font-extrabold text-[#2A0E4D]">{tx.terms}</h2>
                  <p className="text-xs text-slate-500">{trTerms.sub}</p>
                </div>
              </div>
              <button type="button" onClick={() => setShowTerms(false)} className="w-9 h-9 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 font-black flex items-center justify-center cursor-pointer transition">✕</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-1">
                <div className="text-sm font-extrabold text-[#2A0E4D]">{trTerms.insTitle}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{trTerms.insText}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-1">
                <div className="text-sm font-extrabold text-[#2A0E4D]">{trTerms.depTitle}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{trTerms.depText}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-1">
                <div className="text-sm font-extrabold text-[#2A0E4D]">{trTerms.kmTitle}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{trTerms.kmText}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-1">
                <div className="text-sm font-extrabold text-[#2A0E4D]">{trTerms.fuelTitle}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{trTerms.fuelText}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-1">
                <div className="text-sm font-extrabold text-[#2A0E4D]">{trTerms.ageTitle}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{trTerms.ageText}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-1">
                <div className="text-sm font-extrabold text-[#2A0E4D]">{trTerms.pickTitle}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{trTerms.pickText}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-1 sm:col-span-2">
                <div className="text-sm font-extrabold text-[#2A0E4D]">{trTerms.fineTitle}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{trTerms.fineText}</p>
              </div>
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-1 sm:col-span-2">
                              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 space-y-1">
                <div className="text-sm font-extrabold text-[#2A0E4D]">{trTerms.payTitle}</div><p className="text-xs text-slate-700 leading-relaxed">{tx.payNote}</p>
              </div>
              <div className="text-sm font-extrabold text-amber-950">{trTerms.accTitle}</div>
                <p className="text-xs text-amber-900 leading-relaxed">{trTerms.accText}</p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button type="button" onClick={() => setShowTerms(false)} className="px-6 py-2.5 rounded-2xl bg-[#2A0E4D] hover:bg-purple-900 text-white text-sm font-bold cursor-pointer transition">{trTerms.closeBtn}</button>
            </div>
          </div>
        </div>
      )}

      {/* نافذة تقييم السيارة */}
      {reviewCar && (
        <div className="fixed inset-0 z-50 bg-[#1E0B36]/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setReviewCar(null)}>
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-purple-100 p-6 space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-purple-100 pb-3">
              <div>
                <h3 className="text-lg font-extrabold text-[#2A0E4D]">تقييم {reviewCar.brand} {reviewCar.model}</h3>
                <p className="text-xs text-slate-500">شارك تجربتك مع الآخرين</p>
              </div>
              <button type="button" onClick={() => setReviewCar(null)} className="w-8 h-8 rounded-xl bg-purple-50 text-purple-900 font-black cursor-pointer">✕</button>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-3">
              <input
                type="text"
                required
                placeholder="اسمك"
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-purple-100 text-sm bg-[#FAF8FC]"
              />
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-600">التقييم:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                    className={`text-2xl cursor-pointer transition ${star <= reviewRating ? "opacity-100 scale-110" : "opacity-30"}`}
                  >
                    ⭐
                  </button>
                ))}
              </div>
              <textarea
                rows={3}
                placeholder="اكتب تعليقك عن السيارة..."
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-purple-100 text-sm bg-[#FAF8FC]"
              />
              <button
                type="submit"
                disabled={submittingReview}
                className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] text-[#1E0B36] text-sm font-black shadow-md cursor-pointer disabled:opacity-50"
              >
                {submittingReview ? "جاري الإرسال..." : "إرسال التقييم"}
              </button>
            </form>

            <div className="space-y-2.5 pt-3 border-t border-purple-100">
              <h4 className="text-xs font-extrabold text-slate-700">التقييمات السابقة ({(reviewsMap[reviewCar.id] || []).length})</h4>
              {(reviewsMap[reviewCar.id] || []).length === 0 ? (
                <p className="text-xs text-slate-400">لا توجد تقييمات بعد. كن أول من يقيّم هذه السيارة!</p>
              ) : (
                (reviewsMap[reviewCar.id] || []).map((r) => (
                  <div key={r.id} className="p-3 rounded-2xl bg-[#FAF8FC] border border-purple-100 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-[#2A0E4D]">{r.reviewer_name}</span>
                      <span>{"⭐".repeat(r.rating)}</span>
                    </div>
                    {r.comment && <p className="text-xs text-slate-600">{r.comment}</p>}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}









