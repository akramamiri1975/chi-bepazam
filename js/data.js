/* Food data: ingredients, nutrients, health rules, recipes.
   To add a language: add its key (e.g. ar, tr) next to fa/en. Missing ones fall back to English. */

// allergens a user can avoid
const ALLERGENS = ['gluten', 'dairy', 'egg', 'nuts', 'peanut', 'fish', 'shellfish', 'soy', 'sesame'];

// health conditions -> recipe flags to avoid
const CONDITIONS = {
  diabetes: ['sweet', 'highcarb'],
  hypertension: ['salty'],
  heart: ['fried'],
  gout: ['redmeat', 'shellfish'],
  kidney: ['salty'],
  pregnancy: ['raw']
};

const DIETS = { none: [], vegetarian: ['meat', 'fish', 'shellfish'], pescatarian: ['meat'], vegan: ['meat', 'fish', 'shellfish'] };

// nutrients: weekly target = how many cooked meals rich in it per week
const NUTRIENTS = {
  protein:   { target: 5, c: '#d63f24', fa: 'پروتئین', en: 'Protein', bfa: 'عضله‌سازی، سلامت مو و ناخن', ben: 'Muscles, strong hair and nails' },
  fiber:     { target: 5, c: '#2f8f5b', fa: 'فیبر', en: 'Fiber', bfa: 'گوارش بهتر، قند خون متعادل، سیری طولانی', ben: 'Better digestion, steady blood sugar, feeling full' },
  iron:      { target: 3, c: '#9b3b2f', fa: 'آهن', en: 'Iron', bfa: 'انرژی بیشتر و جلوگیری از ریزش مو', ben: 'More energy, helps prevent hair loss' },
  omega3:    { target: 2, c: '#1f6fb2', fa: 'امگا ۳', en: 'Omega-3', bfa: 'سلامت قلب و مغز، پوست شاداب', ben: 'Heart and brain health, glowing skin' },
  calcium:   { target: 3, c: '#5d7186', fa: 'کلسیم', en: 'Calcium', bfa: 'استخوان و دندان محکم', ben: 'Strong bones and teeth' },
  vitc:      { target: 4, c: '#ef8a17', fa: 'ویتامین C', en: 'Vitamin C', bfa: 'تقویت ایمنی، کلاژن‌سازی برای پوست', ben: 'Immunity, collagen for skin' },
  vita:      { target: 3, c: '#d99a00', fa: 'ویتامین A', en: 'Vitamin A', bfa: 'سلامت چشم و پوست', ben: 'Healthy eyes and skin' },
  zinc:      { target: 2, c: '#5b62c4', fa: 'روی (زینک)', en: 'Zinc', bfa: 'رشد مو، ترمیم پوست، ایمنی', ben: 'Hair growth, skin repair, immunity' },
  b12:       { target: 3, c: '#c2477e', fa: 'ویتامین B12', en: 'Vitamin B12', bfa: 'انرژی و سلامت اعصاب', ben: 'Energy and healthy nerves' },
  potassium: { target: 3, c: '#6f9a1f', fa: 'پتاسیم', en: 'Potassium', bfa: 'کنترل فشار خون، عملکرد عضلات', ben: 'Blood pressure control, muscle function' },
  folate:    { target: 3, c: '#1e9c8c', fa: 'فولات', en: 'Folate', bfa: 'ساخت سلول‌های جدید، مهم در بارداری', ben: 'Builds new cells, key in pregnancy' },
  antiox:    { target: 3, c: '#7b3fa0', fa: 'آنتی‌اکسیدان', en: 'Antioxidants', bfa: 'کند کردن پیری پوست، محافظت از سلول‌ها', ben: 'Slows skin aging, protects cells' }
};

/* Ingredients. g = group (p protein, d dairy & eggs, g grains, l legumes, v veg & fruit, o other)
   c = category for diets, a = allergens, s = substitutes in order of preference, h = hidden (substitute only) */
const ING = {
  beef: { fa: 'گوشت گوساله', en: 'Beef', g: 'p', c: 'meat' },
  lamb: { fa: 'گوشت گوسفندی', en: 'Lamb', g: 'p', c: 'meat' },
  mince: { fa: 'گوشت چرخ‌کرده', en: 'Ground meat', g: 'p', c: 'meat' },
  chicken: { fa: 'مرغ', en: 'Chicken', g: 'p', c: 'meat' },
  fish: { fa: 'ماهی سفید', en: 'White fish', g: 'p', c: 'fish', a: ['fish'], s: ['chicken', 'tofu'] },
  salmon: { fa: 'ماهی سالمون', en: 'Salmon', g: 'p', c: 'fish', a: ['fish'], s: ['chicken', 'tofu'] },
  shrimp: { fa: 'میگو', en: 'Shrimp', g: 'p', c: 'shellfish', a: ['shellfish'], s: ['chicken', 'tofu'] },
  tofu: { fa: 'توفو', en: 'Tofu', g: 'p', a: ['soy'], s: ['chickpea'] },
  egg: { fa: 'تخم‌مرغ', en: 'Eggs', g: 'd', c: 'egg', a: ['egg'], s: ['tofu', 'flax_egg'] },
  yogurt: { fa: 'ماست', en: 'Yogurt', g: 'd', c: 'dairy', a: ['dairy'], s: ['coco_yogurt'] },
  milk: { fa: 'شیر', en: 'Milk', g: 'd', c: 'dairy', a: ['dairy'], s: ['oat_milk'] },
  butter: { fa: 'کره', en: 'Butter', g: 'd', c: 'dairy', a: ['dairy'], s: ['olive_oil'] },
  cheese: { fa: 'پنیر', en: 'Cheese', g: 'd', c: 'dairy', a: ['dairy'], s: ['vegan_cheese', 'omit'] },
  feta: { fa: 'پنیر فتا', en: 'Feta', g: 'd', c: 'dairy', a: ['dairy'], s: ['vegan_cheese', 'omit'] },
  paneer: { fa: 'پنیر هندی (پنیر)', en: 'Paneer', g: 'd', c: 'dairy', a: ['dairy'], s: ['tofu', 'chickpea'] },
  cream: { fa: 'خامه', en: 'Cream', g: 'd', c: 'dairy', a: ['dairy'], s: ['coco_cream'] },
  kashk: { fa: 'کشک', en: 'Kashk (whey)', g: 'd', c: 'dairy', a: ['dairy'], s: ['coco_yogurt', 'omit'] },
  rice: { fa: 'برنج', en: 'Rice', g: 'g' },
  pasta: { fa: 'ماکارونی / پاستا', en: 'Pasta', g: 'g', a: ['gluten'], s: ['gf_pasta'] },
  bread: { fa: 'نان', en: 'Bread', g: 'g', a: ['gluten'], s: ['gf_bread', 'omit'] },
  tortilla: { fa: 'نان تورتیا', en: 'Tortillas', g: 'g', a: ['gluten'], s: ['corn_tortilla'] },
  reshteh: { fa: 'رشته آشی', en: 'Reshteh noodles', g: 'g', a: ['gluten'], s: ['rice_noodle'] },
  rice_noodle: { fa: 'نودل برنجی', en: 'Rice noodles', g: 'g' },
  bulgur: { fa: 'بلغور', en: 'Bulgur', g: 'g', a: ['gluten'], s: ['quinoa'] },
  quinoa: { fa: 'کینوا', en: 'Quinoa', g: 'g' },
  kidney_bean: { fa: 'لوبیا قرمز', en: 'Kidney beans', g: 'l' },
  chickpea: { fa: 'نخود', en: 'Chickpeas', g: 'l' },
  lentil: { fa: 'عدس', en: 'Lentils', g: 'l' },
  red_lentil: { fa: 'عدس قرمز', en: 'Red lentils', g: 'l' },
  split_pea: { fa: 'لپه', en: 'Split peas', g: 'l' },
  black_bean: { fa: 'لوبیا سیاه', en: 'Black beans', g: 'l' },
  fava: { fa: 'باقالی', en: 'Fava beans', g: 'l' },
  onion: { fa: 'پیاز', en: 'Onion', g: 'v' },
  garlic: { fa: 'سیر', en: 'Garlic', g: 'v' },
  tomato: { fa: 'گوجه‌فرنگی', en: 'Tomatoes', g: 'v' },
  potato: { fa: 'سیب‌زمینی', en: 'Potatoes', g: 'v' },
  eggplant: { fa: 'بادمجان', en: 'Eggplant', g: 'v' },
  zucchini: { fa: 'کدو سبز', en: 'Zucchini', g: 'v' },
  pepper: { fa: 'فلفل دلمه‌ای', en: 'Bell pepper', g: 'v' },
  chili: { fa: 'فلفل تند', en: 'Chili', g: 'v' },
  spinach: { fa: 'اسفناج', en: 'Spinach', g: 'v' },
  carrot: { fa: 'هویج', en: 'Carrots', g: 'v' },
  broccoli: { fa: 'بروکلی', en: 'Broccoli', g: 'v' },
  mushroom: { fa: 'قارچ', en: 'Mushrooms', g: 'v' },
  cucumber: { fa: 'خیار', en: 'Cucumber', g: 'v' },
  herbs: { fa: 'سبزی تازه', en: 'Fresh herbs', g: 'v' },
  green_bean: { fa: 'لوبیا سبز', en: 'Green beans', g: 'v' },
  peas: { fa: 'نخودفرنگی', en: 'Peas', g: 'v' },
  corn: { fa: 'ذرت', en: 'Corn', g: 'v' },
  avocado: { fa: 'آووکادو', en: 'Avocado', g: 'v' },
  lemon: { fa: 'لیمو', en: 'Lemon / lime', g: 'v' },
  ginger: { fa: 'زنجبیل', en: 'Ginger', g: 'v' },
  barberry: { fa: 'زرشک', en: 'Barberries', g: 'v' },
  dried_lime: { fa: 'لیمو عمانی', en: 'Dried limes', g: 'o' },
  walnut: { fa: 'گردو', en: 'Walnuts', g: 'o', a: ['nuts'], s: ['sunflower'] },
  peanut: { fa: 'بادام‌زمینی', en: 'Peanuts', g: 'o', a: ['peanut'], s: ['sunflower', 'omit'] },
  sesame: { fa: 'کنجد / روغن کنجد', en: 'Sesame / sesame oil', g: 'o', a: ['sesame'], s: ['omit'] },
  soy_sauce: { fa: 'سس سویا', en: 'Soy sauce', g: 'o', a: ['soy', 'gluten'], s: ['tamari', 'coco_aminos'] },
  fish_sauce: { fa: 'سس ماهی', en: 'Fish sauce', g: 'o', c: 'fish', a: ['fish'], s: ['soy_sauce', 'coco_aminos'] },
  coconut_milk: { fa: 'شیر نارگیل', en: 'Coconut milk', g: 'o' },
  curry_paste: { fa: 'خمیر کاری تایلندی', en: 'Thai curry paste', g: 'o', a: ['shellfish'], s: ['curry_powder'] },
  pom_molasses: { fa: 'رب انار', en: 'Pomegranate molasses', g: 'o' },
  saffron: { fa: 'زعفران', en: 'Saffron', g: 'o' },
  tomato_paste: { fa: 'رب گوجه', en: 'Tomato paste', g: 'o' },
  honey: { fa: 'عسل', en: 'Honey', g: 'o', c: 'honey', s: ['maple'] },
  white_bean: { fa: 'لوبیا سفید', en: 'White beans', g: 'l' },
  barley: { fa: 'جو پوست‌کنده', en: 'Pearl barley', g: 'g', a: ['gluten'], s: ['rice'] },
  mayo: { fa: 'سس مایونز', en: 'Mayonnaise', g: 'o', c: 'egg', a: ['egg'], s: ['coco_yogurt', 'yogurt'] },
  pickle: { fa: 'خیارشور', en: 'Pickles', g: 'o' },
  lettuce: { fa: 'کاهو', en: 'Lettuce', g: 'v' },
  sweet_potato: { fa: 'سیب‌زمینی شیرین', en: 'Sweet potato', g: 'v' },
  oats: { fa: 'جو دوسر (پرک)', en: 'Rolled oats', g: 'g', a: ['gluten'], s: ['quinoa'] },
  banana: { fa: 'موز', en: 'Banana', g: 'v' },
  fruit: { fa: 'میوه‌ی فصل', en: 'Seasonal fruit', g: 'v' },
  rice_flour: { fa: 'آرد برنج', en: 'Rice flour', g: 'g' },
  sugar: { fa: 'شکر', en: 'Sugar', g: 'o' },
  rosewater: { fa: 'گلاب', en: 'Rose water', g: 'o' },
  // substitutes only
  gf_pasta: { fa: 'پاستای بدون گلوتن', en: 'Gluten-free pasta', h: 1 },
  gf_bread: { fa: 'نان بدون گلوتن', en: 'Gluten-free bread', h: 1 },
  corn_tortilla: { fa: 'تورتیای ذرت', en: 'Corn tortillas', h: 1 },
  coco_yogurt: { fa: 'ماست نارگیل', en: 'Coconut yogurt', h: 1 },
  oat_milk: { fa: 'شیر جو دوسر', en: 'Oat milk', h: 1 },
  vegan_cheese: { fa: 'پنیر گیاهی', en: 'Plant-based cheese', h: 1 },
  coco_cream: { fa: 'خامه نارگیل', en: 'Coconut cream', h: 1 },
  olive_oil: { fa: 'روغن زیتون', en: 'Olive oil', h: 1 },
  flax_egg: { fa: 'تخم کتان خیس‌خورده (۱ قاشق + ۳ قاشق آب)', en: 'Flax egg (1 tbsp flax + 3 tbsp water)', h: 1 },
  sunflower: { fa: 'تخمه یا کره آفتابگردان', en: 'Sunflower seeds or butter', h: 1 },
  tamari: { fa: 'تاماری (سویای بدون گلوتن)', en: 'Tamari (gluten-free soy)', h: 1, a: ['soy'] },
  coco_aminos: { fa: 'سس کوکونات آمینوز', en: 'Coconut aminos', h: 1 },
  curry_powder: { fa: 'پودر کاری', en: 'Curry powder', h: 1 },
  maple: { fa: 'شیره افرا یا شیره خرما', en: 'Maple or date syrup', h: 1 },
  omit: { fa: 'حذفش کنید', en: 'leave it out', h: 1 }
};

