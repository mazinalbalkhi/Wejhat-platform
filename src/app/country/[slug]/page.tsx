"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import CarRentalsSection from "@/components/CarRentalsSection";
import { useParams, useSearchParams } from "next/navigation";
import { translations, initialCountries, ACTIVE_COUNTRY_SLUGS, Language } from "@/lib/translations";
import { supabase } from "@/lib/supabase";
import LanguageSelector from "@/components/LanguageSelector";
import BrandLogo from "@/components/BrandLogo";

const CITY_IMAGES: Record<string, string> = {
  tbilisi: "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=900&q=80",
  batumi: "/images/cities/batumi.jpg",
  gudauri: "https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=900&q=80",
  kazbegi: "/images/cities/kazbegi.jpg",
  borjomi: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80",
  bakuriani: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80",
  kutaisi: "/images/cities/kutaisi.jpg",
  mestia: "/images/cities/mestia.jpg"
};

const TRANSPORT_I18N: Record<string, {
  airportsTitle: (c: string) => string;
  airportsSub: string;
  airportsBadge: (n: number) => string;
  routesTitle: (c: string) => string;
  routesSub: string;
  km: string;
  best: string;
  recommended: string;
  noFlight: string;
}> = {
  ar: {
    airportsTitle: (c) => `المطارات الدولية في ${c}`,
    airportsSub: "المطارات المعتمدة للوصول الدولي ورموز الحجز الرسمية (IATA)",
    airportsBadge: (n) => `${n} مطارات دولية`,
    routesTitle: (c) => `المسافات وطرق التنقل بين المدن في ${c}`,
    routesSub: "توضيح المسافة بالكيلومتر ومدة التنقل بالسيارة أو الطيران الداخلي لاختيار الأنسب لبرنامجك",
    km: "كم",
    best: "الأنسب",
    recommended: "موصى به",
    noFlight: "تنقل بري بالسيارة (لا يتطلب طيران داخلي)"
  },
  en: {
    airportsTitle: (c) => `International Airports in ${c}`,
    airportsSub: "Official international arrival airports & IATA booking codes",
    airportsBadge: (n) => `${n} International Airports`,
    routesTitle: (c) => `Intercity Distances & Transport in ${c}`,
    routesSub: "Distances in km and travel times by car or domestic flight",
    km: "km",
    best: "Best",
    recommended: "Recommended",
    noFlight: "Overland transfer by car (no domestic flight needed)"
  },
  tr: {
    airportsTitle: (c) => `${c} Uluslararası Havalimanları`,
    airportsSub: "Resmi uluslararası varış havalimanları ve IATA kodları",
    airportsBadge: (n) => `${n} Uluslararası Havalimanı`,
    routesTitle: (c) => `${c} Şehirlerarası Mesafeler ve Ulaşım`,
    routesSub: "Programınıza en uygun seçeneği belirlemek için km cinsinden mesafeler ve araç/iç hat uçuş süreleri",
    km: "km",
    best: "En Uygun",
    recommended: "Önerilen",
    noFlight: "Karayolu ile ulaşım (iç hat uçuşu gerekmez)"
  },
  sv: {
    airportsTitle: (c) => `Internationella flygplatser i ${c}`,
    airportsSub: "Officiella internationella ankomstflygplatser och IATA-koder",
    airportsBadge: (n) => `${n} internationella flygplatser`,
    routesTitle: (c) => `Avstånd och transporter mellan städer i ${c}`,
    routesSub: "Avstånd i km och restider med bil eller inrikesflyg",
    km: "km",
    best: "Bäst",
    recommended: "Rekommenderas",
    noFlight: "Landtransport med bil (inget inrikesflyg krävs)"
  },
  ka: {
    airportsTitle: (c) => `საერთაშორისო აეროპორტები — ${c}`,
    airportsSub: "ოფიციალური საერთაშორისო ჩამოფრენის აეროპორტები და IATA კოდები",
    airportsBadge: (n) => `${n} საერთაშორისო აეროპორტი`,
    routesTitle: (c) => `ქალაქებს შორის მანძილები და ტრანსპორტი — ${c}`,
    routesSub: "მანძილი კილომეტრებში და მგზავრობის დრო მანქანით ან შიდა ფრენით",
    km: "კმ",
    best: "საუკეთესო",
    recommended: "რეკომენდებული",
    noFlight: "სახმელეთო მგზავრობა მანქანით (შიდა ფრენა არ არის საჭირო)"
  },
  ru: {
    airportsTitle: (c) => `Международные аэропорты: ${c}`,
    airportsSub: "Официальные международные аэропорты прилёта и коды IATA",
    airportsBadge: (n) => `${n} междунар. аэропорта`,
    routesTitle: (c) => `Расстояния и транспорт между городами: ${c}`,
    routesSub: "Расстояние в км и время в пути на автомобиле или внутреннем рейсе",
    km: "км",
    best: "Оптимально",
    recommended: "Рекомендуем",
    noFlight: "Наземный трансфер на авто (внутренний перелёт не требуется)"
  },
  zh: {
    airportsTitle: (c) => `${c}国际机场`,
    airportsSub: "官方国际抵达机场及 IATA 预订代码",
    airportsBadge: (n) => `${n} 个国际机场`,
    routesTitle: (c) => `${c}城市间距离与交通方式`,
    routesSub: "以公里为单位的距离以及驾车或国内航班的行程时间",
    km: "公里",
    best: "最佳选择",
    recommended: "推荐",
    noFlight: "陆路驾车接送（无需国内航班）"
  },
  hi: {
    airportsTitle: (c) => `${c} में अंतर्राष्ट्रीय हवाई अड्डे`,
    airportsSub: "आधिकारिक अंतर्राष्ट्रीय आगमन हवाई अड्डे और IATA कोड",
    airportsBadge: (n) => `${n} अंतर्राष्ट्रीय हवाई अड्डे`,
    routesTitle: (c) => `${c} में शहरों के बीच की दूरी और परिवहन`,
    routesSub: "किमी में दूरी और कार या घरेलू उड़ान द्वारा यात्रा का समय",
    km: "किमी",
    best: "सर्वोत्तम",
    recommended: "अनुशंसित",
    noFlight: "कार द्वारा सड़क यात्रा (घरेलू उड़ान की आवश्यकता नहीं)"
  }
};

const AIRPORT_NAMES_I18N: Record<string, Record<string, { name: string; city: string }>> = {
  TBS: {
    tr: { name: "Tiflis Uluslararası Havalimanı", city: "Tiflis" },
    sv: { name: "Tbilisi internationella flygplats", city: "Tbilisi" },
    ka: { name: "თბილისის საერთაშორისო აეროპორტი", city: "თბილისი" },
    ru: { name: "Международный аэропорт Тбилиси", city: "Тбилиси" },
    zh: { name: "第比利斯国际机场", city: "第比利斯" },
    hi: { name: "त्बिलिसी अंतर्राष्ट्रीय हवाई अड्डा", city: "त्बिलिसी" }
  },
  BUS: {
    tr: { name: "Batum Uluslararası Havalimanı", city: "Batum" },
    sv: { name: "Batumi internationella flygplats", city: "Batumi" },
    ka: { name: "ბათუმის საერთაშორისო აეროპორტი", city: "ბათუმი" },
    ru: { name: "Международный аэропорт Батуми", city: "Батуми" },
    zh: { name: "巴统国际机场", city: "巴统" },
    hi: { name: "बातुमी अंतर्राष्ट्रीय हवाई अड्डा", city: "बातुमी" }
  },
  KUT: {
    tr: { name: "Kutaisi Uluslararası Havalimanı", city: "Kutaisi" },
    sv: { name: "Kutaisi internationella flygplats", city: "Kutaisi" },
    ka: { name: "ქუთაისის საერთაშორისო აეროპორტი", city: "ქუთაისი" },
    ru: { name: "Международный аэропорт Кутаиси", city: "Кутаиси" },
    zh: { name: "库塔伊西国际机场", city: "库塔伊西" },
    hi: { name: "कुटैसी अंतर्राष्ट्रीय हवाई अड्डा", city: "कुटैसी" }
  },
  IST: {
    tr: { name: "İstanbul Havalimanı", city: "İstanbul" },
    sv: { name: "Istanbuls flygplats", city: "Istanbul" },
    ka: { name: "სტამბოლის საერთაშორისო აეროპორტი", city: "სტამბოლი" },
    ru: { name: "Аэропорт Стамбул", city: "Стамбул" },
    zh: { name: "伊斯坦布尔机场", city: "伊斯坦布尔" },
    hi: { name: "इस्तांबुल हवाई अड्डा", city: "इस्तांबुल" }
  },
  SAW: {
    tr: { name: "Sabiha Gökçen Uluslararası Havalimanı", city: "İstanbul" },
    sv: { name: "Sabiha Gökçen internationella flygplats", city: "Istanbul" },
    ka: { name: "საბიჰა გოქჩენის საერთაშორისო აეროპორტი", city: "სტამბოლი" },
    ru: { name: "Международный аэропорт им. Сабихи Гёкчен", city: "Стамбул" },
    zh: { name: "萨比哈·格克琴国际机场", city: "伊斯坦布尔" },
    hi: { name: "सबिहा गोकसेन अंतर्राष्ट्रीय हवाई अड्डा", city: "इस्तांबुल" }
  },
  TZX: {
    tr: { name: "Trabzon Uluslararası Havalimanı", city: "Trabzon" },
    sv: { name: "Trabzon internationella flygplats", city: "Trabzon" },
    ka: { name: "ტრაპიზონის საერთაშორისო აეროპორტი", city: "ტრაპიზონი" },
    ru: { name: "Международный аэропорт Трабзон", city: "Трабзон" },
    zh: { name: "特拉布宗国际机场", city: "特拉布宗" },
    hi: { name: "ट्रैबज़ोन अंतर्राष्ट्रीय हवाई अड्डा", city: "ट्रैबज़ोन" }
  },
  AYT: {
    tr: { name: "Antalya Havalimanı", city: "Antalya" },
    sv: { name: "Antalya flygplats", city: "Antalya" },
    ka: { name: "ანტალიის საერთაშორისო აეროპორტი", city: "ანტალია" },
    ru: { name: "Аэропорт Анталья", city: "Анталья" },
    zh: { name: "安塔利亚机场", city: "安塔利亚" },
    hi: { name: "अंताल्या हवाई अड्डा", city: "अंताल्या" }
  },
  GYD: {
    tr: { name: "Haydar Aliyev Uluslararası Havalimanı", city: "Bakü" },
    sv: { name: "Heydar Aliyev internationella flygplats", city: "Baku" },
    ka: { name: "ჰეიდარ ალიევის საერთაშორისო აეროპორტი", city: "ბაქო" },
    ru: { name: "Международный аэропорт им. Гейдара Алиева", city: "Баку" },
    zh: { name: "盖达尔·阿利耶夫国际机场", city: "巴库" },
    hi: { name: "हैदर अलीयेव अंतर्राष्ट्रीय हवाई अड्डा", city: "बाकू" }
  },
  GBB: {
    tr: { name: "Kabala Uluslararası Havalimanı", city: "Kabala" },
    sv: { name: "Qabala internationella flygplats", city: "Gabala" },
    ka: { name: "გაბალის საერთაშორისო აეროპორტი", city: "გაბალა" },
    ru: { name: "Международный аэропорт Габала", city: "Габала" },
    zh: { name: "盖贝莱国际机场", city: "盖贝莱" },
    hi: { name: "कबाला अंतर्राष्ट्रीय हवाई अड्डा", city: "गबाला" }
  },
  SJJ: {
    tr: { name: "Saraybosna Uluslararası Havalimanı", city: "Saraybosna" },
    sv: { name: "Sarajevo internationella flygplats", city: "Sarajevo" },
    ka: { name: "სარაევოს საერთაშორისო აეროპორტი", city: "სარაევო" },
    ru: { name: "Международный аэропорт Сараево", city: "Сараево" },
    zh: { name: "萨拉热窝国际机场", city: "萨拉热窝" },
    hi: { name: "साराजेवो अंतर्राष्ट्रीय हवाई अड्डा", city: "साराजेवो" }
  },
  OMO: {
    tr: { name: "Mostar Uluslararası Havalimanı", city: "Mostar" },
    sv: { name: "Mostar internationella flygplats", city: "Mostar" },
    ka: { name: "მოსტარის საერთაშორისო აეროპორტი", city: "მოსტარი" },
    ru: { name: "Международный аэропорт Мостар", city: "Мостар" },
    zh: { name: "莫斯塔尔国际机场", city: "莫斯塔尔" },
    hi: { name: "मोस्टार अंतर्राष्ट्रीय हवाई अड्डा", city: "मोस्टार" }
  },
  DOH: {
    tr: { name: "Hamad Uluslararası Havalimanı", city: "Doha" },
    sv: { name: "Hamad internationella flygplats", city: "Doha" },
    ka: { name: "ჰამადის საერთაშორისო აეროპორტი", city: "დოჰა" },
    ru: { name: "Международный аэропорт Хамад", city: "Доха" },
    zh: { name: "哈马德国际机场", city: "多哈" },
    hi: { name: "हमाद अंतर्राष्ट्रीय हवाई अड्डा", city: "दोहा" }
  },
  DXB: {
    tr: { name: "Dubai Uluslararası Havalimanı", city: "Dubai" },
    sv: { name: "Dubai internationella flygplats", city: "Dubai" },
    ka: { name: "დუბაის საერთაშორისო აეროპორტი", city: "დუბაი" },
    ru: { name: "Международный аэропорт Дубай", city: "Дубай" },
    zh: { name: "迪拜国际机场", city: "迪拜" },
    hi: { name: "दुबई अंतर्राष्ट्रीय हवाई अड्डा", city: "दुबई" }
  },
  AUH: {
    tr: { name: "Zayed Uluslararası Havalimanı", city: "Abu Dabi" },
    sv: { name: "Zayed internationella flygplats", city: "Abu Dhabi" },
    ka: { name: "ზაიედის საერთაშორისო აეროპორტი", city: "აბუ-დაბი" },
    ru: { name: "Международный аэропорт Заид", city: "Абу-Даби" },
    zh: { name: "扎耶德国际机场", city: "阿布扎比" },
    hi: { name: "जायद अंतर्राष्ट्रीय हवाई अड्डा", city: "अबू धाबी" }
  },
  SHJ: {
    tr: { name: "Şarika Uluslararası Havalimanı", city: "Şarika" },
    sv: { name: "Sharjah internationella flygplats", city: "Sharjah" },
    ka: { name: "შარჯას საერთაშორისო აეროპორტი", city: "შარჯა" },
    ru: { name: "Международный аэропорт Шарджа", city: "Шарджа" },
    zh: { name: "沙迦国际机场", city: "沙迦" },
    hi: { name: "शारजाह अंतर्राष्ट्रीय हवाई अड्डा", city: "शारजाह" }
  },
  RUH: {
    tr: { name: "Kral Halid Uluslararası Havalimanı", city: "Riyad" },
    sv: { name: "King Khalid internationella flygplats", city: "Riyadh" },
    ka: { name: "მეფე ხალიდის საერთაშორისო აეროპორტი", city: "ერ-რიადი" },
    ru: { name: "Международный аэропорт им. короля Халида", city: "Эр-Рияд" },
    zh: { name: "哈立德国王国际机场", city: "利雅得" },
    hi: { name: "किंग खालिद अंतर्राष्ट्रीय हवाई अड्डा", city: "रियाद" }
  },
  JED: {
    tr: { name: "Kral Abdülaziz Uluslararası Havalimanı", city: "Cidde" },
    sv: { name: "King Abdulaziz internationella flygplats", city: "Jeddah" },
    ka: { name: "მეფე აბდულაზიზის საერთაშორისო აეროპორტი", city: "ჯიდა" },
    ru: { name: "Международный аэропорт им. короля Абдул-Азиза", city: "Джидда" },
    zh: { name: "阿卜杜勒-阿齐兹国王国际机场", city: "吉达" },
    hi: { name: "किंग अब्दुलअजीज अंतर्राष्ट्रीय हवाई अड्डा", city: "जेद्दा" }
  },
  DMM: {
    tr: { name: "Kral Fahd Uluslararası Havalimanı", city: "Dammam" },
    sv: { name: "King Fahd internationella flygplats", city: "Dammam" },
    ka: { name: "მეფე ფაჰდის საერთაშორისო აეროპორტი", city: "დამამი" },
    ru: { name: "Международный аэропорт им. короля Фахда", city: "Даммам" },
    zh: { name: "法赫德国王国际机场", city: "达曼" },
    hi: { name: "किंग फहद अंतर्राष्ट्रीय हवाई अड्डा", city: "दम्माम" }
  },
  ULH: {
    tr: { name: "El-Ula Uluslararası Havalimanı", city: "El-Ula" },
    sv: { name: "AlUla internationella flygplats", city: "AlUla" },
    ka: { name: "ალ-ულას საერთაშორისო აეროპორტი", city: "ალ-ულა" },
    ru: { name: "Международный аэропорт Аль-Ула", city: "Аль-Ула" },
    zh: { name: "埃尔奥拉国际机场", city: "埃尔奥拉" },
    hi: { name: "अल-उला अंतर्राष्ट्रीय हवाई अड्डा", city: "अल-उला" }
  }
};

