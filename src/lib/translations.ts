export const ACTIVE_COUNTRY_SLUGS: string[] = ["georgia"];

export type Language = "ar" | "en" | "tr" | "sv" | "ka" | "ru" | "zh" | "hi";

export const translations: Record<Language, any> = {
  ar: {
    dir: "rtl" as const,
    brandName: "منصة وجهات",
    brandTagline: "وجهات وتجارب موثقة",
    danaTribute: "Dana — En oförglömlig pärla",
    marqueeTagline: ["استكشف العالم معنا", "✦", "المصداقية رقم واحد", "✦", "المصدر الأول للسياحة الموثوقة", "✦"],
    
    marqueeTrustedRef: ["مرجع سياحي موثوق بجميع المدن", "✦", "الفنادق", "•", "السائقين", "•", "المعالم", "•", "المطاعم", "✦", "بناءً على تجارب حقيقية ومراجعة دقيقة", "✦"],
    homeLink: "الدول",
    hero: {
      badge: "اختر وجهتك القادمة",
      title: "استكشف الدول والمدن بتجارب حقيقية",
      subtitle: "",
      searchPlaceholder: "ابحث عن دولة...",
      suggestCountry: "اقترح إضافة دولة جديدة"
    },
    countriesSection: {
      title: "الدول المتاحة حالياً",
      subtitle: "اختر الدولة لاستكشاف مدنها، تجاربها الفريدة، وجميع خدماتك السياحية في مكان واحد",
      exploreCities: "استعرض المدن السياحية"
    },
    countryPage: {
      citiesTitle: "المدن والمناطق السياحية في",
      suggestCity: "+ اقترح إضافة مدينة جديدة",
      enterCity: "استكشف أماكن الإقامة والمعالم والمطاعم والكافيهات",
      driversTitle: "السائقون المعتمدون في",
      driversSubtitle: "سائقون موثقو الهوية والصورة لدى الإدارة للتنقل بين جميع المدن والمطارات:",
      addDriver: "+ تسجيل / اقتراح سائق",
      verifiedBadge: "هوية وصورة موثقة",
      allVehicles: "الكل"
    },
    cityPage: {
      tabs: {
        hotels: "الفنادق",
        resorts: "المنتجعات",
        cottages: "الأكواخ",
        attractions: "المعالم والأنشطة",
        restaurants: "المطاعم",
        cafes: "الكافيهات", malls: "المولات"
      },
      addInSection: "إضافة في قسم",
      loading: "جاري تحميل القائمة الموثقة...",
      emptyTitle: "لا توجد عناصر منشورة في هذا القسم حتى الآن.",
      addFirst: "أضف أول عنصر في",
      newBadge: "جديد",
      reviewsAndPhotos: "تقييم وصور",
      noReviews: "0 تقييم",
      rateBtn: "قيّم تجربتك",
      placePhotoReq: "صورة المكان / الفندق (إلزامي للتوثيق) *",
      quickRating: "تقييم سريع",
      tapStarsHint: "اختر التقييم من 1 إلى 10 نجوم لكل معيار بلمسة واحدة",
      overallSatisfaction: "مؤشر الرضا العام",
      quickTagsLabel: "وسوم سريعة (اختياري بضغطة زر)",
      reviewerPlaceholder: "الاسم (اختياري)",
      notePlaceholder: "ملاحظة قصيرة (اختياري)",
      attachReviewPhoto: "إرفاق صورة توثيقية (اختياري — لتوثيق ملاحظة، نظافة، أو إطلالة)",
      submitRating: "اعتماد التقييم",
      travelerReviewsTitle: "تقييمات وصور المسافرين",
      verifiedTraveler: "مسافر موثق",
      moderationNotice: "تخضع جميع الاقتراحات لمراجعة الإدارة قبل النشر لضمان المصداقية.",
      modals: {
        suggestCountryTitle: "اقتراح إضافة دولة جديدة",
        suggestCityTitle: "اقتراح إضافة مدينة جديدة",
        nameLabel: "الاسم الكامل / العنوان",
        detailsLabel: "التفاصيل / الملاحظات",
        phoneLabel: "رقم الهاتف / واتساب",
        carLabel: "فئة السيارة وموديلها",
        languagesLabel: "اللغات التي يتحدثها",
        idUploadLabel: "صورة الهوية أو جواز السفر أو رخصة القيادة (إلزامي وسري للإدارة)",
        idPrivacyNote: "الوثائق المرفقة سرية تماماً وتظهر للإدارة فقط ولا تُنشر للعامة.",
        submit: "إرسال للمراجعة والاعتماد",
        cancel: "إلغاء",
        successMsg: "تم استلام طلبك بنجاح! سيُنشر فور مراجعته واعتماده من الإدارة."
      }
    }
  },
  en: {
    dir: "ltr" as const,
    brandName: "Wejhat Platform",
    brandTagline: "Verified Destinations & Reviews",
    danaTribute: "Dana — En oförglömlig pärla",
    homeLink: "Countries",
    hero: {
      badge: "Choose Your Next Destination",
      title: "Explore Countries & Cities Through Real Experiences",
      subtitle: "A trusted travel reference featuring cities, hotels, verified drivers, attractions, restaurants, and cafes.",
      searchPlaceholder: "Search for a country...",
      suggestCountry: "Suggest a New Country"
    },
    countriesSection: {
      title: "Currently Available Destinations",
      subtitle: "Choose a country to explore its cities, unique experiences, and all your travel services in one place",
      exploreCities: "Explore Tourist Cities"
    },
    countryPage: {
      citiesTitle: "Tourist Cities & Regions in",
      suggestCity: "+ Suggest a New City",
      enterCity: "Explore Stays, Attractions, Dining & Cafes",
      driversTitle: "Verified Drivers in",
      driversSubtitle: "Admin-verified drivers covering all cities and airports:",
      addDriver: "+ Register / Suggest Driver",
      verifiedBadge: "ID & Photo Verified",
      allVehicles: "All"
    },
    cityPage: {
      tabs: {
        hotels: "Hotels",
        resorts: "Resorts",
        cottages: "Cottages",
        attractions: "Attractions",
        restaurants: "Restaurants",
        cafes: "Cafes", malls: "Malls"
      },
      addInSection: "Add to",
      loading: "Loading verified listings...",
      emptyTitle: "No approved listings in this section yet.",
      addFirst: "Add first entry in",
      newBadge: "New",
      reviewsAndPhotos: "reviews & photos",
      noReviews: "0 reviews",
      rateBtn: "Rate Experience",
      placePhotoReq: "Place / Hotel Photo (Required) *",
      quickRating: "Quick Rating",
      tapStarsHint: "Tap 1 to 10 stars for each criterion",
      overallSatisfaction: "Overall Satisfaction",
      quickTagsLabel: "Quick Tags (Optional)",
      reviewerPlaceholder: "Name (Optional)",
      notePlaceholder: "Short note (Optional)",
      attachReviewPhoto: "Attach Photo Evidence (Optional — room, cleanliness, or view)",
      submitRating: "Submit Rating",
      travelerReviewsTitle: "Traveler Reviews & Photos",
      verifiedTraveler: "Verified Traveler",
      moderationNotice: "All submissions are reviewed by admins prior to publishing.",
      modals: {
        suggestCountryTitle: "Suggest a New Country",
        suggestCityTitle: "Suggest a New City",
        nameLabel: "Full Name / Title",
        detailsLabel: "Details / Notes",
        phoneLabel: "Phone / WhatsApp",
        carLabel: "Vehicle Type & Model",
        languagesLabel: "Spoken Languages",
        idUploadLabel: "ID, Passport, or License Photo (Mandatory & Admin Only)",
        idPrivacyNote: "Uploaded documents are strictly confidential and visible only to Admins.",
        submit: "Submit for Approval",
        cancel: "Cancel",
        successMsg: "Submission received! It will be published after admin approval."
      }
    }
  },
  tr: {
    dir: "ltr" as const,
    brandName: "Wejhat Platformu",
    brandTagline: "Doğrulanmış Rotalar ve Yorumlar",
    danaTribute: "Dana — En oförglömlig pärla",
    homeLink: "Ülkeler",
    hero: {
      badge: "Bir Sonraki Rotanı Seç",
      title: "Gerçek Deneyimlerle Ülkeleri ve Şehirleri Keşfet",
      subtitle: "Şehirler, oteller, onaylı şoförler, gezilecek yerler, restoranlar ve kafeleri bir araya getiren güvenilir seyahat rehberi.",
      searchPlaceholder: "Ülke ara...",
      suggestCountry: "Yeni Ülke Öner"
    },
    countriesSection: {
      title: "Mevcut Destinasyonlar",
      subtitle: "Turistik şehirleri, otelleri, restoranları ve onaylı şoförleri keşfetmek için bir ülke seçin",
      exploreCities: "Turistik Şehirleri Keşfet"
    },
    countryPage: {
      citiesTitle: "Turistik Şehirler ve Bölgeler:",
      suggestCity: "+ Yeni Şehir Öner",
      enterCity: "Konaklama, Gezilecek Yerler, Restoran ve Kafeleri Keşfet",
      driversTitle: "Onaylı Şoförler:",
      driversSubtitle: "Tüm şehirler ve havalimanları için yönetim onaylı güvenilir şoförler:",
      addDriver: "+ Şoför Kaydet / Öner",
      verifiedBadge: "Kimlik ve Fotoğraf Onaylı",
      allVehicles: "Tümü"
    },
    cityPage: {
      tabs: {
        hotels: "Oteller",
        resorts: "Tatil Köyleri / Resort",
        cottages: "Bungalov & Dağ Evleri",
        attractions: "Gezilecek Yerler",
        restaurants: "Restoranlar",
        cafes: "Kafeler", malls: "AVM'ler"
      },
      addInSection: "Ekle:",
      loading: "Onaylı liste yükleniyor...",
      emptyTitle: "Bu bölümde henüz onaylanmış bir kayıt bulunmuyor.",
      addFirst: "İlk kaydı ekle:",
      newBadge: "Yeni",
      reviewsAndPhotos: "değerlendirme ve fotoğraf",
      noReviews: "0 değerlendirme",
      rateBtn: "Deneyimini Puanla",
      placePhotoReq: "Mekan / Otel Fotoğrafı (Zorunlu) *",
      quickRating: "Hızlı Puanlama",
      tapStarsHint: "Her kriter için 1 ile 10 arası yıldız seçin",
      overallSatisfaction: "Genel Memnuniyet",
      quickTagsLabel: "Hızlı Etiketler (İsteğe Bağlı)",
      reviewerPlaceholder: "Adınız (İsteğe Bağlı)",
      notePlaceholder: "Kısa notunuz (İsteğe Bağlı)",
      attachReviewPhoto: "Kanıt Fotoğrafı Ekle (İsteğe Bağlı — oda, temizlik veya manzara)",
      submitRating: "Puanı Gönder",
      travelerReviewsTitle: "Gezgin Yorumları ve Fotoğrafları",
      verifiedTraveler: "Doğrulanmış Gezgin",
      moderationNotice: "Tüm öneriler yayınlanmadan önce yönetim tarafından incelenir.",
      modals: {
        suggestCountryTitle: "Yeni Ülke Öner",
        suggestCityTitle: "Yeni Şehir Öner",
        nameLabel: "Tam Ad / Başlık",
        detailsLabel: "Detaylar / Notlar",
        phoneLabel: "Telefon / WhatsApp",
        carLabel: "Araç Tipi ve Modeli",
        languagesLabel: "Konuşulan Diller",
        idUploadLabel: "Kimlik, Pasaport veya Ehliyet Fotoğrafı (Zorunlu ve Gizli)",
        idPrivacyNote: "Yüklenen belgeler kesinlikle gizlidir ve yalnızca yöneticiler tarafından görülür.",
        submit: "Onaya Gönder",
        cancel: "İptal",
        successMsg: "Talebiniz alındı! Yönetici onayından sonra yayınlanacaktır."
      }
    }
  },
  sv: {
    dir: "ltr" as const,
    brandName: "Wejhat Plattform",
    brandTagline: "Verifierade resmål och recensioner",
    danaTribute: "Dana — En oförglömlig pärla",
    marqueeTagline: ["UTFORSKA VÄRLDEN MED OSS", "✦", "NUMMER ETT INOM TROVÄRDIGHET", "✦", "DIN #1 PÅLITLIGA RESEKÄLLA", "✦"],
    
    marqueeTrustedRef: ["EN PÅLITLIG TURISMGUIDE FÖR ALLA STÄDER", "✦", "HOTELL", "•", "CHAUFFÖRER", "•", "SEVÄRDHETER", "•", "RESTAURANGER", "✦", "BASERAT PÅ VERKLIGA UPPLEVELSER & NOGGRANNA RECENSIONER", "✦"],
    homeLink: "Länder",
    hero: {
      badge: "Välj ditt nästa resmål",
      title: "Utforska länder och städer genom verkliga upplevelser",
      subtitle: "En pålitlig reseguide med städer, hotell, verifierade förare, sevärdheter, restauranger och kaféer.",
      searchPlaceholder: "Sök efter ett land...",
      suggestCountry: "Föreslå ett nytt land"
    },
    countriesSection: {
      title: "Tillgängliga resmål just nu",
      subtitle: "Välj ett land för att utforska städer, hotell, restauranger och verifierade förare",
      exploreCities: "Utforska städer"
    },
    countryPage: {
      citiesTitle: "Turiststäder och regioner i",
      suggestCity: "+ Föreslå en ny stad",
      enterCity: "Utforska boenden, sevärdheter, restauranger och kaféer",
      driversTitle: "Verifierade förare i",
      driversSubtitle: "Admin-verifierade förare som täcker alla städer och flygplatser:",
      addDriver: "+ Registrera / Föreslå förare",
      verifiedBadge: "ID & Foto Verifierad",
      allVehicles: "Alla"
    },
    cityPage: {
      tabs: {
        hotels: "Hotell",
        resorts: "Resorter",
        cottages: "Stugor",
        attractions: "Sevärdheter",
        restaurants: "Restauranger",
        cafes: "Kaféer", malls: "Köpcentrum"
      },
      addInSection: "Lägg till i",
      loading: "Laddar verifierade platser...",
      emptyTitle: "Inga godkända platser i denna kategori ännu.",
      addFirst: "Lägg till första platsen i",
      newBadge: "Ny",
      reviewsAndPhotos: "recensioner & foton",
      noReviews: "0 recensioner",
      rateBtn: "Betygsätt",
      placePhotoReq: "Foto på platsen / hotellet (Obligatoriskt) *",
      quickRating: "Snabbbetyg",
      tapStarsHint: "Välj 1 till 10 stjärnor för varje kriterium",
      overallSatisfaction: "Helhetsintryck",
      quickTagsLabel: "Snabbtaggar (Valfritt)",
      reviewerPlaceholder: "Namn (Valfritt)",
      notePlaceholder: "Kort kommentar (Valfritt)",
      attachReviewPhoto: "Bifoga bildbevis (Valfritt — rum, städning eller utsikt)",
      submitRating: "Skicka betyg",
      travelerReviewsTitle: "Resenärers recensioner och foton",
      verifiedTraveler: "Verifierad resenär",
      moderationNotice: "Alla bidrag granskas av administratörer innan publicering.",
      modals: {
        suggestCountryTitle: "Föreslå ett nytt land",
        suggestCityTitle: "Föreslå en ny stad",
        nameLabel: "Fullständigt namn / Titel",
        detailsLabel: "Detaljer / Anteckningar",
        phoneLabel: "Telefon / WhatsApp",
        carLabel: "Fordonstyp och modell",
        languagesLabel: "Talade språk",
        idUploadLabel: "Foto på ID, pass eller körkort (Obligatoriskt & konfidentiellt)",
        idPrivacyNote: "Uppladdade dokument är strikt konfidentiella och visas endast för administratörer.",
        submit: "Skicka för godkännande",
        cancel: "Avbryt",
        successMsg: "Tack! Ditt bidrag har tagits emot och publiceras efter granskning."
      }
    }
  },
  ka: {
    dir: "ltr" as const,
    brandName: "Wejhat პლატფორმა",
    brandTagline: "დამოწმებული მიმართულებები და შეფასებები",
    danaTribute: "Dana — En oförglömlig pärla",
    marqueeTagline: ["აღმოაჩინე სამყარო ჩვენთან ერთად", "✦", "სანდოობა ნომერ პირველი", "✦", "პირველი სანდო ტურისტული წყარო", "✦"],
    
    marqueeTrustedRef: ["სანდო ტურისტული გზამკვლევი ყველა ქალაქში", "✦", "სასტუმროები", "•", "მძღოლები", "•", "ღირსშესანიშნაობები", "•", "რესტორნები", "✦", "რეალურ გამოცდილებასა და ზუსტ შეფასებებზე დაფუძნებული", "✦"],
    homeLink: "ქვეყნები",
    hero: {
      badge: "აირჩიეთ შემდეგი მიმართულება",
      title: "აღმოაჩინეთ ქვეყნები და ქალაქები რეალური გამოცდილებით",
      subtitle: "",
      searchPlaceholder: "მოძებნეთ ქვეყანა...",
      suggestCountry: "ახალი ქვეყნის დამატება"
    },
    countriesSection: {
      title: "ხელმისაწვდომი მიმართულებები",
      subtitle: "აირჩიეთ ქვეყანა ქალაქების, სასტუმროებისა და მძღოლების სანახავად",
      exploreCities: "ქალაქების ნახვა"
    },
    countryPage: {
      citiesTitle: "ტურისტული ქალაქები და რეგიონები:",
      suggestCity: "+ ახალი ქალაქის შეთავაზება",
      enterCity: "აღმოაჩინეთ განთავსება, ღირსშესანიშნაობები, რესტორნები და კაფეები",
      driversTitle: "დამოწმებული მძღოლები:",
      driversSubtitle: "ადმინისტრაციის მიერ გადამოწმებული მძღოლები ყველა ქალაქსა და აეროპორტში:",
      addDriver: "+ მძღოლის რეგისტრაცია",
      verifiedBadge: "დამოწმებული მძღოლი",
      allVehicles: "ყველა"
    },
    cityPage: {
      tabs: {
        hotels: "სასტუმროები",
        resorts: "კურორტები",
        cottages: "კოტეჯები",
        attractions: "ღირსშესანიშნაობები",
        restaurants: "რესტორნები",
        cafes: "კაფეები", malls: "მოლები"
      },
      addInSection: "დამატება:",
      loading: "იტვირთება...",
      emptyTitle: "ამ განყოფილებაში ჩანაწერები ჯერ არ არის.",
      addFirst: "დაამატეთ პირველი:",
      newBadge: "ახალი",
      reviewsAndPhotos: "შეფასება და ფოტო",
      noReviews: "0 შეფასება",
      rateBtn: "შეაფასე",
      placePhotoReq: "ადგილის / სასტუმროს ფოტო (სავალდებულოა) *",
      quickRating: "სწრაფი შეფასება",
      tapStarsHint: "აირჩიეთ 1-დან 10 ვარსკვლავამდე თითოეული კრიტერიუმისთვის",
      overallSatisfaction: "საერთო კმაყოფილება",
      quickTagsLabel: "სწრაფი ტეგები (არასავალდებულო)",
      reviewerPlaceholder: "სახელი (არასავალდებულო)",
      notePlaceholder: "მოკლე შენიშვნა (არასავალდებულო)",
      attachReviewPhoto: "ფოტოს მიმაგრება (არასავალდებულო — ოთახი, სისუფთავე ან ხედი)",
      submitRating: "შეფასების გაგზავნა",
      travelerReviewsTitle: "მოგზაურთა შეფასებები და ფოტოები",
      verifiedTraveler: "მოგზაური",
      moderationNotice: "ყველა განაცხადი მოწმდება ადმინისტრაციის მიერ.",
      modals: {
        suggestCountryTitle: "ახალი ქვეყნის შეთავაზება",
        suggestCityTitle: "ახალი ქალაქის შეთავაზება",
        nameLabel: "სრული სახელი",
        detailsLabel: "დეტალები / შენიშვნები",
        phoneLabel: "ტელეფონი / WhatsApp",
        carLabel: "ავტომობილის ტიპი და მოდელი",
        languagesLabel: "სასაუბრო ენები",
        idUploadLabel: "პირადობის, პასპორტის ან მართვის მოწმობის ფოტო (სავალდებულოა)",
        idPrivacyNote: "დოკუმენტი კონფიდენციალურია და ხელმისაწვდომია მხოლოდ ადმინისტრაციისთვის.",
        submit: "გაგზავნა დასამოწმებლად",
        cancel: "გაუქმება",
        successMsg: "განაცხადი მიღებულია! გამოქვეყნდება დადასტურების შემდეგ."
      }
    }
  },
  ru: {
    dir: "ltr" as const,
    brandName: "Платформа Wejhat",
    brandTagline: "Проверенные направления и отзывы",
    danaTribute: "Dana — En oförglömlig pärla",
    homeLink: "Страны",
    hero: {
      badge: "Выберите следующее направление",
      title: "Открывайте страны и города через реальный опыт",
      subtitle: "Надёжный туристический справочник: города, отели, проверенные водители, достопримечательности, рестораны и кафе.",
      searchPlaceholder: "Поиск страны...",
      suggestCountry: "Предложить новую страну"
    },
    countriesSection: {
      title: "Доступные направления",
      subtitle: "Выберите страну для просмотра городов, отелей, ресторанов и проверенных водителей",
      exploreCities: "Смотреть города"
    },
    countryPage: {
      citiesTitle: "Туристические города и регионы:",
      suggestCity: "+ Предложить новый город",
      enterCity: "Жильё, достопримечательности, рестораны и кафе",
      driversTitle: "Проверенные водители:",
      driversSubtitle: "Проверенные администрацией водители для поездок по всем городам и аэропортам:",
      addDriver: "+ Регистрация водителя",
      verifiedBadge: "Проверен",
      allVehicles: "Все"
    },
    cityPage: {
      tabs: {
        hotels: "Отели",
        resorts: "Курорты",
        cottages: "Коттеджи",
        attractions: "Достопримечательности",
        restaurants: "Рестораны",
        cafes: "Кафе", malls: "Торговые центры"
      },
      addInSection: "Добавить в",
      loading: "Загрузка...",
      emptyTitle: "В этом разделе пока нет публикаций.",
      addFirst: "Добавить первый объект в",
      newBadge: "Новый",
      reviewsAndPhotos: "отзывов и фото",
      noReviews: "0 отзывов",
      rateBtn: "Оценить",
      placePhotoReq: "Фото места / отеля (обязательно) *",
      quickRating: "Быстрая оценка",
      tapStarsHint: "Выберите от 1 до 10 звёзд по каждому критерию",
      overallSatisfaction: "Общая оценка",
      quickTagsLabel: "Быстрые теги (необязательно)",
      reviewerPlaceholder: "Имя (необязательно)",
      notePlaceholder: "Краткий отзыв (необязательно)",
      attachReviewPhoto: "Прикрепить фото (необязательно — номер, чистота или вид)",
      submitRating: "Отправить оценку",
      travelerReviewsTitle: "Отзывы и фото путешественников",
      verifiedTraveler: "Путешественник",
      moderationNotice: "Все заявки проходят модерацию перед публикацией.",
      modals: {
        suggestCountryTitle: "Предложить новую страну",
        suggestCityTitle: "Предложить новый город",
        nameLabel: "Полное имя / Название",
        detailsLabel: "Описание / Заметки",
        phoneLabel: "Телефон / WhatsApp",
        carLabel: "Тип и модель авто",
        languagesLabel: "Языки общения",
        idUploadLabel: "Фото удостоверения, паспорта или прав (обязательно)",
        idPrivacyNote: "Документы строго конфиденциальны и доступны только администрации.",
        submit: "Отправить на проверку",
        cancel: "Отмена",
        successMsg: "Заявка принята! Опубликуется после проверки администратором."
      }
    }
  },
  zh: {
    dir: "ltr" as const,
    brandName: "Wejhat 旅游指南",
    brandTagline: "真实目的地与旅行评价",
    danaTribute: "Dana — En oförglömlig pärla",
    marqueeTagline: ["与我们一起探索世界", "✦", "信誉第一", "✦", "值得信赖的首选旅游指南", "✦"],
    
    marqueeTrustedRef: ["覆盖所有城市的可靠旅游指南", "✦", "酒店", "•", "司机", "•", "景点", "•", "餐厅", "✦", "基于真实体验与严谨审核", "✦"],
    homeLink: "国家",
    hero: {
      badge: "选择您的下一个目的地",
      title: "通过真实旅行体验探索世界城市",
      subtitle: "值得信赖的旅游指南：汇集城市、酒店、认证司机、景点、餐厅和咖啡馆。",
      searchPlaceholder: "搜索国家...",
      suggestCountry: "推荐新国家"
    },
    countriesSection: {
      title: "当前开放的目的地",
      subtitle: "选择国家以浏览旅游城市、酒店、餐厅及认证司机",
      exploreCities: "探索旅游城市"
    },
    countryPage: {
      citiesTitle: "热门旅游城市与地区：",
      suggestCity: "+ 推荐新城市",
      enterCity: "探索住宿、景点、餐厅与咖啡馆",
      driversTitle: "认证司机：",
      driversSubtitle: "经过管理员认证的司机，覆盖所有城市和机场：",
      addDriver: "+ 注册 / 推荐司机",
      verifiedBadge: "已认证",
      allVehicles: "全部"
    },
    cityPage: {
      tabs: {
        hotels: "酒店",
        resorts: "度假村",
        cottages: "木屋别墅",
        attractions: "景点活动",
        restaurants: "餐厅",
        cafes: "咖啡馆", malls: "购物中心"
      },
      addInSection: "添加到",
      loading: "正在加载...",
      emptyTitle: "该分类下暂无已发布内容。",
      addFirst: "添加首个项目至",
      newBadge: "新上线",
      reviewsAndPhotos: "条评价与照片",
      noReviews: "0 条评价",
      rateBtn: "评价体验",
      placePhotoReq: "场所 / 酒店照片（必填）*",
      quickRating: "快速评分",
      tapStarsHint: "点击为每项标准打分（1 至 10 星）",
      overallSatisfaction: "总体满意度",
      quickTagsLabel: "快捷标签（可选）",
      reviewerPlaceholder: "您的姓名（可选）",
      notePlaceholder: "简短评价（可选）",
      attachReviewPhoto: "上传实拍照片（可选 — 房间、卫生或风景）",
      submitRating: "提交评价",
      travelerReviewsTitle: "游客评价与实拍照片",
      verifiedTraveler: "认证游客",
      moderationNotice: "所有提交内容均需经管理员审核后发布。",
      modals: {
        suggestCountryTitle: "推荐新国家",
        suggestCityTitle: "推荐新城市",
        nameLabel: "姓名 / 名称",
        detailsLabel: "详情 / 备注",
        phoneLabel: "电话 / WhatsApp",
        carLabel: "车型与车辆品牌",
        languagesLabel: "掌握语言",
        idUploadLabel: "身份证、护照或驾照照片（必填且仅管理员可见）",
        idPrivacyNote: "隐私保护：上传的证件严格保密，绝不公开。",
        submit: "提交审核",
        cancel: "取消",
        successMsg: "提交成功！管理员审核通过后将立即发布。"
      }
    }
  },
  hi: {
    dir: "ltr" as const,
    brandName: "Wejhat प्लेटफ़ॉर्म",
    brandTagline: "सत्यापित गंतव्य और समीक्षाएं",
    danaTribute: "Dana — En oförglömlig pärla",
    marqueeTagline: ["हमारे साथ दुनिया की खोज करें", "✦", "विश्वसनीयता में नंबर एक", "✦", "आपका नंबर 1 भरोसेमंद यात्रा स्रोत", "✦"],
    
    marqueeTrustedRef: ["सभी शहरों के लिए एक विश्वसनीय पर्यटन मार्गदर्शिका", "✦", "होटल", "•", "ड्राइवर", "•", "दर्शनीय स्थल", "•", "रेस्तरां", "✦", "वास्तविक अनुभवों और सटीक समीक्षाओं पर आधारित", "✦"],
    homeLink: "देश",
    hero: {
      badge: "अपना अगला गंतव्य चुनें",
      title: "वास्तविक अनुभवों के साथ देशों और शहरों को जानें",
      subtitle: "एक विश्वसनीय यात्रा गाइड: शहर, होटल, सत्यापित ड्राइवर, आकर्षण, रेस्तरां और कैफे।",
      searchPlaceholder: "देश खोजें...",
      suggestCountry: "नया देश सुझाएं"
    },
    countriesSection: {
      title: "वर्तमान में उपलब्ध गंतव्य",
      subtitle: "पर्यटन शहरों, होटलों, रेस्तरां और सत्यापित ड्राइवरों को देखने के लिए देश चुनें",
      exploreCities: "पर्यटन शहर देखें"
    },
    countryPage: {
      citiesTitle: "पर्यटन शहर और क्षेत्र:",
      suggestCity: "+ नया शहर सुझाएं",
      enterCity: "आवास, आकर्षण, रेस्तरां और कैफे देखें",
      driversTitle: "सत्यापित ड्राइवर:",
      driversSubtitle: "सभी शहरों और हवाई अड्डों के लिए एडमिन-सत्यापित ड्राइवर:",
      addDriver: "+ ड्राइवर पंजीकृत करें",
      verifiedBadge: "सत्यापित",
      allVehicles: "सभी"
    },
    cityPage: {
      tabs: {
        hotels: "होटल",
        resorts: "रिसॉर्ट्स",
        cottages: "कॉटेज",
        attractions: "आकर्षण",
        restaurants: "रेस्तरां",
        cafes: "कैफे", malls: "मॉल"
      },
      addInSection: "इसमें जोड़ें:",
      loading: "लोड हो रहा है...",
      emptyTitle: "इस अनुभाग में अभी कोई लिस्टिंग प्रकाशित नहीं है।",
      addFirst: "पहली लिस्टिंग जोड़ें:",
      newBadge: "नया",
      reviewsAndPhotos: "समीक्षाएं और फ़ोटो",
      noReviews: "0 समीक्षाएं",
      rateBtn: "अनुभव रेट करें",
      placePhotoReq: "स्थान / होटल की फ़ोटो (अनिवार्य) *",
      quickRating: "त्वरित रेटिंग",
      tapStarsHint: "प्रत्येक मानदंड के लिए 1 से 10 स्टार चुनें",
      overallSatisfaction: "समग्र संतुष्टि",
      quickTagsLabel: "त्वरित टैग (वैकल्पिक)",
      reviewerPlaceholder: "नाम (वैकल्पिक)",
      notePlaceholder: "संक्षिप्त टिप्पणी (वैकल्पिक)",
      attachReviewPhoto: "फ़ोटो प्रमाण संलग्न करें (वैकल्पिक — कमरा, सफाई या दृश्य)",
      submitRating: "रेटिंग सबमिट करें",
      travelerReviewsTitle: "यात्रियों की समीक्षाएं और फ़ोटो",
      verifiedTraveler: "सत्यापित यात्री",
      moderationNotice: "सभी प्रविष्टियों की प्रकाशन से पहले एडमिन द्वारा समीक्षा की जाती है।",
      modals: {
        suggestCountryTitle: "नया देश सुझाएं",
        suggestCityTitle: "नया शहर सुझाएं",
        nameLabel: "पूरा नाम / शीर्षक",
        detailsLabel: "विवरण / नोट्स",
        phoneLabel: "फ़ोन / WhatsApp",
        carLabel: "वाहन का प्रकार और मॉडल",
        languagesLabel: "बोली जाने वाली भाषाएं",
        idUploadLabel: "आईडी, पासपोर्ट या ड्राइविंग लाइसेंस फोटो (अनिवार्य और गोपनीय)",
        idPrivacyNote: "गोपनीयता: अपलोड किए गए दस्तावेज़ पूरी तरह गोपनीय हैं और केवल एडमिन को दिखाई देते हैं।",
        submit: "समीक्षा के लिए भेजें",
        cancel: "रद्द करें",
        successMsg: "आपका अनुरोध प्राप्त हो गया है! एडमिन की मंजूरी के बाद प्रकाशित किया जाएगा।"
      }
    }
  }
};