/* Recipes. m: b=breakfast l=lunch d=dinner; n: [kcal, protein g, carbs g, fat g, fiber g] per serving (approx.)
   g: nutrient tags; f: flags (redmeat, salty, sweet, fried, highcarb, raw) */
const RECIPES = [];
function R(id, cu, m, t, i, n, g, f, fa, en, sfa, sen) {
  RECIPES.push({ id, cu, m, t, i, n, g, f, name: { fa, en }, steps: { fa: sfa, en: sen } });
}

R('ghormeh', 'IR', 'ld', 150, ['lamb', 'kidney_bean', 'herbs', 'onion', 'dried_lime', 'rice'], [720, 36, 75, 30, 10], ['protein', 'iron', 'fiber', 'zinc', 'b12', 'folate'], ['redmeat'],
  'قورمه‌سبزی', 'Ghormeh Sabzi',
  ['پیاز را با زردچوبه تفت دهید، گوشت را اضافه و سرخ کنید.', 'سبزی خردشده را جدا با کمی روغن سرخ کنید.', 'گوشت و لوبیای خیس‌خورده را با آب بپزید؛ بعد از ۱ ساعت سبزی و لیموعمانی سوراخ‌شده را اضافه کنید.', 'یک ساعت دیگر با حرارت ملایم بپزید تا جا بیفتد. با برنج سرو کنید.'],
  ['Sauté onion with turmeric, add the meat and brown it.', 'Fry the chopped herbs separately in a little oil.', 'Simmer meat and soaked beans in water; after 1 hour add herbs and pierced dried limes.', 'Cook gently 1 more hour until rich. Serve with rice.']);

R('gheimeh', 'IR', 'ld', 120, ['beef', 'split_pea', 'onion', 'tomato_paste', 'dried_lime', 'potato', 'rice'], [760, 34, 90, 28, 9], ['protein', 'iron', 'fiber', 'zinc', 'b12'], ['redmeat', 'fried'],
  'خورش قیمه', 'Gheimeh (split pea stew)',
  ['پیاز را تفت دهید، گوشت خردشده را سرخ کنید و رب را اضافه کنید.', 'لپه، لیموعمانی و آب را اضافه کنید و ۹۰ دقیقه بپزید.', 'سیب‌زمینی را خلالی سرخ کنید.', 'خورش را با سیب‌زمینی روی آن و کنار برنج سرو کنید.'],
  ['Sauté onion, brown the diced meat, stir in tomato paste.', 'Add split peas, dried limes and water; simmer 90 minutes.', 'Fry potato sticks.', 'Serve the stew topped with fries, with rice.']);

R('kuku', 'IR', 'ld', 45, ['egg', 'herbs', 'walnut', 'barberry'], [330, 14, 10, 26, 4], ['vita', 'vitc', 'folate', 'antiox', 'protein'], [],
  'کوکو سبزی', 'Kuku Sabzi (herb frittata)',
  ['سبزی را ریز خرد کنید و با تخم‌مرغ، نمک و زردچوبه هم بزنید.', 'گردو و زرشک را اضافه کنید.', 'در تابه با کمی روغن، درب‌بسته و حرارت ملایم هر طرف ۱۰–۱۵ دقیقه بپزید.'],
  ['Finely chop herbs and whisk with eggs, salt and turmeric.', 'Fold in walnuts and barberries.', 'Cook in an oiled pan, covered, on low heat 10–15 minutes per side.']);

R('adas_polo', 'IR', 'ld', 60, ['rice', 'lentil', 'onion', 'saffron'], [480, 16, 82, 9, 10], ['fiber', 'iron', 'folate', 'potassium'], ['highcarb'],
  'عدس‌پلو', 'Adas Polo (lentil rice)',
  ['عدس را نیم‌پز کنید.', 'برنج را آبکش کنید و لایه‌لایه با عدس دم بگذارید.', 'پیاز داغ و زعفران دم‌کرده را روی آن بریزید.'],
  ['Par-cook the lentils.', 'Par-boil rice, drain, and steam in layers with the lentils.', 'Top with fried onions and brewed saffron.']);

R('ash_reshteh', 'IR', 'ld', 120, ['reshteh', 'chickpea', 'kidney_bean', 'lentil', 'herbs', 'spinach', 'kashk', 'onion'], [430, 19, 62, 11, 13], ['fiber', 'iron', 'folate', 'vita', 'vitc', 'calcium'], ['salty'],
  'آش رشته', 'Ash Reshteh (noodle & bean soup)',
  ['حبوبات خیس‌خورده را با آب بپزید تا نرم شوند.', 'سبزی و اسفناج را اضافه کنید و ۳۰ دقیقه بپزید.', 'رشته را اضافه کنید تا بپزد.', 'با کشک، پیاز داغ و نعناع داغ سرو کنید.'],
  ['Simmer the soaked beans until tender.', 'Add herbs and spinach; cook 30 minutes.', 'Add noodles until cooked.', 'Serve with kashk, fried onion and mint oil.']);

R('mirza', 'IR', 'ld', 60, ['eggplant', 'tomato', 'garlic', 'egg'], [280, 10, 18, 19, 7], ['fiber', 'antiox', 'potassium', 'vitc'], [],
  'میرزاقاسمی', 'Mirza Ghasemi (smoky eggplant)',
  ['بادمجان را روی شعله کبابی کنید و پوست بگیرید.', 'سیر را تفت دهید، گوجه را اضافه کنید تا نرم شود.', 'بادمجان له‌شده را اضافه کنید و در آخر تخم‌مرغ را هم بزنید.'],
  ['Char the eggplants over a flame and peel.', 'Sauté garlic, add tomatoes until soft.', 'Mash in the eggplant, then stir in eggs at the end.']);

R('joojeh', 'IR', 'ld', 50, ['chicken', 'yogurt', 'onion', 'lemon', 'saffron', 'rice'], [560, 42, 60, 14, 2], ['protein', 'b12', 'zinc'], [],
  'جوجه‌کباب', 'Joojeh Kabab (saffron chicken)',
  ['مرغ را با ماست، پیاز رنده‌شده، لیمو و زعفران حداقل ۲ ساعت مزه‌دار کنید.', 'به سیخ بکشید و روی ذغال یا در فر گریل کنید.', 'با برنج و گوجه کبابی سرو کنید.'],
  ['Marinate chicken in yogurt, grated onion, lemon and saffron for 2+ hours.', 'Skewer and grill or broil.', 'Serve with rice and grilled tomatoes.']);

R('zereshk_polo', 'IR', 'ld', 75, ['chicken', 'rice', 'barberry', 'saffron', 'onion'], [600, 38, 72, 15, 2], ['protein', 'b12', 'vitc', 'antiox'], [],
  'زرشک‌پلو با مرغ', 'Zereshk Polo with Chicken',
  ['مرغ را با پیاز و زعفران بپزید.', 'برنج را دم بگذارید.', 'زرشک را با کمی شکر یا بدون آن سریع تفت دهید و روی برنج بریزید.'],
  ['Cook chicken with onion and saffron.', 'Steam the rice.', 'Quickly sauté barberries and scatter over the rice.']);