const CITY_PLACE_I18N: Record<string, Record<string, string>> = {
  "Tbilisi": { tr: "Tiflis", sv: "Tbilisi", ka: "თბილისი", ru: "Тбилиси", zh: "第比利斯", hi: "त्बिलिसी" },
  "Batumi": { tr: "Batum", sv: "Batumi", ka: "ბათუმი", ru: "Батуми", zh: "巴统", hi: "बातुमी" },
  "Kazbegi": { tr: "Kazbegi", sv: "Kazbegi", ka: "ყაზბეგი", ru: "Казбеги", zh: "卡兹别克", hi: "काज़बेगी" },
  "Gudauri": { tr: "Gudauri", sv: "Gudauri", ka: "გუდაური", ru: "Гудаури", zh: "古达乌里", hi: "गुदाउरी" },
  "Borjomi": { tr: "Borjomi", sv: "Borjomi", ka: "ბორჯომი", ru: "Боржоми", zh: "博尔жо米", hi: "बोरजोमी" },
  "Kutaisi": { tr: "Kutaisi", sv: "Kutaisi", ka: "ქუთაისი", ru: "Кутаиси", zh: "库塔伊西", hi: "कुटैसी" },
  "Mestia": { tr: "Mestia (Svaneti)", sv: "Mestia (Svaneti)", ka: "მესტია (სვანეთი)", ru: "Местиа (Сванетия)", zh: "梅斯蒂亚（斯瓦涅季）", hi: "मेस्टिया (स्वानेती)" },
  "Ushguli": { tr: "Uşguli", sv: "Usjguli", ka: "უშგული", ru: "Ушгули", zh: "乌树故里", hi: "उशगुली" },
  "Istanbul": { tr: "İstanbul", sv: "Istanbul", ka: "სტამბოლი", ru: "Стамбул", zh: "伊斯坦布尔", hi: "इस्तांबुल" },
  "Trabzon": { tr: "Trabzon", sv: "Trabzon", ka: "ტრაპიზონი", ru: "Трабзон", zh: "特拉布宗", hi: "ट्रैबज़ोन" },
  "Antalya": { tr: "Antalya", sv: "Antalya", ka: "ანტალია", ru: "Анталья", zh: "安塔利亚", hi: "अंताल्या" },
  "Cappadocia": { tr: "Kapadokya", sv: "Kappadokien", ka: "კაპადოკია", ru: "Каппадокия", zh: "卡帕多奇亚", hi: "कप्पाडोसिया" },
  "Uzungöl": { tr: "Uzungöl", sv: "Uzungöl", ka: "უზუნგოლი", ru: "Узунгёль", zh: "乌宗湖", hi: "उज़ुंगोल" },
  "Baku": { tr: "Bakü", sv: "Baku", ka: "ბაქო", ru: "Баку", zh: "巴库", hi: "बाकू" },
  "Gabala": { tr: "Kabala", sv: "Gabala", ka: "გაბალა", ru: "Габала", zh: "盖贝莱", hi: "गबाला" },
  "Quba": { tr: "Kuba", sv: "Quba", ka: "ყუბა", ru: "Губа", zh: "库巴", hi: "कुबा" },
  "Sheki": { tr: "Şeki", sv: "Sheki", ka: "შექი", ru: "Шеки", zh: "舍基", hi: "शेकी" },
  "Sarajevo": { tr: "Saraybosna", sv: "Sarajevo", ka: "სარაევო", ru: "Сараево", zh: "萨拉热窝", hi: "साराजेवो" },
  "Mostar": { tr: "Mostar", sv: "Mostar", ka: "მოსტარი", ru: "Мостар", zh: "莫斯塔尔", hi: "मोस्टार" },
  "Jajce": { tr: "Yayçe", sv: "Jajce", ka: "იაიცე", ru: "Яйце", zh: "亚伊采", hi: "जाजसे" },
  "Bihać": { tr: "Bihać", sv: "Bihać", ka: "ბიჰაჩი", ru: "Бихач", zh: "比哈奇", hi: "बिहाच" },
  "Riyadh": { tr: "Riyad", sv: "Riyadh", ka: "ერ-რიადი", ru: "Эр-Рияд", zh: "利雅得", hi: "रियाद" },
  "Jeddah": { tr: "Cidde", sv: "Jeddah", ka: "ჯიდა", ru: "Джидда", zh: "吉达", hi: "जेद्दा" },
  "AlUla": { tr: "El-Ula", sv: "AlUla", ka: "ალ-ულა", ru: "Аль-Ула", zh: "埃尔奥拉", hi: "अल-उला" },
  "Dubai": { tr: "Dubai", sv: "Dubai", ka: "დუბაი", ru: "Дубай", zh: "迪拜", hi: "दुबई" },
  "Abu Dhabi": { tr: "Abu Dabi", sv: "Abu Dhabi", ka: "აბუ-დაბი", ru: "Абу-Даби", zh: "阿布扎比", hi: "अबू धाबी" },
  "Ras Al Khaimah": { tr: "Resü'l-Hayme", sv: "Ras Al Khaimah", ka: "რას-ელ-ხაიმა", ru: "Рас-эль-Хайма", zh: "哈伊马角", hi: "रास अल खैमाह" },
  "Doha": { tr: "Doha", sv: "Doha", ka: "დოჰა", ru: "Доха", zh: "多哈", hi: "दोहा" },
  "Lusail": { tr: "Lusail", sv: "Lusail", ka: "ლუსაილი", ru: "Лусаил", zh: "卢赛尔", hi: "लुसैल" },
  "Al Khor": { tr: "El-Hor", sv: "Al Khor", ka: "ალ-ხორი", ru: "Эль-Хаур", zh: "豪尔", hi: "अल खोर" },
  "Bangkok": { tr: "Bangkok", sv: "Bangkok", ka: "ბანგკოკი", ru: "Бангкок", zh: "曼谷", hi: "बैंकॉक" },
  "Phuket": { tr: "Phuket", sv: "Phuket", ka: "ფუკეტი", ru: "Пхукет", zh: "普吉岛", hi: "फुकेत" },
  "Pattaya": { tr: "Pattaya", sv: "Pattaya", ka: "პატაია", ru: "Паттайя", zh: "芭堤雅", hi: "पटाया" },
  "Kuala Lumpur": { tr: "Kuala Lumpur", sv: "Kuala Lumpur", ka: "კუალა-ლუმპური", ru: "Куала-Лумпур", zh: "吉隆坡", hi: "कुआलालंपुर" },
  "Langkawi": { tr: "Langkawi", sv: "Langkawi", ka: "ლანგკავი", ru: "Лангкави", zh: "兰卡威", hi: "लंगकावी" },
  "Penang": { tr: "Penang", sv: "Penang", ka: "პენანგი", ru: "Пенанг", zh: "槟城", hi: "पेनांग" },
  "Jakarta": { tr: "Cakarta", sv: "Jakarta", ka: "ჯაკარტა", ru: "Джакарта", zh: "雅加达", hi: "जकार्ता" },
  "Bali": { tr: "Bali", sv: "Bali", ka: "ბალი", ru: "Бали", zh: "巴厘岛", hi: "बाली" },
  "Puncak": { tr: "Puncak", sv: "Puncak", ka: "პუნჩაკი", ru: "Пунчак", zh: "茂物峰", hi: "पुनकाक" },
  "Malé Airport": { tr: "Malé Havalimanı", sv: "Malé flygplats", ka: "მალეს აეროპორტი", ru: "Аэропорт Мале", zh: "马累机场", hi: "माले हवाई अड्डा" },
  "Nearby Resorts": { tr: "Yakın Tatil Köyleri", sv: "Närliggande resorter", ka: "ახლომდებარე კურორტები", ru: "Ближайшие курорты", zh: "周边度假村", hi: "नज़दीकी रिसॉर्ट्स" },
  "Outer Atolls": { tr: "Uzak Adalar", sv: "Yttre atoller", ka: "შორეული ატოლები", ru: "Дальние атоллы", zh: "外环礁岛屿", hi: "बाहरी द्वीप समूह" },
  "Vienna": { tr: "Viyana", sv: "Wien", ka: "ვენა", ru: "Вена", zh: "维也纳", hi: "वियना" },
  "Salzburg": { tr: "Salzburg", sv: "Salzburg", ka: "ზალცბურგი", ru: "Зальцбург", zh: "萨尔茨堡", hi: "साल्ज़बर्ग" },
  "Zell am See": { tr: "Zell am See", sv: "Zell am See", ka: "ცელ-ამ-ზეე", ru: "Целль-ам-Зе", zh: "滨湖采尔", hi: "ज़ेल एम सी" },
  "Zurich": { tr: "Zürih", sv: "Zürich", ka: "ციურიხი", ru: "Цюрих", zh: "苏黎世", hi: "ज़्यूरिख" },
  "Interlaken": { tr: "Interlaken", sv: "Interlaken", ka: "ინტერლაკენი", ru: "Интерлакен", zh: "因特拉肯", hi: "इंटरलेकन" },
  "Geneva": { tr: "Cenevre", sv: "Genève", ka: "ჟენევა", ru: "Женева", zh: "日内瓦", hi: "जिनेवा" },
  "Rome": { tr: "Roma", sv: "Rom", ka: "რომი", ru: "Рим", zh: "罗马", hi: "रोम" },
  "Milan": { tr: "Milano", sv: "Milano", ka: "მილანი", ru: "Милан", zh: "米兰", hi: "मिलान" },
  "Venice": { tr: "Venedik", sv: "Venedig", ka: "ვენეცია", ru: "Венеция", zh: "威尼斯", hi: "वेनिस" },
  "Paris": { tr: "Paris", sv: "Paris", ka: "პარიზი", ru: "Париж", zh: "巴黎", hi: "पेरिस" },
  "Nice": { tr: "Nice", sv: "Nice", ka: "ნიცა", ru: "Ницца", zh: "尼斯", hi: "नीस" },
  "Cannes": { tr: "Cannes", sv: "Cannes", ka: "კანი", ru: "Канны", zh: "戛纳", hi: "कान" },
  "Madrid": { tr: "Madrid", sv: "Madrid", ka: "მადრიდი", ru: "Мадрид", zh: "马德里", hi: "मैड्रिड" },
  "Barcelona": { tr: "Barselona", sv: "Barcelona", ka: "ბარსელონა", ru: "Барселона", zh: "巴塞罗那", hi: "बार्सिलोना" },
  "Valencia": { tr: "Valensiya", sv: "Valencia", ka: "ვალენსია", ru: "Валенсия", zh: "瓦伦西亚", hi: "वालेंसिया" }
};

function localizePlace(ar: string, en: string, lang: string): string {
  if (lang === "ar") return ar;
  return CITY_PLACE_I18N[en]?.[lang] || en;
}

function localizeAirport(ap: { code: string; nameAr: string; nameEn: string; cityAr: string; cityEn: string }, lang: string) {
  if (lang === "ar") return { name: ap.nameAr, city: ap.cityAr };
  const custom = AIRPORT_NAMES_I18N[ap.code]?.[lang];
  if (custom) return custom;
  const city = CITY_PLACE_I18N[ap.cityEn]?.[lang] || ap.cityEn;
  const suffixMap: Record<string, string> = {
    tr: "Uluslararası Havalimanı",
    sv: "internationella flygplats",
    ka: "საერთაშორისო აეროპორტი",
    ru: "Международный аэропорт",
    zh: "国际机场",
    hi: "अंतर्राष्ट्रीय हवाई अड्डा"
  };
  if (lang !== "en" && suffixMap[lang]) {
    const base = ap.nameEn.replace(/International Airport|Airport/gi, "").trim();
    const localizedBase = CITY_PLACE_I18N[base]?.[lang] || base;
    return {
      name: lang === "ru" ? `${suffixMap[lang]} ${localizedBase}` : `${localizedBase} ${suffixMap[lang]}`,
      city
    };
  }
  return { name: ap.nameEn, city };
}

