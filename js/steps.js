/* Full recipes: step by step, with heat, times and a cook's tip. Replaces the short steps in data.js.
   Amounts are on the ingredient list (scaled to the number of people), so steps say what to do, not how much. */
const STEPS = {};

STEPS.ghormeh = {
  fa: [
    'لوبیا قرمز را از شب قبل در آب خیس کنید و ۲ تا ۳ بار آبش را عوض کنید.',
    'پیاز را نگینی خرد کنید و در کمی روغن روی حرارت متوسط ۸ تا ۱۰ دقیقه تفت دهید تا طلایی شود. نصف قاشق چای‌خوری زردچوبه اضافه کنید.',
    'گوشت را تکه‌های ۳ سانتی خرد کنید، به پیاز اضافه کنید و ۵ دقیقه تفت دهید تا رنگش عوض شود.',
    'لوبیا را آبکش کنید و با گوشت در قابلمه بریزید. حدود ۴ لیوان آب جوش اضافه کنید، درب را بگذارید و روی حرارت ملایم ۱ ساعت بپزید.',
    'هم‌زمان سبزی قورمه (تره، جعفری، گشنیز و کمی شنبلیله) را ریز خرد کنید و در تابه با کمی روغن روی حرارت ملایم ۱۵ تا ۲۰ دقیقه سرخ کنید تا تیره و معطر شود، اما نسوزد.',
    'سبزی سرخ‌شده را به خورش اضافه کنید. لیموعمانی‌ها را با چنگال سوراخ کنید و اضافه کنید. نمک و فلفل بزنید.',
    'درب را بگذارید و روی حرارت خیلی ملایم ۱ ساعت دیگر بپزید تا گوشت نرم شود و روغن خورش بیاید روی آن.',
    'با برنج کته یا آبکش سرو کنید.'
  ],
  en: [
    'Soak the kidney beans overnight, changing the water 2–3 times.',
    'Dice the onion and fry it in a little oil over medium heat for 8–10 minutes until golden. Add ½ tsp turmeric.',
    'Cut the meat into 3 cm cubes, add to the onion and brown for 5 minutes.',
    'Drain the beans and add them with about 4 cups of boiling water. Cover and simmer gently for 1 hour.',
    'Meanwhile, finely chop the herbs (leek or chives, parsley, cilantro, a little fenugreek) and fry them in a little oil over low heat for 15–20 minutes until dark and fragrant, without burning.',
    'Stir the herbs into the stew. Pierce the dried limes with a fork and add them. Season with salt and pepper.',
    'Cover and cook on very low heat for another hour, until the meat is tender and a little oil rises to the top.',
    'Serve with rice.'
  ],
  tfa: 'راز قورمه‌سبزی خوب، سرخ کردن آرام سبزی و جا افتادن طولانی خورشه. اگه لیموعمانی تلخ شد، زودتر درش بیارید.',
  ten: 'The secret is slow-frying the herbs and a long, gentle simmer. If the dried limes turn bitter, take them out earlier.'
};

STEPS.gheimeh = {
  fa: [
    'لپه را ۲ ساعت خیس کنید، بعد جدا در آب ۲۰ تا ۳۰ دقیقه بپزید تا نیم‌پز شود. لپه نباید له شود.',
    'پیاز را نگینی خرد کنید و در روغن روی حرارت متوسط طلایی کنید؛ نصف قاشق چای‌خوری زردچوبه بزنید.',
    'گوشت را خورشی خرد کنید، اضافه کنید و ۵ دقیقه تفت دهید.',
    'رب گوجه را اضافه کنید و ۲ دقیقه تفت دهید تا رنگ باز کند و بوی خامی‌اش برود.',
    '۳ لیوان آب جوش و لیموعمانی سوراخ‌شده را اضافه کنید، درب را بگذارید و ۱ ساعت روی حرارت ملایم بپزید.',
    'لپه‌ی نیم‌پز را اضافه کنید، نمک و فلفل بزنید و ۳۰ دقیقه دیگر بپزید تا لپه کاملاً نرم شود.',
    'سیب‌زمینی را خلالی نازک خرد کنید، بشویید، خشک کنید و در روغن داغ سرخ کنید تا طلایی و ترد شود.',
    'خورش را با برنج سرو کنید و سیب‌زمینی سرخ‌کرده را لحظه‌ی آخر روی آن بریزید که نرم نشود.'
  ],
  en: [
    'Soak the split peas for 2 hours, then boil them separately for 20–30 minutes until just tender but not mushy.',
    'Dice the onion and fry until golden; add ½ tsp turmeric.',
    'Add the cubed meat and brown for 5 minutes.',
    'Stir in the tomato paste and fry for 2 minutes until it darkens and loses its raw taste.',
    'Add 3 cups of boiling water and the pierced dried limes. Cover and simmer for 1 hour.',
    'Add the split peas, season with salt and pepper, and simmer 30 minutes more until soft.',
    'Cut the potatoes into thin matchsticks, rinse, dry well and fry in hot oil until golden and crisp.',
    'Serve with rice, scattering the fries on top at the last moment so they stay crisp.'
  ],
  tfa: 'لپه رو جدا بپزید؛ اگه از اول توی خورش بریزید، یا سفت می‌مونه یا له می‌شه. کمی دارچین هم عطر قیمه رو بیشتر می‌کنه.',
  ten: 'Cook the split peas separately: added raw they stay hard or turn to mush. A pinch of cinnamon adds classic aroma.'
};

STEPS.kuku = {
  fa: [
    'سبزی کوکو (جعفری، گشنیز، شوید و تره یا پیازچه) را بشویید و کاملاً خشک کنید. سبزی خیس کوکو را آبکی می‌کند.',
    'سبزی را خیلی ریز خرد کنید.',
    'زرشک را پاک کنید، ۵ دقیقه در آب خیس کنید و آبکش کنید. گردو را درشت خرد کنید.',
    'تخم‌مرغ‌ها را با نمک، فلفل، نصف قاشق چای‌خوری زردچوبه و یک قاشق چای‌خوری بکینگ‌پودر (اختیاری) هم بزنید.',
    'سبزی، گردو و زرشک را اضافه کنید و خوب مخلوط کنید. مایه باید سبز و پرسبزی باشد، نه پرتخم‌مرغ.',
    'در تابه‌ی نچسب کمی روغن روی حرارت متوسط داغ کنید، مایه را بریزید و صاف کنید.',
    'درب را بگذارید و روی حرارت ملایم ۱۲ تا ۱۵ دقیقه بپزید تا زیرش برشته و رویش سفت شود.',
    'کوکو را برش بزنید و برگردانید (یا با بشقاب برگردانید) و ۸ تا ۱۰ دقیقه دیگر بپزید.'
  ],
  en: [
    'Wash the herbs (parsley, cilantro, dill and chives or spring onions) and dry them completely: wet herbs make a soggy kuku.',
    'Chop the herbs very finely.',
    'Pick over the barberries, soak them for 5 minutes and drain. Roughly chop the walnuts.',
    'Beat the eggs with salt, pepper, ½ tsp turmeric and 1 tsp baking powder (optional).',
    'Mix in the herbs, walnuts and barberries. It should be mostly green, held together by the egg.',
    'Heat a little oil in a non-stick pan over medium heat, pour in the mix and smooth the top.',
    'Cover and cook on low for 12–15 minutes until the bottom is browned and the top has set.',
    'Cut into wedges and flip (or invert onto a plate and slide back), then cook 8–10 minutes more.'
  ],
  tfa: 'کوکو رو آروم و با درب بپزید تا وسطش خام نمونه و زیرش نسوزه. سرد هم خوشمزه‌ست و برای ناهار فردا عالیه.',
  ten: 'Cook it slowly with a lid so the middle sets without burning the bottom. It is lovely cold too, great for tomorrow’s lunch.'
};

STEPS.adas_polo = {
  fa: [
    'برنج را بشویید و ۱ تا ۲ ساعت در آب نمک خیس کنید.',
    'عدس را جدا در آب ۱۵ تا ۲۰ دقیقه بپزید تا نیم‌پز شود و آبکش کنید.',
    'پیاز را خلالی خرد کنید و در روغن روی حرارت متوسط ۱۵ دقیقه سرخ کنید تا طلایی و ترد شود (پیاز داغ). اگر دوست دارید کشمش یا خرما هم کمی تفت دهید.',
    'زعفران را دم کنید: کمی زعفران سائیده را با ۳ قاشق آب جوش مخلوط کنید و ۱۰ دقیقه بگذارید بماند.',
    'برنج را در آب جوش نمک‌دار ۶ تا ۸ دقیقه بجوشانید تا مغزش کمی سفت باشد و آبکش کنید.',
    'کف قابلمه کمی روغن بریزید. برنج و عدس را لایه‌لایه بریزید و کمی دارچین بین لایه‌ها بپاشید و هرمی شکل دهید.',
    'چند سوراخ با دسته‌ی قاشق در برنج بزنید، کمی روغن و آب روی آن بریزید و درب را با دم‌کنی بگذارید.',
    '۱۰ دقیقه روی حرارت متوسط، بعد ۴۵ دقیقه روی حرارت ملایم دم بکشد. با زعفران و پیاز داغ تزئین کنید.'
  ],
  en: [
    'Rinse the rice and soak it in salted water for 1–2 hours.',
    'Boil the lentils separately for 15–20 minutes until half-cooked, then drain.',
    'Slice the onion and fry over medium heat for 15 minutes until golden and crisp. Optionally fry some raisins or dates briefly.',
    'Bloom the saffron: mix a little ground saffron with 3 tbsp boiling water and leave for 10 minutes.',
    'Boil the rice in plenty of salted water for 6–8 minutes until just soft outside but firm inside, then drain.',
    'Put a little oil in the pot. Layer the rice and lentils, sprinkling a little cinnamon between layers, in a mound.',
    'Poke a few holes with a spoon handle, drizzle with oil and a little water, and cover with a towel-wrapped lid.',
    'Steam 10 minutes on medium, then 45 minutes on low. Top with saffron and the fried onion.'
  ],
  tfa: 'با تخم‌مرغ آب‌پز یا ماست سرو کنید تا پروتئینش کامل‌تر بشه. عدس و برنج با هم پروتئین کامل‌تری می‌سازن.',
  ten: 'Serve with a boiled egg or yogurt for extra protein; lentils and rice together already make a more complete protein.'
};

STEPS.ash_reshteh = {
  fa: [
    'نخود و لوبیا را از شب قبل خیس کنید و آبشان را چند بار عوض کنید.',
    'نخود و لوبیا را در قابلمه‌ی بزرگ با آب فراوان بپزید. ۱۰ دقیقه‌ی اول با حرارت زیاد بجوشد (برای لوبیا قرمز لازم است)، بعد ۱ ساعت روی حرارت ملایم.',
    'عدس را اضافه کنید و ۲۰ دقیقه دیگر بپزید.',
    'سبزی آش (تره، جعفری، گشنیز، شوید) و اسفناج را ریز خرد کنید، اضافه کنید و ۳۰ دقیقه بپزید. نمک و فلفل بزنید.',
    'رشته را از وسط نصف کنید و به آش اضافه کنید. مرتب هم بزنید تا ته نگیرد و ۱۵ دقیقه بپزید تا رشته نرم و آش غلیظ شود.',
    'جدا پیاز داغ درست کنید. برای نعناع داغ، یک قاشق نعناع خشک را چند ثانیه در کمی روغن داغ تفت دهید (زیاد نماند که تلخ می‌شود).',
    'کشک را با کمی آب رقیق کنید. اگر کشک محلی دارید، حتماً بجوشانید.',
    'آش را در کاسه بکشید و با کشک، پیاز داغ و نعناع داغ تزئین کنید.'
  ],
  en: [
    'Soak the chickpeas and kidney beans overnight, changing the water a few times.',
    'Cook them in a large pot with plenty of water: boil hard for the first 10 minutes (needed for kidney beans), then simmer for 1 hour.',
    'Add the lentils and cook 20 minutes more.',
    'Finely chop the herbs (leek or chives, parsley, cilantro, dill) and spinach, add them and cook 30 minutes. Season.',
    'Break the noodles in half and add them. Stir often so nothing sticks, and cook 15 minutes until thick.',
    'Separately fry crisp onions. For mint oil, sizzle 1 tbsp dried mint in hot oil for a few seconds only, or it turns bitter.',
    'Thin the kashk with a little water. If it is homemade, boil it first.',
    'Ladle into bowls and top with kashk, fried onion and mint oil.'
  ],
  tfa: 'لوبیا قرمز خام یا کم‌پخته سمیه؛ حتماً اول ۱۰ دقیقه با حرارت زیاد بجوشه. آش فرداش خوشمزه‌تره.',
  ten: 'Raw or undercooked kidney beans are toxic: always boil them hard for 10 minutes first. Ash tastes even better the next day.'
};

STEPS.mirza = {
  fa: [
    'بادمجان‌ها را با چنگال چند جا سوراخ کنید تا نترکند.',
    'مستقیم روی شعله‌ی گاز، ذغال یا زیر گریل فر کباب کنید و هر چند دقیقه بچرخانید تا پوستشان کاملاً سیاه و داخلشان نرم شود (۱۵ تا ۲۰ دقیقه).',
    'بگذارید کمی خنک شوند، پوست را بکنید و گوشت بادمجان را با چاقو ریز کنید یا با چنگال له کنید.',
    'گوجه‌ها را روی شعله کباب کنید یا در آب جوش بیندازید، پوستشان را بگیرید و ریز خرد کنید.',
    'در تابه با کمی روغن، سیر را خیلی ریز خرد کنید و ۱ دقیقه تفت دهید تا عطرش بلند شود. نصف قاشق چای‌خوری زردچوبه بزنید.',
    'بادمجان را اضافه کنید و ۵ دقیقه تفت دهید. بعد گوجه را اضافه کنید و ۱۰ دقیقه بپزید تا آبش کشیده شود. نمک و فلفل بزنید.',
    'وسط مایه را باز کنید، تخم‌مرغ‌ها را بشکنید و کمی بگذارید ببندد، بعد آرام هم بزنید تا رگه‌رگه با مایه قاطی شود.',
    'با نان تازه و سبزی خوردن سرو کنید.'
  ],
  en: [
    'Prick the eggplants all over with a fork so they don’t burst.',
    'Char them directly over a gas flame, charcoal or under the grill, turning every few minutes, until the skin is black and the flesh is soft (15–20 minutes).',
    'Let them cool a little, peel, and chop or mash the flesh.',
    'Char or blanch the tomatoes, peel and chop them finely.',
    'In a pan with a little oil, fry the finely chopped garlic for 1 minute until fragrant. Add ½ tsp turmeric.',
    'Add the eggplant and cook 5 minutes, then the tomatoes for 10 minutes until the liquid cooks off. Season.',
    'Make a space in the middle, crack in the eggs, let them set slightly, then fold them through in streaks.',
    'Serve with fresh bread and herbs.'
  ],
  tfa: 'عطر دودی میرزاقاسمی از کباب کردن مستقیم بادمجان روی آتشه؛ بادمجان رو توی فر یا آب‌پز نکنید.',
  ten: 'The smoky taste comes from charring the eggplant over an open flame; baking or boiling won’t give it.'
};

STEPS.joojeh = {
  fa: [
    'زعفران را دم کنید (کمی زعفران سائیده با ۳ قاشق آب جوش).',
    'پیاز را رنده کنید و آبش را بگیرید. ماست، آب پیاز، آب لیمو، زعفران، کمی روغن، نمک و فلفل را مخلوط کنید.',
    'مرغ را تکه‌های ۴ سانتی خرد کنید (ران مرغ آبدارتر می‌شود) و در مایه بخوابانید.',
    'درب ظرف را ببندید و حداقل ۴ ساعت، ترجیحاً یک شب در یخچال بماند.',
    'تکه‌ها را به سیخ بکشید. اگر سیخ چوبی دارید، از قبل ۳۰ دقیقه در آب خیس کنید که نسوزد.',
    'روی ذغال یا گریل داغ، یا در فر ۲۲۰ درجه، ۱۲ تا ۱۵ دقیقه بپزید و چند بار بچرخانید.',
    'مطمئن شوید وسط مرغ کاملاً پخته و سفید است و صورتی نمانده.',
    'با برنج، گوجه‌ی کبابی و کمی کره یا آب لیمو سرو کنید.'
  ],
  en: [
    'Bloom the saffron (a little ground saffron in 3 tbsp boiling water).',
    'Grate the onion and squeeze out its juice. Mix yogurt, onion juice, lemon juice, saffron, a little oil, salt and pepper.',
    'Cut the chicken into 4 cm pieces (thigh stays juicier) and coat it in the marinade.',
    'Cover and refrigerate for at least 4 hours, ideally overnight.',
    'Thread onto skewers. Soak wooden skewers in water for 30 minutes first so they don’t burn.',
    'Cook over hot charcoal or a grill, or in a 220 °C oven, for 12–15 minutes, turning a few times.',
    'Make sure the chicken is cooked through, white in the middle with no pink.',
    'Serve with rice, grilled tomatoes and a little butter or lemon.'
  ],
  tfa: 'ماست و آب لیمو مرغ رو نرم می‌کنن؛ ولی بیشتر از ۲۴ ساعت نخوابونید که بافتش خمیری می‌شه.',
  ten: 'Yogurt and lemon tenderise the chicken, but don’t marinate longer than 24 hours or it turns mushy.'
};