export const initialCountries = [
  {
    slug: "georgia",
    name: {
      ar: "جورجيا",
      en: "Georgia",
      tr: "Gürcistan",
      sv: "Georgien",
      ka: "საქართველო",
      ru: "Грузия",
      zh: "格鲁吉亚",
      hi: "जॉर्जिया"
    },
    desc: {
      ar: "وجهتك المتكاملة في قلب القوقاز: طبيعة خلابة، مدن تاريخية، وضيافة أصيلة.",
      en: "Your complete destination in the heart of the Caucasus: scenic nature, historic cities, and warm hospitality.",
      tr: "Kafkasya'nın kalbindeki eksiksiz rotanız: büyüleyici doğa, tarihi şehirler ve sıcak misafirperverlik.",
      sv: "Ditt kompletta resmål i hjärtat av Kaukasus: vacker natur, historiska städer och varm gästfrihet.",
      ka: "თქვენი სრულყოფილი მიმართულება კავკასიის გულში: ულამაზესი ბუნება, ისტორიული ქალაქები და სტუმართმოყვარეობა.",
      ru: "Ваше идеальное направление в сердце Кавказа: живописная природа, исторические города и гостеприимство.",
      zh: "高加索腹地的理想目的地：迷人的自然风光、历史名城与热情好客。",
      hi: "काकेशस के हृदय में आपका संपूर्ण गंतव्य: सुंदर प्रकृति, ऐतिहासिक शहर और आतिथ्य।"
    },
    cities: [
      {
        slug: "tbilisi",
        name: { ar: "تبليسي", en: "Tbilisi", tr: "Tiflis", sv: "Tbilisi", ka: "თბილისი", ru: "Тбилиси", zh: "第比利斯", hi: "त्बिलिसी" },
        desc: {
          ar: "العاصمة السياحية والثقافية، تجمع بين البلدة القديمة والحداثة.",
          en: "The cultural capital blending historic Old Town charm with modern life.",
          tr: "Tarihi Eski Şehir dokusunu modern yaşamla birleştiren kültür başkenti.",
          sv: "Kulturhuvudstaden som förenar historisk charm i Gamla stan med modernt stadsliv.",
          ka: "საქართველოს დედაქალაქი, რომელიც აერთიანებს ძველ თბილისსა და თანამედროვეობას.",
          ru: "Культурная столица, сочетающая очарование Старого города и современность.",
          zh: "格鲁吉亚文化之都，融合老城历史韵味与现代活力。",
          hi: "सांस्कृतिक राजधानी जो ऐतिहासिक ओल्ड टाउन और आधुनिक जीवन का संगम है।"
        }
      },
      {
        slug: "batumi",
        name: { ar: "باتومي", en: "Batumi", tr: "Batum", sv: "Batumi", ka: "ბათუმი", ru: "Батуми", zh: "巴统", hi: "बातुमी" },
        desc: {
          ar: "عروس البحر الأسود والمنتجعات الساحلية والحديقة النباتية.",
          en: "Pearl of the Black Sea, coastal resorts, and the Botanical Garden.",
          tr: "Karadeniz'in incisi, sahil tatil köyleri ve Botanik Bahçesi.",
          sv: "Svarta havets pärla med kustresorter och den botaniska trädgården.",
          ka: "შავი ზღვის მარგალიტი, სანაპირო კურორტები და ბოტანიკური ბაღი.",
          ru: "Жемчужина Чёрного моря, морские курорты и Ботанический сад.",
          zh: "黑海明珠，拥有海滨度假胜地和植物园。",
          hi: "काले सागर का मोती, तटीय रिसॉर्ट्स और बॉटनिकल गार्डन।"
        }
      },
      {
        slug: "gudauri",
        name: { ar: "غوداوري", en: "Gudauri", tr: "Gudauri", sv: "Gudauri", ka: "გუდაური", ru: "Гудаури", zh: "古道里", hi: "गुदाउरी" },
        desc: {
          ar: "أشهر منتجع للتزلج على الثلوج والأنشطة الجبلية في جبال القوقاز.",
          en: "Georgia's premier ski resort and alpine adventure destination in the Caucasus.",
          tr: "Gürcistan'ın Kafkas Dağları'ndaki en popüler kayak ve kış sporları merkezi.",
          sv: "Georgiens främsta skidort och alpina äventyrsdestination i Kaukasus.",
          ka: "საქართველოს წამყვანი სამთო-სათხილამურო კურორტი კავკასიონზე.",
          ru: "Главный горнолыжный курорт Грузии в горах Кавказа.",
          zh: "高加索山脉著名的滑雪胜地与高山探险目的地。",
          hi: "काकेशस पर्वत में जॉर्जिया का प्रमुख स्की रिसॉर्ट।"
        }
      },
      {
        slug: "kazbegi",
        name: { ar: "كازبيجي (ستيبانتسميندا)", en: "Kazbegi (Stepantsminda)", tr: "Kazbegi (Stepantsminda)", sv: "Kazbegi (Stepantsminda)", ka: "ყაზბეგი (სტეფანწმინდა)", ru: "Казбеги (Степанцминда)", zh: "卡兹别克", hi: "काज़बेगी" },
        desc: {
          ar: "جبال القوقاز الشاهقة والطبيعة الجبلية الساحرة.",
          en: "Towering Caucasus peaks and breathtaking alpine nature.",
          tr: "Yüksek Kafkas zirveleri ve nefes kesici dağ manzaraları.",
          sv: "Majestätiska Kaukasustoppar och hisnande alpin natur.",
          ka: "კავკასიონის მაღალი მწვერვალები და შთამბეჭდავი ბუნება.",
          ru: "Величественные вершины Кавказа и захватывающая горная природа.",
          zh: "高耸的高加索雪峰与壮丽的高山自然景观。",
          hi: "ऊंची काकेशस चोटियां और मनमोहक पहाड़ी प्रकृति।"
        }
      },
      {
        slug: "borjomi",
        name: { ar: "بورجومي", en: "Borjomi", tr: "Borjomi", sv: "Borjomi", ka: "ბორჯომი", ru: "Боржоми", zh: "博尔жо米", hi: "बोरजोमी" },
        desc: {
          ar: "مدينة المياه المعدنية والغابات والمنتجعات الهادئة.",
          en: "Famous for mineral springs, lush forests, and tranquil resorts.",
          tr: "Şifalı maden suları, yemyeşil ormanları ve huzurlu termal otelleriyle ünlüdür.",
          sv: "Känt för sina mineralkällor, grönskande skogar och lugna spaanläggningar.",
          ka: "მინერალური წყლებითა და წიწვოვანი ტყეებით ცნობილი კურორტი.",
          ru: "Город минеральных вод, хвойных лесов и спокойного отдыха.",
          zh: "以天然矿泉水、茂密森林和静谧度假村闻名。",
          hi: "खनिज झरनों, हरे-भरे जंगलों और शांत रिसॉर्ट्स के लिए प्रसिद्ध।"
        }
      },
      {
        slug: "bakuriani",
        name: { ar: "باكورياني", en: "Bakuriani", tr: "Bakuriani", sv: "Bakuriani", ka: "ბაკურიანი", ru: "Бакуриани", zh: "巴库里阿尼", hi: "बाकुरियानी" },
        desc: {
          ar: "الوجهة الأولى للعائلات والتزلج على الثلوج والطبيعة الخضراء.",
          en: "Top family destination for skiing, snow activities, and green hills.",
          tr: "Aileler için kayak, kar aktiviteleri ve yemyeşil yaylalarıyla ideal rota.",
          sv: "Populärt familjeresmål för skidåkning, snöaktiviteter och gröna kullar.",
          ka: "საუკეთესო საოჯახო სამთო-სათხილამურო კურორტი.",
          ru: "Лучший семейный горнолыжный курорт и зелёные склоны.",
          zh: "适合家庭出游的滑雪及山地休闲胜地。",
          hi: "स्कीइंग और पारिवारिक छुट्टियों के लिए शीर्ष गंतव्य।"
        }
      },
      {
        slug: "mestia",
        name: { ar: "ميستيا (سفانيتي)", en: "Mestia (Svaneti)", tr: "Mestia (Svaneti)", sv: "Mestia (Svaneti)", ka: "მესტია (სვანეთი)", ru: "Местиа (Сванетия)", zh: "梅斯蒂亚（斯瓦涅季）", hi: "मेस्टिया (स्वानेती)" },
        desc: {
          ar: "قلب إقليم سفانيتي الجبلي، قلاع سفانيتي التاريخية، وبوابة قرية أوشغولي وأنهار القوقاز الجليدية.",
          en: "Heart of the Svaneti highlands, historic Svan towers, and gateway to Ushguli village and Caucasus glaciers.",
          tr: "Svaneti yaylalarının kalbi, tarihi Svan kuleleri, Uşguli köyü ve Kafkas buzullarına açılan kapı.",
          sv: "Hjärtat av Svanetis högland, historiska Svan-torn och porten till byn Usjguli och Kaukasus glaciärer.",
          ka: "სვანეთის მთიანი მხარის გული, ისტორიული სვანური კოშკები და უშგულისა და მყინვარების კარიბჭე.",
          ru: "Сердце горной Сванетии, исторические сванские башни и ворота к селу Ушгули и ледникам Кавказа.",
          zh: "斯瓦涅季高地的中心，历史悠久的斯万塔楼，通往乌树故里村和高加索冰川的门户。",
          hi: "स्वानेती हाइलैंड्स का दिल, ऐतिहासिक स्वान टावर, और उशगुली गाँव व काकेशस ग्लेशियरों का प्रवेश द्वार।"
        }
      },
      {
        slug: "kutaisi",
        name: { ar: "كوتايسي", en: "Kutaisi", tr: "Kutaisi", sv: "Kutaisi", ka: "ქუთაისი", ru: "Кутаиси", zh: "库塔伊西", hi: "कुटैसी" },
        desc: {
          ar: "بوابة غرب جورجيا، كهف بروميثيوس ووادي مارتفيلي.",
          en: "Gateway to western Georgia, Prometheus Cave, and Martvili Canyon.",
          tr: "Batı Gürcistan'ın kapısı, Prometheus Mağarası ve Martvili Kanyonu.",
          sv: "Porten till västra Georgien, Prometheusgrottan och Martvilikanjonen.",
          ka: "დასავლეთ საქართველოს კარიბჭე, პრომეთეს მღვიმე და მარტვილის კანიონი.",
          ru: "Ворота Западной Грузии, пещера Прометея и каньон Мартвили.",
          zh: "格鲁吉亚西部门户，普罗米修斯溶洞与马尔特维利峡谷所在地。",
          hi: "पश्चिमी जॉर्जिया का प्रवेश द्वार, प्रोमेथियस गुफा और मार्टविली घाटी।"
        }
      },
      {
        slug: "kakheti",
        name: { ar: "كاخيتي", en: "Kakheti", tr: "Kaheti", sv: "Kachetien", ka: "კახეთი", ru: "Кахетия", zh: "卡赫季", hi: "काखेती" },
        desc: {
          ar: "وجهة المنتجعات الفاخرة ووادي ألازاني ومدينة سيغناغي الساحرة (تبعد ~100 كم شرق تبليسي).",
          en: "Luxury resorts region, Alazani Valley, and charming Sighnaghi (~100 km east of Tbilisi).",
          tr: "Lüks tatil köyleri bölgesi, Alazani Vadisi ve büyüleyici Sighnaghi (Tiflis'in ~100 km doğusunda).",
          sv: "Lyxiga resorter, Alazanidalen och charmiga Sighnaghi (~100 km öster om Tbilisi).",
          ka: "ლუქს კურორტების რეგიონი, ალაზნის ველი და სიღნაღი (თბილისიდან ~100 კმ).",
          ru: "Регион люксовых курортов, Алазанская долина и Сигнахи (~100 км к востоку от Тбилиси).",
          zh: "豪华度假村胜地、阿拉扎尼山谷与迷人的西格纳吉（距第比利斯以东约100公里）。",
          hi: "लक्ज़री रिसॉर्ट्स क्षेत्र, अलाज़ानी घाटी और सिघनाघी (त्बिलिसी से ~100 किमी पूर्व)।"
        }
      }
    ]
  },
  {
    slug: "azerbaijan",
    name: {
      ar: "أذربيجان",
      en: "Azerbaijan",
      tr: "Azerbaycan",
      sv: "Azerbajdzjan",
      ka: "აზერბაიჯანი",
      ru: "Азербайджан",
      zh: "阿塞拜疆",
      hi: "अज़रबैजान"
    },
    desc: {
      ar: "أرض النار وسحر بحر قزوين: أبراج باكو العصرية، شلالات قوبا، وطبيعة غابالا الخضراء.",
      en: "Land of Fire on the Caspian Sea: modern Baku skyline, Gabala's lush mountains, and historic Sheki.",
      tr: "Hazar Denizi kıyısında Ateşler Ülkesi: modern Bakü, yemyeşil Gebele dağları ve tarihi Şeki.",
      sv: "Eldens land vid Kaspiska havet: moderna Baku, Gabalas gröna berg och historiska Sheki.",
      ka: "ცეცხლის ქვეყანა კასპიის ზღვაზე: თანამედროვე ბაქო, გაბალას მთები და ისტორიული შეკი.",
      ru: "Страна огней на Каспийском море: современный Баку, зелёные горы Габалы и древний Шеки.",
      zh: "里海之滨的火之国：现代巴库天际线、盖贝莱翠绿山峦与历史名城舍基。",
      hi: "कैस्पियन सागर पर आग की भूमि: आधुनिक बाकू, गबाला के हरे पहाड़ और ऐतिहासिक शेकी।"
    },
    cities: [
      {
        slug: "baku",
        name: { ar: "باكو", en: "Baku", tr: "Bakü", sv: "Baku", ka: "ბაქო", ru: "Баку", zh: "巴库", hi: "बाकू" },
        desc: {
          ar: "العاصمة الساحرة على بحر قزوين، المدينة القديمة، وأبراج الشعلة.",
          en: "Vibrant Caspian capital featuring the historic Old City, Boulevard, and Flame Towers.",
          tr: "Hazar kıyısındaki büyüleyici başkent; İçerişehir, Bulvar ve Alev Kuleleri.",
          sv: "Livfull huvudstad vid Kaspiska havet med Gamla stan, boulevarden och Flame Towers.",
          ka: "კასპიის ზღვის დედაქალაქი ძველი ქალაქითა და ცეცხლის კოშკებით.",
          ru: "Столица на берегу Каспия со Старым городом, бульваром и Пламенными башнями.",
          zh: "里海沿岸魅力首都，拥有历史老城、海滨大道和火焰塔。",
          hi: "कैस्पियन सागर की राजधानी, ऐतिहासिक ओल्ड सिटी और फ्लेम टावर्स के लिए प्रसिद्ध।"
        }
      },
      {
        slug: "gabala",
        name: { ar: "غابالا", en: "Gabala", tr: "Gebele", sv: "Gabala", ka: "გაბალა", ru: "Габала", zh: "盖贝莱", hi: "गबाला" },
        desc: {
          ar: "منتجعات جبلية خضراء، بحيرة نوهور، وتلفريك توفانداغ.",
          en: "Lush mountain resorts, Nohur Lake, and Tufandag cable cars.",
          tr: "Yemyeşil dağ otelleri, Nohur Gölü ve Tufandağ teleferiği.",
          sv: "Grönskande bergsresorter, Nohursjön och Tufandag-linbanan.",
          ka: "მწვანე სამთო კურორტები, ნოჰურის ტბა და საბაგირო.",
          ru: "Зелёные горные курорты, озеро Нохур и канатная дорога Туфандаг.",
          zh: "翠绿山地度假胜地、诺胡尔湖与图凡达格缆车。",
          hi: "हरे-भरे पहाड़ी रिसॉर्ट्स, नोहुर झील और तुफंडाग केबल कार।"
        }
      },
      {
        slug: "quba",
        name: { ar: "قوبا", en: "Quba", tr: "Kuba", sv: "Quba", ka: "ყუბა", ru: "Куба", zh: "库巴", hi: "कुबा" },
        desc: {
          ar: "بساتين التفاح، القرى الجبلية العريقة، ومنتجع شاهداغ للتزلج.",
          en: "Famous for apple orchards, ancient mountain villages, and Shahdag ski resort.",
          tr: "Elma bahçeleri, tarihi dağ köyleri ve Şahdağ kayak merkeziyle ünlüdür.",
          sv: "Känt för äppelodlingar, gamla bergsbyar och skidorten Shahdag.",
          ka: "ვაშლის ბაღებითა და შაჰდაღის სამთო კურორტით ცნობილი მხარე.",
          ru: "Яблоневые сады, высокогорные сёла и горнолыжный курорт Шахдаг.",
          zh: "以苹果园、古老山村和沙赫达格滑雪胜地闻名。",
          hi: "सेब के बागानों, प्राचीन पहाड़ी गांवों और शाहदाग स्की रिसॉर्ट के लिए प्रसिद्ध।"
        }
      },
      {
        slug: "sheki",
        name: { ar: "شيكي", en: "Sheki", tr: "Şeki", sv: "Sheki", ka: "შექი", ru: "Шеки", zh: "舍基", hi: "शेकी" },
        desc: {
          ar: "مدينة الحرير التاريخية وقصر الخان والطبيعة الهادئة.",
          en: "Historic Silk Road city renowned for the Khan's Palace and traditional sweets.",
          tr: "İpek Yolu üzerindeki tarihi şehir; Şeki Han Sarayı ve huzurlu doğası.",
          sv: "Historisk stad längs Sidenvägen känd för Khanens palats.",
          ka: "აბრეშუმის გზის ისტორიული ქალაქი ხანის სასახლით.",
          ru: "Древний город на Шёлковом пути с Дворцом шекинских ханов.",
          zh: "丝绸之路历史名城，以可汗宫殿和传统美食闻名。",
          hi: "रेशम मार्ग का ऐतिहासिक शहर, खान पैलेस के लिए प्रसिद्ध।"
        }
      }
    ]
  },
  {
    slug: "turkey",
    name: {
      ar: "تركيا",
      en: "Turkey",
      tr: "Türkiye",
      sv: "Turkiet",
      ka: "თურქეთი",
      ru: "Турция",
      zh: "土耳其",
      hi: "तुर्की"
    },
    desc: {
      ar: "ملتقى القارات والحضارات: سحر إسطنبول، طبيعة الشمال التركي، وشواطئ أنطاليا.",
      en: "Where East meets West: iconic Istanbul, lush Trabzon highlands, Cappadocia, and Antalya coasts.",
      tr: "Kıtaların buluşma noktası: büyüleyici İstanbul, Karadeniz yaylaları, Kapadokya ve Antalya kıyıları.",
      sv: "Där öst möter väst: ikoniska Istanbul, gröna Trabzon, Kappadokien och Antalyas kust.",
      ka: "სადაც აღმოსავლეთი ხვდება დასავლეთს: სტამბოლი, ტრაპიზონი, კაპადოკია და ანტალია.",
      ru: "Где Восток встречается с Западом: Стамбул, зелёный Трабзон, Каппадокия и побережье Антальи.",
      zh: "东西方交汇之地：魅力伊斯坦布尔、翠绿特拉布宗、卡帕多奇亚与安塔利亚海岸。",
      hi: "जहाँ पूर्व पश्चिम से मिलता है: इस्तांबुल, हरा-भरा ट्रैबज़ोन, कप्पाडोसिया और अंताल्या तट।"
    },
    cities: [
      {
        slug: "istanbul",
        name: { ar: "إسطنبول", en: "Istanbul", tr: "İstanbul", sv: "Istanbul", ka: "სტამბოლი", ru: "Стамбул", zh: "伊斯坦布尔", hi: "इस्तांबुल" },
        desc: {
          ar: "مدينة البوسفور والتاريخ العريق والأسواق والقصور السلطانية.",
          en: "Historic metropolis on the Bosphorus blending rich heritage with modern dining and shopping.",
          tr: "Boğaz'ın incisi; köklü tarihi, sarayları, çarşıları ve eşsiz lezzetleriyle.",
          sv: "Historisk storstad vid Bosporen med rikt kulturarv, shopping och matkultur.",
          ka: "ბოსფორის სრუტეზე გაშენებული ისტორიული მეგაპოლისი.",
          ru: "Исторический мегаполис на Босфоре с богатым наследием и восточными базарами.",
          zh: "博斯普鲁斯海峡畔的历史名城，融合千年遗产与现代繁华。",
          hi: "बोस्पोरस पर बसा ऐतिहासिक महानगर, विरासत और आधुनिकता का संगम।"
        }
      },
      {
        slug: "trabzon",
        name: { ar: "طرابزون وأوزنجول", en: "Trabzon & Uzungol", tr: "Trabzon ve Uzungöl", sv: "Trabzon & Uzungöl", ka: "ტრაპიზონი და უზუნგოლი", ru: "Трабзон и Узунгёль", zh: "特拉布宗与乌宗湖", hi: "ट्रैबज़ोन और उज़ुंगोल" },
        desc: {
          ar: "جنة الشمال التركي، المرتفعات الخضراء، وبحيرة أوزنجول الساحرة.",
          en: "Black Sea paradise famous for emerald highlands, waterfalls, and Uzungol Lake.",
          tr: "Karadeniz'in cenneti; zümrüt yeşili yaylaları ve büyüleyici Uzungöl manzarası.",
          sv: "Svarta havets paradis känt för gröna högland och sjön Uzungöl.",
          ka: "შავი ზღვის მწვანე სამოთხე და უზუნგოლის ტბა.",
          ru: "Зелёный рай Черноморья с горными плато и озером Узунгёль.",
          zh: "黑海沿岸的绿色天堂，以翠绿高原和乌宗湖闻名。",
          hi: "काले सागर का स्वर्ग, हरे-भरे पहाड़ों और उज़ुंगोल झील के लिए प्रसिद्ध।"
        }
      },
      {
        slug: "antalya",
        name: { ar: "أنطاليا", en: "Antalya", tr: "Antalya", sv: "Antalya", ka: "ანტალია", ru: "Анталья", zh: "安塔利亚", hi: "अंताल्या" },
        desc: {
          ar: "عاصمة السياحة الشاطئية والمنتجعات الفاخرة والشلالات على المتوسط.",
          en: "Mediterranean Riviera offering luxury resorts, turquoise beaches, and Duden waterfalls.",
          tr: "Akdeniz'in turizm başkenti; lüks tatil köyleri, turkuaz koylar ve şelaleler.",
          sv: "Medelhavets riviera med lyxresorter, turkosa stränder och vattenfall.",
          ka: "ხმელთაშუა ზღვის კურორტი ფირუზისფერი სანაპიროებით.",
          ru: "Средиземноморская ривьера с роскошными курортами и бирюзовыми пляжами.",
          zh: "地中海度假胜地，拥有豪华酒店、碧蓝海滩与瀑布奇观。",
          hi: "भूमध्यसागरीय रिवेरा, लक्ज़री रिसॉर्ट्स और नीले समुद्र तटों के लिए प्रसिद्ध।"
        }
      },
      {
        slug: "cappadocia",
        name: { ar: "كبادوكيا", en: "Cappadocia", tr: "Kapadokya", sv: "Kappadokien", ka: "კაპადოკია", ru: "Каппадокия", zh: "卡帕多奇亚", hi: "कप्पाडोसिया" },
        desc: {
          ar: "رحلات المناطيد عند الشروق والفنادق الصخرية الفريدة.",
          en: "World-famous for sunrise hot air balloons, fairy chimneys, and cave hotels.",
          tr: "Gün doğumunda sıcak hava balonları, peri bacaları ve eşsiz mağara otelleri.",
          sv: "Världsberömt för luftballonger i soluppgången och unika grotthotell.",
          ka: "მსოფლიოში ცნობილი საჰაერო ბუშტებითა და კლდეში ნაკვეთი სასტუმროებით.",
          ru: "Знаменита полётами на воздушных шарах на рассвете и пещерными отелями.",
          zh: "以日出热气球、奇石地貌和洞穴酒店闻名于世。",
          hi: "सूर्योदय के समय हॉट एयर बैलून और गुफा होटलों के लिए विश्व प्रसिद्ध।"
        }
      }
    ]
  }
  ,{
    id: "thailand",
    slug: "thailand",
    name: { ar: "تايلاند", en: "Thailand", tr: "Tayland", sv: "Thailand", ka: "ტაილანდი", ru: "Таиланд", zh: "泰国", hi: "थाईलैंड" },
    desc: {
      ar: "لؤلؤة جنوب شرق آسيا بشواطئها الفيروزية، جزرها الساحرة، وثقافتها الغنية.",
      en: "The pearl of Southeast Asia with turquoise beaches, enchanting islands, and rich culture.",
      tr: "Turkuaz plajları, büyüleyici adaları ve zengin kültürüyle Güneydoğu Asya'nın incisi.",
      sv: "Sydostasiens pärla med turkosa stränder, förtrollande öar och rik kultur.",
      ka: "სამხრეთ-აღმოსავლეთ აზიის მარგალიტი ფირუზისფერი პლაჟებითა და მდიდარი კულტურით.",
      ru: "Жемчужина Юго-Восточной Азии с бирюзовыми пляжами, чарующими островами и богатой культурой.",
      zh: "东南亚明珠，拥有碧绿海滩、迷人岛屿和丰富文化。",
      hi: "फ़िरोज़ा समुद्र तटों, आकर्षक द्वीपों और समृद्ध संस्कृति के साथ दक्षिण पूर्व एशिया का मोती।"
    },
    image: "/images/destinations/thailand.jpg", coverImage: "/images/destinations/thailand.jpg", heroImage: "/images/destinations/thailand.jpg", img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80",
    cities: [
      {
        id: "bangkok",
        slug: "bangkok",
        name: { ar: "بانكوك", en: "Bangkok", tr: "Bangkok", sv: "Bangkok", ka: "ბანგკოკი", ru: "Бангкок", zh: "曼谷", hi: "बैंकॉक" },
        desc: { ar: "عاصمة نابضة بالحياة تجمع بين المعابد الذهبية والأسواق العائمة.", en: "A vibrant capital blending golden temples and floating markets.", tr: "Altın tapınakları ve yüzen pazarları birleştiren canlı başkent.", sv: "En livlig huvudstad med gyllene tempel och flytande marknader.", ka: "ცოცხალი დედაქალაქი ოქროს ტაძრებითა და მცურავი ბაზრებით.", ru: "Яркая столица с золотыми храмами и плавучими рынками.", zh: "融合金色寺庙与水上市场的活力之都。", hi: "सुनहरे मंदिरों और तैरते बाज़ारों का संगम करने वाली जीवंत राजधानी।" },
        image: "/images/destinations/bangkok.jpg", coverImage: "/images/destinations/bangkok.jpg", heroImage: "/images/destinations/bangkok.jpg", img: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80",
        places: []
      },
      {
        id: "phuket",
        slug: "phuket",
        name: { ar: "بوكيت", en: "Phuket", tr: "Phuket", sv: "Phuket", ka: "პუკეტი", ru: "Пхукет", zh: "普吉岛", hi: "फुकेत" },
        desc: { ar: "أشهر جزر تايلاند بمنتجعاتها الفاخرة ومياهها الصافية.", en: "Thailand's most famous island with luxury resorts and crystal waters.", tr: "Lüks tatil köyleri ve berrak sularıyla Tayland'ın en ünlü adası.", sv: "Thailands mest kända ö med lyxresorter och kristallklart vatten.", ka: "ტაილანდის ყველაზე ცნობილი კუნძული მდიდრული კურორტებით.", ru: "Самый известный остров Таиланда с роскошными курортами.", zh: "泰国最著名的岛屿，拥有豪华度假村和清澈海水。", hi: "लक्ज़री रिसॉर्ट्स और क्रिस्टल पानी वाला थाईलैंड का सबसे प्रसिद्ध द्वीप।" },
        image: "/images/destinations/phuket.jpg", coverImage: "/images/destinations/phuket.jpg", heroImage: "/images/destinations/phuket.jpg", img: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80",
        places: []
      }
    ]
  },
  {
    id: "malaysia",
    slug: "malaysia",
    name: { ar: "ماليزيا", en: "Malaysia", tr: "Malezya", sv: "Malaysia", ka: "მალაიზია", ru: "Малайзия", zh: "马来西亚", hi: "मलेशिया" },
    desc: {
      ar: "تتناغم فيها ناطحات السحاب العصرية مع الغابات الاستوائية والجزر الهادئة.",
      en: "Where modern skyscrapers harmonize with tropical rainforests and serene islands.",
      tr: "Modern gökdelenlerin tropikal yağmur ormanları ve sakin adalarla buluştuğu yer.",
      sv: "Där moderna skyskrapor harmoniserar med tropiska regnskogar och lugna öar.",
      ka: "სადაც თანამედროვე ცათამბჯენები ტროპიკულ ტყეებსა და კუნძულებს ერწყმის.",
      ru: "Где современные небоскрёбы гармонируют с тропическими лесами и островами.",
      zh: "现代摩天大楼与热带雨林及宁静岛屿和谐共存。",
      hi: "जहाँ आधुनिक गगनचुंबी इमारतें उष्णकटिबंधीय वर्षावनों और शांत द्वीपों के साथ मिलती हैं।"
    },
    image: "/images/destinations/malaysia.jpg", coverImage: "/images/destinations/malaysia.jpg", heroImage: "/images/destinations/malaysia.jpg", img: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80",
    cities: [
      {
        id: "kuala-lumpur",
        slug: "kuala-lumpur",
        name: { ar: "كوالالمبور", en: "Kuala Lumpur", tr: "Kuala Lumpur", sv: "Kuala Lumpur", ka: "კუალა-ლუმპური", ru: "Куала-Лумпур", zh: "吉隆坡", hi: "कुआलालंपुर" },
        desc: { ar: "موطن برجي بتروناس التوأم والتسوق العالمي والمطاعم المتنوعة.", en: "Home to the Petronas Twin Towers, world-class shopping, and diverse dining.", tr: "Petronas İkiz Kuleleri ve dünya standartlarında alışverişin adresi.", sv: "Hem till Petronas Twin Towers och shopping i världsklass.", ka: "პეტრონასის ტყუპი კოშკებისა და მსოფლიო დონის შოპინგის ქალაქი.", ru: "Дом башен-близнецов Петронас и мирового шопинга.", zh: "双子塔与世界级购物美食之都。", hi: "पेट्रोनास ट्विन टावर्स और विश्व स्तरीय खरीदारी का घर।" },
        image: "/images/destinations/kuala-lumpur.jpg", coverImage: "/images/destinations/kuala-lumpur.jpg", heroImage: "/images/destinations/kuala-lumpur.jpg", img: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80",
        places: []
      },
      {
        id: "langkawi",
        slug: "langkawi",
        name: { ar: "لنكاوي", en: "Langkawi", tr: "Langkawi", sv: "Langkawi", ka: "ლანგკავი", ru: "Лангкави", zh: "兰卡威", hi: "लंगकावी" },
        desc: { ar: "أرخبيل الجزر الاستوائية والتلفريك السماوي والجسر المعلق.", en: "Tropical archipelago famous for its SkyCab and Sky Bridge.", tr: "SkyCab teleferiği ve asma köprüsüyle ünlü tropikal takımada.", sv: "Tropisk skärgård känd för sin linbana och hängbro.", ka: "ტროპიკული არქიპელაგი ცნობილი საბაგიროთი და დაკიდული ხიდით.", ru: "Тропический архипелаг, знаменитый канатной дорогой и Небесным мостом.", zh: "以天空缆车和天空之桥闻名的热带群岛。", hi: "स्काईकैब और स्काई ब्रिज के लिए प्रसिद्ध उष्णकटिबंधीय द्वीपसमूह।" },
        image: "/images/destinations/langkawi.jpg", coverImage: "/images/destinations/langkawi.jpg", heroImage: "/images/destinations/langkawi.jpg", img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
        places: []
      }
    ]
  },
  {
    id: "indonesia",
    slug: "indonesia",
    name: { ar: "إندونيسيا", en: "Indonesia", tr: "Endonezya", sv: "Indonesien", ka: "ინდონეზია", ru: "Индонезия", zh: "印度尼西亚", hi: "इंडोनेशिया" },
    desc: {
      ar: "أكبر أرخبيل في العالم بمناظر مدرجات الأرز الخضراء، الشلالات، ومنتجعات بالي.",
      en: "The world's largest archipelago featuring emerald rice terraces, waterfalls, and Bali resorts.",
      tr: "Zümrüt pirinç terasları, şelaleler ve Bali tatil köyleriyle dünyanın en büyük takımadası.",
      sv: "Världens största skärgård med smaragdgröna risterrasser, vattenfall och Bali.",
      ka: "მსოფლიოს უდიდესი არქიპელაგი ზურმუხტისფერი ბრინჯის ტერასებითა და ბალის კურორტებით.",
      ru: "Крупнейший архипелаг мира с изумрудными рисовыми террасами и курортами Бали.",
      zh: "世界上最大的群岛国家，拥有翠绿梯田、瀑布和巴厘岛度假胜地。",
      hi: "पन्ना चावल की छतों, झरनों और बाली रिसॉर्ट्स वाला दुनिया का सबसे बड़ा द्वीपसमूह।"
    },
    image: "/images/destinations/indonesia.jpg", coverImage: "/images/destinations/indonesia.jpg", heroImage: "/images/destinations/indonesia.jpg", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    cities: [
      {
        id: "bali",
        slug: "bali",
        name: { ar: "بالي", en: "Bali", tr: "Bali", sv: "Bali", ka: "ბალი", ru: "Бали", zh: "巴厘岛", hi: "बाली" },
        desc: { ar: "جزيرة الأحلام بشواطئها الساحرة وطبيعتها الخلابة في أوبود.", en: "The Island of Dreams with enchanting beaches and lush nature in Ubud.", tr: "Büyüleyici plajları ve Ubud'un yemyeşil doğasıyla rüyalar adası.", sv: "Drömmarnas ö med förtrollande stränder och grönskande natur i Ubud.", ka: "ოცნების კუნძული მომხიბვლელი პლაჟებითა და უბუდის ბუნებით.", ru: "Остров мечты с чарующими пляжами и пышной природой Убуда.", zh: "拥有迷人海滩和乌布郁郁葱葱自然的梦幻之岛。", hi: "उबुद में आकर्षक समुद्र तटों और हरी-भरी प्रकृति वाला सपनों का द्वीप।" },
        image: "/images/destinations/bali.jpg", coverImage: "/images/destinations/bali.jpg", heroImage: "/images/destinations/bali.jpg", img: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80",
        places: []
      },
      {
        id: "jakarta",
        slug: "jakarta",
        name: { ar: "جاكرتا", en: "Jakarta", tr: "Cakarta", sv: "Jakarta", ka: "ჯაკარტა", ru: "Джакарта", zh: "雅加达", hi: "जकार्ता" },
        desc: { ar: "العاصمة الإندونيسية النابضة بالحياة والأسواق الحديثة.", en: "Indonesia's vibrant capital with modern malls and cultural landmarks.", tr: "Modern alışveriş merkezleri ve kültürel simgeleriyle canlı başkent.", sv: "Indonesiens livliga huvudstad med moderna gallerior och kultur.", ka: "ინდონეზიის ცოცხალი დედაქალაქი თანამედროვე ცენტრებით.", ru: "Оживлённая столица Индонезии с современными центрами.", zh: "充满活力的印尼首都，拥有现代购物中心与文化地标。", hi: "आधुनिक मॉल और सांस्कृतिक स्थलों वाली इंडोनेशिया की जीवंत राजधानी।" },
        image: "/images/destinations/jakarta.jpg", coverImage: "/images/destinations/jakarta.jpg", heroImage: "/images/destinations/jakarta.jpg", img: "https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=1200&q=80",
        places: []
      }
    ]
  },
  {
    id: "maldives",
    slug: "maldives",
    name: { ar: "المالديف", en: "Maldives", tr: "Maldivler", sv: "Maldiverna", ka: "მალდივები", ru: "Мальдивы", zh: "马尔代夫", hi: "मालदीव" },
    desc: {
      ar: "جنة المحيط الهندي بفللها فوق الماء، رمالها البيضاء، ومياهها الكريستالية.",
      en: "Indian Ocean paradise with overwater villas, white sands, and crystal-clear lagoons.",
      tr: "Su üstü villaları, beyaz kumları ve kristal lagünleriyle Hint Okyanusu cenneti.",
      sv: "Indiska oceanens paradis med vattenvillor, vit sand och kristallklara laguner.",
      ka: "ინდოეთის ოკეანის სამოთხე წყალზე განთავსებული ვილებითა და თეთრი ქვიშით.",
      ru: "Рай в Индийском океане с виллами над водой, белым песком и кристальными лагунами.",
      zh: "印度洋天堂，拥有水上别墅、白沙滩和水晶般清澈的泻湖。",
      hi: "ओवरवॉटर विला, सफेद रेत और क्रिस्टल-क्लियर लैगून वाला हिंद महासागर का स्वर्ग।"
    },
    image: "/images/destinations/maldives.jpg", coverImage: "/images/destinations/maldives.jpg", heroImage: "/images/destinations/maldives.jpg", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
    cities: [
      {
        id: "male",
        slug: "male",
        name: { ar: "ماليه والجزر المرجانية", en: "Malé & Atolls", tr: "Malé ve Atoller", sv: "Malé & Atoller", ka: "მალე და ატოლები", ru: "Мале и Атоллы", zh: "马累与环礁", hi: "माले और एटोल" },
        desc: { ar: "أرقى المنتجعات الخاصة فوق الماء وتجارب الغوص الفريدة.", en: "The finest private overwater resorts and unique snorkeling experiences.", tr: "En seçkin özel su üstü tatil köyleri ve eşsiz dalış deneyimleri.", sv: "De finaste privata vattenvillorna och unika snorkelupplevelser.", ka: "საუკეთესო კერძო კურორტები წყალზე და უნიკალური დაივინგი.", ru: "Лучшие частные курорты на воде и уникальный снорклинг.", zh: "顶级私人水上度假村与独特浮潜体验。", hi: "बेहतरीन निजी ओवरवॉटर रिसॉर्ट्स और अनोखे स्नॉर्कलिंग अनुभव।" },
        image: "/images/destinations/male.jpg", coverImage: "/images/destinations/male.jpg", heroImage: "/images/destinations/male.jpg", img: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80",
        places: []
      }
    ]
  },
  {
    id: "austria",
    slug: "austria",
    name: { ar: "النمسا", en: "Austria", tr: "Avusturya", sv: "Österrike", ka: "ავსტრია", ru: "Австрия", zh: "奥地利", hi: "ऑस्ट्रिया" },
    desc: {
      ar: "سحر جبال الألب، القصور الإمبراطورية في فيينا، وبحيرات زيلامسي وهالشتات الخلابة.",
      en: "Alpine charm, imperial palaces in Vienna, and breathtaking lakes in Zell am See and Hallstatt.",
      tr: "Alp cazibesi, Viyana'daki imparatorluk sarayları ve Zell am See'nin nefes kesen gölleri.",
      sv: "Alpin charm, kejserliga palats i Wien och hisnande sjöar i Zell am See.",
      ka: "ალპური ხიბლი, ვენის იმპერიული სასახლეები და ცელ-ამ-ზეეს თვალწარმტაცი ტბები.",
      ru: "Альпийское очарование, императорские дворцы Вены и живописные озёра Целль-ам-Зее.",
      zh: "阿尔卑斯风情、维也纳皇宫以及采尔湖与哈尔施塔特的绝美湖景。",
      hi: "अल्पाइन आकर्षण, वियना के शाही महल और ज़ेल एम सी की मनमोहक झीलें।"
    },
    image: "/images/destinations/austria.jpg", coverImage: "/images/destinations/austria.jpg", heroImage: "/images/destinations/austria.jpg", img: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=1200&q=80",
    cities: [
      {
        id: "vienna",
        slug: "vienna",
        name: { ar: "فيينا", en: "Vienna", tr: "Viyana", sv: "Wien", ka: "ვენა", ru: "Вена", zh: "维也纳", hi: "वियना" },
        desc: { ar: "عاصمة الموسيقى والفن والقصور التاريخية والمقاهي العريقة.", en: "Capital of music, art, historic palaces, and grand cafés.", tr: "Müziğin, sanatın, tarihi sarayların ve köklü kafelerin başkenti.", sv: "Musikens, konstens och de historiska palatsens huvudstad.", ka: "მუსიკის, ხელოვნებისა და ისტორიული სასახლეების დედაქალაქი.", ru: "Столица музыки, искусства, исторических дворцов и венских кофеен.", zh: "音乐、艺术、历史宫殿与百年咖啡馆之都。", hi: "संगीत, कला, ऐतिहासिक महलों और भव्य कैफ़े की राजधानी।" },
        image: "/images/destinations/vienna.jpg", coverImage: "/images/destinations/vienna.jpg", heroImage: "/images/destinations/vienna.jpg", img: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=1200&q=80",
        places: []
      },
      {
        id: "zell-am-see",
        slug: "zell-am-see",
        name: { ar: "زيلامسي", en: "Zell am See", tr: "Zell am See", sv: "Zell am See", ka: "ცელ-ამ-ზეე", ru: "Целль-ам-Зее", zh: "采尔湖", hi: "ज़ेल एम सी" },
        desc: { ar: "لؤلؤة الألب النمساوية ببحيرتها الصافية وقمم كابرون الثلجية.", en: "Pearl of the Austrian Alps with its crystal lake and Kaprun snow peaks.", tr: "Berrak gölü ve Kaprun kar zirveleriyle Avusturya Alpleri'nin incisi.", sv: "Österrikiska Alpernas pärla med kristallklar sjö och Kapruns snötoppar.", ka: "ავსტრიის ალპების მარგალიტი კრისტალური ტბითა და კაპრუნის მწვერვალებით.", ru: "Жемчужина австрийских Альп с чистейшим озером и снежными вершинами Капруна.", zh: "奥地利阿尔卑斯明珠，拥有清澈湖泊与卡普伦雪峰。", hi: "क्रिस्टल झील और काप्रुन की बर्फीली चोटियों वाला ऑस्ट्रियाई आल्प्स का मोती।" },
        image: "/images/destinations/zell-am-see.jpg", coverImage: "/images/destinations/zell-am-see.jpg", heroImage: "/images/destinations/zell-am-see.jpg", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
        places: []
      }
    ]
  },
  {
    id: "switzerland",
    slug: "switzerland",
    name: { ar: "سويسرا", en: "Switzerland", tr: "İsviçre", sv: "Schweiz", ka: "შვეიცარია", ru: "Швейцария", zh: "瑞士", hi: "स्विट्ज़रलैंड" },
    desc: {
      ar: "أجمل المناظر الطبيعية في أوروبا من قمم إنترلاكن إلى بحيرة جنيف وزيورخ.",
      en: "Europe's most scenic landscapes from Interlaken peaks to Lake Geneva and Zurich.",
      tr: "Interlaken zirvelerinden Cenevre Gölü ve Zürih'e Avrupa'nın en büyüleyici manzaraları.",
      sv: "Europas vackraste landskap från Interlakens toppar till Genèvesjön och Zürich.",
      ka: "ევროპის ულამაზესი პეიზაჟები ინტერლაკენის მწვერვალებიდან ჟენევის ტბამდე.",
      ru: "Самые живописные пейзажи Европы от вершин Интерлакена до Женевского озера и Цюриха.",
      zh: "欧洲最美自然风光，从因特拉肯雪峰到日内瓦湖与苏黎世。",
      hi: "इंटरलेकन की चोटियों से लेकर जिनेवा झील और ज्यूरिख तक यूरोप के सबसे सुंदर दृश्य।"
    },
    image: "/images/destinations/switzerland.jpg", coverImage: "/images/destinations/switzerland.jpg", heroImage: "/images/destinations/switzerland.jpg", img: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80",
    cities: [
      {
        id: "interlaken",
        slug: "interlaken",
        name: { ar: "إنترلاكن", en: "Interlaken", tr: "Interlaken", sv: "Interlaken", ka: "ინტერლაკენი", ru: "Интерлакен", zh: "因特拉肯", hi: "इंटरलेकन" },
        desc: { ar: "قلب جبال الألب بين بحيرتي ثون وبرينز وبوابة قمة يونغفراو.", en: "Heart of the Alps between Lakes Thun and Brienz and gateway to Jungfrau.", tr: "Thun ve Brienz gölleri arasında Alpler'in kalbi ve Jungfrau kapısı.", sv: "Alpernas hjärta mellan sjöarna Thun och Brienz.", ka: "ალპების გული თუნისა და ბრიენცის ტბებს შორის.", ru: "Сердце Альп между озёрами Тун и Бриенц и ворота к вершине Юнгфрау.", zh: "位于图恩湖与布里恩茨湖之间的阿尔卑斯心脏，通往少女峰的门户。", hi: "थून और ब्रिएंज़ झीलों के बीच आल्प्स का दिल और जुंगफ्राउ का प्रवेश द्वार।" },
        image: "/images/destinations/interlaken.jpg", coverImage: "/images/destinations/interlaken.jpg", heroImage: "/images/destinations/interlaken.jpg", img: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1200&q=80",
        places: []
      },
      {
        id: "zurich",
        slug: "zurich",
        name: { ar: "زيورخ", en: "Zurich", tr: "Zürih", sv: "Zürich", ka: "ციურიხი", ru: "Цюрих", zh: "苏黎世", hi: "ज्यूरिख" },
        desc: { ar: "مدينة البحيرة والبلدة القديمة الأنيقة والتسوق الفاخر.", en: "Lakeside elegance, charming Old Town, and luxury shopping.", tr: "Göl kenarı zarafeti, büyüleyici Eski Şehir ve lüks alışveriş.", sv: "Elegans vid sjön, charmig gammal stad och lyxshopping.", ka: "ტბისპირა ელეგანტურობა, მომხიბვლელი ძველი ქალაქი და ლუქს შოპინგი.", ru: "Элегантность на берегу озера, уютный Старый город и люксовый шопинг.", zh: "湖畔优雅风情、迷人老城与奢华购物体验。", hi: "झील के किनारे की भव्यता, आकर्षक ओल्ड टाउन और लक्ज़री खरीदारी।" },
        image: "/images/destinations/zurich.jpg", coverImage: "/images/destinations/zurich.jpg", heroImage: "/images/destinations/zurich.jpg", img: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&w=1200&q=80",
        places: []
      }
    ]
  },
  {
    id: "italy",
    slug: "italy",
    name: { ar: "إيطاليا", en: "Italy", tr: "İtalya", sv: "Italien", ka: "იტალია", ru: "Италия", zh: "意大利", hi: "इटली" },
    desc: {
      ar: "مهد الحضارة والفن والموضة من روما وميلانو إلى قنوات البندقية وبحيرة كومو.",
      en: "Cradle of civilization, art, and fashion from Rome and Milan to Venice canals and Lake Como.",
      tr: "Roma ve Milano'dan Venedik kanallarına ve Como Gölü'ne medeniyet, sanat ve modanın beşiği.",
      sv: "Civilisationens, konstens och modets vagga från Rom och Milano till Venedig.",
      ka: "ცივილიზაციის, ხელოვნებისა და მოდის აკვანი რომიდან და მილანიდან ვენეციამდე.",
      ru: "Колыбель цивилизации, искусства и моды от Рима и Милана до каналов Венеции и озера Комо.",
      zh: "文明、艺术与时尚的摇篮，从罗马、米兰到威尼斯水城与科莫湖。",
      hi: "रोम और मिलान से लेकर वेनिस की नहरों और कोमो झील तक सभ्यता, कला और फैशन का केंद्र।"
    },
    image: "/images/destinations/italy.jpg", coverImage: "/images/destinations/italy.jpg", heroImage: "/images/destinations/italy.jpg", img: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1200&q=80",
    cities: [
      {
        id: "rome",
        slug: "rome",
        name: { ar: "روما", en: "Rome", tr: "Roma", sv: "Rom", ka: "რომი", ru: "Рим", zh: "罗马", hi: "रोम" },
        desc: { ar: "المدينة الخالدة بمعالمها التاريخية العريقة وساحاتها الساحرة.", en: "The Eternal City with iconic ancient landmarks and enchanting piazzas.", tr: "İkonik antik yapıları ve büyüleyici meydanlarıyla Ebedi Şehir.", sv: "Den eviga staden med ikoniska antika landmärken och torg.", ka: "მარადიული ქალაქი უძველესი ძეგლებითა და მომხიბვლელი მოედნებით.", ru: "Вечный город с легендарными памятниками и очаровательными площадями.", zh: "拥有标志性古迹与迷人广场的永恒之城。", hi: "प्रतिष्ठित प्राचीन स्थलों और आकर्षक चौकों वाला शाश्वत शहर।" },
        image: "/images/destinations/rome.jpg", coverImage: "/images/destinations/rome.jpg", heroImage: "/images/destinations/rome.jpg", img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
        places: []
      },
      {
        id: "milan",
        slug: "milan",
        name: { ar: "ميلانو", en: "Milan", tr: "Milano", sv: "Milano", ka: "მილანი", ru: "Милан", zh: "米兰", hi: "मिलान" },
        desc: { ar: "عاصمة الموضة العالمية وساحة الدومو وقربها من بحيرة كومو.", en: "Global fashion capital, Piazza del Duomo, and gateway to Lake Como.", tr: "Dünya moda başkenti, Duomo Meydanı ve Como Gölü'ne açılan kapı.", sv: "Världens modehuvudstad, Piazza del Duomo och nära Comosjön.", ka: "მსოფლიო მოდის დედაქალაქი, დუომოს მოედანი და კომოს ტბის კარიბჭე.", ru: "Мировая столица моды, площадь Дуомо и ворота к озеру Комо.", zh: "世界时尚之都、大教堂广场以及通往科莫湖的门户。", hi: "वैश्विक फैशन राजधानी, पियाज़ा डेल डुओमो और कोमो झील का प्रवेश द्वार।" },
        image: "/images/destinations/milan.jpg", coverImage: "/images/destinations/milan.jpg", heroImage: "/images/destinations/milan.jpg", img: "https://images.unsplash.com/photo-1513581166391-887a96ddeafd?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1513581166391-887a96ddeafd?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1513581166391-887a96ddeafd?auto=format&fit=crop&w=1200&q=80",
        places: []
      }
    ]
  },
  {
    id: "france",
    slug: "france",
    name: { ar: "فرنسا", en: "France", tr: "Fransa", sv: "Frankrike", ka: "საფრანგეთი", ru: "Франция", zh: "法国", hi: "फ़्रांस" },
    desc: {
      ar: "وجهة الأناقة والفن من برج إيفل في باريس إلى شواطئ الريفييرا الفرنسية في نيس وكان.",
      en: "Destination of elegance and art from the Eiffel Tower in Paris to the French Riviera in Nice and Cannes.",
      tr: "Paris'teki Eyfel Kulesi'nden Nice ve Cannes sahillerine zarafet ve sanatın adresi.",
      sv: "Elegansens och konstens destination från Eiffeltornet i Paris till Franska rivieran.",
      ka: "ელეგანტურობისა და ხელოვნების ქვეყანა პარიზის ეიფელის კოშკიდან ფრანგულ რივიერამდე.",
      ru: "Страна элегантности и искусства от Эйфелевой башни в Париже до Французской Ривьеры.",
      zh: "优雅与艺术之国，从巴黎埃菲尔铁塔到尼斯与戛纳的蔚蓝海岸。",
      hi: "पेरिस के एफिल टॉवर से लेकर नीस और कान्स के फ्रेंच रिवेरा तक सुंदरता और कला का गंतव्य।"
    },
    image: "/images/destinations/france.jpg", coverImage: "/images/destinations/france.jpg", heroImage: "/images/destinations/france.jpg", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    cities: [
      {
        id: "paris",
        slug: "paris",
        name: { ar: "باريس", en: "Paris", tr: "Paris", sv: "Paris", ka: "პარიზი", ru: "Париж", zh: "巴黎", hi: "पेरिस" },
        desc: { ar: "مدينة النور وبرج إيفل والشانزليزيه والمتاحف العالمية.", en: "The City of Light, Eiffel Tower, Champs-Élysées, and world-famous museums.", tr: "Işıklar Şehri, Eyfel Kulesi, Champs-Élysées ve dünyaca ünlü müzeler.", sv: "Ljusets stad, Eiffeltornet, Champs-Élysées och världsberömda museer.", ka: "სინათლის ქალაქი, ეიფელის კოშკი, შანზ-ელიზე და მსოფლიო მუზეუმები.", ru: "Город огней, Эйфелева башня, Елисейские поля и всемирно известные музеи.", zh: "光之城、埃菲尔铁塔、香榭丽舍大街与世界级博物馆。", hi: "रोशनी का शहर, एफिल टॉवर, चैंप्स-एलिसीज़ और विश्व प्रसिद्ध संग्रहालय।" },
        image: "/images/destinations/paris.jpg", coverImage: "/images/destinations/paris.jpg", heroImage: "/images/destinations/paris.jpg", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
        places: []
      },
      {
        id: "nice",
        slug: "nice",
        name: { ar: "نيس والريفييرا", en: "Nice & Riviera", tr: "Nice ve Riviyera", sv: "Nice & Rivieran", ka: "ნიცა და რივიერა", ru: "Ницца и Ривьера", zh: "尼斯与蔚蓝海岸", hi: "नीस और रिवेरा" },
        desc: { ar: "ساحل الكوت دازور الفيروزي والمنتجعات المتوسطية الراقية.", en: "Turquoise Côte d'Azur coastline and upscale Mediterranean resorts.", tr: "Turkuaz Côte d'Azur sahili ve seçkin Akdeniz tatil beldeleri.", sv: "Turkos Côte d'Azur-kustlinje och exklusiva Medelhavsresorter.", ka: "ფირუზისფერი ლაჟვარდოვანი სანაპირო და ხმელთაშუაზღვისპირა კურორტები.", ru: "Бирюзовое побережье Лазурного Берега и престижные средиземноморские курорты.", zh: "碧蓝的蔚蓝海岸线与高雅的地中海度假胜地。", hi: "फ़िरोज़ा कोट डी'ज़ूर तटरेखा और शानदार भूमध्यसागरीय रिसॉर्ट्स।" },
        image: "/images/destinations/nice.jpg", coverImage: "/images/destinations/nice.jpg", heroImage: "/images/destinations/nice.jpg", img: "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1200&q=80",
        places: []
      }
    ]
  },
  {
    id: "spain",
    slug: "spain",
    name: { ar: "إسبانيا", en: "Spain", tr: "İspanya", sv: "Spanien", ka: "ესპანეთი", ru: "Испания", zh: "西班牙", hi: "स्पेन" },
    desc: {
      ar: "تنوع ساحر يجمع بين عمارة برشلونة الفنية، حيوية مدريد، وعراقة الأندلس وماربيا.",
      en: "Enchanting diversity uniting Barcelona's artistic architecture, Madrid's vibrancy, and Andalusia's heritage.",
      tr: "Barselona'nın sanatsal mimarisini, Madrid'in enerjisini ve Endülüs mirasını birleştiren büyüleyici çeşitlilik.",
      sv: "Förtrollande mångfald som förenar Barcelonas arkitektur, Madrids puls och Andalusiens arv.",
      ka: "მომხიბვლელი მრავალფეროვნება, რომელიც აერთიანებს ბარსელონას, მადრიდსა და ანდალუსიას.",
      ru: "Чарующее разнообразие архитектуры Барселоны, энергии Мадрида и наследия Андалусии.",
      zh: "迷人的多元魅力，融合巴塞罗那的艺术建筑、马德里的活力与安达卢西亚的历史底蕴。",
      hi: "बार्सिलोना की कलात्मक वास्तुकला, मैड्रिड की जीवंतता और अंडालूसिया की विरासत का संगम।"
    },
    image: "/images/destinations/spain.jpg", coverImage: "/images/destinations/spain.jpg", heroImage: "/images/destinations/spain.jpg", img: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1200&q=80",
    cities: [
      {
        id: "barcelona",
        slug: "barcelona",
        name: { ar: "برشلونة", en: "Barcelona", tr: "Barselona", sv: "Barcelona", ka: "ბარსელონა", ru: "Барселона", zh: "巴塞罗那", hi: "बार्सिलोना" },
        desc: { ar: "تحف غاودي المعمارية، شارع الرامبلا، وشواطئ البحر المتوسط.", en: "Gaudí's architectural masterpieces, La Rambla, and Mediterranean beaches.", tr: "Gaudí'nin mimari başyapıtları, La Rambla ve Akdeniz plajları.", sv: "Gaudís arkitektoniska mästerverk, La Rambla och Medelhavsstränder.", ka: "გაუდის არქიტექტურული შედევრები, ლა რამბლა და ხმელთაშუა ზღვის პლაჟები.", ru: "Архитектурные шедевры Гауди, бульвар Рамбла и пляжи Средиземного моря.", zh: "高迪的建筑杰作、兰布拉大道与地中海海滩。", hi: "गौडी की स्थापत्य कृतियाँ, ला रामब्ला और भूमध्यसागरीय समुद्र तट।" },
        image: "/images/destinations/barcelona.jpg", coverImage: "/images/destinations/barcelona.jpg", heroImage: "/images/destinations/barcelona.jpg", img: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80",
        places: []
      },
      {
        id: "madrid",
        slug: "madrid",
        name: { ar: "مدريد", en: "Madrid", tr: "Madrid", sv: "Madrid", ka: "მადრიდი", ru: "Мадрид", zh: "马德里", hi: "मैड्रिड" },
        desc: { ar: "العاصمة الملكية بمتاحفها العالمية وساحاتها الحيوية وحديقة الريتيرو.", en: "Royal capital with world-class museums, lively plazas, and Retiro Park.", tr: "Dünya standartlarında müzeleri, canlı meydanları ve Retiro Parkı ile kraliyet başkenti.", sv: "Kunglig huvudstad med museer i världsklass, livliga torg och Retiroparken.", ka: "სამეფო დედაქალაქი მსოფლიო მუზეუმებით, ცოცხალი მოედნებითა და რეტიროს პარკით.", ru: "Королевская столица с музеями мирового класса, оживлёнными площадями и парком Ретиро.", zh: "皇家首都，拥有世界级博物馆、热闹广场与丽池公园。", hi: "विश्व स्तरीय संग्रहालयों, जीवंत चौकों और रेटिरो पार्क वाली शाही राजधानी।" },
        image: "/images/destinations/madrid.jpg", coverImage: "/images/destinations/madrid.jpg", heroImage: "/images/destinations/madrid.jpg", img: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=80",
        places: []
      }
    ]
  }
  ,{
    id: "qatar",
    slug: "qatar",
    name: { ar: "قطر", en: "Qatar", tr: "Katar", sv: "Qatar", ka: "კატარი", ru: "Катар", zh: "卡塔尔", hi: "क़तर" },
    desc: {
      ar: "لؤلؤة الخليج حيث تلتقي العمارة العصرية في الدوحة مع أصالة سوق واقف وسحر الكثبان.",
      en: "Pearl of the Gulf where Doha's modern skyline meets Souq Waqif's heritage and golden dunes.",
      tr: "Doha'nın modern silüetinin Souq Waqif mirası ve altın kumullarla buluştuğu Körfez'in incisi.",
      sv: "Vikens pärla där Dohas moderna silhuett möter Souq Waqifs arv och gyllene sanddyner.",
      ka: "ყურის მარგალიტი, სადაც დოჰას თანამედროვე არქიტექტურა სუკ ვაკიფის მემკვიდრეობას ერწყმის.",
      ru: "Жемчужина Залива, где современный облик Дохи сочетается с наследием Сук-Вакиф и дюнами.",
      zh: "海湾明珠，多哈现代天际线与瓦其夫集市传统及金色沙丘交相辉映。",
      hi: "खाड़ी का मोती जहाँ दोहा का आधुनिक क्षितिज सूक वाकिफ़ की विरासत और सुनहरे टीलों से मिलता है।"
    },
    image: "/images/destinations/qatar-lusail.jpg?v=3", coverImage: "/images/destinations/qatar-lusail.jpg?v=3", heroImage: "/images/destinations/qatar-lusail.jpg?v=3", img: "https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=1200&q=80",
    cities: [
      {
        id: "doha",
        slug: "doha",
        name: { ar: "الدوحة", en: "Doha", tr: "Doha", sv: "Doha", ka: "დოჰა", ru: "Доха", zh: "多哈", hi: "दोहा" },
        desc: { ar: "عاصمة الثقافة والفن الإسلامي والكورنيش الساحر ولؤلؤة قطر.", en: "Capital of culture, Islamic art, the scenic Corniche, and The Pearl-Qatar.", tr: "Kültür, İslam sanatı, büyüleyici Korniş ve The Pearl-Qatar'ın başkenti.", sv: "Kulturens, islamisk konsts och den vackra Cornichens huvudstad.", ka: "კულტურის, ისლამური ხელოვნებისა და კორნიშის სანაპიროს დედაქალაქი.", ru: "Столица культуры, исламского искусства, живописной набережной Корниш и Жемчужины Катара.", zh: "文化与伊斯兰艺术之都，拥有迷人海滨大道与珍珠岛。", hi: "संस्कृति, इस्लामी कला, सुंदर कॉर्निश और द पर्ल-क़तर की राजधानी।" },
        image: "/images/destinations/doha-souq-waqif.jpg?v=3", coverImage: "/images/destinations/doha-souq-waqif.jpg?v=3", heroImage: "/images/destinations/doha-souq-waqif.jpg?v=3", img: "https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=1200&q=80",
        places: []
      }
    ]
  },
  {
    id: "uae",
    slug: "uae",
    name: { ar: "الإمارات", en: "UAE", tr: "BAE", sv: "Förenade Arabemiraten", ka: "არაბთა გაერთიანებული საამიროები", ru: "ОАЭ", zh: "阿联酋", hi: "संयुक्त अरब अमीरात" },
    desc: {
      ar: "وجهة الفخامة والابتكار من برج خليفة في دبي إلى جامع الشيخ زايد الكبير في أبوظبي.",
      en: "Destination of luxury and innovation from Dubai's Burj Khalifa to Abu Dhabi's Sheikh Zayed Grand Mosque.",
      tr: "Dubai'deki Burj Khalifa'dan Abu Dabi'deki Şeyh Zayid Camii'ne lüks ve yeniliğin adresi.",
      sv: "Lyxens och innovationens destination från Burj Khalifa i Dubai till Abu Dhabi.",
      ka: "ფუფუნებისა და ინოვაციების ქვეყანა დუბაის ბურჯ ხალიფადან აბუ-დაბიმდე.",
      ru: "Направление роскоши и инноваций от Бурдж-Халифа в Дубае до Большой мечети в Абу-Даби.",
      zh: "奢华与创新之都，从迪拜哈利法塔到阿布扎比谢赫扎耶德大清真寺。",
      hi: "दुबई के बुर्ज खलीफा से लेकर अबू धाबी की शेख जायद ग्रैंड मस्जिद तक विलासिता और नवाचार का गंतव्य।"
    },
    image: "/images/destinations/uae.jpg", coverImage: "/images/destinations/uae.jpg", heroImage: "/images/destinations/uae.jpg", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    cities: [
      {
        id: "dubai",
        slug: "dubai",
        name: { ar: "دبي", en: "Dubai", tr: "Dubai", sv: "Dubai", ka: "დუბაი", ru: "Дубай", zh: "迪拜", hi: "दुबई" },
        desc: { ar: "مدينة المستقبل وبرج خليفة ومرسى دبي والتسوق والترفيه العالمي.", en: "City of the future, Burj Khalifa, Dubai Marina, and world-class entertainment.", tr: "Geleceğin şehri, Burj Khalifa, Dubai Marina ve dünya standartlarında eğlence.", sv: "Framtidens stad, Burj Khalifa, Dubai Marina och underhållning i världsklass.", ka: "მომავლის ქალაქი, ბურჯ ხალიფა, დუბაი მარინა და მსოფლიო დონის გართობა.", ru: "Город будущего, Бурдж-Халифа, Дубай Марина и развлечения мирового уровня.", zh: "未来之城、哈利法塔、迪拜码头与世界级娱乐体验。", hi: "भविष्य का शहर, बुर्ज खलीफा, दुबई मरीना और विश्व स्तरीय मनोरंजन।" },
        image: "/images/destinations/dubai.jpg", coverImage: "/images/destinations/dubai.jpg", heroImage: "/images/destinations/dubai.jpg", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
        places: []
      },
      {
        id: "abu-dhabi",
        slug: "abu-dhabi",
        name: { ar: "أبوظبي", en: "Abu Dhabi", tr: "Abu Dabi", sv: "Abu Dhabi", ka: "აბუ-დაბი", ru: "Абу-Даби", zh: "阿布扎比", hi: "अबू धाबी" },
        desc: { ar: "العاصمة الأنيقة بمتحف اللوفر وجزيرة ياس وجامع الشيخ زايد الكبير.", en: "Elegant capital home to the Louvre, Yas Island, and Sheikh Zayed Grand Mosque.", tr: "Louvre Müzesi, Yas Adası ve Şeyh Zayid Camii'ne ev sahipliği yapan zarif başkent.", sv: "Elegant huvudstad med Louvren, Yas Island och Sheikh Zayed-moskén.", ka: "ელეგანტური დედაქალაქი ლუვრის მუზეუმით, იასის კუნძულითა და დიდი მეჩეთით.", ru: "Элегантная столица с Лувром, островом Яс и Большой мечетью шейха Зайда.", zh: "优雅之都，拥有阿布扎比卢浮宫、亚斯岛与谢赫扎耶德大清真寺。", hi: "लूव्र संग्रहालय, यास द्वीप और शेख जायद ग्रैंड मस्जिद वाली भव्य राजधानी।" },
        image: "/images/destinations/abu-dhabi.jpg", coverImage: "/images/destinations/abu-dhabi.jpg", heroImage: "/images/destinations/abu-dhabi.jpg", img: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1200&q=80",
        places: []
      }
    ]
  },
  {
    id: "saudi-arabia",
    slug: "saudi-arabia",
    name: { ar: "السعودية", en: "Saudi Arabia", tr: "Suudi Arabistan", sv: "Saudiarabien", ka: "საუდის არაბეთი", ru: "Саудовская Аравия", zh: "沙特阿拉伯", hi: "सऊदी अरब" },
    desc: {
      ar: "أرض الأصالة والتاريخ والطبيعة الساحرة من العلا وجدة التاريخية إلى الرياض وعسير.",
      en: "Land of heritage, history, and breathtaking landscapes from AlUla and Jeddah to Riyadh and Asir.",
      tr: "AlUla ve tarihi Cidde'den Riyad ve Asir'e miras, tarih ve büyüleyici doğanın ülkesi.",
      sv: "Arvets, historiens och den hisnande naturens land från AlUla och Jeddah till Riyadh.",
      ka: "მემკვიდრეობის, ისტორიისა და ულამაზესი ბუნების ქვეყანა ალ-ულადან რიადამდე.",
      ru: "Земля наследия, истории и потрясающей природы от Аль-Улы и Джидды до Эр-Рияда.",
      zh: "传承、历史与壮丽自然之地，从埃尔奥拉、吉达到利雅得与阿西尔。",
      hi: "अल-उला और जेद्दा से लेकर रियाद और असीर तक विरासत, इतिहास और मनमोहक प्रकृति की भूमि।"
    },
    image: "/images/destinations/saudi-arabia.jpg", coverImage: "/images/destinations/saudi-arabia.jpg", heroImage: "/images/destinations/saudi-arabia.jpg", img: "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&w=1200&q=80",
    cities: [
      {
        id: "riyadh",
        slug: "riyadh",
        name: { ar: "الرياض", en: "Riyadh", tr: "Riyad", sv: "Riyadh", ka: "რიადი", ru: "Эр-Рияд", zh: "利雅得", hi: "रियाद" },
        desc: { ar: "العاصمة النابضة بالحيوية بين الدرعية التاريخية وأبراجها العصرية ومواسمها العالمية.", en: "Vibrant capital uniting historic Diriyah, modern towers, and global seasons.", tr: "Tarihi Diriye, modern kuleler ve dünya çapında etkinlikleri birleştiren canlı başkent.", sv: "Livfull huvudstad som förenar historiska Diriyah med moderna skyskrapor.", ka: "ცოცხალი დედაქალაქი, რომელიც ისტორიულ დირიასა და თანამედროვე ცათამბჯენებს აერთიანებს.", ru: "Оживлённая столица, объединяющая историческую Эд-Диръию и современные небоскрёбы.", zh: "充满活力的首都，融合历史名城德拉伊耶与现代摩天大楼。", hi: "ऐतिहासिक दिरियाह और आधुनिक टावरों को जोड़ने वाली जीवंत राजधानी।" },
        image: "/images/destinations/riyadh.jpg", coverImage: "/images/destinations/riyadh.jpg", heroImage: "/images/destinations/riyadh.jpg", img: "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&w=1200&q=80",
        places: []
      },
      {
        id: "jeddah",
        slug: "jeddah",
        name: { ar: "جدة", en: "Jeddah", tr: "Cidde", sv: "Jeddah", ka: "ჯიდა", ru: "Джидда", zh: "吉达", hi: "जेद्दा" },
        desc: { ar: "عروس البحر الأحمر بكورنيشها الساحر وجدة التاريخية (البلد).", en: "Bride of the Red Sea with its scenic Corniche and Historic Al-Balad.", tr: "Büyüleyici Kornişi ve tarihi Al-Balad bölgesiyle Kızıldeniz'in gelini.", sv: "Röda havets brud med sin vackra Corniche och historiska Al-Balad.", ka: "წითელი ზღვის პატარძალი ულამაზესი სანაპიროთა და ისტორიული ალ-ბალადით.", ru: "Невеста Красного моря с живописной набережной и историческим районом Аль-Балад.", zh: "红海新娘，拥有迷人海滨大道与历史老城巴拉德。", hi: "सुंदर कॉर्निश और ऐतिहासिक अल-बलद वाली लाल सागर की दुल्हन।" },
        image: "/images/destinations/jeddah.jpg", coverImage: "/images/destinations/jeddah.jpg", heroImage: "/images/destinations/jeddah.jpg", img: "https://images.unsplash.com/photo-1578895101408-1a36b834405b?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1578895101408-1a36b834405b?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1578895101408-1a36b834405b?auto=format&fit=crop&w=1200&q=80",
        places: []
      },
      {
        id: "alula",
        slug: "alula",
        name: { ar: "العلا", en: "AlUla", tr: "AlUla", sv: "AlUla", ka: "ალ-ულა", ru: "Аль-Ула", zh: "埃尔奥拉", hi: "अल-उला" },
        desc: { ar: "متحف حي تحت السماء بتكويناتها الصخرية الفريدة وآثار الحجر وقاعة مرايا.", en: "Living open-air museum with dramatic rock formations, Hegra, and Maraya.", tr: "Eşsiz kaya oluşumları, Hegra ve Maraya ile açık hava müzesi.", sv: "Ett levande utomhusmuseum med dramatiska klippformationer och Hegra.", ka: "ცოცხალი მუზეუმი ღია ცის ქვეშ უნიკალური კლდეებითა და ჰეგრას ძეგლებით.", ru: "Живой музей под открытым небом с уникальными скалами, Хегрой и залом Марайя.", zh: "露天活博物馆，拥有壮观岩层、黑格拉遗址与马拉亚音乐厅。", hi: "अनोखी चट्टानों, हेग्रा और मराया के साथ एक जीवंत ओपन-एयर संग्रहालय।" },
        image: "/images/destinations/alula.jpg", coverImage: "/images/destinations/alula.jpg", heroImage: "/images/destinations/alula.jpg", img: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?auto=format&fit=crop&w=1200&q=80", photo: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?auto=format&fit=crop&w=1200&q=80", banner: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?auto=format&fit=crop&w=1200&q=80",
        places: []
      }
    ]
  }
];


