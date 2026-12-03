export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: 'sunrise' | 'sparkles' | 'book' | 'headphones' | 'compass' | 'bell';
}

export interface GalleryScreen {
  id: string;
  title: string;
  caption: string;
  imageSrc: string;
  alt: string;
}

export interface ChannelItem {
  id: string;
  title: string;
  handle: string;
  url: string;
  description: string;
  kind: 'channel' | 'blog' | 'bot';
}

/**
 * Ссылки для блока скачивания и запуска приложения.
 * Если разместите APK на отдельном хостинге (GitHub Releases, Яндекс Диск и т.д.),
 * можно заменить apkUrl на прямую ссылку для скачивания.
 */
export const APP_LINKS = {
  webAppUrl: 'https://hisn-al-muslim05.ai.studio/',
  apkUrl: 'https://t.me/hisnmuslim_news',
  heroScreenshot: '/assets/screens/screen_home.jpg',
};

export const IOS_INSTALL_STEPS = [
  'Откройте веб-приложение через браузер Safari.',
  'Нажмите кнопку «Поделиться».',
  'Пролистайте меню вниз.',
  'Выберите «Добавить на экран Домой».',
  'Подтвердите добавление — приложение появится на главном экране.',
];

export const ANDROID_INSTALL_STEPS = [
  'Перейдите в официальный Telegram-канал «ХиснМуслим | Новости» и скачайте APK-файл из закреплённого поста.',
  'Нажмите на скачанный APK-файл и при запросе разрешите установку из Telegram.',
  'Подтвердите установку — приложение появится на рабочем столе вашего смартфона.',
];

export const NAV_LINKS = [
  { label: 'Возможности', href: '#features' },
  { label: 'Интерфейс', href: '#interface' },
  { label: 'Скачать', href: '#download' },
  { label: 'Каналы', href: '#channels' },
];

export const HERO_METRICS = [
  { value: '146', label: 'достоверных дуа' },
  { value: '125', label: 'глав книги' },
  { value: '25 / 20', label: 'утренних и вечерних азкаров' },
];

export const FEATURES: FeatureItem[] = [
  {
    id: 'azkar',
    number: '01',
    title: 'Утренние и вечерние азкары',
    description:
      'Автоматическое определение времени суток, трекер прогресса на день и деликатные напоминания для защиты сердца.',
    iconName: 'sunrise',
  },
  {
    id: 'ai-search',
    number: '02',
    title: 'Умный ИИ-поиск и ИИ-Помощник',
    description:
      'Мгновенный поиск подходящего дуа по жизненной ситуации или вопросу своими словами, а также разбор текстов.',
    iconName: 'sparkles',
  },
  {
    id: 'collection',
    number: '03',
    title: 'Полная коллекция (146 дуа, 125 глав)',
    description:
      'Арабский текст с огласовками, перевод смысла, указание первоисточника из Корана и Сунны, фильтрация по тегам (#защита, #в пути, #тревога и др.).',
    iconName: 'book',
  },
  {
    id: 'focus-audio',
    number: '04',
    title: 'Режим фокус-чтения и озвучка',
    description:
      'Ничто не отвлекает от чтения; есть возможность прослушать произношение, создать заметку, скачать PDF или обои с дуа.',
    iconName: 'headphones',
  },
  {
    id: 'tasbih',
    number: '05',
    title: 'Быстрый тасбих',
    description:
      'Удобный счётчик прямо на главном экране с пресетами (Субханаллах, Альхамдулиллях, Аллаху акбар, 33·33·33+1) и учётом кругов.',
    iconName: 'compass',
  },
  {
    id: 'reminders',
    number: '06',
    title: 'Ежедневные напоминания',
    description:
      'Интерактивная карточка «Напоминание дня с кепкой», личные списки поминаний и сохранение избранных мольб.',
    iconName: 'bell',
  },
];

export const GALLERY_SCREENS: GalleryScreen[] = [
  {
    id: 'home',
    title: 'Главный экран',
    caption: 'Дневной прогресс, время азкаров, умный поиск и зикр дня на одном экране.',
    imageSrc: '/assets/screens/screen_home.jpg',
    alt: 'Главный экран приложения Хисн аль-Муслим со списком вечерних азкаров и прогрессом дня',
  },
  {
    id: 'ayat-al-kursi',
    title: 'Аят аль-Курси',
    caption: 'Крупная арабская вязь с огласовками, счётчиком повторов и фокус-режим.',
    imageSrc: '/assets/screens/screen_ayat.jpg',
    alt: 'Экран чтения Аят аль-Курси с огласовками и счётчиком повторов',
  },
  {
    id: 'collection',
    title: 'Коллекция дуа',
    caption: '146 достоверных мольб с удобной фильтрацией по главам и жизненным ситуациям.',
    imageSrc: '/assets/screens/screen_dua.jpg',
    alt: 'Экран коллекции дуа на все жизненные ситуации с фильтрами и поиском',
  },
  {
    id: 'tasbih',
    title: 'Тасбих',
    caption: 'Электронный счётчик зикра с пресетами 33·33·33+1 и статистикой кругов.',
    imageSrc: '/assets/screens/screen_tasbih.jpg',
    alt: 'Экран электронного тасбиха со счётчиком кругов и пресетами',
  },
];

export const CHANNELS: ChannelItem[] = [
  {
    id: 'news',
    title: 'ХиснМуслим | Новости',
    handle: 't.me/hisnmuslim_news',
    url: 'https://t.me/hisnmuslim_news',
    description:
      'Официальный канал приложения: обновления, новые функции и важные анонсы.',
    kind: 'channel',
  },
  {
    id: 'dev',
    title: 'Канал разработчика Ibn Ismail',
    handle: 't.me/ibn_ismail01',
    url: 'https://t.me/ibn_ismail01',
    description:
      'Личный блог автора, полезные напоминания и процесс создания проектов.',
    kind: 'blog',
  },
  {
    id: 'support',
    title: 'Поддержка и вопросы',
    handle: 't.me/ibn_ismail_sbot',
    url: 'https://t.me/ibn_ismail_sbot',
    description:
      'Telegram-бот, через который можно задать любой вопрос, предложить идею или сообщить об ошибке.',
    kind: 'bot',
  },
];