function localizeDurationText(ar: string, en: string, lang: string): string {
  if (lang === "ar") return ar;
  if (lang === "en") return en;
  const replacements: Record<string, [RegExp, string][]> = {
    tr: [
      [/(\d+(?:\.\d+)?)\s*hrs?\s*by car/gi, "$1 saat araçla"],
      [/(\d+)h\s*(\d+)m\s*by car/gi, "$1 sa $2 dk araçla"],
      [/(\d+)\s*mins?\s*by car/gi, "$1 dk araçla"],
      [/(\d+)h\s*(\d+)m\s*domestic flight/gi, "$1 sa $2 dk iç hat uçuşu"],
      [/(\d+)\s*hrs?\s*domestic flight/gi, "$1 saat iç hat uçuşu"],
      [/(\d+)\s*mins?\s*domestic flight/gi, "$1 dk iç hat uçuşu"],
      [/\(Very long\)/gi, "(Çok uzun)"],
      [/drive \+ ferry/gi, "araç + feribot"],
      [/\+ ferry \(Impractical\)/gi, "+ feribot (Pratik değil)"],
      [/by speedboat/gi, "sürat teknesiyle"],
      [/No road access \(Islands\)/gi, "Karayolu erişimi yok (Adalar)"],
      [/seaplane \/ flight/gi, "deniz uçağı / iç hat uçuşu"],
      [/mins/gi, "dk"]
    ],
    sv: [
      [/(\d+(?:\.\d+)?)\s*hrs?\s*by car/gi, "$1 tim med bil"],
      [/(\d+)h\s*(\d+)m\s*by car/gi, "$1 tim $2 min med bil"],
      [/(\d+)\s*mins?\s*by car/gi, "$1 min med bil"],
      [/(\d+)h\s*(\d+)m\s*domestic flight/gi, "$1 tim $2 min inrikesflyg"],
      [/(\d+)\s*hrs?\s*domestic flight/gi, "$1 tim inrikesflyg"],
      [/(\d+)\s*mins?\s*domestic flight/gi, "$1 min inrikesflyg"],
      [/\(Very long\)/gi, "(Mycket lång)"],
      [/drive \+ ferry/gi, "bil + färja"],
      [/\+ ferry \(Impractical\)/gi, "+ färja (Opraktiskt)"],
      [/by speedboat/gi, "med motorbåt"],
      [/No road access \(Islands\)/gi, "Ingen vägförbindelse (Öar)"],
      [/seaplane \/ flight/gi, "sjöflygplan / inrikesflyg"],
      [/mins/gi, "min"]
    ],
    ka: [
      [/(\d+(?:\.\d+)?)\s*hrs?\s*by car/gi, "$1 სთ მანქანით"],
      [/(\d+)h\s*(\d+)m\s*by car/gi, "$1 სთ $2 წთ მანქანით"],
      [/(\d+)\s*mins?\s*by car/gi, "$1 წთ მანქანით"],
      [/(\d+)h\s*(\d+)m\s*domestic flight/gi, "$1 სთ $2 წთ შიდა ფრენა"],
      [/(\d+)\s*hrs?\s*domestic flight/gi, "$1 სთ შიდა ფრენა"],
      [/(\d+)\s*mins?\s*domestic flight/gi, "$1 წთ შიდა ფრენა"],
      [/\(Very long\)/gi, "(ძალიან ხანგრძლივი)"],
      [/drive \+ ferry/gi, "მანქანა + ბორანი"],
      [/\+ ferry \(Impractical\)/gi, "+ ბორანი (არაპრაქტიკული)"],
      [/by speedboat/gi, "სწრაფი კატარღით"],
      [/No road access \(Islands\)/gi, "საავტომობილო გზა არ არის (კუნძულები)"],
      [/seaplane \/ flight/gi, "ჰიდროპლანი / ფრენა"],
      [/mins/gi, "წთ"]
    ],
    ru: [
      [/(\d+(?:\.\d+)?)\s*hrs?\s*by car/gi, "$1 ч на авто"],
      [/(\d+)h\s*(\d+)m\s*by car/gi, "$1 ч $2 мин на авто"],
      [/(\d+)\s*mins?\s*by car/gi, "$1 мин на авто"],
      [/(\d+)h\s*(\d+)m\s*domestic flight/gi, "$1 ч $2 мин внутренний рейс"],
      [/(\d+)\s*hrs?\s*domestic flight/gi, "$1 ч внутренний рейс"],
      [/(\d+)\s*mins?\s*domestic flight/gi, "$1 мин внутренний рейс"],
      [/\(Very long\)/gi, "(Очень долго)"],
      [/drive \+ ferry/gi, "авто + паром"],
      [/\+ ferry \(Impractical\)/gi, "+ паром (Непрактично)"],
      [/by speedboat/gi, "на скоростном катере"],
      [/No road access \(Islands\)/gi, "Нет автодороги (Острова)"],
      [/seaplane \/ flight/gi, "гидросамолёт / рейс"],
      [/mins/gi, "мин"]
    ],
    zh: [
      [/(\d+(?:\.\d+)?)\s*hrs?\s*by car/gi, "驾车 $1 小时"],
      [/(\d+)h\s*(\d+)m\s*by car/gi, "驾车 $1 小时 $2 分钟"],
      [/(\d+)\s*mins?\s*by car/gi, "驾车 $1 分钟"],
      [/(\d+)h\s*(\d+)m\s*domestic flight/gi, "国内航班 $1 小时 $2 分钟"],
      [/(\d+)\s*hrs?\s*domestic flight/gi, "国内航班 $1 小时"],
      [/(\d+)\s*mins?\s*domestic flight/gi, "国内航班 $1 分钟"],
      [/\(Very long\)/gi, "（路程较长）"],
      [/drive \+ ferry/gi, "驾车 + 渡轮"],
      [/\+ ferry \(Impractical\)/gi, "+ 渡轮（不推荐）"],
      [/by speedboat/gi, "快艇接驳"],
      [/No road access \(Islands\)/gi, "无公路直达（海岛）"],
      [/seaplane \/ flight/gi, "水上飞机 / 航班"],
      [/mins/gi, "分钟"]
    ],
    hi: [
      [/(\d+(?:\.\d+)?)\s*hrs?\s*by car/gi, "कार द्वारा $1 घंटे"],
      [/(\d+)h\s*(\d+)m\s*by car/gi, "कार द्वारा $1 घंटे $2 मिनट"],
      [/(\d+)\s*mins?\s*by car/gi, "कार द्वारा $1 मिनट"],
      [/(\d+)h\s*(\d+)m\s*domestic flight/gi, "घरेलू उड़ान $1 घंटे $2 मिनट"],
      [/(\d+)\s*hrs?\s*domestic flight/gi, "घरेलू उड़ान $1 घंटे"],
      [/(\d+)\s*mins?\s*domestic flight/gi, "घरेलू उड़ान $1 मिनट"],
      [/\(Very long\)/gi, "(बहुत लंबा)"],
      [/drive \+ ferry/gi, "कार + फेरी"],
      [/\+ ferry \(Impractical\)/gi, "+ फेरी (अव्यावहारिक)"],
      [/by speedboat/gi, "स्पीडबोट द्वारा"],
      [/No road access \(Islands\)/gi, "सड़क मार्ग नहीं (द्वीप)"],
      [/seaplane \/ flight/gi, "सीप्लेन / उड़ान"],
      [/mins/gi, "मिनट"]
    ]
  };
  let out = en;
  for (const [rx, rep] of replacements[lang] || []) {
    out = out.replace(rx, rep);
  }
  return out;
}

const COUNTRY_AIRPORTS: Record<string, { code: string; nameAr: string; nameEn: string; cityAr: string; cityEn: string }[]> = {
  georgia: [
    { code: "TBS", nameAr: "مطار تبليسي الدولي", nameEn: "Tbilisi International Airport", cityAr: "تبليسي", cityEn: "Tbilisi" },
    { code: "BUS", nameAr: "مطار باتومي الدولي", nameEn: "Batumi International Airport", cityAr: "باتومي", cityEn: "Batumi" },
    { code: "KUT", nameAr: "مطار كوتايسي الدولي", nameEn: "Kutaisi International Airport", cityAr: "كوتايسي", cityEn: "Kutaisi" }
  ],
  turkey: [
    { code: "IST", nameAr: "مطار إسطنبول الدولي", nameEn: "Istanbul Airport", cityAr: "إسطنبول", cityEn: "Istanbul" },
    { code: "SAW", nameAr: "مطار صبيحة كوكجن الدولي", nameEn: "Sabiha Gökçen International Airport", cityAr: "إسطنبول", cityEn: "Istanbul" },
    { code: "TZX", nameAr: "مطار طرابزون الدولي", nameEn: "Trabzon International Airport", cityAr: "طرابزون", cityEn: "Trabzon" },
    { code: "AYT", nameAr: "مطار أنطاليا الدولي", nameEn: "Antalya Airport", cityAr: "أنطاليا", cityEn: "Antalya" }
  ],
  azerbaijan: [
    { code: "GYD", nameAr: "مطار حيدر علييف الدولي", nameEn: "Heydar Aliyev International Airport", cityAr: "باكو", cityEn: "Baku" },
    { code: "GBB", nameAr: "مطار غابالا الدولي", nameEn: "Qabala International Airport", cityAr: "غابالا", cityEn: "Gabala" }
  ],
  bosnia: [
    { code: "SJJ", nameAr: "مطار سراييفو الدولي", nameEn: "Sarajevo International Airport", cityAr: "سراييفو", cityEn: "Sarajevo" },
    { code: "OMO", nameAr: "مطار موستار الدولي", nameEn: "Mostar International Airport", cityAr: "موستار", cityEn: "Mostar" }
  ],
  qatar: [
    { code: "DOH", nameAr: "مطار حمد الدولي", nameEn: "Hamad International Airport", cityAr: "الدوحة", cityEn: "Doha" }
  ],
  uae: [
    { code: "DXB", nameAr: "مطار دبي الدولي", nameEn: "Dubai International Airport", cityAr: "دبي", cityEn: "Dubai" },
    { code: "AUH", nameAr: "مطار زايد الدولي", nameEn: "Zayed International Airport", cityAr: "أبوظبي", cityEn: "Abu Dhabi" },
    { code: "SHJ", nameAr: "مطار الشارقة الدولي", nameEn: "Sharjah International Airport", cityAr: "الشارقة", cityEn: "Sharjah" }
  ],
  "saudi-arabia": [
    { code: "RUH", nameAr: "مطار الملك خالد الدولي", nameEn: "King Khalid International Airport", cityAr: "الرياض", cityEn: "Riyadh" },
    { code: "JED", nameAr: "مطار الملك عبدالعزيز الدولي", nameEn: "King Abdulaziz International Airport", cityAr: "جدة", cityEn: "Jeddah" },
    { code: "DMM", nameAr: "مطار الملك فهد الدولي", nameEn: "King Fahd International Airport", cityAr: "الدمام", cityEn: "Dammam" },
    { code: "ULH", nameAr: "مطار العلا الدولي", nameEn: "AlUla International Airport", cityAr: "العلا", cityEn: "AlUla" }
  ],
  thailand: [
    { code: "BKK", nameAr: "مطار سوفارنابومي الدولي", nameEn: "Suvarnabhumi Airport", cityAr: "بانكوك", cityEn: "Bangkok" },
    { code: "HKT", nameAr: "مطار بوكيت الدولي", nameEn: "Phuket International Airport", cityAr: "بوكيت", cityEn: "Phuket" }
  ],
  malaysia: [
    { code: "KUL", nameAr: "مطار كوالالمبور الدولي", nameEn: "Kuala Lumpur International Airport", cityAr: "كوالالمبور", cityEn: "Kuala Lumpur" },
    { code: "LGK", nameAr: "مطار لنكاوي الدولي", nameEn: "Langkawi International Airport", cityAr: "لنكاوي", cityEn: "Langkawi" }
  ],
  indonesia: [
    { code: "DPS", nameAr: "مطار نغوراه راي الدولي", nameEn: "Ngurah Rai International Airport", cityAr: "بالي", cityEn: "Bali" },
    { code: "CGK", nameAr: "مطار سوكارنو هاتا الدولي", nameEn: "Soekarno-Hatta International Airport", cityAr: "جاكرتا", cityEn: "Jakarta" }
  ],
  maldives: [
    { code: "MLE", nameAr: "مطار فيلانا الدولي", nameEn: "Velana International Airport", cityAr: "ماليه", cityEn: "Malé" }
  ],
  austria: [
    { code: "VIE", nameAr: "مطار فيينا الدولي", nameEn: "Vienna International Airport", cityAr: "فيينا", cityEn: "Vienna" },
    { code: "SZG", nameAr: "مطار سالزبورغ الدولي", nameEn: "Salzburg Airport", cityAr: "سالزبورغ", cityEn: "Salzburg" }
  ],
  switzerland: [
    { code: "ZRH", nameAr: "مطار زيورخ الدولي", nameEn: "Zurich Airport", cityAr: "زيورخ", cityEn: "Zurich" },
    { code: "GVA", nameAr: "مطار جنيف الدولي", nameEn: "Geneva Airport", cityAr: "جنيف", cityEn: "Geneva" }
  ],
  italy: [
    { code: "FCO", nameAr: "مطار روما فيوميتشينو الدولي", nameEn: "Rome Fiumicino Airport", cityAr: "روما", cityEn: "Rome" },
    { code: "MXP", nameAr: "مطار ميلانو مالبينسا الدولي", nameEn: "Milan Malpensa Airport", cityAr: "ميلانو", cityEn: "Milan" }
  ],
  france: [
    { code: "CDG", nameAr: "مطار باريس شارل ديغول الدولي", nameEn: "Paris Charles de Gaulle Airport", cityAr: "باريس", cityEn: "Paris" },
    { code: "NCE", nameAr: "مطار نيس كوت دازور الدولي", nameEn: "Nice Côte d'Azur Airport", cityAr: "نيس", cityEn: "Nice" }
  ],
  spain: [
    { code: "BCN", nameAr: "مطار برشلونة الدولي", nameEn: "Barcelona-El Prat Airport", cityAr: "برشلونة", cityEn: "Barcelona" },
    { code: "MAD", nameAr: "مطار مدريد باراخاس الدولي", nameEn: "Adolfo Suárez Madrid-Barajas Airport", cityAr: "مدريد", cityEn: "Madrid" }
  ]
};

type CityRoute = {
  fromAr: string;
  toAr: string;
  fromEn: string;
  toEn: string;
  distanceKm: number;
  driveTimeAr: string;
  driveTimeEn: string;
  flightTimeAr?: string;
  flightTimeEn?: string;
  recommended: "car" | "flight" | "both";
};