STEPS.zereshk_polo = {
  fa: [
    'برنج را بشویید و ۱ تا ۲ ساعت در آب نمک خیس کنید. زعفران را دم کنید.',
    'پیاز را خلالی خرد کنید و در کمی روغن طلایی کنید. مرغ را با نمک، فلفل و زردچوبه اضافه کنید و دو طرفش را تفت دهید.',
    'یک لیوان آب و کمی زعفران اضافه کنید، درب را بگذارید و ۴۰ دقیقه روی حرارت ملایم بپزید تا مرغ پخته و سسش کمی غلیظ شود.',
    'برنج را در آب جوش نمک‌دار ۶ تا ۸ دقیقه بجوشانید و آبکش کنید، بعد در قابلمه با کمی روغن ۴۵ دقیقه دم بگذارید.',
    'زرشک را پاک کنید و ۵ دقیقه در آب سرد خیس کنید تا شن و خاکش ته‌نشین شود، بعد آبکش کنید.',
    'در تابه کمی کره یا روغن را روی حرارت ملایم آب کنید، زرشک و یک قاشق شکر را اضافه کنید و فقط ۱ تا ۲ دقیقه تفت دهید (زرشک زود می‌سوزد).',
    'کمی زعفران را روی زرشک بریزید.',
    'برنج را بکشید، چند قاشق برنج زعفرانی و زرشک را رویش بریزید و مرغ را کنارش سرو کنید.'
  ],
  en: [
    'Rinse the rice and soak it in salted water for 1–2 hours. Bloom the saffron.',
    'Slice the onion and fry until golden. Add the chicken with salt, pepper and turmeric and brown both sides.',
    'Add 1 cup of water and a little saffron, cover and simmer for 40 minutes until cooked and the sauce thickens.',
    'Parboil the rice in salted water for 6–8 minutes, drain, then steam with a little oil for 45 minutes.',
    'Pick over the barberries and soak them in cold water for 5 minutes so grit sinks, then drain.',
    'Melt a little butter over low heat, add the barberries and 1 tbsp sugar and stir for only 1–2 minutes: they burn quickly.',
    'Drizzle a little saffron over the barberries.',
    'Serve the rice topped with saffron rice and barberries, with the chicken alongside.'
  ],
  tfa: 'زرشک رو فقط یکی دو دقیقه تفت بدید؛ اگه بیشتر بمونه سیاه و تلخ می‌شه.',
  ten: 'Fry the barberries for only a minute or two; longer and they go black and bitter.'
};

STEPS.baghali = {
  fa: [
    'اگر باقالی تازه یا منجمد دارید، پوست دوم را بگیرید (با باقالی خشک، از شب قبل خیس کنید و بپزید).',
    'سیر را ورقه‌ای خرد کنید و در کمی روغن روی حرارت ملایم ۱ دقیقه تفت دهید. نصف قاشق چای‌خوری زردچوبه بزنید.',
    'باقالی را اضافه کنید و ۲ دقیقه تفت دهید.',
    'آنقدر آب اضافه کنید که روی باقالی را بپوشاند. درب را بگذارید و ۱۵ دقیقه بپزید تا باقالی نرم شود.',
    'شوید (تازه یا خشک) را اضافه کنید، نمک و فلفل بزنید و ۵ دقیقه دیگر بپزید. آب باید کم و غلیظ شده باشد.',
    'تخم‌مرغ‌ها را روی خورش بشکنید، درب را بگذارید و ۳ تا ۵ دقیقه بپزید تا سفیده ببندد.',
    'با برنج کته سرو کنید.'
  ],
  en: [
    'If using fresh or frozen broad beans, slip off the inner skins (dried beans need soaking overnight and boiling).',
    'Slice the garlic and fry gently in a little oil for 1 minute. Add ½ tsp turmeric.',
    'Add the beans and stir for 2 minutes.',
    'Add water just to cover, put the lid on and cook for 15 minutes until soft.',
    'Add the dill (fresh or dried), season and cook 5 minutes more until the liquid is low and thick.',
    'Crack the eggs on top, cover and cook 3–5 minutes until the whites set.',
    'Serve with rice.'
  ],
  tfa: 'باقلاقاتق غذای شمالیه و با شوید فراوون خوشمزه‌ست. اگه آبش زیاد موند، بدون درب چند دقیقه بجوشونید.',
  ten: 'A dish from northern Iran that loves plenty of dill. If it is watery, boil uncovered for a few minutes.'
};

STEPS.fesenjan = {
  fa: [
    'گردو را در تابه‌ی خشک روی حرارت ملایم ۵ دقیقه بو دهید و بعد خیلی ریز آسیاب کنید.',
    'گردو را با ۳ لیوان آب در قابلمه بریزید و روی حرارت ملایم ۱ ساعت بپزید و گاهی هم بزنید تا روغن گردو رو بیاید و رنگش تیره شود.',
    'جدا پیاز را خلالی خرد کنید و طلایی کنید. مرغ را اضافه کنید و دو طرفش را تفت دهید.',
    'مرغ و پیاز را به گردو اضافه کنید.',
    'رب انار را اضافه کنید. مزه کنید: اگر خیلی ترش است کمی شکر و اگر خیلی شیرین است کمی رب انار بیشتر بزنید. نمک بزنید.',
    'درب را نیمه‌باز بگذارید و ۳۰ تا ۴۵ دقیقه دیگر روی حرارت ملایم بپزید تا مرغ پخته و خورش غلیظ و قهوه‌ای تیره شود.',
    'هر چند دقیقه هم بزنید؛ گردو زود ته می‌گیرد.',
    'با برنج سفید سرو کنید.'
  ],
  en: [
    'Toast the walnuts in a dry pan over low heat for 5 minutes, then grind them very finely.',
    'Simmer the walnuts with 3 cups of water for 1 hour, stirring now and then, until the oil rises and the colour darkens.',
    'Separately slice and fry the onion until golden; add the chicken and brown both sides.',
    'Add the chicken and onion to the walnuts.',
    'Stir in the pomegranate molasses. Taste: add a little sugar if too sour, more molasses if too sweet. Salt to taste.',
    'Simmer with the lid ajar for 30–45 minutes, until the chicken is cooked and the sauce thick and dark brown.',
    'Stir every few minutes: walnuts catch easily.',
    'Serve with white rice.'
  ],
  tfa: 'هرچی گردو بیشتر و آروم‌تر بپزه، فسنجون روغن‌دارتر و تیره‌تر می‌شه. کمی کدوحلوایی هم طعمش رو متعادل می‌کنه.',
  ten: 'The longer and slower the walnuts cook, the richer and darker the stew. A little butternut squash balances the flavour.'
};

STEPS.sabzi_mahi = {
  fa: [
    'برنج را بشویید و ۱ تا ۲ ساعت در آب نمک خیس کنید.',
    'سبزی پلو (شوید، جعفری، گشنیز، تره یا سیر تازه) را بشویید، کاملاً خشک کنید و ریز خرد کنید.',
    'برنج را در آب جوش نمک‌دار ۶ تا ۸ دقیقه بجوشانید و آبکش کنید.',
    'برنج و سبزی را لایه‌لایه در قابلمه بریزید، کمی روغن و آب رویش بریزید و ۱۰ دقیقه روی حرارت متوسط و ۴۵ دقیقه روی حرارت ملایم دم بگذارید.',
    'ماهی را بشویید و با دستمال خشک کنید. با نمک، فلفل، زردچوبه و سیر خرد شده مزه‌دار کنید.',
    'روی ماهی را کمی آرد بزنید تا ترد شود (اختیاری).',
    'در تابه کمی روغن داغ کنید و ماهی را از هر طرف ۳ تا ۴ دقیقه سرخ کنید تا طلایی شود و گوشتش به‌راحتی با چنگال جدا شود.',
    'پلو را با ماهی و برش‌های لیمو سرو کنید.'
  ],
  en: [
    'Rinse the rice and soak it in salted water for 1–2 hours.',
    'Wash the herbs (dill, parsley, cilantro, chives or green garlic), dry them completely and chop finely.',
    'Parboil the rice in salted water for 6–8 minutes and drain.',
    'Layer rice and herbs in the pot, drizzle with oil and a little water, steam 10 minutes on medium and 45 minutes on low.',
    'Rinse the fish and pat it dry. Season with salt, pepper, turmeric and chopped garlic.',
    'Dust lightly with flour for a crisp crust (optional).',
    'Fry in a little hot oil for 3–4 minutes per side until golden and the flesh flakes easily.',
    'Serve the rice with the fish and lemon wedges.'
  ],
  tfa: 'غذای سنتی شب عیده. ماهی رو قبل از سرخ کردن کاملاً خشک کنید تا به تابه نچسبه و ترد بشه.',
  ten: 'The traditional Persian New Year dish. Dry the fish well before frying so it crisps and doesn’t stick.'
};

/* apply: these replace the short steps and add a tip */
function applySteps() {
  Object.entries(STEPS).forEach(([id, s]) => {
    const r = RECIPE_BY[id];
    if (!r) return;
    r.steps = { fa: s.fa, en: s.en };
    if (s.tfa) r.tip = { fa: s.tfa, en: s.ten };
  });
}

STEPS.pomodoro = {
  fa: [
    'یک قابلمه‌ی بزرگ آب را جوش بیاورید و نمک کافی بزنید (آب باید شور باشد).',
    'گوجه‌ها را رنده یا ریز خرد کنید (گوجه‌ی کنسروی هم خوب است).',
    'در تابه کمی روغن زیتون روی حرارت ملایم بریزید، سیر را ورقه‌ای خرد کنید و ۱ دقیقه تفت دهید تا طلایی کم‌رنگ شود، نه قهوه‌ای.',
    'گوجه را اضافه کنید، نمک بزنید و ۱۵ دقیقه روی حرارت متوسط بپزید تا سس غلیظ شود.',
    'هم‌زمان پاستا را طبق زمان روی بسته بپزید و ۱ دقیقه زودتر از زمان کامل آبکش کنید. نصف لیوان از آب پاستا را نگه دارید.',
    'پاستا را در سس بریزید، کمی از آب پاستا اضافه کنید و ۱ دقیقه با هم تفت دهید تا سس به پاستا بچسبد.',
    'با پنیر رنده‌شده، کمی روغن زیتون و ریحان تازه سرو کنید.'
  ],
  en: [
    'Bring a large pot of water to the boil and salt it well.',
    'Grate or finely chop the tomatoes (canned tomatoes work well too).',
    'Warm a little olive oil over low heat, add sliced garlic and cook 1 minute until pale golden, not brown.',
    'Add the tomatoes, salt, and cook 15 minutes over medium heat until thick.',
    'Meanwhile cook the pasta, draining 1 minute before the packet time. Keep half a cup of the pasta water.',
    'Toss the pasta into the sauce with a splash of pasta water and cook together for 1 minute so the sauce clings.',
    'Serve with grated cheese, a drizzle of olive oil and fresh basil.'
  ],
  tfa: 'آب نشاسته‌ای پاستا سس رو براق و چسبنده می‌کنه؛ هیچ‌وقت همه‌ش رو دور نریزید.',
  ten: 'Starchy pasta water makes the sauce glossy and clingy; never pour it all away.'
};

STEPS.risotto = {
  fa: [
    'آب‌مرغ یا آب‌سبزیجات را در قابلمه‌ی جدا گرم نگه دارید (حدود ۳ برابر حجم برنج).',
    'قارچ را ورقه‌ای خرد کنید و در تابه با کمی کره روی حرارت زیاد تفت دهید تا آبش کشیده و طلایی شود. کنار بگذارید.',
    'پیاز را خیلی ریز خرد کنید و در کمی کره روی حرارت ملایم ۵ دقیقه تفت دهید تا نرم و شفاف شود.',
    'برنج را (نشسته) اضافه کنید و ۲ دقیقه هم بزنید تا دانه‌ها کمی شفاف شوند.',
    'یک ملاقه آب گرم اضافه کنید و هم بزنید تا جذب شود. همین کار را ملاقه‌به‌ملاقه ۱۸ تا ۲۰ دقیقه ادامه دهید.',
    'وقتی برنج نرم شد ولی وسطش کمی سفتی دارد، قارچ را برگردانید.',
    'از روی حرارت بردارید، کره و پنیر رنده‌شده را اضافه کنید و محکم هم بزنید تا کرمی شود. نمک و فلفل بزنید و ۲ دقیقه بگذارید بماند.'
  ],
  en: [
    'Keep stock warm in a separate pan (about 3 times the volume of the rice).',
    'Slice the mushrooms and fry them in a little butter over high heat until the liquid is gone and they are golden. Set aside.',
    'Finely chop the onion and soften it in a little butter over low heat for 5 minutes.',
    'Add the rice (unwashed) and stir for 2 minutes until the grains turn slightly translucent.',
    'Add a ladle of hot stock and stir until absorbed. Keep going ladle by ladle for 18–20 minutes.',
    'When the rice is tender but still has a little bite, stir the mushrooms back in.',
    'Off the heat, beat in butter and grated cheese until creamy. Season and rest for 2 minutes.'
  ],
  tfa: 'برنج ریزوتو رو نشورید؛ نشاسته‌ی روی دانه‌ها همون چیزیه که ریزوتو رو کرمی می‌کنه.',
  ten: 'Don’t wash risotto rice: the surface starch is what makes it creamy.'
};

STEPS.minestrone = {
  fa: [
    'اگر لوبیای خشک دارید، از شب قبل خیس کنید و جدا بپزید (۱۰ دقیقه‌ی اول با حرارت زیاد). لوبیای کنسروی را فقط آبکش کنید.',
    'پیاز و هویج را ریز خرد کنید و در کمی روغن زیتون روی حرارت متوسط ۸ دقیقه تفت دهید.',
    'کدو را مکعبی خرد کنید و ۳ دقیقه با بقیه تفت دهید.',
    'گوجه‌ی خرد شده و حدود ۵ لیوان آب یا آب‌سبزیجات اضافه کنید. نمک، فلفل و کمی آویشن یا ریحان خشک بزنید.',
    '۲۰ دقیقه روی حرارت ملایم بپزید.',
    'لوبیا و ماکارونی کوچک (یا اسپاگتی شکسته) را اضافه کنید و ۱۰ دقیقه دیگر بپزید تا ماکارونی نرم شود.',
    'با کمی روغن زیتون و پنیر رنده‌شده سرو کنید.'
  ],
  en: [
    'Soak dried beans overnight and cook them separately (boiling hard for the first 10 minutes). Canned beans just need rinsing.',
    'Dice the onion and carrot and soften in olive oil over medium heat for 8 minutes.',
    'Add the diced zucchini and cook 3 minutes.',
    'Add chopped tomatoes and about 5 cups of water or stock. Season with salt, pepper and a little dried thyme or basil.',
    'Simmer gently for 20 minutes.',
    'Add the beans and small pasta (or broken spaghetti) and cook 10 minutes more until tender.',
    'Serve with a drizzle of olive oil and grated cheese.'
  ],
  tfa: 'هر سبزی‌ای توی یخچال دارید می‌تونید اضافه کنید؛ مینسترونه برای تموم کردن ته‌مونده‌ی سبزی‌ها عالیه.',
  ten: 'Add whatever vegetables are in the fridge: minestrone is perfect for using up leftovers.'
};

STEPS.tacos = {
  fa: [
    'مرغ را نواری خرد کنید و با نمک، فلفل، یک قاشق چای‌خوری زیره، پاپریکا و آب نصف لیمو مزه‌دار کنید. ۱۵ دقیقه بماند.',
    'برای سالسا: گوجه، کمی پیاز و گشنیز را ریز خرد کنید و با آب لیمو و نمک مخلوط کنید.',
    'آووکادو را له کنید و با کمی آب لیمو و نمک مخلوط کنید.',
    'در تابه کمی روغن را روی حرارت زیاد داغ کنید و مرغ را ۶ تا ۸ دقیقه تفت دهید تا طلایی و کاملاً پخته شود.',
    'نان تورتیا را در تابه‌ی خشک از هر طرف ۳۰ ثانیه گرم کنید و زیر دستمال نگه دارید تا نرم بماند.',
    'در هر نان کمی مرغ، سالسا و آووکادو بگذارید و با برش لیمو سرو کنید.'
  ],
  en: [
    'Slice the chicken into strips and season with salt, pepper, 1 tsp cumin, paprika and the juice of half a lime. Leave 15 minutes.',
    'For salsa: finely chop tomato, a little onion and cilantro; mix with lime juice and salt.',
    'Mash the avocado with a little lime juice and salt.',
    'Heat a little oil over high heat and cook the chicken for 6–8 minutes until golden and cooked through.',
    'Warm the tortillas in a dry pan for 30 seconds a side and keep them under a towel so they stay soft.',
    'Fill each tortilla with chicken, salsa and avocado; serve with lime wedges.'
  ],
  tfa: 'مرغ رو روی حرارت زیاد و کم‌کم تفت بدید تا آب پس نده و برشته بشه.',
  ten: 'Cook the chicken over high heat in small batches so it browns instead of steaming.'
};

STEPS.burrito_bowl = {
  fa: [
    'برنج را بپزید. برای طعم مکزیکی، آخر کار کمی آب لیمو و گشنیز خرد شده به برنج بزنید.',
    'لوبیا سیاه (پخته یا کنسروی) را با کمی زیره، نمک و چند قاشق آب ۵ دقیقه گرم کنید.',
    'ذرت را در تابه‌ی داغ با کمی روغن ۳ تا ۴ دقیقه تفت دهید تا کمی برشته شود.',
    'فلفل دلمه‌ای را نواری خرد کنید و ۵ دقیقه تفت دهید.',
    'گوجه را ریز خرد کنید و با کمی پیاز، گشنیز، آب لیمو و نمک سالسا درست کنید.',
    'آووکادو را ورقه کنید.',
    'در کاسه برنج بریزید و لوبیا، ذرت، فلفل، سالسا و آووکادو را کنار هم رویش بچینید.'
  ],
  en: [
    'Cook the rice. For a Mexican touch, stir in lime juice and chopped cilantro at the end.',
    'Warm the black beans (cooked or canned) with a little cumin, salt and a few spoons of water for 5 minutes.',
    'Char the corn in a hot pan with a little oil for 3–4 minutes.',
    'Slice the pepper and cook for 5 minutes.',
    'Chop the tomato and mix with a little onion, cilantro, lime juice and salt for salsa.',
    'Slice the avocado.',
    'Fill bowls with rice and arrange the beans, corn, pepper, salsa and avocado on top.'
  ],
  tfa: 'همه‌چی رو جدا آماده کنید و توی ظرف بذارید؛ برای ناهار سرِ کار یا دانشگاه چند روز توی یخچال می‌مونه (آووکادو رو تازه اضافه کنید).',
  ten: 'Prep everything separately and it keeps for days as packed lunches; add the avocado fresh.'
};

