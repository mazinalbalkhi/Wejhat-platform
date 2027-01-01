"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useCurrentLanguage } from "@/lib/useCurrentLanguage";
import type { Language } from "@/lib/translations";

const AUTH_COPY: Record<
  Language,
  {
    memberFallback: string;
    myList: string;
    freeAccountLogin: string;
    freeBadge: string;
    createTitle: string;
    loginTitle: string;
    perksTitle: string;
    perk1: string;
    perk2: string;
    perk3: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    passwordLabel: string;
    processing: string;
    createBtn: string;
    loginBtn: string;
    haveAccount: string;
    noAccount: string;
    signInLink: string;
    createFreeLink: string;
    tripListTitle: string;
    emptySaved: string;
    remove: string;
    sendWhatsApp: string;
    logout: string;
    genericError: string;
  }
> = {
  ar: {
    memberFallback: "عضو وجهات",
    myList: "قائمتي",
    freeAccountLogin: "✦ حساب مجاني / دخول",
    freeBadge: "✦ عضوية مجانية 100%",
    createTitle: "أنشئ حسابك في 10 ثوانٍ",
    loginTitle: "تسجيل الدخول",
    perksTitle: "مزايا العضوية المجانية:",
    perk1: "• حفظ الفنادق والأكواخ والمعالم في قائمة رحلتك الخاصة ❤️",
    perk2: "• إرسال قائمتك الكاملة للواتساب بضغطة زر لترتيب الحجز مجاناً",
    perk3: "• ظهور شارة \"مسافر موثّق ✓\" على تقييماتك",
    nameLabel: "الاسم",
    namePlaceholder: "مثال: أحمد",
    emailLabel: "البريد الإلكتروني",
    passwordLabel: "كلمة المرور",
    processing: "جاري التنفيذ...",
    createBtn: "إنشاء الحساب المجاني الآن",
    loginBtn: "دخول لحسابي",
    haveAccount: "لديك حساب بالفعل؟ ",
    noAccount: "ليس لديك حساب؟ ",
    signInLink: "سجّل الدخول",
    createFreeLink: "أنشئ حساباً مجانياً",
    tripListTitle: "❤️ قائمة رحلتي",
    emptySaved: "لم تحفظ أي مكان بعد. اضغط على أيقونة ❤️ في أي فندق أو كوخ أو معلم لإضافته هنا!",
    remove: "حذف",
    sendWhatsApp: "💬 أرسل القائمة للواتساب لترتيبها مجاناً",
    logout: "تسجيل الخروج",
    genericError: "حدث خطأ، تأكد من البيانات وحاول مرة أخرى"
  },
  en: {
    memberFallback: "Wejhat Member",
    myList: "My List",
    freeAccountLogin: "✦ Free Account / Sign In",
    freeBadge: "✦ 100% Free Membership",
    createTitle: "Create Your Account in 10s",
    loginTitle: "Sign In",
    perksTitle: "Free Membership Perks:",
    perk1: "• Save hotels, cottages & landmarks to your personal trip list ❤️",
    perk2: "• Send your full list to WhatsApp in one click for free booking help",
    perk3: "• Display the \"Verified Traveler ✓\" badge on your reviews",
    nameLabel: "Name",
    namePlaceholder: "e.g. Alex",
    emailLabel: "Email",
    passwordLabel: "Password",
    processing: "Processing...",
    createBtn: "Create Free Account Now",
    loginBtn: "Sign In to My Account",
    haveAccount: "Already have an account? ",
    noAccount: "Don't have an account? ",
    signInLink: "Sign In",
    createFreeLink: "Create a free account",
    tripListTitle: "❤️ My Trip List",
    emptySaved: "No saved places yet. Tap ❤️ on any hotel, cottage, or landmark to add it here!",
    remove: "Remove",
    sendWhatsApp: "💬 Send List to WhatsApp for Free Planning",
    logout: "Sign Out",
    genericError: "An error occurred. Please check your details and try again."
  },
  tr: {
    memberFallback: "Wejhat Üyesi",
    myList: "Listem",
    freeAccountLogin: "✦ Ücretsiz Hesap / Giriş",
    freeBadge: "✦ %100 Ücretsiz Üyelik",
    createTitle: "10 Saniyede Hesabını Oluştur",
    loginTitle: "Giriş Yap",
    perksTitle: "Ücretsiz Üyelik Avantajları:",
    perk1: "• Otelleri, kır evlerini ve mekanları seyahat listene kaydet ❤️",
    perk2: "• Ücretsiz rezervasyon desteği için listeni tek tıkla WhatsApp'a gönder",
    perk3: "• Yorumlarında \"Doğrulanmış Gezgin ✓\" rozeti görünsün",
    nameLabel: "Ad",
    namePlaceholder: "Örn: Ahmet",
    emailLabel: "E-posta",
    passwordLabel: "Şifre",
    processing: "İşleniyor...",
    createBtn: "Şimdi Ücretsiz Hesap Oluştur",
    loginBtn: "Hesabıma Giriş Yap",
    haveAccount: "Zaten hesabın var mı? ",
    noAccount: "Hesabın yok mu? ",
    signInLink: "Giriş Yap",
    createFreeLink: "Ücretsiz hesap oluştur",
    tripListTitle: "❤️ Seyahat Listem",
    emptySaved: "Henüz kayıtlı yer yok. Eklemek için herhangi bir otel veya mekanda ❤️ simgesine dokun!",
    remove: "Sil",
    sendWhatsApp: "💬 Ücretsiz Planlama İçin Listeyi WhatsApp'a Gönder",
    logout: "Çıkış Yap",
    genericError: "Bir hata oluştu, bilgilerinizi kontrol edip tekrar deneyin."
  },
  sv: {
    memberFallback: "Wejhat-medlem",
    myList: "Min lista",
    freeAccountLogin: "✦ Gratis konto / Logga in",
    freeBadge: "✦ 100% Gratis medlemskap",
    createTitle: "Skapa ditt konto på 10 sek",
    loginTitle: "Logga in",
    perksTitle: "Fördelar med gratis medlemskap:",
    perk1: "• Spara hotell, stugor och sevärdheter i din reslista ❤️",
    perk2: "• Skicka hela listan till WhatsApp med ett klick för gratis bokningshjälp",
    perk3: "• Visa märket \"Verifierad resenär ✓\" på dina recensioner",
    nameLabel: "Namn",
    namePlaceholder: "t.ex. Erik",
    emailLabel: "E-post",
    passwordLabel: "Lösenord",
    processing: "Bearbetar...",
    createBtn: "Skapa gratis konto nu",
    loginBtn: "Logga in på mitt konto",
    haveAccount: "Har du redan ett konto? ",
    noAccount: "Har du inget konto? ",
    signInLink: "Logga in",
    createFreeLink: "Skapa ett gratis konto",
    tripListTitle: "❤️ Min reslista",
    emptySaved: "Inga sparade platser ännu. Tryck på ❤️ på ett hotell eller en plats för att spara!",
    remove: "Ta bort",
    sendWhatsApp: "💬 Skicka listan till WhatsApp för gratis hjälp",
    logout: "Logga ut",
    genericError: "Ett fel uppstod. Kontrollera dina uppgifter och försök igen."
  },
  ka: {
    memberFallback: "Wejhat-ის წევრი",
    myList: "ჩემი სია",
    freeAccountLogin: "✦ უფასო ანგარიში / შესვლა",
    freeBadge: "✦ 100% უფასო წევრობა",
    createTitle: "შექმენით ანგარიში 10 წამში",
    loginTitle: "შესვლა",
    perksTitle: "უფასო წევრობის უპირატესობები:",
    perk1: "• შეინახეთ სასტუმროები, კოტეჯები და ადგილები თქვენს სიაში ❤️",
    perk2: "• გაგზავნეთ სრული სია WhatsApp-ში ერთი დაჭერით უფასო დაჯავშნისთვის",
    perk3: "• მიიღეთ \"დამოწმებული მოგზაურის ✓\" ნიშანი შეფასებებზე",
    nameLabel: "სახელი",
    namePlaceholder: "მაგ: გიორგი",
    emailLabel: "ელ-ფოსტა",
    passwordLabel: "პაროლი",
    processing: "მუშავდება...",
    createBtn: "უფასო ანგარიშის შექმნა",
    loginBtn: "ანგარიშზე შესვლა",
    haveAccount: "უკვე გაქვთ ანგარიში? ",
    noAccount: "არ გაქვთ ანგარიში? ",
    signInLink: "შესვლა",
    createFreeLink: "შექმენით უფასო ანგარიში",
    tripListTitle: "❤️ ჩემი მოგზაურობის სია",
    emptySaved: "შენახული ადგილები ჯერ არ არის. დააჭირეთ ❤️ ნებისმიერ სასტუმროს ან ადგილს!",
    remove: "წაშლა",
    sendWhatsApp: "💬 სიის გაგზავნა WhatsApp-ში უფასო დაგეგმვისთვის",
    logout: "გასვლა",
    genericError: "დაფიქსირდა შეცდომა, შეამოწმეთ მონაცემები და სცადეთ თავიდან."
  },
  ru: {
    memberFallback: "Участник Wejhat",
    myList: "Мой список",
    freeAccountLogin: "✦ Бесплатный аккаунт / Вход",
    freeBadge: "✦ 100% бесплатное участие",
    createTitle: "Создайте аккаунт за 10 секунд",
    loginTitle: "Вход в аккаунт",
    perksTitle: "Преимущества бесплатного аккаунта:",
    perk1: "• Сохраняйте отели, коттеджи и места в свой список поездки ❤️",
    perk2: "• Отправьте весь список в WhatsApp в один клик для бесплатной помощи",
    perk3: "• Значок «Проверенный путешественник ✓» в ваших отзывах",
    nameLabel: "Имя",
    namePlaceholder: "Например: Алексей",
    emailLabel: "Электронная почта",
    passwordLabel: "Пароль",
    processing: "Выполняется...",
    createBtn: "Создать бесплатный аккаунт",
    loginBtn: "Войти в аккаунт",
    haveAccount: "Уже есть аккаунт? ",
    noAccount: "Нет аккаунта? ",
    signInLink: "Войти",
    createFreeLink: "Создать бесплатный аккаунт",
    tripListTitle: "❤️ Мой список поездки",
    emptySaved: "Пока нет сохранённых мест. Нажмите ❤️ на любом отеле или локации!",
    remove: "Удалить",
    sendWhatsApp: "💬 Отправить список в WhatsApp бесплатно",
    logout: "Выйти",
    genericError: "Произошла ошибка, проверьте данные и попробуйте снова."
  },
  zh: {
    memberFallback: "Wejhat 会员",
    myList: "我的清单",
    freeAccountLogin: "✦ 免费账户 / 登录",
    freeBadge: "✦ 100% 免费会员",
    createTitle: "10秒创建您的免费账户",
    loginTitle: "登录",
    perksTitle: "免费会员特权：",
    perk1: "• 将酒店、木屋和景点保存到您的专属旅行清单 ❤️",
    perk2: "• 一键发送完整清单至 WhatsApp 获取免费预订协助",
    perk3: "• 您的评价将显示“认证旅客 ✓”徽章",
    nameLabel: "姓名",
    namePlaceholder: "例如：李明",
    emailLabel: "电子邮箱",
    passwordLabel: "密码",
    processing: "处理中...",
    createBtn: "立即创建免费账户",
    loginBtn: "登录我的账户",
    haveAccount: "已有账户？",
    noAccount: "还没有账户？",
    signInLink: "立即登录",
    createFreeLink: "创建免费账户",
    tripListTitle: "❤️ 我的旅行清单",
    emptySaved: "暂无保存的地点。点击任意酒店、木屋或景点上的 ❤️ 即可添加！",
    remove: "删除",
    sendWhatsApp: "💬 发送清单至 WhatsApp 免费定制行程",
    logout: "退出登录",
    genericError: "发生错误，请检查您的信息后重试。"
  },
  hi: {
    memberFallback: "Wejhat सदस्य",
    myList: "मेरी सूची",
    freeAccountLogin: "✦ मुफ़्त खाता / लॉगिन",
    freeBadge: "✦ 100% मुफ़्त सदस्यता",
    createTitle: "10 सेकंड में अपना खाता बनाएं",
    loginTitle: "लॉगिन करें",
    perksTitle: "मुफ़्त सदस्यता के लाभ:",
    perk1: "• होटल, कॉटेज और दर्शनीय स्थलों को अपनी यात्रा सूची में सहेजें ❤️",
    perk2: "• मुफ़्त बुकिंग सहायता के लिए अपनी पूरी सूची एक क्लिक में WhatsApp पर भेजें",
    perk3: "• आपकी समीक्षाओं पर \"सत्यापित यात्री ✓\" बैज दिखेगा",
    nameLabel: "नाम",
    namePlaceholder: "उदाहरण: राहुल",
    emailLabel: "ईमेल",
    passwordLabel: "पासवर्ड",
    processing: "प्रक्रिया जारी है...",
    createBtn: "अभी मुफ़्त खाता बनाएं",
    loginBtn: "मेरे खाते में लॉगिन करें",
    haveAccount: "पहले से खाता है? ",
    noAccount: "खाता नहीं है? ",
    signInLink: "लॉगिन करें",
    createFreeLink: "मुफ़्त खाता बनाएं",
    tripListTitle: "❤️ मेरी यात्रा सूची",
    emptySaved: "अभी तक कोई स्थान सहेजा नहीं गया है। जोड़ने के लिए किसी भी होटल या स्थान पर ❤️ दबाएं!",
    remove: "हटाएं",
    sendWhatsApp: "💬 मुफ़्त प्लानिंग के लिए सूची WhatsApp पर भेजें",
    logout: "लॉगआउट",
    genericError: "त्रुटि हुई, कृपया विवरण जांचें और पुनः प्रयास करें।"
  }
};

