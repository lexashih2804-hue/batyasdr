import {
  Beer,
  CalendarDays,
  Flame,
  Gift,
  HeartHandshake,
  Leaf,
  PartyPopper,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type PageId = "home" | "best" | "moments" | "letter" | "banya";

export const NAV_ITEMS: { id: PageId; label: string; shortLabel: string }[] = [
  { id: "home", label: "Главная", shortLabel: "Главная" },
  { id: "best", label: "Почему ты лучший", shortLabel: "Почему ты лучший" },
  { id: "moments", label: "Наши моменты", shortLabel: "Наши моменты" },
  { id: "letter", label: "Тёплые слова", shortLabel: "Тёплые слова" },
  { id: "banya", label: "Банный интерактив", shortLabel: "Баня и купоны" },
];

export const STATS: { value: string; unit: string; label: string; note: string }[] = [
  {
    value: "42",
    unit: "года",
    label: "выдержки",
    note: "Как хорошее пенное — с годами только богаче вкус.",
  },
  {
    value: "100",
    unit: "°C",
    label: "душевного тепла",
    note: "Даже если за окном минус, рядом с тобой всегда тепло.",
  },
  {
    value: "42",
    unit: "",
    label: "братуха — уровень легенды",
    note: "Возраст, когда уже можно всё. И ты, к счастью, не отказываешься.",
  },
];

export type Quality = {
  icon: LucideIcon;
  title: string;
  kicker: string;
  text: string;
  story: string;
};

/* ???? В каждой карточке поле `story` — место для вашей семейной истории.
   Замените текст ниже своим — и он сразу появится на странице. */
export const QUALITIES: Quality[] = [
  {
    icon: Leaf,
    kicker: "Пар",
    title: "Мастер правильного пара",
    text: "Ты знаешь, когда поддать, когда выждать, а когда просто дать всем выдохнуть. В бане у тебя не бывает мелочей.",
    story: "«Ты всегда говорил: главное — не спешить. Хороший пар, как хороший разговор, требует времени».",
  },
  {
    icon: ShieldCheck,
    kicker: "Опора",
    title: "Надёжная опора семьи",
    text: "Человек, на которого можно опереться, даже если весь мир решил покачать лодку. С тобой спокойно и по-настоящему надёжно.",
    story: "«Сколько себя помним — ты всегда рядом. Не громко, без лишних слов, но именно вовремя».",
  },
  {
    icon: Users,
    kicker: "Люди",
    title: "Душа любой компании",
    text: "С тобой легко и за длинным семейным столом, и у костра, и в очереди за правильной закуской. Твоя шутка умеет спасать вечер.",
    story: "«Гости уходят, а истории остаются. И почти в каждой ты — главный герой».",
  },
  {
    icon: Wrench,
    kicker: "Ремесло",
    title: "Золотые руки",
    text: "Починить, собрать, придумать из ничего что-то нужное — это к тебе. В доме всё держится не только на стенах, но и на тебе.",
    story: "«В нашей семье есть правило: если что-то сломалось — сначала позовём папу, потом будем читать инструкцию».",
  },
  {
    icon: HeartHandshake,
    kicker: "Сердце",
    title: "Умеешь слушать по-настоящему",
    text: "Иногда от тебя нужен не совет, а просто чашка чая и молчание рядом. Ты это понимаешь лучше многих.",
    story: "«С тобой можно молчать — и это будет одно из самых тёплых разговоров на свете».",
  },
  {
    icon: Beer,
    kicker: "Вкус",
    title: "Знаток хорошего пенного",
    text: "Плохого ты быстро раскусишь, а хорошее обязательно отметишь. Наливать, выбирать закуску и вести за этим столом — твоя суперсила.",
    story: "«Твой главный дегустационный вывод: если вкусно — значит, компания собралась правильная».",
  },
];

export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  date: string;
  tag: string;
  aspect: "portrait" | "landscape" | "square";
};

/* ???? Фотографии галереи.
   Замените `src` на ссылку или путь к вашему семейному кадру
   (например, "/images/papa-01.jpg"), а подпись и дату — на свои. */