STEPS.teriyaki = {
  fa: [
    'برنج را بپزید.',
    'سس تریاکی: سس سویا، عسل و زنجبیل رنده‌شده را با ۲ قاشق آب مخلوط کنید.',
    'روی سالمون را با دستمال خشک کنید و کمی نمک بزنید.',
    'در تابه کمی روغن را روی حرارت متوسط-زیاد داغ کنید و سالمون را از سمت پوست ۴ دقیقه سرخ کنید تا ترد شود.',
    'برگردانید و ۲ دقیقه دیگر بپزید.',
    'سس را در تابه بریزید و ۱ تا ۲ دقیقه بجوشانید و مرتب روی ماهی بریزید تا سس غلیظ و براق شود و ماهی را بپوشاند.',
    'بروکلی را ۳ تا ۴ دقیقه بخارپز کنید تا سبز روشن و کمی ترد بماند.',
    'سالمون را با برنج و بروکلی سرو کنید و سس باقی‌مانده را رویش بریزید.'
  ],
  en: [
    'Cook the rice.',
    'Teriyaki sauce: mix soy sauce, honey and grated ginger with 2 tbsp water.',
    'Pat the salmon dry and salt it lightly.',
    'Heat a little oil over medium-high heat and cook the salmon skin-side down for 4 minutes until crisp.',
    'Flip and cook 2 minutes more.',
    'Pour in the sauce and bubble for 1–2 minutes, spooning it over the fish until thick and glossy.',
    'Steam the broccoli for 3–4 minutes until bright green and still crisp.',
    'Serve the salmon with rice and broccoli, with the remaining sauce poured over.'
  ],
  tfa: 'عسل زود می‌سوزه؛ سس رو فقط آخر کار و برای یکی دو دقیقه اضافه کنید.',
  ten: 'Honey burns quickly, so add the sauce only at the end, for a minute or two.'
};

STEPS.oyakodon = {
  fa: [
    'برنج را بپزید (برنج ژاپنی یا برنج دانه‌کوتاه بهتر است).',
    'پیاز را نازک خلالی کنید. مرغ را تکه‌های کوچک خرد کنید.',
    'در تابه‌ی کوچک نصف لیوان آب، ۲ قاشق سس سویا و یک قاشق چای‌خوری شکر را جوش بیاورید.',
    'پیاز را اضافه کنید و ۳ دقیقه بپزید تا نرم شود.',
    'مرغ را اضافه کنید، درب را بگذارید و ۶ تا ۸ دقیقه روی حرارت متوسط بپزید تا کاملاً پخته شود.',
    'تخم‌مرغ‌ها را کمی هم بزنید (کامل مخلوط نکنید) و روی مرغ بریزید. درب را بگذارید و ۱ تا ۲ دقیقه بپزید تا تخم‌مرغ نیمه‌سفت شود.',
    'همه را با آب سس روی کاسه‌ی برنج بلغزانید و با پیازچه‌ی خرد شده سرو کنید.'
  ],
  en: [
    'Cook the rice (Japanese or short-grain is best).',
    'Thinly slice the onion and cut the chicken into small pieces.',
    'In a small pan, bring ½ cup water, 2 tbsp soy sauce and 1 tsp sugar to the boil.',
    'Add the onion and cook 3 minutes until soft.',
    'Add the chicken, cover and cook over medium heat for 6–8 minutes until cooked through.',
    'Lightly beat the eggs (don’t fully mix) and pour over. Cover for 1–2 minutes until just set.',
    'Slide everything with the sauce onto bowls of rice and top with spring onion.'
  ],
  tfa: 'اسمش یعنی «مادر و بچه» (مرغ و تخم‌مرغ). تخم‌مرغ رو زیاد نپزید؛ باید نرم و لطیف بمونه.',
  ten: 'The name means “parent and child” (chicken and egg). Don’t overcook the egg; it should stay soft and silky.'
};

STEPS.chana = {
  fa: [
    'نخود را از شب قبل خیس کنید و ۱ ساعت بپزید تا نرم شود (یا از نخود کنسروی استفاده کنید). برنج را بپزید.',
    'پیاز را ریز خرد کنید و در روغن روی حرارت متوسط ۱۰ دقیقه تفت دهید تا طلایی شود.',
    'سیر و زنجبیل رنده‌شده را اضافه کنید و ۱ دقیقه تفت دهید.',
    'ادویه‌ها را اضافه کنید: یک قاشق چای‌خوری زیره، گشنیز آسیاب‌شده، گرام ماسالا (یا ادویه کاری)، نصف قاشق زردچوبه و کمی پودر فلفل قرمز. ۳۰ ثانیه هم بزنید.',
    'گوجه‌ی خرد شده را اضافه کنید و ۸ تا ۱۰ دقیقه بپزید تا روغن از کنار سس جدا شود.',
    'نخود و یک لیوان آب را اضافه کنید، نمک بزنید و ۱۵ دقیقه بپزید. چند تا نخود را با پشت قاشق له کنید تا سس غلیظ شود.',
    'آب لیمو و گشنیز تازه را اضافه کنید و با برنج یا نان سرو کنید.'
  ],
  en: [
    'Soak chickpeas overnight and boil them for 1 hour until soft (or use canned). Cook the rice.',
    'Finely chop the onion and fry over medium heat for 10 minutes until golden.',
    'Add grated garlic and ginger and cook 1 minute.',
    'Add the spices: 1 tsp each cumin, ground coriander and garam masala (or curry powder), ½ tsp turmeric and a little chili powder. Stir 30 seconds.',
    'Add chopped tomatoes and cook 8–10 minutes until oil separates at the edges.',
    'Add the chickpeas and 1 cup water, salt, and simmer 15 minutes. Mash a few chickpeas to thicken the sauce.',
    'Finish with lemon juice and fresh cilantro; serve with rice or bread.'
  ],
  tfa: 'ادویه‌ها رو فقط ۳۰ ثانیه توی روغن تفت بدید تا عطرشون آزاد بشه؛ بیشتر بمونن تلخ می‌شن.',
  ten: 'Fry the spices in oil for just 30 seconds to release their aroma; longer and they turn bitter.'
};

STEPS.dal = {
  fa: [
    'عدس قرمز را چند بار بشویید تا آبش زلال شود.',
    'عدس را با ۳ برابر حجمش آب، نصف قاشق زردچوبه و کمی نمک بپزید. کفش را بگیرید و ۲۰ دقیقه روی حرارت ملایم بپزید تا کاملاً له و کرمی شود.',
    'جدا در تابه کمی روغن داغ کنید، یک قاشق چای‌خوری زیره بریزید و چند ثانیه صبر کنید تا جلز و ولز کند.',
    'پیاز ریز خرد شده را اضافه کنید و ۸ دقیقه تفت دهید تا طلایی شود. سیر را اضافه کنید و ۱ دقیقه تفت دهید.',
    'گوجه‌ی خرد شده را اضافه کنید و ۵ دقیقه بپزید.',
    'این مخلوط و اسفناج خرد شده را به عدس اضافه کنید و ۵ دقیقه دیگر بپزید تا اسفناج نرم شود.',
    'غلظتش را با آب جوش تنظیم کنید و با برنج یا نان سرو کنید.'
  ],
  en: [
    'Rinse the red lentils several times until the water runs clear.',
    'Cook them in 3 times their volume of water with ½ tsp turmeric and a little salt. Skim the foam and simmer 20 minutes until soft and creamy.',
    'Separately heat a little oil, add 1 tsp cumin seeds and let them sizzle for a few seconds.',
    'Add the finely chopped onion and fry 8 minutes until golden; add the garlic for 1 minute.',
    'Add chopped tomato and cook 5 minutes.',
    'Stir this and the chopped spinach into the lentils and cook 5 minutes until the spinach wilts.',
    'Adjust the thickness with boiling water and serve with rice or bread.'
  ],
  tfa: 'عدس قرمز نیازی به خیس کردن نداره و زود می‌پزه؛ یکی از سریع‌ترین غذاهای پرپروتئین گیاهیه.',
  ten: 'Red lentils need no soaking and cook fast: one of the quickest high-protein plant meals.'
};

STEPS.palak_paneer = {
  fa: [
    'اسفناج را بشویید و ۲ دقیقه در آب جوش بیندازید، بعد فوراً در آب یخ بریزید تا رنگش سبز بماند.',
    'اسفناج را آبکش کنید و با کمی آب در مخلوط‌کن صاف و یکدست کنید.',
    'پنیر را مکعبی خرد کنید و در کمی روغن از هر طرف طلایی کنید (اختیاری). کنار بگذارید.',
    'پیاز را ریز خرد کنید و در روغن ۸ دقیقه تفت دهید. سیر و کمی زنجبیل را اضافه کنید و ۱ دقیقه تفت دهید.',
    'یک قاشق چای‌خوری زیره، گشنیز آسیاب‌شده و گرام ماسالا اضافه کنید و ۳۰ ثانیه هم بزنید.',
    'اسفناج را اضافه کنید، نمک بزنید و ۵ دقیقه روی حرارت ملایم بپزید.',
    'خامه و پنیر را اضافه کنید و ۲ تا ۳ دقیقه دیگر گرم کنید. با برنج یا نان سرو کنید.'
  ],
  en: [
    'Wash the spinach and blanch it for 2 minutes, then plunge it into ice water so it stays green.',
    'Drain and blend with a little water until smooth.',
    'Cube the paneer and lightly brown it in a little oil (optional). Set aside.',
    'Finely chop the onion and fry 8 minutes; add garlic and a little ginger for 1 minute.',
    'Add 1 tsp each cumin, ground coriander and garam masala and stir 30 seconds.',
    'Add the spinach, salt, and simmer gently for 5 minutes.',
    'Stir in the cream and paneer and heat 2–3 minutes more. Serve with rice or bread.'
  ],
  tfa: 'آب یخ بعد از جوشوندن، رنگ سبز روشن اسفناج رو نگه می‌داره. پنیر پنیر هندیه؛ پنیر حلومی یا توفوی سفت هم جواب می‌ده.',
  ten: 'The ice bath keeps the spinach bright green. Halloumi or firm tofu can stand in for paneer.'
};

STEPS.tikka = {
  fa: [
    'مرغ را تکه‌تکه کنید و با ماست، کمی سیر و زنجبیل رنده‌شده، نمک، یک قاشق چای‌خوری گرام ماسالا و پاپریکا بخوابانید. حداقل ۱ ساعت (یا یک شب) در یخچال بماند.',
    'مرغ را در فر ۲۲۰ درجه یا زیر گریل ۱۲ تا ۱۵ دقیقه بپزید تا لبه‌هایش کمی برشته شود (یا در تابه‌ی داغ سرخ کنید).',
    'برای سس، پیاز را ریز خرد کنید و ۱۰ دقیقه در کمی کره یا روغن تفت دهید.',
    'بقیه‌ی سیر و زنجبیل را اضافه کنید و ۱ دقیقه تفت دهید. بعد یک قاشق گرام ماسالا، زیره و کمی فلفل قرمز را ۳۰ ثانیه تفت دهید.',
    'گوجه‌ی خرد شده یا پوره را اضافه کنید و ۱۰ دقیقه بپزید تا غلیظ شود. اگر دوست دارید با گوشکوب برقی صاف کنید.',
    'خامه را اضافه کنید، نمک بزنید و مرغ را در سس بریزید. ۵ دقیقه روی حرارت ملایم بپزید.',
    'با برنج یا نان سرو کنید.'
  ],
  en: [
    'Cut the chicken into pieces and marinate in yogurt, a little grated garlic and ginger, salt, 1 tsp garam masala and paprika for at least 1 hour (or overnight).',
    'Cook under the grill or in a 220 °C oven for 12–15 minutes until charred at the edges (or pan-fry in a hot pan).',
    'For the sauce, finely chop the onion and cook 10 minutes in a little butter or oil.',
    'Add the rest of the garlic and ginger for 1 minute, then 1 tsp garam masala, cumin and a little chili for 30 seconds.',
    'Add chopped or puréed tomatoes and simmer 10 minutes until thick. Blend smooth if you like.',
    'Stir in the cream, season, add the chicken and simmer gently for 5 minutes.',
    'Serve with rice or bread.'
  ],
  tfa: 'برشته کردن مرغ قبل از ریختن توی سس، طعم دودی رستورانی بهش می‌ده.',
  ten: 'Charring the chicken before it goes into the sauce gives the restaurant-style smoky taste.'
};

STEPS.green_curry = {
  fa: [
    'برنج را بپزید (برنج یاسمین بهترین است).',
    'مرغ را نواری خرد کنید. لوبیا سبز را ۳ سانتی و فلفل را نواری خرد کنید.',
    'قسمت غلیظ بالای شیر نارگیل را در قابلمه بریزید و ۲ دقیقه بجوشانید تا کمی روغن پس بدهد.',
    'خمیر کاری سبز را اضافه کنید و ۱ تا ۲ دقیقه هم بزنید تا عطرش بلند شود.',
    'مرغ را اضافه کنید و ۳ دقیقه بپزید.',
    'بقیه‌ی شیر نارگیل و نصف لیوان آب را اضافه کنید و جوش بیاورید. لوبیا سبز و فلفل را اضافه کنید و ۸ تا ۱۰ دقیقه بپزید تا مرغ پخته شود.',
    'با کمی سس ماهی (یا نمک) و یک قاشق چای‌خوری شکر مزه را تنظیم کنید. با ریحان تازه و برنج سرو کنید.'
  ],
  en: [
    'Cook the rice (jasmine is best).',
    'Slice the chicken; cut the green beans into 3 cm pieces and the pepper into strips.',
    'Boil the thick top part of the coconut milk for 2 minutes until it splits a little.',
    'Add the green curry paste and stir 1–2 minutes until fragrant.',
    'Add the chicken and cook 3 minutes.',
    'Add the rest of the coconut milk and ½ cup water, bring to the boil, add beans and pepper and simmer 8–10 minutes until the chicken is cooked.',
    'Season with a little fish sauce (or salt) and 1 tsp sugar. Serve with fresh basil and rice.'
  ],
  tfa: 'تندی خمیر کاری برندها فرق داره؛ اول کم بریزید و مزه کنید.',
  ten: 'Curry pastes vary in heat by brand; start with less and taste.'
};

STEPS.pad_thai = {
  fa: [
    'رشته‌ی برنج را طبق دستور بسته ۲۰ تا ۳۰ دقیقه در آب ولرم خیس کنید تا نرم ولی هنوز کمی سفت باشد. آبکش کنید.',
    'سس: ۲ قاشق سس ماهی، ۱ قاشق شکر قهوه‌ای و آب نصف لیمو (یا تمر هندی) را مخلوط کنید.',
    'بادام‌زمینی را در تابه‌ی خشک بو دهید و درشت خرد کنید.',
    'تابه یا ووک را روی حرارت زیاد داغ کنید، کمی روغن بریزید و میگو را ۲ دقیقه تفت دهید تا صورتی شود. کنار بگذارید.',
    'تخم‌مرغ را در تابه بشکنید و هم بزنید تا نیمه‌سفت شود.',
    'رشته و سس را اضافه کنید و ۲ تا ۳ دقیقه مرتب هم بزنید تا سس جذب شود.',
    'میگو، جوانه‌ی ماش و پیازچه را برگردانید و ۱ دقیقه هم بزنید.',
    'با بادام‌زمینی، برش لیمو و کمی پودر فلفل قرمز سرو کنید.'
  ],
  en: [
    'Soak the rice noodles in warm water for 20–30 minutes (as the packet says) until soft but still firm. Drain.',
    'Sauce: mix 2 tbsp fish sauce, 1 tbsp brown sugar and the juice of half a lime (or tamarind).',
    'Toast the peanuts in a dry pan and chop roughly.',
    'Heat a wok over high heat, add a little oil and cook the shrimp for 2 minutes until pink. Set aside.',
    'Crack the egg into the wok and scramble until half set.',
    'Add the noodles and sauce and toss for 2–3 minutes until absorbed.',
    'Return the shrimp with bean sprouts and spring onion and toss 1 minute.',
    'Serve with peanuts, lime wedges and a little chili flakes.'
  ],
  tfa: 'رشته رو توی آب جوش نذارید؛ توی ووک بیش از حد نرم و چسبناک می‌شه.',
  ten: 'Don’t soak the noodles in boiling water or they turn soft and sticky in the wok.'
};

STEPS.fried_rice = {
  fa: [
    'از برنج پخته‌ی دیروز (سرد شده در یخچال) استفاده کنید. برنج تازه خمیری می‌شود.',
    'پیاز و هویج را ریز خرد کنید. نخودفرنگی منجمد را از قبل بیرون بگذارید.',
    'ووک یا تابه‌ی بزرگ را روی حرارت زیاد خیلی داغ کنید و کمی روغن بریزید.',
    'تخم‌مرغ‌ها را هم بزنید، در تابه بریزید و ۳۰ ثانیه هم بزنید تا نیمه‌سفت شود. کنار بگذارید.',
    'پیاز و هویج را ۳ دقیقه تفت دهید، نخودفرنگی را اضافه کنید و ۱ دقیقه دیگر تفت دهید.',
    'برنج را اضافه کنید، گلوله‌ها را باز کنید و ۳ تا ۴ دقیقه مرتب هم بزنید تا داغ و کمی برشته شود.',
    'سس سویا را دور تابه بریزید، تخم‌مرغ را برگردانید و هم بزنید. با پیازچه سرو کنید.'
  ],
  en: [
    'Use day-old rice that has been chilled: fresh rice turns mushy.',
    'Finely chop the onion and carrot; thaw the frozen peas.',
    'Get a wok or large pan very hot over high heat and add a little oil.',
    'Beat the eggs, scramble them for 30 seconds until half set and set aside.',
    'Fry the onion and carrot for 3 minutes, then the peas for 1 minute.',
    'Add the rice, break up the clumps and toss for 3–4 minutes until hot and slightly toasted.',
    'Drizzle soy sauce around the pan, return the egg and toss. Serve with spring onion.'
  ],
  tfa: 'بهترین راه استفاده از برنج اضافه‌ی دیشبه. برنج پخته رو حداکثر یک روز توی یخچال نگه دارید.',
  ten: 'The best use for last night’s leftover rice. Keep cooked rice in the fridge for no more than a day.'
};