R('baghali', 'IR', 'ld', 30, ['fava', 'egg', 'garlic', 'herbs'], [340, 18, 30, 16, 10], ['fiber', 'folate', 'protein', 'iron'], [],
  'باقلاقاتق', 'Baghali Ghatogh (fava & dill)',
  ['سیر را با زردچوبه تفت دهید.', 'باقالی و شوید را اضافه کنید، کمی آب بریزید و ۱۵ دقیقه بپزید.', 'تخم‌مرغ‌ها را روی آن بشکنید و درب‌بسته بپزید.'],
  ['Sauté garlic with turmeric.', 'Add fava beans and dill with a little water; cook 15 minutes.', 'Crack eggs on top and cook covered.']);

R('fesenjan', 'IR', 'd', 120, ['chicken', 'walnut', 'pom_molasses', 'onion', 'rice'], [780, 40, 70, 42, 5], ['omega3', 'antiox', 'protein'], ['sweet'],
  'خورش فسنجان', 'Fesenjan (walnut & pomegranate)',
  ['گردو را آسیاب کنید و با آب ۱ ساعت بپزید تا روغن بیندازد.', 'رب انار و مرغ سرخ‌شده با پیاز را اضافه کنید.', '۱ ساعت دیگر بپزید و با برنج سرو کنید.'],
  ['Grind walnuts and simmer in water 1 hour until oily.', 'Add pomegranate molasses and chicken browned with onion.', 'Cook 1 more hour; serve with rice.']);

R('sabzi_mahi', 'IR', 'ld', 50, ['fish', 'rice', 'herbs', 'garlic', 'lemon'], [620, 34, 75, 18, 3], ['protein', 'b12', 'omega3', 'vita'], [],
  'سبزی‌پلو با ماهی', 'Sabzi Polo with Fish',
  ['برنج را آبکش کنید و با سبزی خردشده و سیر دم بگذارید.', 'ماهی را با زردچوبه و نمک مزه‌دار کنید و در تابه سرخ یا در فر بپزید.', 'با لیمو سرو کنید.'],
  ['Par-boil rice and steam it with chopped herbs and garlic.', 'Season fish with turmeric and salt; pan-fry or bake.', 'Serve with lemon.']);

R('pomodoro', 'IT', 'ld', 25, ['pasta', 'tomato', 'garlic', 'cheese'], [480, 16, 78, 12, 6], ['antiox', 'vitc', 'potassium'], ['highcarb'],
  'پاستا پومودورو', 'Pasta al Pomodoro',
  ['پاستا را در آب نمک بپزید.', 'سیر را در روغن زیتون تفت دهید، گوجه را اضافه کنید و ۱۰ دقیقه بپزید.', 'پاستا را با سس مخلوط کنید و پنیر رنده‌شده رویش بریزید.'],
  ['Boil pasta in salted water.', 'Sauté garlic in olive oil, add tomatoes, simmer 10 minutes.', 'Toss pasta with the sauce and top with grated cheese.']);

R('risotto', 'IT', 'd', 40, ['rice', 'mushroom', 'onion', 'cheese', 'butter'], [520, 14, 72, 18, 3], ['potassium', 'b12'], ['highcarb'],
  'ریزوتو قارچ', 'Mushroom Risotto',
  ['پیاز و قارچ را تفت دهید.', 'برنج را اضافه کنید و آب‌مرغ یا آب داغ را کم‌کم اضافه و مدام هم بزنید (۲۰ دقیقه).', 'در آخر کره و پنیر را هم بزنید.'],
  ['Sauté onion and mushrooms.', 'Add rice; ladle in hot stock gradually, stirring (20 minutes).', 'Finish with butter and cheese.']);

R('minestrone', 'IT', 'ld', 50, ['kidney_bean', 'carrot', 'zucchini', 'tomato', 'pasta', 'onion'], [330, 13, 52, 6, 12], ['fiber', 'vita', 'vitc', 'potassium', 'folate'], [],
  'سوپ مینسترونه', 'Minestrone',
  ['پیاز و هویج را تفت دهید.', 'کدو، گوجه، لوبیا و آب را اضافه کنید و ۲۵ دقیقه بپزید.', 'پاستای کوچک را اضافه کنید تا بپزد.'],
  ['Sauté onion and carrot.', 'Add zucchini, tomatoes, beans and water; simmer 25 minutes.', 'Add small pasta and cook through.']);

R('tacos', 'MX', 'ld', 30, ['chicken', 'tortilla', 'avocado', 'tomato', 'onion', 'lemon'], [520, 34, 40, 24, 9], ['protein', 'fiber', 'potassium', 'vitc'], [],
  'تاکو مرغ', 'Chicken Tacos',
  ['مرغ را با زیره، پاپریکا و نمک گریل کنید و ریش‌ریش کنید.', 'گوجه، پیاز و لیمو را خرد و مخلوط کنید (سالسا).', 'تورتیا را گرم کنید و با مرغ، سالسا و آووکادو پر کنید.'],
  ['Grill chicken with cumin, paprika and salt; shred.', 'Chop tomato, onion and lime into a salsa.', 'Warm tortillas and fill with chicken, salsa and avocado.']);

R('burrito_bowl', 'MX', 'ld', 30, ['black_bean', 'rice', 'corn', 'tomato', 'avocado', 'pepper'], [540, 17, 80, 17, 16], ['fiber', 'folate', 'potassium', 'vitc', 'iron'], ['highcarb'],
  'باول بوریتو با لوبیا سیاه', 'Black Bean Burrito Bowl',
  ['لوبیا را با زیره و سیر گرم کنید.', 'فلفل و ذرت را تفت دهید.', 'در کاسه برنج، لوبیا، سبزیجات، گوجه و آووکادو بچینید.'],
  ['Warm beans with cumin and garlic.', 'Sauté peppers and corn.', 'Layer rice, beans, veg, tomato and avocado in a bowl.']);

R('teriyaki', 'JP', 'd', 25, ['salmon', 'soy_sauce', 'honey', 'ginger', 'rice', 'broccoli'], [560, 36, 58, 18, 4], ['omega3', 'protein', 'b12', 'vitc'], ['salty', 'sweet'],
  'سالمون تریاکی', 'Teriyaki Salmon',
  ['سس سویا، عسل و زنجبیل رنده‌شده را مخلوط کنید.', 'سالمون را در تابه از هر طرف ۳–۴ دقیقه بپزید و سس را رویش بریزید تا غلیظ شود.', 'با برنج و بروکلی بخارپز سرو کنید.'],
  ['Mix soy sauce, honey and grated ginger.', 'Pan-sear salmon 3–4 minutes per side, add sauce and reduce.', 'Serve with rice and steamed broccoli.']);

R('oyakodon', 'JP', 'ld', 25, ['chicken', 'egg', 'onion', 'rice', 'soy_sauce'], [580, 36, 70, 14, 2], ['protein', 'b12'], ['salty'],
  'اویاکودون', 'Oyakodon (chicken & egg bowl)',
  ['پیاز و مرغ را در کمی آب و سس سویا ۸ دقیقه بپزید.', 'تخم‌مرغ زده‌شده را رویش بریزید و درب‌بسته ۱ دقیقه بپزید.', 'روی برنج سرو کنید.'],
  ['Simmer onion and chicken in a little water and soy sauce for 8 minutes.', 'Pour beaten eggs over, cover 1 minute.', 'Slide onto rice.']);

R('chana', 'IN', 'ld', 40, ['chickpea', 'tomato', 'onion', 'garlic', 'ginger', 'rice'], [520, 18, 82, 12, 14], ['fiber', 'iron', 'folate'], [],
  'چانا ماسالا', 'Chana Masala',
  ['پیاز، سیر و زنجبیل را تفت دهید.', 'ادویه (گرام ماسالا، زیره، زردچوبه) و گوجه را اضافه کنید.', 'نخود پخته را اضافه و ۲۰ دقیقه بپزید. با برنج سرو کنید.'],
  ['Sauté onion, garlic and ginger.', 'Add spices (garam masala, cumin, turmeric) and tomatoes.', 'Add cooked chickpeas, simmer 20 minutes. Serve with rice.']);

R('dal', 'IN', 'ld', 35, ['red_lentil', 'onion', 'garlic', 'tomato', 'spinach'], [340, 18, 48, 8, 14], ['fiber', 'iron', 'folate', 'potassium', 'vita'], [],
  'دال عدس و اسفناج', 'Spinach Dal',
  ['عدس قرمز را با زردچوبه و آب ۲۰ دقیقه بپزید.', 'پیاز، سیر و گوجه را جدا تفت دهید.', 'همه را با اسفناج مخلوط کنید تا اسفناج بخوابد.'],
  ['Simmer red lentils with turmeric and water for 20 minutes.', 'Fry onion, garlic and tomato separately.', 'Combine with spinach until wilted.']);

R('palak_paneer', 'IN', 'd', 40, ['spinach', 'paneer', 'onion', 'garlic', 'cream'], [420, 20, 14, 32, 5], ['calcium', 'iron', 'vita', 'folate'], [],
  'پالاک پنیر', 'Palak Paneer',
  ['اسفناج را بلانچ و پوره کنید.', 'پیاز و سیر را با ادویه تفت دهید و پوره را اضافه کنید.', 'پنیر تکه‌شده و کمی خامه را اضافه کنید و ۵ دقیقه بپزید.'],
  ['Blanch and purée the spinach.', 'Fry onion and garlic with spices, add the purée.', 'Add paneer cubes and a splash of cream; simmer 5 minutes.']);

R('tikka', 'IN', 'd', 50, ['chicken', 'yogurt', 'tomato', 'cream', 'onion', 'garlic', 'ginger'], [520, 38, 16, 32, 3], ['protein', 'b12', 'calcium'], [],
  'مرغ تیکا ماسالا', 'Chicken Tikka Masala',
  ['مرغ را با ماست و ادویه مزه‌دار و گریل کنید.', 'پیاز، سیر و زنجبیل را تفت دهید، گوجه را اضافه کنید.', 'خامه و مرغ را اضافه کنید و ۱۰ دقیقه بپزید.'],
  ['Marinate chicken in yogurt and spices; grill.', 'Fry onion, garlic and ginger; add tomatoes.', 'Stir in cream and chicken; simmer 10 minutes.']);

R('green_curry', 'TH', 'd', 30, ['chicken', 'coconut_milk', 'curry_paste', 'pepper', 'green_bean', 'rice'], [620, 32, 58, 30, 4], ['protein', 'vitc'], [],
  'کاری سبز تایلندی', 'Thai Green Curry',
  ['خمیر کاری را در کمی شیر نارگیل تفت دهید.', 'مرغ را اضافه کنید، بقیه شیر نارگیل را بریزید.', 'فلفل و لوبیا سبز را اضافه کنید و ۱۰ دقیقه بپزید. با برنج سرو کنید.'],
  ['Fry the curry paste in a little coconut milk.', 'Add chicken, then the rest of the coconut milk.', 'Add peppers and green beans; simmer 10 minutes. Serve with rice.']);

