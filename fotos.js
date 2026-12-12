/* Fotos von Wikimedia Commons (freie Lizenzen, Urheber steht beim Rezept). Erzeugt mit der Fotosuche, Auswahl von Hand. */
const FOTOS = {
"f_porridge": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Porrrrrrage.jpg/500px-Porrrrrrage.jpg",
"by": "Comotoze",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Porrrrrrage.jpg"
},
"f_eierspeis": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Tasted_multi_grain_bread_with_scrambled_eggs_and_tea_%28Chai%29_from_Tamil_Nadu.jpg/500px-Tasted_multi_grain_bread_with_scrambled_eggs_and_tea_%28Chai%29_from_Tamil_Nadu.jpg",
"by": "PJeganathan",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Tasted_multi_grain_bread_with_scrambled_eggs_and_tea_(Chai)_from_Tamil_Nadu.jpg"
},
"f_topfenbowl": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Muesli_with_Berries.jpg/500px-Muesli_with_Berries.jpg",
"by": "David Stewart",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Muesli_with_Berries.jpg"
},
"f_overnight": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/-2019-02-07_Overnight_Oats%2C_Cromer.JPG/500px--2019-02-07_Overnight_Oats%2C_Cromer.JPG",
"by": "Kolforn (Kolforn)\nI'd appreciate if you could mail me (Kolforn@gmail.com) if you",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:-2019-02-07_Overnight_Oats,_Cromer.JPG"
},
"f_palatschinken": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Palatschinke.jpg/500px-Palatschinke.jpg",
"by": "User:Karl Gruber/Credits",
"lic": "Public domain",
"page": "https://commons.wikimedia.org/wiki/File:Palatschinke.jpg"
},
"f_omelett": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Ham_%26_Cheddar_Omelet_%283%29_%2824403025698%29.jpg/500px-Ham_%26_Cheddar_Omelet_%283%29_%2824403025698%29.jpg",
"by": "John Freeman",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Ham_%26_Cheddar_Omelet_(3)_(24403025698).jpg"
},
"f_huettenkaese": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Tuna_salad_sandwich.jpg/500px-Tuna_salad_sandwich.jpg",
"by": "jeffreyw",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Tuna_salad_sandwich.jpg"
},
"f_kaiserschmarrn": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/2015_0731_Kaiserschmarrn_Apfelso%C3%9Fe_Edelweissh%C3%BCtte_S%C3%B6lden.jpg/500px-2015_0731_Kaiserschmarrn_Apfelso%C3%9Fe_Edelweissh%C3%BCtte_S%C3%B6lden.jpg",
"by": "Takeaway",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:2015_0731_Kaiserschmarrn_Apfelso%C3%9Fe_Edelweissh%C3%BCtte_S%C3%B6lden.jpg"
},
"f_shakshuka": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Shakshuka_by_Calliopejen1.jpg/500px-Shakshuka_by_Calliopejen1.jpg",
"by": "Calliopejen1",
"lic": "CC BY-SA 3.0",
"page": "https://commons.wikimedia.org/wiki/File:Shakshuka_by_Calliopejen1.jpg"
},
"f_frenchtoast": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Fruity_French_Toast_-_Muffin_Break_2026-06-16.jpg/500px-Fruity_French_Toast_-_Muffin_Break_2026-06-16.jpg",
"by": "Andy Li",
"lic": "CC0",
"page": "https://commons.wikimedia.org/wiki/File:Fruity_French_Toast_-_Muffin_Break_2026-06-16.jpg"
},
"f_bircher": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Muesli.jpg/500px-Muesli.jpg",
"by": "Original description was: I, VirtualSteve took this photograph on February 19, 2",
"lic": "CC BY-SA 2.5",
"page": "https://commons.wikimedia.org/wiki/File:Muesli.jpg"
},
"s_shake": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Milkshake_med_banan%2C_kaffe_og_chokolade.jpg/500px-Milkshake_med_banan%2C_kaffe_og_chokolade.jpg",
"by": "cyclonebill from Copenhagen, Denmark",
"lic": "CC BY-SA 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Milkshake_med_banan,_kaffe_og_chokolade.jpg"
},
"s_kakaotopfen": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Chocolate_pudding_with_a_butterfly.jpg/500px-Chocolate_pudding_with_a_butterfly.jpg",
"by": "E4024",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Chocolate_pudding_with_a_butterfly.jpg"
},
"s_thunfischbrot": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Mmm..._tuna_salad_on_rye.jpg/500px-Mmm..._tuna_salad_on_rye.jpg",
"by": "jeffreyw",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Mmm..._tuna_salad_on_rye.jpg"
},
"s_skyrnuss": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Skyr_bought_in_the_grocery_store.jpg/500px-Skyr_bought_in_the_grocery_store.jpg",
"by": "SkylerWang",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Skyr_bought_in_the_grocery_store.jpg"
},
"s_schinkentoast": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Ham_%26_cheese_toasted_sandwich_-_Potatoast_2026-05-02.jpg/500px-Ham_%26_cheese_toasted_sandwich_-_Potatoast_2026-05-02.jpg",
"by": "Andy Li",
"lic": "CC0",
"page": "https://commons.wikimedia.org/wiki/File:Ham_%26_cheese_toasted_sandwich_-_Potatoast_2026-05-02.jpg"
},
"s_liptauer": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Liptauer.jpg/500px-Liptauer.jpg",
"by": "unbekannt",
"lic": "Public domain",
"page": "https://commons.wikimedia.org/wiki/File:Liptauer.jpg"
},
"s_beerenshake": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Kid_friendly_green_smoothie_in_a_personalized_glass_with_spinach%2C_Greek_yogurt%2C_frozen_blueberries%2C_blackberries_and_strawberries_and_berries%2C_banana_in_a_glass_bowl_on_a_wood_table_%2816225943125%29.jpg/500px-thumbnail.jpg",
"by": "Personal Creations",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Kid_friendly_green_smoothie_in_a_personalized_glass_with_spinach,_Greek_yogurt,_frozen_blueberries,_blackberries_and_strawberries_and_berries,_banana_in_a_glass_bowl_on_a_wood_table_(16225943125).jpg"
},
"s_eiaufstrich": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Egg_Salad_Sandwich.jpg/500px-Egg_Salad_Sandwich.jpg",
"by": "Kiwima",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Egg_Salad_Sandwich.jpg"
},
"s_apfeltopfen": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Skyr.is_me%C3%B0_vanillu.jpg/500px-Skyr.is_me%C3%B0_vanillu.jpg",
"by": "Schnee (talk)",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Skyr.is_me%C3%B0_vanillu.jpg"
},
"s_sardinen": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Sardines_et_pain_grill%C3%A9_01.jpg/500px-Sardines_et_pain_grill%C3%A9_01.jpg",
"by": "Arnaud 25",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Sardines_et_pain_grill%C3%A9_01.jpg"
},
"h_haehnchenreis": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Friday_dinner_-_Curry_chicken_with_bell_peppers_and_rice_-_01.jpg/500px-Friday_dinner_-_Curry_chicken_with_bell_peppers_and_rice_-_01.jpg",
"by": "Infrogmation of New Orleans",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Friday_dinner_-_Curry_chicken_with_bell_peppers_and_rice_-_01.jpg"
},
"h_huehnercurry": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Japanese_style_chicken_curry_with_rice_of_Nakau.JPG/500px-Japanese_style_chicken_curry_with_rice_of_Nakau.JPG",
"by": "Tokumeigakarinoaoshima",
"lic": "CC0",
"page": "https://commons.wikimedia.org/wiki/File:Japanese_style_chicken_curry_with_rice_of_Nakau.JPG"
},
"h_putengeschnetzeltes": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Z%C3%BCrcher_Geschnetzeltes_at_Zur_rote_Buech.jpg/500px-Z%C3%BCrcher_Geschnetzeltes_at_Zur_rote_Buech.jpg",
"by": "Jpatokal",
"lic": "CC BY-SA 3.0",
"page": "https://commons.wikimedia.org/wiki/File:Z%C3%BCrcher_Geschnetzeltes_at_Zur_rote_Buech.jpg"
},
"h_keulen": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Uncooked_chicken_legs.jpg/500px-Uncooked_chicken_legs.jpg",
"by": "micsten",
"lic": "CC BY-SA 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Uncooked_chicken_legs.jpg"
},
"h_wraps": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Smoked_chicken_and_avocado_wrap.jpg/500px-Smoked_chicken_and_avocado_wrap.jpg",
"by": "Takeaway",
"lic": "CC BY-SA 3.0",
"page": "https://commons.wikimedia.org/wiki/File:Smoked_chicken_and_avocado_wrap.jpg"
},
"h_teriyaki": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg/500px-Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg",
"by": "CNEcija12345",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg"
},
"h_backhendl": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Backhendl_2.JPG/500px-Backhendl_2.JPG",
"by": "Brücke-Osteuropa",
"lic": "CC0",
"page": "https://commons.wikimedia.org/wiki/File:Backhendl_2.JPG"
},
"h_auflauf": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Pastitsio_homemade.jpg/500px-Pastitsio_homemade.jpg",
"by": "Sam Bailey",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Pastitsio_homemade.jpg"
},
"h_leber": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Chicken_Livers.jpg/500px-Chicken_Livers.jpg",
"by": "Joe Foodie",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Chicken_Livers.jpg"
},
"h_chili": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Chili_con_carne_with_pasta.jpg/500px-Chili_con_carne_with_pasta.jpg",
"by": "JIP",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Chili_con_carne_with_pasta.jpg"
},
"h_bolognese": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Spaghetti_Bolognese_von_Unico_Tauberbischofsheim.jpg/500px-Spaghetti_Bolognese_von_Unico_Tauberbischofsheim.jpg",
"by": "Triplec85",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Spaghetti_Bolognese_von_Unico_Tauberbischofsheim.jpg"
},
"h_laibchen": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/020230716_Frikadelle_mit_Gem%C3%BCse_und_Kartoffeln.jpg/500px-020230716_Frikadelle_mit_Gem%C3%BCse_und_Kartoffeln.jpg",
"by": "Silar",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:020230716_Frikadelle_mit_Gem%C3%BCse_und_Kartoffeln.jpg"
},
"h_burritobowl": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Steak_burrito_bowl_at_La_Casa_Restaurant_in_Sonoma%2C_California_-_Sarah_Stierch_03.jpg/500px-Steak_burrito_bowl_at_La_Casa_Restaurant_in_Sonoma%2C_California_-_Sarah_Stierch_03.jpg",
"by": "Missvain",
"lic": "CC BY 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Steak_burrito_bowl_at_La_Casa_Restaurant_in_Sonoma,_California_-_Sarah_Stierch_03.jpg"
},
"h_rindpfanne": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Beef_and_broccoli_stir_fry.jpg/500px-Beef_and_broccoli_stir_fry.jpg",
"by": "Joy",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Beef_and_broccoli_stir_fry.jpg"
},
"h_schnitzel": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Wiener_Schnitzel_mit_Sardelle_in_Dresden.JPG/500px-Wiener_Schnitzel_mit_Sardelle_in_Dresden.JPG",
"by": "Brücke-Osteuropa",
"lic": "CC0",
"page": "https://commons.wikimedia.org/wiki/File:Wiener_Schnitzel_mit_Sardelle_in_Dresden.JPG"
},
"h_cevapcici": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Pazarski_%C4%87evapi_-_cevapcici_from_Novi_Pazar_%28Serbia%29_03.jpg/500px-Pazarski_%C4%87evapi_-_cevapcici_from_Novi_Pazar_%28Serbia%29_03.jpg",
"by": "Miomir Magdevski",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Pazarski_%C4%87evapi_-_cevapcici_from_Novi_Pazar_(Serbia)_03.jpg"
},
"h_burger": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Cheeseburger.jpg/500px-Cheeseburger.jpg",
"by": "Renee Comet (photographer)",
"lic": "Public domain",
"page": "https://commons.wikimedia.org/wiki/File:Cheeseburger.jpg"
},
"h_ofenlachs": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Grilled_Salmon_%2815950616571%29.jpg/500px-Grilled_Salmon_%2815950616571%29.jpg",
"by": "Prayitno / Thank you for (12 millions +) view from Los Angeles, USA",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Grilled_Salmon_(15950616571).jpg"
},
"h_thunfischpasta": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Pasta_with_tuna%2C_squash%2C_tomatoes_and_philadelphia_%285896331175%29.jpg/500px-Pasta_with_tuna%2C_squash%2C_tomatoes_and_philadelphia_%285896331175%29.jpg",
"by": "Luca Nebuloni from Milan, Italy",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Pasta_with_tuna,_squash,_tomatoes_and_philadelphia_(5896331175).jpg"
},
"h_seelachs": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/-2019-05-17_Fennel_breadcrumb_crusted_coley_fillet_%282%29.JPG/500px--2019-05-17_Fennel_breadcrumb_crusted_coley_fillet_%282%29.JPG",
"by": "Kolforn (Kolforn)\nI'd appreciate if you could mail me (Kolforn@gmail.com) if you",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:-2019-05-17_Fennel_breadcrumb_crusted_coley_fillet_(2).JPG"
},
"h_lachsnudeln": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Baked_salmon_with_marinade_and_pasta_carbonara.jpg/500px-Baked_salmon_with_marinade_and_pasta_carbonara.jpg",
"by": "N1NJ4",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Baked_salmon_with_marinade_and_pasta_carbonara.jpg"
},
"h_thunfischsalat": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Tuna_pasta_salad.jpg/500px-Tuna_pasta_salad.jpg",
"by": "FotoosVanRobin from Netherlands",
"lic": "CC BY-SA 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Tuna_pasta_salad.jpg"
},
"h_kaesespaetzle": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/2015_0718_K%C3%A4sesp%C3%A4tzle_S%C3%B6lden.jpg/500px-2015_0718_K%C3%A4sesp%C3%A4tzle_S%C3%B6lden.jpg",
"by": "Takeaway",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:2015_0718_K%C3%A4sesp%C3%A4tzle_S%C3%B6lden.jpg"
},
"h_frittata": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Frittata_04.jpg/500px-Frittata_04.jpg",
"by": "Key West Wedding Photography",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Frittata_04.jpg"
},
"h_topfenknoedel": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Topfenkn%C3%B6del.JPG/500px-Topfenkn%C3%B6del.JPG",
"by": "Brücke-Osteuropa",
"lic": "CC0",
"page": "https://commons.wikimedia.org/wiki/File:Topfenkn%C3%B6del.JPG"
},
"h_spinatei": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/W%C3%BCrzspinat%2C_Salzkartoffeln_und_Spiegeleier.jpg/500px-W%C3%BCrzspinat%2C_Salzkartoffeln_und_Spiegeleier.jpg",
"by": "Xipolis",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:W%C3%BCrzspinat,_Salzkartoffeln_und_Spiegeleier.jpg"
},
"h_erdaepfeltopfen": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Kartoffeln-quark.jpg/500px-Kartoffeln-quark.jpg",
"by": "abnehmen.net",
"lic": "CC BY-SA 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Kartoffeln-quark.jpg"
},
"h_dal": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Rice_and_Dal_Makhni.jpg/500px-Rice_and_Dal_Makhni.jpg",
"by": "Soumendra Kumar Sahoo",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:Rice_and_Dal_Makhni.jpg"
},
"h_kichererbsen": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Couscous_with_curried_chickpeas.jpg/500px-Couscous_with_curried_chickpeas.jpg",
"by": "Stacy Spensley",
"lic": "CC BY 2.0",
"page": "https://commons.wikimedia.org/wiki/File:Couscous_with_curried_chickpeas.jpg"
},
"h_linsenbolo": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Spaghetti_Bolognese_-_Figaros%2C_Brighton_2023-10-06.jpg/500px-Spaghetti_Bolognese_-_Figaros%2C_Brighton_2023-10-06.jpg",
"by": "Andy Li",
"lic": "CC0",
"page": "https://commons.wikimedia.org/wiki/File:Spaghetti_Bolognese_-_Figaros,_Brighton_2023-10-06.jpg"
},
"h_quesadillas": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/At_Long_Island_2023_267.jpg/500px-At_Long_Island_2023_267.jpg",
"by": "Photograph by Mike Peel (www.mikepeel.net).",
"lic": "CC BY-SA 4.0",
"page": "https://commons.wikimedia.org/wiki/File:At_Long_Island_2023_267.jpg"
},
"h_linseneintopf": {
"s": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Linseneintopf_mit_Blutwurst_1.JPG/500px-Linseneintopf_mit_Blutwurst_1.JPG",
"by": "Brücke-Osteuropa",
"lic": "CC0",
"page": "https://commons.wikimedia.org/wiki/File:Linseneintopf_mit_Blutwurst_1.JPG"
}
};