STEPS.tofu_broccoli = {
  fa: [
    'برنج را بپزید.',
    'توفو را ۱۵ دقیقه بین دو دستمال زیر یک بشقاب سنگین بگذارید تا آبش گرفته شود، بعد مکعبی خرد کنید.',
    'سس: ۳ قاشق سس سویا، ۱ قاشق عسل یا شکر، کمی زنجبیل و سیر رنده‌شده و یک قاشق چای‌خوری نشاسته را با ۴ قاشق آب مخلوط کنید.',
    'تابه را روی حرارت زیاد داغ کنید، کمی روغن بریزید و توفو را ۶ تا ۸ دقیقه سرخ کنید تا همه‌ی طرف‌هایش طلایی و ترد شود. کنار بگذارید.',
    'بروکلی را گل‌گل کنید و با ۲ قاشق آب در تابه بریزید، درب را بگذارید و ۳ دقیقه بپزید.',
    'توفو را برگردانید، سس را هم بزنید و اضافه کنید و ۱ تا ۲ دقیقه هم بزنید تا سس غلیظ و براق شود.',
    'با برنج و کمی کنجد سرو کنید.'
  ],
  en: [
    'Cook the rice.',
    'Press the tofu between towels under a heavy plate for 15 minutes, then cube it.',
    'Sauce: mix 3 tbsp soy sauce, 1 tbsp honey or sugar, a little grated ginger and garlic and 1 tsp cornflour with 4 tbsp water.',
    'Heat a pan over high heat, add a little oil and fry the tofu for 6–8 minutes until golden and crisp on all sides. Set aside.',
    'Add the broccoli florets with 2 tbsp water, cover and cook 3 minutes.',
    'Return the tofu, stir the sauce and pour it in; toss 1–2 minutes until thick and glossy.',
    'Serve with rice and a sprinkle of sesame.'
  ],
  tfa: 'گرفتن آب توفو مهم‌ترین قدمه؛ وگرنه ترد نمی‌شه و سس رو هم جذب نمی‌کنه.',
  ten: 'Pressing the tofu is the key step; otherwise it won’t crisp or soak up the sauce.'
};

STEPS.kung_pao = {
  fa: [
    'برنج را بپزید.',
    'مرغ را مکعبی خرد کنید و با یک قاشق سس سویا و یک قاشق چای‌خوری نشاسته مخلوط کنید. ۱۰ دقیقه بماند.',
    'سس: ۲ قاشق سس سویا، ۱ قاشق سرکه، ۱ قاشق شکر و یک قاشق چای‌خوری نشاسته را با ۳ قاشق آب مخلوط کنید.',
    'بادام‌زمینی را در تابه‌ی خشک بو دهید و کنار بگذارید.',
    'تابه را روی حرارت زیاد داغ کنید، کمی روغن بریزید و فلفل تند خشک را ۲۰ ثانیه تفت دهید (مراقب باشید نسوزد).',
    'مرغ را اضافه کنید و ۵ دقیقه تفت دهید تا پخته و طلایی شود. فلفل دلمه‌ای خرد شده را اضافه کنید و ۲ دقیقه تفت دهید.',
    'سس را اضافه کنید و ۱ دقیقه هم بزنید تا غلیظ شود. بادام‌زمینی و پیازچه را اضافه کنید و با برنج سرو کنید.'
  ],
  en: [
    'Cook the rice.',
    'Cube the chicken and mix with 1 tbsp soy sauce and 1 tsp cornflour. Leave 10 minutes.',
    'Sauce: mix 2 tbsp soy sauce, 1 tbsp vinegar, 1 tbsp sugar and 1 tsp cornflour with 3 tbsp water.',
    'Toast the peanuts in a dry pan and set aside.',
    'Heat a wok over high heat, add oil and fry the dried chilies for 20 seconds (don’t let them burn).',
    'Add the chicken and stir-fry 5 minutes until cooked and golden; add the chopped pepper for 2 minutes.',
    'Pour in the sauce and toss 1 minute until thick. Add the peanuts and spring onion and serve with rice.'
  ],
  tfa: 'برای بچه‌ها یا کسایی که تند دوست ندارن، فلفل تند رو حذف کنید؛ طعم اصلیش از سس ترش‌وشیرینه.',
  ten: 'For children or anyone who dislikes heat, leave out the chilies; the main flavour comes from the sweet-sour sauce.'
};

STEPS.menemen = {
  fa: [
    'پیاز را ریز خرد کنید و فلفل دلمه‌ای (ترجیحاً فلفل سبز ترکی) را نواری خرد کنید.',
    'در تابه کمی روغن زیتون یا کره روی حرارت متوسط بریزید و پیاز و فلفل را ۵ تا ۶ دقیقه تفت دهید تا نرم شوند.',
    'گوجه‌ها را رنده یا ریز خرد کنید، اضافه کنید و ۸ تا ۱۰ دقیقه بپزید تا آبش کم و سس غلیظ شود. نمک، فلفل و کمی پول‌بیبر (فلفل قرمز ترکی) بزنید.',
    'تخم‌مرغ‌ها را روی سس بشکنید.',
    'آرام و فقط چند بار هم بزنید تا تخم‌مرغ رگه‌رگه با سس قاطی و نرم و کرمی بپزد (۲ تا ۳ دقیقه). زیاد نپزید.',
    'فوراً در همان تابه با نان تازه سرو کنید.'
  ],
  en: [
    'Finely chop the onion and slice the pepper (Turkish green pepper if you can).',
    'Soften the onion and pepper in a little olive oil or butter over medium heat for 5–6 minutes.',
    'Grate or chop the tomatoes, add them and cook 8–10 minutes until thick. Season with salt, pepper and a little pul biber (Turkish chili flakes).',
    'Crack the eggs onto the sauce.',
    'Stir gently a few times only, so the egg streaks through and stays soft and creamy (2–3 minutes). Don’t overcook.',
    'Serve straight from the pan with fresh bread.'
  ],
  tfa: 'ترک‌ها سر اینکه منمن پیاز داره یا نه بحث دارن! هر دو مدلش خوشمزه‌ست.',
  ten: 'Turks argue over whether menemen should have onion; both versions are delicious.'
};

STEPS.mercimek = {
  fa: [
    'عدس قرمز را چند بار بشویید.',
    'پیاز و هویج را خرد کنید و در کمی روغن یا کره ۵ دقیقه تفت دهید. یک قاشق رب گوجه یا فلفل (اختیاری) اضافه کنید و ۱ دقیقه تفت دهید.',
    'عدس و ۵ برابر حجمش آب یا آب‌مرغ را اضافه کنید. یک قاشق چای‌خوری زیره، نمک و فلفل بزنید.',
    'جوش که آمد، کفش را بگیرید و ۲۰ تا ۲۵ دقیقه روی حرارت ملایم بپزید تا عدس و هویج کاملاً نرم شوند.',
    'با گوشکوب برقی کاملاً صاف و یکدست کنید. اگر غلیظ بود، آب جوش اضافه کنید.',
    'برای روغن روی سوپ: کمی کره را آب کنید و نعناع خشک و پول‌بیبر را چند ثانیه در آن تفت دهید.',
    'سوپ را بکشید، روغن نعناع را رویش بریزید و با برش لیمو سرو کنید.'
  ],
  en: [
    'Rinse the red lentils several times.',
    'Chop the onion and carrot and soften in a little oil or butter for 5 minutes. Add 1 tbsp tomato or pepper paste (optional) for 1 minute.',
    'Add the lentils and 5 times their volume of water or stock, 1 tsp cumin, salt and pepper.',
    'Bring to the boil, skim, and simmer 20–25 minutes until the lentils and carrot are very soft.',
    'Blend until completely smooth; thin with boiling water if needed.',
    'For the topping, melt a little butter and sizzle dried mint and chili flakes in it for a few seconds.',
    'Serve with the minty butter drizzled over and lemon wedges.'
  ],
  tfa: 'آب لیمو رو حتماً سر سفره اضافه کنید؛ همین طعم سوپ رو کامل می‌کنه و جذب آهن عدس رو هم بیشتر می‌کنه.',
  ten: 'Always squeeze lemon over at the table: it brightens the soup and helps you absorb the lentils’ iron.'
};

STEPS.imam_bayildi = {
  fa: [
    'بادمجان‌ها را به صورت راه‌راه پوست بگیرید (یک نوار پوست، یک نوار بدون پوست) و ۲۰ دقیقه در آب نمک بگذارید تا تلخی‌اش برود. خشک کنید.',
    'بادمجان‌ها را کامل در روغن زیتون روی حرارت متوسط ۸ تا ۱۰ دقیقه بچرخانید تا همه‌ی طرف‌ها طلایی و کمی نرم شوند (یا در فر ۲۰۰ درجه ۲۰ دقیقه کباب کنید).',
    'پیاز را خلالی و سیر را ورقه‌ای خرد کنید و در روغن زیتون ۱۰ دقیقه روی حرارت ملایم تفت دهید تا نرم و شیرین شوند.',
    'گوجه‌ی خرد شده، جعفری خرد شده، نمک، فلفل و یک قاشق چای‌خوری شکر را اضافه کنید و ۵ دقیقه بپزید.',
    'وسط هر بادمجان را از طول شکاف دهید (تا ته نبرید) و با قاشق باز کنید.',
    'مایه را داخل بادمجان‌ها پر کنید و در ظرف فر بچینید. نصف لیوان آب و کمی روغن زیتون در ظرف بریزید.',
    'روی ظرف را بپوشانید و در فر ۱۸۰ درجه ۳۰ دقیقه بپزید تا کاملاً نرم شود.',
    'گرم یا در دمای اتاق با جعفری تازه و نان یا برنج سرو کنید.'
  ],
  en: [
    'Peel the eggplants in stripes and soak in salted water for 20 minutes to remove bitterness. Pat dry.',
    'Fry them whole in olive oil over medium heat, turning, for 8–10 minutes until golden and slightly soft (or roast at 200 °C for 20 minutes).',
    'Slice the onion and garlic and cook gently in olive oil for 10 minutes until soft and sweet.',
    'Add chopped tomato, chopped parsley, salt, pepper and 1 tsp sugar and cook 5 minutes.',
    'Slit each eggplant lengthwise (not all the way through) and open it up with a spoon.',
    'Stuff with the filling and place in a baking dish with ½ cup water and a drizzle of olive oil.',
    'Cover and bake at 180 °C for 30 minutes until meltingly soft.',
    'Serve warm or at room temperature with parsley and bread or rice.'
  ],
  tfa: 'اسمش یعنی «امام از حال رفت»؛ می‌گن از خوشمزگی! فرداش که طعم‌ها جا بیفته خوشمزه‌تره.',
  ten: 'The name means “the imam fainted”, supposedly from delight. Even better the next day.'
};

STEPS.tabbouleh = {
  fa: [
    'بلغور ریز را با آب جوش (هم‌حجمش) بپوشانید، درب ظرف را بگذارید و ۱۵ دقیقه بگذارید تا نرم شود. با چنگال باز کنید و بگذارید خنک شود.',
    'نخود پخته (یا کنسروی آبکش‌شده) را آماده کنید.',
    'جعفری و نعناع تازه را بشویید و کاملاً خشک کنید، بعد با چاقوی تیز خیلی ریز خرد کنید (در مخلوط‌کن له می‌شود).',
    'گوجه و خیار را ریز مکعبی خرد کنید.',
    'سس: آب لیمو، روغن زیتون، نمک و فلفل را هم بزنید.',
    'همه را در کاسه‌ی بزرگ مخلوط کنید و سس را اضافه کنید.',
    '۱۰ دقیقه بگذارید طعم‌ها جا بیفتد و سرد سرو کنید.'
  ],
  en: [
    'Cover the fine bulgur with an equal volume of boiling water, cover and leave 15 minutes. Fluff with a fork and cool.',
    'Have the cooked (or drained canned) chickpeas ready.',
    'Wash and dry the parsley and mint completely, then chop very finely with a sharp knife (a blender bruises them).',
    'Dice the tomato and cucumber finely.',
    'Dressing: whisk lemon juice, olive oil, salt and pepper.',
    'Mix everything in a big bowl with the dressing.',
    'Leave 10 minutes for the flavours to blend and serve cold.'
  ],
  tfa: 'تبوله‌ی اصل لبنانی بیشتر سبزیه تا بلغور؛ جعفری فراوون بریزید.',
  ten: 'Real Lebanese tabbouleh is mostly herbs, not bulgur: be generous with the parsley.'
};

STEPS.lemon_chicken = {
  fa: [
    'فر را روی ۲۰۰ درجه روشن کنید.',
    'سیب‌زمینی را پوست بگیرید و قاچ‌های درشت خرد کنید.',
    'آب لیمو، روغن زیتون، سیر رنده‌شده، یک قاشق پونه‌ی کوهی یا آویشن خشک، نمک و فلفل را مخلوط کنید.',
    'مرغ (ران یا سینه با استخوان) و سیب‌زمینی را در این سس بغلتانید و در سینی فر پهن کنید.',
    'یک لیوان آب یا آب‌مرغ در کف سینی بریزید.',
    'بدون پوشش ۵۰ تا ۶۰ دقیقه بپزید و وسط کار یک بار سیب‌زمینی‌ها را برگردانید. اگر سینی خشک شد کمی آب اضافه کنید.',
    'وقتی مرغ طلایی و کاملاً پخته شد و سیب‌زمینی‌ها نرم و لبه‌هایشان ترد شد، با برش لیمو سرو کنید.'
  ],
  en: [
    'Heat the oven to 200 °C.',
    'Peel the potatoes and cut them into thick wedges.',
    'Mix lemon juice, olive oil, grated garlic, 1 tbsp dried oregano or thyme, salt and pepper.',
    'Toss the chicken (bone-in thighs or breasts) and potatoes in it and spread in a roasting tin.',
    'Pour 1 cup of water or stock into the tin.',
    'Roast uncovered for 50–60 minutes, turning the potatoes once. Add a splash of water if the tin dries out.',
    'When the chicken is golden and cooked through and the potatoes soft with crisp edges, serve with lemon wedges.'
  ],
  tfa: 'سیب‌زمینی‌ها آب لیمویی مرغ رو جذب می‌کنن؛ برای همین آب کف سینی خیلی مهمه.',
  ten: 'The potatoes soak up the lemony juices, which is why the liquid in the tin matters.'
};

STEPS.tortilla_es = {
  fa: [
    'سیب‌زمینی را پوست بگیرید و ورقه‌های نازک (۳ میلی‌متر) خرد کنید. پیاز را خلالی نازک کنید.',
    'در تابه‌ی نچسب روغن زیتون نسبتاً زیاد روی حرارت ملایم بریزید و سیب‌زمینی و پیاز را با کمی نمک ۲۰ دقیقه آرام بپزید تا نرم شوند ولی رنگ نگیرند.',
    'سیب‌زمینی و پیاز را آبکش کنید (روغن را برای بعد نگه دارید).',
    'تخم‌مرغ‌ها را با نمک در کاسه‌ی بزرگ هم بزنید، سیب‌زمینی گرم را اضافه کنید و ۱۰ دقیقه بگذارید بماند.',
    'یک قاشق از روغن را در تابه داغ کنید، مایه را بریزید و روی حرارت متوسط-ملایم ۵ تا ۶ دقیقه بپزید تا لبه‌ها ببندد.',
    'یک بشقاب بزرگ روی تابه بگذارید و با احتیاط برگردانید، بعد تورتیا را به تابه برگردانید و ۳ تا ۴ دقیقه دیگر بپزید.',
    'گرم یا در دمای اتاق، برش‌زده سرو کنید.'
  ],
  en: [
    'Peel the potatoes and slice thinly (3 mm). Thinly slice the onion.',
    'Cook them gently in plenty of olive oil in a non-stick pan with a little salt for 20 minutes until soft but not coloured.',
    'Drain the potatoes and onion (keep the oil).',
    'Beat the eggs with salt in a large bowl, stir in the warm potatoes and leave 10 minutes.',
    'Heat a spoon of the oil, pour in the mixture and cook over medium-low for 5–6 minutes until the edges set.',
    'Put a large plate over the pan, flip carefully, slide the tortilla back and cook 3–4 minutes more.',
    'Serve warm or at room temperature, in wedges.'
  ],
  tfa: 'خوابوندن سیب‌زمینی توی تخم‌مرغ (مرحله‌ی ۴) رازِ تورتیای نرم و آبداره.',
  ten: 'Resting the potatoes in the egg (step 4) is the secret to a soft, juicy tortilla.'
};

STEPS.paella = {
  fa: [
    'زعفران را در ۴ برابر حجم برنج آب‌مرغ داغ دم کنید.',
    'در تابه‌ی پهن و بزرگ روغن زیتون بریزید و مرغ تکه‌شده را با نمک ۸ دقیقه سرخ کنید تا طلایی شود.',
    'فلفل دلمه‌ای نواری را اضافه کنید و ۴ دقیقه تفت دهید. گوجه‌ی رنده‌شده و یک قاشق چای‌خوری پاپریکا را اضافه کنید و ۵ دقیقه بپزید.',
    'برنج (نشسته، ترجیحاً دانه‌گرد) را پخش کنید و ۱ دقیقه هم بزنید.',
    'آب‌مرغ زعفرانی را بریزید، نمک بزنید و یک بار هم بزنید. از اینجا به بعد دیگر هم نزنید.',
    '۱۰ دقیقه روی حرارت متوسط بپزید. نخودفرنگی و میگو را روی برنج بچینید و ۸ تا ۱۰ دقیقه دیگر روی حرارت ملایم بپزید تا آب کشیده شود.',
    'آخر کار ۱ دقیقه حرارت را زیاد کنید تا ته برنج کمی برشته شود (سوکارات). ۵ دقیقه با دستمال بپوشانید و با لیمو سرو کنید.'
  ],
  en: [
    'Steep the saffron in hot stock (4 times the volume of the rice).',
    'Heat olive oil in a wide pan and fry the salted chicken pieces for 8 minutes until golden.',
    'Add the sliced pepper for 4 minutes, then grated tomato and 1 tsp paprika for 5 minutes.',
    'Spread in the rice (unwashed, short-grain ideally) and stir 1 minute.',
    'Pour in the saffron stock, salt, and stir once. From now on, don’t stir.',
    'Cook 10 minutes on medium. Scatter the peas and shrimp on top and cook 8–10 minutes on low until the liquid is absorbed.',
    'Turn the heat up for 1 minute to crisp the bottom (socarrat). Cover with a towel for 5 minutes and serve with lemon.'
  ],
  tfa: 'پائیا رو هم نزنید! ته‌دیگ پائیا (سوکارات) مثل ته‌دیگ ما بهترین قسمتشه.',
  ten: 'Never stir paella! The crispy bottom (socarrat), like Persian tahdig, is the best part.'
};