R('pad_thai', 'TH', 'ld', 30, ['rice_noodle', 'shrimp', 'egg', 'peanut', 'fish_sauce', 'lemon'], [580, 28, 72, 20, 4], ['protein', 'b12', 'zinc'], ['salty'],
  'پد تای', 'Pad Thai',
  ['نودل را خیس کنید.', 'میگو را تفت دهید، تخم‌مرغ را کنارش هم بزنید.', 'نودل و سس ماهی را اضافه کنید و با بادام‌زمینی و لیمو سرو کنید.'],
  ['Soak the noodles.', 'Stir-fry shrimp; scramble the egg alongside.', 'Toss in noodles and fish sauce; finish with peanuts and lime.']);

R('fried_rice', 'CN', 'ld', 20, ['rice', 'egg', 'peas', 'carrot', 'soy_sauce', 'onion'], [480, 15, 70, 15, 4], ['vita', 'protein'], ['salty', 'highcarb'],
  'برنج سرخ‌شده با تخم‌مرغ', 'Egg Fried Rice',
  ['تخم‌مرغ را در تابه داغ هم بزنید و کنار بگذارید.', 'پیاز، هویج و نخودفرنگی را تفت دهید.', 'برنج سرد (مانده) و سس سویا را اضافه کنید و تخم‌مرغ را برگردانید.'],
  ['Scramble eggs in a hot pan; set aside.', 'Stir-fry onion, carrot and peas.', 'Add cold leftover rice and soy sauce; return the egg.']);

R('tofu_broccoli', 'CN', 'ld', 20, ['tofu', 'broccoli', 'garlic', 'ginger', 'soy_sauce', 'rice'], [430, 22, 52, 15, 6], ['calcium', 'vitc', 'protein', 'iron'], ['salty'],
  'توفو و بروکلی استیرفرای', 'Tofu & Broccoli Stir-fry',
  ['توفو را مکعبی ببرید و طلایی سرخ کنید.', 'سیر، زنجبیل و بروکلی را تند تفت دهید.', 'سس سویا و توفو را اضافه کنید. با برنج سرو کنید.'],
  ['Cube tofu and fry until golden.', 'Stir-fry garlic, ginger and broccoli on high heat.', 'Add soy sauce and tofu. Serve with rice.']);

R('kung_pao', 'CN', 'd', 30, ['chicken', 'peanut', 'pepper', 'chili', 'soy_sauce', 'rice'], [590, 38, 55, 24, 4], ['protein', 'b12', 'zinc', 'vitc'], ['salty'],
  'مرغ کونگ پائو', 'Kung Pao Chicken',
  ['مرغ را تکه کنید و با سس سویا مزه‌دار کنید.', 'فلفل تند و مرغ را تند تفت دهید، فلفل دلمه‌ای را اضافه کنید.', 'بادام‌زمینی را اضافه کنید و با برنج سرو کنید.'],
  ['Dice chicken and marinate in soy sauce.', 'Stir-fry chilies and chicken; add bell pepper.', 'Toss in peanuts; serve with rice.']);

R('menemen', 'TR', 'bl', 20, ['egg', 'tomato', 'pepper', 'onion', 'bread'], [340, 15, 28, 19, 4], ['vitc', 'vita', 'protein', 'antiox'], [],
  'منمن (املت ترکی)', 'Menemen (Turkish eggs)',
  ['پیاز و فلفل را تفت دهید.', 'گوجه رنده‌شده را اضافه کنید تا آبش کم شود.', 'تخم‌مرغ را اضافه کنید و آرام هم بزنید. با نان سرو کنید.'],
  ['Sauté onion and peppers.', 'Add grated tomatoes and reduce.', 'Add eggs and stir gently. Serve with bread.']);

R('mercimek', 'TR', 'ld', 35, ['red_lentil', 'onion', 'carrot', 'lemon'], [300, 16, 48, 5, 12], ['fiber', 'iron', 'folate', 'potassium', 'vita'], [],
  'سوپ عدس ترکی', 'Mercimek (Turkish lentil soup)',
  ['پیاز و هویج را تفت دهید.', 'عدس قرمز، زیره و آب را اضافه کنید و ۲۵ دقیقه بپزید.', 'میکس کنید و با لیمو و پاپریکا سرو کنید.'],
  ['Sauté onion and carrot.', 'Add red lentils, cumin and water; simmer 25 minutes.', 'Blend; serve with lemon and paprika.']);

R('imam_bayildi', 'TR', 'ld', 60, ['eggplant', 'onion', 'tomato', 'garlic', 'herbs'], [290, 5, 26, 19, 9], ['fiber', 'antiox', 'potassium'], [],
  'امام بایلدی', 'Imam Bayıldı (stuffed eggplant)',
  ['بادمجان‌ها را از وسط شکاف دهید و کمی سرخ کنید.', 'پیاز، سیر و گوجه را تفت دهید و جعفری اضافه کنید.', 'بادمجان‌ها را پر کنید و ۳۰ دقیقه در فر بپزید.'],
  ['Slit eggplants and lightly fry.', 'Sauté onion, garlic and tomato; add parsley.', 'Stuff the eggplants and bake 30 minutes.']);

R('tabbouleh', 'LB', 'l', 25, ['bulgur', 'herbs', 'tomato', 'cucumber', 'lemon', 'chickpea'], [380, 13, 52, 14, 12], ['vitc', 'vita', 'fiber', 'iron', 'folate'], [],
  'تبوله با نخود', 'Tabbouleh with Chickpeas',
  ['بلغور را با آب جوش خیس کنید (۱۵ دقیقه).', 'جعفری، نعناع، گوجه و خیار را ریز خرد کنید.', 'همه را با نخود، آبلیمو و روغن زیتون مخلوط کنید.'],
  ['Soak bulgur in boiling water (15 minutes).', 'Finely chop parsley, mint, tomato and cucumber.', 'Mix everything with chickpeas, lemon juice and olive oil.']);

R('lemon_chicken', 'GR', 'ld', 60, ['chicken', 'potato', 'lemon', 'garlic'], [540, 40, 40, 22, 5], ['protein', 'potassium', 'vitc', 'b12'], [],
  'مرغ لیمویی یونانی', 'Greek Lemon Chicken & Potatoes',
  ['مرغ و سیب‌زمینی را با آبلیمو، سیر، آویشن و روغن زیتون مخلوط کنید.', 'در سینی بچینید و کمی آب بریزید.', '۵۰ دقیقه در فر ۲۰۰ درجه بپزید.'],
  ['Toss chicken and potatoes with lemon, garlic, oregano and olive oil.', 'Spread in a tray with a splash of water.', 'Roast 50 minutes at 200°C.']);

R('tortilla_es', 'ES', 'ld', 40, ['egg', 'potato', 'onion'], [420, 16, 34, 24, 3], ['protein', 'potassium', 'b12'], ['fried'],
  'تورتیای اسپانیایی', 'Spanish Tortilla',
  ['سیب‌زمینی و پیاز ورقه‌ای را آرام در روغن بپزید تا نرم شوند.', 'با تخم‌مرغ زده‌شده مخلوط کنید.', 'در تابه بپزید، برگردانید و طرف دیگر را هم بپزید.'],
  ['Gently cook sliced potato and onion in oil until soft.', 'Mix with beaten eggs.', 'Cook in a pan, flip, and cook the other side.']);

R('paella', 'ES', 'd', 50, ['rice', 'shrimp', 'chicken', 'pepper', 'peas', 'saffron', 'tomato'], [580, 34, 70, 15, 4], ['protein', 'b12', 'zinc', 'vitc'], [],
  'پائیا', 'Paella',
  ['مرغ و فلفل را در تابه پهن تفت دهید، گوجه را اضافه کنید.', 'برنج، زعفران و آب‌مرغ را اضافه کنید و هم نزنید (۱۸ دقیقه).', 'میگو و نخودفرنگی را در ۵ دقیقه آخر اضافه کنید.'],
  ['Brown chicken and peppers in a wide pan; add tomato.', 'Add rice, saffron and stock; do not stir (18 minutes).', 'Add shrimp and peas for the last 5 minutes.']);

R('tagine', 'MA', 'ld', 45, ['chickpea', 'carrot', 'zucchini', 'tomato', 'onion'], [360, 13, 52, 11, 13], ['fiber', 'vita', 'potassium', 'folate'], [],
  'تاجین نخود و سبزیجات', 'Chickpea & Vegetable Tagine',
  ['پیاز را با زیره، دارچین و زنجبیل تفت دهید.', 'هویج، کدو، گوجه و نخود را اضافه کنید.', '۳۰ دقیقه آرام بپزید. با کوسکوس یا نان سرو کنید.'],
  ['Sauté onion with cumin, cinnamon and ginger.', 'Add carrots, zucchini, tomatoes and chickpeas.', 'Simmer 30 minutes. Serve with couscous or bread.']);

R('ratatouille', 'FR', 'ld', 60, ['eggplant', 'zucchini', 'pepper', 'tomato', 'onion'], [230, 5, 25, 13, 8], ['vitc', 'vita', 'antiox', 'potassium', 'fiber'], [],
  'راتاتویی', 'Ratatouille',
  ['پیاز و فلفل را در روغن زیتون تفت دهید.', 'بادمجان و کدو را مکعبی اضافه کنید.', 'گوجه و آویشن را اضافه کنید و ۴۰ دقیقه آرام بپزید.'],
  ['Sauté onion and pepper in olive oil.', 'Add cubed eggplant and zucchini.', 'Add tomatoes and thyme; simmer gently 40 minutes.']);

R('bibimbap', 'KR', 'ld', 35, ['rice', 'mince', 'spinach', 'carrot', 'egg', 'mushroom', 'soy_sauce', 'sesame'], [600, 30, 70, 20, 6], ['protein', 'iron', 'vita', 'b12', 'zinc'], ['salty'],
  'بیبیمباپ', 'Bibimbap',
  ['گوشت را با سس سویا و سیر تفت دهید.', 'اسفناج، هویج و قارچ را جدا جدا کمی تفت دهید.', 'روی برنج بچینید، تخم‌مرغ نیمرو و کنجد رویش بگذارید.'],
  ['Stir-fry the meat with soy sauce and garlic.', 'Briefly cook spinach, carrots and mushrooms separately.', 'Arrange over rice; top with a fried egg and sesame.']);

R('shakshuka', 'TN', 'bl', 25, ['egg', 'tomato', 'pepper', 'onion', 'garlic', 'bread'], [350, 16, 26, 20, 5], ['vitc', 'vita', 'antiox', 'protein'], [],
  'شکشوکا', 'Shakshuka',
  ['پیاز، سیر و فلفل را با زیره و پاپریکا تفت دهید.', 'گوجه را اضافه کنید تا سس غلیظ شود.', 'تخم‌مرغ‌ها را در سس بشکنید و درب‌بسته بپزید. با نان سرو کنید.'],
  ['Sauté onion, garlic and pepper with cumin and paprika.', 'Add tomatoes and cook into a thick sauce.', 'Crack eggs into the sauce and cook covered. Serve with bread.']);

