/* Dish photos from Wikimedia Commons under free licences; credit is shown on each recipe.
   img/s = small (lists), img/l = large (recipe). Dishes not listed show their emoji. */
const PHOTOS = {
 "ghormeh": {
  "by": "عکس آزمایشی کاربر",
  "lic": "فقط برای تست",
  "src": "",
  "own": true
 },
 "gheimeh": {
  "by": "Diako1971",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Gheyme.jpg"
 },
 "kuku": {
  "by": "Sonabona",
  "lic": "CC0",
  "src": "https://commons.wikimedia.org/wiki/File:Kuku_Sabzi_(Iranian_food).jpg"
 },
 "ash_reshteh": {
  "by": "MRG90",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Ash_reshteh.jpg"
 },
 "mirza": {
  "by": "Diako1971",
  "lic": "CC BY-SA 3.0",
  "src": "https://commons.wikimedia.org/wiki/File:Mirza-Qasemi_dish.jpg"
 },
 "joojeh": {
  "by": "Nasser-sadeghi",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Joojeh-kabab.JPG"
 },
 "zereshk_polo": {
  "by": "Ser Amantio di Nicolao",
  "lic": "CC BY-SA 3.0",
  "src": "https://commons.wikimedia.org/wiki/File:Chicken_kebab_with_zereshk_polo.jpg"
 },
 "baghali": {
  "by": "عکس آزمایشی کاربر",
  "lic": "فقط برای تست",
  "src": "",
  "own": true
 },
 "fesenjan": {
  "by": "stringparts",
  "lic": "CC BY 2.0",
  "src": "https://commons.wikimedia.org/wiki/File:Khoresht-e_fesenjan.jpg"
 },
 "pomodoro": {
  "by": "Dr.Conati",
  "lic": "Public domain",
  "src": "https://commons.wikimedia.org/wiki/File:Spaghettata.JPG"
 },
 "risotto": {
  "by": "Karen and Brad Emerson",
  "lic": "CC BY 2.0",
  "src": "https://commons.wikimedia.org/wiki/File:Mushroom_risotto_(3990739885).jpg"
 },
 "minestrone": {
  "by": "Katrin Morenz from Aachen, Deutschland",
  "lic": "CC BY-SA 2.0",
  "src": "https://commons.wikimedia.org/wiki/File:Minestrone_soup.jpg"
 },
 "tacos": {
  "by": "Larry Miller",
  "lic": "CC BY-SA 2.0",
  "src": "https://commons.wikimedia.org/wiki/File:001_Tacos_de_carnitas,_carne_asada_y_al_pastor.jpg"
 },
 "burrito_bowl": {
  "by": "Missvain",
  "lic": "CC BY 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Los_Gallitos_-_October_31_2022_-_Sarah_Stierch_04.jpg"
 },
 "teriyaki": {
  "by": "Prayitno / Thank you for (12 millions +) view from Los Angel",
  "lic": "CC BY 2.0",
  "src": "https://commons.wikimedia.org/wiki/File:Grilled_Teriyaki_Salmon_(10900376705).jpg"
 },
 "oyakodon": {
  "by": "Ocdp",
  "lic": "CC0",
  "src": "https://commons.wikimedia.org/wiki/File:Oyakodon_003.jpg"
 },
 "chana": {
  "by": "Billjones94",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Simple_chana_masala.jpg"
 },
 "dal": {
  "by": "Yummy O Yummy",
  "lic": "CC BY 2.0",
  "src": "https://commons.wikimedia.org/wiki/File:Dal_Palak_Spinach_and_lentil_curry_(15914333462).jpg"
 },
 "palak_paneer": {
  "by": "DreamyFlutura11",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Palak_Paneer_(Cottage_cheese_in_spinach_gravy).jpg"
 },
 "tikka": {
  "by": "Kelly Sue",
  "lic": "CC BY 2.0",
  "src": "https://commons.wikimedia.org/wiki/File:Chicken_Tikka_Masala_KellySue.JPG"
 },
 "green_curry": {
  "by": "Guilhem Vellut from Paris, France",
  "lic": "CC BY 2.0",
  "src": "https://commons.wikimedia.org/wiki/File:Green_Curry,_Siam_House,_Paris_002.jpg"
 },
 "pad_thai": {
  "by": "Takeaway",
  "lic": "CC BY-SA 3.0",
  "src": "https://commons.wikimedia.org/wiki/File:Phat_Thai_kung_Chang_Khien_street_stall.jpg"
 },
 "fried_rice": {
  "by": "ProjectManhattan",
  "lic": "CC BY-SA 3.0",
  "src": "https://commons.wikimedia.org/wiki/File:Fried_rice_with_egg.jpg"
 },
 "kung_pao": {
  "by": "N509FZ",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Kung_Pao_Chicken_at_Yujiayan_Restaurant_(20230510123120).jpg"
 },
 "menemen": {
  "by": "E4024",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Turkish_egg_dish_Menemen.jpg"
 },
 "mercimek": {
  "by": "E4024",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Mercimek_soup_(filtered).jpg"
 },
 "imam_bayildi": {
  "by": "E4024",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Imam_bay%C4%B1ld%C4%B1.jpg"
 },
 "tabbouleh": {
  "by": "cyclonebill",
  "lic": "CC BY-SA 2.0",
  "src": "https://commons.wikimedia.org/wiki/File:Flickr_-_cyclonebill_-_Tabbouleh.jpg"
 },
 "tortilla_es": {
  "by": "Kent Wang",
  "lic": "CC BY-SA 2.0",
  "src": "https://commons.wikimedia.org/wiki/File:Tortilla_de_patata_-_San_Sebasti%C3%A1n.jpg"
 },
 "paella": {
  "by": "Tsumugii",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Paella_Mixta_at_Celler_sa_Premsa.jpg"
 },
 "tagine": {
  "by": "Turajski",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Vegetable_Tagine.jpg"
 },
 "ratatouille": {
  "by": "Marcus Guimarães",
  "lic": "CC BY 2.0",
  "src": "https://commons.wikimedia.org/wiki/File:Ratatouille.jpg"
 },
 "bibimbap": {
  "by": "Sous Chef",
  "lic": "CC BY 2.0",
  "src": "https://commons.wikimedia.org/wiki/File:Dolsot-bibimbap.jpg"
 },
 "shakshuka": {
  "by": "Calliopejen1",
  "lic": "CC BY-SA 3.0",
  "src": "https://commons.wikimedia.org/wiki/File:Shakshuka_by_Calliopejen1.jpg"
 },
 "salmon_bowl": {
  "by": "Benreis",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Lachs_Bowl_Karches.jpg"
 },
 "ceviche": {
  "by": "Waterloo1883",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Ceviche_01211.jpg"
 },
 "lentil_salad": {
  "by": "Benoît Prieur",
  "lic": "CC0",
  "src": "https://commons.wikimedia.org/wiki/File:Salade_de_lentilles,_potimarron_r%C3%B4ti_et_Feta.jpg"
 },
 "kotlet": {
  "by": "dynamosquito from France",
  "lic": "CC BY-SA 2.0",
  "src": "https://commons.wikimedia.org/wiki/File:Kotlet_(3119520131).jpg"
 },
 "kashk_bademjan": {
  "by": "مانفی",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Kashk_e_Badamjan.jpg"
 },
 "olvieh": {
  "by": "Jacek Halicki",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:2023_Sa%C5%82atka_jarzynowa_(1).jpg"
 },
 "abgoosht": {
  "by": "Emesik",
  "lic": "CC BY-SA 3.0",
  "src": "https://commons.wikimedia.org/wiki/File:Dizi_plate.jpg"
 },
 "koobideh": {
  "by": "Benreis",
  "lic": "CC BY 3.0",
  "src": "https://commons.wikimedia.org/wiki/File:Chelo_Kabab_Soltani_Berlin_Kourosh.jpg"
 },
 "tahchin": {
  "by": "Roozitaa",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Making_Tahchin.jpg"
 },
 "baghali_polo": {
  "by": "مانفی",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Baghala_polo.jpg"
 },
 "dolmeh": {
  "by": "Aykhan Zayedzadeh",
  "lic": "CC BY 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Three_Sisters_Dolma,_Baku.jpg"
 },
 "khoresh_bademjan": {
  "by": "مانفی",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Khoresh_bademjan.jpg"
 },
 "kuku_sib": {
  "by": "Danimoso",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:%DA%A9%D9%88%DA%A9%D9%88_%D8%B3%DB%8C%D8%A8_%D8%B2%D9%85%DB%8C%D9%86%DB%8C.jpg"
 },
 "nargesi": {
  "by": "Reza babaeian",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Nargesi_omelette.jpg"
 },
 "chili_us": {
  "by": "JIP",
  "lic": "CC BY-SA 3.0",
  "src": "https://commons.wikimedia.org/wiki/File:Chili_con_carne_in_Helsinki.jpg"
 },
 "mac_cheese": {
  "by": "Sumeet Jain from San Francisco, USA",
  "lic": "CC BY-SA 2.0",
  "src": "https://commons.wikimedia.org/wiki/File:Macaroni_and_cheese_(2)_(cropped).jpg"
 },
 "caesar": {
  "by": "JIP",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Chicken_Caesar_salad_at_the_office.jpg"
 },
 "sheet_pan": {
  "by": "Daderot",
  "lic": "CC0",
  "src": "https://commons.wikimedia.org/wiki/File:Chicken_and_vegetables,_roasted_-_Massachusetts.jpg"
 },
 "chicken_soup": {
  "by": "Nichijyou123",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Chicken_Noodle_Soup_US.jpg"
 },
 "wrap": {
  "by": "Takeaway",
  "lic": "CC BY-SA 3.0",
  "src": "https://commons.wikimedia.org/wiki/File:Smoked_chicken_and_avocado_wrap.jpg"
 },
 "tofu_broccoli": {
  "by": "Miscellaneous contributor",
  "lic": "CC BY-SA 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Baked_Tofu_with_Broccoli_and_Rice.jpg"
 },
 "burger": {
  "by": "Mosa Meat",
  "lic": "CC BY 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Cultivated_hamburger,_2013.jpg"
 },
 "salmon_sweet": {
  "by": "Missvain",
  "lic": "CC BY 4.0",
  "src": "https://commons.wikimedia.org/wiki/File:Layla_and_Friends_Volume_13_with_Sons_%26_Daughters_-_Stierch.jpg"
 },
 "omlet": {
  "by": "عکس آزمایشی کاربر",
  "lic": "فقط برای تست",
  "src": "",
  "own": true
 }
};