STEPS.tagine = {
  fa: [
    'پیاز را خلالی خرد کنید و در روغن زیتون روی حرارت متوسط ۸ دقیقه تفت دهید.',
    'ادویه‌ها را اضافه کنید: یک قاشق چای‌خوری زیره، دارچین، زنجبیل و زردچوبه و کمی فلفل. ۳۰ ثانیه تفت دهید.',
    'هویج را حلقه‌ای درشت خرد کنید، اضافه کنید و ۳ دقیقه تفت دهید.',
    'گوجه‌ی خرد شده و ۲ لیوان آب یا آب‌سبزیجات اضافه کنید. نمک بزنید.',
    'درب را بگذارید و ۱۵ دقیقه روی حرارت ملایم بپزید.',
    'کدو (درشت خرد شده) و نخود پخته را اضافه کنید و ۱۵ دقیقه دیگر بپزید تا سبزی‌ها نرم شوند ولی له نشوند.',
    'اگر دوست دارید کمی کشمش یا زردآلوی خشک هم اضافه کنید. با گشنیز تازه و کوسکوس، برنج یا نان سرو کنید.'
  ],
  en: [
    'Slice the onion and soften in olive oil over medium heat for 8 minutes.',
    'Add the spices: 1 tsp each cumin, cinnamon, ginger and turmeric, plus a little pepper. Fry 30 seconds.',
    'Cut the carrots into thick rounds and cook 3 minutes.',
    'Add chopped tomatoes and 2 cups water or stock; season.',
    'Cover and simmer gently for 15 minutes.',
    'Add the zucchini (in big chunks) and cooked chickpeas and simmer 15 minutes more until tender but not mushy.',
    'Add a few raisins or dried apricots if you like. Serve with cilantro and couscous, rice or bread.'
  ],
  tfa: 'تاجین اسم ظرف سفالی مراکشیه، ولی توی قابلمه‌ی معمولی با درب هم عالی می‌شه.',
  ten: 'A tagine is the Moroccan clay pot, but a normal lidded pot works just as well.'
};

STEPS.ratatouille = {
  fa: [
    'بادمجان، کدو و فلفل دلمه‌ای را مکعبی ۲ سانتی خرد کنید. پیاز را خلالی و گوجه را درشت خرد کنید.',
    'هر سبزی را جدا در تابه با کمی روغن زیتون روی حرارت متوسط-زیاد تفت دهید تا کمی طلایی شود: بادمجان ۸ دقیقه، کدو ۵ دقیقه، فلفل ۵ دقیقه. کنار بگذارید.',
    'پیاز را در قابلمه با روغن زیتون ۸ دقیقه تفت دهید و ۲ حبه سیر خرد شده را اضافه کنید.',
    'گوجه، آویشن و برگ بو را اضافه کنید و ۱۰ دقیقه بپزید تا سس شود.',
    'همه‌ی سبزی‌ها را برگردانید، نمک و فلفل بزنید و درب را بگذارید.',
    '۲۰ تا ۳۰ دقیقه روی حرارت ملایم بپزید تا همه نرم شوند ولی شکلشان بماند.',
    'با ریحان تازه و نان، برنج یا پاستا سرو کنید. سرد هم خوشمزه است.'
  ],
  en: [
    'Cut the eggplant, zucchini and pepper into 2 cm cubes. Slice the onion and roughly chop the tomatoes.',
    'Fry each vegetable separately in a little olive oil over medium-high heat until lightly golden: eggplant 8 minutes, zucchini 5, pepper 5. Set aside.',
    'Cook the onion in olive oil for 8 minutes; add 2 chopped garlic cloves.',
    'Add the tomatoes, thyme and a bay leaf and cook 10 minutes into a sauce.',
    'Return all the vegetables, season and cover.',
    'Simmer gently for 20–30 minutes until soft but still holding their shape.',
    'Serve with fresh basil and bread, rice or pasta. Also good cold.'
  ],
  tfa: 'سرخ کردن جدای هر سبزی کمی وقت می‌بره، ولی باعث می‌شه هر کدوم طعم خودش رو داشته باشه و راتاتویی آبکی نشه.',
  ten: 'Frying each vegetable separately takes time, but each keeps its own taste and the dish doesn’t turn watery.'
};

STEPS.bibimbap = {
  fa: [
    'برنج را بپزید (برنج دانه‌کوتاه بهتر است).',
    'گوشت چرخ‌کرده را با سس سویا، کمی شکر، سیر رنده‌شده و کمی روغن کنجد مزه‌دار کنید و در تابه ۵ تا ۶ دقیقه تفت دهید تا پخته شود.',
    'اسفناج را ۳۰ ثانیه در آب جوش بیندازید، آبش را بگیرید و با کمی نمک، روغن کنجد و کنجد مخلوط کنید.',
    'هویج را خلالی نازک کنید و ۲ دقیقه با کمی روغن تفت دهید. قارچ را ورقه‌ای کنید و ۴ دقیقه تفت دهید.',
    'یک تخم‌مرغ نیمرو برای هر نفر درست کنید (زرده نرم بماند).',
    'برنج را در کاسه بریزید و گوشت، اسفناج، هویج و قارچ را جدا جدا دورتادور رویش بچینید. تخم‌مرغ را وسط بگذارید.',
    'با سس گوچوجانگ (فلفل کره‌ای) یا کمی سس سویا و کنجد سرو کنید. سر سفره همه را با هم هم بزنید.'
  ],
  en: [
    'Cook the rice (short-grain is best).',
    'Season the mince with soy sauce, a little sugar, grated garlic and sesame oil; fry 5–6 minutes until cooked.',
    'Blanch the spinach for 30 seconds, squeeze dry and toss with salt, sesame oil and sesame seeds.',
    'Cut the carrot into thin matchsticks and fry 2 minutes; slice and fry the mushrooms for 4 minutes.',
    'Fry an egg per person, keeping the yolk runny.',
    'Put rice in bowls and arrange the beef, spinach, carrot and mushrooms in sections on top, with the egg in the middle.',
    'Serve with gochujang (Korean chili paste) or soy sauce and sesame. Mix everything together at the table.'
  ],
  tfa: 'بیبیمباپ یعنی «برنج مخلوط»؛ هر سبزی‌ای توی یخچال دارید می‌تونید اضافه کنید.',
  ten: 'Bibimbap means “mixed rice”: use any vegetables you have in the fridge.'
};

STEPS.shakshuka = {
  fa: [
    'پیاز و فلفل دلمه‌ای را خرد کنید و در تابه‌ی پهن با روغن زیتون ۶ تا ۸ دقیقه تفت دهید.',
    'سیر را اضافه کنید و ۱ دقیقه تفت دهید. یک قاشق چای‌خوری زیره، پاپریکا و کمی فلفل قرمز اضافه کنید و ۳۰ ثانیه هم بزنید.',
    'گوجه‌ی خرد شده یا کنسروی را اضافه کنید، نمک بزنید و ۱۰ تا ۱۵ دقیقه بپزید تا سس غلیظ شود.',
    'با پشت قاشق چند گودی در سس درست کنید و در هر گودی یک تخم‌مرغ بشکنید.',
    'درب را بگذارید و روی حرارت ملایم ۵ تا ۸ دقیقه بپزید تا سفیده ببندد و زرده هنوز نرم باشد.',
    'با جعفری یا گشنیز و کمی پنیر فتا (اختیاری) تزئین کنید و با نان سرو کنید.'
  ],
  en: [
    'Chop the onion and pepper and cook in olive oil in a wide pan for 6–8 minutes.',
    'Add garlic for 1 minute, then 1 tsp each cumin and paprika and a little chili for 30 seconds.',
    'Add chopped or canned tomatoes, salt and simmer 10–15 minutes until thick.',
    'Make hollows in the sauce with a spoon and crack an egg into each.',
    'Cover and cook on low for 5–8 minutes until the whites set and the yolks are still soft.',
    'Top with parsley or cilantro and a little feta (optional); serve with bread.'
  ],
  tfa: 'برای کسایی که بارداری یا بچه‌ی کوچیک دارن، تخم‌مرغ رو کامل بپزید تا زرده سفت بشه.',
  ten: 'For pregnancy or small children, cook until the yolks are fully set.'
};

STEPS.salmon_bowl = {
  fa: [
    'کینوا را در صافی ریز زیر آب بشویید (پوسته‌اش تلخ است).',
    'کینوا را با ۲ برابر حجمش آب و کمی نمک جوش بیاورید، درب را بگذارید و ۱۵ دقیقه روی حرارت ملایم بپزید. ۵ دقیقه دم بکشد و با چنگال باز کنید.',
    'سالمون را با نمک، فلفل و کمی آب لیمو مزه‌دار کنید.',
    'در تابه یا فر ۲۰۰ درجه ۸ تا ۱۲ دقیقه بپزید تا گوشتش به‌راحتی ورقه شود.',
    'خیار و آووکادو را ورقه‌ای خرد کنید. اسفناج تازه را بشویید.',
    'سس: آب لیمو، روغن زیتون، نمک و کمی عسل یا خردل را هم بزنید.',
    'در کاسه کینوا بریزید، اسفناج، خیار، آووکادو و سالمون را رویش بچینید و سس را بریزید.'
  ],
  en: [
    'Rinse the quinoa in a fine sieve (its coating is bitter).',
    'Bring it to the boil with twice its volume of water and a pinch of salt; cover and simmer 15 minutes, rest 5 minutes and fluff.',
    'Season the salmon with salt, pepper and a little lemon juice.',
    'Pan-fry or bake at 200 °C for 8–12 minutes until it flakes easily.',
    'Slice the cucumber and avocado; wash the spinach.',
    'Dressing: whisk lemon juice, olive oil, salt and a little honey or mustard.',
    'Fill bowls with quinoa, top with spinach, cucumber, avocado and salmon, and drizzle with dressing.'
  ],
  tfa: 'یکی از کامل‌ترین وعده‌ها از نظر امگا ۳ و فیبره؛ برای ناهار سرِ کار هم مناسبه.',
  ten: 'One of the richest meals in omega-3 and fibre, and it packs well for work.'
};

STEPS.ceviche = {
  fa: [
    'فقط از ماهی خیلی تازه (مخصوص سوشی یا ماهی منجمد صنعتی که برای خام خوردن مناسب است) استفاده کنید.',
    'ماهی را مکعبی ۱.۵ سانتی خرد کنید و در یخچال نگه دارید تا خیلی سرد بماند.',
    'پیاز قرمز را خیلی نازک خلالی کنید، ۵ دقیقه در آب یخ بگذارید و آبکش کنید.',
    'فلفل تند را بدون دانه ریز خرد کنید.',
    'ماهی را با نمک مخلوط کنید، آب لیمو تازه را آنقدر بریزید که رویش را بپوشاند و فلفل تند را اضافه کنید.',
    '۱۰ تا ۱۵ دقیقه در یخچال بگذارید تا لبه‌های ماهی سفید و مات شود.',
    'پیاز و گشنیز را اضافه کنید و فوراً با ذرت پخته و سیب‌زمینی شیرین سرو کنید.'
  ],
  en: [
    'Use only very fresh fish (sushi-grade, or commercially frozen fish suitable for raw eating).',
    'Cut it into 1.5 cm cubes and keep it very cold in the fridge.',
    'Slice the red onion very thinly, soak in ice water for 5 minutes and drain.',
    'Finely chop the seeded chili.',
    'Salt the fish, pour over enough fresh lime juice to cover and add the chili.',
    'Chill for 10–15 minutes until the edges turn white and opaque.',
    'Add the onion and cilantro and serve right away with cooked corn and sweet potato.'
  ],
  tfa: 'آب لیمو ماهی رو «می‌پزه» ولی میکروب‌ها رو مثل حرارت از بین نمی‌بره؛ برای بارداری، بچه‌های کوچیک و کسایی که ایمنی ضعیفی دارن مناسب نیست.',
  ten: 'Lime “cooks” the fish but doesn’t kill germs the way heat does: not suitable in pregnancy, for small children or anyone with weak immunity.'
};

STEPS.lentil_salad = {
  fa: [
    'عدس سبز یا قهوه‌ای را بشویید (نیازی به خیس کردن نیست).',
    'عدس را در آب فراوان ۲۰ تا ۲۵ دقیقه بپزید تا نرم شود ولی شکلش بماند. آخر کار نمک بزنید و آبکش کنید.',
    'سس: آب لیمو، روغن زیتون، نمک، فلفل و کمی سیر رنده‌شده یا خردل را هم بزنید.',
    'سس را تا عدس هنوز گرم است رویش بریزید تا جذب کند. بگذارید خنک شود.',
    'گوجه و خیار را ریز مکعبی و سبزی تازه (جعفری، نعناع یا شوید) را ریز خرد کنید.',
    'همه را مخلوط کنید و پنیر فتا را خرد کرده رویش بپاشید.',
    'سرد سرو کنید. تا ۲ روز در یخچال می‌ماند.'
  ],
  en: [
    'Rinse green or brown lentils (no soaking needed).',
    'Simmer in plenty of water for 20–25 minutes until tender but still holding their shape; salt at the end and drain.',
    'Dressing: whisk lemon juice, olive oil, salt, pepper and a little grated garlic or mustard.',
    'Pour the dressing over the lentils while still warm so they absorb it. Let cool.',
    'Dice the tomato and cucumber; finely chop the herbs (parsley, mint or dill).',
    'Mix everything and crumble the feta on top.',
    'Serve cold. Keeps 2 days in the fridge.'
  ],
  tfa: 'نمک رو آخر پخت بزنید؛ نمک اول کار پوست عدس رو سفت نگه می‌داره.',
  ten: 'Salt at the end of cooking; salting early keeps the lentil skins tough.'
};

STEPS.kotlet = {
  fa: [
    'سیب‌زمینی را با پوست ۲۰ تا ۲۵ دقیقه آب‌پز کنید تا نرم شود. پوست بگیرید و رنده کنید یا له کنید و بگذارید خنک شود.',
    'پیاز را رنده کنید و آبش را کاملاً بگیرید (آب پیاز کتلت را وا می‌دهد).',
    'گوشت چرخ‌کرده، سیب‌زمینی، پیاز، تخم‌مرغ، نمک، فلفل و نصف قاشق چای‌خوری زردچوبه را در کاسه بریزید.',
    '۵ دقیقه خوب ورز دهید تا مایه یکدست و چسبنده شود. اگر شل بود کمی آرد سوخاری یا نان خشک کوبیده اضافه کنید.',
    'دست‌هایتان را کمی خیس یا چرب کنید و گلوله‌های کوچک بردارید و به شکل بیضی پهن کنید (حدود ۱ سانت ضخامت).',
    'در تابه روغن به عمق نیم سانت روی حرارت متوسط داغ کنید و کتلت‌ها را از هر طرف ۴ تا ۵ دقیقه سرخ کنید تا قهوه‌ای و داخلشان کاملاً پخته شود.',
    'روی دستمال کاغذی بگذارید تا روغن اضافه‌اش گرفته شود. با نان، گوجه، خیارشور و سبزی سرو کنید.'
  ],
  en: [
    'Boil the potatoes in their skins for 20–25 minutes until soft. Peel, grate or mash, and let cool.',
    'Grate the onion and squeeze out all its juice (the juice makes the patties fall apart).',
    'Put the mince, potato, onion, egg, salt, pepper and ½ tsp turmeric in a bowl.',
    'Knead for 5 minutes until smooth and sticky. If too soft, add a few breadcrumbs.',
    'With damp or oiled hands, shape small balls into flat ovals about 1 cm thick.',
    'Heat 0.5 cm of oil over medium heat and fry for 4–5 minutes a side until brown and cooked through.',
    'Drain on paper towels. Serve with bread, tomato, pickles and herbs.'
  ],
  tfa: 'برای نسخه‌ی سبک‌تر، کتلت‌ها رو توی فر ۲۰۰ درجه با کمی روغن ۲۰ دقیقه بپزید و وسطش یه بار برگردونید.',
  ten: 'For a lighter version, bake at 200 °C with a little oil for 20 minutes, turning once.'
};

STEPS.adasi = {
  fa: [
    'عدس را بشویید و ۱ ساعت خیس کنید (اختیاری؛ زودتر می‌پزد).',
    'عدس را با ۴ برابر حجمش آب بپزید و کفش را بگیرید.',
    'سیب‌زمینی را مکعبی خرد کنید و بعد از ۲۰ دقیقه به عدس اضافه کنید.',
    'پیاز را خلالی خرد کنید و جدا در روغن طلایی کنید (پیاز داغ). نصفش را با نصف قاشق زردچوبه به عدسی اضافه کنید.',
    '۲۰ دقیقه دیگر بپزید تا عدس و سیب‌زمینی کاملاً نرم و عدسی غلیظ شود. نمک و فلفل بزنید (نمک را آخر بزنید).',
    'کمی از عدس را با پشت ملاقه له کنید تا لعاب بیندازد.',
    'با بقیه‌ی پیاز داغ، کمی گلپر و نان سرو کنید. یک قاشق آب لیمو یا آبغوره هم رویش عالی است.'
  ],
  en: [
    'Rinse the lentils and soak for 1 hour (optional; they cook faster).',
    'Cook them in 4 times their volume of water, skimming the foam.',
    'Dice the potatoes and add after 20 minutes.',
    'Slice and fry the onion until golden. Stir half into the lentils with ½ tsp turmeric.',
    'Cook 20 minutes more until everything is soft and thick. Season (add salt at the end).',
    'Mash some of the lentils with the back of a ladle to thicken.',
    'Serve with the rest of the fried onion, a pinch of golpar (angelica) and bread. A squeeze of lemon or sour grape juice is great on top.'
  ],
  tfa: 'صبحانه‌ی گرم و مقوی زمستونیه؛ آب لیمو جذب آهن عدس رو بیشتر می‌کنه.',
  ten: 'A warming, filling winter breakfast; lemon juice helps you absorb the lentils’ iron.'
};

STEPS.omlet = {
  fa: [
    'پیاز را ریز خرد کنید (اختیاری) و در تابه با کمی روغن یا کره ۵ دقیقه تفت دهید تا نرم و طلایی شود.',
    'گوجه‌ها را پوست بگیرید (اختیاری) و ریز خرد یا رنده کنید.',
    'گوجه را اضافه کنید و روی حرارت متوسط ۸ تا ۱۰ دقیقه بپزید تا آبش کشیده شود. نمک، فلفل و کمی زردچوبه بزنید.',
    'یک قاشق رب گوجه (اختیاری) رنگ و طعم را بیشتر می‌کند؛ ۱ دقیقه تفت دهید.',
    'تخم‌مرغ‌ها را روی گوجه بشکنید.',
    'بسته به سلیقه یا آرام هم بزنید تا رگه‌رگه شود، یا درب را بگذارید تا تخم‌مرغ‌ها درسته بپزند (۳ تا ۴ دقیقه).',
    'داغ در همان تابه با نان تازه سرو کنید.'
  ],
  en: [
    'Finely chop the onion (optional) and soften in a little oil or butter for 5 minutes until golden.',
    'Peel the tomatoes (optional) and finely chop or grate them.',
    'Add the tomatoes and cook over medium heat for 8–10 minutes until the liquid cooks off. Season with salt, pepper and a little turmeric.',
    '1 tbsp tomato paste (optional) deepens colour and flavour; fry it for 1 minute.',
    'Crack the eggs over the tomatoes.',
    'Either stir gently for streaks, or cover and let the eggs cook whole (3–4 minutes).',
    'Serve hot from the pan with fresh bread.'
  ],
  tfa: 'هرچی گوجه بیشتر بپزه و آبش کشیده بشه، املت خوش‌رنگ‌تر و خوش‌طعم‌تر می‌شه.',
  ten: 'The longer the tomatoes cook down, the richer the colour and flavour.'
};