export default function MemberAuthButton({ lang: propLang }: { lang?: Language }) {
  const lang = useCurrentLanguage(propLang);
  const copy = AUTH_COPY[lang] || AUTH_COPY.en;
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [openModal, setOpenModal] = useState(false);
  const [openSaved, setOpenSaved] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [savedItems, setSavedItems] = useState<string[]>([]);

  useEffect(() => {
    setMounted(true);

    supabase.auth.getUser().then(({ data }) => {
      setUser(data?.user || null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    const loadSaved = () => {
      try {
        const raw = localStorage.getItem("wejhat_saved_places");
        setSavedItems(raw ? JSON.parse(raw) : []);
      } catch {}
    };

    loadSaved();
    window.addEventListener("wejhat_saved_updated", loadSaved);

    return () => {
      listener?.subscription?.unsubscribe();
      window.removeEventListener("wejhat_saved_updated", loadSaved);
    };
  }, []);

  if (!mounted) return null;

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: name || email.split("@")[0] } }
        });
        if (error) throw error;
        setOpenModal(false);
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setOpenModal(false);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || copy.genericError);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setOpenSaved(false);
  };

  const displayName =
    user?.user_metadata?.full_name || user?.email?.split("@")[0] || copy.memberFallback;

  const whatsappText = encodeURIComponent(
    `Hello Wejhat Team 👋, I am (${displayName}) and here is my selected trip list:\n- ${savedItems.join("\n- ")}`
  );

  return (
    <>
      {user ? (
        <div dir={lang === "ar" ? "rtl" : "ltr"} className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpenSaved(true)}
            className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-[#2A0E4D] border border-purple-200 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition"
          >
            <span>❤️</span>
            <span>{copy.myList} ({savedItems.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setOpenSaved(true)}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#2A0E4D] to-[#4A1985] text-[#F5D77F] border border-[#D4AF37]/50 text-xs font-extrabold cursor-pointer"
          >
            ✦ {displayName}
          </button>
        </div>
      ) : (
        <button
          type="button"
          dir={lang === "ar" ? "rtl" : "ltr"}
          onClick={() => setOpenModal(true)}
          className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#2A0E4D] to-[#4A1985] hover:from-[#3B1266] hover:to-[#581C87] text-[#F5D77F] border border-[#D4AF37]/60 text-xs sm:text-sm font-extrabold shadow-xs cursor-pointer transition"
        >
          {copy.freeAccountLogin}
        </button>
      )}

      {openModal && (
        <div dir={lang === "ar" ? "rtl" : "ltr"} className="fixed inset-0 bg-black/65 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleAuth}
            className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 border border-purple-100 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-extrabold text-[#B8860B] uppercase">
                  {copy.freeBadge}
                </span>
                <h3 className="text-lg font-extrabold text-[#2A0E4D]">
                  {mode === "signup" ? copy.createTitle : copy.loginTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpenModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-3 rounded-2xl bg-[#F6F2FA] border border-purple-100 text-xs text-slate-700 space-y-1">
              <p className="font-extrabold text-[#2A0E4D]">{copy.perksTitle}</p>
              <p>{copy.perk1}</p>
              <p>{copy.perk2}</p>
              <p>{copy.perk3}</p>
            </div>

            {mode === "signup" && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">{copy.nameLabel}</label>
                <input
                  type="text"
                  required
                  placeholder={copy.namePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">{copy.emailLabel}</label>
              <input
                type="email"
                required
                dir="ltr"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">{copy.passwordLabel}</label>
              <input
                type="password"
                required
                minLength={6}
                dir="ltr"
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>

            {errorMsg && <p className="text-xs font-bold text-red-600">{errorMsg}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#2A0E4D] to-[#4A1985] text-[#F5D77F] border border-[#D4AF37]/60 font-extrabold text-sm cursor-pointer shadow-md"
            >
              {loading
                ? copy.processing
                : mode === "signup"
                ? copy.createBtn
                : copy.loginBtn}
            </button>

            <p className="text-center text-xs text-slate-500">
              {mode === "signup" ? copy.haveAccount : copy.noAccount}
              <button
                type="button"
                onClick={() => setMode(mode === "signup" ? "login" : "signup")}
                className="font-extrabold text-[#4A1985] underline cursor-pointer"
              >
                {mode === "signup" ? copy.signInLink : copy.createFreeLink}
              </button>
            </p>
          </form>
        </div>
      )}

      {openSaved && (
        <div dir={lang === "ar" ? "rtl" : "ltr"} className="fixed inset-0 bg-black/65 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 border border-purple-100 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#2A0E4D]">
                {copy.tripListTitle} ({savedItems.length})
              </h3>
              <button
                type="button"
                onClick={() => setOpenSaved(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {savedItems.length === 0 ? (
              <p className="text-sm text-slate-500 py-4 text-center">
                {copy.emptySaved}
              </p>
            ) : (
              <ul className="space-y-2 max-h-60 overflow-y-auto">
                {savedItems.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between bg-[#F6F2FA] px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#2A0E4D]"
                  >
                    <span>✦ {item}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = savedItems.filter((x) => x !== item);
                        localStorage.setItem("wejhat_saved_places", JSON.stringify(updated));
                        setSavedItems(updated);
                        window.dispatchEvent(new Event("wejhat_saved_updated"));
                      }}
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      {copy.remove}
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {savedItems.length > 0 && (
              <a
                href={`https://wa.me/971505101514?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-sm shadow-md"
              >
                {copy.sendWhatsApp}
              </a>
            )}

            <button
              type="button"
              onClick={handleLogout}
              className="w-full py-2 text-xs font-bold text-slate-400 hover:text-red-600 cursor-pointer"
            >
              {copy.logout}
            </button>
          </div>
        </div>
      )}
    </>
  );
}