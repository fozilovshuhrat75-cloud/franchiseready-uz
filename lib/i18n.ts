export const LANGS = ["uz", "ru", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (l: string): l is Lang => (LANGS as readonly string[]).includes(l);

const D = {
  home: ["Boş sahifa", "Главная", "Home"],
  rating: ["Franşiza reytingi", "Рейтинг франшиз", "Franchise rating"],
  ratingShort: ["Reyting", "Рейтинг", "Rating"],
  compare: ["Soliştiriş", "Сравнение", "Compare"],
  about: ["Biz haqimizda", "О нас", "About"],
  standards: ["Standartlar", "Стандарты", "Standards"],
  research: ["Bozor tadqiqoti", "Исследование рынка", "Market research"],
  researchShort: ["Tadqiqot", "Исследование", "Research"],
  membership: ["Aʼzolik", "Членство", "Membership"],
  services: ["Xizmatlar", "Услуги", "Services"],
  news: ["Yangiliklar", "Новости", "News"],
  contact: ["Aloqa", "Контакты", "Contact"],
  check: ["Franşiza tekşiruvi", "Проверка франшизы", "Franchise check"],
  privacy: ["Maxfiylik siyosati", "Политика конфиденциальности", "Privacy policy"],
  apply: ["Ariza qoldiriş", "Оставить заявку", "Apply"],
  join: ["Aʼzo böliş", "Стать членом", "Become a member"],
  search: ["Qidiriş", "Найти", "Search"],
  heroT: ["Franşizani sotib olişdan oldin bahosini köring", "Узнайте оценку франшизы до покупки", "See a franchise's score before you buy"],
  heroL: [
    "FSA franşizalarni 10 ta oçiq mezon böyiça mustaqil baholaydi: investitsiya, qoplaniş muddati, şartnoma, qöllab-quvvatlaş. Ball, daraja va xavflar — hammasi bir sahifada.",
    "FSA независимо оценивает франшизы по 10 открытым критериям: инвестиции, окупаемость, договор, поддержка. Балл, уровень и риски — на одной странице.",
    "FSA independently scores franchises on 10 open criteria: investment, payback, contract, support. Score, grade and risks on one page.",
  ],
  name: ["Ism", "Имя", "Name"],
  phone: ["Telefon", "Телефон", "Phone"],
  who: ["Siz kimsiz", "Кто вы", "You are"],
  comment: ["Izoh", "Комментарий", "Comment"],
  oFrz: ["Françayzor", "Франчайзор", "Franchisor"],
  oInv: ["Françayzi", "Франчайзи", "Franchisee"],
  oOth: ["Boşqa", "Другое", "Other"],
  send: ["Yuboriş", "Отправить", "Send"],
  sending: ["Yuborilmoqda…", "Отправка…", "Sending…"],
  req: ["Majburiy maydon", "Обязательное поле", "Required field"],
  badPhone: ["Raqamni töliq kiriting", "Введите номер полностью", "Enter the full number"],
  badMail: ["Email notöğri", "Неверный email", "Invalid email"],
  sendErr: ["Yuborib bölmadi. Telegram orqali yozing.", "Не удалось отправить. Напишите в Telegram.", "Could not send. Please message us on Telegram."],
  consent: ["Yuboriş orqali maxfiylik siyosatiga rozilik bildirasiz.", "Отправляя, вы соглашаетесь с политикой конфиденциальности.", "By sending you agree to the privacy policy."],
  formT: ["Ariza qoldiring — 1 iş kunida boğlanamiz", "Оставьте заявку — свяжемся в течение 1 рабочего дня", "Leave a request — we reply within 1 business day"],
  more: ["Batafsil", "Подробнее", "Learn more"],
  showMore: ["Yana körsatiş", "Показать ещё", "Show more"],
  all: ["Barçasi", "Все", "All"],
  cnews: ["Yangiliklar", "Новости", "News"],
  carticles: ["Maqolalar", "Статьи", "Articles"],
  cevents: ["Tadbirlar", "Мероприятия", "Events"],
  dlPdf: ["PDF yuklab oliş", "Скачать PDF", "Download PDF"],
  copy: ["Nusxa oliş", "Копировать", "Copy"],
  copied: ["Nusxa olindi", "Скопировано", "Copied"],
  pages: ["Sahifalar", "Страницы", "Pages"],
  moreP: ["Qöşimça", "Дополнительно", "More"],
  contacts: ["Kontaktlar", "Контакты", "Contacts"],
  addr: ["Toşkent ş., Şota Rustaveli köçasi, 142, 26A-uy", "г. Ташкент, ул. Шота Руставели, 142, дом 26A", "142 Shota Rustaveli St., bldg 26A, Tashkent"],
  ftAbout: [
    "Franşiza Standartlari Assotsiatsiyasi — Markaziy Osiyo uçun oçiq franşiza standarti va mustaqil reyting.",
    "Ассоциация стандартов франчайзинга — открытый стандарт и независимый рейтинг франшиз Центральной Азии.",
    "Franchise Standards Association — an open standard and independent franchise rating for Central Asia.",
  ],
  trn: ["", "Полный перевод страницы будет добавлен на этапе контента; ниже — текст на узбекском.", "The full translation will be added at the content stage; the text below is in Uzbek."],
  thanks: ["Rahmat! Arizangiz qabul qilindi", "Спасибо! Заявка принята", "Thank you! Your request was received"],
  back: ["Boş sahifaga", "На главную", "Back to home"],
  nf: ["Sahifa topilmadi", "Страница не найдена", "Page not found"],
  sample: ["Namuna maʼlumot", "Примерные данные", "Sample data"],
  share: ["Ulaşiş", "Поделиться", "Share"],
  related: ["Öxşaş maqolalar", "Похожие статьи", "Related articles"],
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