STEPS.kashk_bademjan = {
  fa: [
    'بادمجان‌ها را پوست بگیرید و ورقه یا قاچ کنید. ۲۰ دقیقه در آب نمک بگذارید تا تلخی‌اش برود، بعد خشک کنید.',
    'بادمجان را در روغن سرخ کنید تا طلایی شود، یا برای روغن کمتر، با کمی روغن در فر ۲۰۰ درجه ۲۵ دقیقه کباب کنید.',
    'پیاز را خلالی خرد کنید و جدا سرخ کنید تا طلایی و ترد شود (پیاز داغ).',
    'بادمجان را با نصف پیاز داغ، نصف قاشق زردچوبه، نمک و نصف لیوان آب ۱۵ دقیقه بپزید و کاملاً له کنید.',
    'کشک را اضافه کنید (کمی برای تزئین نگه دارید) و ۵ دقیقه دیگر بپزید و هم بزنید.',
    'نعناع داغ: نعناع خشک را چند ثانیه در کمی روغن داغ تفت دهید. گردو را درشت خرد کنید.',
    'در ظرف بکشید و با کشک، پیاز داغ، نعناع داغ و گردو تزئین کنید. با نان سرو کنید.'
  ],
  en: [
    'Peel and slice the eggplants, soak in salted water for 20 minutes to remove bitterness, then dry.',
    'Fry until golden, or for less oil, roast with a little oil at 200 °C for 25 minutes.',
    'Slice the onion and fry separately until golden and crisp.',
    'Cook the eggplant with half the fried onion, ½ tsp turmeric, salt and ½ cup water for 15 minutes, mashing well.',
    'Stir in the kashk (keep a little for topping) and cook 5 minutes more.',
    'Mint oil: sizzle dried mint in a little hot oil for a few seconds. Roughly chop the walnuts.',
    'Spread on a plate and top with kashk, fried onion, mint oil and walnuts. Serve with bread.'
  ],
  tfa: 'کباب کردن بادمجان توی فر، به‌جای سرخ کردن، روغن غذا رو خیلی کمتر می‌کنه و طعمش هم خوب می‌مونه.',
  ten: 'Roasting the eggplant instead of frying cuts the oil a lot and still tastes great.'
};

STEPS.olvieh = {
  fa: [
    'مرغ را با پیاز، نمک و کمی زردچوبه ۴۰ دقیقه آب‌پز کنید تا کاملاً پخته شود. خنک کنید و ریز ریش‌ریش کنید.',
    'سیب‌زمینی را با پوست ۲۰ تا ۲۵ دقیقه آب‌پز کنید، پوست بگیرید و رنده کنید.',
    'تخم‌مرغ‌ها را ۱۰ دقیقه آب‌پز کنید، در آب سرد بگذارید، پوست بگیرید و رنده کنید.',
    'هویج را آب‌پز و ریز خرد کنید. نخودفرنگی را ۵ دقیقه آب‌پز کنید. خیارشور را ریز خرد کنید.',
    'همه را در کاسه‌ی بزرگ بریزید و با سس مایونز، کمی آب لیمو، نمک و فلفل مخلوط کنید.',
    'حداقل ۱ ساعت در یخچال بگذارید تا طعم‌ها جا بیفتد.',
    'با نان و برش گوجه و خیارشور سرو کنید.'
  ],
  en: [
    'Poach the chicken with onion, salt and a little turmeric for 40 minutes until cooked. Cool and shred finely.',
    'Boil the potatoes in their skins for 20–25 minutes, peel and grate.',
    'Boil the eggs for 10 minutes, cool in cold water, peel and grate.',
    'Boil and dice the carrot; boil the peas for 5 minutes; finely chop the pickles.',
    'Mix everything in a big bowl with mayonnaise, a little lemon juice, salt and pepper.',
    'Chill for at least 1 hour to let the flavours settle.',
    'Serve with bread, tomato slices and pickles.'
  ],
  tfa: 'الویه رو حداکثر ۲ روز توی یخچال نگه دارید و بیرون از یخچال جا نذارید؛ مایونز و مرغ زود خراب می‌شن.',
  ten: 'Keep olivieh in the fridge for 2 days at most and never leave it out: mayonnaise and chicken spoil quickly.'
};

STEPS.abgoosht = {
  fa: [
    'نخود و لوبیا سفید را از شب قبل خیس کنید و آبشان را چند بار عوض کنید.',
    'گوشت گوسفندی (با استخوان، مثلاً گردن یا ماهیچه) را با نخود، لوبیا، پیاز درسته یا دو نیم‌شده و ۶ لیوان آب در قابلمه یا دیزی بریزید.',
    'جوش که آمد کفش را بگیرید، نصف قاشق زردچوبه بزنید و درب را بگذارید. ۲ ساعت روی حرارت خیلی ملایم بپزید.',
    'سیب‌زمینی پوست‌گرفته‌ی درسته، گوجه (درسته یا خرد شده یا یک قاشق رب) و لیموعمانی سوراخ‌شده را اضافه کنید. نمک و فلفل بزنید.',
    '۱ ساعت دیگر بپزید تا گوشت کاملاً نرم شود و از استخوان جدا شود.',
    'آب آبگوشت را جدا در کاسه بریزید و با نان ترید کنید (تلیت).',
    'گوشت، نخود، لوبیا و سیب‌زمینی را جدا بکوبید تا «گوشت‌کوبیده» شود (استخوان‌ها را دربیاورید).',
    'با پیاز خام، سبزی خوردن، ترشی و نان سنگک سرو کنید.'
  ],
  en: [
    'Soak the chickpeas and white beans overnight, changing the water a few times.',
    'Put the lamb (on the bone, e.g. neck or shank), chickpeas, beans, a whole or halved onion and 6 cups of water in a pot.',
    'Bring to the boil, skim, add ½ tsp turmeric, cover and simmer very gently for 2 hours.',
    'Add whole peeled potatoes, tomatoes (whole, chopped or 1 tbsp paste) and pierced dried limes. Season.',
    'Cook 1 more hour until the meat falls off the bone.',
    'Strain the broth into bowls and tear bread into it (tilit).',
    'Remove the bones and pound the meat, beans and potatoes into a coarse paste (goosht-koobideh).',
    'Serve with raw onion, fresh herbs, pickles and flatbread.'
  ],
  tfa: 'آبگوشت باید خیلی آروم و طولانی بپزه؛ زودپز هم جواب می‌ده (حدود ۴۵ دقیقه بعد از سوت).',
  ten: 'Abgoosht needs a long, gentle simmer; a pressure cooker also works (about 45 minutes at pressure).'
};

STEPS.koobideh = {
  fa: [
    'پیاز را رنده کنید و آبش را کاملاً بگیرید.',
    'گوشت چرخ‌کرده (ترجیحاً مخلوط گوسفند و گوساله با کمی چربی) را با پیاز، نمک، فلفل و کمی سماق (اختیاری) در کاسه بریزید.',
    '۵ تا ۱۰ دقیقه محکم ورز دهید تا مایه چسبناک شود. این مرحله باعث می‌شود کباب از سیخ نیفتد.',
    'درب ظرف را ببندید و حداقل ۱ ساعت در یخچال بگذارید تا سفت شود.',
    'دست‌ها را خیس کنید، مشتی گوشت دور سیخ پهن بکشید و با انگشت فشار دهید تا شیارهای کباب درست شود.',
    'روی ذغال یا گریل داغ بگذارید و اول چند ثانیه مرتب بچرخانید تا گوشت بگیرد، بعد هر طرف ۳ تا ۴ دقیقه بپزید.',
    'گوجه‌ها را هم کنار کباب کنید.',
    'با برنج زعفرانی، گوجه‌ی کبابی، کره و سماق سرو کنید.'
  ],
  en: [
    'Grate the onion and squeeze out all the juice.',
    'Mix the mince (ideally lamb and beef with some fat) with the onion, salt, pepper and a little sumac (optional).',
    'Knead hard for 5–10 minutes until sticky: this keeps the kebab on the skewer.',
    'Cover and chill for at least 1 hour to firm up.',
    'With wet hands, press a handful of meat along a wide flat skewer and pinch ridges with your fingers.',
    'Place over hot charcoal or grill, turning constantly for the first few seconds so it sets, then 3–4 minutes a side.',
    'Grill the tomatoes alongside.',
    'Serve with saffron rice, grilled tomatoes, butter and sumac.'
  ],
  tfa: 'اگه سیخ پهن یا ذغال ندارید، کباب تابه‌ای درست کنید: مایه رو توی تابه پهن کنید، با کاردک خط بندازید و دو طرفش رو بپزید.',
  ten: 'No wide skewers or charcoal? Make pan kebab: spread the meat flat in a pan, score it into strips and cook both sides.'
};

STEPS.tahchin = {
  fa: [
    'برنج را ۲ ساعت در آب نمک خیس کنید. زعفران را دم کنید.',
    'مرغ را با پیاز، نمک و کمی زردچوبه ۴۰ دقیقه بپزید، بعد ریش‌ریش کنید.',
    'ماست، زرده‌ی تخم‌مرغ، زعفران دم‌کرده، کمی روغن یا کره‌ی آب‌شده و نمک را هم بزنید.',
    'برنج را در آب جوش نمک‌دار ۶ تا ۸ دقیقه بجوشانید و آبکش کنید. نصف برنج را با مخلوط ماست مخلوط کنید.',
    'کف و دیواره‌ی ظرف پیرکس یا قابلمه‌ی نچسب را خوب چرب کنید. نصف برنج ماستی را کف بریزید و با قاشق فشار دهید.',
    'مرغ و کمی زرشک تفت‌داده را رویش بچینید، بقیه‌ی برنج را بریزید و فشار دهید.',
    'روی ظرف را با فویل بپوشانید و در فر ۱۸۰ درجه ۱.۵ تا ۲ ساعت بپزید تا ته آن طلایی و برشته شود.',
    '۱۰ دقیقه بگذارید بماند، بعد برگردانید و با زرشک و پسته تزئین کنید.'
  ],
  en: [
    'Soak the rice in salted water for 2 hours. Bloom the saffron.',
    'Poach the chicken with onion, salt and a little turmeric for 40 minutes, then shred.',
    'Whisk the yogurt, egg yolk, bloomed saffron, a little oil or melted butter and salt.',
    'Parboil the rice in salted water for 6–8 minutes and drain. Mix half of it with the yogurt mixture.',
    'Grease a glass baking dish or non-stick pot well. Press half the yogurt rice into the bottom.',
    'Layer the chicken and some fried barberries, top with the rest of the rice and press down.',
    'Cover with foil and bake at 180 °C for 1.5–2 hours until the bottom is golden and crisp.',
    'Rest 10 minutes, then turn out and garnish with barberries and pistachios.'
  ],
  tfa: 'ظرف پیرکس شیشه‌ای بهترینه؛ از زیرش می‌بینید که ته‌چین طلایی شده یا نه.',
  ten: 'A glass dish is best: you can see from underneath when the crust is golden.'
};

STEPS.baghali_polo = {
  fa: [
    'برنج را ۱ تا ۲ ساعت در آب نمک خیس کنید.',
    'گوشت گوسفندی (ماهیچه یا گردن) را با پیاز، نمک، فلفل و زردچوبه در ۳ لیوان آب بگذارید و ۲ ساعت روی حرارت ملایم بپزید تا کاملاً نرم شود.',
    'باقالی را پوست دوم بگیرید.',
    'برنج را در آب جوش نمک‌دار ۶ دقیقه بجوشانید. ۲ دقیقه‌ی آخر باقالی را هم اضافه کنید، بعد آبکش کنید.',
    'شوید (تازه‌ی خرد شده یا خشک) را با برنج و باقالی مخلوط کنید.',
    'در قابلمه کمی روغن بریزید، برنج را هرمی شکل بریزید، کمی روغن و آب رویش بریزید و ۱۰ دقیقه روی حرارت متوسط و ۴۵ دقیقه روی حرارت ملایم دم بگذارید.',
    'پلو را با گوشت و آب گوشت (که تا نصف کم شده) و کمی زعفران سرو کنید.'
  ],
  en: [
    'Soak the rice in salted water for 1–2 hours.',
    'Simmer the lamb (shank or neck) with onion, salt, pepper and turmeric in 3 cups of water for 2 hours until very tender.',
    'Slip the inner skins off the broad beans.',
    'Boil the rice in salted water for 6 minutes, adding the beans for the last 2 minutes, then drain.',
    'Mix in the dill (fresh chopped or dried).',
    'Put a little oil in the pot, mound the rice, drizzle with oil and water, steam 10 minutes on medium and 45 on low.',
    'Serve the rice with the lamb, its reduced broth and a little saffron.'
  ],
  tfa: 'شوید خشک رو کمی زودتر به برنج بزنید تا عطرش آزاد بشه. ماهیچه با ماست و سبزی خوردن عالیه.',
  ten: 'Add dried dill a little earlier so its aroma opens up. Lamb shank is wonderful with yogurt and fresh herbs.'
};

STEPS.dolmeh = {
  fa: [
    'لپه را ۳۰ دقیقه آب‌پز کنید تا نیم‌پز شود. برنج را ۱۰ دقیقه آب‌پز کنید و آبکش کنید.',
    'پیاز را ریز خرد کنید و طلایی کنید. گوشت چرخ‌کرده را اضافه کنید و با زردچوبه، نمک و فلفل ۸ دقیقه تفت دهید.',
    'گوشت، برنج، لپه، سبزی معطر خرد شده (تره، جعفری، شوید، کمی نعناع و ترخون) و یک قاشق رب گوجه را مخلوط کنید.',
    'سر فلفل‌ها را ببرید (نگه دارید) و دانه‌هایشان را خالی کنید.',
    'فلفل‌ها را با مایه پر کنید، اما تا لبه نه (برنج باد می‌کند). سرشان را بگذارید.',
    'فلفل‌ها را ایستاده در قابلمه بچینید. یک قاشق رب گوجه را با ۱.۵ لیوان آب و کمی نمک (و اگر دوست دارید کمی آبغوره و شکر) حل کنید و در قابلمه بریزید.',
    'درب را بگذارید و ۴۵ دقیقه روی حرارت ملایم بپزید تا فلفل‌ها نرم شوند و سس کم شود.',
    'با ماست سرو کنید.'
  ],
  en: [
    'Boil the split peas for 30 minutes until half-cooked. Boil the rice for 10 minutes and drain.',
    'Fry the finely chopped onion until golden; add the mince with turmeric, salt and pepper and cook 8 minutes.',
    'Mix the meat, rice, split peas, chopped herbs (chives, parsley, dill, a little mint and tarragon) and 1 tbsp tomato paste.',
    'Cut the tops off the peppers (keep them) and remove the seeds.',
    'Fill the peppers, not quite to the top (the rice swells). Put the tops back on.',
    'Stand them in a pot. Dissolve 1 tbsp tomato paste in 1.5 cups water with salt (and a little sour grape juice and sugar if you like) and pour around.',
    'Cover and simmer gently for 45 minutes until the peppers are soft and the sauce reduced.',
    'Serve with yogurt.'
  ],
  tfa: 'همین مایه رو توی بادمجون، گوجه یا برگ مو هم می‌شه پیچید؛ دلمه‌ی ترش‌وشیرین با آبغوره و شکر خوشمزه‌تره.',
  ten: 'The same filling works in eggplant, tomatoes or vine leaves; a sweet-sour sauce with sour grape juice and sugar is delicious.'
};

STEPS.khoresh_bademjan = {
  fa: [
    'بادمجان‌ها را پوست بگیرید و از طول دو نیم یا چهار قاچ کنید. ۲۰ دقیقه در آب نمک بگذارید و خشک کنید.',
    'بادمجان‌ها را در روغن سرخ کنید تا طلایی شوند (یا با کمی روغن در فر ۲۰۰ درجه ۲۵ دقیقه کباب کنید). کنار بگذارید.',
    'پیاز را خلالی خرد کنید و طلایی کنید. نصف قاشق زردچوبه بزنید.',
    'گوشت خورشی را اضافه کنید و ۵ دقیقه تفت دهید. یک قاشق رب گوجه اضافه کنید و ۲ دقیقه تفت دهید.',
    '۳ لیوان آب جوش اضافه کنید، درب را بگذارید و ۱.۵ ساعت روی حرارت ملایم بپزید تا گوشت نرم شود.',
    'گوجه‌ها را نصف کنید. بادمجان و گوجه را روی خورش بچینید، کمی آبغوره یا آب لیمو و نمک اضافه کنید.',
    '۲۰ تا ۳۰ دقیقه دیگر بپزید. هم نزنید که بادمجان له نشود؛ فقط قابلمه را کمی تکان دهید.',
    'با برنج سرو کنید.'
  ],
  en: [
    'Peel the eggplants and halve or quarter them lengthwise. Soak in salted water for 20 minutes and dry.',
    'Fry until golden (or roast with a little oil at 200 °C for 25 minutes). Set aside.',
    'Slice the onion and fry until golden; add ½ tsp turmeric.',
    'Add the cubed meat and brown 5 minutes; add 1 tbsp tomato paste and fry 2 minutes.',
    'Add 3 cups of boiling water, cover and simmer 1.5 hours until the meat is tender.',
    'Halve the tomatoes. Lay the eggplant and tomatoes on top, add a little sour grape juice or lemon juice and salt.',
    'Cook 20–30 minutes more. Don’t stir, or the eggplant will break; just shake the pot gently.',
    'Serve with rice.'
  ],
  tfa: 'غوره یا آبغوره طعم اصیل این خورشه؛ اگه نداشتید، آب لیمو بزنید.',
  ten: 'Sour grapes or sour grape juice give the classic taste; lemon juice works if you don’t have any.'
};