R('salmon_bowl', 'US', 'l', 25, ['salmon', 'quinoa', 'avocado', 'cucumber', 'spinach', 'lemon'], [560, 34, 38, 28, 9], ['omega3', 'protein', 'fiber', 'potassium', 'folate'], [],
  'باول سالمون و کینوا', 'Salmon Quinoa Bowl',
  ['کینوا را بپزید.', 'سالمون را با نمک و لیمو در فر یا تابه بپزید.', 'با اسفناج، خیار و آووکادو در کاسه بچینید.'],
  ['Cook the quinoa.', 'Bake or pan-sear salmon with salt and lemon.', 'Arrange with spinach, cucumber and avocado.']);

R('ceviche', 'PE', 'l', 30, ['fish', 'lemon', 'onion', 'chili', 'corn'], [260, 30, 18, 4, 3], ['protein', 'b12', 'vitc'], ['raw'],
  'سویچه', 'Ceviche',
  ['ماهی بسیار تازه را مکعبی ببرید.', 'با آبلیمو فراوان، پیاز قرمز و فلفل تند ۱۵ دقیقه بخوابانید.', 'با ذرت و گشنیز سرو کنید.'],
  ['Dice very fresh fish.', 'Marinate in plenty of lime juice with red onion and chili for 15 minutes.', 'Serve with corn and cilantro.']);

R('lentil_salad', 'GR', 'l', 30, ['lentil', 'feta', 'tomato', 'cucumber', 'herbs', 'lemon'], [380, 20, 40, 15, 14], ['fiber', 'iron', 'folate', 'calcium', 'vitc'], [],
  'سالاد عدس و فتا', 'Lentil & Feta Salad',
  ['عدس را بپزید تا نرم شود ولی له نشود.', 'گوجه، خیار و سبزی را خرد کنید.', 'با فتا، آبلیمو و روغن زیتون مخلوط کنید.'],
  ['Cook lentils until just tender.', 'Chop tomato, cucumber and herbs.', 'Toss with feta, lemon juice and olive oil.']);

/* ---- more Iranian home cooking (many light dinners) ---- */
R('kotlet', 'IR', 'ld', 45, ['mince', 'potato', 'egg', 'onion', 'bread'], [460, 24, 34, 25, 3], ['protein', 'iron', 'b12', 'zinc'], ['redmeat', 'fried'],
  'کتلت', 'Kotlet (meat & potato patties)',
  ['سیب‌زمینی پخته را رنده کنید و با گوشت، پیاز رنده‌شده، تخم‌مرغ و ادویه ورز دهید.', 'به شکل کتلت درآورید.', 'در روغن کم از هر طرف طلایی کنید. با نان، گوجه و خیارشور سرو کنید.'],
  ['Grate boiled potatoes; knead with meat, grated onion, egg and spices.', 'Shape into patties.', 'Pan-fry in a little oil until golden. Serve with bread, tomato and pickles.']);

R('adasi', 'IR', 'bd', 40, ['lentil', 'onion', 'potato', 'bread'], [330, 16, 54, 5, 13], ['fiber', 'iron', 'folate', 'potassium'], [],
  'عدسی', 'Adasi (lentil stew)',
  ['عدس را با آب و زردچوبه بپزید.', 'سیب‌زمینی خردشده را اضافه کنید تا نرم شود.', 'پیاز داغ و گلپر بزنید و با نان سرو کنید.'],
  ['Simmer lentils with water and turmeric.', 'Add diced potato until soft.', 'Top with fried onion and golpar; serve with bread.']);

R('omlet', 'IR', 'bd', 20, ['egg', 'tomato', 'onion', 'bread'], [320, 15, 26, 18, 3], ['protein', 'vitc', 'antiox', 'b12'], [],
  'املت گوجه‌فرنگی', 'Persian Tomato Omelette',
  ['پیاز را تفت دهید.', 'گوجه رنده‌شده را اضافه کنید تا آبش کم شود.', 'تخم‌مرغ را اضافه کنید و هم بزنید. با نان سرو کنید.'],
  ['Sauté onion.', 'Add grated tomato and reduce.', 'Add eggs and stir. Serve with bread.']);

R('kashk_bademjan', 'IR', 'd', 50, ['eggplant', 'kashk', 'onion', 'walnut', 'herbs', 'bread'], [380, 12, 30, 24, 8], ['fiber', 'calcium', 'antiox', 'potassium'], ['salty'],
  'کشک بادمجان', 'Kashk-e Bademjan',
  ['بادمجان را پوست بگیرید، سرخ یا کبابی کنید.', 'با کمی آب بپزید و له کنید.', 'کشک را هم بزنید؛ با پیاز داغ، نعناع داغ و گردو تزئین کنید.'],
  ['Peel eggplants; fry or roast.', 'Simmer with a little water and mash.', 'Stir in kashk; top with fried onion, mint oil and walnuts.']);

R('olvieh', 'IR', 'd', 40, ['chicken', 'potato', 'egg', 'peas', 'carrot', 'pickle', 'mayo', 'bread'], [480, 24, 36, 26, 5], ['protein', 'vita', 'b12', 'potassium'], [],
  'سالاد الویه', 'Salad Olivieh',
  ['مرغ، سیب‌زمینی، هویج و تخم‌مرغ را بپزید.', 'همه را ریز خرد یا رنده کنید و با نخودفرنگی و خیارشور مخلوط کنید.', 'سس، آبلیمو و نمک را اضافه کنید. سرد با نان سرو کنید.'],
  ['Boil chicken, potatoes, carrots and eggs.', 'Dice or grate everything; mix with peas and pickles.', 'Add mayo, lemon and salt. Serve cold with bread.']);

R('abgoosht', 'IR', 'l', 180, ['lamb', 'chickpea', 'white_bean', 'potato', 'tomato', 'onion', 'dried_lime', 'bread'], [680, 38, 62, 30, 12], ['protein', 'iron', 'zinc', 'b12', 'fiber'], ['redmeat'],
  'آبگوشت (دیزی)', 'Abgoosht (Dizi)',
  ['گوشت، نخود، لوبیا و پیاز را با آب ۲ ساعت بپزید.', 'سیب‌زمینی، گوجه و لیموعمانی را اضافه کنید و ۱ ساعت دیگر بپزید.', 'آب را جدا با نان ترید کنید و بقیه را بکوبید (گوشت‌کوبیده).'],
  ['Simmer meat, chickpeas, beans and onion in water for 2 hours.', 'Add potatoes, tomatoes and dried limes; cook 1 more hour.', 'Serve the broth with torn bread, and mash the rest.']);

R('koobideh', 'IR', 'l', 40, ['mince', 'onion', 'rice', 'tomato'], [720, 36, 72, 30, 3], ['protein', 'iron', 'zinc', 'b12'], ['redmeat'],
  'چلوکباب کوبیده', 'Chelo Kabab Koobideh',
  ['پیاز رنده‌شده را آبگیری کنید و با گوشت، نمک و فلفل خوب ورز دهید.', 'به سیخ بکشید یا در تابه شکل دهید و کباب کنید.', 'با برنج زعفرانی و گوجه کبابی سرو کنید.'],
  ['Squeeze grated onion; knead well with meat, salt and pepper.', 'Shape onto skewers (or in a pan) and grill.', 'Serve with saffron rice and grilled tomatoes.']);

R('tahchin', 'IR', 'l', 100, ['rice', 'chicken', 'yogurt', 'egg', 'saffron', 'barberry'], [700, 38, 82, 22, 2], ['protein', 'calcium', 'b12'], [],
  'ته‌چین مرغ', 'Tahchin (saffron rice cake)',
  ['برنج را نیم‌پز و آبکش کنید.', 'ماست، زرده تخم‌مرغ و زعفران را با نیمی از برنج مخلوط کنید.', 'در قابلمه یا فر لایه برنج، مرغ پخته و باقی برنج بچینید و ۶۰ دقیقه بپزید تا ته‌دیگ ببندد.'],
  ['Par-boil and drain the rice.', 'Mix half the rice with yogurt, egg yolk and saffron.', 'Layer rice, cooked chicken and the rest of the rice; bake/steam 60 minutes until crusty.']);

R('baghali_polo', 'IR', 'l', 120, ['rice', 'fava', 'herbs', 'lamb'], [720, 36, 80, 26, 9], ['protein', 'fiber', 'iron', 'folate', 'zinc'], ['redmeat'],
  'باقالی‌پلو با گوشت', 'Baghali Polo with Lamb',
  ['گوشت را با پیاز و زردچوبه بپزید تا نرم شود.', 'برنج را آبکش کنید و با باقالی و شوید دم بگذارید.', 'با گوشت و زعفران سرو کنید.'],
  ['Simmer lamb with onion and turmeric until tender.', 'Par-boil rice; steam with fava beans and dill.', 'Serve with the lamb and saffron.']);

R('dolmeh', 'IR', 'ld', 75, ['pepper', 'rice', 'mince', 'split_pea', 'herbs', 'onion', 'tomato_paste'], [460, 22, 48, 18, 6], ['vitc', 'protein', 'iron', 'fiber'], ['redmeat'],
  'دلمه فلفل', 'Dolmeh (stuffed peppers)',
  ['برنج و لپه را نیم‌پز کنید؛ با گوشت تفت‌داده، سبزی و پیاز مخلوط کنید.', 'فلفل‌ها را پر کنید.', 'با کمی آب و رب ۴۵ دقیقه با حرارت ملایم بپزید.'],
  ['Par-cook rice and split peas; mix with browned meat, herbs and onion.', 'Stuff the peppers.', 'Simmer gently with a little water and tomato paste for 45 minutes.']);

R('khoresh_bademjan', 'IR', 'l', 100, ['beef', 'eggplant', 'tomato', 'onion', 'rice'], [740, 34, 78, 32, 9], ['protein', 'iron', 'fiber', 'antiox', 'b12'], ['redmeat', 'fried'],
  'خورش بادمجان', 'Khoresh Bademjan (eggplant stew)',
  ['گوشت را با پیاز و زردچوبه سرخ کنید و با آب بپزید.', 'بادمجان را سرخ کنید.', 'بادمجان و گوجه را روی خورش بچینید و ۳۰ دقیقه بپزید. با برنج سرو کنید.'],
  ['Brown meat with onion and turmeric; simmer in water.', 'Fry the eggplants.', 'Lay eggplant and tomato on top; cook 30 minutes. Serve with rice.']);

