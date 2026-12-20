/* Food cultures: which questions to ask and what to assume, by the country a person lives in.
   ask = the questions shown on the "How do you eat?" step, in order.
   weekend = days with more time to cook (0 = Sunday … 6 = Saturday). */
const CULTURES = {
  persian:    { main: 'l', rice: 5, riceDinner: false, staples: ['rice', 'bread'], weekend: [5], ask: ['main', 'rice', 'people'] },
  arab:       { main: 'l', rice: 5, riceDinner: false, staples: ['rice', 'bread'], weekend: [5, 6], ask: ['main', 'rice', 'people'] },
  anglo:      { main: 'd', rice: 3, riceDinner: true, staples: ['pasta', 'potato', 'bread', 'rice'], weekend: [6, 0], time: 30, lunch: 'quick', ask: ['time', 'lunch', 'staples', 'people'] },
  europe:     { main: 'd', rice: 2, riceDinner: true, staples: ['potato', 'bread', 'pasta'], weekend: [6, 0], time: 30, ask: ['main', 'time', 'staples', 'people'] },
  med:        { main: 'l', rice: 2, riceDinner: true, staples: ['pasta', 'bread', 'rice'], weekend: [6, 0], ask: ['main', 'staples', 'people'] },
  turkish:    { main: 'd', rice: 3, riceDinner: true, staples: ['bread', 'rice', 'bulgur'], weekend: [6, 0], ask: ['main', 'staples', 'people'] },
  south_asia: { main: 'both', rice: 5, riceDinner: true, staples: ['rice', 'bread'], weekend: [0], spice: 'yes', ask: ['staples', 'spice', 'people'] },
  east_asia:  { main: 'both', rice: 7, riceDinner: true, staples: ['rice', 'pasta'], weekend: [6, 0], ask: ['main', 'rice', 'people'] },
  mexican:    { main: 'l', rice: 3, riceDinner: true, staples: ['tortilla', 'rice'], weekend: [6, 0], spice: 'yes', ask: ['main', 'spice', 'people'] },
  other:      { main: 'both', rice: 3, riceDinner: true, staples: ['rice', 'bread', 'pasta', 'potato'], weekend: [6, 0], ask: ['main', 'staples', 'time', 'people'] }
};

const COUNTRY_GROUP = {
  IR: 'persian', AF: 'persian', TJ: 'persian',
  AE: 'arab', SA: 'arab', IQ: 'arab', KW: 'arab', QA: 'arab', OM: 'arab', BH: 'arab', JO: 'arab', LB: 'arab', SY: 'arab', EG: 'arab',
  US: 'anglo', GB: 'anglo', CA: 'anglo', AU: 'anglo', NZ: 'anglo', IE: 'anglo',
  DE: 'europe', FR: 'europe', NL: 'europe', SE: 'europe', NO: 'europe', DK: 'europe', AT: 'europe', CH: 'europe', BE: 'europe',
  IT: 'med', ES: 'med', GR: 'med', PT: 'med',
  TR: 'turkish',
  IN: 'south_asia', PK: 'south_asia', BD: 'south_asia',
  CN: 'east_asia', JP: 'east_asia', KR: 'east_asia', VN: 'east_asia', TH: 'east_asia',
  MX: 'mexican'
};

// countries offered on the "Where do you live?" step ('other' is added at the end)
const COUNTRY_PICK = ['IR', 'US', 'GB', 'CA', 'AU', 'DE', 'FR', 'IT', 'ES', 'TR', 'AE', 'SA', 'IQ', 'AF', 'IN', 'PK', 'CN', 'JP', 'KR', 'MX'];

// a language's home cuisine, offered even to people living abroad
const LANG_HOME = { fa: 'IR' };

// which ingredients count as each staple
const STAPLES = {
  rice: ['rice'], bread: ['bread'], pasta: ['pasta', 'reshteh', 'rice_noodle'],
  potato: ['potato'], tortilla: ['tortilla'], bulgur: ['bulgur', 'quinoa']
};

// dishes with real heat
const SPICY_ING = ['chili', 'curry_paste'];
const SPICY_IDS = ['chana', 'tikka', 'dal', 'shakshuka', 'tacos', 'burrito_bowl', 'chili_us'];

/* Ordering in, by country. {q} = the dish or item name. Only links: these services have no public way for another app
   to fill a basket or read prices, so the service itself shows nearby restaurants and prices.
   If a link format changes, fix it here. */
const ORDER = {
  IR: {
    food: { fa: 'اسنپ‌فود', en: 'Snappfood', url: 'https://snappfood.ir/search?query={q}', lang: 'fa' },
    grocery: { fa: 'اسنپ‌مارکت', en: 'Snapp Market', url: 'https://snapp.market/' }
  },
  other: {
    food: { fa: 'نقشه‌ی گوگل', en: 'Google Maps', url: 'https://www.google.com/maps/search/?api=1&query={q}%20restaurant', lang: 'en' }
  }
};

/* Occasions: a small menu card shown in the days before. from/to are month-day, inclusive.
   cc: countries (or home cuisine) it belongs to. dishes: suggestions from our recipes. */
const OCCASIONS = [
  { id: 'yalda', cc: ['IR'], from: '12-15', to: '12-21', e: '🍉', dishes: ['fesenjan', 'zereshk_polo', 'ash_reshteh', 'kuku'],
    fa: { title: 'شب یلدا نزدیکه!', text: 'بلندترین شب سال رو با خانواده جشن بگیرید. انار و هندوانه یادتون نره.', nuts: 'آجیل و گردو هم سفره رو کامل می‌کنه.' },
    en: { title: 'Yalda night is coming!', text: 'Celebrate the longest night of the year with family. Don’t forget pomegranates and watermelon.', nuts: 'Mixed nuts finish the table.' } },
  { id: 'nowruz', cc: ['IR'], from: '03-13', to: '04-02', e: '🌱', dishes: ['sabzi_mahi', 'kuku', 'ash_reshteh', 'baghali_polo'],
    fa: { title: 'نوروز مبارک!', text: 'سبزی‌پلو با ماهی شب عید، کوکو سبزی و آش رشته: غذاهای سنتی سال نو.' },
    en: { title: 'Happy Nowruz!', text: 'Herbed rice with fish on New Year’s eve, kuku sabzi and ash reshteh: the traditional New Year dishes.' } }
];