STEPS.yatimcheh = {
  fa: [
    'بادمجان را پوست بگیرید و مکعبی خرد کنید. ۱۵ دقیقه در آب نمک بگذارید و خشک کنید.',
    'پیاز را خلالی خرد کنید و در روغن طلایی کنید. ۲ حبه سیر و نصف قاشق زردچوبه اضافه کنید.',
    'بادمجان را اضافه کنید و ۸ تا ۱۰ دقیقه تفت دهید تا طلایی شود.',
    'سیب‌زمینی و کدو را مکعبی خرد کنید و اضافه کنید و ۳ دقیقه تفت دهید.',
    'گوجه‌ی خرد شده یا یک قاشق رب و یک لیوان آب اضافه کنید. نمک و فلفل بزنید.',
    'درب را بگذارید و ۲۰ تا ۲۵ دقیقه روی حرارت ملایم بپزید تا سیب‌زمینی نرم شود.',
    'با نان یا کته سرو کنید.'
  ],
  en: [
    'Peel and cube the eggplant, soak in salted water for 15 minutes and dry.',
    'Slice and fry the onion until golden; add 2 garlic cloves and ½ tsp turmeric.',
    'Add the eggplant and fry 8–10 minutes until golden.',
    'Add the cubed potato and zucchini and fry 3 minutes.',
    'Add chopped tomato or 1 tbsp paste and 1 cup water; season.',
    'Cover and simmer 20–25 minutes until the potato is soft.',
    'Serve with bread or rice.'
  ],
  tfa: 'یتیمچه یعنی خورش «بی‌گوشت»؛ ارزون، سریع و گیاهیه. یه تخم‌مرغ آخر کار روش بشکنید تا پروتئینش بیشتر بشه.',
  ten: 'Yatimcheh means a meatless stew: cheap, quick and vegetarian. Crack an egg on top at the end for more protein.'
};

STEPS.dami_gojeh = {
  fa: [
    'برنج را ۱ ساعت خیس کنید و آبکش کنید.',
    'پیاز را ریز خرد کنید و در روغن طلایی کنید. نصف قاشق زردچوبه بزنید.',
    'گوجه‌ها را رنده کنید و با یک قاشق رب گوجه به پیاز اضافه کنید و ۸ دقیقه بپزید تا آبش کم شود.',
    'سیب‌زمینی را مکعبی کوچک خرد کنید، اضافه کنید و ۲ دقیقه تفت دهید.',
    'برنج را اضافه کنید و آب جوش به اندازه‌ای بریزید که ۱ بند انگشت روی برنج بیاید. نمک بزنید.',
    'بگذارید بجوشد تا آب کشیده شود و روی برنج سوراخ‌سوراخ شود.',
    'درب را با دم‌کنی بگذارید و ۳۰ تا ۴۰ دقیقه روی حرارت ملایم دم بکشد.',
    'با ماست، سالاد یا ترشی سرو کنید.'
  ],
  en: [
    'Soak the rice for 1 hour and drain.',
    'Finely chop and fry the onion until golden; add ½ tsp turmeric.',
    'Grate the tomatoes and add them with 1 tbsp tomato paste; cook 8 minutes until reduced.',
    'Add the small-diced potatoes and fry 2 minutes.',
    'Add the rice and enough boiling water to come one finger-joint above it. Salt.',
    'Boil until the water is absorbed and small holes appear on the surface.',
    'Cover with a towel-wrapped lid and steam 30–40 minutes on low.',
    'Serve with yogurt, salad or pickles.'
  ],
  tfa: 'غذای یه‌قابلمه‌ای، ارزون و سریع برای دانشجوها؛ اگه عدس یا لوبیا چیتی بهش اضافه کنید سیرکننده‌تر می‌شه.',
  ten: 'A cheap, quick one-pot meal for students; adding lentils or pinto beans makes it more filling.'
};

STEPS.kuku_sib = {
  fa: [
    'سیب‌زمینی را با پوست ۲۰ تا ۲۵ دقیقه آب‌پز کنید، پوست بگیرید و رنده کنید.',
    'پیاز را رنده کنید و آبش را بگیرید.',
    'سیب‌زمینی، پیاز، تخم‌مرغ، نمک، فلفل و نصف قاشق زردچوبه را مخلوط کنید. اگر شل بود کمی آرد یا نشاسته اضافه کنید.',
    'در تابه روغن به عمق نیم سانت داغ کنید.',
    'با قاشق یا دست مرطوب، مایه را به شکل کتلت‌های گرد یا بیضی پهن کنید و در روغن بگذارید.',
    'از هر طرف ۳ تا ۴ دقیقه روی حرارت متوسط سرخ کنید تا طلایی و ترد شود.',
    'روی دستمال کاغذی بگذارید. با نان، گوجه و سبزی سرو کنید.'
  ],
  en: [
    'Boil the potatoes in their skins for 20–25 minutes, peel and grate.',
    'Grate the onion and squeeze out the juice.',
    'Mix the potato, onion, eggs, salt, pepper and ½ tsp turmeric. If too soft, add a little flour or starch.',
    'Heat 0.5 cm of oil in a pan.',
    'Shape round or oval patties with a spoon or damp hands and lay them in the oil.',
    'Fry 3–4 minutes a side over medium heat until golden and crisp.',
    'Drain on paper towels. Serve with bread, tomato and herbs.'
  ],
  tfa: 'برای مدرسه و سفر عالیه؛ سرد هم خوشمزه‌ست. کمی جعفری یا شوید خرد شده هم بهش طعم تازه می‌ده.',
  ten: 'Great for school lunches and trips, and good cold. A little chopped parsley or dill adds freshness.'
};

STEPS.soup_jo = {
  fa: [
    'جو پرک یا جو پوست‌کنده را بشویید و ۱ ساعت خیس کنید.',
    'مرغ را با پیاز، نمک و کمی زردچوبه در ۶ لیوان آب ۴۰ دقیقه بپزید. مرغ را دربیاورید و ریش‌ریش کنید و آب‌مرغ را صاف کنید.',
    'جو را در آب‌مرغ بریزید و ۳۰ دقیقه روی حرارت ملایم بپزید.',
    'هویج را رنده یا ریز خرد کنید و اضافه کنید.',
    'مرغ ریش‌شده را برگردانید و ۱۵ تا ۲۰ دقیقه دیگر بپزید تا سوپ لعاب‌دار و غلیظ شود. مرتب هم بزنید تا ته نگیرد.',
    'اگر سوپ خامه‌ای دوست دارید، کمی شیر یا خامه اضافه کنید. نمک و فلفل بزنید.',
    'با جعفری خرد شده و آب لیمو سرو کنید.'
  ],
  en: [
    'Rinse pearl or rolled barley and soak for 1 hour.',
    'Simmer the chicken with onion, salt and a little turmeric in 6 cups of water for 40 minutes. Shred the chicken and strain the broth.',
    'Add the barley to the broth and simmer 30 minutes.',
    'Grate or finely dice the carrot and add it.',
    'Return the chicken and cook 15–20 minutes more until thick and silky, stirring so it doesn’t stick.',
    'For a creamy soup, stir in a little milk or cream. Season.',
    'Serve with chopped parsley and lemon juice.'
  ],
  tfa: 'سوپ جو برای سرماخوردگی و دوران نقاهت غذای سنتی خیلی خوبیه؛ گرم و سبکه.',
  ten: 'A traditional comfort food for colds and recovery: warm and light.'
};

STEPS.nargesi = {
  fa: [
    'اسفناج را بشویید و درشت خرد کنید (اسفناج منجمد هم خوب است).',
    'پیاز را خلالی خرد کنید و در کمی روغن یا کره ۵ دقیقه تفت دهید تا طلایی شود. سیر و نصف قاشق زردچوبه را اضافه کنید و ۱ دقیقه تفت دهید.',
    'اسفناج را اضافه کنید و ۵ دقیقه تفت دهید تا آبش کشیده شود. نمک و فلفل بزنید.',
    'با قاشق چند گودی در اسفناج باز کنید و تخم‌مرغ‌ها را در آن بشکنید.',
    'درب را بگذارید و ۳ تا ۵ دقیقه روی حرارت ملایم بپزید تا سفیده ببندد.',
    'با نان و ماست سرو کنید.'
  ],
  en: [
    'Wash and roughly chop the spinach (frozen spinach works too).',
    'Slice and fry the onion in a little oil or butter for 5 minutes until golden; add garlic and ½ tsp turmeric for 1 minute.',
    'Add the spinach and cook 5 minutes until the liquid is gone. Season.',
    'Make hollows with a spoon and crack an egg into each.',
    'Cover and cook gently for 3–5 minutes until the whites set.',
    'Serve with bread and yogurt.'
  ],
  tfa: 'اسمش از شکل تخم‌مرغ‌ها روی سبزی میاد که شبیه گل نرگسه. شام سبک و پرآهن.',
  ten: 'Named for the eggs on the greens, which look like narcissus flowers. A light, iron-rich supper.'
};

STEPS.chili_us = {
  fa: [
    'اگر لوبیا قرمز خشک دارید، از شب قبل خیس کنید و جدا بپزید (۱۰ دقیقه‌ی اول با حرارت زیاد). لوبیای کنسروی را آبکش کنید.',
    'پیاز و فلفل دلمه‌ای را خرد کنید و در کمی روغن ۶ دقیقه تفت دهید. ۲ حبه سیر اضافه کنید.',
    'گوشت چرخ‌کرده را اضافه کنید و با قاشق باز کنید و ۶ تا ۸ دقیقه تفت دهید تا قهوه‌ای شود.',
    'ادویه‌ها: یک قاشق چای‌خوری زیره، پاپریکا، کمی پودر فلفل قرمز یا چیلی و پونه‌ی کوهی. ۱ دقیقه تفت دهید.',
    'گوجه‌ی خرد شده یا کنسروی، یک قاشق رب و یک لیوان آب اضافه کنید.',
    'لوبیا را اضافه کنید، نمک بزنید و درب را نیمه‌باز بگذارید و ۳۰ دقیقه روی حرارت ملایم بپزید تا غلیظ شود.',
    'با ماست یا خامه‌ی ترش، پنیر رنده‌شده، گشنیز و برنج یا نان سرو کنید.'
  ],
  en: [
    'Soak dried kidney beans overnight and cook them separately (boiling hard for the first 10 minutes). Rinse canned beans.',
    'Chop the onion and pepper and cook in a little oil for 6 minutes; add 2 garlic cloves.',
    'Add the mince, breaking it up, and brown for 6–8 minutes.',
    'Spices: 1 tsp each cumin and paprika, a little chili powder and oregano. Fry 1 minute.',
    'Add chopped or canned tomatoes, 1 tbsp paste and 1 cup water.',
    'Add the beans, salt, and simmer with the lid ajar for 30 minutes until thick.',
    'Serve with yogurt or sour cream, grated cheese, cilantro and rice or bread.'
  ],
  tfa: 'چیلی برای چند روز پختن و فریز کردن عالیه؛ فرداش خوشمزه‌تره.',
  ten: 'Chili is perfect for batch-cooking and freezing, and tastes better the next day.'
};

STEPS.mac_cheese = {
  fa: [
    'ماکارونی را در آب جوش نمک‌دار طبق زمان بسته بپزید. ۳ دقیقه‌ی آخر بروکلی گل‌گل شده را هم اضافه کنید. آبکش کنید.',
    'در قابلمه کره را روی حرارت ملایم آب کنید، یک قاشق آرد اضافه کنید و ۱ دقیقه هم بزنید.',
    'شیر را کم‌کم اضافه کنید و مرتب هم بزنید تا گلوله نشود. ۳ تا ۴ دقیقه بپزید تا سس غلیظ شود.',
    'پنیر رنده‌شده (پنیر پیتزا یا چدار) را اضافه کنید و هم بزنید تا آب شود. نمک و فلفل بزنید.',
    'ماکارونی و بروکلی را در سس بریزید و مخلوط کنید.',
    'اگر دوست دارید، در ظرف فر بریزید، کمی پنیر رویش بپاشید و ۱۰ دقیقه در فر ۲۰۰ درجه بگذارید تا رویش طلایی شود.'
  ],
  en: [
    'Cook the pasta in salted water as the packet says, adding the broccoli florets for the last 3 minutes. Drain.',
    'Melt the butter over low heat, stir in 1 tbsp flour and cook 1 minute.',
    'Gradually whisk in the milk so no lumps form; cook 3–4 minutes until thick.',
    'Stir in the grated cheese (cheddar or mozzarella) until melted; season.',
    'Mix in the pasta and broccoli.',
    'Optionally, put it in a baking dish, sprinkle with cheese and bake 10 minutes at 200 °C until golden on top.'
  ],
  tfa: 'بچه‌ها عاشقشن؛ بروکلی ریز خرد شده توی سس پنیر بهترین راه سبزی خوروندن به بچه‌هاست.',
  ten: 'Kids love it, and finely chopped broccoli in cheese sauce is a great way to get vegetables into them.'
};

STEPS.caesar = {
  fa: [
    'سینه‌ی مرغ را با نمک، فلفل و کمی روغن مزه‌دار کنید و در تابه‌ی داغ از هر طرف ۵ تا ۶ دقیقه بپزید تا کاملاً پخته شود. ۵ دقیقه بگذارید بماند و ورقه کنید.',
    'نان را مکعبی خرد کنید، با کمی روغن زیتون و سیر مخلوط کنید و در تابه یا فر ۵ تا ۸ دقیقه برشته کنید (نان تست).',
    'سس: ۲ قاشق ماست یا مایونز، آب لیمو، کمی سیر رنده‌شده، کمی خردل و پنیر پارمزان رنده‌شده را هم بزنید. اگر غلیظ بود، کمی آب اضافه کنید.',
    'کاهو را بشویید، کاملاً خشک کنید و با دست درشت خرد کنید.',
    'کاهو را با سس مخلوط کنید.',
    'مرغ، نان تست و پنیر رنده‌شده را رویش بریزید و فوراً سرو کنید.'
  ],
  en: [
    'Season the chicken breast with salt, pepper and a little oil and cook in a hot pan for 5–6 minutes a side until cooked through. Rest 5 minutes and slice.',
    'Cube the bread, toss with a little olive oil and garlic and toast in a pan or oven for 5–8 minutes (croutons).',
    'Dressing: whisk 2 tbsp yogurt or mayonnaise, lemon juice, a little grated garlic, a little mustard and grated parmesan. Thin with water if needed.',
    'Wash the lettuce, dry it well and tear into pieces.',
    'Toss the lettuce with the dressing.',
    'Top with the chicken, croutons and grated cheese and serve right away.'
  ],
  tfa: 'کاهو باید کاملاً خشک باشه، وگرنه سس بهش نمی‌چسبه و سالاد آبکی می‌شه.',
  ten: 'The lettuce must be completely dry or the dressing won’t cling and the salad goes watery.'
};

STEPS.sheet_pan = {
  fa: [
    'فر را روی ۲۰۰ درجه روشن کنید.',
    'سیب‌زمینی را قاچ‌های کوچک و هویج را حلقه‌ای خرد کنید (این دو دیرتر می‌پزند، پس کوچک‌تر خرد کنید).',
    'سیب‌زمینی و هویج را با روغن زیتون، نمک، فلفل و کمی پاپریکا یا آویشن مخلوط کنید و در سینی فر پهن کنید. ۱۵ دقیقه بپزید.',
    'هم‌زمان مرغ (ران یا سینه) را با روغن، سیر، نمک، فلفل و ادویه‌ی دلخواه مزه‌دار کنید.',
    'سینی را بیرون بیاورید، مرغ و بروکلی گل‌گل شده را در سینی بچینید. سبزی‌ها نباید روی هم باشند.',
    '۲۰ تا ۲۵ دقیقه‌ی دیگر بپزید تا مرغ طلایی و کاملاً پخته و سبزی‌ها لبه‌هایشان برشته شود.',
    'با کمی آب لیمو سرو کنید.'
  ],
  en: [
    'Heat the oven to 200 °C.',
    'Cut the potatoes into small wedges and the carrots into rounds (they take longest, so cut them smaller).',
    'Toss them with olive oil, salt, pepper and a little paprika or thyme, spread on a tray and roast 15 minutes.',
    'Meanwhile season the chicken (thighs or breasts) with oil, garlic, salt, pepper and your favourite spices.',
    'Take out the tray, add the chicken and broccoli florets. Keep everything in one layer.',
    'Roast 20–25 minutes more until the chicken is golden and cooked through and the vegetables crisp at the edges.',
    'Serve with a squeeze of lemon.'
  ],
  tfa: 'سینی رو شلوغ نکنید؛ اگه سبزی‌ها روی هم باشن به‌جای برشته شدن بخار پز می‌شن. دو تا سینی بهتر از یکی پره.',
  ten: 'Don’t crowd the tray: piled-up vegetables steam instead of roasting. Two trays beat one overfull one.'
};

STEPS.chicken_soup = {
  fa: [
    'مرغ را با پیاز نصف شده، نمک، فلفل سیاه دانه و برگ بو در ۶ لیوان آب بگذارید.',
    'جوش که آمد، کفش را بگیرید و ۳۰ دقیقه روی حرارت ملایم بپزید.',
    'مرغ را دربیاورید و ریش‌ریش کنید. آب‌مرغ را صاف کنید.',
    'هویج را حلقه‌ای خرد کنید و در آب‌مرغ ۸ دقیقه بپزید.',
    'رشته یا ماکارونی ریز را اضافه کنید و طبق زمان بسته (حدود ۸ دقیقه) بپزید.',
    'مرغ را برگردانید، نمک و فلفل را تنظیم کنید و ۲ دقیقه گرم کنید.',
    'با جعفری یا شوید خرد شده و کمی آب لیمو سرو کنید.'
  ],
  en: [
    'Put the chicken in a pot with a halved onion, salt, peppercorns, a bay leaf and 6 cups of water.',
    'Bring to the boil, skim, and simmer gently for 30 minutes.',
    'Lift out the chicken and shred it; strain the broth.',
    'Slice the carrots and simmer them in the broth for 8 minutes.',
    'Add the noodles or small pasta and cook as the packet says (about 8 minutes).',
    'Return the chicken, adjust the seasoning and heat 2 minutes.',
    'Serve with chopped parsley or dill and a squeeze of lemon.'
  ],
  tfa: 'اگه می‌خواید فریز کنید، رشته رو جدا بپزید و موقع خوردن اضافه کنید؛ وگرنه رشته باد می‌کنه و له می‌شه.',
  ten: 'If freezing, cook the noodles separately and add them when serving; otherwise they swell and go soft.'
};