R('yatimcheh', 'IR', 'd', 40, ['eggplant', 'potato', 'tomato', 'onion', 'zucchini', 'bread'], [300, 6, 38, 14, 9], ['fiber', 'antiox', 'potassium', 'vitc'], [],
  'یتیمچه', 'Yatimcheh (eggplant & potato stew)',
  ['پیاز را تفت دهید و سیب‌زمینی و بادمجان خردشده را اضافه کنید.', 'کدو و گوجه را اضافه کنید.', 'درب‌بسته ۲۰ دقیقه بپزید. با نان سرو کنید.'],
  ['Sauté onion; add diced potato and eggplant.', 'Add zucchini and tomatoes.', 'Cook covered 20 minutes. Serve with bread.']);

R('dami_gojeh', 'IR', 'l', 45, ['rice', 'tomato', 'potato', 'onion', 'tomato_paste'], [520, 9, 96, 11, 4], ['antiox', 'potassium', 'vitc'], ['highcarb'],
  'دمی گوجه', 'Dami Gojeh (tomato rice)',
  ['پیاز را تفت دهید، رب و گوجه را اضافه کنید.', 'سیب‌زمینی خردشده و برنج شسته و آب را اضافه کنید.', 'وقتی آب کشید، دم بگذارید (۳۰ دقیقه).'],
  ['Sauté onion; add tomato paste and tomatoes.', 'Add diced potato, rinsed rice and water.', 'When the water is absorbed, cover and steam 30 minutes.']);

R('kuku_sib', 'IR', 'bd', 35, ['potato', 'egg', 'onion', 'bread'], [380, 13, 36, 20, 3], ['potassium', 'protein', 'b12'], ['fried'],
  'کوکو سیب‌زمینی', 'Kuku Sibzamini (potato patties)',
  ['سیب‌زمینی پخته را رنده کنید.', 'با تخم‌مرغ، پیاز رنده‌شده، زردچوبه و نمک مخلوط کنید.', 'در تابه به شکل کوکو سرخ کنید. با نان و سبزی سرو کنید.'],
  ['Grate boiled potatoes.', 'Mix with eggs, grated onion, turmeric and salt.', 'Pan-fry as patties. Serve with bread and herbs.']);

R('soup_jo', 'IR', 'd', 60, ['barley', 'chicken', 'carrot', 'onion', 'lemon'], [320, 22, 40, 7, 8], ['fiber', 'protein', 'vita', 'b12'], [],
  'سوپ جو', 'Soup-e Jo (barley soup)',
  ['جو خیس‌خورده را با مرغ، پیاز و آب بپزید.', 'هویج رنده‌شده را اضافه کنید و ۳۰ دقیقه دیگر بپزید.', 'مرغ را ریش‌ریش کنید، با آبلیمو و جعفری سرو کنید.'],
  ['Simmer soaked barley with chicken, onion and water.', 'Add grated carrot; cook 30 more minutes.', 'Shred the chicken; serve with lemon and parsley.']);

R('nargesi', 'IR', 'd', 20, ['spinach', 'egg', 'onion', 'garlic', 'bread'], [290, 15, 22, 16, 5], ['iron', 'folate', 'vita', 'protein'], [],
  'نرگسی اسفناج', 'Nargesi (spinach & eggs)',
  ['پیاز و سیر را تفت دهید.', 'اسفناج را اضافه کنید تا آبش کم شود.', 'تخم‌مرغ‌ها را روی آن بشکنید و درب‌بسته بپزید. با نان سرو کنید.'],
  ['Sauté onion and garlic.', 'Add spinach and cook down.', 'Crack eggs on top, cover until set. Serve with bread.']);

/* ---- American home cooking ---- */
R('chili_us', 'US', 'd', 50, ['mince', 'kidney_bean', 'tomato', 'onion', 'pepper', 'chili'], [480, 32, 36, 22, 12], ['protein', 'fiber', 'iron', 'zinc', 'vitc'], ['redmeat'],
  'چیلی کان کارنه', 'Chili con Carne',
  ['پیاز و فلفل را تفت دهید، گوشت را اضافه و سرخ کنید.', 'ادویه چیلی، زیره، گوجه و لوبیا را اضافه کنید.', '۳۰ دقیقه آرام بپزید. با پنیر رنده‌شده یا نان ذرت سرو کنید.'],
  ['Sauté onion and pepper; brown the meat.', 'Add chili powder, cumin, tomatoes and beans.', 'Simmer 30 minutes. Serve with grated cheese or cornbread.']);

R('mac_cheese', 'US', 'd', 30, ['pasta', 'cheese', 'milk', 'butter', 'broccoli'], [620, 24, 70, 26, 4], ['calcium', 'protein', 'vitc'], ['highcarb'],
  'مک اند چیز با بروکلی', 'Mac & Cheese with Broccoli',
  ['پاستا و بروکلی را با هم بپزید.', 'کره را آب کنید، شیر را اضافه کنید و پنیر را در آن هم بزنید تا سس شود.', 'پاستا و بروکلی را با سس مخلوط کنید.'],
  ['Boil pasta with the broccoli.', 'Melt butter, add milk and stir in cheese until saucy.', 'Toss pasta and broccoli in the sauce.']);

R('caesar', 'US', 'l', 20, ['chicken', 'lettuce', 'bread', 'cheese', 'lemon'], [430, 36, 20, 22, 4], ['protein', 'vita', 'vitc', 'calcium'], [],
  'سالاد سزار با مرغ', 'Chicken Caesar Salad',
  ['مرغ را گریل کنید و ورقه کنید.', 'نان را مکعبی تست کنید (کروتون).', 'کاهو را با سس سزار، پنیر، کروتون و مرغ مخلوط کنید.'],
  ['Grill and slice the chicken.', 'Toast bread cubes into croutons.', 'Toss lettuce with Caesar dressing, cheese, croutons and chicken.']);

R('sheet_pan', 'US', 'd', 45, ['chicken', 'potato', 'broccoli', 'carrot'], [520, 40, 42, 18, 8], ['protein', 'vita', 'vitc', 'potassium', 'fiber'], [],
  'مرغ و سبزیجات تک‌سینی', 'Sheet-Pan Chicken & Veggies',
  ['سیب‌زمینی و هویج را با روغن و ادویه در سینی بچینید و ۱۵ دقیقه در فر ۲۲۰ درجه بگذارید.', 'مرغ و بروکلی را اضافه کنید.', '۲۵ دقیقه دیگر بپزید تا طلایی شود.'],
  ['Toss potatoes and carrots with oil and spices on a tray; roast 15 minutes at 220°C.', 'Add chicken and broccoli.', 'Roast 25 more minutes until golden.']);

R('chicken_soup', 'US', 'ld', 40, ['chicken', 'pasta', 'carrot', 'onion'], [350, 28, 32, 10, 3], ['protein', 'vita', 'b12'], [],
  'سوپ مرغ و نودل', 'Chicken Noodle Soup',
  ['مرغ، پیاز و هویج را با آب ۲۵ دقیقه بپزید.', 'مرغ را ریش‌ریش کنید و برگردانید.', 'نودل را اضافه کنید تا بپزد.'],
  ['Simmer chicken, onion and carrot in water for 25 minutes.', 'Shred the chicken and return it.', 'Add noodles and cook through.']);

R('wrap', 'US', 'l', 10, ['chicken', 'tortilla', 'lettuce', 'tomato', 'avocado'], [420, 28, 36, 18, 7], ['protein', 'fiber', 'potassium', 'vitc'], [],
  'رپ مرغ و آووکادو', 'Chicken Avocado Wrap',
  ['مرغ پخته را ورقه کنید.', 'آووکادو را روی تورتیا له کنید.', 'مرغ، کاهو و گوجه را اضافه کنید و بپیچید.'],
  ['Slice cooked chicken.', 'Mash avocado on the tortilla.', 'Add chicken, lettuce and tomato; roll up.']);

R('burger', 'US', 'd', 25, ['mince', 'bread', 'lettuce', 'tomato', 'onion', 'cheese'], [650, 34, 40, 36, 3], ['protein', 'iron', 'b12', 'zinc'], ['redmeat'],
  'همبرگر خانگی', 'Homemade Burger',
  ['گوشت را با نمک و فلفل به شکل همبرگر درآورید.', 'در تابه داغ یا گریل از هر طرف ۴ دقیقه بپزید و پنیر را رویش بگذارید.', 'در نان با کاهو، گوجه و پیاز سرو کنید.'],
  ['Shape seasoned meat into patties.', 'Cook in a hot pan or grill 4 minutes per side; top with cheese.', 'Serve in buns with lettuce, tomato and onion.']);

R('salmon_sweet', 'US', 'd', 35, ['salmon', 'sweet_potato', 'green_bean', 'lemon'], [540, 34, 40, 24, 7], ['omega3', 'protein', 'vita', 'b12', 'potassium'], [],
  'سالمون با سیب‌زمینی شیرین', 'Salmon with Sweet Potatoes',
  ['سیب‌زمینی شیرین را مکعبی ببرید و ۲۰ دقیقه در فر ۲۰۰ درجه بپزید.', 'سالمون و لوبیا سبز را اضافه کنید.', '۱۲ دقیقه دیگر بپزید و با لیمو سرو کنید.'],
  ['Cube sweet potatoes; roast 20 minutes at 200°C.', 'Add salmon and green beans.', 'Roast 12 more minutes; serve with lemon.']);

/* Breakfasts (m 'b'). Full steps are in js/steps.js. */
R('nan_panir', 'IR', 'b', 5, ['bread', 'cheese', 'walnut', 'herbs', 'tomato', 'cucumber'], [420, 16, 45, 20, 4], ['calcium', 'protein', 'omega3', 'vitc'], ['salty'],
  'نان و پنیر و گردو و سبزی', 'Bread, Cheese, Walnuts & Herbs', [], []);
R('nimroo', 'IR', 'b', 10, ['egg', 'butter', 'bread'], [330, 15, 28, 18, 2], ['protein', 'b12'], [],
  'نیمرو', 'Fried Eggs (Nimroo)', [], []);
R('asal_kare', 'IR', 'b', 5, ['bread', 'butter', 'honey', 'milk'], [450, 12, 60, 18, 2], ['calcium'], ['sweet'],
  'نان و کره و عسل با شیر', 'Bread, Butter & Honey with Milk', [], []);
R('fereni', 'IR', 'b', 20, ['milk', 'rice_flour', 'sugar', 'rosewater'], [280, 9, 45, 7, 0], ['calcium'], ['sweet'],
  'فرنی', 'Fereni (rice-flour milk pudding)', [], []);
R('oatmeal', 'US', 'b', 10, ['oats', 'milk', 'banana', 'walnut', 'honey'], [380, 13, 58, 11, 7], ['fiber', 'potassium', 'calcium'], [],
  'فرنی جو دوسر با موز', 'Oatmeal with Banana', [], []);