export const GALLERY: GalleryPhoto[] = [
  {
    id: "steam",
    src: "https://images.pexels.com/photos/7598370/pexels-photo-7598370.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=900",
    alt: "Уютная деревянная баня с тёплым светом",
    caption: "Первый пар нового сезона",
    date: "4 января 2025",
    tag: "Баня",
    aspect: "portrait",
  },
  {
    id: "sons",
    src: "https://images.pexels.com/photos/8841351/pexels-photo-8841351.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: "Отец с сыновьями смеются на улице",
    caption: "Пока папа объясняет, как надо",
    date: "16 июня 2024",
    tag: "Свои",
    aspect: "landscape",
  },
  {
    id: "beer",
    src: "https://images.pexels.com/photos/35409269/pexels-photo-35409269.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=900",
    alt: "Бокал янтарного пива в тёплом свете",
    caption: "Пенное с характером",
    date: "7 декабря 2023",
    tag: "Вкус",
    aspect: "square",
  },
  {
    id: "toast",
    src: "https://images.pexels.com/photos/7016490/pexels-photo-7016490.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=900",
    alt: "Друзья поднимают бокалы",
    caption: "За твоё здоровье, пап",
    date: "1 января 2025",
    tag: "Компания",
    aspect: "portrait",
  },
  {
    id: "lounge",
    src: "https://images.pexels.com/photos/8092430/pexels-photo-8092430.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: "Полутёмная паровая с деревянными полками",
    caption: "Тот самый лёгкий пар",
    date: "23 февраля 2024",
    tag: "Баня",
    aspect: "landscape",
  },
  {
    id: "family",
    src: "https://images.pexels.com/photos/8841115/pexels-photo-8841115.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Счастливая семья на прогулке",
    caption: "Все свои в сборе",
    date: "7 декабря 2024",
    tag: "Семья",
    aspect: "landscape",
  },
  {
    id: "quiet",
    src: "https://images.pexels.com/photos/7587466/pexels-photo-7587466.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=900",
    alt: "Пустая деревянная парная",
    caption: "Пять минут тишины",
    date: "11 ноября 2023",
    tag: "Пар",
    aspect: "portrait",
  },
  {
    id: "dinner",
    src: "https://images.pexels.com/photos/5881726/pexels-photo-5881726.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: "Друзья за праздничным столом",
    caption: "Вечер, который не хочется заканчивать",
    date: "31 декабря 2024",
    tag: "Вечер",
    aspect: "landscape",
  },
  {
    id: "summer",
    src: "https://images.pexels.com/photos/5082952/pexels-photo-5082952.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=900",
    alt: "Семья улыбается в летнем саду",
    caption: "Лето, свои и немного счастья",
    date: "12 июля 2025",
    tag: "Семья",
    aspect: "portrait",
  },
];

export const PREDICTIONS: string[] = [
  "Год будет как хороший пар: сначала мягко, потом — до самого сердца. Главное, не суетись.",
  "Ждут тебя три ведра здоровья, один веник удачи и полка, на которой всё наконец сложится.",
  "Крепкий пар, крепкий сон и крепкое мужское слово. Всё остальное приложится.",
  "Пенное будет холодным, закуски — правильными, разговоры — долгими. Проверено семьёй.",
  "В 42-м году откроется дверь, за которой больше солнца, дорог и поводов собраться.",
  "Домашние дела подождут. А ты — нет. В этом году тебя ждёт много хорошего.",
  "Золотые руки сделают ещё одну вещь, которой будут гордиться все. И это только начало.",
  "Будет здоровье, лёгкий пар и люди, с которыми даже просто молчать хорошо.",
  "Пусть близкие греют сильнее печки, а заботы испаряются быстрее капли на камнях.",
  "Новые вершины окажутся по плечу. И вид с них будет отличный — мы проверили.",
  "Запомнится не идеальный пар, а момент, когда все свои рядом и можно просто выдохнуть.",
  "Год принесёт повод накрыть на стол, достать лучшее и сказать: «Вот это по-нашему!»",
];

export type Coupon = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  detail: string;
};

export const COUPONS: Coupon[] = [
  {
    id: "banya-day",
    icon: Flame,
    title: "Идеальный банный день",
    description: "Без суеты, звонков и дел. Только пар, дерево и полная тишина.",
    detail: "Действует в любой выходной. Дрова, веник и хорошее настроение — за нами.",
  },
  {
    id: "tasting",
    icon: Beer,
    title: "Дегустация лучших сортов",
    description: "Хорошее пенное, правильные закуски и компания, которая понимает толк.",
    detail: "Минимум три сорта. Твой вердикт — окончательный и не обсуждается.",
  },
  {
    id: "weekend-off",
    icon: Star,
    title: "Выходные без домашних дел",
    description: "На целых два дня ты официально освобождён от всех поручений.",
    detail: "Ремонт, починка и «давай потом» переносятся без права на апелляцию.",
  },
  {
    id: "any-wish",
    icon: Sparkles,
    title: "Исполнение любого желания",
    description: "Одно желание, которое семья обязуется исполнить в 42-й год.",
    detail: "Без мелкого шрифта. Единственное условие — желать по-крупному.",
  },
];

export const BANYA_RULES = [
  { title: "Не суетись", note: "Пар любит спокойных." },
  { title: "Поддавай с душой", note: "И не только в бане." },
  { title: "Выходи, когда хорошо", note: "Чтобы захотелось вернуться." },
  { title: "Слушай своих", note: "Они всегда подскажут, если что." },
];

export const LETTER_WISHES = [
  { icon: ShieldCheck, text: "Крепкого здоровья — и в парилке, и за её пределами." },
  { icon: Flame, text: "Лёгкого пара, правильной температуры и никакой суеты." },
  { icon: Beer, text: "Хорошего пенного в надёжной компании." },
  { icon: CalendarDays, text: "Длинных вечеров, которые не хочется заканчивать." },
  { icon: Gift, text: "Новых вершин, которые будут по плечу." },
  { icon: HeartHandshake, text: "Тёплого дома, где всегда ждут и любят." },
];

export const QUICK_LINKS = [
  { id: "best" as PageId, label: "Почему ты лучший", icon: PartyPopper },
  { id: "moments" as PageId, label: "Наши моменты", icon: CalendarDays },
  { id: "letter" as PageId, label: "Тёплые слова", icon: HeartHandshake },
  { id: "banya" as PageId, label: "Купоны от семьи", icon: Gift },
];