const COUNTRY_CITY_ROUTES: Record<string, CityRoute[]> = {
  georgia: [
    { fromAr: "تبليسي", toAr: "باتومي", fromEn: "Tbilisi", toEn: "Batumi", distanceKm: 375, driveTimeAr: "5.5 ساعات بالسيارة", driveTimeEn: "5.5 hrs by car", recommended: "car" },
    { fromAr: "تبليسي", toAr: "كازبيجي", fromEn: "Tbilisi", toEn: "Kazbegi", distanceKm: 155, driveTimeAr: "3 ساعات بالسيارة", driveTimeEn: "3 hrs by car", recommended: "car" },
    { fromAr: "تبليسي", toAr: "غوداوري", fromEn: "Tbilisi", toEn: "Gudauri", distanceKm: 120, driveTimeAr: "ساعتان بالسيارة", driveTimeEn: "2 hrs by car", recommended: "car" },
    { fromAr: "تبليسي", toAr: "بورجومي", fromEn: "Tbilisi", toEn: "Borjomi", distanceKm: 160, driveTimeAr: "ساعتان ونصف بالسيارة", driveTimeEn: "2.5 hrs by car", recommended: "car" },
    { fromAr: "تبليسي", toAr: "كوتايسي", fromEn: "Tbilisi", toEn: "Kutaisi", distanceKm: 230, driveTimeAr: "3.5 ساعات بالسيارة", driveTimeEn: "3.5 hrs by car", recommended: "car" },
    { fromAr: "كوتايسي", toAr: "باتومي", fromEn: "Kutaisi", toEn: "Batumi", distanceKm: 150, driveTimeAr: "ساعتان ونصف بالسيارة", driveTimeEn: "2.5 hrs by car", recommended: "car" },
    { fromAr: "تبليسي", toAr: "ميستيا", fromEn: "Tbilisi", toEn: "Mestia", distanceKm: 465, driveTimeAr: "8.5 ساعات بالسيارة", driveTimeEn: "8.5 hrs by car", flightTimeAr: "50 دقيقة طيران داخلي (ناتاختاري)", flightTimeEn: "50m domestic flight (Natakhtari)", recommended: "both" },
    { fromAr: "كوتايسي", toAr: "ميستيا", fromEn: "Kutaisi", toEn: "Mestia", distanceKm: 235, driveTimeAr: "5 ساعات بالسيارة", driveTimeEn: "5 hrs by car", recommended: "car" },
    { fromAr: "باتومي", toAr: "ميستيا", fromEn: "Batumi", toEn: "Mestia", distanceKm: 265, driveTimeAr: "5.5 ساعات بالسيارة", driveTimeEn: "5.5 hrs by car", recommended: "car" },
    { fromAr: "ميستيا", toAr: "أوشغولي", fromEn: "Mestia", toEn: "Ushguli", distanceKm: 45, driveTimeAr: "ساعتان بالسيارة (دفع رباعي)", driveTimeEn: "2 hrs by car (4x4)", recommended: "car" }
  ],
  turkey: [
    { fromAr: "إسطنبول", toAr: "طرابزون", fromEn: "Istanbul", toEn: "Trabzon", distanceKm: 1065, driveTimeAr: "12 ساعة بالسيارة (طويل جداً)", driveTimeEn: "12 hrs by car (Very long)", flightTimeAr: "ساعة و45 دقيقة طيران داخلي", flightTimeEn: "1h 45m domestic flight", recommended: "flight" },
    { fromAr: "إسطنبول", toAr: "أنطاليا", fromEn: "Istanbul", toEn: "Antalya", distanceKm: 700, driveTimeAr: "8 ساعات بالسيارة", driveTimeEn: "8 hrs by car", flightTimeAr: "ساعة و15 دقيقة طيران داخلي", flightTimeEn: "1h 15m domestic flight", recommended: "flight" },
    { fromAr: "إسطنبول", toAr: "كابادوكيا", fromEn: "Istanbul", toEn: "Cappadocia", distanceKm: 730, driveTimeAr: "8.5 ساعات بالسيارة", driveTimeEn: "8.5 hrs by car", flightTimeAr: "ساعة و20 دقيقة طيران داخلي", flightTimeEn: "1h 20m domestic flight", recommended: "flight" },
    { fromAr: "طرابزون", toAr: "أوزنجول", fromEn: "Trabzon", toEn: "Uzungöl", distanceKm: 95, driveTimeAr: "ساعة ونصف بالسيارة", driveTimeEn: "1.5 hrs by car", recommended: "car" }
  ],
  azerbaijan: [
    { fromAr: "باكو", toAr: "غابالا", fromEn: "Baku", toEn: "Gabala", distanceKm: 215, driveTimeAr: "3 ساعات بالسيارة", driveTimeEn: "3 hrs by car", recommended: "car" },
    { fromAr: "باكو", toAr: "قوبا", fromEn: "Baku", toEn: "Quba", distanceKm: 170, driveTimeAr: "ساعتان و15 دقيقة بالسيارة", driveTimeEn: "2h 15m by car", recommended: "car" },
    { fromAr: "غابالا", toAr: "شيكي", fromEn: "Gabala", toEn: "Sheki", distanceKm: 90, driveTimeAr: "ساعة و20 دقيقة بالسيارة", driveTimeEn: "1h 20m by car", recommended: "car" }
  ],
  bosnia: [
    { fromAr: "سراييفو", toAr: "موستار", fromEn: "Sarajevo", toEn: "Mostar", distanceKm: 130, driveTimeAr: "ساعتان بالسيارة", driveTimeEn: "2 hrs by car", recommended: "car" },
    { fromAr: "سراييفو", toAr: "يايتسا", fromEn: "Sarajevo", toEn: "Jajce", distanceKm: 160, driveTimeAr: "ساعتان ونصف بالسيارة", driveTimeEn: "2.5 hrs by car", recommended: "car" },
    { fromAr: "يايتسا", toAr: "بيهاتش", fromEn: "Jajce", toEn: "Bihać", distanceKm: 150, driveTimeAr: "ساعتان ونصف بالسيارة", driveTimeEn: "2.5 hrs by car", recommended: "car" }
  ],
  "saudi-arabia": [
    { fromAr: "الرياض", toAr: "جدة", fromEn: "Riyadh", toEn: "Jeddah", distanceKm: 950, driveTimeAr: "9.5 ساعات بالسيارة", driveTimeEn: "9.5 hrs by car", flightTimeAr: "ساعة و40 دقيقة طيران داخلي", flightTimeEn: "1h 40m domestic flight", recommended: "flight" },
    { fromAr: "الرياض", toAr: "العلا", fromEn: "Riyadh", toEn: "AlUla", distanceKm: 1030, driveTimeAr: "10 ساعات بالسيارة", driveTimeEn: "10 hrs by car", flightTimeAr: "ساعة و45 دقيقة طيران داخلي", flightTimeEn: "1h 45m domestic flight", recommended: "flight" },
    { fromAr: "جدة", toAr: "العلا", fromEn: "Jeddah", toEn: "AlUla", distanceKm: 700, driveTimeAr: "7 ساعات بالسيارة", driveTimeEn: "7 hrs by car", flightTimeAr: "ساعة و20 دقيقة طيران داخلي", flightTimeEn: "1h 20m domestic flight", recommended: "flight" }
  ],
  uae: [
    { fromAr: "دبي", toAr: "أبوظبي", fromEn: "Dubai", toEn: "Abu Dhabi", distanceKm: 140, driveTimeAr: "ساعة ونصف بالسيارة", driveTimeEn: "1.5 hrs by car", recommended: "car" },
    { fromAr: "دبي", toAr: "رأس الخيمة", fromEn: "Dubai", toEn: "Ras Al Khaimah", distanceKm: 115, driveTimeAr: "ساعة و15 دقيقة بالسيارة", driveTimeEn: "1h 15m by car", recommended: "car" }
  ],
  qatar: [
    { fromAr: "الدوحة", toAr: "لوسيل", fromEn: "Doha", toEn: "Lusail", distanceKm: 22, driveTimeAr: "25 دقيقة بالسيارة", driveTimeEn: "25 mins by car", recommended: "car" },
    { fromAr: "الدوحة", toAr: "الخور", fromEn: "Doha", toEn: "Al Khor", distanceKm: 50, driveTimeAr: "45 دقيقة بالسيارة", driveTimeEn: "45 mins by car", recommended: "car" }
  ],
  thailand: [
    { fromAr: "بانكوك", toAr: "بوكيت", fromEn: "Bangkok", toEn: "Phuket", distanceKm: 840, driveTimeAr: "11 ساعة بالسيارة (طويل جداً)", driveTimeEn: "11 hrs by car (Very long)", flightTimeAr: "ساعة و25 دقيقة طيران داخلي", flightTimeEn: "1h 25m domestic flight", recommended: "flight" },
    { fromAr: "بانكوك", toAr: "باتايا", fromEn: "Bangkok", toEn: "Pattaya", distanceKm: 150, driveTimeAr: "ساعتان بالسيارة", driveTimeEn: "2 hrs by car", recommended: "car" }
  ],
  malaysia: [
    { fromAr: "كوالالمبور", toAr: "لنكاوي", fromEn: "Kuala Lumpur", toEn: "Langkawi", distanceKm: 515, driveTimeAr: "6 ساعات + عبّارة بحرية", driveTimeEn: "6 hrs drive + ferry", flightTimeAr: "ساعة واحدة طيران داخلي", flightTimeEn: "1 hr domestic flight", recommended: "flight" },
    { fromAr: "كوالالمبور", toAr: "بينانغ", fromEn: "Kuala Lumpur", toEn: "Penang", distanceKm: 355, driveTimeAr: "4 ساعات بالسيارة", driveTimeEn: "4 hrs by car", flightTimeAr: "55 دقيقة طيران داخلي", flightTimeEn: "55 mins domestic flight", recommended: "both" }
  ],
  indonesia: [
    { fromAr: "جاكرتا", toAr: "بالي", fromEn: "Jakarta", toEn: "Bali", distanceKm: 1180, driveTimeAr: "16 ساعة + عبّارة (غير عملي)", driveTimeEn: "16 hrs + ferry (Impractical)", flightTimeAr: "ساعة و50 دقيقة طيران داخلي", flightTimeEn: "1h 50m domestic flight", recommended: "flight" },
    { fromAr: "جاكرتا", toAr: "بونشاك (الجبل)", fromEn: "Jakarta", toEn: "Puncak", distanceKm: 85, driveTimeAr: "ساعتان بالسيارة", driveTimeEn: "2 hrs by car", recommended: "car" }
  ],
  maldives: [
    { fromAr: "مطار ماليه", toAr: "المنتجعات القريبة", fromEn: "Malé Airport", toEn: "Nearby Resorts", distanceKm: 25, driveTimeAr: "20 - 45 دقيقة بالقارب السريع", driveTimeEn: "20 - 45 mins by speedboat", recommended: "car" },
    { fromAr: "مطار ماليه", toAr: "الجزر البعيدة", fromEn: "Malé Airport", toEn: "Outer Atolls", distanceKm: 140, driveTimeAr: "غير متاح بالسيارة (جزر منفصلة)", driveTimeEn: "No road access (Islands)", flightTimeAr: "35 دقيقة طيران مائي / داخلي", flightTimeEn: "35 mins seaplane / flight", recommended: "flight" }
  ],
  austria: [
    { fromAr: "فيينا", toAr: "سالزبورغ", fromEn: "Vienna", toEn: "Salzburg", distanceKm: 295, driveTimeAr: "3 ساعات بالسيارة", driveTimeEn: "3 hrs by car", recommended: "car" },
    { fromAr: "سالزبورغ", toAr: "زيلامسي", fromEn: "Salzburg", toEn: "Zell am See", distanceKm: 85, driveTimeAr: "ساعة و15 دقيقة بالسيارة", driveTimeEn: "1h 15m by car", recommended: "car" }
  ],
  switzerland: [
    { fromAr: "زيورخ", toAr: "إنترلاكن", fromEn: "Zurich", toEn: "Interlaken", distanceKm: 120, driveTimeAr: "ساعة و45 دقيقة بالسيارة", driveTimeEn: "1h 45m by car", recommended: "car" },
    { fromAr: "إنترلاكن", toAr: "جنيف", fromEn: "Interlaken", toEn: "Geneva", distanceKm: 215, driveTimeAr: "ساعتان ونصف بالسيارة", driveTimeEn: "2.5 hrs by car", recommended: "car" }
  ],
  italy: [
    { fromAr: "روما", toAr: "ميلانو", fromEn: "Rome", toEn: "Milan", distanceKm: 575, driveTimeAr: "6 ساعات بالسيارة", driveTimeEn: "6 hrs by car", flightTimeAr: "ساعة و10 دقائق طيران داخلي", flightTimeEn: "1h 10m domestic flight", recommended: "both" },
    { fromAr: "ميلانو", toAr: "البندقية (فينيسيا)", fromEn: "Milan", toEn: "Venice", distanceKm: 270, driveTimeAr: "3 ساعات بالسيارة", driveTimeEn: "3 hrs by car", recommended: "car" }
  ],
  france: [
    { fromAr: "باريس", toAr: "نيس (الريفييرا)", fromEn: "Paris", toEn: "Nice", distanceKm: 930, driveTimeAr: "9 ساعات بالسيارة", driveTimeEn: "9 hrs by car", flightTimeAr: "ساعة و30 دقيقة طيران داخلي", flightTimeEn: "1h 30m domestic flight", recommended: "flight" },
    { fromAr: "نيس", toAr: "كان", fromEn: "Nice", toEn: "Cannes", distanceKm: 33, driveTimeAr: "40 دقيقة بالسيارة", driveTimeEn: "40 mins by car", recommended: "car" }
  ],
  spain: [
    { fromAr: "مدريد", toAr: "برشلونة", fromEn: "Madrid", toEn: "Barcelona", distanceKm: 620, driveTimeAr: "6 ساعات و15 دقيقة بالسيارة", driveTimeEn: "6h 15m by car", flightTimeAr: "ساعة و15 دقيقة طيران داخلي", flightTimeEn: "1h 15m domestic flight", recommended: "flight" },
    { fromAr: "برشلونة", toAr: "فالنسيا", fromEn: "Barcelona", toEn: "Valencia", distanceKm: 350, driveTimeAr: "3 ساعات و45 دقيقة بالسيارة", driveTimeEn: "3h 45m by car", recommended: "car" }
  ]
};

type CitySeasonalActivity = {
  summerAr: string;
  winterAr: string;
  summerEn: string;
  winterEn: string;
};

const SEASONAL_UI_I18N: Record<string, { title: string; subtitle: string; explore: string; summer: string; winter: string }> = {
  ar: {
    title: "الفعاليات والأنشطة لكل مدينة (صيفاً وشتاءً)",
    subtitle: "ملخص سريع لأبرز ما يميز كل مدينة حسب موسم سفرك لتختار الأنسب لبرنامجك",
    explore: "المعالم ←",
    summer: "صيفاً",
    winter: "شتاءً",
  },
  en: {
    title: "Seasonal Activities by City (Summer & Winter)",
    subtitle: "Quick guide to what each city offers in summer and winter to plan your itinerary",
    explore: "Explore →",
    summer: "Summer",
    winter: "Winter",
  },
  tr: {
    title: "Şehirlere Göre Mevsimlik Aktiviteler (Yaz & Kış)",
    subtitle: "Programınızı planlamak için her şehrin yaz ve kış aylarında sunduklarına hızlı bir bakış",
    explore: "Keşfet →",
    summer: "Yaz",
    winter: "Kış",
  },
  sv: {
    title: "Säsongsaktiviteter per stad (sommar & vinter)",
    subtitle: "Snabbguide till vad varje stad erbjuder under sommar och vinter för din resplan",
    explore: "Utforska →",
    summer: "Sommar",
    winter: "Vinter",
  },
  ru: {
    title: "Сезонные активности по городам (лето и зима)",
    subtitle: "Краткий гид о том, что предлагает каждый город летом и зимой для планирования маршрута",
    explore: "Обзор →",
    summer: "Лето",
    winter: "Зима",
  },
  zh: {
    title: "各城市季节性活动（夏季与冬季）",
    subtitle: "快速了解每座城市在夏季和冬季的特色体验，轻松规划行程",
    explore: "探索 →",
    summer: "夏季",
    winter: "冬季",
  },
  hi: {
    title: "शहर के अनुसार मौसमी गतिविधियाँ (गर्मी और सर्दी)",
    subtitle: "अपनी यात्रा की योजना बनाने के लिए हर शहर में गर्मी और सर्दी के मुख्य आकर्षणों की त्वरित गाइड",
    explore: "देखें →",
    summer: "गर्मी",
    winter: "सर्दी",
  },
  ka: {
    title: "სეზონური აქტივობები ქალაქების მიხედვით (ზაფხული და ზამთარი)",
    subtitle: "მოკლე გზამკვლევი, თუ რას სთავაზობს თითოეული ქალაქი ზაფხულსა და ზამთარში",
    explore: "ნახვა →",
    summer: "ზაფხული",
    winter: "ზამთარი",
  },
};