R('yogurt_bowl', 'US', 'b', 5, ['yogurt', 'fruit', 'oats', 'honey'], [330, 15, 45, 9, 5], ['calcium', 'protein', 'vitc', 'antiox'], [],
  'کاسه‌ی ماست و میوه', 'Yogurt & Fruit Bowl', [], []);
R('avocado_toast', 'US', 'b', 10, ['bread', 'avocado', 'egg', 'lemon'], [400, 15, 32, 24, 9], ['fiber', 'potassium', 'protein', 'folate'], [],
  'نان تست با آووکادو و تخم‌مرغ', 'Avocado Toast with Egg', [], []);
R('banana_pancake', 'US', 'b', 20, ['oats', 'banana', 'egg', 'milk', 'honey'], [360, 14, 50, 12, 5], ['potassium', 'fiber', 'protein'], [],
  'پنکیک موز و جو دوسر', 'Banana Oat Pancakes', [], []);
R('huevos', 'MX', 'b', 20, ['egg', 'tortilla', 'black_bean', 'tomato', 'onion', 'chili'], [450, 22, 45, 20, 11], ['protein', 'fiber', 'iron', 'vitc', 'folate'], [],
  'تخم‌مرغ به سبک مکزیکی (هوئووس رانچروس)', 'Huevos Rancheros', [], []);

const RECIPE_BY = Object.fromEntries(RECIPES.map(r => [r.id, r]));

/* Pictures (emoji, drawn the same on every phone with the Noto Color Emoji font) */
const ING_EMOJI = {
  beef: '🥩', lamb: '🍖', mince: '🥩', chicken: '🍗', fish: '🐟', salmon: '🐟', shrimp: '🦐', tofu: '🥡', egg: '🥚',
  yogurt: '🥣', milk: '🥛', butter: '🧈', cheese: '🧀', feta: '🧀', paneer: '🧀', cream: '🥛', kashk: '🥣',
  rice: '🍚', pasta: '🍝', bread: '🍞', tortilla: '🫓', reshteh: '🍜', rice_noodle: '🍜', bulgur: '🌾', quinoa: '🌾', barley: '🌾',
  kidney_bean: '🫘', chickpea: '🫘', lentil: '🫘', red_lentil: '🫘', split_pea: '🫘', black_bean: '🫘', white_bean: '🫘', fava: '🫛',
  onion: '🧅', garlic: '🧄', tomato: '🍅', potato: '🥔', sweet_potato: '🍠', eggplant: '🍆', zucchini: '🥒', pepper: '🫑', chili: '🌶️',
  spinach: '🥬', lettuce: '🥬', carrot: '🥕', broccoli: '🥦', mushroom: '🍄', cucumber: '🥒', herbs: '🌿', green_bean: '🫛', peas: '🫛',
  corn: '🌽', avocado: '🥑', lemon: '🍋', ginger: '🫚', barberry: '🍒', dried_lime: '🍋', walnut: '🌰', peanut: '🥜', sesame: '🌼',
  soy_sauce: '🫙', fish_sauce: '🫙', coconut_milk: '🥥', curry_paste: '🫙', pom_molasses: '🫙', saffron: '🌼', tomato_paste: '🥫',
  honey: '🍯', mayo: '🫙', pickle: '🥒', oats: '🌾', banana: '🍌', fruit: '🍓', rice_flour: '🌾', sugar: '🧂', rosewater: '🌹',
  gf_pasta: '🍝', gf_bread: '🍞', corn_tortilla: '🌽', coco_yogurt: '🥥', oat_milk: '🥛', vegan_cheese: '🧀', coco_cream: '🥥',
  olive_oil: '🫒', flax_egg: '🌱', sunflower: '🌻', tamari: '🫙', coco_aminos: '🥥', curry_powder: '🧂', maple: '🍁', omit: '✖️'
};

const RECIPE_EMOJI = {
  ghormeh: '🍲', gheimeh: '🍲', kuku: '🍳', adas_polo: '🍚', ash_reshteh: '🍜', mirza: '🍆', joojeh: '🍢', zereshk_polo: '🍚',
  baghali: '🍳', fesenjan: '🍲', sabzi_mahi: '🐟', pomodoro: '🍝', risotto: '🍚', minestrone: '🥣', tacos: '🌮', burrito_bowl: '🌯',
  teriyaki: '🐟', oyakodon: '🍱', chana: '🍛', dal: '🍛', palak_paneer: '🍛', tikka: '🍛', green_curry: '🍛', pad_thai: '🍜',
  fried_rice: '🍚', tofu_broccoli: '🥦', kung_pao: '🥡', menemen: '🍳', mercimek: '🥣', imam_bayildi: '🍆', tabbouleh: '🥗',
  lemon_chicken: '🍗', tortilla_es: '🥔', paella: '🥘', tagine: '🥘', ratatouille: '🍆', bibimbap: '🍚', shakshuka: '🍳',
  salmon_bowl: '🥗', ceviche: '🐟', lentil_salad: '🥗', kotlet: '🥔', adasi: '🥣', omlet: '🍳', kashk_bademjan: '🍆', olvieh: '🥗',
  abgoosht: '🍲', koobideh: '🍢', tahchin: '🍚', baghali_polo: '🍚', dolmeh: '🫑', khoresh_bademjan: '🍆', yatimcheh: '🍆',
  dami_gojeh: '🍅', kuku_sib: '🥔', soup_jo: '🥣', nargesi: '🍳', chili_us: '🌶️', mac_cheese: '🧀', caesar: '🥗', sheet_pan: '🍗',
  chicken_soup: '🥣', wrap: '🌯', burger: '🍔', salmon_sweet: '🐟',
  nan_panir: '🧀', nimroo: '🍳', asal_kare: '🍯', fereni: '🍮', oatmeal: '🥣', yogurt_bowl: '🍓', avocado_toast: '🥑', banana_pancake: '🥞', huevos: '🌮'
};

const NUT_EMOJI = { protein: '💪', fiber: '🌾', iron: '🧲', omega3: '🐟', calcium: '🦴', vitc: '🍊', vita: '🥕', zinc: '🛡️', b12: '⚡', potassium: '🍌', folate: '🌱', antiox: '🫐' };

/* Amount per person: [quantity, unit]. Units: g, ml, pc (pieces), clove, pinch. Beans and lentils are dry weight. */
const QTY = {
  rice: [75, 'g'], pasta: [90, 'g'], bread: [60, 'g'], tortilla: [2, 'pc'], reshteh: [25, 'g'], rice_noodle: [80, 'g'], bulgur: [50, 'g'], quinoa: [50, 'g'], barley: [30, 'g'],
  beef: [130, 'g'], lamb: [130, 'g'], mince: [120, 'g'], chicken: [160, 'g'], fish: [160, 'g'], salmon: [150, 'g'], shrimp: [120, 'g'], tofu: [120, 'g'],
  egg: [1, 'pc'], yogurt: [60, 'g'], milk: [100, 'ml'], butter: [10, 'g'], cheese: [30, 'g'], feta: [40, 'g'], paneer: [80, 'g'], cream: [30, 'ml'], kashk: [30, 'g'],
  kidney_bean: [30, 'g'], chickpea: [35, 'g'], lentil: [50, 'g'], red_lentil: [60, 'g'], split_pea: [30, 'g'], black_bean: [50, 'g'], white_bean: [25, 'g'], fava: [80, 'g'],
  onion: [0.5, 'pc'], garlic: [1, 'clove'], tomato: [1, 'pc'], potato: [1, 'pc'], sweet_potato: [1, 'pc'], eggplant: [1, 'pc'], zucchini: [0.5, 'pc'], pepper: [0.5, 'pc'],
  chili: [0.25, 'pc'], spinach: [80, 'g'], lettuce: [0.25, 'pc'], carrot: [0.5, 'pc'], broccoli: [100, 'g'], mushroom: [80, 'g'], cucumber: [0.5, 'pc'], herbs: [60, 'g'],
  green_bean: [70, 'g'], peas: [40, 'g'], corn: [40, 'g'], avocado: [0.5, 'pc'], lemon: [0.5, 'pc'], ginger: [5, 'g'], barberry: [10, 'g'], dried_lime: [1, 'pc'],
  walnut: [40, 'g'], peanut: [15, 'g'], sesame: [5, 'g'], soy_sauce: [15, 'ml'], fish_sauce: [10, 'ml'], coconut_milk: [100, 'ml'], curry_paste: [15, 'g'],
  pom_molasses: [30, 'ml'], saffron: [1, 'pinch'], tomato_paste: [15, 'g'], honey: [10, 'g'], mayo: [30, 'g'], pickle: [1, 'pc'],
  oats: [50, 'g'], banana: [1, 'pc'], fruit: [100, 'g'], rice_flour: [25, 'g'], sugar: [10, 'g'], rosewater: [5, 'ml'],
  gf_pasta: [90, 'g'], gf_bread: [60, 'g'], corn_tortilla: [2, 'pc'], coco_yogurt: [60, 'g'], oat_milk: [100, 'ml'], vegan_cheese: [30, 'g'], coco_cream: [30, 'ml'],
  olive_oil: [10, 'ml'], flax_egg: [1, 'pc'], sunflower: [30, 'g'], tamari: [15, 'ml'], coco_aminos: [15, 'ml'], curry_powder: [1, 'pinch'], maple: [10, 'ml']
};

// dishes that use a different amount than usual (quantity only)
const QTY_OVERRIDE = {
  kuku: { egg: 2, herbs: 120, walnut: 15 }, menemen: { egg: 2 }, shakshuka: { egg: 2 }, omlet: { egg: 2 }, nargesi: { egg: 2, spinach: 150 },
  tortilla_es: { egg: 2, potato: 1.5 }, kuku_sib: { egg: 1.5, potato: 2 }, baghali: { fava: 120 }, mirza: { eggplant: 1.5 }, olvieh: { chicken: 80, potato: 1 },
  fesenjan: { walnut: 60, chicken: 180 }, ghormeh: { herbs: 100 }, ash_reshteh: { herbs: 80, spinach: 60 }, kashk_bademjan: { eggplant: 1.5, kashk: 40, walnut: 15 },
  dolmeh: { pepper: 1.5, rice: 40 }, abgoosht: { lamb: 150 }, mac_cheese: { cheese: 60, milk: 120, pasta: 100 }, burger: { mince: 150, bread: 80 },
  dal: { red_lentil: 70 }, tabbouleh: { bulgur: 40, chickpea: 30 }, caesar: { lettuce: 0.5, bread: 30 }, lentil_salad: { lentil: 60 },
  tahchin: { chicken: 120, yogurt: 80, rice: 90 }, koobideh: { mince: 150, rice: 80 }, joojeh: { chicken: 200 }, sabzi_mahi: { fish: 180, rice: 80 },
  teriyaki: { salmon: 160 }, zereshk_polo: { barberry: 15, rice: 80 }, adas_polo: { rice: 70, lentil: 40 }, baghali_polo: { fava: 60, herbs: 30 },
  minestrone: { pasta: 30 }, chicken_soup: { pasta: 40, chicken: 120 }, soup_jo: { chicken: 80 }, wrap: { chicken: 100 }, caesar_: {},
  nan_panir: { bread: 80, cheese: 40, walnut: 15, herbs: 30, tomato: 0.5, cucumber: 0.5 }, nimroo: { egg: 2 }, asal_kare: { milk: 200, honey: 15, bread: 70 },
  fereni: { milk: 250 }, oatmeal: { milk: 200, walnut: 10 }, yogurt_bowl: { yogurt: 150, oats: 30 }, banana_pancake: { oats: 40, milk: 50 },
  avocado_toast: { lemon: 0.25 }, huevos: { egg: 2, black_bean: 40 }
};

