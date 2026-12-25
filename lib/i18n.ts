export const LANGS = ["uz", "ru", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (l: string): l is Lang => (LANGS as readonly string[]).includes(l);

const D = {
  home: ["Bosh sahifa", "Главная", "Home"],
  rating: ["Franshiza reytingi", "Рейтинг франшиз", "Franchise rating"],
  ratingShort: ["Reyting", "Рейтинг", "Rating"],
  compare: ["Solishtirish", "Сравнение", "Compare"],
  about: ["Biz haqimizda", "О нас", "About"],
  standards: ["Standartlar", "Стандарты", "Standards"],
  research: ["Bozor tadqiqoti", "Исследование рынка", "Market research"],
  researchShort: ["Tadqiqot", "Исследование", "Research"],
  membership: ["Aʼzolik", "Членство", "Membership"],
  services: ["Xizmatlar", "Услуги", "Services"],
  news: ["Yangiliklar", "Новости", "News"],
  contact: ["Aloqa", "Контакты", "Contact"],
  check: ["Franshiza tekshiruvi", "Проверка франшизы", "Franchise check"],
  verify: ["Sertifikatlar reyestri", "Реестр сертификатов", "Certificate registry"],
  ethics: ["Etika kodeksi", "Кодекс этики", "Code of ethics"],
  walls: ["Devor qoidalari", "Правила независимости", "Independence rules"],
  privacy: ["Maxfiylik siyosati", "Политика конфиденциальности", "Privacy policy"],
  apply: ["Ariza qoldirish", "Оставить заявку", "Apply"],
  join: ["Aʼzo boʻlish", "Стать членом", "Become a member"],
  search: ["Qidirish", "Найти", "Search"],
  heroT: ["Franshizani sotib olishdan oldin bahosini koʻring", "Узнайте оценку франшизы до покупки", "See a franchise's score before you buy"],
  heroL: [
    "FSA franshizalarni 10 ta ochiq mezon boʻyicha mustaqil baholaydi: investitsiya, qoplanish muddati, shartnoma, qoʻllab-quvvatlash. Ball, daraja va xavflar — hammasi bir sahifada.",
    "FSA независимо оценивает франшизы по 10 открытым критериям: инвестиции, окупаемость, договор, поддержка. Балл, уровень и риски — на одной странице.",
    "FSA independently scores franchises on 10 open criteria: investment, payback, contract, support. Score, grade and risks on one page.",
  ],
  name: ["Ism", "Имя", "Name"],
  phone: ["Telefon", "Телефон", "Phone"],
  who: ["Siz kimsiz", "Кто вы", "You are"],
  comment: ["Izoh", "Комментарий", "Comment"],
  must: ["majburiy", "обязательно", "required"],
  oFrz: ["Franchayzor", "Франчайзор", "Franchisor"],
  oInv: ["Franchayzi", "Франчайзи", "Franchisee"],
  oOth: ["Boshqa", "Другое", "Other"],
  send: ["Yuborish", "Отправить", "Send"],
  sending: ["Yuborilmoqda…", "Отправка…", "Sending…"],
  req: ["Majburiy maydon", "Обязательное поле", "Required field"],
  badPhone: ["Raqamni toʻliq kiriting", "Введите номер полностью", "Enter the full number"],
  badMail: ["Email notoʻgʻri", "Неверный email", "Invalid email"],
  sendErr: ["Yuborib boʻlmadi. Iltimos, qoʻngʻiroq qiling yoki info@fsa.uz manziliga yozing.", "Не удалось отправить. Позвоните нам или напишите на info@fsa.uz.", "Could not send. Please call us or email info@fsa.uz."],
  consent: ["Yuborish orqali maxfiylik siyosatiga rozilik bildirasiz.", "Отправляя, вы соглашаетесь с политикой конфиденциальности.", "By sending you agree to the privacy policy."],
  formT: ["Ariza qoldiring — 1 ish kunida bogʻlanamiz", "Оставьте заявку — свяжемся в течение 1 рабочего дня", "Leave a request — we reply within 1 business day"],
  more: ["Batafsil", "Подробнее", "Learn more"],
  showMore: ["Yana koʻrsatish", "Показать ещё", "Show more"],
  all: ["Barchasi", "Все", "All"],
  cnews: ["Yangiliklar", "Новости", "News"],
  carticles: ["Maqolalar", "Статьи", "Articles"],
  cevents: ["Tadbirlar", "Мероприятия", "Events"],
  dlPdf: ["PDF yuklab olish", "Скачать PDF", "Download PDF"],
  copy: ["Nusxa olish", "Копировать", "Copy"],
  copied: ["Nusxa olindi", "Скопировано", "Copied"],
  pages: ["Sahifalar", "Страницы", "Pages"],
  moreP: ["Qoʻshimcha", "Дополнительно", "More"],
  contacts: ["Kontaktlar", "Контакты", "Contacts"],
  addr: ["Toshkent sh., Shota Rustaveli koʻchasi, 142, 1-qavat, 26-xonadon", "г. Ташкент, ул. Шота Руставели, 142, 1 этаж, кв. 26", "142 Shota Rustaveli St., 1st floor, apt. 26, Tashkent"], // bek 2026-12-25
  ftAbout: [
    "Franshiza Standartlari Assotsiatsiyasi — Oʻzbekiston uchun ochiq franshiza standarti va mustaqil reyting.",
    "Ассоциация стандартов франчайзинга — открытый стандарт и независимый рейтинг франшиз Узбекистана.",
    "Franchise Standards Association: FSA rates franchises against one open standard.",
  ],
  trn: ["", "Полный перевод страницы будет добавлен на этапе контента; ниже — текст на узбекском.", "The full translation will be added at the content stage; the text below is in Uzbek."],
  thanks: ["Rahmat! Arizangiz qabul qilindi", "Спасибо! Заявка принята", "Thank you! Your request was received"],
  back: ["Bosh sahifaga", "На главную", "Back to home"],
  nf: ["Sahifa topilmadi", "Страница не найдена", "Page not found"],
  sample: ["Namuna maʼlumot", "Примерные данные", "Sample data"],
  share: ["Ulashish", "Поделиться", "Share"],
  related: ["Oʻxshash maqolalar", "Похожие статьи", "Related articles"],
  themeLight: ["Kun", "День", "Day"],
  themeMorning: ["Tong", "Утро", "Morning"],
  themeDark: ["Tun", "Ночь", "Night"],
  menu: ["Menyu", "Меню", "Menu"],
} as const;

export type Key = keyof typeof D;
const IDX: Record<Lang, number> = { uz: 0, ru: 1, en: 2 };
export const t = (lang: Lang, k: Key): string => D[k][IDX[lang]] || D[k][0];
export const tr = (lang: Lang) => (k: Key) => t(lang, k);

const MONTHS: Record<Lang, string[]> = {
  uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};
export const fmtDate = (lang: Lang, iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  const M = MONTHS[lang][m - 1];
  return lang === "en" ? `${M} ${d}, ${y}` : lang === "ru" ? `${d} ${M} ${y}` : `${d}-${M}, ${y}`;
};

export const NAV: { k: Key; short?: Key; href: string }[] = [
  { k: "rating", short: "ratingShort", href: "/rating" },
  { k: "standards", href: "/standards" },
  { k: "research", short: "researchShort", href: "/research" },
  { k: "services", href: "/services" },
  { k: "membership", href: "/membership" },
  { k: "news", href: "/news" },
  { k: "about", href: "/about" },
  { k: "contact", href: "/contact" },
];

export const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://fsa.uz";