STEPS.wrap = {
  fa: [
    'اگر مرغ پخته‌ی آماده ندارید، سینه‌ی مرغ را با نمک، فلفل و پاپریکا در تابه از هر طرف ۵ تا ۶ دقیقه بپزید و نواری خرد کنید.',
    'آووکادو را له کنید و با کمی آب لیمو و نمک مخلوط کنید.',
    'کاهو را خرد و گوجه را ورقه‌ای کنید.',
    'نان تورتیا را در تابه‌ی خشک چند ثانیه گرم کنید تا نرم شود.',
    'آووکادو را روی نان بمالید و مرغ، کاهو و گوجه را در یک خط وسط نان بچینید.',
    'دو طرف نان را تا کنید و محکم لوله کنید. از وسط اریب نصف کنید.'
  ],
  en: [
    'If you don’t have cooked chicken, cook a seasoned breast (salt, pepper, paprika) in a pan for 5–6 minutes a side and slice into strips.',
    'Mash the avocado with a little lemon juice and salt.',
    'Shred the lettuce and slice the tomato.',
    'Warm the tortilla in a dry pan for a few seconds until soft.',
    'Spread with avocado and lay the chicken, lettuce and tomato in a line down the middle.',
    'Fold in the sides and roll up tightly. Cut in half on the diagonal.'
  ],
  tfa: 'بهترین استفاده از مرغ اضافه‌ی دیشبه. برای بردن به سرِ کار، توی فویل بپیچید.',
  ten: 'The best use for last night’s leftover chicken. Wrap in foil to take to work.'
};

STEPS.burger = {
  fa: [
    'گوشت چرخ‌کرده (ترجیحاً با کمی چربی) را با نمک و فلفل کمی مخلوط کنید. زیاد ورز ندهید تا برگر سفت نشود.',
    'گوشت را به گلوله‌های مساوی تقسیم کنید و به شکل دیسک‌های پهن ۱.۵ سانتی (کمی پهن‌تر از نان) دربیاورید. وسط هر کدام را با انگشت کمی گود کنید تا موقع پخت باد نکند.',
    'تابه یا گریل را خیلی داغ کنید.',
    'برگرها را ۳ تا ۴ دقیقه بپزید تا زیرشان قهوه‌ای شود، برگردانید و ۳ تا ۴ دقیقه‌ی دیگر بپزید. با کاردک فشار ندهید.',
    'اگر پنیر می‌خواهید، دقیقه‌ی آخر رویش بگذارید و درب تابه را بگذارید تا آب شود.',
    'نان را از سمت برش در تابه ۱ دقیقه برشته کنید.',
    'نان، کاهو، گوجه، برگر، پیاز و سس دلخواه را روی هم بچینید و سرو کنید.'
  ],
  en: [
    'Mix the mince (ideally with some fat) lightly with salt and pepper. Don’t overwork it or the burgers turn tough.',
    'Divide into equal balls and shape into 1.5 cm discs, a little wider than the buns. Press a dimple into each centre so they don’t puff up.',
    'Get a pan or grill very hot.',
    'Cook 3–4 minutes until browned underneath, flip and cook 3–4 minutes more. Don’t press them down.',
    'For cheese, add it in the last minute and cover so it melts.',
    'Toast the buns cut-side down for 1 minute.',
    'Stack bun, lettuce, tomato, burger, onion and your favourite sauce, and serve.'
  ],
  tfa: 'برگر چرخ‌کرده رو همیشه کامل بپزید تا وسطش صورتی نمونه، مخصوصاً برای بچه‌ها.',
  ten: 'Always cook minced-meat burgers right through with no pink in the middle, especially for children.'
};

STEPS.salmon_sweet = {
  fa: [
    'فر را روی ۲۰۰ درجه روشن کنید.',
    'سیب‌زمینی شیرین را مکعبی یا قاچ‌های ۲ سانتی خرد کنید و با روغن زیتون، نمک، فلفل و کمی پاپریکا مخلوط کنید.',
    'سیب‌زمینی شیرین را در سینی فر پهن کنید و ۱۵ دقیقه بپزید.',
    'سالمون را با نمک، فلفل، کمی سیر و آب لیمو مزه‌دار کنید. لوبیا سبز را با کمی روغن و نمک مخلوط کنید.',
    'سالمون و لوبیا سبز را در سینی بچینید و ۱۲ تا ۱۵ دقیقه دیگر بپزید تا سالمون به‌راحتی ورقه شود.',
    'با برش لیمو سرو کنید.'
  ],
  en: [
    'Heat the oven to 200 °C.',
    'Cut the sweet potatoes into 2 cm cubes or wedges and toss with olive oil, salt, pepper and a little paprika.',
    'Spread on a tray and roast 15 minutes.',
    'Season the salmon with salt, pepper, a little garlic and lemon juice; toss the green beans with a little oil and salt.',
    'Add the salmon and beans to the tray and roast 12–15 minutes more until the salmon flakes easily.',
    'Serve with lemon wedges.'
  ],
  tfa: 'یه سینی، یه وعده‌ی کامل با امگا ۳، ویتامین A و فیبر؛ ظرف‌شستنش هم کمه!',
  ten: 'One tray, a complete meal with omega-3, vitamin A and fibre, and very little washing-up.'
};


/* ---------- breakfasts ---------- */
STEPS.nan_panir = {
  fa: [
    'پنیر را ۱۵ دقیقه قبل از یخچال بیرون بیاورید تا سرمایش گرفته شود. اگر خیلی شور است، ۱۰ دقیقه در آب سرد بگذارید.',
    'سبزی خوردن (ریحان، نعناع، تره، تربچه) را بشویید و در آبکش بگذارید تا آبش برود.',
    'گوجه و خیار را ورقه کنید.',
    'گردو را اگر وقت دارید از شب قبل در آب خیس کنید (هضمش راحت‌تر و طعمش شیرین‌تر می‌شود).',
    'نان را در تابه‌ی خشک یا توستر ۱ دقیقه گرم کنید تا تازه شود.',
    'نان را با پنیر، گردو، سبزی، گوجه و خیار سرو کنید. کنار چای شیرین‌نشده عالی است.'
  ],
  en: [
    'Take the cheese out of the fridge 15 minutes early. If very salty, soak it in cold water for 10 minutes.',
    'Wash the fresh herbs (basil, mint, chives, radishes) and leave them to drain.',
    'Slice the tomato and cucumber.',
    'If you have time, soak the walnuts in water overnight (easier to digest and sweeter).',
    'Warm the bread in a dry pan or toaster for 1 minute to freshen it.',
    'Serve the bread with cheese, walnuts, herbs, tomato and cucumber. Great with unsweetened tea.'
  ],
  tfa: 'برای فشار خون بالا، پنیر کم‌نمک بخرید یا پنیر رو قبلش توی آب بذارید تا نمکش کمتر بشه.',
  ten: 'For high blood pressure, buy low-salt cheese or soak it in water first to draw out some salt.'
};

STEPS.nimroo = {
  fa: [
    'تابه را روی حرارت متوسط بگذارید و کره یا کمی روغن را آب کنید.',
    'تخم‌مرغ‌ها را یکی‌یکی در یک کاسه‌ی کوچک بشکنید (تا پوسته داخل تابه نیفتد) و آرام در تابه بریزید.',
    'حرارت را کم کنید. ۳ تا ۴ دقیقه بپزید تا سفیده کاملاً ببندد.',
    'برای زرده‌ی سفت‌تر، درب تابه را ۱ تا ۲ دقیقه بگذارید.',
    'نمک و فلفل بپاشید و با نان و گوجه سرو کنید.'
  ],
  en: [
    'Melt the butter or a little oil in a pan over medium heat.',
    'Crack the eggs one at a time into a small bowl (so no shell gets in) and slide them into the pan.',
    'Lower the heat and cook 3–4 minutes until the whites are fully set.',
    'For a firmer yolk, cover the pan for 1–2 minutes.',
    'Season with salt and pepper and serve with bread and tomato.'
  ],
  tfa: 'برای بچه‌های کوچیک، بارداری و سالمندها زرده رو کامل ببندید؛ زرده‌ی عسلی برای این گروه‌ها توصیه نمی‌شه.',
  ten: 'For young children, pregnancy and older people, cook the yolk until firm; runny yolks aren’t advised for them.'
};

STEPS.asal_kare = {
  fa: [
    'کره را ۱۰ دقیقه قبل از یخچال بیرون بیاورید تا نرم شود و راحت مالیده شود.',
    'نان را در توستر یا تابه‌ی خشک گرم کنید.',
    'کره را روی نان بمالید و یک لایه‌ی نازک عسل رویش بریزید.',
    'شیر را گرم کنید (نجوشانید) یا سرد سرو کنید.',
    'با یک میوه یا چند تکه خیار و گوجه سرو کنید تا صبحانه کامل‌تر شود.'
  ],
  en: [
    'Take the butter out 10 minutes early so it softens and spreads easily.',
    'Warm the bread in a toaster or dry pan.',
    'Spread with butter and drizzle a thin layer of honey on top.',
    'Warm the milk (don’t boil it) or serve it cold.',
    'Add a piece of fruit or some cucumber and tomato to round out the breakfast.'
  ],
  tfa: 'عسل برای بچه‌های زیر ۱ سال ممنوعه. برای دیابت، عسل رو کم کنید و نان سبوس‌دار بخورید.',
  ten: 'Never give honey to babies under 1. With diabetes, use less honey and choose wholegrain bread.'
};

STEPS.fereni = {
  fa: [
    'آرد برنج را در یک قابلمه‌ی کوچک با نصف لیوان شیر سرد کاملاً حل کنید تا گلوله نشود.',
    'بقیه‌ی شیر را اضافه کنید و قابلمه را روی حرارت متوسط بگذارید.',
    'مدام با قاشق چوبی هم بزنید تا ته نگیرد. حدود ۱۰ دقیقه طول می‌کشد تا غلیظ شود.',
    'شکر را اضافه کنید و ۳ دقیقه دیگر روی حرارت ملایم هم بزنید.',
    'گلاب را اضافه کنید، هم بزنید و از روی حرارت بردارید.',
    'در کاسه بریزید و گرم یا سرد سرو کنید. با کمی دارچین یا شیره‌ی انگور تزئین کنید.'
  ],
  en: [
    'In a small pot, whisk the rice flour into ½ cup of cold milk until completely smooth, with no lumps.',
    'Add the rest of the milk and set over medium heat.',
    'Stir constantly with a wooden spoon so it doesn’t catch; it takes about 10 minutes to thicken.',
    'Add the sugar and stir 3 minutes more on low heat.',
    'Stir in the rose water and take off the heat.',
    'Pour into bowls and serve warm or cold, topped with a little cinnamon or grape molasses.'
  ],
  tfa: 'برای بچه‌ها و سالمندها صبحانه‌ی نرم و سبکیه. شکر رو می‌شه کمتر کرد یا به‌جاش شیره‌ی خرما ریخت.',
  ten: 'A soft, light breakfast for children and older people. You can use less sugar, or date syrup instead.'
};

STEPS.oatmeal = {
  fa: [
    'جو دوسر و شیر را با یک ذره نمک در قابلمه بریزید.',
    'روی حرارت متوسط بگذارید تا جوش بیاید، بعد حرارت را کم کنید.',
    '۴ تا ۵ دقیقه هم بزنید تا غلیظ و کرمی شود. اگر خیلی غلیظ شد کمی شیر یا آب اضافه کنید.',
    'نصف موز را با چنگال له کنید و داخلش هم بزنید (شیرینش می‌کند).',
    'در کاسه بریزید و بقیه‌ی موز را حلقه‌ای رویش بچینید.',
    'گردوی خرد شده و کمی عسل یا دارچین رویش بریزید.'
  ],
  en: [
    'Put the oats, milk and a tiny pinch of salt in a pot.',
    'Bring to the boil over medium heat, then turn down low.',
    'Stir for 4–5 minutes until thick and creamy. Add a splash of milk or water if too thick.',
    'Mash half the banana with a fork and stir it in (it sweetens the oats).',
    'Pour into a bowl and slice the rest of the banana on top.',
    'Finish with chopped walnuts and a little honey or cinnamon.'
  ],
  tfa: 'جو دوسر فیبر محلول داره که کلسترول رو پایین میاره و تا ظهر سیرتون نگه می‌داره.',
  ten: 'Oats have soluble fibre that helps lower cholesterol and keeps you full until lunch.'
};

STEPS.yogurt_bowl = {
  fa: [
    'میوه‌ی فصل (مثلاً توت‌فرنگی، سیب، انار یا موز) را بشویید و کوچک خرد کنید.',
    'جو دوسر را در تابه‌ی خشک ۳ تا ۴ دقیقه روی حرارت ملایم تفت دهید تا ترد و خوش‌عطر شود (اختیاری).',
    'ماست را در کاسه بریزید و کمی هم بزنید تا نرم شود.',
    'میوه و جو دوسر را روی ماست بریزید.',
    'کمی عسل رویش بریزید و فوراً سرو کنید.'
  ],
  en: [
    'Wash and dice seasonal fruit (strawberries, apple, pomegranate or banana).',
    'Toast the oats in a dry pan on low heat for 3–4 minutes until crisp and fragrant (optional).',
    'Spoon the yogurt into a bowl and stir until smooth.',
    'Top with the fruit and oats.',
    'Drizzle with a little honey and eat right away.'
  ],
  tfa: 'ماست ساده بخرید و خودتون شیرینش کنید؛ ماست‌های میوه‌ای آماده معمولاً شکر زیادی دارن.',
  ten: 'Buy plain yogurt and sweeten it yourself; ready-made fruit yogurts usually have a lot of sugar.'
};

STEPS.avocado_toast = {
  fa: [
    'نان را در توستر یا تابه برشته کنید.',
    'آووکادو را نصف کنید، هسته را دربیاورید و گوشتش را با قاشق در کاسه بریزید.',
    'آووکادو را با چنگال له کنید و با کمی آب لیمو، نمک و فلفل مخلوط کنید.',
    'تخم‌مرغ را به سلیقه‌ی خودتان آب‌پز (۸ دقیقه) یا نیمرو کنید.',
    'آووکادو را روی نان بمالید و تخم‌مرغ را رویش بگذارید.',
    'اگر دوست دارید، کمی پول‌بیبر یا کنجد بپاشید.'
  ],
  en: [
    'Toast the bread in a toaster or pan.',
    'Halve the avocado, remove the stone and scoop the flesh into a bowl.',
    'Mash with a fork and mix in a little lemon juice, salt and pepper.',
    'Boil (8 minutes) or fry the egg as you like.',
    'Spread the avocado on the toast and top with the egg.',
    'Sprinkle with chili flakes or sesame if you like.'
  ],
  tfa: 'آب لیمو جلوی سیاه شدن آووکادو رو می‌گیره. آووکادوی رسیده با فشار انگشت کمی فرو می‌ره.',
  ten: 'Lemon juice stops the avocado browning. A ripe avocado gives slightly when pressed.'
};

STEPS.banana_pancake = {
  fa: [
    'موز را در کاسه با چنگال کاملاً له کنید.',
    'تخم‌مرغ و شیر را اضافه کنید و هم بزنید.',
    'جو دوسر را اضافه کنید (اگر آسیاب‌شده باشد پنکیک نرم‌تر می‌شود) و ۵ دقیقه بگذارید بماند تا جو خیس بخورد.',
    'تابه‌ی نچسب را روی حرارت متوسط‌به‌کم با کمی کره یا روغن چرب کنید.',
    'برای هر پنکیک ۲ قاشق غذاخوری از مایه را در تابه بریزید و کمی پهن کنید.',
    '۲ تا ۳ دقیقه بپزید تا زیرش طلایی شود و رویش حباب بزند، بعد برگردانید و ۱ تا ۲ دقیقه دیگر بپزید.',
    'با کمی عسل و میوه سرو کنید.'
  ],
  en: [
    'Mash the banana well in a bowl with a fork.',
    'Whisk in the egg and milk.',
    'Stir in the oats (blitzed oats make softer pancakes) and leave 5 minutes to soak.',
    'Grease a non-stick pan with a little butter or oil over medium-low heat.',
    'Spoon 2 tablespoons of batter per pancake into the pan and spread a little.',
    'Cook 2–3 minutes until golden underneath with bubbles on top, flip and cook 1–2 minutes more.',
    'Serve with a little honey and fruit.'
  ],
  tfa: 'هرچی موز رسیده‌تر باشه (پوستش لک‌دار)، پنکیک شیرین‌تره و دیگه شکر لازم نداره. بچه‌ها عاشقشن.',
  ten: 'The riper (spottier) the banana, the sweeter the pancakes, with no sugar needed. Kids love them.'
};

STEPS.huevos = {
  fa: [
    'پیاز را ریز خرد کنید و در کمی روغن ۵ دقیقه تفت دهید. فلفل تند (به اندازه‌ی دلخواه) را اضافه کنید.',
    'گوجه را رنده یا ریز خرد کنید، اضافه کنید و ۸ دقیقه بپزید تا سس غلیظ شود. نمک بزنید.',
    'لوبیا سیاه پخته یا کنسروی را جدا گرم کنید و کمی له کنید.',
    'نان تورتیا را در تابه‌ی خشک چند ثانیه گرم کنید.',
    'تخم‌مرغ‌ها را در تابه نیمرو کنید.',
    'روی هر تورتیا لوبیا، تخم‌مرغ و سس گوجه بریزید. با آووکادو یا پنیر (اختیاری) سرو کنید.'
  ],
  en: [
    'Finely chop the onion and soften in a little oil for 5 minutes; add chili to taste.',
    'Grate or finely chop the tomatoes, add and cook 8 minutes into a thick salsa. Salt.',
    'Warm the cooked or canned black beans separately and mash lightly.',
    'Warm the tortillas in a dry pan for a few seconds.',
    'Fry the eggs.',
    'Top each tortilla with beans, an egg and the tomato salsa. Serve with avocado or cheese (optional).'
  ],
  tfa: 'صبحانه‌ی آخر هفته؛ پروتئین و فیبرش اون‌قدر زیاده که تا عصر سیرتون نگه می‌داره. برای بچه‌ها فلفل تند نزنید.',
  ten: 'A weekend breakfast with so much protein and fibre it keeps you full all afternoon. Skip the chili for kids.'
};

applySteps();