// the heart of a dish: with an allergy to it, the dish is left out instead of swapped (fried eggs without eggs is not fried eggs)
const CORE = {
  nimroo: ['egg'], omlet: ['egg'], menemen: ['egg'], shakshuka: ['egg'], nargesi: ['egg'], kuku: ['egg'], kuku_sib: ['egg'],
  tortilla_es: ['egg'], huevos: ['egg'], fereni: ['milk'], mac_cheese: ['cheese'], palak_paneer: ['paneer']
};

// meat and fish that usually sit in the freezer, and beans that need soaking the night before
const DEFROST = ['beef', 'lamb', 'mince', 'chicken', 'fish', 'salmon', 'shrimp'];
const SOAK = ['kidney_bean', 'chickpea', 'white_bean', 'black_bean'];
const DRY = ['kidney_bean', 'chickpea', 'lentil', 'red_lentil', 'split_pea', 'black_bean', 'white_bean'];

// for Iranian dishes cooked outside Iran: where to find an ingredient, or what to use instead
const ABROAD = {
  dried_lime: { fa: 'در فروشگاه‌های ایرانی یا عربی (dried lime / loomi). نبود؟ آب‌لیمو و کمی پوست لیمو.', en: 'Persian or Arab stores (“loomi”). None? Lemon juice and a little zest.' },
  kashk: { fa: 'در فروشگاه ایرانی. نبود؟ ماست یونانی پرچرب با کمی نمک، یا sour cream.', en: 'Persian stores. None? Thick Greek yogurt with a pinch of salt, or sour cream.' },
  barberry: { fa: 'در فروشگاه ایرانی. نبود؟ کرن‌بری خشک بدون شکر.', en: 'Persian stores. None? Unsweetened dried cranberries.' },
  reshteh: { fa: 'نبود؟ لینگوینی یا اسپاگتی.', en: 'None? Linguine or spaghetti.' },
  herbs: { fa: 'سبزی خورشتی منجمد یا خشک از فروشگاه ایرانی؛ یا جعفری + گشنیز + تره + کمی شنبلیله.', en: 'Frozen or dried Persian herb mix, or parsley + cilantro + chives + a little fenugreek.' },
  pom_molasses: { fa: 'در قفسه‌ی خاورمیانه‌ای سوپرمارکت: pomegranate molasses.', en: 'Middle-Eastern aisle: pomegranate molasses.' },
  saffron: { fa: 'گرونه؛ یک نیشگون کافیه. نبود؟ کمی زردچوبه برای رنگ.', en: 'Pricey; a pinch is enough. None? A little turmeric for colour.' },
  fava: { fa: 'باقالی منجمد: frozen broad beans.', en: 'Frozen broad beans.' },
  split_pea: { fa: 'با اسم yellow split peas.', en: 'Sold as yellow split peas.' },
  kidney_bean: { fa: 'کنسروی هم می‌شه؛ آبکش کن و نیم ساعت آخر اضافه کن.', en: 'Canned works too: rinse and add for the last 30 minutes.' }
};

/* Children at home: what helps them grow, by what the family cares about most.
   nut = nutrients the planner leans towards; foods = ingredients to show; tips are general guidance, not medical advice. */
const KID_AGES = {
  toddler: { e: '👶', fa: 'کودک ۱ تا ۵ سال', en: 'Little one (1–5)',
    tfa: 'غذای خانواده رو برای کوچولو کم‌نمک، کم‌تند و نرم و ریز جدا کنید.',
    ten: 'Set aside a portion of the family meal with less salt, no heat, soft and cut small.' },
  child: { e: '🧒', fa: 'بچه ۶ تا ۱۲ سال', en: 'Child (6–12)',
    tfa: 'صبحانه‌ی کامل و میان‌وعده‌ی سالم برای مدرسه (میوه، ماست، نون و پنیر و گردو). خواب ۹ تا ۱۲ ساعت.',
    ten: 'A real breakfast and a healthy school snack (fruit, yogurt, bread and cheese). 9–12 hours of sleep.' },
  teen: { e: '🧑', fa: 'نوجوان ۱۳ تا ۱۸ سال', en: 'Teen (13–18)',
    tfa: 'نوجوون‌ها در اوج رشدن و بیشتر از هر سنی کلسیم لازم دارن (روزی ۳ تا ۴ وعده لبنیات). دخترها بعد از شروع پریود آهن بیشتری لازم دارن. خواب ۸ تا ۱۰ ساعت.',
    ten: 'Teens are in their biggest growth spurt and need more calcium than at any other age (3–4 servings of dairy a day). Girls need more iron once their periods start. 8–10 hours of sleep.' }
};

const KID_GOALS = {
  height: { e: '📏', fa: 'قد و استخوان', en: 'Height and bones', nut: ['calcium', 'protein', 'zinc'],
    foods: ['milk', 'yogurt', 'cheese', 'egg', 'fish', 'chicken', 'lentil', 'chickpea'],
    tfa: 'قد بیشتر به ژن بستگی داره؛ ولی پروتئین، کلسیم، روی و ویتامین D کافی کمک می‌کنه بچه به قد کامل خودش برسه. خواب کافی (هورمون رشد بیشتر توی خواب ساخته می‌شه) و ورزش روزانه مثل دویدن، شنا، طناب و بسکتبال هم به همون اندازه مهمه. ویتامین D از آفتاب، ماهی و تخم‌مرغ میاد.',
    ten: 'Height is mostly in the genes, but enough protein, calcium, zinc and vitamin D helps a child reach their full height. Good sleep (growth hormone is released mostly during sleep) and daily exercise such as running, swimming, skipping and basketball matter just as much. Vitamin D comes from sunlight, fish and eggs.' },
  brain: { e: '🧠', fa: 'ذهن و تمرکز', en: 'Brain and focus', nut: ['omega3', 'iron', 'b12'],
    foods: ['fish', 'salmon', 'egg', 'walnut', 'lentil', 'spinach', 'beef'],
    tfa: 'هفته‌ای دو بار ماهی، تخم‌مرغ، گردو و حبوبات. آهن رو همراه ویتامین C بخورید (عدس با لیمو یا گوجه) تا بهتر جذب بشه. صبحانه رو حذف نکنن؛ مغز صبح سوخت لازم داره.',
    ten: 'Fish twice a week, eggs, walnuts and beans. Eat iron with vitamin C (lentils with lemon or tomato) so it is absorbed better. Don’t skip breakfast: the brain needs fuel in the morning.' },
  immune: { e: '🛡️', fa: 'ایمنی، کمتر سرما خوردن', en: 'Immunity, fewer colds', nut: ['vitc', 'zinc', 'vita'],
    foods: ['pepper', 'broccoli', 'lemon', 'carrot', 'tomato', 'spinach', 'yogurt', 'garlic'],
    tfa: 'هر روز میوه و سبزی رنگی، ماست، و خواب کافی. هیچ غذایی جلوی سرماخوردگی رو کامل نمی‌گیره، ولی تغذیه‌ی خوب بدن رو قوی‌تر می‌کنه و زودتر خوب می‌شن.',
    ten: 'Colourful fruit and veg every day, yogurt and enough sleep. No food fully prevents colds, but good food makes the body stronger and helps them recover faster.' },
  weight: { e: '⚖️', fa: 'وزن سالم (چاق نشدن)', en: 'Healthy weight', nut: ['fiber', 'protein'],
    foods: ['lentil', 'chickpea', 'broccoli', 'carrot', 'cucumber', 'egg', 'yogurt', 'chicken'],
    tfa: 'برای بچه رژیم نگیرید؛ عادت‌ها رو درست کنید: آب به جای نوشابه و آبمیوه‌ی صنعتی، غذای خونگی، سرخ‌کردنی کمتر، با هم سر سفره و بدون موبایل غذا خوردن، و هر روز یک ساعت بازی و تحرک.',
    ten: 'Don’t put a child on a diet; build habits instead: water instead of soda and juice drinks, home cooking, less fried food, family meals without phones, and an hour of active play every day.' }
};

// what to keep small, for every child, then by age
const KID_LIMIT = {
  all: [
    { e: '🥤', fa: 'نوشابه، آبمیوه‌ی صنعتی و نوشیدنی‌های شیرین', en: 'Soda, juice drinks and sweet drinks' },
    { e: '🌭', fa: 'سوسیس، کالباس و فست‌فود', en: 'Sausages, processed meat and fast food' },
    { e: '🍟', fa: 'چیپس، پفک و شیرینی زیاد', en: 'Crisps, puffs and lots of sweets' }
  ],
  toddler: [
    { e: '🧂', fa: 'نمک و شکر اضافه در غذای کودک', en: 'Added salt and sugar in a toddler’s food' },
    { e: '🍇', fa: 'چیزهایی که توی گلو گیر می‌کنن: آجیل درسته، انگور و گوجه‌گیلاسی درسته (نصف یا ریز کنید)', en: 'Choking risks: whole nuts, whole grapes and cherry tomatoes (cut them small)' },
    { e: '🥛', fa: 'بیشتر از حدود ۲ لیوان شیر در روز (اشتها و جذب آهن رو کم می‌کنه)', en: 'More than about 2 cups of milk a day (it can crowd out food and iron)' }
  ],
  teen: [
    { e: '⚡', fa: 'نوشیدنی انرژی‌زا و کافئین زیاد', en: 'Energy drinks and lots of caffeine' },
    { e: '🍽️', fa: 'حذف وعده‌ها یا رژیم سخت برای لاغری', en: 'Skipping meals or strict diets to lose weight' }
  ]
};

/* Weekly challenge: cook n dishes rich in a nutrient this week. One per week, chosen from what the plan can offer. */
const CHALLENGES = [
  { k: 'vitc', n: 3 }, { k: 'omega3', n: 2 }, { k: 'iron', n: 3 }, { k: 'fiber', n: 4 }, { k: 'calcium', n: 3 }, { k: 'vita', n: 3 }, { k: 'folate', n: 3 }
];