const CITY_SEASONAL_I18N: Record<string, Record<string, { summer: string; winter: string }>> = {
  tbilisi: {
    tr: { summer: "Eski Şehir yürüyüşleri, Narikala teleferiği, Kura nehri tekne turları ve akşam kafeleri.", winter: "Sıcak kükürt hamamları, Mtatsminda füniküleri, kapalı pazarlar ve sıcak kış atmosferi." },
    sv: { summer: "Promenader i Gamla stan, Narikala linbana, båtturer på Kurafloden och kvällskaféer.", winter: "Varma svavelbad, Mtatsminda bergbana, inomhusmarknader och mysig vinterstämning." },
    ru: { summer: "Прогулки по Старому городу, канатка Нарикала, круизы по реке Куре и вечерние кафе.", winter: "Тёплые серные бани, фуникулёр Мтацминда, крытые рынки и уютная зимняя атмосфера." },
    zh: { summer: "老城漫步、纳里卡拉缆车、库拉河游船和晚间咖啡馆。", winter: "温暖硫磺浴、姆塔茨明达缆车、室内集市和温馨冬日氛围。" },
    hi: { summer: "ओल्ड टाउन वॉक, नारिकाला केबल कार, कुरा रिवर क्रूज़ और शाम के कैफ़े।", winter: "गर्म सल्फ़र बाथ, म्तात्समिंडा फ़्यूनिक्युलर, इनडोर बाज़ार और सुहावना सर्द माहौल।" },
    ka: { summer: "ძველ თბილისში სეირნობა, ნარიყალას საბაგირო, მტკვარზე გასეირნება და საღამოს კაფეები.", winter: "თბილი გოგირდის აბანოები, მთაწმინდის ფუნიკულიორი, დახურული ბაზრები და მყუდრო ზამთარი." },
  },
  batumi: {
    tr: { summer: "Karadeniz plajları, Batum Bulvarı, Botanik Bahçesi, yunus gösterisi ve teleferik.", winter: "Sahil spa tesisleri, Alfabe Kulesi, deniz manzaralı kafeler ve sakin sahil yürüyüşleri." },
    sv: { summer: "Svartahavsstränder, Batumi Boulevard, Botaniska trädgården, delfinarium och linbana.", winter: "Spaanläggningar vid havet, Alfabetstornet, kaféer vid kusten och lugna promenader." },
    ru: { summer: "Пляжи Чёрного моря, Батумский бульвар, Ботанический сад, дельфинарий и канатка.", winter: "Прибрежные спа-курорты, Башня Алфавита, кафе у моря и спокойные прогулки." },
    zh: { summer: "黑海海滩、巴统大道、植物园、海豚馆和缆车。", winter: "海滨水疗度假村、字母塔、海景咖啡馆和宁静海岸漫步。" },
    hi: { summer: "ब्लैक सी बीच, बतूमी बुलेवार्ड, बॉटनिकल गार्डन, डॉल्फ़िनेरियम और केबल कार।", winter: "सीसाइड स्पा रिसॉर्ट, अल्फ़ाबेटिक टॉवर, समुद्री कैफ़े और शांत तटीय वॉक।" },
    ka: { summer: "შავი ზღვის პლაჟები, ბათუმის ბულვარი, ბოტანიკური ბაღი, დელფინარიუმი და საბაგირო.", winter: "ზღვისპირა სპა კურორტები, ანბანის კოშკი, ზღვისპირა კაფეები და მშვიდი სეირნობა." },
  },
  gudauri: {
    tr: { summer: "Yamaç paraşütü, yemyeşil dağ yürüyüş parkurları ve yaylada at binme.", winter: "Kayak ve snowboard (Gürcistan'ın en iyi kayak merkezi), kar teleferikleri ve kar motosikleti." },
    sv: { summer: "Skärmflygning, gröna vandringsleder i bergen och ridning på höglandet.", winter: "Skidåkning och snowboard (Georgiens främsta skidort), snölinbanor och snöskoter." },
    ru: { summer: "Парапланеризм, зелёные горные маршруты и конные прогулки в высокогорье.", winter: "Лыжи и сноуборд (лучший курорт Грузии), снежные канатки и снегоходы." },
    zh: { summer: "滑翔伞、翠绿山地徒步和高地骑马。", winter: "滑雪与单板（格鲁吉亚顶级滑雪胜地）、雪地缆车和雪地摩托。" },
    hi: { summer: "पैराग्लाइडिंग, हरे-भरे पहाड़ी ट्रैकिंग ट्रेल्स और घुड़सवारी।", winter: "स्कीइंग और स्नोबोर्डिंग (जॉर्जिया का शीर्ष स्की रिसॉर्ट), स्नो केबल कार और स्नोमोबाइल।" },
    ka: { summer: "პარაპლანით ფრენა, მწვანე სალაშქრო ბილიკები და ცხენით გასეირნება.", winter: "თხილამურებით და სნოუბორდით სრიალი, საბაგიროები და თოვლმავლები." },
  },
  kazbegi: {
    tr: { summer: "Gergeti'ye 4x4 cip turları, Gveleti şelaleleri ve yeşil Kafkas vadileri.", winter: "Karlı Kafkas zirveleri, sıcak dağ kulübeleri ve kış manzarası fotoğrafçılığı." },
    sv: { summer: "4x4 jeepturer till Gergeti, Gveleti vattenfall och gröna Kaukasusdalar.", winter: "Snötäckta Kaukasustoppar, mysiga fjällstugor och vinterfotografering." },
    ru: { summer: "Джип-туры 4x4 к Гергети, водопады Гвелети и зелёные долины Кавказа.", winter: "Заснеженные вершины Кавказа, уютные горные домики и зимняя фотосъёмка." },
    zh: { summer: "四驱吉普车前往格尔盖蒂教堂、格韦莱蒂瀑布和高加索绿色山谷。", winter: "雪覆盖的高加索山峰、温馨山间木屋和冬日风光摄影。" },
    hi: { summer: "गेरगेटी के लिए 4x4 जीप टूर, ग्वेलेटी झरने और हरी-भरी काकेशस घाटियाँ।", winter: "बर्फ़ से ढकी काकेशस चोटियाँ, आरामदायक पहाड़ी केबिन और शीतकालीन फ़ोटोग्राफ़ी।" },
    ka: { summer: "4x4 ჯიპ-ტურები გერგეტში, გველეთის ჩანჩქერები და მწვანე ხეობები.", winter: "თოვლიანი კავკასიონის მწვერვალები, მყუდრო კოტეჯები და ზამთრის ფოტოგრაფია." },
  },
  borjomi: {
    tr: { summer: "Borjomi Milli Parkı, doğal maden suyu kaynakları, teleferik ve orman bisikleti.", winter: "Karlar içinde sıcak kükürt havuzları ve çam ormanlarında huzurlu dinlenme." },
    sv: { summer: "Borjomi nationalpark, naturliga mineralkällor, linbana och skogscykling.", winter: "Varma svavelpooler omgivna av snö och rofyllda tallskogar." },
    ru: { summer: "Национальный парк Боржоми, минеральные источники, канатка и велопрогулки в лесу.", winter: "Горячие серные бассейны среди снега и спокойный отдых в хвойном лесу." },
    zh: { summer: "博尔乔米国家公园、天然矿泉、缆车和森林骑行。", winter: "雪中温泉硫磺池和宁静松林度假。" },
    hi: { summer: "बोर्जोमी नेशनल पार्क, प्राकृतिक मिनरल स्प्रिंग्स, केबल कार और फ़ॉरेस्ट साइक्लिंग।", winter: "बर्फ़ से घिरे गर्म सल्फ़र पूल और शांत देवदार के जंगल।" },
    ka: { summer: "ბორჯომის ეროვნული პარკი, მინერალური წყლები, საბაგირო და ველოგასეირნება.", winter: "თბილი გოგირდის აუზები თოვლში და მშვიდი დასვენება ფიჭვნარში." },
  },
  bakuriani: {
    tr: { summer: "Didveli parkı, ATV turları, aile orman yürüyüşleri ve serin yaz havası.", winter: "Aile dostu kayak, çocuklar için kızak, dağ teleferikleri ve kar eğlencesi." },
    sv: { summer: "Didveli-parken, fyrhjuling (ATV), familjevänliga skogsstigar och svalt sommarklimat.", winter: "Familjevänlig skidåkning, pulka för barn, bergslinbanor och snölek." },
    ru: { summer: "Парк Дидвели, квадроциклы, семейные лесные тропы и прохладная летняя погода.", winter: "Семейное катание на лыжах, санки для детей, канатки и зимние забавы." },
    zh: { summer: "迪德韦利公园、ATV越野车、家庭森林步道和凉爽夏日。", winter: "适合家庭的滑雪、儿童雪橇、山间缆车和玩雪体验。" },
    hi: { summer: "डिडवेली पार्क, ATV क्वाड बाइकिंग, फ़ैमिली फ़ॉरेस्ट ट्रेल्स और ठंडा मौसम।", winter: "परिवार के अनुकूल स्कीइंग, बच्चों के लिए स्लेजिंग और स्नो प्ले।" },
    ka: { summer: "დიდველის პარკი, კვადროციკლები, საოჯახო ბილიკები და გრილი ზაფხული.", winter: "საოჯახო თხილამურები, ციგაობა ბავშვებისთვის და თოვლში გართობა." },
  },
  mestia: {
    tr: { summer: "Tarihi Svan kuleleri, Uşguli köyüne 4x4 turlar ve Chalaadi Buzulu yürüyüşleri.", winter: "Hatsvali ve Tetnuldi merkezlerinde kayak, karlı Kafkas zirveleri ve sıcak dağ atmosferi." },
    sv: { summer: "Historiska Svan-torn, 4x4-turer till byn Usjguli och vandring till Chalaadi-glaciären.", winter: "Skidåkning i Hatsvali och Tetnuldi, snötäckta Kaukasustoppar och mysig fjällstämning." },
    ru: { summer: "Исторические сванские башни, джип-туры 4x4 в Ушгули и походы к леднику Чалаади.", winter: "Катание на лыжах в Хацвали и Тетнулди, заснеженные вершины Кавказа и уютная атмосфера." },
    zh: { summer: "历史悠久的斯万塔楼、四驱车前往乌树故里村以及查拉迪冰川徒步。", winter: "在哈茨瓦利和特特努尔迪滑雪场滑雪、雪覆盖的高加索山峰和温馨山间氛围。" },
    hi: { summer: "ऐतिहासिक स्वान टावर, उशगुली गाँव के लिए 4x4 टूर और चालाडी ग्लेशियर की ट्रैकिंग।", winter: "हात्सवाली और तेतनुल्दी में स्कीइंग, बर्फ़ से ढकी काकेशस चोटियाँ और पहाड़ी माहौल।" },
    ka: { summer: "სვანური კოშკები, 4x4 ტურები უშგულში და ლაშქრობა ჭალაადის მყინვარზე.", winter: "თხილამურებით სრიალი ჰაწვალსა და თეთნულდზე, დათოვლილი კავკასიონი და მყუდრო ატმოსფერო." },
  },
  kutaisi: {
    tr: { summer: "Martvili Kanyonu tekne turları, Prometheus Mağarası ve Okatse Kanyonu yürüyüş yolu.", winter: "Yıl boyu sıcak Prometheus Mağarası turları, tarihi yapılar ve yerel pazarlar." },
    sv: { summer: "Båtturer i Martvili-kanjonen, Prometheusgrottan och skywalk i Okatse-kanjonen.", winter: "Varma grottturer i Prometheus året runt, historiska sevärdheter och lokala basarer." },
    ru: { summer: "Лодочные прогулки по каньону Мартвили, пещера Прометея и каньон Окаце.", winter: "Круглогодичные туры в тёплую пещеру Прометея, исторические места и базары." },
    zh: { summer: "马尔特维利峡谷乘船、普罗米修斯洞穴和奥卡采峡谷空中步道。", winter: "全年温暖的普罗米修斯洞穴游览、历史遗迹和当地集市。" },
    hi: { summer: "मार्टविली कैन्यन बोट राइड, प्रोमेथियस केव और ओकात्से कैन्यन स्काईवॉक।", winter: "साल भर गर्म रहने वाली प्रोमेथियस केव, ऐतिहासिक स्थल और स्थानीय बाज़ार।" },
    ka: { summer: "მარტვილის კანიონში ნავით გასეირნება, პრომეთეს მღვიმე და ოკაცეს კანიონი.", winter: "მთელი წლის განმავლობაში თბილი პრომეთეს მღვიმე, ისტორიული ძეგლები და ბაზრები." },
  },
};

const CITY_SEASONAL_ACTIVITIES: Record<string, CitySeasonalActivity> = {
  // جورجيا
  tbilisi: {
    summerAr: "التجول في البلدة القديمة، تلفريك ناريكالا، رحلات القوارب في نهر كورا، والمقاهي المسائية.",
    winterAr: "الحمامات الكبريتية الدافئة، القطار الجبلي متاتسميندا، الأسواق المغلقة، والأجواء الشتوية الدافئة.",
    summerEn: "Old Town walks, Narikala cable car, Kura river cruises, and evening cafes.",
    winterEn: "Warm sulfur baths, Mtatsminda funicular, indoor markets, and cozy winter vibes."
  },
  batumi: {
    summerAr: "السباحة في البحر الأسود، بوليفارد باتومي، الحديقة النباتية، وعروض الدلافين والتلفريك.",
    winterAr: "الاسترخاء في المنتجعات الساحلية، برج الحروف الأبجدية، المقاهي المطلة على البحر، والحدائق الهادئة.",
    summerEn: "Black Sea beaches, Batumi Boulevard, Botanical Garden, dolphinarium, and cable car.",
    winterEn: "Seaside spa resorts, Alphabetic Tower, oceanfront cafes, and peaceful coastal walks."
  },
  gudauri: {
    summerAr: "الطيران الشراعي (باراغلايدينغ)، مسارات المشي الجبلية الخضراء، وركوب الخيل في المرتفعات.",
    winterAr: "التزلج على الجليد (أكبر منتجع تزلج في جورجيا)، التلفريك الثلجي، والدبابات الثلجية (سنوموبيل).",
    summerEn: "Paragliding, lush mountain hiking trails, and highland horseback riding.",
    winterEn: "Skiing & snowboarding (Georgia's top ski resort), snow cable cars, and snowmobiling."
  },
  kazbegi: {
    summerAr: "رحلات سيارات الدفع الرباعي إلى كنيسة جيرجيتي، شلالات غفيليتي، والطبيعة الجبلية الخضراء.",
    winterAr: "مشاهدة قمم القوقاز المغطاة بالثلوج، الإقامة في الأكواخ الجبلية الدافئة، والتصوير الشتوي.",
    summerEn: "4x4 jeep tours to Gergeti, Gveleti waterfalls, and green Caucasus valleys.",
    winterEn: "Snow-capped Caucasus peaks, cozy mountain cabins, and winter landscape photography."
  },
  borjomi: {
    summerAr: "الحديقة الوطنية، تذوق المياه المعدنية الطبيعية، التلفريك، وركوب الدراجات وسط الغابات.",
    winterAr: "السباحة في المسابح الكبريتية الساخنة وسط الثلوج، والهدوء والاستجمام في الغابات الصنوبرية.",
    summerEn: "Borjomi National Park, natural mineral springs, cable car, and forest cycling.",
    winterEn: "Hot sulfur pools surrounded by snow and tranquil pine forest retreats."
  },
  bakuriani: {
    summerAr: "حديقة ديدفيلي، ركوب الدراجات الرباعية، المسارات الغابية العائلية، والطقس المعتدل.",
    winterAr: "التزلج العائلي، التزحلق بالزلاجات للأطفال، التلفريك الجبلي، وألعاب الثلج.",
    summerEn: "Didveli park, ATV quad biking, family forest trails, and cool summer weather.",
    winterEn: "Family-friendly skiing, sledding for kids, mountain cable cars, and snow play."
  },
  mestia: {
    summerAr: "استكشاف قلاع سفانيتي التاريخية، رحلات الدفع الرباعي إلى قرية أوشغولي، ومسارات المشي الجبلية نحو نهر تشالادي الجليدي.",
    winterAr: "التزلج في منتجعي هاتسفالي وتيتنولدي، مشاهدة جبال القوقاز المغطاة بالثلوج، والأجواء الجبلية التقليدية الدافئة.",
    summerEn: "Historic Svan towers, 4x4 tours to Ushguli village, and scenic hikes to the Chalaadi Glacier.",
    winterEn: "Skiing at Hatsvali and Tetnuldi resorts, snow-covered Caucasus peaks, and cozy traditional mountain vibes."
  },
  kutaisi: {
    summerAr: "وادي مارتفيلي بالقوارب، كهف بروميثيوس، وممشى أوكاتسي المعلق وسط الطبيعة.",
    winterAr: "زيارة كهف بروميثيوس الدافئ طوال العام، والمعالم التاريخية والأسواق الشعبية.",
    summerEn: "Martvili Canyon boat rides, Prometheus Cave, and Okatse Canyon skywalk.",
    winterEn: "Year-round warm Prometheus Cave tours, historic landmarks, and local bazaars."
  },
  // أذربيجان
  baku: {
    summerAr: "كورنيش البوليفارد، المدينة القديمة، جولات اليخوت في بحر قزوين، ومركز حيدر علييف.",
    winterAr: "التسوق في المولات الفاخرة، شارع نظامي، متاحف السجاد والفن، والمطاعم التراثية.",
    summerEn: "Baku Boulevard, Old City (Icherisheher), Caspian boat tours, and Heydar Aliyev Center.",
    winterEn: "Luxury mall shopping, Nizami Street, Carpet Museum, and traditional dining."
  },
  gabala: {
    summerAr: "بحيرة نوهور بالقوارب، شلالات السبع جميلات، مدينة ملاهي غابالاند، وتلفريك توفانداغ.",
    winterAr: "التزلج على الجليد في منتجع توفانداغ، التلفريك فوق الثلوج، والإقامة في المنتجعات الجبلية.",
    summerEn: "Nohur Lake boating, Seven Beauties Waterfall, Gabaland park, and Tufandag cable car.",
    winterEn: "Skiing at Tufandag Resort, snowy cable car rides, and mountain spa stays."
  },
  quba: {
    summerAr: "الطبيعة الجبلية، قرية خيناليق التاريخية، شلالات أفوردجا، وبساتين الفاكهة.",
    winterAr: "منتجع شاهداغ القريب للتزلج، التلفريك الشتوي، والأجواء الثلجية.",
    summerEn: "Mountain scenery, Khinalug village, Afurdja waterfalls, and fruit orchards.",
    winterEn: "Nearby Shahdag ski resort, winter cable cars, and snowy mountain views."
  },
  sheki: {
    summerAr: "قصر خان شيكي، القرى الجبلية الخضراء، وتذوق بقلاوة شيكي الشهيرة.",
    winterAr: "الخانات التاريخية، الحرف اليدوية، والأجواء التراثية الهادئة.",
    summerEn: "Shaki Khan's Palace, green mountain villages, and famous Shaki halva tasting.",
    winterEn: "Historic caravanserais, artisan workshops, and peaceful heritage walks."
  },
  // تركيا
  istanbul: {
    summerAr: "رحلات البوسفور البحرية، جزر الأميرات، الحدائق الكبرى، والتسوق في نيشانتاشي وأورتاكوي.",
    winterAr: "المعالم التاريخية (آيا صوفيا وتوبكابي)، البازار الكبير، الحمامات التركية، والمقاهي.",
    summerEn: "Bosphorus cruises, Princes' Islands, lush parks, and Ortaköy waterfront.",
    winterEn: "Historic landmarks, Grand Bazaar, traditional Turkish hammams, and cozy cafes."
  },
  trabzon: {
    summerAr: "بحيرة أوزنجول، مرتفعات السلطان مراد، دير سوميلا، والطبيعة الخضراء والضباب.",
    winterAr: "مرتفعات زيغانا الثلجية، التسوق في ميدان طرابزون، والينابيع الساخنة القريبة.",
    summerEn: "Uzungöl Lake, Sultan Murat Plateau, Sumela Monastery, and misty green highlands.",
    winterEn: "Snowy Zigana Pass, Trabzon Meydan shopping, and nearby thermal springs."
  },
  antalya: {
    summerAr: "الشواطئ الفيروزية، شلالات دودان، المدينة القديمة كاليتشي، والمنتجعات المائية.",
    winterAr: "الطقس المعتدل المشمس، تلفريك أوليمبوس، والآثار الرومانية في أسبندوس.",
    summerEn: "Turquoise beaches, Düden Waterfalls, Kaleiçi Old Town, and aqua resorts.",
    winterEn: "Mild sunny weather, Olympos cable car, and ancient Roman ruins."
  },
  cappadocia: {
    summerAr: "ركوب المنطاد الهوائي عند الشروق، سفاري الدراجات الرباعية، والوديان الصخرية.",
    winterAr: "المنطاد فوق التلال المغطاة بالثلوج، الإقامة في فنادق الكهوف الدافئة، والمدن تحت الأرض.",
    summerEn: "Sunrise hot air balloons, ATV sunset valleys, and rock-cut valleys.",
    winterEn: "Hot air balloons over snow-dusted fairy chimneys, warm cave hotels, and underground cities."
  },
  // دول الخليج وآسيا وأوروبا
  doha: {
    summerAr: "المتاحف المكيفة (متحف الفن الإسلامي والمتحف الوطني)، مول بلاس فاندوم، وجزيرة المها.",
    winterAr: "سوق واقف، كتارا، اللؤلؤة، رحلات السفاري الصحراوية وخور العديد، والكورنيش.",
    summerEn: "Air-conditioned museums, Place Vendôme Mall, and indoor entertainment.",
    winterEn: "Souq Waqif, Katara, The Pearl, Khor Al Adaid desert safari, and Corniche walks."
  },
  dubai: {
    summerAr: "دبي مول، سكي دبي الثلجي، المتاحف، المنتزهات الترفيهية المغلقة، والمنتجعات.",
    winterAr: "القرية العالمية، دبي ميراكل جاردن، رحلات السفاري الصحراوية، ومارينا دبي.",
    summerEn: "Dubai Mall, Ski Dubai, Museum of the Future, and indoor theme parks.",
    winterEn: "Global Village, Dubai Miracle Garden, desert safaris, and Dubai Marina walks."
  },
  "abu-dhabi": {
    summerAr: "عالم فيراري، سي وورلد، ياس ووتروورلد، اللوفر أبوظبي، وقصر الوطن.",
    winterAr: "جامع الشيخ زايد الكبير، الكورنيش، جزيرة السعديات، ورحلات الصحراء.",
    summerEn: "Ferrari World, SeaWorld, Louvre Abu Dhabi, and Qasr Al Watan.",
    winterEn: "Sheikh Zayed Grand Mosque, Corniche, Saadiyat beaches, and desert retreats."
  },
  riyadh: {
    summerAr: "بوليفارد وورلد، فيا رياض، المتاحف، والمطاعم والمقاهي الفاخرة.",
    winterAr: "موسم الرياض، الدرعية التاريخية (البجيري)، حافة العالم، والمخيمات الصحراوية.",
    summerEn: "Boulevard World, Via Riyadh, museums, and fine dining.",
    winterEn: "Riyadh Season, Historic Diriyah, Edge of the World, and desert camps."
  },
  jeddah: {
    summerAr: "المنتجعات البحرية الخاصة، الغوص في البحر الأحمر، ريد سي مول، والمطاعم البحرية.",
    winterAr: "جدة التاريخية (البلد)، واجهة جدة البحرية، ونادي اليخوت.",
    summerEn: "Private Red Sea resorts, scuba diving, Red Sea Mall, and seafood dining.",
    winterEn: "Historic Al-Balad, Jeddah Waterfront, and Jeddah Yacht Club."
  },
  alula: {
    summerAr: "الاستجمام في المنتجعات الصخرية الفاخرة، المسابح الخاصة، وتأمل النجوم ليلاً.",
    winterAr: "الحِجر (مدائن صالح)، صخرة الفيل، البلدة القديمة، والحفلات والمهرجانات الشتوية.",
    summerEn: "Luxury desert rock resorts, private pools, and night stargazing.",
    winterEn: "Hegra, Elephant Rock, AlUla Old Town, and Winter at Tantora festivals."
  },
  bangkok: {
    summerAr: "الأسواق العائمة، رحلات نهر تشاو فرايا، ومراكز التسوق الكبرى.",
    winterAr: "الطقس المعتدل الجاف، المعابد التاريخية، والأسواق الليلية المفتوحة.",
    summerEn: "Floating markets, Chao Phraya river cruises, and mega malls.",
    winterEn: "Dry pleasant weather, historic palaces, and open-air night markets."
  },
  phuket: {
    summerAr: "المنتجعات الفاخرة، الأنشطة البحرية في الساحل الشرقي، والسبا التايلاندي.",
    winterAr: "أفضل موسم للسباحة والغوص، رحلات جزر في في وجيمس بوند، وشاطئ باتونغ.",
    summerEn: "Luxury pool villas, east coast yacht trips, and Thai spa retreats.",
    winterEn: "Peak beach & diving season, Phi Phi & James Bond island tours."
  },
  "kuala-lumpur": {
    summerAr: "برجا بتروناس التوأم، حدائق بردانا، بوكيت بينتانج، ومرتفعات جنتنج الباردة.",
    winterAr: "الحدائق الاستوائية، عالم ما تحت البحار، التسوق، والرحلات العائلية.",
    summerEn: "Petronas Twin Towers, Perdana Botanical Gardens, Bukit Bintang, and Genting Highlands.",
    winterEn: "Tropical parks, Aquaria KLCC, shopping, and family attractions."
  },
  langkawi: {
    summerAr: "التلفريك والجسر المعلق، رحلات المانغروف البحرية، والشلالات.",
    winterAr: "الشواطئ الصافية، الجيت سكي، الرحلات البحرية بين الجزر، والهدوء.",
    summerEn: "SkyCab & SkyBridge, mangrove river safaris, and waterfalls.",
    winterEn: "Crystal-clear beaches, jet skiing, island hopping, and sunset cruises."
  },
  bali: {
    summerAr: "أفضل موسم جاف للشواطئ في نوسا دوا، مدرجات الأرز في أوبود، والشلالات.",
    winterAr: "منتجعات أوبود وسط الغابات، السبا، الأنشطة الثقافية، والمقاهي المطلة.",
    summerEn: "Peak dry season for Nusa Dua beaches, Ubud rice terraces, and waterfalls.",
    winterEn: "Lush Ubud jungle villas, spa retreats, cultural shows, and scenic cafes."
  },
  jakarta: {
    summerAr: "المنتزهات الترفيهية في أنشول، التسوق، والانطلاق إلى جبل بونشاك القريب.",
    winterAr: "المتاحف، المراكز التجارية الكبرى، والمنتجعات العائلية.",
    summerEn: "Ancol Dreamland, mega malls, and day trips to Puncak highlands.",
    winterEn: "Museums, indoor entertainment, and family resorts."
  },
  male: {
    summerAr: "المنتجعات الخاصة فوق الماء، الغوص، والهدوء بأسعار مناسبة.",
    winterAr: "أفضل طقس مشمس وصافٍ للسباحة، السنوركلينغ، والرحلات البحرية.",
    summerEn: "Overwater villas, diving, and tranquil luxury at great value.",
    winterEn: "Peak sunny weather for swimming, snorkeling, and sunset dolphin cruises."
  },
  vienna: {
    summerAr: "حدائق قصر شونبرون، نهر الدانوب، المقاهي التاريخية، وعربات الخيول.",
    winterAr: "أسواق الشتاء والأعياد الساحرة، دار الأوبرا، المتاحف الإمبراطورية، والمقاهي الدافئة.",
    summerEn: "Schönbrunn Palace gardens, Danube river walks, and historic open cafes.",
    winterEn: "Magical winter markets, Vienna State Opera, imperial museums, and coffee houses."
  },
  "zell-am-see": {
    summerAr: "بحيرة زيلامسي بالقوارب، قمة كابرون الثلجية (مفتوحة صيفاً)، وشلالات كريمل.",
    winterAr: "التزلج على جليد كابرون وزيلامسي، التلفريك الجبلي، والأكواخ الألبية.",
    summerEn: "Lake Zell boating, Kitzsteinhorn glacier (open in summer), and Krimml Waterfalls.",
    winterEn: "Kaprun & Zell am See skiing, snowy cable cars, and cozy alpine chalets."
  },
  zurich: {
    summerAr: "بحيرة زيورخ، السباحة في النهر، شلالات الراين القريبة، والتنزه في البلدة القديمة.",
    winterAr: "المتاحف، التسوق في شارع بانهوف، والانطلاق بالقطار البانورامي إلى جبال الألب.",
    summerEn: "Lake Zurich cruises, nearby Rhine Falls, and Old Town walks.",
    winterEn: "Museums, Bahnhofstrasse shopping, and panoramic Alpine train trips."
  },
  interlaken: {
    summerAr: "الطيران المظلي، البحيرات الفيروزية (ثون وبرينز)، وقمة يونغفراو.",
    winterAr: "التزلج في منطقة يونغفراو، قطارات الثلج الجبلية، والينابيع الدافئة.",
    summerEn: "Paragliding, turquoise Lakes Thun & Brienz, and Jungfraujoch.",
    winterEn: "Jungfrau region skiing, snowy mountain railways, and alpine winter views."
  },
  rome: {
    summerAr: "الحدائق التاريخية، الساحات المفتوحة (نافونا وتريفي)، والجولات المسائية.",
    winterAr: "زيارة الكولوسيوم والمتاحف بدون ازدحام الصيف، والمطاعم الإيطالية الدافئة.",
    summerEn: "Villa Borghese gardens, iconic piazzas & fountains, and evening walks.",
    winterEn: "Colosseum & museums without summer crowds, and cozy trattorias."
  },
  milan: {
    summerAr: "بحيرة كومو القريبة، سطح كاتدرائية الدومو، والتسوق.",
    winterAr: "موسم الموضة والتسوق، دار أوبرا لا سكالا، ورحلات جبال الألب الإيطالية.",
    summerEn: "Nearby Lake Como, Duomo rooftop views, and outdoor dining.",
    winterEn: "Fashion & shopping season, La Scala opera, and nearby Alpine day trips."
  },
  paris: {
    summerAr: "نهر السين، حدائق التويلري ولوكسمبورغ، وقصر فرساي.",
    winterAr: "متحف اللوفر، برج إيفل بإضاءته الشتوية، المقاهي الباريسية، وديزني لاند.",
    summerEn: "Seine river cruises, Tuileries & Luxembourg gardens, and Palace of Versailles.",
    winterEn: "Louvre Museum, sparkling Eiffel Tower, Parisian cafes, and Disneyland."
  },
  nice: {
    summerAr: "شواطئ الريفييرا الفرنسية، ممشى الإنجليز، والرحلات البحرية إلى موناكو وكان.",
    winterAr: "الطقس المتوسطي المعتدل، كرنفال نيس الشتوي، والقرى المطلة على البحر.",
    summerEn: "French Riviera beaches, Promenade des Anglais, and Monaco/Cannes boat trips.",
    winterEn: "Mild Mediterranean sun, Nice Winter Carnival, and coastal hilltop villages."
  },
  barcelona: {
    summerAr: "شواطئ برشلونيتا، حديقة غويل، شارع لارامبلا، والرحلات البحرية.",
    winterAr: "ساغرادا فاميليا، المتاحف، التسوق، والطقس اللطيف المعتدل.",
    summerEn: "Barceloneta beaches, Park Güell, La Rambla, and sailing.",
    winterEn: "Sagrada Família, museums, shopping, and mild sunny walks."
  },
  madrid: {
    summerAr: "حديقة الريتيرو بالقوارب، القصر الملكي، والساحات المسائية.",
    winterAr: "متحف برادو، ملاعب كرة القدم، التسوق في غران فيا، والمقاهي التاريخية.",
    summerEn: "Retiro Park boating, Royal Palace, and lively evening plazas.",
    winterEn: "Prado Museum, stadium tours, Gran Vía shopping, and historic cafes."
  }
};

type VehicleType = "all" | "sedan" | "minivan" | "vito" | "sprinter";

const vehicleTypes: {
  key: Exclude<VehicleType, "all">;
  labels: Record<Language, string>;
  caps: Record<Language, string>;
}[] = [
  {
    key: "sedan",
    labels: { ar: "سيدان", en: "Sedan", tr: "Sedan", sv: "Sedan", ka: "სედანი", ru: "Седан", zh: "轿车", hi: "सेडान" },
    caps: { ar: "1 - 2 ركاب", en: "1 - 2 Pax", tr: "1 - 2 Yolcu", sv: "1 - 2 pass.", ka: "1 - 2 მგზავრი", ru: "1 - 2 пасс.", zh: "1 - 2 人", hi: "1 - 2 यात्री" }
  },
  {
    key: "minivan",
    labels: { ar: "ميني فان", en: "Minivan", tr: "Minivan", sv: "Minibuss", ka: "მინივენი", ru: "Минивэн", zh: "商务车", hi: "मिनीवैन" },
    caps: { ar: "3 - 4 ركاب", en: "3 - 4 Pax", tr: "3 - 4 Yolcu", sv: "3 - 4 pass.", ka: "3 - 4 მგზავრი", ru: "3 - 4 пасс.", zh: "3 - 4 人", hi: "3 - 4 यात्री" }
  },
  {
    key: "vito",
    labels: { ar: "مرسيدس فيتو", en: "Vito", tr: "Mercedes Vito", sv: "Mercedes Vito", ka: "მერსედეს ვიტო", ru: "Mercedes Vito", zh: "奔驰威霆", hi: "मर्सिडीज वीटो" },
    caps: { ar: "5 - 8 ركاب", en: "5 - 8 Pax", tr: "5 - 8 Yolcu", sv: "5 - 8 pass.", ka: "5 - 8 მგზავრი", ru: "5 - 8 пасс.", zh: "5 - 8 人", hi: "5 - 8 यात्री" }
  },
  {
    key: "sprinter",
    labels: { ar: "سبرنتر", en: "Sprinter", tr: "Sprinter", sv: "Sprinter", ka: "სპრინტერი", ru: "Спринтер", zh: "大型商务", hi: "स्प्रिंटर" },
    caps: { ar: "9 ركاب فما فوق", en: "9+ Pax", tr: "9+ Yolcu", sv: "9+ pass.", ka: "9+ მგზავრი", ru: "9+ пасс.", zh: "9人以上", hi: "9+ यात्री" }
  }
];

function CountryContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = String(params?.slug || "georgia");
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
  const country = (ACTIVE_COUNTRY_SLUGS.includes(slug) ? initialCountries.find((c) => c.slug === slug) : initialCountries.find((c) => c.slug === "georgia")) || initialCountries[0];

  const [drivers, setDrivers] = useState<any[]>([]);
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType>("all");
  const [showDriverModal, setShowDriverModal] = useState(false);
  const [showCityModal, setShowCityModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [driverForm, setDriverForm] = useState({
    name: "",
    vehicle_type: "sedan" as Exclude<VehicleType, "all">,
    car_model: "",
    phone: "",
    languages: "",
    details: ""
  });
  const [driverPhotoFile, setDriverPhotoFile] = useState<File | null>(null);
  const [driverPhotoPreview, setDriverPhotoPreview] = useState<string | null>(null);
  const [idFile, setIdFile] = useState<File | null>(null);
  const [cityName, setCityName] = useState("");
  const [cityDetails, setCityDetails] = useState("");

  useEffect(() => {
    supabase
      .from("listings")
      .select("*")
      .eq("country_slug", slug)
      .eq("category", "drivers")
      .eq("status", "approved")
      .order("avg_rating", { ascending: false })
      .then(({ data }) => setDrivers(data || []));
  }, [slug]);

  const handleDriverPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setDriverPhotoFile(file);
    setDriverPhotoPreview(file ? URL.createObjectURL(file) : null);
  };

  const handleDriverSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!driverPhotoFile || !idFile) return;
    setSubmitting(true);
    try {
      const photoExt = driverPhotoFile.name.split(".").pop() || "jpg";
      const photoPath = "drivers/" + Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + photoExt;
      const { error: photoErr } = await supabase.storage
        .from("listing-images")
        .upload(photoPath, driverPhotoFile, { upsert: true });

      if (photoErr) {
        alert("Photo upload error: " + photoErr.message);
        return;
      }

      const { data: pubPhoto } = supabase.storage.from("listing-images").getPublicUrl(photoPath);

      const ext = idFile.name.split(".").pop() || "jpg";
      const fileName = Date.now() + "-" + Math.random().toString(36).slice(2) + "." + ext;
      const { error: uploadError } = await supabase.storage
        .from("driver-documents")
        .upload(fileName, idFile);

      if (uploadError) {
        alert("Document upload error: " + uploadError.message);
        return;
      }

      const vInfo = vehicleTypes.find((v) => v.key === driverForm.vehicle_type);
      const formattedCar = "[" + driverForm.vehicle_type + "] " + vInfo?.labels.ar + " (" + vInfo?.caps.ar + ")" +
        (driverForm.car_model ? " - " + driverForm.car_model : "");

      let autoTranslations = {};
      try {
        const trRes = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: driverForm.name, details: driverForm.details })
        });
        if (trRes.ok) autoTranslations = await trRes.json();
      } catch {}

      const { error } = await supabase.from("listings").insert([
        {
          country_slug: slug,
          city_slug: "all",
          category: "drivers",
          name: driverForm.name,
          phone: driverForm.phone,
          car_model: formattedCar,
          languages: driverForm.languages,
          details: driverForm.details,
          translations: autoTranslations,
          image_url: pubPhoto.publicUrl,
          id_document_path: fileName,
          status: "pending"
        }
      ]);

      if (error) {
        alert("Error: " + error.message);
        return;
      }

      alert(t.cityPage.modals.successMsg);
      setShowDriverModal(false);
      setDriverForm({ name: "", vehicle_type: "sedan", car_model: "", phone: "", languages: "", details: "" });
      setDriverPhotoFile(null);
      setDriverPhotoPreview(null);
      setIdFile(null);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSuggestCity = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await supabase.from("location_suggestions").insert([
        { type: "city", country_slug: slug, name: cityName, details: cityDetails, status: "pending" }
      ]);
      alert(t.cityPage.modals.successMsg);
      setShowCityModal(false);
      setCityName("");
      setCityDetails("");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredDrivers =
    selectedVehicle === "all"
      ? drivers
      : drivers.filter((d) => String(d.car_model || "").toLowerCase().includes("[" + selectedVehicle + "]"));

  const cleanCarLabel = (raw: string) => raw.replace(/^\[(sedan|minivan|vito|sprinter)\]\s*/i, "");

  return (
    <div
      dir={t.dir}
      className="min-h-screen bg-[#FAF8FC] text-slate-900 font-[family-name:var(--font-cairo)]"
    >
      <header className="bg-white/95 backdrop-blur-md border-b border-purple-100 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href={"/?lang=" + lang}>
              <BrandLogo brandName={t.brandName} />
            </Link>
            <span className="text-purple-200">/</span>
            <span className="text-xs sm:text-sm font-extrabold text-purple-900 bg-purple-50 px-2.5 py-1 rounded-lg">
              {country.name[lang] || country.name.en}
            </span>
          </div>

          <LanguageSelector lang={lang} onChange={handleSelectLanguage} />
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-[#1E0B36] via-[#3B1266] to-[#581C87] text-white py-14 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-200 text-xs font-bold">
              ✦ {t.brandTagline}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold">{country.name[lang] || country.name.en}</h1>
            <p className="text-purple-100/90 text-sm max-w-2xl leading-relaxed">{country.desc[lang] || country.desc.en}</p>
          </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full md:w-auto md:min-w-[420px]">
            {/* صمّم رحلتك */}
            <Link
              href={"/trip-builder?country=" + slug + "&lang=" + lang}
              className="group flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] shadow-lg shadow-black/20 hover:shadow-[#C9A227]/40 hover:-translate-y-0.5 transition duration-300"
            >
              <span className="w-10 h-10 rounded-xl bg-[#1E0B36]/15 flex items-center justify-center text-lg shrink-0 group-hover:scale-110 transition">
                🧭
              </span>
              <span className="text-right leading-tight">
                <span className="block text-xs font-black">
                  {({ ar: "صمّم رحلتك في " + (country.name.ar || ""), en: "Build Your Trip in " + (country.name.en || ""), tr: (country.name.tr || country.name.en) + " Turunu Planla", sv: "Planera din resa i " + (country.name.sv || country.name.en), ka: "დაგეგმე მარშრუტი " + (country.name.ka || country.name.en), ru: "Собрать тур: " + (country.name.ru || country.name.en), zh: "定制您的" + (country.name.zh || country.name.en) + "之旅", hi: (country.name.hi || country.name.en) + " की यात्रा बनाएं" } as Record<string, string>)[lang] || "Build Your Trip"}
                </span>
                <span className="block text-[10px] font-bold opacity-80 mt-0.5">
                  {lang === "ar" ? "برنامج مخصص حسب أيامك" : "Custom itinerary"}
                </span>
              </span>
            </Link>

            {/* تأجير السيارات */}
            <Link
              href="#car-rentals"
              className="group flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] shadow-lg shadow-black/20 hover:shadow-[#C9A227]/40 hover:-translate-y-0.5 transition duration-300"
            >
              <span className="w-10 h-10 rounded-xl bg-[#1E0B36]/15 flex items-center justify-center text-lg shrink-0 group-hover:scale-110 transition">
                🚗
              </span>
              <span className="text-right leading-tight">
                <span className="block text-xs font-black">
                  {({ ar: "تأجير السيارات (بدون سائق)", en: "Car Rental (Self-Drive)", tr: "Araç Kiralama", sv: "Hyrbil", ka: "ავტომობილების გაქირავება", ru: "Аренда авто", zh: "租车", hi: "कार किराए पर लें" } as Record<string, string>)[lang] || "Car Rental"}
                </span>
                <span className="block text-[10px] font-bold opacity-80 mt-0.5">
                  {lang === "ar" ? "فلاتر وحجز واتساب فوري" : "Browse & book via WhatsApp"}
                </span>
              </span>
            </Link>

            {/* تسجيل / اقتراح سائق */}
            <button
              onClick={() => setShowDriverModal(true)}
              className="group flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] cursor-pointer shadow-lg shadow-black/20 hover:shadow-[#C9A227]/40 hover:-translate-y-0.5 transition duration-300"
            >
              <span className="w-9 h-9 rounded-xl bg-[#1E0B36]/15 flex items-center justify-center text-base shrink-0 group-hover:scale-110 transition">
                🚘
              </span>
              <span className="text-xs font-black leading-tight text-right">
                {t.countryPage.addDriver}
              </span>
            </button>

            {/* اقترح إضافة مدينة */}
            <button
              onClick={() => setShowCityModal(true)}
              className="group flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#C9A227] via-[#DFB943] to-[#C9A227] hover:brightness-105 text-[#1E0B36] cursor-pointer shadow-lg shadow-black/20 hover:shadow-[#C9A227]/40 hover:-translate-y-0.5 transition duration-300"
            >
              <span className="w-9 h-9 rounded-xl bg-[#1E0B36]/15 flex items-center justify-center text-base shrink-0 group-hover:scale-110 transition">
                🏙️
              </span>
              <span className="text-xs font-black leading-tight text-right">
                {t.countryPage.suggestCity}
              </span>
            </button>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-12 space-y-14">
                {/* قسم المطارات الدولية واختصاراتها */}
        {(() => {
          const trUI = TRANSPORT_I18N[lang] || TRANSPORT_I18N.en;
          const countryTitle = country.name[lang] || country.name.en;
          return (
            <>
              {(COUNTRY_AIRPORTS[slug] || []).length > 0 && (
                <section className="bg-white rounded-3xl border border-[#C9A227]/40 p-6 sm:p-7 shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-100 pb-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="w-10 h-10 rounded-2xl bg-[#2A0E4D] text-[#C9A227] flex items-center justify-center text-lg shadow-xs">
                        ✈️
                      </span>
                      <div>
                        <h2 className="text-lg sm:text-xl font-extrabold text-[#2A0E4D]">
                          {trUI.airportsTitle(countryTitle)}
                        </h2>
                        <p className="text-xs text-slate-500">
                          {trUI.airportsSub}
                        </p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-900 text-xs font-extrabold">
                      {trUI.airportsBadge((COUNTRY_AIRPORTS[slug] || []).length)}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {(COUNTRY_AIRPORTS[slug] || []).map((airport) => {
                      const apLoc = localizeAirport(airport, lang);
                      return (
                        <div
                          key={airport.code}
                          className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 hover:border-[#C9A227] transition"
                        >
                          <div className="space-y-0.5">
                            <div className="text-sm font-extrabold text-slate-900">
                              {apLoc.name}
                            </div>
                            <div className="text-xs font-semibold text-purple-800">
                              📍 {apLoc.city}
                            </div>
                          </div>
                          <span
                            dir="ltr"
                            className="px-3 py-1.5 rounded-xl bg-[#2A0E4D] text-[#C9A227] border border-[#C9A227]/50 font-black text-sm tracking-wider shrink-0 shadow-xs"
                          >
                            {airport.code}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

        {/* بطاقات المدن بالصور الحقيقية */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {t.countryPage.citiesTitle} <span className="text-purple-800">{country.name[lang] || country.name.en}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {country.cities.map((city) => (
              <div
                key={city.slug}
                className="group bg-white rounded-3xl border border-purple-100 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl hover:shadow-purple-900/10 hover:-translate-y-1 transition duration-300"
              >
                <div>
                  <div className="relative h-44 bg-purple-950 overflow-hidden">
                    <img
                      src={resolveRealCityOrCountryPhoto(city, CITY_IMAGES[city.slug] || CITY_IMAGES.tbilisi)}
                      alt={city.name[lang] || city.name.en}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E0B36]/90 via-transparent to-transparent" />
                    <h3 className="absolute bottom-3.5 left-5 right-5 text-xl font-extrabold text-white">
                      {city.name[lang] || city.name.en}
                    </h3>
                  </div>
                  <div className="p-5 pb-2">
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {(city as any).desc?.[lang] || (city as any).desc?.en || ""}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-3">
                  <Link
                    href={"/country/" + slug + "/" + city.slug + "?lang=" + lang}
                    className="block w-full text-center py-3 rounded-2xl bg-purple-800 hover:bg-purple-900 text-white font-bold text-sm shadow-sm transition"
                  >
                    {t.countryPage.enterCity}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

              {(COUNTRY_CITY_ROUTES[slug] || []).length > 0 && (
                <section className="bg-white rounded-3xl border border-purple-100 p-6 sm:p-7 shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-100 pb-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="w-10 h-10 rounded-2xl bg-[#2A0E4D] text-[#C9A227] flex items-center justify-center text-lg shadow-xs">
                        🛣️
                      </span>
                      <div>
                        <h2 className="text-lg sm:text-xl font-extrabold text-[#2A0E4D]">
                          {trUI.routesTitle(countryTitle)}
                        </h2>
                        <p className="text-xs text-slate-500">
                          {trUI.routesSub}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {(COUNTRY_CITY_ROUTES[slug] || []).map((route, idx) => {
                      const fromCity = localizePlace(route.fromAr, route.fromEn, lang);
                      const toCity = localizePlace(route.toAr, route.toEn, lang);
                      const driveText = localizeDurationText(route.driveTimeAr, route.driveTimeEn, lang);
                      const flightText = route.flightTimeAr && route.flightTimeEn
                        ? localizeDurationText(route.flightTimeAr, route.flightTimeEn, lang)
                        : "";
                      return (
                        <div
                          key={idx}
                          className="p-4 rounded-2xl bg-[#FAF8FC] border border-purple-100 hover:border-[#C9A227] transition flex flex-col justify-between gap-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="font-extrabold text-sm sm:text-base text-slate-900">
                              {lang === "ar" ? `${fromCity} ← ${toCity}` : `${fromCity} → ${toCity}`}
                            </div>
                            <span className="px-2.5 py-1 rounded-lg bg-[#2A0E4D] text-[#C9A227] text-xs font-extrabold shrink-0">
                              {route.distanceKm} {trUI.km}
                            </span>
                          </div>

                          <div className="space-y-1.5 text-xs">
                            <div className="flex items-center justify-between gap-2 text-slate-700 bg-white px-3 py-2 rounded-xl border border-purple-50">
                              <span className="font-semibold">🚗 {driveText}</span>
                              {route.recommended === "car" && (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                                  {trUI.best}
                                </span>
                              )}
                            </div>

                            {flightText ? (
                              <div className="flex items-center justify-between gap-2 text-purple-950 bg-amber-50/90 px-3 py-2 rounded-xl border border-amber-200/80">
                                <span className="font-bold">✈️ {flightText}</span>
                                {(route.recommended === "flight" || route.recommended === "both") && (
                                  <span className="px-2 py-0.5 rounded-full bg-[#2A0E4D] text-[#C9A227] font-bold text-[10px]">
                                    {trUI.recommended}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <div className="px-3 py-1.5 rounded-xl bg-slate-100/80 text-slate-500 text-[11px] font-medium">
                                {trUI.noFlight}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          );
        })()}

        {/* قسم السائقين المعتمدين */}
        <section className="space-y-6 pt-8 border-t border-purple-100">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                🚘 {t.countryPage.driversTitle} <span className="text-purple-800">{country.name[lang] || country.name.en}</span>
              </h2>
              <p className="text-sm text-slate-600 mt-1">{t.countryPage.driversSubtitle}</p>
            </div>
            
            <button
              onClick={() => setShowDriverModal(true)}
              className="px-4 py-2.5 rounded-xl bg-purple-950 hover:bg-purple-800 text-white font-bold text-xs cursor-pointer self-start"
            >
              {t.countryPage.addDriver}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedVehicle("all")}
              className={
                "px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition " +
                (selectedVehicle === "all" ? "bg-purple-950 text-white shadow-sm" : "bg-white border border-purple-100 text-slate-700 hover:border-purple-300")
              }
            >
              {t.countryPage.allVehicles}
            </button>
            {vehicleTypes.map((v) => (
              <button
                key={v.key}
                onClick={() => setSelectedVehicle(v.key)}
                className={
                  "px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition " +
                  (selectedVehicle === v.key
                    ? "bg-purple-700 text-white shadow-sm"
                    : "bg-white border border-purple-100 text-purple-900 hover:border-purple-400")
                }
              >
                {v.labels[lang] || v.labels.en} ({v.caps[lang] || v.caps.en})
              </button>
            ))}
          </div>

          {filteredDrivers.length === 0 ? (
            <div className="bg-white rounded-3xl border border-purple-100 p-8 text-center text-sm text-slate-500">
              {t.cityPage.emptyTitle}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDrivers.map((d) => (
                <div key={d.id} className="bg-white rounded-3xl border border-purple-100 p-5 space-y-3 shadow-sm hover:shadow-lg transition">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {d.image_url ? (
                        <img
                          src={d.image_url}
                          alt={d.name}
                          className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400 shrink-0 shadow-sm"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-2xl shrink-0">
                          🚘
                        </div>
                      )}
                      <div>
                        <h3 className="text-lg font-extrabold text-slate-900">{d.translations?.name?.[lang] || d.name}</h3>
                        <span className="inline-block mt-0.5 px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[11px] font-bold">
                          ✓ {t.countryPage.verifiedBadge}
                        </span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-extrabold shrink-0">
                      ⭐ {Number(d.avg_rating || 0) > 0 ? d.avg_rating + " / 10" : t.cityPage.newBadge}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {d.car_model && (
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-100/80 text-amber-950 text-[11px] font-bold">
                        🚗 {cleanCarLabel(d.car_model)}
                      </span>
                    )}
                    {d.languages && (
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold">
                        🗣️ {d.languages}
                      </span>
                    )}
                  </div>
                  {(d.translations?.details?.[lang] || d.details) && (
                    <p className="text-sm text-slate-600 leading-relaxed">{d.translations?.details?.[lang] || d.details}</p>
                  )}
                  {d.phone && (
                    <p className="text-xs font-bold text-purple-800 pt-2 border-t border-purple-50">
                      📞 <span dir="ltr">{d.phone}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
              <CarRentalsSection countrySlug={slug} countryName={country.name[lang] || country.name.en} lang={lang} />
                {/* قسم الفعاليات والأنشطة لكل مدينة (صيفاً وشتاءً) */}
        {country.cities.some((c) => CITY_SEASONAL_ACTIVITIES[c.slug]) && (
          <section className="space-y-6 pt-8 border-t border-purple-100">
            <div className="space-y-1">
              <h2 className="text-2xl font-extrabold text-slate-900">
                🌤️ {(SEASONAL_UI_I18N[lang] || SEASONAL_UI_I18N.en).title}
              </h2>
              <p className="text-sm text-slate-600">
                {(SEASONAL_UI_I18N[lang] || SEASONAL_UI_I18N.en).subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {country.cities.map((city) => {
                const act = CITY_SEASONAL_ACTIVITIES[city.slug];
                if (!act) return null;
                return (
                  <div
                    key={city.slug + "-seasonal"}
                    className="bg-white rounded-3xl border border-purple-100 hover:border-[#C9A227] p-5 shadow-sm transition flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between border-b border-purple-50 pb-2.5">
                        <h3 className="text-lg font-extrabold text-[#2A0E4D]">
                          📍 {city.name[lang] || city.name.en}
                        </h3>
                        <Link
                          href={"/country/" + slug + "/" + city.slug + "?lang=" + lang}
                          className="text-xs font-extrabold text-purple-700 hover:text-purple-950 underline"
                        >
                          {(SEASONAL_UI_I18N[lang] || SEASONAL_UI_I18N.en).explore}
                        </Link>
                      </div>

                      <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/70 space-y-1">
                        <div className="text-xs font-extrabold text-amber-900">
                          ☀️ {(SEASONAL_UI_I18N[lang] || SEASONAL_UI_I18N.en).summer}
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          {lang === "ar" ? act.summerAr : (CITY_SEASONAL_I18N[city.slug]?.[lang]?.summer || act.summerEn)}
                        </p>
                      </div>

                      <div className="p-3 rounded-2xl bg-sky-50/80 border border-sky-200/70 space-y-1">
                        <div className="text-xs font-extrabold text-sky-900">
                          ❄️ {(SEASONAL_UI_I18N[lang] || SEASONAL_UI_I18N.en).winter}
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          {lang === "ar" ? act.winterAr : (CITY_SEASONAL_I18N[city.slug]?.[lang]?.winter || act.winterEn)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

      </main>

      {showDriverModal && (
        <div className="fixed inset-0 bg-purple-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleDriverSubmit}
            className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-purple-100 pb-3">
              <h3 className="text-lg font-extrabold text-purple-950">{t.countryPage.addDriver}</h3>
              <button type="button" onClick={() => setShowDriverModal(false)} className="font-bold cursor-pointer">
                ✕
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-purple-50 border border-purple-200 space-y-2">
              <label className="block text-xs font-extrabold text-purple-950">
                📸 {t.cityPage.placePhotoReq}
              </label>
              <input
                required
                type="file"
                accept="image/*"
                onChange={handleDriverPhotoChange}
                className="w-full text-xs bg-white border border-purple-200 rounded-lg p-1.5"
              />
              {driverPhotoPreview && (
                <img
                  src={driverPhotoPreview}
                  alt="Driver Preview"
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-purple-700"
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">{t.cityPage.modals.nameLabel} *</label>
              <input
                required
                type="text"
                value={driverForm.name}
                onChange={(e) => setDriverForm({ ...driverForm, name: e.target.value })}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">{t.cityPage.modals.carLabel} *</label>
              <select
                value={driverForm.vehicle_type}
                onChange={(e) => setDriverForm({ ...driverForm, vehicle_type: e.target.value as any })}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm bg-white"
              >
                {vehicleTypes.map((v) => (
                  <option key={v.key} value={v.key}>
                    {v.labels[lang] || v.labels.en} ({v.caps[lang] || v.caps.en})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">{t.cityPage.modals.carLabel}</label>
              <input
                type="text"
                placeholder="Toyota Prius / Mercedes Vito..."
                value={driverForm.car_model}
                onChange={(e) => setDriverForm({ ...driverForm, car_model: e.target.value })}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">{t.cityPage.modals.phoneLabel} *</label>
              <input
                required
                type="text"
                dir="ltr"
                placeholder="+995 5XX XX XX XX"
                value={driverForm.phone}
                onChange={(e) => setDriverForm({ ...driverForm, phone: e.target.value })}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">{t.cityPage.modals.languagesLabel} *</label>
              <input
                required
                type="text"
                value={driverForm.languages}
                onChange={(e) => setDriverForm({ ...driverForm, languages: e.target.value })}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 space-y-1.5">
              <label className="block text-xs font-extrabold text-amber-950">
                🔒 {t.cityPage.modals.idUploadLabel} *
              </label>
              <input
                required
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => setIdFile(e.target.files?.[0] || null)}
                className="w-full text-xs"
              />
              <p className="text-[11px] text-amber-900">{t.cityPage.modals.idPrivacyNote}</p>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">{t.cityPage.modals.detailsLabel}</label>
              <textarea
                rows={2}
                value={driverForm.details}
                onChange={(e) => setDriverForm({ ...driverForm, details: e.target.value })}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-purple-800 hover:bg-purple-900 text-white font-bold text-sm cursor-pointer"
            >
              {submitting ? "..." : t.cityPage.modals.submit}
            </button>
          </form>
        </div>
      )}

      {showCityModal && (
        <div className="fixed inset-0 bg-purple-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form onSubmit={handleSuggestCity} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-extrabold text-purple-950">{t.cityPage.modals.suggestCityTitle}</h3>
            <input
              required
              type="text"
              placeholder={t.cityPage.modals.nameLabel}
              value={cityName}
              onChange={(e) => setCityName(e.target.value)}
              className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
            />
            <textarea
              rows={3}
              placeholder={t.cityPage.modals.detailsLabel}
              value={cityDetails}
              onChange={(e) => setCityDetails(e.target.value)}
              className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCityModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold cursor-pointer"
              >
                {t.cityPage.modals.cancel}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2 rounded-xl bg-purple-800 text-white text-xs font-bold cursor-pointer"
              >
                {t.cityPage.modals.submit}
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

export default function CountryPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-purple-800 font-bold">Loading...</div>}>
      <CountryContent />
    </Suspense>
  );
}













