const CARD_VERSION = "1.3.0";

const TRANSLATIONS = {"af":{"title":"3D Astronomiese Sterrewag","sun":"Son","moon":"Maan","aurora":"Aurora-voorspelling","events":"Sterrekundige gebeure","elevation":"Hoogte","illumination":"Verlig","kp_index":"Kp Indeks","aurora_low":"Laag (stil)","aurora_moderate":"Matig (hoë breedtegrade)","aurora_high":"Hoog (middel breedtegrade)","aurora_storm":"Geomagnetiese storm!","today":"Vandag!","in_days_one":"in {days} dag","in_days_other":"oor {days} dae","reset_view":"Stel aansig terug","auto_rotate":"Draai","loading_3d":"Laai tans 3D-modelle...","webgl_error":"Three.js / WebGL nie beskikbaar nie. Installeer Shared Three.js Resource.","editor_title":"Kaart titel","editor_sun":"Son Entiteit","editor_moon":"Maan-entiteit (opsioneel)","editor_aurora":"Aurora / Kp-entiteit (opsioneel)","editor_kp_demo":"Demo Kp-indeks (0-9)","editor_rotate":"Outo-draai toneel","editor_events":"Wys astronomiese gebeure","phases":{"new_moon":"Nuwe Maan","waxing_crescent":"Waxing Crescent","first_quarter":"Eerste Kwartaal","waxing_gibbous":"Waxing Gibbous","full_moon":"Volmaan","waning_gibbous":"Afnemende Gibbous","last_quarter":"Laaste Kwartaal","waning_crescent":"Afnemende halfmaan"},"events_list":{"march_equinox":"Maart Equinox","june_solstice":"Junie-sonstilstand","september_equinox":"September Equinox","december_solstice":"Desember sonstilstand","quadrantids":"Kwadrantiede","lyrids":"Lyrids","eta_aquariids":"Eta Aquariids","perseids":"Perseids","orionids":"Orioniede","leonids":"Leoniede","geminids":"Tweeling","ursids":"Ursids"},"editor_height":"Uitsigpoorthoogte (px)","constellations_btn":"Konstellasies","planets_btn":"Planete","editor_constellations":"Wys 3D-konstellasies","editor_planets":"Wys Planete","constellations":{"orion":"Orion","ursa_major":"Groot Doer","cassiopeia":"Cassiopeia","taurus":"Stier","gemini":"Tweeling","leo":"Leeu","scorpius":"Skerpioen","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Suiderkruis","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermiljoenvoël (Zhuque)","baihu":"Wit Tier (Baihu)","xuanwu":"Swart Skilpad (Xuanwu)"},"planets":{"mercury":"Mercurius","venus":"Venus","mars":"Mars","jupiter":"Jupiter","saturn":"Saturnus"}},"ar":{"title":"المرصد الفلكي ثلاثي الأبعاد","sun":"الشمس","moon":"القمر","aurora":"توقعات أورورا","events":"الأحداث الفلكية","elevation":"الارتفاع","illumination":"مضيئة","kp_index":"مؤشر كي بي","aurora_low":"منخفض (هادئ)","aurora_moderate":"معتدلة (خطوط العرض العالية)","aurora_high":"عالية (خطوط العرض الوسطى)","aurora_storm":"العاصفة الجيومغناطيسية!","today":"اليوم!","in_days_one":"في يوم واحد {days}","in_days_other":"في {days} يوما","reset_view":"إعادة ضبط العرض","auto_rotate":"تدوير","loading_3d":"جارٍ تحميل النماذج ثلاثية الأبعاد...","webgl_error":"Three.js / WebGL غير متوفر. تثبيت موارد Three.js المشتركة.","editor_title":"عنوان البطاقة","editor_sun":"كيان الشمس","editor_moon":"كيان القمر (اختياري)","editor_aurora":"كيان أورورا / Kp (اختياري)","editor_kp_demo":"مؤشر Kp التجريبي (0-9)","editor_rotate":"مشهد التدوير التلقائي","editor_events":"عرض الأحداث الفلكية","phases":{"new_moon":"القمر الجديد","waxing_crescent":"الهلال المصبح","first_quarter":"الربع الأول","waxing_gibbous":"الصبح جيبوس","full_moon":"اكتمال القمر","waning_gibbous":"يتضاءل جيبوس","last_quarter":"الربع الأخير","waning_crescent":"الهلال المتضاءل"},"events_list":{"march_equinox":"الاعتدال مارس","june_solstice":"الانقلاب يونيو","september_equinox":"الاعتدال سبتمبر","december_solstice":"الانقلاب ديسمبر","quadrantids":"رباعيات","lyrids":"القيثارات","eta_aquariids":"إيتا الدلويات","perseids":"البرشاويات","orionids":"أوريونيدس","leonids":"ليونيدز","geminids":"جيمينيدز","ursids":"Ursids"},"editor_height":"ارتفاع إطار العرض (بكسل)","constellations_btn":"الأبراج","planets_btn":"الكواكب","editor_constellations":"عرض الأبراج ثلاثية الأبعاد","editor_planets":"عرض الكواكب","constellations":{"orion":"أوريون","ursa_major":"الدب الأكبر","cassiopeia":"ذات الكرسي","taurus":"برج الثور","gemini":"الجوزاء","leo":"ليو","scorpius":"برج العقرب","cygnus":"الدجاجة","lyra":"ليرا (فيجا)","aquila":"أكويلا (النسر)","draco":"دراكو","canis_major":"كانيس ميجور (سيريوس)","crux":"الصليب الجنوبي","qinglong":"التنين الأزرق (تشينغ لونغ)","zhuque":"الطائر القرمزي (زوكي)","baihu":"النمر الأبيض (بايهو)","xuanwu":"السلحفاة السوداء (شوانوو)"},"planets":{"mercury":"الزئبق","venus":"فينوس","mars":"المريخ","jupiter":"كوكب المشتري","saturn":"زحل"}},"bg":{"title":"3D астрономическа обсерватория","sun":"слънце","moon":"Луна","aurora":"Прогноза за сияние","events":"Астрономически събития","elevation":"надморска височина","illumination":"Осветен","kp_index":"Kp индекс","aurora_low":"Ниско (тихо)","aurora_moderate":"Умерен (високи географски ширини)","aurora_high":"Високи (средни географски ширини)","aurora_storm":"Геомагнитна буря!","today":"Днес!","in_days_one":"за {days} ден","in_days_other":"за {days} дни","reset_view":"Нулиране на изгледа","auto_rotate":"Завъртете","loading_3d":"Зареждат се 3D модели...","webgl_error":"Three.js / WebGL не е наличен. Инсталирайте споделен ресурс Three.js.","editor_title":"Заглавие на картата","editor_sun":"Слънчево образувание","editor_moon":"Лунен субект (по избор)","editor_aurora":"Aurora / Kp Entity (по избор)","editor_kp_demo":"Демо Kp индекс (0-9)","editor_rotate":"Автоматично завъртане на сцена","editor_events":"Показване на астрономически събития","phases":{"new_moon":"Новолуние","waxing_crescent":"Нарастващ полумесец","first_quarter":"Първа четвърт","waxing_gibbous":"Нарастващ Gibbous","full_moon":"Пълнолуние","waning_gibbous":"Намаляващ Гибъс","last_quarter":"Последна четвърт","waning_crescent":"Намаляващ полумесец"},"events_list":{"march_equinox":"Мартенско равноденствие","june_solstice":"Юнско слънцестоене","september_equinox":"Септемврийско равноденствие","december_solstice":"Декемврийско слънцестоене","quadrantids":"Квадрантиди","lyrids":"Лириди","eta_aquariids":"Ета Акварииди","perseids":"Персеиди","orionids":"Ориониди","leonids":"Леониди","geminids":"Джеминиди","ursids":"Урсиди"},"editor_height":"Височина на прозореца за изглед (px)","constellations_btn":"Съзвездия","planets_btn":"Планети","editor_constellations":"Показване на 3D съзвездия","editor_planets":"Покажете планетите","constellations":{"orion":"Орион","ursa_major":"Голяма мечка","cassiopeia":"Касиопея","taurus":"Телец","gemini":"Близнаци","leo":"Лео","scorpius":"Скорпиус","cygnus":"Лебед","lyra":"Лира (Вега)","aquila":"Акуила (Алтаир)","draco":"Драко","canis_major":"Голямо куче (Сириус)","crux":"Южен кръст","qinglong":"Лазурен дракон (Qinglong)","zhuque":"Вермилион птица (Zhuque)","baihu":"Бял тигър (Baihu)","xuanwu":"Черна костенурка (Xuanwu)"},"planets":{"mercury":"Меркурий","venus":"Венера","mars":"Марс","jupiter":"Юпитер","saturn":"Сатурн"}},"bn":{"title":"3D অ্যাস্ট্রোনমিক্যাল অবজারভেটরি","sun":"সূর্য","moon":"চাঁদ","aurora":"অরোরা পূর্বাভাস","events":"জ্যোতির্বিদ্যা সংক্রান্ত ঘটনা","elevation":"উচ্চতা","illumination":"আলোকিত","kp_index":"কেপি সূচক","aurora_low":"নিম্ন (শান্ত)","aurora_moderate":"মাঝারি (উচ্চ অক্ষাংশ)","aurora_high":"উচ্চ (মধ্য অক্ষাংশ)","aurora_storm":"ভূ-চৌম্বকীয় ঝড়!","today":"আজকে !","in_days_one":"{days} দিনের মধ্যে","in_days_other":"{days} দিনের মধ্যে","reset_view":"ভিউ রিসেট করুন","auto_rotate":"ঘোরান","loading_3d":"3D মডেল লোড হচ্ছে...","webgl_error":"Three.js/ WebGL অনুপলব্ধ৷ শেয়ার্ড Three.js রিসোর্স ইনস্টল করুন।","editor_title":"কার্ডের শিরোনাম","editor_sun":"সূর্য সত্তা","editor_moon":"চাঁদ সত্তা (ঐচ্ছিক)","editor_aurora":"অরোরা / কেপি সত্তা (ঐচ্ছিক)","editor_kp_demo":"ডেমো কেপি সূচক (0-9)","editor_rotate":"স্বতঃ-ঘোরান দৃশ্য","editor_events":"জ্যোতির্বিদ্যা সংক্রান্ত ঘটনা দেখান","phases":{"new_moon":"অমাবস্যা","waxing_crescent":"ওয়াক্সিং ক্রিসেন্ট","first_quarter":"প্রথম কোয়ার্টার","waxing_gibbous":"Waxing Gibbous","full_moon":"পূর্ণিমা","waning_gibbous":"ওয়েনিং গিবস","last_quarter":"শেষ কোয়ার্টার","waning_crescent":"ক্ষয়প্রাপ্ত ক্রিসেন্ট"},"events_list":{"march_equinox":"মার্চ বিষুব","june_solstice":"জুন অয়নকাল","september_equinox":"সেপ্টেম্বর বিষুব","december_solstice":"ডিসেম্বর অয়নকাল","quadrantids":"চতুর্ভুজ","lyrids":"লিরিডস","eta_aquariids":"Eta Aquariids","perseids":"পারসিডস","orionids":"অরিওনিডস","leonids":"লিওনিডস","geminids":"জেমিনিডস","ursids":"উরসিডস"},"editor_height":"ভিউপোর্ট উচ্চতা (px)","constellations_btn":"নক্ষত্রপুঞ্জ","planets_btn":"গ্রহ","editor_constellations":"3D নক্ষত্রপুঞ্জ দেখান","editor_planets":"গ্রহ দেখান","constellations":{"orion":"ওরিয়ন","ursa_major":"বিগ ডিপার","cassiopeia":"ক্যাসিওপিয়া","taurus":"বৃষ","gemini":"মিথুন","leo":"লিও","scorpius":"বৃশ্চিক","cygnus":"সিগনাস","lyra":"লিরা (ভেগা)","aquila":"আকিলা (আলটেয়ার)","draco":"ড্রাকো","canis_major":"ক্যানিস মেজর (সিরিয়াস)","crux":"সাউদার্ন ক্রস","qinglong":"আজুর ড্রাগন (কিংলং)","zhuque":"সিঁদুর পাখি (ঝুক)","baihu":"সাদা বাঘ (বাইহু)","xuanwu":"কালো কচ্ছপ (জুয়ানউ)"},"planets":{"mercury":"বুধ","venus":"শুক্র","mars":"মঙ্গল","jupiter":"বৃহস্পতি","saturn":"শনি"}},"ca":{"title":"Observatori Astronòmic 3D","sun":"Sol","moon":"Lluna","aurora":"Previsió Aurora","events":"Esdeveniments Astronòmics","elevation":"Elevació","illumination":"Il·luminat","kp_index":"Índex Kp","aurora_low":"Baixa (tranquil·la)","aurora_moderate":"Moderat (latituds altes)","aurora_high":"Alt (latituds mitjanes)","aurora_storm":"Tempesta geomagnètica!","today":"Avui!","in_days_one":"en {days} dia","in_days_other":"en {days} dies","reset_view":"Restableix la vista","auto_rotate":"Gira","loading_3d":"S'estan carregant models 3D...","webgl_error":"Three.js/WebGL no disponible. Instal·leu el recurs compartit de Three.js.","editor_title":"Títol de la targeta","editor_sun":"Entitat Sun","editor_moon":"Entitat de la Lluna (opcional)","editor_aurora":"Aurora/Entitat Kp (opcional)","editor_kp_demo":"Índex Kp de demostració (0-9)","editor_rotate":"Escena de rotació automàtica","editor_events":"Mostra esdeveniments astronòmics","phases":{"new_moon":"Lluna nova","waxing_crescent":"Creixent Creixent","first_quarter":"Primer trimestre","waxing_gibbous":"Gibosa creixent","full_moon":"Lluna plena","waning_gibbous":"Gibós minvant","last_quarter":"Últim trimestre","waning_crescent":"Creixent minvant"},"events_list":{"march_equinox":"Equinocci de març","june_solstice":"Solstici de juny","september_equinox":"Equinocci de setembre","december_solstice":"Solstici de desembre","quadrantids":"Quadràntids","lyrids":"Lírids","eta_aquariids":"Eta Aquariids","perseids":"Perseides","orionids":"Oriònides","leonids":"Leònides","geminids":"Gemínides","ursids":"Ursids"},"editor_height":"Alçada de la finestra gràfica (px)","constellations_btn":"Constel·lacions","planets_btn":"Planetes","editor_constellations":"Mostra les constel·lacions 3D","editor_planets":"Mostra Planetes","constellations":{"orion":"Orió","ursa_major":"Carro Major","cassiopeia":"Cassiopea","taurus":"Taure","gemini":"Bessons","leo":"Leo","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Àquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Creu del Sud","qinglong":"Drac blau (Qinglong)","zhuque":"Ocell bermell (Zhuque)","baihu":"Tigre blanc (Baihu)","xuanwu":"Tortuga Negra (Xuanwu)"},"planets":{"mercury":"Mercuri","venus":"Venus","mars":"Mart","jupiter":"Júpiter","saturn":"Saturn"}},"cs":{"title":"3D astronomická observatoř","sun":"Slunce","moon":"Měsíc","aurora":"Předpověď polární záře","events":"Astronomické události","elevation":"Nadmořská výška","illumination":"Osvětlené","kp_index":"Kp index","aurora_low":"Nízká (tichá)","aurora_moderate":"Střední (vysoké zeměpisné šířky)","aurora_high":"Vysoká (střední zeměpisné šířky)","aurora_storm":"Geomagnetická bouře!","today":"Dnes!","in_days_one":"za {days} den","in_days_other":"za {days} dní","reset_view":"Obnovit zobrazení","auto_rotate":"Otočit","loading_3d":"Načítání 3D modelů...","webgl_error":"Three.js / WebGL není k dispozici. Nainstalujte sdílený prostředek Three.js.","editor_title":"Název karty","editor_sun":"Sluneční entita","editor_moon":"Entita Měsíce (volitelné)","editor_aurora":"Aurora / entita Kp (volitelné)","editor_kp_demo":"Demo Kp Index (0-9)","editor_rotate":"Automaticky otočit scénu","editor_events":"Zobrazit astronomické události","phases":{"new_moon":"Nový měsíc","waxing_crescent":"Dorůstající půlměsíc","first_quarter":"První čtvrtletí","waxing_gibbous":"Voskování Gibbous","full_moon":"Úplněk","waning_gibbous":"Ubývající Gibbous","last_quarter":"Poslední čtvrtletí","waning_crescent":"Ubývající půlměsíc"},"events_list":{"march_equinox":"Březnová rovnodennost","june_solstice":"Červnový slunovrat","september_equinox":"Září rovnodennost","december_solstice":"Prosincový slunovrat","quadrantids":"Kvadrantidy","lyrids":"Lyridy","eta_aquariids":"Eta Aquariids","perseids":"Perseidy","orionids":"Orionidy","leonids":"Leonidy","geminids":"Geminidy","ursids":"Ursidy"},"editor_height":"Výška výřezu (px)","constellations_btn":"Souhvězdí","planets_btn":"Planety","editor_constellations":"Zobrazit 3D souhvězdí","editor_planets":"Zobrazit planety","constellations":{"orion":"Orion","ursa_major":"Velký vůz","cassiopeia":"Cassiopeia","taurus":"Býk","gemini":"Blíženci","leo":"Leo","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Jižní kříž","qinglong":"Azurový drak (Qinglong)","zhuque":"rumělkový pták (Zhuque)","baihu":"Bílý tygr (Baihu)","xuanwu":"Černá želva (Xuanwu)"},"planets":{"mercury":"Merkur","venus":"Venuše","mars":"Mars","jupiter":"Jupiter","saturn":"Saturn"}},"cy":{"title":"Arsyllfa Seryddol 3D","sun":"Haul","moon":"Lleuad","aurora":"Rhagolwg Aurora","events":"Digwyddiadau Seryddol","elevation":"Uchder","illumination":"Goleuedig","kp_index":"Mynegai Kp","aurora_low":"Isel (Tawel)","aurora_moderate":"Cymedrol (Lredredau Uchel)","aurora_high":"Uchel ( Lledred canol)","aurora_storm":"Storm Geomagnetig!","today":"Heddiw!","in_days_one":"mewn {days} diwrnod","in_days_other":"mewn {days} diwrnod","reset_view":"Ailosod View","auto_rotate":"Cylchdroi","loading_3d":"Wrthi'n llwytho modelau 3D...","webgl_error":"Three.js / WebGL ddim ar gael. Gosod Adnodd Shared Three.js.","editor_title":"Teitl y Cerdyn","editor_sun":"Endid Haul","editor_moon":"Endid lleuad (dewisol)","editor_aurora":"Endid Aurora / Kp (dewisol)","editor_kp_demo":"Mynegai Kp Demo (0-9)","editor_rotate":"Awto-Cylchdroi Golygfa","editor_events":"Dangos Digwyddiadau Seryddol","phases":{"new_moon":"Lleuad Newydd","waxing_crescent":"Cilgant Cwyr","first_quarter":"Chwarter Cyntaf","waxing_gibbous":"Waxing Gibbous","full_moon":"Lleuad Llawn","waning_gibbous":"Gwanu Gibbous","last_quarter":"Chwarter diweddaf","waning_crescent":"Cilgant Waning"},"events_list":{"march_equinox":"Cyhydnos Mawrth","june_solstice":"Heuldro Mehefin","september_equinox":"Cyhydnos Medi","december_solstice":"Heuldro Rhagfyr","quadrantids":"Cwadrantids","lyrids":"Lyrids","eta_aquariids":"Eta Aquariids","perseids":"Perseids","orionids":"Orionidau","leonids":"Leonids","geminids":"Geminids","ursids":"Ursids"},"editor_height":"Uchder Viewport (px)","constellations_btn":"cytserau","planets_btn":"Planedau","editor_constellations":"Dangos cytserau 3D","editor_planets":"Dangos Planedau","constellations":{"orion":"Orion","ursa_major":"Trochwr Mawr","cassiopeia":"Cassiopeia","taurus":"Taurus","gemini":"Gemini","leo":"Leo","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Acwila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Croes Ddeheuol","qinglong":"Ddraig Azure (Qinglong)","zhuque":"Aderyn Vermilion (Zhuque)","baihu":"Teigr Gwyn (Baihu)","xuanwu":"Crwban Du (Xuanwu)"},"planets":{"mercury":"Mercwri","venus":"Venus","mars":"Mawrth","jupiter":"Iau","saturn":"Sadwrn"}},"da":{"title":"3D Astronomisk Observatorium","sun":"Sol","moon":"Måne","aurora":"Aurora vejrudsigt","events":"Astronomiske begivenheder","elevation":"Højde","illumination":"Oplyst","kp_index":"Kp-indeks","aurora_low":"Lav (stille)","aurora_moderate":"Moderat (høje breddegrader)","aurora_high":"Høj (mellem breddegrader)","aurora_storm":"Geomagnetisk storm!","today":"I dag!","in_days_one":"på {days} dag","in_days_other":"på {days} dage","reset_view":"Nulstil visning","auto_rotate":"Roter","loading_3d":"Indlæser 3D-modeller...","webgl_error":"Three.js / WebGL ikke tilgængelig. Installer Shared Three.js-ressource.","editor_title":"Kort titel","editor_sun":"Sun Entity","editor_moon":"Moon Entity (valgfrit)","editor_aurora":"Aurora / Kp Entity (valgfrit)","editor_kp_demo":"Demo Kp-indeks (0-9)","editor_rotate":"Auto-roter scene","editor_events":"Vis astronomiske begivenheder","phases":{"new_moon":"Nymåne","waxing_crescent":"Voksende halvmåne","first_quarter":"Første kvartal","waxing_gibbous":"Voksende Gibbous","full_moon":"Fuldmåne","waning_gibbous":"Aftagende Gibbous","last_quarter":"Sidste kvartal","waning_crescent":"Aftagende halvmåne"},"events_list":{"march_equinox":"marts Jævndøgn","june_solstice":"juni solhverv","september_equinox":"september Jævndøgn","december_solstice":"december solhverv","quadrantids":"Kvadrantider","lyrids":"Lyrids","eta_aquariids":"Eta Aquariids","perseids":"Perseider","orionids":"Orionider","leonids":"Leonider","geminids":"Geminider","ursids":"Ursider"},"editor_height":"Viewport Højde (px)","constellations_btn":"Konstellationer","planets_btn":"Planeter","editor_constellations":"Vis 3D-konstellationer","editor_planets":"Vis planeter","constellations":{"orion":"Orion","ursa_major":"Big Dipper","cassiopeia":"Cassiopeia","taurus":"Tyren","gemini":"Tvillingerne","leo":"Leo","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Sydkors","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"White Tiger (Baihu)","xuanwu":"Sort skildpadde (Xuanwu)"},"planets":{"mercury":"Merkur","venus":"Venus","mars":"Mars","jupiter":"Jupiter","saturn":"Saturn"}},"de":{"title":"3D Astronomie-Observatorium","sun":"Sonne","moon":"Mond","aurora":"Polarlicht-Prognose","events":"Astronomische Ereignisse","elevation":"Höhe","illumination":"Beleuchtet","kp_index":"Kp-Index","aurora_low":"Gering (Ruhig)","aurora_moderate":"Mäßig (Hohe Breiten)","aurora_high":"Hoch (Mittlere Breiten)","aurora_storm":"Geomagnetischer Sturm!","today":"Heute!","in_days_one":"in {days} Tag","in_days_other":"in {days} Tagen","reset_view":"Ansicht zurücksetzen","auto_rotate":"Drehen","loading_3d":"Lade 3D-Modelle...","webgl_error":"Three.js / WebGL nicht verfügbar. Bitte Shared Three.js Resource installieren.","editor_title":"Kartentitel","editor_sun":"Sonnen-Entität","editor_moon":"Mond-Entität (optional)","editor_aurora":"Aurora- / Kp-Entität (optional)","editor_kp_demo":"Demo Kp-Index (0–9)","editor_rotate":"Szene automatisch drehen","editor_events":"Astronomische Ereignisse anzeigen","phases":{"new_moon":"Neumond","waxing_crescent":"Zunehmende Sichel","first_quarter":"Erstes Viertel","waxing_gibbous":"Zunehmender Mond","full_moon":"Vollmond","waning_gibbous":"Abnehmender Mond","last_quarter":"Letztes Viertel","waning_crescent":"Abnehmende Sichel"},"events_list":{"march_equinox":"Frühlings-Tagundnachtgleiche","june_solstice":"Sommersonnenwende","september_equinox":"Herbst-Tagundnachtgleiche","december_solstice":"Wintersonnenwende","quadrantids":"Quadrantiden","lyrids":"Lyriden","eta_aquariids":"Eta-Aquariiden","perseids":"Perseiden","orionids":"Orioniden","leonids":"Leoniden","geminids":"Geminiden","ursids":"Ursiden"},"editor_height":"Kartenhöhe (px)","constellations_btn":"Sternbilder","planets_btn":"Planeten","editor_constellations":"3D-Sternbilder anzeigen","editor_planets":"Planeten anzeigen","constellations":{"orion":"Orion","ursa_major":"Großer Bär","cassiopeia":"Kassiopeia","taurus":"Stier","gemini":"Zwillinge","leo":"Löwe","scorpius":"Skorpion","cygnus":"Schwan","lyra":"Leier (Wega)","aquila":"Adler (Altair)","draco":"Drache","canis_major":"Großer Hund (Sirius)","crux":"Kreuz des Südens","qinglong":"Blauer Drache (Qinglong)","zhuque":"Roter Phönix (Zhuque)","baihu":"Weißer Tiger (Baihu)","xuanwu":"Schwarze Schildkröte (Xuanwu)"},"planets":{"mercury":"Merkur","venus":"Venus","mars":"Mars","jupiter":"Jupiter","saturn":"Saturn"}},"el":{"title":"3D Αστρονομικό Παρατηρητήριο","sun":"Κυρ","moon":"Σελήνη","aurora":"Πρόβλεψη Aurora","events":"Αστρονομικά Γεγονότα","elevation":"Υψόμετρο","illumination":"Φωτισμένο","kp_index":"Δείκτης Kp","aurora_low":"Χαμηλό (Ήσυχο)","aurora_moderate":"Μέτρια (Υψηλά γεωγραφικά πλάτη)","aurora_high":"Υψηλό (μεσαία γεωγραφικά πλάτη)","aurora_storm":"Γεωμαγνητική καταιγίδα!","today":"Σήμερα!","in_days_one":"σε {days} ημέρα","in_days_other":"σε {days} μέρες","reset_view":"Επαναφορά προβολής","auto_rotate":"Περιστροφή","loading_3d":"Φόρτωση μοντέλων 3D...","webgl_error":"Το Three.js / WebGL δεν είναι διαθέσιμο. Εγκαταστήστε το Shared Three.js Resource.","editor_title":"Τίτλος κάρτας","editor_sun":"Ήλιος Οντότητα","editor_moon":"Οντότητα σελήνης (προαιρετικό)","editor_aurora":"Aurora / Kp Entity (προαιρετικό)","editor_kp_demo":"Δείκτης επίδειξης Kp (0-9)","editor_rotate":"Αυτόματη περιστροφή σκηνής","editor_events":"Εμφάνιση Αστρονομικών Γεγονότων","phases":{"new_moon":"Νέα Σελήνη","waxing_crescent":"Ημισέληνος με κερί","first_quarter":"Πρώτο τρίμηνο","waxing_gibbous":"Αποτρίχωση Gibbous","full_moon":"Πανσέληνος","waning_gibbous":"Waning Gibbous","last_quarter":"Τελευταίο τρίμηνο","waning_crescent":"Ημισέληνος που εξαφανίζεται"},"events_list":{"march_equinox":"Ισημερία Μαρτίου","june_solstice":"Ηλιοστάσιο Ιουνίου","september_equinox":"Ισημερία Σεπτεμβρίου","december_solstice":"Ηλιοστάσιο του Δεκεμβρίου","quadrantids":"Τεταρτοσφαίρια","lyrids":"Λυρίδες","eta_aquariids":"Eta Aquariids","perseids":"Περσείδες","orionids":"Ωριωνίδες","leonids":"Λεωνίδες","geminids":"Δίδυμοι","ursids":"Ουρσίδες"},"editor_height":"Ύψος θύρας προβολής (px)","constellations_btn":"Αστερισμοί","planets_btn":"Πλανήτες","editor_constellations":"Εμφάνιση τρισδιάστατων αστερισμών","editor_planets":"Εμφάνιση πλανητών","constellations":{"orion":"Orion","ursa_major":"Μεγάλη Άρκτος","cassiopeia":"Κασσιόπη","taurus":"Ταύρος","gemini":"Δίδυμοι","leo":"Λέων","scorpius":"Σκορπιός","cygnus":"Κύκνος","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Δράκο","canis_major":"Canis Major (Σείριος)","crux":"Σταυρός του Νότου","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"Λευκή Τίγρη (Baihu)","xuanwu":"Μαύρη χελώνα (Xuanwu)"},"planets":{"mercury":"Ερμής","venus":"Αφροδίτη","mars":"Άρης","jupiter":"Δίας","saturn":"Κρόνος"}},"en-GB":{"title":"3D Astronomical Observatory","sun":"Sun","moon":"Moon","aurora":"Aurora Forecast","events":"Astronomical Events","elevation":"Elevation","illumination":"Illuminated","kp_index":"Kp Index","aurora_low":"Low (Quiet)","aurora_moderate":"Moderate (High Latitudes)","aurora_high":"High (Mid Latitudes)","aurora_storm":"Geomagnetic Storm!","today":"Today!","in_days_one":"in {days} day","in_days_other":"in {days} days","reset_view":"Reset View","auto_rotate":"Rotate","loading_3d":"Loading 3D models...","webgl_error":"Three.js / WebGL unavailable. Install Shared Three.js Resource.","editor_title":"Card Title","editor_sun":"Sun Entity","editor_moon":"Moon Entity (optional)","editor_aurora":"Aurora / Kp Entity (optional)","editor_kp_demo":"Demo Kp Index (0-9)","editor_rotate":"Auto-Rotate Scene","editor_events":"Show Astronomical Events","phases":{"new_moon":"New Moon","waxing_crescent":"Waxing Crescent","first_quarter":"First Quarter","waxing_gibbous":"Waxing Gibbous","full_moon":"Full Moon","waning_gibbous":"Waning Gibbous","last_quarter":"Last Quarter","waning_crescent":"Waning Crescent"},"events_list":{"march_equinox":"March Equinox","june_solstice":"June Solstice","september_equinox":"September Equinox","december_solstice":"December Solstice","quadrantids":"Quadrantids","lyrids":"Lyrids","eta_aquariids":"Eta Aquariids","perseids":"Perseids","orionids":"Orionids","leonids":"Leonids","geminids":"Geminids","ursids":"Ursids"},"editor_height":"Viewport Height (px)","constellations_btn":"Constellations","planets_btn":"Planets","editor_constellations":"Show 3D Constellations","editor_planets":"Show Planets","constellations":{"orion":"Orion","ursa_major":"Big Dipper","cassiopeia":"Cassiopeia","taurus":"Taurus","gemini":"Gemini","leo":"Leo","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Southern Cross","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"White Tiger (Baihu)","xuanwu":"Black Tortoise (Xuanwu)"},"planets":{"mercury":"Mercury","venus":"Venus","mars":"Mars","jupiter":"Jupiter","saturn":"Saturn"}},"en":{"title":"3D Astronomical Observatory","sun":"Sun","moon":"Moon","aurora":"Aurora Forecast","events":"Astronomical Events","elevation":"Elevation","illumination":"Illuminated","kp_index":"Kp Index","aurora_low":"Low (Quiet)","aurora_moderate":"Moderate (High Latitudes)","aurora_high":"High (Mid Latitudes)","aurora_storm":"Geomagnetic Storm!","today":"Today!","in_days_one":"in {days} day","in_days_other":"in {days} days","reset_view":"Reset View","auto_rotate":"Rotate","loading_3d":"Loading 3D models...","webgl_error":"Three.js / WebGL unavailable. Install Shared Three.js Resource.","editor_title":"Card Title","editor_sun":"Sun Entity","editor_moon":"Moon Entity (optional)","editor_aurora":"Aurora / Kp Entity (optional)","editor_kp_demo":"Demo Kp Index (0-9)","editor_rotate":"Auto-Rotate Scene","editor_events":"Show Astronomical Events","phases":{"new_moon":"New Moon","waxing_crescent":"Waxing Crescent","first_quarter":"First Quarter","waxing_gibbous":"Waxing Gibbous","full_moon":"Full Moon","waning_gibbous":"Waning Gibbous","last_quarter":"Last Quarter","waning_crescent":"Waning Crescent"},"events_list":{"march_equinox":"March Equinox","june_solstice":"June Solstice","september_equinox":"September Equinox","december_solstice":"December Solstice","quadrantids":"Quadrantids","lyrids":"Lyrids","eta_aquariids":"Eta Aquariids","perseids":"Perseids","orionids":"Orionids","leonids":"Leonids","geminids":"Geminids","ursids":"Ursids"},"editor_height":"Viewport Height (px)","constellations_btn":"Constellations","planets_btn":"Planets","editor_constellations":"Show 3D Constellations","editor_planets":"Show Planets","constellations":{"orion":"Orion","ursa_major":"Big Dipper","cassiopeia":"Cassiopeia","taurus":"Taurus","gemini":"Gemini","leo":"Leo","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Southern Cross","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"White Tiger (Baihu)","xuanwu":"Black Tortoise (Xuanwu)"},"planets":{"mercury":"Mercury","venus":"Venus","mars":"Mars","jupiter":"Jupiter","saturn":"Saturn"}},"eo":{"title":"3D Astronomia Observatorio","sun":"Suno","moon":"Luno","aurora":"Aŭrora Prognozo","events":"Astronomiaj Eventoj","elevation":"Alteco","illumination":"Lumigita","kp_index":"Kp-Indekso","aurora_low":"Malalta (Trankvila)","aurora_moderate":"Modera (Altaj latitudoj)","aurora_high":"Alta (Mezaj Latitudoj)","aurora_storm":"Geomagneta Ŝtormo!","today":"Hodiaŭ!","in_days_one":"en {days} tago","in_days_other":"en {days} tagoj","reset_view":"Restarigi Vidon","auto_rotate":"Rotacii","loading_3d":"Ŝargante 3D-modelojn...","webgl_error":"Three.js / WebGL nedisponebla. Instalu Shared Three.js Resource.","editor_title":"Karto-Titolo","editor_sun":"Suna Ento","editor_moon":"Luna Ento (laŭvola)","editor_aurora":"Aŭrora/Kp-Entaĵo (laŭvola)","editor_kp_demo":"Demo Kp-Indekso (0-9)","editor_rotate":"Aŭtomata Rotaci Sceno","editor_events":"Montru Astronomiajn Eventojn","phases":{"new_moon":"Novluno","waxing_crescent":"Veksanta Lunarko","first_quarter":"Unua Kvarono","waxing_gibbous":"Waxing Gibbous","full_moon":"Plena Luno","waning_gibbous":"Malkreskanta Gibozo","last_quarter":"Lasta Kvarono","waning_crescent":"Malkreskanta Lunarko"},"events_list":{"march_equinox":"Ekvinokso de marto","june_solstice":"Junio Solstico","september_equinox":"Ekvinokso de septembro","december_solstice":"Solstico de decembro","quadrantids":"Kvadrantidoj","lyrids":"Lyrids","eta_aquariids":"Eta Akvariedoj","perseids":"Perseidoj","orionids":"Orionidoj","leonids":"Leonidoj","geminids":"Geminidoj","ursids":"Ursidoj"},"editor_height":"Alteco de vidpunkto (px)","constellations_btn":"Konstelacioj","planets_btn":"Planedoj","editor_constellations":"Montru 3D Konstelaciojn","editor_planets":"Montru Planedojn","constellations":{"orion":"Oriono","ursa_major":"Granda Urso","cassiopeia":"Kasiopeo","taurus":"Taŭro","gemini":"Ĝemeloj","leo":"Leono","scorpius":"Skorpio","cygnus":"Cygnus","lyra":"Liro (Vega)","aquila":"Aquila (Altaro)","draco":"Drako","canis_major":"Canis Major (Siriuso)","crux":"Suda Kruco","qinglong":"Lazura Drako (Qinglong)","zhuque":"Vermiliona Birdo (Zhuque)","baihu":"Blanka Tigro (Baihu)","xuanwu":"Nigra Testudo (Xuanwu)"},"planets":{"mercury":"Merkuro","venus":"Venuso","mars":"Marso","jupiter":"Jupitero","saturn":"Saturno"}},"es-419":{"title":"Observatorio Astronómico 3D","sun":"sol","moon":"luna","aurora":"Pronóstico de auroras","events":"Eventos astronómicos","elevation":"Elevación","illumination":"Iluminado","kp_index":"Índice kp","aurora_low":"Bajo (silencioso)","aurora_moderate":"Moderado (latitudes altas)","aurora_high":"Alta (latitudes medias)","aurora_storm":"¡Tormenta geomagnética!","today":"¡Hoy!","in_days_one":"en {days} dia","in_days_other":"en {days} dias","reset_view":"Restablecer vista","auto_rotate":"rotar","loading_3d":"Cargando modelos 3D...","webgl_error":"Three.js/WebGL no disponible. Instale el recurso compartido Three.js.","editor_title":"Título de la tarjeta","editor_sun":"Entidad Sol","editor_moon":"Entidad lunar (opcional)","editor_aurora":"Entidad Aurora / Kp (opcional)","editor_kp_demo":"Índice de Kp de demostración (0-9)","editor_rotate":"Escena de rotación automática","editor_events":"Mostrar eventos astronómicos","phases":{"new_moon":"luna nueva","waxing_crescent":"Media luna creciente","first_quarter":"Primer trimestre","waxing_gibbous":"Gibosa creciente","full_moon":"luna llena","waning_gibbous":"Gibosa menguante","last_quarter":"Último trimestre","waning_crescent":"Media Luna Menguante"},"events_list":{"march_equinox":"Equinoccio de marzo","june_solstice":"solsticio de junio","september_equinox":"Equinoccio de septiembre","december_solstice":"Solsticio de diciembre","quadrantids":"Cuadrántidas","lyrids":"Líridas","eta_aquariids":"Eta Acuáridas","perseids":"perseidas","orionids":"Oriónidas","leonids":"Leónidas","geminids":"Gemínidas","ursids":"Úrsidas"},"editor_height":"Altura de la ventana gráfica (px)","constellations_btn":"Constelaciones","planets_btn":"Planetas","editor_constellations":"Mostrar constelaciones 3D","editor_planets":"Mostrar planetas","constellations":{"orion":"Orión","ursa_major":"Osa Mayor","cassiopeia":"Casiopea","taurus":"Tauro","gemini":"Géminis","leo":"león","scorpius":"Escorpio","cygnus":"Cisne","lyra":"Lyra (Vega)","aquila":"Aquila (Altaír)","draco":"Draco","canis_major":"Can mayor (Sirio)","crux":"Cruz del Sur","qinglong":"Dragón Azur (Qinglong)","zhuque":"Pájaro bermellón (Zhuque)","baihu":"Tigre Blanco (Baihu)","xuanwu":"Tortuga Negra (Xuanwu)"},"planets":{"mercury":"Mercurio","venus":"venus","mars":"Marte","jupiter":"Júpiter","saturn":"Saturno"}},"es":{"title":"Observatorio Astronómico 3D","sun":"sol","moon":"luna","aurora":"Pronóstico de auroras","events":"Eventos astronómicos","elevation":"Elevación","illumination":"Iluminado","kp_index":"Índice kp","aurora_low":"Bajo (silencioso)","aurora_moderate":"Moderado (latitudes altas)","aurora_high":"Alta (latitudes medias)","aurora_storm":"¡Tormenta geomagnética!","today":"¡Hoy!","in_days_one":"en {days} dia","in_days_other":"en {days} dias","reset_view":"Restablecer vista","auto_rotate":"rotar","loading_3d":"Cargando modelos 3D...","webgl_error":"Three.js/WebGL no disponible. Instale el recurso compartido Three.js.","editor_title":"Título de la tarjeta","editor_sun":"Entidad Sol","editor_moon":"Entidad lunar (opcional)","editor_aurora":"Entidad Aurora / Kp (opcional)","editor_kp_demo":"Índice de Kp de demostración (0-9)","editor_rotate":"Escena de rotación automática","editor_events":"Mostrar eventos astronómicos","phases":{"new_moon":"luna nueva","waxing_crescent":"Media luna creciente","first_quarter":"Primer trimestre","waxing_gibbous":"Gibosa creciente","full_moon":"luna llena","waning_gibbous":"Gibosa menguante","last_quarter":"Último trimestre","waning_crescent":"Media Luna Menguante"},"events_list":{"march_equinox":"Equinoccio de marzo","june_solstice":"solsticio de junio","september_equinox":"Equinoccio de septiembre","december_solstice":"Solsticio de diciembre","quadrantids":"Cuadrántidas","lyrids":"Líridas","eta_aquariids":"Eta Acuáridas","perseids":"perseidas","orionids":"Oriónidas","leonids":"Leónidas","geminids":"Gemínidas","ursids":"Úrsidas"},"editor_height":"Altura de la ventana gráfica (px)","constellations_btn":"Constelaciones","planets_btn":"Planetas","editor_constellations":"Mostrar constelaciones 3D","editor_planets":"Mostrar planetas","constellations":{"orion":"Orión","ursa_major":"Osa Mayor","cassiopeia":"Casiopea","taurus":"Tauro","gemini":"Géminis","leo":"león","scorpius":"Escorpio","cygnus":"Cisne","lyra":"Lyra (Vega)","aquila":"Aquila (Altaír)","draco":"Draco","canis_major":"Can mayor (Sirio)","crux":"Cruz del Sur","qinglong":"Dragón Azur (Qinglong)","zhuque":"Pájaro bermellón (Zhuque)","baihu":"Tigre Blanco (Baihu)","xuanwu":"Tortuga Negra (Xuanwu)"},"planets":{"mercury":"Mercurio","venus":"venus","mars":"Marte","jupiter":"Júpiter","saturn":"Saturno"}},"et":{"title":"3D astronoomiline vaatluskeskus","sun":"Päike","moon":"Kuu","aurora":"Aurora prognoos","events":"Astronoomilised sündmused","elevation":"Kõrgus","illumination":"Valgustatud","kp_index":"Kp Indeks","aurora_low":"Madal (vaikne)","aurora_moderate":"Mõõdukas (kõrged laiuskraadid)","aurora_high":"Kõrge (keskmised laiuskraadid)","aurora_storm":"Geomagnetiline torm!","today":"Täna!","in_days_one":"{days} päeva jooksul","in_days_other":"{days} päeva jooksul","reset_view":"Lähtesta vaade","auto_rotate":"Pöörake","loading_3d":"3D-mudelite laadimine...","webgl_error":"Three.js / WebGL pole saadaval. Installige jagatud Three.js-i ressurss.","editor_title":"Kaardi pealkiri","editor_sun":"Päikese üksus","editor_moon":"Kuu olem (valikuline)","editor_aurora":"Aurora / Kp-üksus (valikuline)","editor_kp_demo":"Demo Kp indeks (0-9)","editor_rotate":"Stseeni automaatne pööramine","editor_events":"Näita astronoomilisi sündmusi","phases":{"new_moon":"Noorkuu","waxing_crescent":"Kasvav poolkuu","first_quarter":"Esimene kvartal","waxing_gibbous":"Vahatamine Gibbous","full_moon":"Täiskuu","waning_gibbous":"Kahanev Gibbous","last_quarter":"Eelmine kvartal","waning_crescent":"Kahanev poolkuu"},"events_list":{"march_equinox":"märtsi pööripäev","june_solstice":"juuni pööripäev","september_equinox":"septembri pööripäev","december_solstice":"detsembri pööripäev","quadrantids":"Kvadrantiidid","lyrids":"Lüürid","eta_aquariids":"Eta Aquariids","perseids":"Perseidid","orionids":"Orioniidid","leonids":"Leoniidid","geminids":"Geminiidid","ursids":"Ursid"},"editor_height":"Vaateakna kõrgus (px)","constellations_btn":"Tähtkujud","planets_btn":"Planeedid","editor_constellations":"Kuva 3D-tähtkujud","editor_planets":"Näita planeete","constellations":{"orion":"Orion","ursa_major":"Suur Vanker","cassiopeia":"Kassiopeia","taurus":"Sõnn","gemini":"Kaksikud","leo":"Leo","scorpius":"Skorpion","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Lõuna rist","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"Valge tiiger (Baihu)","xuanwu":"Must kilpkonn (Xuanwu)"},"planets":{"mercury":"Merkuur","venus":"Veenus","mars":"Marss","jupiter":"Jupiter","saturn":"Saturn"}},"eu":{"title":"3D Behatoki Astronomikoa","sun":"Eguzkia","moon":"Ilargia","aurora":"Aurora Iragarpena","events":"Gertaera Astronomikoak","elevation":"Altxaera","illumination":"Argiztatuta","kp_index":"Kp indizea","aurora_low":"Baxua (isila)","aurora_moderate":"Ertaina (Latitude altuak)","aurora_high":"Altua (erdialdeko latitudeak)","aurora_storm":"Ekaitz geomagnetikoa!","today":"Gaur!","in_days_one":"egun 1ean {days}","in_days_other":"{days} egunetan","reset_view":"Berrezarri ikuspegia","auto_rotate":"Biratu","loading_3d":"3D ereduak kargatzen...","webgl_error":"Three.js / WebGL ez dago erabilgarri. Instalatu Shared Three.js Resource.","editor_title":"Txartelaren izenburua","editor_sun":"Eguzki Entitatea","editor_moon":"Moon Entitatea (aukerakoa)","editor_aurora":"Aurora / Kp Entitatea (aukerakoa)","editor_kp_demo":"Demo Kp indizea (0-9)","editor_rotate":"Biratu automatikoko eszena","editor_events":"Erakutsi Gertaera Astronomikoak","phases":{"new_moon":"Ilberria","waxing_crescent":"Argizari Ilargia","first_quarter":"Lehen Hiruhilekoa","waxing_gibbous":"Argizaria Gibosa","full_moon":"Ilargi betea","waning_gibbous":"Gibosa galtzen","last_quarter":"Azken Hiruhilekoa","waning_crescent":"Ilargierdi beherakorra"},"events_list":{"march_equinox":"Martxoko ekinozioa","june_solstice":"Ekaineko solstizioa","september_equinox":"Iraileko ekinozioa","december_solstice":"Abenduko solstizioa","quadrantids":"Koadrantidoak","lyrids":"Liridak","eta_aquariids":"Eta Aquariids","perseids":"Perseidak","orionids":"Orionidoak","leonids":"Leonidoak","geminids":"Geminidak","ursids":"Ursidak"},"editor_height":"Ikuspegiaren altuera (px)","constellations_btn":"Konstelazioak","planets_btn":"Planetak","editor_constellations":"Erakutsi 3D konstelazioak","editor_planets":"Erakutsi Planetak","constellations":{"orion":"Orion","ursa_major":"Oskarra Handia","cassiopeia":"Kasiopea","taurus":"Taurus","gemini":"Gemini","leo":"Leo","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Hegoaldeko Gurutzea","qinglong":"Azure Dragon (Qinglong)","zhuque":"Txori bermelia (Zhuque)","baihu":"Tigre Zuria (Baihu)","xuanwu":"Dortoka Beltza (Xuanwu)"},"planets":{"mercury":"Merkurioa","venus":"Artizarra","mars":"Marte","jupiter":"Jupiter","saturn":"Saturno"}},"fa":{"title":"رصدخانه نجومی سه بعدی","sun":"خورشید","moon":"ماه","aurora":"پیش بینی شفق قطبی","events":"رویدادهای نجومی","elevation":"ارتفاع","illumination":"نورانی شده است","kp_index":"شاخص Kp","aurora_low":"کم (آرام)","aurora_moderate":"متوسط (عرض های جغرافیایی بالا)","aurora_high":"بالا (عرض های جغرافیایی متوسط)","aurora_storm":"طوفان ژئومغناطیسی!","today":"امروز!","in_days_one":"در {days} روز","in_days_other":"در {days} روز","reset_view":"بازنشانی نمای","auto_rotate":"چرخش","loading_3d":"در حال بارگیری مدل های سه بعدی...","webgl_error":"Three.js / WebGL در دسترس نیست. منبع Shared Three.js را نصب کنید.","editor_title":"عنوان کارت","editor_sun":"موجودیت خورشید","editor_moon":"موجودیت ماه (اختیاری)","editor_aurora":"Aurora / Kp Entity (اختیاری)","editor_kp_demo":"شاخص Kp نمایشی (0-9)","editor_rotate":"چرخش خودکار صحنه","editor_events":"نمایش رویدادهای نجومی","phases":{"new_moon":"ماه نو","waxing_crescent":"هلال اپیلاسیون","first_quarter":"سه ماهه اول","waxing_gibbous":"اپیلاسیون گیبوس","full_moon":"ماه کامل","waning_gibbous":"وینگ گیبوس","last_quarter":"سه ماهه آخر","waning_crescent":"هلال رو به زوال"},"events_list":{"march_equinox":"اعتدال مارس","june_solstice":"انقلاب ژوئن","september_equinox":"اعتدال سپتامبر","december_solstice":"انقلاب دسامبر","quadrantids":"ربع","lyrids":"لیریدها","eta_aquariids":"Eta Aquariids","perseids":"Perseids","orionids":"اوریونیدها","leonids":"لئونیدها","geminids":"جوزاها","ursids":"ارسیدها"},"editor_height":"ارتفاع درگاه دید (px)","constellations_btn":"صورت های فلکی","planets_btn":"سیارات","editor_constellations":"نمایش صورت فلکی سه بعدی","editor_planets":"نمایش سیارات","constellations":{"orion":"جبار","ursa_major":"دب اکبر","cassiopeia":"کاسیوپیا","taurus":"ثور","gemini":"جوزا","leo":"لئو","scorpius":"اسکورپیوس","cygnus":"سیگنوس","lyra":"لیرا (وگا)","aquila":"آکیلا (Altair)","draco":"دراکو","canis_major":"Canis Major (Sirius)","crux":"صلیب جنوبی","qinglong":"اژدهای لاجوردی (Qinglong)","zhuque":"پرنده سرخابی (Zhuque)","baihu":"ببر سفید (بایهو)","xuanwu":"لاک پشت سیاه (Xuanwu)"},"planets":{"mercury":"عطارد","venus":"زهره","mars":"مریخ","jupiter":"مشتری","saturn":"زحل"}},"fi":{"title":"3D Astronomical Observatory","sun":"Sun","moon":"Kuu","aurora":"Auroran ennuste","events":"Tähtitieteelliset tapahtumat","elevation":"Korkeus","illumination":"Valaistu","kp_index":"Kp-indeksi","aurora_low":"Matala (hiljainen)","aurora_moderate":"Keskitaso (korkeat leveysasteet)","aurora_high":"Korkea (keskipitkä leveysaste)","aurora_storm":"Geomagneettinen myrsky!","today":"Tänään!","in_days_one":"{days} päivässä","in_days_other":"{days} päivässä","reset_view":"Palauta näkymä","auto_rotate":"Kierrä","loading_3d":"Ladataan 3D-malleja...","webgl_error":"Three.js / WebGL ei saatavilla. Asenna jaettu Three.js-resurssi.","editor_title":"Kortin otsikko","editor_sun":"Aurinko-entiteetti","editor_moon":"Kuun entiteetti (valinnainen)","editor_aurora":"Aurora / Kp Entity (valinnainen)","editor_kp_demo":"Demo Kp -indeksi (0-9)","editor_rotate":"Kierrä kohtaus automaattisesti","editor_events":"Näytä tähtitieteelliset tapahtumat","phases":{"new_moon":"Uusi kuu","waxing_crescent":"Kasvava Crescent","first_quarter":"Ensimmäinen vuosineljännes","waxing_gibbous":"Vahaus Gibbous","full_moon":"Täysikuu","waning_gibbous":"Hiipuva Gibbous","last_quarter":"Viimeinen vuosineljännes","waning_crescent":"Hiipuva Crescent"},"events_list":{"march_equinox":"Maaliskuun päiväntasaus","june_solstice":"Kesäkuun päivänseisaus","september_equinox":"Syyskuun päiväntasaus","december_solstice":"Joulukuun päivänseisaus","quadrantids":"Quadrantids","lyrids":"Lyridat","eta_aquariids":"Eta Aquariids","perseids":"Perseidit","orionids":"Orionidit","leonids":"Leonidit","geminids":"Geminidit","ursids":"Ursidit"},"editor_height":"Näkymän korkeus (px)","constellations_btn":"Tähtikuvioita","planets_btn":"Planeetat","editor_constellations":"Näytä 3D Constellations","editor_planets":"Näytä planeetat","constellations":{"orion":"Orion","ursa_major":"Iso Otava","cassiopeia":"Cassiopeia","taurus":"Härkä","gemini":"Kaksoset","leo":"Leo","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Eteläinen risti","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"Valkoinen tiikeri (Baihu)","xuanwu":"Musta kilpikonna (Xuanwu)"},"planets":{"mercury":"Merkurius","venus":"Venus","mars":"Mars","jupiter":"Jupiter","saturn":"Saturnus"}},"fr":{"title":"Observatoire Astronomique 3D","sun":"Soleil","moon":"Lune","aurora":"Prévisions des aurores","events":"Événements astronomiques","elevation":"Élévation","illumination":"Illuminé","kp_index":"Indice Kp","aurora_low":"Faible (silencieux)","aurora_moderate":"Modéré (hautes latitudes)","aurora_high":"Élevé (Latitudes moyennes)","aurora_storm":"Tempête géomagnétique !","today":"Aujourd'hui!","in_days_one":"en {days} jour","in_days_other":"dans {days} jours","reset_view":"Réinitialiser la vue","auto_rotate":"Rotation","loading_3d":"Chargement des modèles 3D...","webgl_error":"Three.js / WebGL indisponible. Installez la ressource Three.js partagée.","editor_title":"Titre de la carte","editor_sun":"Entité Soleil","editor_moon":"Entité lunaire (facultatif)","editor_aurora":"Entité Aurora / Kp (facultatif)","editor_kp_demo":"Indice Kp de démonstration (0-9)","editor_rotate":"Scène à rotation automatique","editor_events":"Afficher les événements astronomiques","phases":{"new_moon":"Nouvelle Lune","waxing_crescent":"Croissant d'épilation","first_quarter":"Premier trimestre","waxing_gibbous":"Épilation gibbeuse","full_moon":"Pleine Lune","waning_gibbous":"Gibbeux décroissant","last_quarter":"Dernier trimestre","waning_crescent":"Croissant décroissant"},"events_list":{"march_equinox":"Équinoxe de mars","june_solstice":"Solstice de juin","september_equinox":"Équinoxe de septembre","december_solstice":"Solstice de décembre","quadrantids":"Quadrantides","lyrids":"Lyrides","eta_aquariids":"Eta Aquariidés","perseids":"Perséides","orionids":"Orionides","leonids":"Léonides","geminids":"Géminides","ursids":"Ursides"},"editor_height":"Hauteur de la fenêtre (px)","constellations_btn":"Constellations","planets_btn":"Planètes","editor_constellations":"Afficher les constellations 3D","editor_planets":"Afficher les planètes","constellations":{"orion":"Orion","ursa_major":"Grande Ourse","cassiopeia":"Cassiopée","taurus":"Taureau","gemini":"Gémeaux","leo":"Lion","scorpius":"Scorpion","cygnus":"Cygne","lyra":"Lyre (Véga)","aquila":"Aquila (Altaïr)","draco":"Drago","canis_major":"Chien majeur (Sirius)","crux":"Croix du Sud","qinglong":"Dragon Azur (Qinglong)","zhuque":"Oiseau vermillon (Zhuque)","baihu":"Tigre blanc (Baihu)","xuanwu":"Tortue noire (Xuanwu)"},"planets":{"mercury":"Mercure","venus":"Vénus","mars":"Mars","jupiter":"Jupiter","saturn":"Saturne"}},"fy":{"title":"3D Astronomical Observatory","sun":"Sinne","moon":"Moanne","aurora":"Aurora Forecast","events":"Astronomyske eveneminten","elevation":"Ferheging","illumination":"Ferljochte","kp_index":"Kp Index","aurora_low":"Leech (stil)","aurora_moderate":"Matich (hege breedtegraden)","aurora_high":"Heech (midden breedtegraden)","aurora_storm":"Geomagnetyske stoarm!","today":"Hjoed!","in_days_one":"yn {days} dei","in_days_other":"yn {days} dagen","reset_view":"Weromsette View","auto_rotate":"Rotearje","loading_3d":"3D-modellen laden...","webgl_error":"Three.js / WebGL net beskikber. Ynstallearje Shared Three.js Resource.","editor_title":"Kaarttitel","editor_sun":"Sun Entity","editor_moon":"Moon Entity (opsjoneel)","editor_aurora":"Aurora / Kp Entity (opsjoneel)","editor_kp_demo":"Demo Kp Index (0-9)","editor_rotate":"Auto-Rotate Scene","editor_events":"Lit astronomyske eveneminten sjen","phases":{"new_moon":"Nije moanne","waxing_crescent":"Waxing Crescent","first_quarter":"Earste kertier","waxing_gibbous":"Waxing Gibbous","full_moon":"Folle moanne","waning_gibbous":"Waning Gibbous","last_quarter":"Lêste kertier","waning_crescent":"Waning Crescent"},"events_list":{"march_equinox":"Maart Equinox","june_solstice":"June Solstice","september_equinox":"Septimber Equinox","december_solstice":"Desimber Solstice","quadrantids":"Kwadrantiden","lyrids":"Lyrids","eta_aquariids":"Eta Aquariids","perseids":"Perseiden","orionids":"Orioniden","leonids":"Leonids","geminids":"Geminiden","ursids":"Ursids"},"editor_height":"Viewport Hichte (px)","constellations_btn":"Stjerrebylden","planets_btn":"Planeten","editor_constellations":"Lit 3D-konstellaasjes sjen","editor_planets":"Planeten sjen litte","constellations":{"orion":"Orion","ursa_major":"Grutte Dipper","cassiopeia":"Cassiopeia","taurus":"Stier","gemini":"Gemini","leo":"Leo","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Súdlik Krús","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"Witte Tiger (Baihu)","xuanwu":"Swarte Tortoise (Xuanwu)"},"planets":{"mercury":"Merkurius","venus":"Venus","mars":"Mars","jupiter":"Jupiter","saturn":"Saturnus"}},"ga":{"title":"Réadlann Réalteolaíoch 3D","sun":"Ghrian","moon":"Gealach","aurora":"Réamhaisnéis Aurora","events":"Imeachtaí Réalteolaíocha","elevation":"Airde","illumination":"Soilsithe","kp_index":"Innéacs Kp","aurora_low":"Ísle (Ciúin)","aurora_moderate":"Measartha (Ardleithead)","aurora_high":"Ard (Lár Domhanleithead)","aurora_storm":"Stoirm Geomagnetic!","today":"Inniu!","in_days_one":"i {days} lá","in_days_other":"i {days} lá","reset_view":"Athshocraigh Amharc","auto_rotate":"Rothlaigh","loading_3d":"Múnlaí 3D á lódáil...","webgl_error":"Níl Three.js / WebGL ar fáil. Suiteáil Acmhainn Roinnte Three.js.","editor_title":"Teideal an Chárta","editor_sun":"Aonán Sun","editor_moon":"Aonán Gealach (roghnach)","editor_aurora":"Aonán Aurora / Kp (roghnach)","editor_kp_demo":"Innéacs Demo Kp (0-9)","editor_rotate":"Radharc Uath-Rothlaigh","editor_events":"Taispeáin Imeachtaí Réalteolaíocha","phases":{"new_moon":"Gealach Nua","waxing_crescent":"Corrán céirithe","first_quarter":"An Chéad Cheathrú","waxing_gibbous":"Waxing Gibbous","full_moon":"Gealach Lán","waning_gibbous":"Gibbous uaigneach","last_quarter":"Ceathrú dheireanach","waning_crescent":"Corrán Éanlaithe"},"events_list":{"march_equinox":"Equinox Márta","june_solstice":"Grianstad an Mheithimh","september_equinox":"Meán Fómhair Meán Fómhair","december_solstice":"Grianstad na Nollag","quadrantids":"Ceathairnidí","lyrids":"Lyrids","eta_aquariids":"Eta Aquariids","perseids":"Perseids","orionids":"Orainidí","leonids":"Leonids","geminids":"Geminis","ursids":"Ursaigh"},"editor_height":"Airde Viewport (px)","constellations_btn":"Réaltbhuíonta","planets_btn":"Pláinéid","editor_constellations":"Taispeáin réaltbhuíonta 3D","editor_planets":"Taispeáin Pláinéid","constellations":{"orion":"Orion","ursa_major":"Gabha Dubh Mór","cassiopeia":"Cassiopeia","taurus":"Tarbh","gemini":"Cúpla","leo":"Leo","scorpius":"Scairp","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Dracó","canis_major":"Canis Major (Sirius)","crux":"Crois Theas","qinglong":"Dragon Azure (Qinglong)","zhuque":"Éan Vermilion (Zhuque)","baihu":"Tíogair Bán (Baihu)","xuanwu":"Turtar Dubh (Xuanwu)"},"planets":{"mercury":"mearcair","venus":"Véineas","mars":"Mars","jupiter":"Iúpatar","saturn":"Satarn"}},"gl":{"title":"Observatorio Astronómico 3D","sun":"Sol","moon":"Lúa","aurora":"Previsión Aurora","events":"Eventos astronómicos","elevation":"Elevación","illumination":"Iluminado","kp_index":"Índice Kp","aurora_low":"Baixo (silencioso)","aurora_moderate":"Moderado (latitudes altas)","aurora_high":"Alta (Latitudes medias)","aurora_storm":"Tormenta Xeomagnética!","today":"Hoxe!","in_days_one":"en {days} día","in_days_other":"en {days} días","reset_view":"Restablecer vista","auto_rotate":"Xirar","loading_3d":"Cargando modelos 3D...","webgl_error":"Three.js/WebGL non dispoñible. Instala o recurso compartido Three.js.","editor_title":"Título da tarxeta","editor_sun":"Entidade Sun","editor_moon":"Entidade da Lúa (opcional)","editor_aurora":"Entidade Aurora / Kp (opcional)","editor_kp_demo":"Índice Kp de demostración (0-9)","editor_rotate":"Escena de rotación automática","editor_events":"Mostrar eventos astronómicos","phases":{"new_moon":"Lúa Nova","waxing_crescent":"Crecente Crecente","first_quarter":"Primeiro trimestre","waxing_gibbous":"Giboso encerado","full_moon":"Lúa chea","waning_gibbous":"Giboso minguante","last_quarter":"Último trimestre","waning_crescent":"Crecente Menguante"},"events_list":{"march_equinox":"Equinoccio de marzo","june_solstice":"Solsticio de xuño","september_equinox":"Equinoccio de setembro","december_solstice":"Solsticio de decembro","quadrantids":"Cuadrántidas","lyrids":"Líridas","eta_aquariids":"Eta Aquariids","perseids":"Perseidas","orionids":"Oriónidas","leonids":"Leónidas","geminids":"Xemínidas","ursids":"ursidas"},"editor_height":"Altura da ventana gráfica (px)","constellations_btn":"Constelacións","planets_btn":"Planetas","editor_constellations":"Mostrar constelacións 3D","editor_planets":"Mostrar Planetas","constellations":{"orion":"Orión","ursa_major":"Osa Maior","cassiopeia":"Casiopea","taurus":"Touro","gemini":"Xemelgos","leo":"Leo","scorpius":"Escorpio","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Cruz do Sur","qinglong":"Dragón Azure (Qinglong)","zhuque":"Paxaro bermellón (Zhuque)","baihu":"Tigre Branco (Baihu)","xuanwu":"Tartaruga Negra (Xuanwu)"},"planets":{"mercury":"Mercurio","venus":"Venus","mars":"Marte","jupiter":"Xúpiter","saturn":"Saturno"}},"gsw":{"title":"3D-Astronomisches Observatorium","sun":"Sonne","moon":"Mond","aurora":"Aurora-Prognose","events":"Astronomische Ereignisse","elevation":"Höhe","illumination":"Beleuchtet","kp_index":"Kp-Index","aurora_low":"Niedrig (leise)","aurora_moderate":"Mäßig (Hohe Breiten)","aurora_high":"Hoch (mittlere Breiten)","aurora_storm":"Geomagnetischer Sturm!","today":"Heute!","in_days_one":"in {days} Tag","in_days_other":"in {days} Tagen","reset_view":"Ansicht zurücksetzen","auto_rotate":"Drehen","loading_3d":"3D-Modelle werden geladen...","webgl_error":"Three.js / WebGL nicht verfügbar. Installieren Sie die freigegebene Three.js-Ressource.","editor_title":"Kartentitel","editor_sun":"Sonnenwesen","editor_moon":"Mondwesen (optional)","editor_aurora":"Aurora / Kp-Entität (optional)","editor_kp_demo":"Demo-Kp-Index (0-9)","editor_rotate":"Szene automatisch drehen","editor_events":"Astronomische Ereignisse anzeigen","phases":{"new_moon":"Neumond","waxing_crescent":"Wachsender Halbmond","first_quarter":"Erstes Viertel","waxing_gibbous":"Wachsender Gibbous","full_moon":"Vollmond","waning_gibbous":"Abnehmender Gibbous","last_quarter":"Letztes Viertel","waning_crescent":"Abnehmender Halbmond"},"events_list":{"march_equinox":"März-Tagundnachtgleiche","june_solstice":"Sonnenwende im Juni","september_equinox":"September-Tagundnachtgleiche","december_solstice":"Sonnenwende im Dezember","quadrantids":"Quadrantiden","lyrids":"Lyriden","eta_aquariids":"Eta-Aquariiden","perseids":"Perseiden","orionids":"Orioniden","leonids":"Leoniden","geminids":"Geminiden","ursids":"Ursiden"},"editor_height":"Höhe des Ansichtsfensters (px)","constellations_btn":"Konstellationen","planets_btn":"Planeten","editor_constellations":"3D-Konstellationen anzeigen","editor_planets":"Planeten anzeigen","constellations":{"orion":"Orion","ursa_major":"Großer Wagen","cassiopeia":"Kassiopeia","taurus":"Stier","gemini":"Zwillinge","leo":"Löwe","scorpius":"Skorpion","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Kreuz des Südens","qinglong":"Azurblauer Drache (Qinglong)","zhuque":"Zinnoberroter Vogel (Zhuque)","baihu":"Weißer Tiger (Baihu)","xuanwu":"Schwarze Schildkröte (Xuanwu)"},"planets":{"mercury":"Merkur","venus":"Venus","mars":"Mars","jupiter":"Jupiter","saturn":"Saturn"}},"he":{"title":"מצפה כוכבים אסטרונומי תלת מימד","sun":"שמש","moon":"ירח","aurora":"תחזית אורורה","events":"אירועים אסטרונומיים","elevation":"גובה","illumination":"מואר","kp_index":"מדד Kp","aurora_low":"נמוך (שקט)","aurora_moderate":"בינוני (קווי רוחב גבוהים)","aurora_high":"גבוה (בינוני קווי רוחב)","aurora_storm":"סופה גיאומגנטית!","today":"הַיוֹם!","in_days_one":"תוך יום {days}","in_days_other":"תוך {days} ימים","reset_view":"אפס את התצוגה","auto_rotate":"סובב","loading_3d":"טוען מודלים תלת מימדיים...","webgl_error":"Three.js / WebGL אינו זמין. התקן את Shared Three.js Resource.","editor_title":"כותרת הכרטיס","editor_sun":"ישות שמש","editor_moon":"ישות ירח (אופציונלי)","editor_aurora":"Aurora / Kp Entity (אופציונלי)","editor_kp_demo":"מדד Kp הדגמה (0-9)","editor_rotate":"סצנת סיבוב אוטומטי","editor_events":"הצג אירועים אסטרונומיים","phases":{"new_moon":"ירח חדש","waxing_crescent":"סהר שעווה","first_quarter":"רבעון ראשון","waxing_gibbous":"שעווה Gibbous","full_moon":"ירח מלא","waning_gibbous":"גיבוס דועך","last_quarter":"רבעון אחרון","waning_crescent":"סהר הולך ופוחת"},"events_list":{"march_equinox":"שוויון מרץ","june_solstice":"יוני היפוך","september_equinox":"שוויון ספטמבר","december_solstice":"היפוך דצמבר","quadrantids":"מרובעים","lyrids":"לירידים","eta_aquariids":"אטה אקווריידים","perseids":"פרסידים","orionids":"אוריונידים","leonids":"ליאונידים","geminids":"תאומים","ursids":"אורסידס"},"editor_height":"גובה נקודת מבט (px)","constellations_btn":"קבוצות כוכבים","planets_btn":"כוכבי לכת","editor_constellations":"הצג קבוצות כוכבים תלת מימדיות","editor_planets":"הצג כוכבי לכת","constellations":{"orion":"אוריון","ursa_major":"דיפר גדול","cassiopeia":"קסיופיאה","taurus":"מזל שור","gemini":"מזל תאומים","leo":"אריה","scorpius":"עקרב","cygnus":"Cygnus","lyra":"ליירה (וגה)","aquila":"אקילה (אלטאיר)","draco":"דראקו","canis_major":"קאניס מייג'ור (סיריוס)","crux":"צלב דרום","qinglong":"דרקון תכלת (צ'ינגלונג)","zhuque":"ציפור ורמיליון (ז'וק)","baihu":"טייגר לבן (באיהו)","xuanwu":"צב שחור (Xuanwu)"},"planets":{"mercury":"מרקורי","venus":"ונוס","mars":"מאדים","jupiter":"יופיטר","saturn":"שבתאי"}},"hi":{"title":"3डी खगोलीय वेधशाला","sun":"रवि","moon":"चाँद","aurora":"अरोड़ा पूर्वानुमान","events":"खगोलीय घटनाएँ","elevation":"ऊंचाई","illumination":"प्रकाशित","kp_index":"केपी सूचकांक","aurora_low":"कम (शांत)","aurora_moderate":"मध्यम (उच्च अक्षांश)","aurora_high":"उच्च (मध्य अक्षांश)","aurora_storm":"भूचुम्बकीय तूफ़ान!","today":"आज!","in_days_one":"{days} दिन में","in_days_other":"{days} दिनों में","reset_view":"दृश्य रीसेट करें","auto_rotate":"घुमाएँ","loading_3d":"3D मॉडल लोड हो रहे हैं...","webgl_error":"तीन.जेएस/वेबजीएल अनुपलब्ध। साझा थ्री.जेएस संसाधन स्थापित करें।","editor_title":"कार्ड शीर्षक","editor_sun":"सन एंटिटी","editor_moon":"चंद्रमा इकाई (वैकल्पिक)","editor_aurora":"अरोरा/केपी एंटिटी (वैकल्पिक)","editor_kp_demo":"डेमो केपी इंडेक्स (0-9)","editor_rotate":"ऑटो-रोटेट दृश्य","editor_events":"खगोलीय घटनाएँ दिखाएँ","phases":{"new_moon":"अमावस्या","waxing_crescent":"वैक्सिंग क्रिसेंट","first_quarter":"पहली तिमाही","waxing_gibbous":"वैक्सिंग गिब्बोस","full_moon":"पूर्णिमा","waning_gibbous":"घटते गिब्बोस","last_quarter":"अंतिम तिमाही","waning_crescent":"ढलता वर्धमान"},"events_list":{"march_equinox":"मार्च विषुव","june_solstice":"जून संक्रांति","september_equinox":"सितंबर विषुव","december_solstice":"दिसंबर संक्रांति","quadrantids":"चतुर्भुज","lyrids":"लिरिड्स","eta_aquariids":"एटा एक्वारिइड्स","perseids":"पर्सिड्स","orionids":"ओरियोनिड्स","leonids":"लियोनिड्स","geminids":"जेमिनिड्स","ursids":"उर्सिड्स"},"editor_height":"व्यूपोर्ट ऊंचाई (पीएक्स)","constellations_btn":"नक्षत्र","planets_btn":"ग्रह","editor_constellations":"3डी तारामंडल दिखाएँ","editor_planets":"ग्रह दिखाएँ","constellations":{"orion":"ओरायन","ursa_major":"बिग डिपर","cassiopeia":"कैसिओपिया","taurus":"वृषभ","gemini":"मिथुन","leo":"सिंह","scorpius":"वृश्चिक","cygnus":"सिग्नस","lyra":"लाइरा (वेगा)","aquila":"एक्विला (अल्टेयर)","draco":"ड्रेको","canis_major":"कैनिस मेजर (सीरियस)","crux":"दक्षिणी क्रॉस","qinglong":"एज़्योर ड्रैगन (क्विंगलोंग)","zhuque":"वर्मिलियन पक्षी (ज़ुके)","baihu":"सफेद बाघ (बाइहु)","xuanwu":"काला कछुआ (ज़ुआनवु)"},"planets":{"mercury":"बुध","venus":"शुक्र","mars":"मंगल","jupiter":"बृहस्पति","saturn":"शनि"}},"hr":{"title":"3D astronomski opservatorij","sun":"sunce","moon":"Mjesec","aurora":"Prognoza polarne svjetlosti","events":"Astronomski događaji","elevation":"Nadmorska visina","illumination":"Osvijetljen","kp_index":"Kp indeks","aurora_low":"Nisko (tiho)","aurora_moderate":"Umjereno (visoke geografske širine)","aurora_high":"Visoko (srednje geografske širine)","aurora_storm":"Geomagnetska oluja!","today":"Danas!","in_days_one":"za {days} dan","in_days_other":"za {days} dana","reset_view":"Resetiraj prikaz","auto_rotate":"Rotirajte","loading_3d":"Učitavanje 3D modela...","webgl_error":"Three.js / WebGL nedostupan. Instalirajte zajednički resurs Three.js.","editor_title":"Naslov kartice","editor_sun":"Sunčev entitet","editor_moon":"Mjesečev entitet (izborno)","editor_aurora":"Aurora/Kp entitet (neobavezno)","editor_kp_demo":"Demo Kp indeks (0-9)","editor_rotate":"Automatsko zakretanje scene","editor_events":"Prikaži astronomske događaje","phases":{"new_moon":"mladi mjesec","waxing_crescent":"Rastući polumjesec","first_quarter":"Prva četvrtina","waxing_gibbous":"Waxing Gibbous","full_moon":"Pun Mjesec","waning_gibbous":"Opadajući Gibbous","last_quarter":"Posljednja četvrtina","waning_crescent":"Opadajući polumjesec"},"events_list":{"march_equinox":"ožujski ekvinocij","june_solstice":"Lipanjski solsticij","september_equinox":"Rujanski ekvinocij","december_solstice":"Prosinački solsticij","quadrantids":"Kvadrantidi","lyrids":"Liridi","eta_aquariids":"Eta Aquariids","perseids":"Perzeidi","orionids":"Orionidi","leonids":"Leonide","geminids":"Geminidi","ursids":"Ursidi"},"editor_height":"Visina okvira za prikaz (px)","constellations_btn":"Zviježđa","planets_btn":"Planeti","editor_constellations":"Prikaži 3D sazviježđa","editor_planets":"Prikaži planete","constellations":{"orion":"Orion","ursa_major":"Veliki Medvjed","cassiopeia":"Kasiopeja","taurus":"Bik","gemini":"Blizanci","leo":"Leo","scorpius":"Škorpion","cygnus":"Labud","lyra":"Lira (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Veliki pas (Sirius)","crux":"Južni križ","qinglong":"Azurni zmaj (Qinglong)","zhuque":"Cinober ptica (Zhuque)","baihu":"Bijeli tigar (Baihu)","xuanwu":"crna kornjača (xuanwu)"},"planets":{"mercury":"Merkur","venus":"Venera","mars":"Mars","jupiter":"Jupiter","saturn":"Saturn"}},"hu":{"title":"3D Csillagászati Obszervatórium","sun":"V","moon":"Hold","aurora":"Aurora előrejelzés","events":"Csillagászati események","elevation":"Magasság","illumination":"Megvilágított","kp_index":"Kp Index","aurora_low":"Alacsony (csendes)","aurora_moderate":"Mérsékelt (magas szélességi fokok)","aurora_high":"Magas (közepes szélességi fokok)","aurora_storm":"Geomágneses vihar!","today":"Ma!","in_days_one":"{days} nap alatt","in_days_other":"{days} nap alatt","reset_view":"Nézet visszaállítása","auto_rotate":"Forgatás","loading_3d":"3D modellek betöltése...","webgl_error":"A Three.js / WebGL nem érhető el. Telepítse a megosztott Three.js erőforrást.","editor_title":"Kártya címe","editor_sun":"Nap entitás","editor_moon":"Hold entitás (opcionális)","editor_aurora":"Aurora / Kp Entitás (opcionális)","editor_kp_demo":"Demo Kp Index (0-9)","editor_rotate":"Jelenet automatikus elforgatása","editor_events":"Csillagászati események megjelenítése","phases":{"new_moon":"Újhold","waxing_crescent":"Gyászoló Félhold","first_quarter":"Első negyed","waxing_gibbous":"Gyantázás Gibbous","full_moon":"Telihold","waning_gibbous":"Hanyatló Gibbous","last_quarter":"Utolsó negyed","waning_crescent":"Hanyatló Félhold"},"events_list":{"march_equinox":"márciusi napéjegyenlőség","june_solstice":"júniusi napforduló","september_equinox":"Szeptemberi napéjegyenlőség","december_solstice":"Decemberi napforduló","quadrantids":"Kvadrantidák","lyrids":"Lyridák","eta_aquariids":"Eta Aquariids","perseids":"Perseidák","orionids":"Orionidák","leonids":"Leonidák","geminids":"Geminidák","ursids":"Ursids"},"editor_height":"Nézőablak magassága (px)","constellations_btn":"Csillagképek","planets_btn":"Bolygók","editor_constellations":"3D csillagképek megjelenítése","editor_planets":"Mutasd a bolygókat","constellations":{"orion":"Orion","ursa_major":"Nagy Göncöl","cassiopeia":"Cassiopeia","taurus":"Bika","gemini":"Ikrek","leo":"Leo","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Déli kereszt","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermilion madár (Zhuque)","baihu":"Fehér tigris (Baihu)","xuanwu":"Fekete teknős (Xuanwu)"},"planets":{"mercury":"Mercury","venus":"Vénusz","mars":"Mars","jupiter":"Jupiter","saturn":"Szaturnusz"}},"hy":{"title":"3D աստղադիտարան","sun":"Արև","moon":"Լուսին","aurora":"Ավրորայի կանխատեսում","events":"Աստղագիտական իրադարձություններ","elevation":"Բարձրություն","illumination":"Լուսավորված","kp_index":"Kp ինդեքս","aurora_low":"Ցածր (Հանգիստ)","aurora_moderate":"Չափավոր (Բարձր լայնություններ)","aurora_high":"Բարձր (միջին լայնություններ)","aurora_storm":"Գեոմագնիսական փոթորիկ.","today":"Այսօր!","in_days_one":"{days} օրում","in_days_other":"{days} օրում","reset_view":"Վերականգնել տեսքը","auto_rotate":"Պտտել","loading_3d":"3D մոդելների բեռնում...","webgl_error":"Three.js / WebGL անհասանելի է: Տեղադրեք Shared Three.js ռեսուրսը:","editor_title":"Քարտի անվանումը","editor_sun":"Արև էություն","editor_moon":"Լուսնի էություն (ըստ ցանկության)","editor_aurora":"Aurora / Kp Entity (ըստ ցանկության)","editor_kp_demo":"Դեմո Kp ինդեքս (0-9)","editor_rotate":"Ավտոմատ պտտվող տեսարան","editor_events":"Ցույց տալ աստղագիտական իրադարձությունները","phases":{"new_moon":"Նոր Լուսին","waxing_crescent":"Էպիլյացիոն կիսալուսին","first_quarter":"Առաջին եռամսյակ","waxing_gibbous":"Էպիլյացիա Gibbous","full_moon":"Լիալուսին","waning_gibbous":"Ունինգ Գիբուս","last_quarter":"Վերջին եռամսյակ","waning_crescent":"Թուլացող կիսալուսին"},"events_list":{"march_equinox":"Մարտի գիշերահավասար","june_solstice":"Հունիսյան արևադարձ","september_equinox":"Սեպտեմբերյան գիշերահավասար","december_solstice":"Դեկտեմբերյան արևադարձ","quadrantids":"Քառակուսիներ","lyrids":"Լիրիդներ","eta_aquariids":"Eta Aquariids","perseids":"Պերսեիդներ","orionids":"Օրիոնիդներ","leonids":"Լեոնիդներ","geminids":"Երկվորյակներ","ursids":"Ուրսիդներ"},"editor_height":"Դիտակետի բարձրություն (px)","constellations_btn":"Համաստեղություններ","planets_btn":"Մոլորակներ","editor_constellations":"Ցույց տալ 3D համաստեղությունները","editor_planets":"Ցույց տալ մոլորակները","constellations":{"orion":"Օրիոն","ursa_major":"Մեծ արջ","cassiopeia":"Կասիոպեա","taurus":"Ցուլ","gemini":"Երկվորյակներ","leo":"Լեո","scorpius":"Կարիճ","cygnus":"Սագնուս","lyra":"Լիրա (Վեգա)","aquila":"Ակվիլա (Altair)","draco":"Դրակոն","canis_major":"Canis Major (Սիրիուս)","crux":"Հարավային խաչ","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"Սպիտակ վագր (Բայհու)","xuanwu":"Սև կրիա (Xuanwu)"},"planets":{"mercury":"Մերկուրի","venus":"Վեներա","mars":"Մարս","jupiter":"Յուպիտեր","saturn":"Սատուրն"}},"id":{"title":"Observatorium Astronomi 3D","sun":"Matahari","moon":"Bulan","aurora":"Prakiraan Aurora","events":"Peristiwa Astronomi","elevation":"Ketinggian","illumination":"Diterangi","kp_index":"Indeks Kp","aurora_low":"Rendah (Tenang)","aurora_moderate":"Sedang (Lintang Tinggi)","aurora_high":"Tinggi (Lintang Tengah)","aurora_storm":"Badai Geomagnetik!","today":"Hari ini!","in_days_one":"dalam {days} hari","in_days_other":"dalam {days} hari","reset_view":"Atur Ulang Tampilan","auto_rotate":"Putar","loading_3d":"Memuat model 3D...","webgl_error":"Three.js / WebGL tidak tersedia. Instal Sumber Daya Three.js Bersama.","editor_title":"Judul Kartu","editor_sun":"Entitas Matahari","editor_moon":"Entitas Bulan (opsional)","editor_aurora":"Entitas Aurora / Kp (opsional)","editor_kp_demo":"Demo Indeks Kp (0-9)","editor_rotate":"Adegan Putar Otomatis","editor_events":"Tampilkan Peristiwa Astronomi","phases":{"new_moon":"Bulan Baru","waxing_crescent":"Bulan Sabit Lilin","first_quarter":"Kuartal Pertama","waxing_gibbous":"Waxing Gibbous","full_moon":"Bulan Purnama","waning_gibbous":"Memudarnya Gibbous","last_quarter":"Kuartal Terakhir","waning_crescent":"Bulan Sabit yang Memudar"},"events_list":{"march_equinox":"Ekuinoks Maret","june_solstice":"titik balik matahari bulan Juni","september_equinox":"Ekuinoks September","december_solstice":"titik balik matahari bulan Desember","quadrantids":"Kuadranid","lyrids":"Lyrid","eta_aquariids":"Eta Aquariid","perseids":"Perseid","orionids":"Orionid","leonids":"Leonid","geminids":"Geminid","ursids":"Ursid"},"editor_height":"Tinggi Area Pandang (px)","constellations_btn":"Rasi bintang","planets_btn":"Planet-planet","editor_constellations":"Tampilkan Konstelasi 3D","editor_planets":"Tunjukkan Planet","constellations":{"orion":"Orion","ursa_major":"Biduk","cassiopeia":"Cassiopeia","taurus":"Taurus","gemini":"kembar","leo":"Leo","scorpius":"kalajengking","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Akuila (Altair)","draco":"Draco","canis_major":"Canis Mayor (Sirius)","crux":"Salib Selatan","qinglong":"Naga Azure (Qinglong)","zhuque":"Burung Vermilion (Zhuque)","baihu":"Harimau Putih (Baihu)","xuanwu":"Kura-kura Hitam (Xuanwu)"},"planets":{"mercury":"Merkuri","venus":"Venus","mars":"Mars","jupiter":"Yupiter","saturn":"Saturnus"}},"is":{"title":"3D stjörnuathugunarstöð","sun":"Sun","moon":"Tungl","aurora":"Aurora spá","events":"Stjörnufræðilegir atburðir","elevation":"Hækkun","illumination":"Upplýst","kp_index":"Kp vísitala","aurora_low":"Lágt (Rólegt)","aurora_moderate":"Miðlungs (háar breiddargráður)","aurora_high":"Hátt (miðjar breiddargráður)","aurora_storm":"Jarðsegulstormur!","today":"Í dag!","in_days_one":"á {days} degi","in_days_other":"á {days} dögum","reset_view":"Endurstilla útsýni","auto_rotate":"Snúa","loading_3d":"Hleður þrívíddarlíkön...","webgl_error":"Three.js / WebGL ekki tiltækt. Settu upp Shared Three.js Resource.","editor_title":"Titill korts","editor_sun":"Sun Entity","editor_moon":"Moon Entity (valfrjálst)","editor_aurora":"Aurora / Kp eining (valfrjálst)","editor_kp_demo":"Demo Kp Index (0-9)","editor_rotate":"Sjálfvirk snúningur senu","editor_events":"Sýna stjarnfræðilega atburði","phases":{"new_moon":"Nýtt tungl","waxing_crescent":"Vaxandi hálfmáni","first_quarter":"Fyrsta ársfjórðung","waxing_gibbous":"Vaxandi Gibbous","full_moon":"Fullt tungl","waning_gibbous":"Dvínandi Gibbous","last_quarter":"Síðasta ársfjórðung","waning_crescent":"Minnkandi hálfmáni"},"events_list":{"march_equinox":"Mars jafndægur","june_solstice":"júní sólstöður","september_equinox":"september Equinox","december_solstice":"desember sólstöður","quadrantids":"Fjórðungar","lyrids":"Lyrids","eta_aquariids":"Eta Aquariids","perseids":"Perseids","orionids":"Orionids","leonids":"Leonids","geminids":"Tvíburar","ursids":"Ursids"},"editor_height":"Útsýnishæð (px)","constellations_btn":"Stjörnumerki","planets_btn":"Reikistjörnur","editor_constellations":"Sýna 3D stjörnumerki","editor_planets":"Sýna plánetur","constellations":{"orion":"Óríon","ursa_major":"Stóri dýpi","cassiopeia":"Cassiopeia","taurus":"Nautið","gemini":"Gemini","leo":"Leó","scorpius":"Sporðdrekinn","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Suðurkross","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"White Tiger (Baihu)","xuanwu":"Svart skjaldbaka (Xuanwu)"},"planets":{"mercury":"Merkúríus","venus":"Venus","mars":"Mars","jupiter":"Júpíter","saturn":"Satúrnus"}},"it":{"title":"Osservatorio Astronomico 3D","sun":"Sole","moon":"Luna","aurora":"Previsioni dell'Aurora","events":"Eventi astronomici","elevation":"Elevazione","illumination":"Illuminato","kp_index":"Indice Kp","aurora_low":"Basso (Silenzioso)","aurora_moderate":"Moderato (alte latitudini)","aurora_high":"Alto (medie latitudini)","aurora_storm":"Tempesta geomagnetica!","today":"Oggi!","in_days_one":"tra {days} giorno","in_days_other":"tra {days} giorni","reset_view":"Reimposta vista","auto_rotate":"Ruota","loading_3d":"Caricamento modelli 3D...","webgl_error":"Three.js/WebGL non disponibile. Installa la risorsa Three.js condivisa.","editor_title":"Titolo della carta","editor_sun":"Entità del Sole","editor_moon":"Entità Lunare (opzionale)","editor_aurora":"Aurora / Entità Kp (opzionale)","editor_kp_demo":"Indice Kp dimostrativo (0-9)","editor_rotate":"Scena con rotazione automatica","editor_events":"Mostra Eventi astronomici","phases":{"new_moon":"Luna Nuova","waxing_crescent":"Mezzaluna ceretta","first_quarter":"Primo quarto","waxing_gibbous":"Gibbosa ceretta","full_moon":"Luna piena","waning_gibbous":"Gibbous calante","last_quarter":"Ultimo quarto","waning_crescent":"Mezzaluna calante"},"events_list":{"march_equinox":"Equinozio di marzo","june_solstice":"Solstizio di giugno","september_equinox":"Equinozio di settembre","december_solstice":"Solstizio di dicembre","quadrantids":"Quadrantidi","lyrids":"Liridi","eta_aquariids":"Eta Acquaridi","perseids":"Perseidi","orionids":"Orionidi","leonids":"Leonidi","geminids":"Geminidi","ursids":"Ursidi"},"editor_height":"Altezza visualizzazione (px)","constellations_btn":"Costellazioni","planets_btn":"Pianeti","editor_constellations":"Mostra costellazioni 3D","editor_planets":"Mostra pianeti","constellations":{"orion":"Orione","ursa_major":"Grande Carro","cassiopeia":"Cassiopea","taurus":"Toro","gemini":"Gemelli","leo":"Leone","scorpius":"Scorpione","cygnus":"Cigno","lyra":"Lira (Vega)","aquila":"Aquila (Altare)","draco":"Draco","canis_major":"Cane Maggiore (Sirio)","crux":"Croce del Sud","qinglong":"Drago Azzurro (Qinglong)","zhuque":"Uccello Vermiglio (Zhuque)","baihu":"Tigre Bianca (Baihu)","xuanwu":"Tartaruga nera (Xuanwu)"},"planets":{"mercury":"Mercurio","venus":"Venere","mars":"Marte","jupiter":"Giove","saturn":"Saturno"}},"ja":{"title":"3D天文台","sun":"太陽","moon":"月","aurora":"オーロラ予報","events":"天文現象","elevation":"標高","illumination":"イルミネーション付き","kp_index":"Kp インデックス","aurora_low":"低い（静か）","aurora_moderate":"中程度 (高緯度)","aurora_high":"高地（中緯度）","aurora_storm":"地磁気嵐！","today":"今日！","in_days_one":"1日で {days}","in_days_other":"17日以内に {days}","reset_view":"ビューをリセット","auto_rotate":"回転","loading_3d":"3D モデルを読み込み中...","webgl_error":"Three.js / WebGL は利用できません。共有 Three.js リソースをインストールします。","editor_title":"カードタイトル","editor_sun":"太陽の実体","editor_moon":"月の実体 (オプション)","editor_aurora":"オーロラ / Kp エンティティ (オプション)","editor_kp_demo":"デモ Kp インデックス (0-9)","editor_rotate":"シーンの自動回転","editor_events":"天文現象を表示する","phases":{"new_moon":"新月","waxing_crescent":"ワックスがけの三日月","first_quarter":"第 1 四半期","waxing_gibbous":"ギブスのワックスがけ","full_moon":"満月","waning_gibbous":"衰退するギブス","last_quarter":"前四半期","waning_crescent":"下弦の三日月"},"events_list":{"march_equinox":"3月のお彼岸","june_solstice":"6月至","september_equinox":"9月のお彼岸","december_solstice":"12月至","quadrantids":"象限流星群","lyrids":"リリド","eta_aquariids":"みずがめ座イータ座","perseids":"ペルセウス座流星群","orionids":"オリオン座流星群","leonids":"しし座流星群","geminids":"ふたご座流星群","ursids":"ウルス科"},"editor_height":"ビューポートの高さ (px)","constellations_btn":"星座","planets_btn":"惑星","editor_constellations":"3D 星座を表示する","editor_planets":"惑星を表示する","constellations":{"orion":"オリオン座","ursa_major":"北斗七星","cassiopeia":"カシオペア","taurus":"おうし座","gemini":"ジェミニ","leo":"レオ","scorpius":"さそり座","cygnus":"シグナス","lyra":"ライラ（ベガ）","aquila":"アクイラ（アルタイル）","draco":"ドラコ","canis_major":"おおいぬ座 (シリウス)","crux":"サザンクロス","qinglong":"アズールドラゴン（青龍）","zhuque":"朱雀（朱雀）","baihu":"ホワイトタイガー（バイフ）","xuanwu":"黒亀（玄武）"},"planets":{"mercury":"水星","venus":"金星","mars":"火星","jupiter":"ジュピター","saturn":"土星"}},"ka":{"title":"3D ასტრონომიული ობსერვატორია","sun":"მზე","moon":"მთვარე","aurora":"ავრორას პროგნოზი","events":"ასტრონომიული მოვლენები","elevation":"ამაღლება","illumination":"განათებული","kp_index":"Kp ინდექსი","aurora_low":"დაბალი (მშვიდი)","aurora_moderate":"ზომიერი (მაღალი განედები)","aurora_high":"მაღალი (საშუალო განედები)","aurora_storm":"გეომაგნიტური ქარიშხალი!","today":"დღეს!","in_days_one":"{days} დღეში","in_days_other":"{days} დღეში","reset_view":"ხედის გადატვირთვა","auto_rotate":"როტაცია","loading_3d":"იტვირთება 3D მოდელები...","webgl_error":"Three.js / WebGL მიუწვდომელია. დააინსტალირეთ Shared Three.js რესურსი.","editor_title":"ბარათის სათაური","editor_sun":"მზის არსება","editor_moon":"მთვარის ერთეული (არასავალდებულო)","editor_aurora":"Aurora / Kp Entity (სურვილისამებრ)","editor_kp_demo":"დემო Kp ინდექსი (0-9)","editor_rotate":"სცენის ავტომატური როტაცია","editor_events":"ასტრონომიული მოვლენების ჩვენება","phases":{"new_moon":"ახალი მთვარე","waxing_crescent":"ცვილის ნახევარმთვარე","first_quarter":"პირველი კვარტალი","waxing_gibbous":"ცვილის ცვილი გიბოუსი","full_moon":"სავსე მთვარე","waning_gibbous":"უნაყოფო გიბოუსი","last_quarter":"ბოლო კვარტალი","waning_crescent":"ჩამქრალი ნახევარმთვარე"},"events_list":{"march_equinox":"მარტის ბუნიობა","june_solstice":"ივნისის მზებუდობა","september_equinox":"სექტემბრის ბუნიობა","december_solstice":"დეკემბრის მზებუდობა","quadrantids":"კვადრატი","lyrids":"ლირიდები","eta_aquariids":"Eta Aquariids","perseids":"პერსეიდები","orionids":"ორიონიდები","leonids":"ლეონიდები","geminids":"ტყუპები","ursids":"ურსიდები"},"editor_height":"ხედის პორტის სიმაღლე (px)","constellations_btn":"თანავარსკვლავედები","planets_btn":"პლანეტები","editor_constellations":"3D თანავარსკვლავედების ჩვენება","editor_planets":"პლანეტების ჩვენება","constellations":{"orion":"ორიონი","ursa_major":"დიდი დიპერი","cassiopeia":"კასიოპია","taurus":"კურო","gemini":"ტყუპები","leo":"ლეო","scorpius":"მორიელი","cygnus":"ციგნუსი","lyra":"ლირა (ვეგა)","aquila":"აკვილა (Altair)","draco":"დრაკო","canis_major":"Canis Major (სირიუსი)","crux":"სამხრეთის ჯვარი","qinglong":"ცისფერი დრაკონი (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"თეთრი ვეფხვი (ბაიჰუ)","xuanwu":"შავი კუ (Xuanwu)"},"planets":{"mercury":"მერკური","venus":"ვენერა","mars":"მარსი","jupiter":"იუპიტერი","saturn":"სატურნი"}},"ko":{"title":"3D 천문대","sun":"태양","moon":"달","aurora":"오로라 예보","events":"천문현상","elevation":"고도","illumination":"조명","kp_index":"Kp 지수","aurora_low":"낮음(조용함)","aurora_moderate":"보통 (고위도)","aurora_high":"높음(중위도)","aurora_storm":"지자기폭풍!","today":"오늘!","in_days_one":"1일 안에 {days}","in_days_other":"17일 안에 {days}","reset_view":"보기 재설정","auto_rotate":"회전","loading_3d":"3D 모델 로드 중...","webgl_error":"Three.js/WebGL을 사용할 수 없습니다. 공유 Three.js 리소스를 설치합니다.","editor_title":"카드 제목","editor_sun":"썬 엔터티","editor_moon":"달 엔터티(선택 사항)","editor_aurora":"Aurora / Kp 엔터티(선택 사항)","editor_kp_demo":"데모 Kp 지수(0-9)","editor_rotate":"장면 자동 회전","editor_events":"천문 현상 표시","phases":{"new_moon":"뉴문","waxing_crescent":"왁싱 초승달","first_quarter":"1분기","waxing_gibbous":"왁싱","full_moon":"보름달","waning_gibbous":"쇠퇴하는 기버스","last_quarter":"지난 분기","waning_crescent":"쇠퇴하는 초승달"},"events_list":{"march_equinox":"3월 춘분","june_solstice":"6월 동지","september_equinox":"9월 춘분","december_solstice":"12월 동지","quadrantids":"사분면","lyrids":"리리드","eta_aquariids":"에타 물병자리","perseids":"페르세우스","orionids":"오리온자리","leonids":"레오니드","geminids":"쌍둥이자리","ursids":"Ursids"},"editor_height":"뷰포트 높이(px)","constellations_btn":"별자리","planets_btn":"행성","editor_constellations":"3D 별자리 표시","editor_planets":"행성 표시","constellations":{"orion":"오리온","ursa_major":"북두칠성","cassiopeia":"카시오페이아","taurus":"황소자리","gemini":"쌍둥이자리","leo":"레오","scorpius":"전갈자리","cygnus":"시그너스","lyra":"거문고(베가)","aquila":"아퀼라(알타이르)","draco":"드라코","canis_major":"큰개자리(시리우스)","crux":"서던 크로스","qinglong":"청룡(청룡)","zhuque":"주홍새(Zhuque)","baihu":"백호(백호)","xuanwu":"검은 거북이(쉬안우)"},"planets":{"mercury":"수성","venus":"비너스","mars":"화성","jupiter":"목성","saturn":"토성"}},"lb":{"title":"3D Astronomesch Observatoire","sun":"Sonn","moon":"Mound","aurora":"Aurora Prognosen","events":"Astronomesch Evenementer","elevation":"Héicht","illumination":"Beliicht","kp_index":"Kp Index","aurora_low":"Niddereg (roueg)","aurora_moderate":"Mëttelméisseg (Héich Breedegraden)","aurora_high":"Héich (Mëttel Breedegraden)","aurora_storm":"Geomagnetesche Stuerm!","today":"Haut!","in_days_one":"an {days} dag","in_days_other":"an {days} Deeg","reset_view":"Reset View","auto_rotate":"Rotéieren","loading_3d":"Lueden 3D Modeller ...","webgl_error":"Three.js / WebGL net verfügbar. Installéiert Shared Three.js Ressource.","editor_title":"Kaart Titel","editor_sun":"Sonn Entitéit","editor_moon":"Moon Entity (optional)","editor_aurora":"Aurora / Kp Entity (optional)","editor_kp_demo":"Demo Kp Index (0-9)","editor_rotate":"Auto-Rotatioun Szen","editor_events":"Show astronomesch Evenementer","phases":{"new_moon":"Neie Mound","waxing_crescent":"Waxing Crescent","first_quarter":"Éischt Véierel","waxing_gibbous":"Waxing Gibbous","full_moon":"Vollmound","waning_gibbous":"Verschwannen Gibbous","last_quarter":"Leschten Trimester","waning_crescent":"Waning Crescent"},"events_list":{"march_equinox":"Mäerz Equinox","june_solstice":"Juni Solstice","september_equinox":"September Equinox","december_solstice":"Dezember Solstice","quadrantids":"Quadrantiden","lyrids":"Lyrids","eta_aquariids":"Eta Aquariids","perseids":"Perseiden","orionids":"Orioniden","leonids":"Leoniden","geminids":"Geminiden","ursids":"Ursids"},"editor_height":"Viewport Héicht (px)","constellations_btn":"Stärebiller","planets_btn":"Planéiten","editor_constellations":"Show 3D Stärebiller","editor_planets":"Planéiten weisen","constellations":{"orion":"Orion","ursa_major":"Big Dipper","cassiopeia":"Cassiopeia","taurus":"Stier","gemini":"Gemini","leo":"Leo","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Südkreuz","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"Wäiss Tiger (Baihu)","xuanwu":"Black Tortoise (Xuanwu)"},"planets":{"mercury":"Merkur","venus":"Venus","mars":"Mars","jupiter":"Jupiter","saturn":"Saturn"}},"lt":{"title":"3D astronomijos observatorija","sun":"Saulė","moon":"Mėnulis","aurora":"Auroros prognozė","events":"Astronominiai įvykiai","elevation":"Pakilimas","illumination":"Apšviestas","kp_index":"Kp indeksas","aurora_low":"Žemas (tylus)","aurora_moderate":"Vidutinis (didelės platumos)","aurora_high":"Aukšta (vidutinės platumos)","aurora_storm":"Geomagnetinė audra!","today":"Šiandien!","in_days_one":"per {days} dieną","in_days_other":"per {days} dienų","reset_view":"Iš naujo nustatyti rodinį","auto_rotate":"Pasukti","loading_3d":"Įkeliami 3D modeliai...","webgl_error":"Three.js / WebGL nepasiekiamas. Įdiekite bendrinamą Three.js šaltinį.","editor_title":"Kortelės pavadinimas","editor_sun":"Saulės esybė","editor_moon":"Mėnulio esybė (neprivaloma)","editor_aurora":"Aurora / Kp subjektas (neprivaloma)","editor_kp_demo":"Demonstracinės Kp indeksas (0-9)","editor_rotate":"Automatiškai pasukti sceną","editor_events":"Rodyti astronominius įvykius","phases":{"new_moon":"Jaunatis","waxing_crescent":"Augantis pusmėnulis","first_quarter":"Pirmas ketvirtis","waxing_gibbous":"Gibbous vaškavimas","full_moon":"Pilnatis","waning_gibbous":"Mažėjantis Gibbousas","last_quarter":"Paskutinis ketvirtis","waning_crescent":"Mažėjantis pusmėnulis"},"events_list":{"march_equinox":"Kovo lygiadienis","june_solstice":"Birželio saulėgrįža","september_equinox":"Rugsėjo lygiadienis","december_solstice":"Gruodžio saulėgrįža","quadrantids":"Kvadrantidai","lyrids":"Lyridai","eta_aquariids":"Eta Aquariids","perseids":"Perseidai","orionids":"Orionidai","leonids":"Leonidai","geminids":"Geminidai","ursids":"Ursidai"},"editor_height":"Vaizdo srities aukštis (tšk.)","constellations_btn":"Žvaigždynai","planets_btn":"Planetos","editor_constellations":"Rodyti 3D žvaigždynus","editor_planets":"Rodyti planetas","constellations":{"orion":"Orionas","ursa_major":"Big Dipper","cassiopeia":"Kasiopėja","taurus":"Jautis","gemini":"Dvyniai","leo":"Liūtas","scorpius":"Skorpionas","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Akvila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirijus)","crux":"Pietų kryžius","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermilion paukštis (Zhuque)","baihu":"Baltasis tigras (Baihu)","xuanwu":"Juodasis vėžlys (Xuanwu)"},"planets":{"mercury":"Merkurijus","venus":"Venera","mars":"Marsas","jupiter":"Jupiteris","saturn":"Saturnas"}},"lv":{"title":"3D astronomiskā observatorija","sun":"Sv","moon":"Mēness","aurora":"Aurora Prognoze","events":"Astronomiskie notikumi","elevation":"Pacēlums","illumination":"Izgaismots","kp_index":"Kp indekss","aurora_low":"Zems (kluss)","aurora_moderate":"Vidēji (augsti platuma grādi)","aurora_high":"Augsts (vidēji platuma grādi)","aurora_storm":"Ģeomagnētiskā vētra!","today":"Šodien!","in_days_one":"{days} dienā","in_days_other":"{days} dienu laikā","reset_view":"Atiestatīt skatu","auto_rotate":"Pagriezt","loading_3d":"Notiek 3D modeļu ielāde...","webgl_error":"Three.js / WebGL nav pieejams. Instalējiet kopīgoto Three.js resursu.","editor_title":"Kartes nosaukums","editor_sun":"Saules būtne","editor_moon":"Mēness būtne (pēc izvēles)","editor_aurora":"Aurora/Kp entītija (pēc izvēles)","editor_kp_demo":"Demonstrācijas Kp indekss (0-9)","editor_rotate":"Automātiski pagriezt sižetu","editor_events":"Rādīt astronomiskos notikumus","phases":{"new_moon":"Jauns Mēness","waxing_crescent":"Augošs pusmēness","first_quarter":"Pirmais ceturksnis","waxing_gibbous":"Vaksācija Gibbous","full_moon":"Pilnmēness","waning_gibbous":"Dilstošs Gibbous","last_quarter":"Pēdējais ceturksnis","waning_crescent":"Dilstošs pusmēness"},"events_list":{"march_equinox":"marta ekvinokcija","june_solstice":"jūnija saulgrieži","september_equinox":"Septembra ekvinokcija","december_solstice":"decembra saulgrieži","quadrantids":"Kvadrantīdas","lyrids":"Lirīdas","eta_aquariids":"Eta Aquariids","perseids":"Perseīdas","orionids":"Orionīdi","leonids":"Leonīds","geminids":"Geminids","ursids":"Ursids"},"editor_height":"Skata loga augstums (pikseļi)","constellations_btn":"Zvaigznāji","planets_btn":"Planētas","editor_constellations":"Rādīt 3D zvaigznājus","editor_planets":"Parādīt planētas","constellations":{"orion":"Orion","ursa_major":"Lielais Lācis","cassiopeia":"Kasiopeja","taurus":"Vērsis","gemini":"Dvīņi","leo":"Lauva","scorpius":"Skorpions","cygnus":"Cygnus","lyra":"Lira (Vega)","aquila":"Akvila (Altair)","draco":"Drako","canis_major":"Canis Major (Sīriuss)","crux":"Dienvidu krusts","qinglong":"debeszils pūķis (Qinglong)","zhuque":"Vermilion putns (Zhuque)","baihu":"Baltais tīģeris (Baihu)","xuanwu":"Melnais bruņurupucis (Xuanwu)"},"planets":{"mercury":"Merkurs","venus":"Venēra","mars":"Marss","jupiter":"Jupiters","saturn":"Saturns"}},"mk":{"title":"3D астрономска опсерваторија","sun":"Сонцето","moon":"Месечината","aurora":"Прогноза на Аурора","events":"Астрономски настани","elevation":"Висина","illumination":"Осветлен","kp_index":"Кп Индекс","aurora_low":"Ниско (тивко)","aurora_moderate":"Умерено (Високи географски широчини)","aurora_high":"Високи (средни ширини)","aurora_storm":"Геомагнетна бура!","today":"Денеска!","in_days_one":"за {days} ден","in_days_other":"за {days} дена","reset_view":"Ресетирај го приказот","auto_rotate":"Ротирај","loading_3d":"Се вчитуваат 3D модели...","webgl_error":"Three.js / WebGL е недостапен. Инсталирајте го Shared Three.js Resource.","editor_title":"Наслов на картичката","editor_sun":"Сонце ентитет","editor_moon":"Месечина (опционално)","editor_aurora":"Aurora / Kp Entity (изборно)","editor_kp_demo":"Демо Kp индекс (0-9)","editor_rotate":"Автоматска ротација на сцената","editor_events":"Прикажи астрономски настани","phases":{"new_moon":"млада месечина","waxing_crescent":"Депилација полумесечина","first_quarter":"Прв квартал","waxing_gibbous":"Депилација на Gibbous","full_moon":"Полна месечина","waning_gibbous":"Вининг Гибус","last_quarter":"Последна четвртина","waning_crescent":"Слабена полумесечина"},"events_list":{"march_equinox":"Мартовска рамноденица","june_solstice":"Јунска краткоденица","september_equinox":"Септемвриска рамноденица","december_solstice":"Декемвриска краткоденица","quadrantids":"Квадрантиди","lyrids":"Лириди","eta_aquariids":"Eta Aquariids","perseids":"Персеиди","orionids":"Ориониди","leonids":"Леониди","geminids":"Геминиди","ursids":"Урсиди"},"editor_height":"Висина на пристаништето (px)","constellations_btn":"Соѕвездија","planets_btn":"Планети","editor_constellations":"Прикажи 3D соѕвездија","editor_planets":"Прикажи планети","constellations":{"orion":"Орион","ursa_major":"Голема Мечка","cassiopeia":"Касиопеја","taurus":"Бик","gemini":"Близнаци","leo":"Лео","scorpius":"Скорпија","cygnus":"Лебед","lyra":"Лира (Вега)","aquila":"Акила (Алтаир)","draco":"Драко","canis_major":"Канис мајор (Сириус)","crux":"Јужен крст","qinglong":"Азурен змеј (Кинглонг)","zhuque":"Вермилион птица (Zhuque)","baihu":"Бел тигар (Баиху)","xuanwu":"Црна желка (Xuanwu)"},"planets":{"mercury":"Меркур","venus":"Венера","mars":"Марс","jupiter":"Јупитер","saturn":"Сатурн"}},"ml":{"title":"3D ജ്യോതിശാസ്ത്ര നിരീക്ഷണാലയം","sun":"സൂര്യൻ","moon":"ചന്ദ്രൻ","aurora":"അറോറ പ്രവചനം","events":"ജ്യോതിശാസ്ത്ര സംഭവങ്ങൾ","elevation":"എലവേഷൻ","illumination":"പ്രകാശിച്ചു","kp_index":"കെപി സൂചിക","aurora_low":"താഴ്ന്നത് (ശാന്തം)","aurora_moderate":"മിതമായ (ഉയർന്ന അക്ഷാംശങ്ങൾ)","aurora_high":"ഉയർന്ന (മധ്യ അക്ഷാംശങ്ങൾ)","aurora_storm":"ഭൂകാന്തിക കൊടുങ്കാറ്റ്!","today":"ഇന്ന്!","in_days_one":"{days} ദിവസത്തിനുള്ളിൽ","in_days_other":"{days} ദിവസത്തിനുള്ളിൽ","reset_view":"കാഴ്ച പുനഃസജ്ജമാക്കുക","auto_rotate":"തിരിക്കുക","loading_3d":"3D മോഡലുകൾ ലോഡ് ചെയ്യുന്നു...","webgl_error":"Three.js / WebGL ലഭ്യമല്ല. പങ്കിട്ട Three.js റിസോഴ്‌സ് ഇൻസ്റ്റാൾ ചെയ്യുക.","editor_title":"കാർഡ് ശീർഷകം","editor_sun":"സൺ എൻ്റിറ്റി","editor_moon":"മൂൺ എൻ്റിറ്റി (ഓപ്ഷണൽ)","editor_aurora":"അറോറ / കെപി എൻ്റിറ്റി (ഓപ്ഷണൽ)","editor_kp_demo":"ഡെമോ കെപി സൂചിക (0-9)","editor_rotate":"സ്വയമേവ തിരിയുന്ന രംഗം","editor_events":"ജ്യോതിശാസ്ത്ര സംഭവങ്ങൾ കാണിക്കുക","phases":{"new_moon":"അമാവാസി","waxing_crescent":"വാക്സിംഗ് ക്രസൻ്റ്","first_quarter":"ആദ്യ പാദം","waxing_gibbous":"വാക്സിംഗ് ഗിബ്ബസ്","full_moon":"പൂർണ്ണ ചന്ദ്രൻ","waning_gibbous":"ക്ഷയിച്ചുപോകുന്ന ഗിബ്ബസ്","last_quarter":"അവസാന പാദം","waning_crescent":"ക്ഷയിക്കുന്ന ചന്ദ്രക്കല"},"events_list":{"march_equinox":"മാർച്ച് വിഷുദിനം","june_solstice":"ജൂൺ അറുതി","september_equinox":"സെപ്റ്റംബർ വിഷുദിനം","december_solstice":"ഡിസംബർ സോളിസ്റ്റിസ്","quadrantids":"ചതുർഭുജങ്ങൾ","lyrids":"ലിറിഡുകൾ","eta_aquariids":"ഈറ്റ അക്വാറിഡുകൾ","perseids":"പെർസീഡ്സ്","orionids":"ഓറിയോണിഡുകൾ","leonids":"ലിയോണിഡുകൾ","geminids":"ജെമിനിഡുകൾ","ursids":"ഉർസിഡുകൾ"},"editor_height":"വ്യൂപോർട്ട് ഉയരം (px)","constellations_btn":"നക്ഷത്രസമൂഹങ്ങൾ","planets_btn":"ഗ്രഹങ്ങൾ","editor_constellations":"3D നക്ഷത്രസമൂഹങ്ങൾ കാണിക്കുക","editor_planets":"ഗ്രഹങ്ങളെ കാണിക്കുക","constellations":{"orion":"ഓറിയോൺ","ursa_major":"ബിഗ് ഡിപ്പർ","cassiopeia":"കാസിയോപ്പിയ","taurus":"ടോറസ്","gemini":"മിഥുനം","leo":"ലിയോ","scorpius":"വൃശ്ചികം","cygnus":"സിഗ്നസ്","lyra":"ലൈറ (വേഗ)","aquila":"അക്വില (അൾട്ടയർ)","draco":"ഡ്രാക്കോ","canis_major":"കാനിസ് മേജർ (സിറിയസ്)","crux":"സതേൺ ക്രോസ്","qinglong":"അസൂർ ഡ്രാഗൺ (ക്വിംഗ്ലോങ്)","zhuque":"വെർമിലിയൻ പക്ഷി (സുക്ക്)","baihu":"വെള്ളക്കടുവ (ബൈഹു)","xuanwu":"കറുത്ത ആമ (Xuanwu)"},"planets":{"mercury":"ബുധൻ","venus":"ശുക്രൻ","mars":"ചൊവ്വ","jupiter":"വ്യാഴം","saturn":"ശനി"}},"nb":{"title":"3D astronomisk observatorium","sun":"Sol","moon":"Måne","aurora":"Aurora-varsel","events":"Astronomiske hendelser","elevation":"Høyde","illumination":"Opplyst","kp_index":"Kp-indeks","aurora_low":"Lav (stille)","aurora_moderate":"Moderat (høye breddegrader)","aurora_high":"Høy (mellom breddegrader)","aurora_storm":"Geomagnetisk storm!","today":"I dag!","in_days_one":"på {days} dag","in_days_other":"på {days} dager","reset_view":"Tilbakestill visning","auto_rotate":"Roter","loading_3d":"Laster 3D-modeller ...","webgl_error":"Three.js / WebGL utilgjengelig. Installer Shared Three.js Resource.","editor_title":"Korttittel","editor_sun":"Sun Entity","editor_moon":"Måneenhet (valgfritt)","editor_aurora":"Aurora / Kp Entity (valgfritt)","editor_kp_demo":"Demo Kp-indeks (0-9)","editor_rotate":"Auto-roter scene","editor_events":"Vis astronomiske begivenheter","phases":{"new_moon":"Nymåne","waxing_crescent":"Voksende halvmåne","first_quarter":"Første kvartal","waxing_gibbous":"Voksende Gibbous","full_moon":"Fullmåne","waning_gibbous":"Avtagende Gibbous","last_quarter":"Siste kvartal","waning_crescent":"Avtagende halvmåne"},"events_list":{"march_equinox":"Mars jevndøgn","june_solstice":"juni solverv","september_equinox":"Septemberjevndøgn","december_solstice":"desembersolverv","quadrantids":"Quadrantider","lyrids":"Lyrids","eta_aquariids":"Eta Aquariids","perseids":"Perseider","orionids":"Orionider","leonids":"Leonider","geminids":"Geminider","ursids":"Ursider"},"editor_height":"Viewport Høyde (px)","constellations_btn":"Konstellasjoner","planets_btn":"Planeter","editor_constellations":"Vis 3D-konstellasjoner","editor_planets":"Vis planeter","constellations":{"orion":"Orion","ursa_major":"Big Dipper","cassiopeia":"Cassiopeia","taurus":"Tyren","gemini":"Tvillingene","leo":"Leo","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Sørkors","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"White Tiger (Baihu)","xuanwu":"Svart skilpadde (Xuanwu)"},"planets":{"mercury":"Merkur","venus":"Venus","mars":"Mars","jupiter":"Jupiter","saturn":"Saturn"}},"nl":{"title":"3D Astronomisch Observatorium","sun":"Zon","moon":"Maan","aurora":"Aurora-voorspelling","events":"Astronomische gebeurtenissen","elevation":"Hoogte","illumination":"Verlicht","kp_index":"Kp-index","aurora_low":"Laag (stil)","aurora_moderate":"Matig (hoge breedtegraden)","aurora_high":"Hoog (gemiddelde breedtegraden)","aurora_storm":"Geomagnetische storm!","today":"Vandaag!","in_days_one":"binnen {days} dag","in_days_other":"binnen {days} dagen","reset_view":"Weergave opnieuw instellen","auto_rotate":"Draaien","loading_3d":"3D-modellen laden...","webgl_error":"Three.js / WebGL niet beschikbaar. Installeer de gedeelde Three.js-bron.","editor_title":"Kaarttitel","editor_sun":"Zon entiteit","editor_moon":"Maanentiteit (optioneel)","editor_aurora":"Aurora / Kp-entiteit (optioneel)","editor_kp_demo":"Demo Kp-index (0-9)","editor_rotate":"Scène automatisch roteren","editor_events":"Astronomische gebeurtenissen weergeven","phases":{"new_moon":"Nieuwe Maan","waxing_crescent":"Wassende halve maan","first_quarter":"Eerste kwartaal","waxing_gibbous":"Gibbous in de was zetten","full_moon":"Volle Maan","waning_gibbous":"Afnemende Gibbous","last_quarter":"Laatste kwartaal","waning_crescent":"Afnemende halve maan"},"events_list":{"march_equinox":"Maart Equinox","june_solstice":"Juni zonnewende","september_equinox":"September-Equinox","december_solstice":"De zonnewende van december","quadrantids":"Kwadranten","lyrids":"Lyriden","eta_aquariids":"Eta Aquariden","perseids":"Perseïden","orionids":"Orioniden","leonids":"Leoniden","geminids":"Geminiden","ursids":"Ursiden"},"editor_height":"Viewport-hoogte (px)","constellations_btn":"Sterrenbeelden","planets_btn":"Planeten","editor_constellations":"Toon 3D-sterrenbeelden","editor_planets":"Planeten tonen","constellations":{"orion":"Orion","ursa_major":"Grote dipper","cassiopeia":"Cassiopeia","taurus":"Stier","gemini":"Tweeling","leo":"Leeuw","scorpius":"Schorpioen","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Grote Hond (Sirius)","crux":"Zuiderkruis","qinglong":"Azuurblauwe Draak (Qinglong)","zhuque":"Vermiljoen Vogel (Zhuque)","baihu":"Witte Tijger (Baihu)","xuanwu":"Zwarte schildpad (Xuanwu)"},"planets":{"mercury":"Mercurius","venus":"Venus","mars":"Mars","jupiter":"Jupiter","saturn":"Saturnus"}},"nn":{"title":"3D Astronomical Observatory","sun":"Sun","moon":"Moon","aurora":"Aurora Forecast","events":"Astronomical Events","elevation":"Elevation","illumination":"Illuminated","kp_index":"Kp Index","aurora_low":"Low (Quiet)","aurora_moderate":"Moderate (High Latitudes)","aurora_high":"High (Mid Latitudes)","aurora_storm":"Geomagnetic Storm!","today":"Today!","in_days_one":"in {days} day","in_days_other":"in {days} days","reset_view":"Reset View","auto_rotate":"Rotate","loading_3d":"Loading 3D models...","webgl_error":"Three.js / WebGL unavailable. Install Shared Three.js Resource.","editor_title":"Card Title","editor_sun":"Sun Entity","editor_moon":"Moon Entity (optional)","editor_aurora":"Aurora / Kp Entity (optional)","editor_kp_demo":"Demo Kp Index (0-9)","editor_rotate":"Auto-Rotate Scene","editor_events":"Show Astronomical Events","phases":{"new_moon":"New Moon","waxing_crescent":"Waxing Crescent","first_quarter":"First Quarter","waxing_gibbous":"Waxing Gibbous","full_moon":"Full Moon","waning_gibbous":"Waning Gibbous","last_quarter":"Last Quarter","waning_crescent":"Waning Crescent"},"events_list":{"march_equinox":"March Equinox","june_solstice":"June Solstice","september_equinox":"September Equinox","december_solstice":"December Solstice","quadrantids":"Quadrantids","lyrids":"Lyrids","eta_aquariids":"Eta Aquariids","perseids":"Perseids","orionids":"Orionids","leonids":"Leonids","geminids":"Geminids","ursids":"Ursids"},"editor_height":"Viewport Height (px)","constellations_btn":"Constellations","planets_btn":"Planets","editor_constellations":"Show 3D Constellations","editor_planets":"Show Planets","constellations":{"orion":"Orion","ursa_major":"Big Dipper","cassiopeia":"Cassiopeia","taurus":"Taurus","gemini":"Gemini","leo":"Leo","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Southern Cross","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"White Tiger (Baihu)","xuanwu":"Black Tortoise (Xuanwu)"},"planets":{"mercury":"Mercury","venus":"Venus","mars":"Mars","jupiter":"Jupiter","saturn":"Saturn"}},"pl":{"title":"Obserwatorium Astronomiczne 3D","sun":"niedziela","moon":"Księżyc","aurora":"Prognoza zorzy","events":"Wydarzenia astronomiczne","elevation":"Elewacja","illumination":"Oświetlony","kp_index":"Indeks Kp","aurora_low":"Niski (cichy)","aurora_moderate":"Umiarkowane (wysokie szerokości geograficzne)","aurora_high":"Wysokie (średnie szerokości geograficzne)","aurora_storm":"Burza geomagnetyczna!","today":"Dzisiaj!","in_days_one":"w {days} dzień","in_days_other":"za {days} dni","reset_view":"Zresetuj widok","auto_rotate":"Obróć","loading_3d":"Ładowanie modeli 3D...","webgl_error":"Three.js / WebGL niedostępne. Zainstaluj udostępniony zasób Three.js.","editor_title":"Tytuł karty","editor_sun":"Istota Słońca","editor_moon":"Istota Księżycowa (opcjonalnie)","editor_aurora":"Jednostka Aurora / Kp (opcjonalnie)","editor_kp_demo":"Indeks demonstracyjnego Kp (0-9)","editor_rotate":"Automatyczne obracanie sceny","editor_events":"Pokaż wydarzenia astronomiczne","phases":{"new_moon":"Księżyc w nowiu","waxing_crescent":"Woskujący Półksiężyc","first_quarter":"Pierwsza kwarta","waxing_gibbous":"Woskowanie Gibbousa","full_moon":"Pełnia Księżyca","waning_gibbous":"Ubywający Gibbous","last_quarter":"Ostatni kwartał","waning_crescent":"Ubywający Półksiężyc"},"events_list":{"march_equinox":"Równonoc marcowa","june_solstice":"Przesilenie czerwcowe","september_equinox":"Równonoc wrześniowa","december_solstice":"Przesilenie grudniowe","quadrantids":"Kwadrantydy","lyrids":"Lirydy","eta_aquariids":"Eta Akwarydy","perseids":"Perseidy","orionids":"Orionidy","leonids":"Leonidy","geminids":"Geminidy","ursids":"Ursydy"},"editor_height":"Wysokość rzutni (px)","constellations_btn":"Konstelacje","planets_btn":"Planety","editor_constellations":"Pokaż konstelacje 3D","editor_planets":"Pokaż planety","constellations":{"orion":"Orion","ursa_major":"Wielki Wóz","cassiopeia":"Kasjopeja","taurus":"Byk","gemini":"Bliźnięta","leo":"Lew","scorpius":"Skorpion","cygnus":"Cygnus","lyra":"Lira (Vega)","aquila":"Akwila (Altair)","draco":"Draco","canis_major":"Canis Major (Syriusz)","crux":"Krzyż Południa","qinglong":"Lazurowy Smok (Qinglong)","zhuque":"Cynobrowy ptak (Zhuque)","baihu":"Biały Tygrys (Baihu)","xuanwu":"Czarny żółw (Xuanwu)"},"planets":{"mercury":"Rtęć","venus":"Wenus","mars":"Mars","jupiter":"Jowisz","saturn":"Saturna"}},"pt-BR":{"title":"Observatório Astronômico 3D","sun":"Sol","moon":"Lua","aurora":"Previsão Aurora","events":"Eventos Astronômicos","elevation":"Elevação","illumination":"Iluminado","kp_index":"Índice Kp","aurora_low":"Baixo (silencioso)","aurora_moderate":"Moderado (altas latitudes)","aurora_high":"Alto (latitudes médias)","aurora_storm":"Tempestade Geomagnética!","today":"Hoje!","in_days_one":"em {days} dia","in_days_other":"em {days} dias","reset_view":"Redefinir visualização","auto_rotate":"Girar","loading_3d":"Carregando modelos 3D...","webgl_error":"Three.js/WebGL indisponível. Instale o recurso Three.js compartilhado.","editor_title":"Título do cartão","editor_sun":"Entidade Sol","editor_moon":"Entidade Lunar (opcional)","editor_aurora":"Entidade Aurora/Kp (opcional)","editor_kp_demo":"Índice Kp de demonstração (0-9)","editor_rotate":"Cena de rotação automática","editor_events":"Mostrar eventos astronômicos","phases":{"new_moon":"Lua Nova","waxing_crescent":"Crescente Crescente","first_quarter":"Primeiro Trimestre","waxing_gibbous":"Depilação Gibosa","full_moon":"Lua Cheia","waning_gibbous":"Minguante Giboso","last_quarter":"Último trimestre","waning_crescent":"Crescente Minguante"},"events_list":{"march_equinox":"Equinócio de março","june_solstice":"Solstício de junho","september_equinox":"Equinócio de setembro","december_solstice":"Solstício de dezembro","quadrantids":"Quadrântidas","lyrids":"Líridas","eta_aquariids":"Eta Aquarídeos","perseids":"Perseidas","orionids":"Orionidas","leonids":"Leônidas","geminids":"Geminídeos","ursids":"Úrsidas"},"editor_height":"Altura da janela de visualização (px)","constellations_btn":"Constelações","planets_btn":"Planetas","editor_constellations":"Mostrar constelações 3D","editor_planets":"Mostrar planetas","constellations":{"orion":"Órion","ursa_major":"Ursa Maior","cassiopeia":"Cassiopéia","taurus":"Touro","gemini":"Gêmeos","leo":"Leão","scorpius":"Escorpião","cygnus":"Cisne","lyra":"Lyra (Vega)","aquila":"Áquila (Altar)","draco":"Draco","canis_major":"Cão Maior (Sirius)","crux":"Cruzeiro do Sul","qinglong":"Dragão Azul (Qinglong)","zhuque":"Pássaro Escarlate (Zhuque)","baihu":"Tigre Branco (Baihu)","xuanwu":"Tartaruga Negra (Xuanwu)"},"planets":{"mercury":"Mercúrio","venus":"Vênus","mars":"Marte","jupiter":"Júpiter","saturn":"Saturno"}},"pt":{"title":"Observatório Astronômico 3D","sun":"Sol","moon":"Lua","aurora":"Previsão Aurora","events":"Eventos Astronômicos","elevation":"Elevação","illumination":"Iluminado","kp_index":"Índice Kp","aurora_low":"Baixo (silencioso)","aurora_moderate":"Moderado (altas latitudes)","aurora_high":"Alto (latitudes médias)","aurora_storm":"Tempestade Geomagnética!","today":"Hoje!","in_days_one":"em {days} dia","in_days_other":"em {days} dias","reset_view":"Redefinir visualização","auto_rotate":"Girar","loading_3d":"Carregando modelos 3D...","webgl_error":"Three.js/WebGL indisponível. Instale o recurso Three.js compartilhado.","editor_title":"Título do cartão","editor_sun":"Entidade Sol","editor_moon":"Entidade Lunar (opcional)","editor_aurora":"Entidade Aurora/Kp (opcional)","editor_kp_demo":"Índice Kp de demonstração (0-9)","editor_rotate":"Cena de rotação automática","editor_events":"Mostrar eventos astronômicos","phases":{"new_moon":"Lua Nova","waxing_crescent":"Crescente Crescente","first_quarter":"Primeiro Trimestre","waxing_gibbous":"Depilação Gibosa","full_moon":"Lua Cheia","waning_gibbous":"Minguante Giboso","last_quarter":"Último trimestre","waning_crescent":"Crescente Minguante"},"events_list":{"march_equinox":"Equinócio de março","june_solstice":"Solstício de junho","september_equinox":"Equinócio de setembro","december_solstice":"Solstício de dezembro","quadrantids":"Quadrântidas","lyrids":"Líridas","eta_aquariids":"Eta Aquarídeos","perseids":"Perseidas","orionids":"Orionidas","leonids":"Leônidas","geminids":"Geminídeos","ursids":"Úrsidas"},"editor_height":"Altura da janela de visualização (px)","constellations_btn":"Constelações","planets_btn":"Planetas","editor_constellations":"Mostrar constelações 3D","editor_planets":"Mostrar planetas","constellations":{"orion":"Órion","ursa_major":"Ursa Maior","cassiopeia":"Cassiopéia","taurus":"Touro","gemini":"Gêmeos","leo":"Leão","scorpius":"Escorpião","cygnus":"Cisne","lyra":"Lyra (Vega)","aquila":"Áquila (Altar)","draco":"Draco","canis_major":"Cão Maior (Sirius)","crux":"Cruzeiro do Sul","qinglong":"Dragão Azul (Qinglong)","zhuque":"Pássaro Escarlate (Zhuque)","baihu":"Tigre Branco (Baihu)","xuanwu":"Tartaruga Negra (Xuanwu)"},"planets":{"mercury":"Mercúrio","venus":"Vênus","mars":"Marte","jupiter":"Júpiter","saturn":"Saturno"}},"ro":{"title":"Observatorul Astronomic 3D","sun":"soare","moon":"Luna","aurora":"Prognoza Aurora","events":"Evenimente Astronomice","elevation":"Altitudinea","illumination":"Iluminat","kp_index":"Indicele Kp","aurora_low":"Scăzut (liniștit)","aurora_moderate":"Moderat (latitudini mari)","aurora_high":"Ridicat (latitudini medii)","aurora_storm":"Furtună Geomagnetică!","today":"Astăzi!","in_days_one":"in {days} zi","in_days_other":"in {days} zile","reset_view":"Resetați vizualizarea","auto_rotate":"Rotiți","loading_3d":"Se încarcă modelele 3D...","webgl_error":"Three.js/WebGL indisponibil. Instalați resursa partajată Three.js.","editor_title":"Titlul cardului","editor_sun":"Entitatea Soarelui","editor_moon":"Entitate lunară (opțional)","editor_aurora":"Aurora / Entitatea Kp (opțional)","editor_kp_demo":"Demo Kp Index (0-9)","editor_rotate":"Rotire automată scenă","editor_events":"Afișează evenimente astronomice","phases":{"new_moon":"Lună Nouă","waxing_crescent":"Semiluna în ceară","first_quarter":"Primul trimestru","waxing_gibbous":"Gibos în ceară","full_moon":"Lună Plină","waning_gibbous":"Waning Gibbous","last_quarter":"Ultimul trimestru","waning_crescent":"Semiluna în scădere"},"events_list":{"march_equinox":"Echinocțiul din martie","june_solstice":"Solstițiul de iunie","september_equinox":"Echinocțiul din septembrie","december_solstice":"Solstițiul de decembrie","quadrantids":"Padrantide","lyrids":"Liride","eta_aquariids":"Eta Aquariids","perseids":"Perseidele","orionids":"Orionidele","leonids":"Leonidele","geminids":"Geminide","ursids":"Ursids"},"editor_height":"Înălțimea ferestrei (px)","constellations_btn":"Constelații","planets_btn":"Planetele","editor_constellations":"Afișați constelații 3D","editor_planets":"Arată Planetele","constellations":{"orion":"Orion","ursa_major":"Carul Mare","cassiopeia":"Casiopea","taurus":"Taur","gemini":"Gemeni","leo":"Leu","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Crucea de Sud","qinglong":"Dragonul Azur (Qinglong)","zhuque":"Pasăre vermilion (Zhuque)","baihu":"Tigrul Alb (Baihu)","xuanwu":"broasca testoasa neagra (Xuanwu)"},"planets":{"mercury":"Mercur","venus":"Venus","mars":"Marte","jupiter":"Jupiter","saturn":"Saturn"}},"ru":{"title":"3D астрономическая обсерватория","sun":"Солнце","moon":"Луна","aurora":"Прогноз Авроры","events":"Астрономические события","elevation":"Высота","illumination":"с подсветкой","kp_index":"Индекс КП","aurora_low":"Низкий (Тихий)","aurora_moderate":"Умеренный (высокие широты)","aurora_high":"Высокий (Средние широты)","aurora_storm":"Геомагнитная буря!","today":"Сегодня!","in_days_one":"через {days} день","in_days_other":"через {days} дней","reset_view":"Сбросить вид","auto_rotate":"Поворот","loading_3d":"Загрузка 3D-моделей...","webgl_error":"Three.js/WebGL недоступен. Установите общий ресурс Three.js.","editor_title":"Название карты","editor_sun":"Солнечная сущность","editor_moon":"Лунная сущность (необязательно)","editor_aurora":"Аврора / КП Сущность (необязательно)","editor_kp_demo":"Демо-индекс Kp (0-9)","editor_rotate":"Автоповорот сцены","editor_events":"Показать астрономические события","phases":{"new_moon":"Новолуние","waxing_crescent":"Растущий полумесяц","first_quarter":"Первый квартал","waxing_gibbous":"Растущая луна","full_moon":"Полнолуние","waning_gibbous":"Убывающая Луна","last_quarter":"Последний квартал","waning_crescent":"Убывающий полумесяц"},"events_list":{"march_equinox":"Мартовское равноденствие","june_solstice":"Июньское солнцестояние","september_equinox":"Сентябрьское равноденствие","december_solstice":"Декабрьское солнцестояние","quadrantids":"Квадрантиды","lyrids":"Лириды","eta_aquariids":"Эта-Акварииды","perseids":"Персеиды","orionids":"Ориониды","leonids":"Леониды","geminids":"Геминиды","ursids":"Урсиды"},"editor_height":"Высота области просмотра (пикселей)","constellations_btn":"Созвездия","planets_btn":"Планеты","editor_constellations":"Показать 3D-созвездия","editor_planets":"Показать планеты","constellations":{"orion":"Орион","ursa_major":"Большая Медведица","cassiopeia":"Кассиопея","taurus":"Телец","gemini":"Близнецы","leo":"Лео","scorpius":"Скорпиус","cygnus":"Лебедь","lyra":"Лира (Вега)","aquila":"Аквила (Альтаир)","draco":"Драко","canis_major":"Большой Пёс (Сириус)","crux":"Южный Крест","qinglong":"Лазурный дракон (Цинлун)","zhuque":"Киноварная птица (Чжуке)","baihu":"Белый Тигр (Байху)","xuanwu":"Черная черепаха (Сюаньу)"},"planets":{"mercury":"Меркурий","venus":"Венера","mars":"Марс","jupiter":"Юпитер","saturn":"Сатурн"}},"sk":{"title":"3D astronomické observatórium","sun":"Slnko","moon":"Mesiac","aurora":"Predpoveď Aurory","events":"Astronomické udalosti","elevation":"Nadmorská výška","illumination":"Osvetlené","kp_index":"Kp index","aurora_low":"Nízka (tichá)","aurora_moderate":"Stredné (veľké zemepisné šírky)","aurora_high":"Vysoká (stredné zemepisné šírky)","aurora_storm":"Geomagnetická búrka!","today":"Dnes!","in_days_one":"za {days} deň","in_days_other":"za {days} dní","reset_view":"Obnoviť zobrazenie","auto_rotate":"Otočiť","loading_3d":"Načítavajú sa 3D modely...","webgl_error":"Three.js / WebGL nie je k dispozícii. Nainštalujte zdieľaný zdroj Three.js.","editor_title":"Názov karty","editor_sun":"Slnečná entita","editor_moon":"Mesačná entita (voliteľné)","editor_aurora":"Entita Aurora / Kp (voliteľné)","editor_kp_demo":"Demo Kp Index (0-9)","editor_rotate":"Automaticky otáčať scénu","editor_events":"Zobraziť astronomické udalosti","phases":{"new_moon":"Nový Mesiac","waxing_crescent":"Voskový polmesiac","first_quarter":"Prvý štvrťrok","waxing_gibbous":"Voskovanie Gibbous","full_moon":"Spln mesiaca","waning_gibbous":"Ubúdajúci Gibbous","last_quarter":"Posledný štvrťrok","waning_crescent":"Ubúdajúci polmesiac"},"events_list":{"march_equinox":"Marcová rovnodennosť","june_solstice":"Júnový slnovrat","september_equinox":"Septembrová rovnodennosť","december_solstice":"Decembrový slnovrat","quadrantids":"Kvadrantidy","lyrids":"Lyrids","eta_aquariids":"Eta Aquariids","perseids":"Perzeidy","orionids":"Orionidy","leonids":"Leonidy","geminids":"Geminidy","ursids":"Ursidy"},"editor_height":"Výška výrezu (px)","constellations_btn":"Súhvezdia","planets_btn":"Planéty","editor_constellations":"Zobraziť 3D konštelácie","editor_planets":"Zobraziť planéty","constellations":{"orion":"Orion","ursa_major":"Veľký voz","cassiopeia":"Cassiopeia","taurus":"Býk","gemini":"Blíženci","leo":"Leo","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Južný kríž","qinglong":"Azúrový drak (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"Biely tiger (Baihu)","xuanwu":"Čierna korytnačka (Xuanwu)"},"planets":{"mercury":"Merkúr","venus":"Venuša","mars":"Mars","jupiter":"Jupiter","saturn":"Saturn"}},"sl":{"title":"3D astronomski observatorij","sun":"sonce","moon":"Luna","aurora":"Napoved Aurora","events":"Astronomski dogodki","elevation":"Nadmorska višina","illumination":"Osvetljen","kp_index":"Indeks Kp","aurora_low":"Nizko (tiho)","aurora_moderate":"Zmerno (visoke zemljepisne širine)","aurora_high":"Visoko (srednje zemljepisne širine)","aurora_storm":"Geomagnetna nevihta!","today":"Danes!","in_days_one":"v {days} dnevu","in_days_other":"v {days} dneh","reset_view":"Ponastavi pogled","auto_rotate":"Zasukaj","loading_3d":"Nalaganje 3D modelov ...","webgl_error":"Three.js / WebGL ni na voljo. Namestite skupni vir Three.js.","editor_title":"Naslov kartice","editor_sun":"Sončna entiteta","editor_moon":"Moon Entity (neobvezno)","editor_aurora":"Aurora / Kp entiteta (neobvezno)","editor_kp_demo":"Demo Kp indeks (0-9)","editor_rotate":"Samodejno zasukaj prizor","editor_events":"Prikaži astronomske dogodke","phases":{"new_moon":"Nova luna","waxing_crescent":"Rastoči polmesec","first_quarter":"Prva četrtina","waxing_gibbous":"Voskanje Gibbous","full_moon":"polna luna","waning_gibbous":"Pojemajoči Gibbous","last_quarter":"Zadnja četrtina","waning_crescent":"Padajoči polmesec"},"events_list":{"march_equinox":"Marčevsko enakonočje","june_solstice":"junijski solsticij","september_equinox":"septembrsko enakonočje","december_solstice":"decembrski solsticij","quadrantids":"Kvadrantidi","lyrids":"Liridi","eta_aquariids":"Eta Aquariids","perseids":"Perzeidi","orionids":"Orionidi","leonids":"Leonidi","geminids":"Geminidi","ursids":"Ursidi"},"editor_height":"Višina vidnega polja (px)","constellations_btn":"Ozvezdja","planets_btn":"Planeti","editor_constellations":"Pokaži 3D ozvezdja","editor_planets":"Prikaži planete","constellations":{"orion":"Orion","ursa_major":"Veliki voz","cassiopeia":"Kasiopeja","taurus":"Bik","gemini":"dvojčka","leo":"Leo","scorpius":"Škorpijon","cygnus":"Labod","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Veliki pes (Sirius)","crux":"Južni križ","qinglong":"Azurni zmaj (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"Beli tiger (Baihu)","xuanwu":"Črna želva (Xuanwu)"},"planets":{"mercury":"Merkur","venus":"Venera","mars":"Mars","jupiter":"Jupiter","saturn":"Saturn"}},"sr-Latn":{"title":"3Д астрономска опсерваторија","sun":"Сун","moon":"Месец","aurora":"Аурора Форецаст","events":"Астрономски догађаји","elevation":"Елеватион","illumination":"Илуминатед","kp_index":"Кп Индек","aurora_low":"ниско (тихо)","aurora_moderate":"умерено (високе географске ширине)","aurora_high":"Високе (средње географске ширине)","aurora_storm":"Геомагнетна олуја!","today":"Данас!","in_days_one":"за {days} дан","in_days_other":"за {days} дана","reset_view":"Ресетујте приказ","auto_rotate":"Ротирај","loading_3d":"Учитавање 3Д модела...","webgl_error":"Тхрее.јс / ВебГЛ недоступан. Инсталирајте Схаред Тхрее.јс ресурс.","editor_title":"Наслов картице","editor_sun":"Сун Ентити","editor_moon":"Месечев ентитет (опционо)","editor_aurora":"Аурора / Кп Ентитет (опционо)","editor_kp_demo":"Демо Кп индекс (0-9)","editor_rotate":"Аутоматско ротирање сцене","editor_events":"Прикажи астрономске догађаје","phases":{"new_moon":"Млад Месец","waxing_crescent":"Вакинг Цресцент","first_quarter":"Фирст Куартер","waxing_gibbous":"Вакинг Гиббоус","full_moon":"Фулл Моон","waning_gibbous":"Ванинг Гиббоус","last_quarter":"Ласт Куартер","waning_crescent":"Ванинг Цресцент"},"events_list":{"march_equinox":"Мартовски еквиноциј","june_solstice":"јунски солстициј","september_equinox":"септембарска равнодневица","december_solstice":"децембарски солстициј","quadrantids":"Квадрантиди","lyrids":"Лиридс","eta_aquariids":"Ета Акуариидс","perseids":"Персеиди","orionids":"Орионидс","leonids":"Леониди","geminids":"Геминиди","ursids":"Урсиди"},"editor_height":"Висина прозора за приказ (пк)","constellations_btn":"Сазвежђа","planets_btn":"Планете","editor_constellations":"Прикажи 3Д сазвежђа","editor_planets":"Прикажи планете","constellations":{"orion":"Орион","ursa_major":"Биг Диппер","cassiopeia":"Касиопеја","taurus":"Бик","gemini":"Близанци","leo":"Лео","scorpius":"Сцорпиус","cygnus":"Цигнус","lyra":"Лира (Вега)","aquila":"Аквила (Алтаир)","draco":"Драцо","canis_major":"Велики пас (Сиријус)","crux":"Јужни крст","qinglong":"Азурни змај (Кинглонг)","zhuque":"Вермилион птица (Зхукуе)","baihu":"Бели тигар (Баиху)","xuanwu":"црна корњача (Ксуанву)"},"planets":{"mercury":"Меркур","venus":"Венера","mars":"Марс","jupiter":"Јупитер","saturn":"Сатурн"}},"sr":{"title":"3Д астрономска опсерваторија","sun":"Сун","moon":"Месец","aurora":"Аурора Форецаст","events":"Астрономски догађаји","elevation":"Елеватион","illumination":"Илуминатед","kp_index":"Кп Индек","aurora_low":"ниско (тихо)","aurora_moderate":"Умерено (високе географске ширине)","aurora_high":"Високе (средње географске ширине)","aurora_storm":"Геомагнетна олуја!","today":"Данас!","in_days_one":"за {days} дан","in_days_other":"за {days} дана","reset_view":"Ресетујте приказ","auto_rotate":"Ротирај","loading_3d":"Учитавање 3Д модела...","webgl_error":"Тхрее.јс / ВебГЛ недоступан. Инсталирајте Схаред Тхрее.јс ресурс.","editor_title":"Наслов картице","editor_sun":"Сун Ентити","editor_moon":"Месечев ентитет (опционо)","editor_aurora":"Аурора / Кп Ентитет (опционо)","editor_kp_demo":"Демо Кп индекс (0-9)","editor_rotate":"Аутоматско ротирање сцене","editor_events":"Прикажи астрономске догађаје","phases":{"new_moon":"Млад Месец","waxing_crescent":"Вакинг Цресцент","first_quarter":"Фирст Куартер","waxing_gibbous":"Вакинг Гиббоус","full_moon":"Фулл Моон","waning_gibbous":"Ванинг Гиббоус","last_quarter":"Ласт Куартер","waning_crescent":"Ванинг Цресцент"},"events_list":{"march_equinox":"Мартовски еквиноциј","june_solstice":"јунски солстициј","september_equinox":"септембарска равнодневица","december_solstice":"децембарски солстициј","quadrantids":"Квадрантиди","lyrids":"Лиридс","eta_aquariids":"Ета Акуариидс","perseids":"Персеиди","orionids":"Орионидс","leonids":"Леониди","geminids":"Геминиди","ursids":"Урсиди"},"editor_height":"Висина прозора за приказ (пк)","constellations_btn":"Сазвежђа","planets_btn":"Планете","editor_constellations":"Прикажи 3Д сазвежђа","editor_planets":"Прикажи планете","constellations":{"orion":"Орион","ursa_major":"Биг Диппер","cassiopeia":"Касиопеја","taurus":"Бик","gemini":"Близанци","leo":"Лео","scorpius":"Сцорпиус","cygnus":"Цигнус","lyra":"Лира (Вега)","aquila":"Аквила (Алтаир)","draco":"Драцо","canis_major":"Велики пас (Сиријус)","crux":"Јужни крст","qinglong":"Азурни змај (Кинглонг)","zhuque":"Вермилион птица (Зхукуе)","baihu":"Бели тигар (Баиху)","xuanwu":"црна корњача (Ксуанву)"},"planets":{"mercury":"Меркур","venus":"Венера","mars":"Марс","jupiter":"Јупитер","saturn":"Сатурн"}},"sv":{"title":"Astronomiskt observatorium i 3D","sun":"Sol","moon":"Månen","aurora":"Aurora prognos","events":"Astronomiska händelser","elevation":"Höjd","illumination":"Upplyst","kp_index":"Kp Index","aurora_low":"Låg (tyst)","aurora_moderate":"Måttlig (höga breddgrader)","aurora_high":"Hög (Mellan breddgrader)","aurora_storm":"Geomagnetisk storm!","today":"I dag!","in_days_one":"på {days} dag","in_days_other":"på {days} dagar","reset_view":"Återställ vy","auto_rotate":"Rotera","loading_3d":"Laddar 3D-modeller...","webgl_error":"Three.js / WebGL inte tillgänglig. Installera Shared Three.js Resource.","editor_title":"Korttitel","editor_sun":"Sun Entity","editor_moon":"Moon Entity (valfritt)","editor_aurora":"Aurora / Kp Entity (valfritt)","editor_kp_demo":"Demo Kp-index (0-9)","editor_rotate":"Auto-rotera scen","editor_events":"Visa astronomiska händelser","phases":{"new_moon":"Nymåne","waxing_crescent":"Vaxande Crescent","first_quarter":"Första kvartalet","waxing_gibbous":"Vaxande Gibbous","full_moon":"Fullmåne","waning_gibbous":"Avtagande Gibbous","last_quarter":"Sista kvartalet","waning_crescent":"Avtagande halvmåne"},"events_list":{"march_equinox":"Mars dagjämning","june_solstice":"juni solståndet","september_equinox":"Septemberdagjämning","december_solstice":"December solståndet","quadrantids":"Kvadrantider","lyrids":"Lyrids","eta_aquariids":"Eta Aquariids","perseids":"Perseider","orionids":"Orionider","leonids":"Leonider","geminids":"Tvillingarna","ursids":"Ursids"},"editor_height":"Viewport Höjd (px)","constellations_btn":"Konstellationer","planets_btn":"Planeter","editor_constellations":"Visa 3D-konstellationer","editor_planets":"Visa planeter","constellations":{"orion":"Orion","ursa_major":"Big Dipper","cassiopeia":"Cassiopeia","taurus":"Oxen","gemini":"Tvillingarna","leo":"Leo","scorpius":"Scorpius","cygnus":"Cygnus","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Södra korset","qinglong":"Azure Dragon (Qinglong)","zhuque":"Vermilion Bird (Zhuque)","baihu":"White Tiger (Baihu)","xuanwu":"Svart sköldpadda (Xuanwu)"},"planets":{"mercury":"Merkurius","venus":"Venus","mars":"Mars","jupiter":"Jupiter","saturn":"Saturnus"}},"ta":{"title":"3D வானியல் ஆய்வுக்கூடம்","sun":"சூரியன்","moon":"சந்திரன்","aurora":"அரோரா முன்னறிவிப்பு","events":"வானியல் நிகழ்வுகள்","elevation":"உயரம்","illumination":"ஒளிரும்","kp_index":"கேபி இன்டெக்ஸ்","aurora_low":"குறைந்த (அமைதியான)","aurora_moderate":"மிதமான (உயர் அட்சரேகைகள்)","aurora_high":"உயர் (மத்திய அட்சரேகைகள்)","aurora_storm":"புவி காந்தப் புயல்!","today":"இன்று!","in_days_one":"{days} நாளில்","in_days_other":"{days} நாட்களில்","reset_view":"பார்வையை மீட்டமைக்கவும்","auto_rotate":"சுழற்று","loading_3d":"3D மாடல்களை ஏற்றுகிறது...","webgl_error":"Three.js / WebGL கிடைக்கவில்லை. பகிர்ந்த Three.js ஆதாரத்தை நிறுவவும்.","editor_title":"அட்டை தலைப்பு","editor_sun":"சூரிய நிறுவனம்","editor_moon":"மூன் என்டிட்டி (விரும்பினால்)","editor_aurora":"அரோரா / கேபி நிறுவனம் (விரும்பினால்)","editor_kp_demo":"டெமோ கேபி இன்டெக்ஸ் (0-9)","editor_rotate":"தானாகச் சுழலும் காட்சி","editor_events":"வானியல் நிகழ்வுகளைக் காட்டு","phases":{"new_moon":"அமாவாசை","waxing_crescent":"வளர்பிறை பிறை","first_quarter":"முதல் காலாண்டு","waxing_gibbous":"வளர்பிறை கிப்பஸ்","full_moon":"முழு நிலவு","waning_gibbous":"வானிங் கிப்பஸ்","last_quarter":"கடைசி காலாண்டு","waning_crescent":"மறையும் பிறை"},"events_list":{"march_equinox":"மார்ச் உத்தராயணம்","june_solstice":"ஜூன் சங்கிராந்தி","september_equinox":"செப்டம்பர் உத்தராயணம்","december_solstice":"டிசம்பர் சங்கிராந்தி","quadrantids":"குவாட்ரான்டிட்ஸ்","lyrids":"லிரிட்ஸ்","eta_aquariids":"எட்டா அக்வாரிட்ஸ்","perseids":"பெர்சீட்ஸ்","orionids":"ஓரியானிட்ஸ்","leonids":"லியோனிட்ஸ்","geminids":"ஜெமினிட்ஸ்","ursids":"உர்சிட்ஸ்"},"editor_height":"வியூபோர்ட் உயரம் (px)","constellations_btn":"விண்மீன்கள்","planets_btn":"கிரகங்கள்","editor_constellations":"3D விண்மீன்களைக் காட்டு","editor_planets":"கோள்களைக் காட்டு","constellations":{"orion":"ஓரியன்","ursa_major":"பெரிய டிப்பர்","cassiopeia":"காசியோபியா","taurus":"ரிஷபம்","gemini":"மிதுனம்","leo":"சிம்மம்","scorpius":"ஸ்கார்பியஸ்","cygnus":"சிக்னஸ்","lyra":"லைரா (வேகா)","aquila":"அகிலா (அல்டேர்)","draco":"டிராகோ","canis_major":"கேனிஸ் மேஜர் (சிரியஸ்)","crux":"தெற்கு குறுக்கு","qinglong":"அசூர் டிராகன் (கிங்லாங்)","zhuque":"வெர்மிலியன் பறவை (ஜுக்)","baihu":"வெள்ளைப்புலி (பைஹு)","xuanwu":"கருப்பு ஆமை (சுவான்வு)"},"planets":{"mercury":"பாதரசம்","venus":"சுக்கிரன்","mars":"செவ்வாய்","jupiter":"வியாழன்","saturn":"சனி"}},"te":{"title":"3D ఖగోళ అబ్జర్వేటరీ","sun":"సూర్యుడు","moon":"చంద్రుడు","aurora":"అరోరా సూచన","events":"ఖగోళ సంఘటనలు","elevation":"ఎలివేషన్","illumination":"ప్రకాశవంతమైంది","kp_index":"Kp సూచిక","aurora_low":"తక్కువ (నిశ్శబ్దంగా)","aurora_moderate":"మధ్యస్థ (అధిక అక్షాంశాలు)","aurora_high":"అధిక (మధ్య అక్షాంశాలు)","aurora_storm":"భూ అయస్కాంత తుఫాను!","today":"ఈరోజు!","in_days_one":"{days} రోజులో","in_days_other":"{days} రోజుల్లో","reset_view":"వీక్షణను రీసెట్ చేయండి","auto_rotate":"తిప్పండి","loading_3d":"3D మోడల్‌లను లోడ్ చేస్తోంది...","webgl_error":"Three.js / WebGL అందుబాటులో లేదు. షేర్డ్ Three.js రిసోర్స్‌ని ఇన్‌స్టాల్ చేయండి.","editor_title":"కార్డ్ శీర్షిక","editor_sun":"సన్ ఎంటిటీ","editor_moon":"మూన్ ఎంటిటీ (ఐచ్ఛికం)","editor_aurora":"అరోరా / Kp ఎంటిటీ (ఐచ్ఛికం)","editor_kp_demo":"డెమో Kp సూచిక (0-9)","editor_rotate":"ఆటో-రొటేట్ సీన్","editor_events":"ఖగోళ సంఘటనలను చూపించు","phases":{"new_moon":"అమావాస్య","waxing_crescent":"వాక్సింగ్ చంద్రవంక","first_quarter":"మొదటి త్రైమాసికం","waxing_gibbous":"వాక్సింగ్ గిబ్బస్","full_moon":"పౌర్ణమి","waning_gibbous":"క్షీణిస్తున్న గిబ్బస్","last_quarter":"చివరి త్రైమాసికం","waning_crescent":"క్షీణిస్తున్న చంద్రవంక"},"events_list":{"march_equinox":"మార్చి విషువత్తు","june_solstice":"జూన్ అయనాంతం","september_equinox":"సెప్టెంబర్ విషువత్తు","december_solstice":"డిసెంబర్ అయనాంతం","quadrantids":"క్వాడ్రాంటిడ్స్","lyrids":"లిరిడ్స్","eta_aquariids":"ఎటా అక్వేరిడ్స్","perseids":"పెర్సీడ్స్","orionids":"ఓరియోనిడ్స్","leonids":"లియోనిడ్స్","geminids":"జెమినిడ్స్","ursids":"ఉర్సిడ్స్"},"editor_height":"వ్యూపోర్ట్ ఎత్తు (px)","constellations_btn":"రాశులు","planets_btn":"గ్రహాలు","editor_constellations":"3D నక్షత్రరాశులను చూపించు","editor_planets":"గ్రహాలను చూపించు","constellations":{"orion":"ఓరియన్","ursa_major":"బిగ్ డిప్పర్","cassiopeia":"కాసియోపియా","taurus":"వృషభం","gemini":"మిధునరాశి","leo":"సింహ రాశి","scorpius":"వృశ్చిక రాశి","cygnus":"సిగ్నస్","lyra":"లైరా (వేగా)","aquila":"అక్విలా (అల్టెయిర్)","draco":"డ్రాకో","canis_major":"కానిస్ మేజర్ (సిరియస్)","crux":"సదరన్ క్రాస్","qinglong":"అజూర్ డ్రాగన్ (కింగ్‌లాంగ్)","zhuque":"వెర్మిలియన్ పక్షి (జుక్)","baihu":"తెల్ల పులి (బైహు)","xuanwu":"నల్ల తాబేలు (జువాన్వు)"},"planets":{"mercury":"బుధుడు","venus":"శుక్రుడు","mars":"అంగారకుడు","jupiter":"బృహస్పతి","saturn":"శని"}},"th":{"title":"หอดูดาวดาราศาสตร์ 3 มิติ","sun":"อาทิตย์","moon":"ดวงจันทร์","aurora":"พยากรณ์แสงออโรร่า","events":"เหตุการณ์ทางดาราศาสตร์","elevation":"ระดับความสูง","illumination":"สว่างไสว","kp_index":"ดัชนีเคพี","aurora_low":"ต่ำ (เงียบ)","aurora_moderate":"ปานกลาง (ละติจูดสูง)","aurora_high":"สูง (ละติจูดกลาง)","aurora_storm":"พายุแม่เหล็กโลก!","today":"วันนี้!","in_days_one":"ใน {days} วัน","in_days_other":"ภายใน {days} วัน","reset_view":"รีเซ็ตมุมมอง","auto_rotate":"หมุน","loading_3d":"กำลังโหลดโมเดล 3 มิติ...","webgl_error":"Three.js / WebGL ไม่พร้อมใช้งาน ติดตั้งทรัพยากร Three.js ที่ใช้ร่วมกัน","editor_title":"ชื่อการ์ด","editor_sun":"เอนทิตีดวงอาทิตย์","editor_moon":"เอนทิตีดวงจันทร์ (ไม่บังคับ)","editor_aurora":"เอนทิตี Aurora / Kp (ไม่บังคับ)","editor_kp_demo":"ดัชนี Kp สาธิต (0-9)","editor_rotate":"หมุนฉากอัตโนมัติ","editor_events":"แสดงเหตุการณ์ทางดาราศาสตร์","phases":{"new_moon":"นิวมูน","waxing_crescent":"แว็กซ์เสี้ยว","first_quarter":"ไตรมาสแรก","waxing_gibbous":"แว็กซ์ Gibbous","full_moon":"พระจันทร์เต็มดวง","waning_gibbous":"จางหายไป Gibbous","last_quarter":"ไตรมาสที่แล้ว","waning_crescent":"จันทร์เสี้ยวข้างแรม"},"events_list":{"march_equinox":"วันวสันตวิษุวัตเดือนมีนาคม","june_solstice":"มิถุนายนอายัน","september_equinox":"วันวสันตวิษุวัตเดือนกันยายน","december_solstice":"ครีษมายัน","quadrantids":"ควอแดรนติด","lyrids":"ไลริดส์","eta_aquariids":"Eta Aquariids","perseids":"เพอร์ไซด์","orionids":"โอไรโอนิดส์","leonids":"ลีโอนิดส์","geminids":"เจมินิดส์","ursids":"เออร์ซิด"},"editor_height":"ความสูงของวิวพอร์ต (px)","constellations_btn":"กลุ่มดาว","planets_btn":"ดาวเคราะห์","editor_constellations":"แสดงกลุ่มดาวสามมิติ","editor_planets":"แสดงดาวเคราะห์","constellations":{"orion":"กลุ่มดาวนายพราน","ursa_major":"กระบวยใหญ่","cassiopeia":"แคสสิโอเปีย","taurus":"ราศีพฤษภ","gemini":"ราศีเมถุน","leo":"ลีโอ","scorpius":"แมงป่อง","cygnus":"ซิกนัส","lyra":"ไลรา (เวก้า)","aquila":"อากีลา (อัลแตร์)","draco":"เดรโก","canis_major":"กลุ่มดาวสุนัขใหญ่ (ซิเรียส)","crux":"กางเขนใต้","qinglong":"มังกรฟ้า (ชิงหลง)","zhuque":"นกชาด (Zhuque)","baihu":"เสือขาว (ไป่หู)","xuanwu":"เต่าดำ (ซวนหวู่)"},"planets":{"mercury":"สารปรอท","venus":"ดาวศุกร์","mars":"ดาวอังคาร","jupiter":"ดาวพฤหัสบดี","saturn":"ดาวเสาร์"}},"tr":{"title":"3D Astronomik Gözlemevi","sun":"Güneş","moon":"Ay","aurora":"Aurora Tahmini","events":"Astronomik Olaylar","elevation":"Yükseklik","illumination":"Aydınlatılmış","kp_index":"Kp Endeksi","aurora_low":"Düşük (Sessiz)","aurora_moderate":"Orta (Yüksek Enlemler)","aurora_high":"Yüksek (Orta Enlemler)","aurora_storm":"Jeomanyetik Fırtına!","today":"Bugün!","in_days_one":"{days} gün içinde","in_days_other":"{days} gün içinde","reset_view":"Görünümü Sıfırla","auto_rotate":"Döndür","loading_3d":"3D modeller yükleniyor...","webgl_error":"Three.js / WebGL kullanılamıyor. Paylaşılan Three.js Kaynağını yükleyin.","editor_title":"Kart Başlığı","editor_sun":"Güneş Varlığı","editor_moon":"Ay Varlığı (isteğe bağlı)","editor_aurora":"Aurora / Kp Varlığı (isteğe bağlı)","editor_kp_demo":"Demo Kp İndeksi (0-9)","editor_rotate":"Sahneyi Otomatik Döndür","editor_events":"Astronomik Olayları Göster","phases":{"new_moon":"Yeni Ay","waxing_crescent":"Ağda Hilal","first_quarter":"İlk Çeyrek","waxing_gibbous":"Ağdalı Kambur","full_moon":"Dolunay","waning_gibbous":"Zayıflayan Kambur Kambur","last_quarter":"Son Çeyrek","waning_crescent":"Azalan Hilal"},"events_list":{"march_equinox":"Mart Ekinoksu","june_solstice":"Haziran Gündönümü","september_equinox":"Eylül Ekinoksu","december_solstice":"Aralık Gündönümü","quadrantids":"Çeyrekler","lyrids":"Şarkı Sözleri","eta_aquariids":"Eta Akvaryumları","perseids":"Perseidler","orionids":"Orionidler","leonids":"Leonidler","geminids":"Geminidler","ursids":"Ursidler"},"editor_height":"Görünüm Yüksekliği (px)","constellations_btn":"Takımyıldızlar","planets_btn":"Gezegenler","editor_constellations":"3D Takımyıldızları Göster","editor_planets":"Gezegenleri Göster","constellations":{"orion":"Avcı","ursa_major":"Büyük Kepçe","cassiopeia":"Cassiopeia","taurus":"Boğa burcu","gemini":"İkizler","leo":"Aslan","scorpius":"Akrep","cygnus":"Kuğu","lyra":"Lyra (Vega)","aquila":"Aquila (Altay)","draco":"Draco","canis_major":"Büyük Köpek (Sirius)","crux":"Güney Haçı","qinglong":"Azure Ejderha (Qinglong)","zhuque":"Vermilyon Kuşu (Zhuque)","baihu":"Beyaz Kaplan (Baihu)","xuanwu":"Siyah Kaplumbağa (Xuanwu)"},"planets":{"mercury":"Merkür","venus":"Venüs","mars":"Mars","jupiter":"Jüpiter","saturn":"Satürn"}},"uk":{"title":"3D астрономічна обсерваторія","sun":"сонце","moon":"Місяць","aurora":"Прогноз Аврора","events":"Астрономічні події","elevation":"Висота","illumination":"Освітлений","kp_index":"Індекс Kp","aurora_low":"Низький (Тихий)","aurora_moderate":"Помірний (високі широти)","aurora_high":"Високі (середні широти)","aurora_storm":"Геомагнітна буря!","today":"Сьогодні!","in_days_one":"через {days} день","in_days_other":"через {days} днів","reset_view":"Скинути перегляд","auto_rotate":"Обертати","loading_3d":"Завантаження 3D-моделей...","webgl_error":"Three.js / WebGL недоступні. Встановіть спільний ресурс Three.js.","editor_title":"Назва картки","editor_sun":"Sun Entity","editor_moon":"Сутність місяця (необов'язково)","editor_aurora":"Aurora / Kp Entity (необов’язково)","editor_kp_demo":"Демонстраційний індекс Kp (0-9)","editor_rotate":"Автоматичне обертання сцени","editor_events":"Показати астрономічні події","phases":{"new_moon":"Молодик","waxing_crescent":"Зростаючий півмісяць","first_quarter":"Перша чверть","waxing_gibbous":"Восковий Гіббус","full_moon":"повний місяць","waning_gibbous":"Згасаючий Гіббус","last_quarter":"Остання чверть","waning_crescent":"Згасаючий півмісяць"},"events_list":{"march_equinox":"Березневе рівнодення","june_solstice":"Червневе сонцестояння","september_equinox":"Вересневе рівнодення","december_solstice":"Грудневе сонцестояння","quadrantids":"Квадрантиди","lyrids":"Ліриди","eta_aquariids":"Ета-Акваріди","perseids":"Персеїди","orionids":"Оріоніди","leonids":"Леоніди","geminids":"Гемініди","ursids":"Урсиди"},"editor_height":"Висота вікна перегляду (пікс.)","constellations_btn":"Сузір'я","planets_btn":"Планети","editor_constellations":"Показати тривимірні сузір'я","editor_planets":"Показати планети","constellations":{"orion":"Оріон","ursa_major":"Велика Ведмедиця","cassiopeia":"Кассіопея","taurus":"Телець","gemini":"Близнюки","leo":"Лео","scorpius":"Скорпіон","cygnus":"Лебідь","lyra":"Ліра (Вега)","aquila":"Акіла (Альтаїр)","draco":"Драко","canis_major":"Великий пес (Сіріус)","crux":"Південний Хрест","qinglong":"Лазурний дракон (Цинлун)","zhuque":"Червоний птах (Zhuque)","baihu":"Білий тигр (Baihu)","xuanwu":"Чорна черепаха (Xuanwu)"},"planets":{"mercury":"Меркурій","venus":"Венера","mars":"Марс","jupiter":"Юпітер","saturn":"Сатурн"}},"ur":{"title":"3D فلکیاتی آبزرویٹری","sun":"سورج","moon":"چاند","aurora":"ارورہ کی پیشن گوئی","events":"فلکیاتی واقعات","elevation":"بلندی","illumination":"روشن","kp_index":"کے پی انڈیکس","aurora_low":"کم (خاموش)","aurora_moderate":"اعتدال پسند (اعلی عرض بلد)","aurora_high":"ہائی (درمیانی عرض بلد)","aurora_storm":"جیو میگنیٹک طوفان!","today":"آج!","in_days_one":"{days} دن میں","in_days_other":"{days} دنوں میں","reset_view":"منظر کو دوبارہ ترتیب دیں۔","auto_rotate":"گھمائیں۔","loading_3d":"3D ماڈلز لوڈ ہو رہے ہیں...","webgl_error":"Three.js / WebGL دستیاب نہیں ہے۔ شیئرڈ تھری جے ایس ریسورس انسٹال کریں۔","editor_title":"کارڈ کا عنوان","editor_sun":"سورج کی ہستی","editor_moon":"چاند کی ہستی (اختیاری)","editor_aurora":"ارورہ / Kp ہستی (اختیاری)","editor_kp_demo":"ڈیمو Kp انڈیکس (0-9)","editor_rotate":"آٹو گھمائیں منظر","editor_events":"فلکیاتی واقعات دکھائیں۔","phases":{"new_moon":"نیا چاند","waxing_crescent":"ویکسنگ کریسنٹ","first_quarter":"پہلی سہ ماہی","waxing_gibbous":"Waxing Gibbous","full_moon":"پورا چاند","waning_gibbous":"Waning Gibbous","last_quarter":"آخری سہ ماہی","waning_crescent":"ڈھلتا ہوا کریسنٹ"},"events_list":{"march_equinox":"مارچ ایکوینوکس","june_solstice":"جون سولسٹیس","september_equinox":"ستمبر ایکوینوکس","december_solstice":"دسمبر سولسٹیس","quadrantids":"Quadrantids","lyrids":"Lyrids","eta_aquariids":"Eta Aquariids","perseids":"Perseids","orionids":"Orionids","leonids":"لیونیڈس","geminids":"Geminids","ursids":"Ursids"},"editor_height":"ویو پورٹ کی اونچائی (px)","constellations_btn":"برج","planets_btn":"سیارے","editor_constellations":"3D برج دکھائیں۔","editor_planets":"سیارے دکھائیں۔","constellations":{"orion":"اورین","ursa_major":"بڑا ڈپر","cassiopeia":"کیسیوپیا","taurus":"ورشب","gemini":"جیمنی","leo":"لیو","scorpius":"سکورپیوس","cygnus":"سائگنس","lyra":"لیرا (ویگا)","aquila":"اکیلا (الٹیر)","draco":"ڈریکو","canis_major":"کینس میجر (سیریس)","crux":"سدرن کراس","qinglong":"Azure Dragon (Qinglong)","zhuque":"ورمیلین برڈ (زوق)","baihu":"وائٹ ٹائیگر (بیہو)","xuanwu":"سیاہ کچھوا (Xuanwu)"},"planets":{"mercury":"مرکری","venus":"زہرہ","mars":"مریخ","jupiter":"مشتری","saturn":"زحل"}},"vi":{"title":"Đài quan sát thiên văn 3D","sun":"mặt trời","moon":"mặt trăng","aurora":"Dự báo cực quang","events":"Sự kiện thiên văn","elevation":"Độ cao","illumination":"Chiếu sáng","kp_index":"Chỉ số Kp","aurora_low":"Thấp (Yên lặng)","aurora_moderate":"Trung bình (Vĩ độ cao)","aurora_high":"Cao (Vĩ độ trung bình)","aurora_storm":"Bão địa từ!","today":"Hôm nay!","in_days_one":"trong {days} ngày","in_days_other":"trong {days} ngày","reset_view":"Đặt lại chế độ xem","auto_rotate":"Xoay","loading_3d":"Đang tải mô hình 3D...","webgl_error":"Three.js/WebGL không có sẵn. Cài đặt tài nguyên Three.js được chia sẻ.","editor_title":"Tiêu đề thẻ","editor_sun":"Thực thể mặt trời","editor_moon":"Thực thể Mặt trăng (tùy chọn)","editor_aurora":"Thực thể Aurora / Kp (tùy chọn)","editor_kp_demo":"Chỉ số Kp demo (0-9)","editor_rotate":"Tự động xoay cảnh","editor_events":"Hiển thị các sự kiện thiên văn","phases":{"new_moon":"Trăng non","waxing_crescent":"Lưỡi liềm sáp","first_quarter":"Quý I","waxing_gibbous":"tẩy lông vượn","full_moon":"Trăng tròn","waning_gibbous":"vượn suy yếu","last_quarter":"Quý trước","waning_crescent":"Lưỡi liềm suy yếu"},"events_list":{"march_equinox":"Equinox tháng ba","june_solstice":"ngày hạ chí","september_equinox":"Equinox tháng chín","december_solstice":"ngày hạ chí","quadrantids":"Tứ giác","lyrids":"lời bài hát","eta_aquariids":"Bảo Bình Eta","perseids":"Perseid","orionids":"Orionids","leonids":"Leonids","geminids":"Song Tử","ursids":"Ursids"},"editor_height":"Chiều cao khung nhìn (px)","constellations_btn":"Chòm sao","planets_btn":"hành tinh","editor_constellations":"Hiển thị các chòm sao 3D","editor_planets":"Hiển thị các hành tinh","constellations":{"orion":"Orion","ursa_major":"Bắc Đẩu","cassiopeia":"Cassiopeia","taurus":"Kim Ngưu","gemini":"Song Tử","leo":"Sư Tử","scorpius":"Bọ Cạp","cygnus":"Thiên Nga","lyra":"Lyra (Vega)","aquila":"Aquila (Altair)","draco":"Draco","canis_major":"Canis Major (Sirius)","crux":"Thập Tự Phương Nam","qinglong":"Thanh Long (Thanh Long)","zhuque":"Chim Chu Tước (Zhuque)","baihu":"Bạch Hổ (Bạch Hổ)","xuanwu":"Rùa đen (Xuanwu)"},"planets":{"mercury":"Thủy ngân","venus":"Sao Kim","mars":"Sao Hỏa","jupiter":"Sao Mộc","saturn":"Sao Thổ"}},"zh-Hans":{"title":"3D天文台","sun":"太阳","moon":"月亮","aurora":"极光预报","events":"天文事件","elevation":"海拔","illumination":"发光","kp_index":"Kp指数","aurora_low":"低（安静）","aurora_moderate":"中等（高纬度地区）","aurora_high":"高（中纬度）","aurora_storm":"地磁风暴！","today":"今天！","in_days_one":"{days} 天内","in_days_other":"17天内 {days}","reset_view":"重置视图","auto_rotate":"旋转","loading_3d":"正在加载 3D 模型...","webgl_error":"Three.js / WebGL 不可用。安装共享 Three.js 资源。","editor_title":"卡牌名称","editor_sun":"太阳实体","editor_moon":"月亮实体（可选）","editor_aurora":"Aurora / Kp 实体（可选）","editor_kp_demo":"演示 Kp 指数 (0-9)","editor_rotate":"自动旋转场景","editor_events":"显示天文事件","phases":{"new_moon":"新月","waxing_crescent":"打蜡新月形","first_quarter":"第一季度","waxing_gibbous":"打蜡凸凸","full_moon":"满月","waning_gibbous":"渐亏凸月","last_quarter":"上季度","waning_crescent":"渐亏新月"},"events_list":{"march_equinox":"三月春分","june_solstice":"六月至日","september_equinox":"九月春分","december_solstice":"十二月至日","quadrantids":"象限座流星雨","lyrids":"天琴座流星雨","eta_aquariids":"宝瓶座 eta 流星雨","perseids":"英仙座流星雨","orionids":"猎户座流星雨","leonids":"狮子座流星雨","geminids":"双子座流星雨","ursids":"小熊科动物"},"editor_height":"视口高度（像素）","constellations_btn":"星座","planets_btn":"行星","editor_constellations":"显示 3D 星座","editor_planets":"显示行星","constellations":{"orion":"猎户座","ursa_major":"北斗七星","cassiopeia":"仙后座","taurus":"金牛座","gemini":"双子座","leo":"狮子座","scorpius":"天蝎座","cygnus":"天鹅座","lyra":"天琴座（织女星）","aquila":"天鹰座（牵牛星）","draco":"德拉科","canis_major":"大犬座（天狼星）","crux":"南十字星","qinglong":"青龙（青龙）","zhuque":"朱雀","baihu":"白虎（白虎）","xuanwu":"玄武玄武"},"planets":{"mercury":"水星","venus":"金星","mars":"火星","jupiter":"木星","saturn":"土星"}},"zh-Hant":{"title":"3D天文台","sun":"太陽","moon":"月亮","aurora":"極光預報","events":"天文事件","elevation":"海拔","illumination":"發光","kp_index":"Kp指數","aurora_low":"低（安靜）","aurora_moderate":"中（高緯度地區）","aurora_high":"高（中緯度）","aurora_storm":"地磁風暴！","today":"今天！","in_days_one":"{days} 天內","in_days_other":"17天內 {days}","reset_view":"重置視圖","auto_rotate":"旋轉","loading_3d":"正在載入 3D 模型...","webgl_error":"Three.js / WebGL 不可用。安裝共用 Three.js 資源。","editor_title":"卡牌名稱","editor_sun":"太陽實體","editor_moon":"月亮實體（可選）","editor_aurora":"Aurora / Kp 實體（可選）","editor_kp_demo":"演示 Kp 指數 (0-9)","editor_rotate":"自動旋轉場景","editor_events":"顯示天文事件","phases":{"new_moon":"新月","waxing_crescent":"打蠟新月形","first_quarter":"第一季","waxing_gibbous":"打蠟凸凸","full_moon":"滿月","waning_gibbous":"漸虧凸月","last_quarter":"上季","waning_crescent":"漸虧新月"},"events_list":{"march_equinox":"三月春分","june_solstice":"六月至日","september_equinox":"九月春分","december_solstice":"十二月至日","quadrantids":"象限座流星雨","lyrids":"天琴座流星雨","eta_aquariids":"寶瓶座 eta 流星雨","perseids":"英仙座流星雨","orionids":"獵戶座流星雨","leonids":"獅子座流星雨","geminids":"雙子座流星雨","ursids":"小熊科動物"},"editor_height":"視窗高度（像素）","constellations_btn":"星座","planets_btn":"行星","editor_constellations":"顯示 3D 星座","editor_planets":"顯示行星","constellations":{"orion":"獵戶座","ursa_major":"北斗七星","cassiopeia":"仙后座","taurus":"金牛座","gemini":"雙子座","leo":"獅子座","scorpius":"天蠍座","cygnus":"天鵝座","lyra":"天琴座（織女星）","aquila":"天鷹座（牽牛星）","draco":"德拉科","canis_major":"大犬座（天狼星）","crux":"南十字星","qinglong":"青龍（青龍）","zhuque":"朱雀","baihu":"白虎（白虎）","xuanwu":"玄武玄武"},"planets":{"mercury":"水星","venus":"金星","mars":"火星","jupiter":"木星","saturn":"土星"}}};
export function localize(key, lang = "en", params = {}) {
  const raw = String(lang || "en");
  const base = raw.split("-")[0];
  const dict = TRANSLATIONS[raw] || TRANSLATIONS[base] || TRANSLATIONS.en;
  const resolve = (root) =>
    key.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), root);
  let val = resolve(dict);
  if (val === undefined) val = resolve(TRANSLATIONS.en);
  if (val === undefined) return key;
  let str = String(val);
  for (const [k, v] of Object.entries(params || {})) {
    str = str.replaceAll(`{${k}}`, String(v));
  }
  return str;
}

export function computeMoonPhase(date = new Date()) {
  const synodic = 29.53058867;
  const knownNew = Date.UTC(2000, 0, 6, 18, 14, 0);
  const daysSince = (date.getTime() - knownNew) / 86400000;
  const cycle = ((daysSince % synodic) + synodic) % synodic;
  const fraction = cycle / synodic;
  const illumination = Math.round(((1 - Math.cos(fraction * 2 * Math.PI)) / 2) * 100);
  const names = [
    "new_moon",
    "waxing_crescent",
    "first_quarter",
    "waxing_gibbous",
    "full_moon",
    "waning_gibbous",
    "last_quarter",
    "waning_crescent",
  ];
  const idx = Math.floor(((fraction + 0.0625) % 1) * 8);
  return { fraction, illumination, phaseKey: names[idx], ageDays: Number(cycle.toFixed(1)) };
}

export function kpVisibilityKey(kp) {
  const val = Number(kp) || 0;
  if (val >= 6) return "aurora_storm";
  if (val >= 4.5) return "aurora_high";
  if (val >= 3) return "aurora_moderate";
  return "aurora_low";
}

export function computeUpcomingEvents(now = new Date(), limit = 4) {
  const y = now.getFullYear();
  const candidates = [
    { key: "march_equinox", icon: "🌱", date: new Date(y, 2, 20) },
    { key: "june_solstice", icon: "☀️", date: new Date(y, 5, 21) },
    { key: "september_equinox", icon: "🍂", date: new Date(y, 8, 22) },
    { key: "december_solstice", icon: "❄️", date: new Date(y, 11, 21) },
    { key: "quadrantids", icon: "🌠", date: new Date(y, 0, 3) },
    { key: "lyrids", icon: "🌠", date: new Date(y, 3, 22) },
    { key: "eta_aquariids", icon: "🌠", date: new Date(y, 4, 6) },
    { key: "perseids", icon: "🌠", date: new Date(y, 7, 12) },
    { key: "orionids", icon: "🌠", date: new Date(y, 9, 21) },
    { key: "leonids", icon: "🌠", date: new Date(y, 10, 17) },
    { key: "geminids", icon: "🌠", date: new Date(y, 11, 14) },
    { key: "ursids", icon: "🌠", date: new Date(y, 11, 22) },
  ];

  const todayMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return candidates
    .map((item) => {
      let dt = item.date;
      if (dt.getTime() < todayMs) {
        dt = new Date(y + 1, dt.getMonth(), dt.getDate());
      }
      const days = Math.round((dt.getTime() - todayMs) / 86400000);
      return { ...item, days };
    })
    .sort((a, b) => a.days - b.days)
    .slice(0, limit);
}

export function latLonToGlobePoint(latDeg, lonDeg, radius = 1.02) {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  const cosLat = Math.cos(lat);
  return {
    x: radius * cosLat * Math.cos(lon),
    y: radius * Math.sin(lat),
    z: -radius * cosLat * Math.sin(lon),
  };
}

export function equatorialToCartesian(raHours, decDeg, radius = 26) {
  const ra = (raHours * 15 * Math.PI) / 180;
  const dec = (decDeg * Math.PI) / 180;
  const cosDec = Math.cos(dec);
  return {
    x: radius * cosDec * Math.cos(ra),
    y: radius * Math.sin(dec),
    z: -radius * cosDec * Math.sin(ra),
  };
}

export const CONSTELLATIONS_3D = [
  {
    key: "orion",
    stars: [
      [5.92, 7.41], [5.42, 6.35], [5.53, -0.30], [5.60, -1.20], [5.68, -1.94], [5.24, -8.20], [5.80, -9.67],
    ],
    lines: [[0, 1], [0, 4], [1, 2], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6]],
  },
  {
    key: "ursa_major",
    stars: [
      [11.06, 61.75], [11.03, 56.38], [11.90, 53.69], [12.26, 57.03], [12.90, 55.96], [13.40, 54.93], [13.79, 49.31],
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]],
  },
  {
    key: "cassiopeia",
    stars: [
      [0.15, 59.15], [0.68, 56.54], [0.95, 60.72], [1.43, 60.24], [1.91, 63.67],
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  {
    key: "taurus",
    stars: [
      [4.60, 16.51], [4.48, 15.96], [4.38, 15.63], [4.33, 17.54], [5.44, 28.61], [5.63, 21.14],
    ],
    lines: [[0, 1], [1, 2], [2, 3], [0, 5], [3, 4]],
  },
  {
    key: "gemini",
    stars: [
      [7.58, 31.89], [7.76, 28.03], [6.63, 16.40], [6.73, 25.13], [6.38, 22.51], [7.07, 20.57],
    ],
    lines: [[0, 1], [0, 3], [3, 4], [1, 5], [5, 2]],
  },
  {
    key: "leo",
    stars: [
      [10.14, 11.97], [10.12, 16.76], [10.33, 19.84], [9.88, 26.01], [11.24, 20.52], [11.82, 14.57],
    ],
    lines: [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [1, 4]],
  },
  {
    key: "scorpius",
    stars: [
      [16.49, -26.43], [16.01, -22.62], [16.09, -19.81], [16.84, -34.29], [17.56, -37.10], [17.62, -43.00],
    ],
    lines: [[1, 2], [1, 0], [0, 3], [3, 4], [4, 5]],
  },
  {
    key: "cygnus",
    stars: [
      [20.69, 45.28], [20.37, 40.26], [19.51, 27.96], [20.77, 33.97], [19.75, 45.13],
    ],
    lines: [[0, 1], [1, 2], [4, 1], [1, 3]],
  },
  {
    key: "aries",
    stars: [
      [2.12, 23.46], [1.91, 20.81], [1.89, 19.29], [2.72, 27.26],
    ],
    lines: [[3, 0], [0, 1], [1, 2]],
  },
  {
    key: "cancer",
    stars: [
      [8.97, 11.86], [8.74, 18.15], [8.72, 21.47], [8.62, 28.76], [8.28, 9.19],
    ],
    lines: [[3, 2], [2, 1], [1, 0], [1, 4]],
  },
  {
    key: "virgo",
    stars: [
      [13.42, -11.16], [12.93, 3.40], [12.69, -1.45], [13.04, 10.96], [14.27, -10.27], [11.84, 1.76],
    ],
    lines: [[5, 2], [2, 1], [1, 3], [1, 0], [0, 4]],
  },
  {
    key: "libra",
    stars: [
      [14.85, -16.04], [15.28, -9.38], [15.59, -14.79], [15.07, -25.28],
    ],
    lines: [[0, 1], [1, 2], [2, 0], [0, 3]],
  },
  {
    key: "sagittarius",
    stars: [
      [18.40, -34.38], [18.92, -26.30], [19.04, -29.88], [18.47, -25.42], [18.35, -29.83], [18.10, -30.42],
    ],
    lines: [[5, 4], [4, 3], [3, 1], [1, 2], [2, 0], [0, 4]],
  },
  {
    key: "capricornus",
    stars: [
      [20.29, -12.51], [20.35, -14.78], [21.78, -16.13], [21.67, -16.66], [20.86, -25.27],
    ],
    lines: [[0, 1], [1, 4], [4, 3], [3, 2], [2, 0]],
  },
  {
    key: "aquarius",
    stars: [
      [22.10, -0.32], [21.53, -5.57], [22.36, -1.39], [22.91, -15.82], [22.55, -0.02],
    ],
    lines: [[1, 0], [0, 2], [2, 4], [0, 3]],
  },
  {
    key: "pisces",
    stars: [
      [2.03, 2.76], [1.52, 15.35], [0.99, 7.89], [23.67, 5.63], [23.29, 3.28],
    ],
    lines: [[1, 0], [0, 2], [2, 3], [3, 4]],
  },
  {
    key: "lyra",
    stars: [
      [18.62, 38.78], [18.83, 33.36], [18.98, 32.69], [18.91, 36.90],
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 0]],
  },
  {
    key: "aquila",
    stars: [
      [19.85, 8.87], [19.77, 10.61], [19.92, 6.41], [19.09, 13.86], [20.19, -0.82],
    ],
    lines: [[1, 0], [0, 2], [3, 0], [0, 4]],
  },
  {
    key: "draco",
    stars: [
      [17.94, 51.49], [17.51, 52.30], [17.89, 56.87], [19.21, 67.66], [16.40, 61.51], [15.42, 58.97], [14.07, 64.38], [11.52, 69.33],
    ],
    lines: [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]],
  },
  {
    key: "canis_major",
    stars: [
      [6.75, -16.72], [6.38, -17.96], [6.98, -28.97], [7.14, -26.39], [7.40, -29.30],
    ],
    lines: [[1, 0], [0, 3], [3, 2], [3, 4]],
  },
  {
    key: "crux",
    stars: [
      [12.44, -63.10], [12.52, -57.11], [12.80, -59.69], [12.25, -58.75],
    ],
    lines: [[0, 1], [2, 3]],
  },
  // East Asian Four Symbols (Sì Xiàng / 四象)
  {
    key: "qinglong",
    culture: "asian",
    stars: [
      [14.26, -10.27], [15.20, -9.38], [16.01, -19.81], [16.49, -26.43], [17.56, -37.10],
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  {
    key: "zhuque",
    culture: "asian",
    stars: [
      [9.46, -8.66], [10.09, -12.35], [10.99, -18.30], [11.32, -14.78], [12.14, -22.62],
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  {
    key: "baihu",
    culture: "asian",
    stars: [
      [3.79, 24.11], [4.60, 16.51], [5.42, 6.35], [5.24, -8.20],
    ],
    lines: [[0, 1], [1, 2], [2, 3]],
  },
  {
    key: "xuanwu",
    culture: "asian",
    stars: [
      [21.53, -5.57], [22.10, -0.32], [22.70, 10.83], [23.08, 28.08], [0.14, 29.09],
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
];

export function computePlanetPositions(date = new Date()) {
  const d = (date.getTime() - Date.UTC(2000, 0, 1, 12, 0, 0)) / 86400000;
  // Heliocentric circular orbital elements (mean longitude L0, daily rate n, compressed orbit radius around Sun; Earth = 7.5)
  const earthL = ((100.464 + 0.985607 * d) * Math.PI) / 180;

  const defs = [
    { key: "mercury", l0: 252.251, n: 4.092334, orbitR: 2.2, color: 0xb8b2a6, size: 0.16 },
    { key: "venus", l0: 181.980, n: 1.602130, orbitR: 3.6, color: 0xffe7a3, size: 0.24 },
    { key: "mars", l0: 355.453, n: 0.524021, orbitR: 10.2, color: 0xd95b38, size: 0.21 },
    { key: "jupiter", l0: 34.404, n: 0.083085, orbitR: 12.6, color: 0xe0b589, size: 0.42 },
    { key: "saturn", l0: 49.944, n: 0.033444, orbitR: 15.2, color: 0xe8d399, size: 0.36, hasRings: true },
  ];

  return defs.map((p) => {
    const L = ((p.l0 + p.n * d) * Math.PI) / 180;
    const deltaRad = L - earthL;
    return {
      ...p,
      deltaRad,
    };
  });
}

async function ensureThreeJS() {
  if (window.loadThreeJS) {
    return window.loadThreeJS();
  }
  const candidates = [
    "/hacsfiles/ha-threejs-resource/threejs-resource.js",
    "/local/community/ha-threejs-resource/threejs-resource.js",
  ];
  for (const url of candidates) {
    try {
      const mod = await import(url);
      if (mod?.loadThreeJS) {
        return mod.loadThreeJS(new URL(url, window.location.origin).href);
      }
    } catch {
      // try next path
    }
  }
  throw new Error("Shared Three.js Resource not found");
}

if (typeof window !== "undefined" && typeof HTMLElement !== "undefined") {
  class Astronomical3DCard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._config = {
        title: "",
        sun_entity: "sun.sun",
        moon_entity: "",
        aurora_entity: "",
        kp_demo: 3.5,
        auto_rotate: true,
        show_events: true,
        show_constellations: true,
        show_planets: true,
        height: 340,
      };
      this._hass = null;
      this._sceneCtx = null;
      this._animId = null;
      this._resizeObs = null;
    }

    static getConfigElement() {
      return document.createElement("astronomical-3d-card-editor");
    }

    static getStubConfig() {
      return {
        title: "",
        sun_entity: "sun.sun",
        moon_entity: "",
        aurora_entity: "",
        kp_demo: 3.5,
        auto_rotate: true,
        show_events: true,
        show_constellations: true,
        show_planets: true,
        height: 340,
      };
    }

    setConfig(config) {
      const rawHeight = Number(config?.height ?? 340);
      this._config = {
        title: config?.title ?? "",
        sun_entity: config?.sun_entity || "sun.sun",
        moon_entity: config?.moon_entity || "",
        aurora_entity: config?.aurora_entity || "",
        kp_demo: Number(config?.kp_demo ?? 3.5),
        auto_rotate: config?.auto_rotate !== false,
        show_events: config?.show_events !== false,
        show_constellations: config?.show_constellations !== false,
        show_planets: config?.show_planets !== false,
        height: Number.isFinite(rawHeight) ? Math.max(200, Math.min(900, Math.round(rawHeight))) : 340,
      };
      this._render();
    }

    set hass(hass) {
      const first = !this._hass;
      this._hass = hass;
      if (first) {
        this._render();
      } else {
        this._updateTelemetryAndScene();
      }
    }

    getCardSize() {
      return 6;
    }

    disconnectedCallback() {
      if (this._animId) cancelAnimationFrame(this._animId);
      if (this._resizeObs) this._resizeObs.disconnect();
      if (this._sceneCtx?.renderer) this._sceneCtx.renderer.dispose();
      this._sceneCtx = null;
    }

    _getStateData() {
      const lang = this._hass?.locale?.language || this._hass?.language || "en";
      const sunState = this._hass?.states?.[this._config.sun_entity];
      const sunElev = Number(sunState?.attributes?.elevation ?? 25);
      const sunAz = Number(sunState?.attributes?.azimuth ?? 180);

      let kp = this._config.kp_demo;
      if (this._config.aurora_entity && this._hass?.states?.[this._config.aurora_entity]) {
        const parsed = parseFloat(this._hass.states[this._config.aurora_entity].state);
        if (!Number.isNaN(parsed)) kp = parsed;
      }

      const moon = computeMoonPhase();
      const homeZone = this._hass?.states?.["zone.home"];
      const homeLat = Number(homeZone?.attributes?.latitude ?? this._hass?.config?.latitude ?? NaN);
      const homeLon = Number(homeZone?.attributes?.longitude ?? this._hass?.config?.longitude ?? NaN);
      const homeName = homeZone?.attributes?.friendly_name || "Home";
      return { lang, sunElev, sunAz, kp, moon, homeLat, homeLon, homeName };
    }

    _render() {
      const { lang, sunElev, kp, moon } = this._getStateData();
      const title = this._config.title || localize("title", lang);
      const events = computeUpcomingEvents(new Date(), 4);
      const kpKey = kpVisibilityKey(kp);

      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; }
          ha-card {
            overflow: hidden;
            background: radial-gradient(circle at 50% 20%, #10192b 0%, #070b14 100%);
            color: #e6edf3;
            border: 1px solid rgba(255,255,255,0.09);
          }
          .header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 12px 16px 8px;
            gap: 8px;
          }
          .title {
            font-size: 1.05rem;
            font-weight: 700;
          }
          .controls {
            display: flex;
            gap: 6px;
          }
          button {
            background: rgba(255,255,255,0.08);
            color: #e6edf3;
            border: 1px solid rgba(255,255,255,0.14);
            border-radius: 8px;
            padding: 5px 10px;
            font-size: 0.78rem;
            font-weight: 600;
            cursor: pointer;
          }
          button:hover { background: rgba(65,189,245,0.22); border-color: #41bdf5; }
          button.active { background: rgba(65,189,245,0.28); border-color: #41bdf5; }
          .viewport {
            position: relative;
            width: 100%;
            height: ${this._config.height}px;
          }
          canvas {
            display: block;
            width: 100%;
            height: 100%;
          }
          .overlay-msg {
            position: absolute;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.9rem;
            color: #9fb0c7;
            pointer-events: none;
          }
          .telemetry {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 8px;
            padding: 10px 14px;
            border-top: 1px solid rgba(255,255,255,0.08);
          }
          .stat {
            background: rgba(255,255,255,0.04);
            border: 1px solid rgba(255,255,255,0.07);
            border-radius: 10px;
            padding: 8px 10px;
          }
          .stat-label {
            font-size: 0.74rem;
            color: #8b98a9;
            margin-bottom: 2px;
          }
          .stat-val {
            font-size: 0.88rem;
            font-weight: 700;
          }
          .events-row {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            padding: 0 14px 14px;
          }
          .event-chip {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.08);
            border-radius: 999px;
            padding: 4px 10px;
            font-size: 0.78rem;
          }
          .event-badge {
            color: #41bdf5;
            font-weight: 700;
          }
        </style>
        <ha-card>
          <div class="header">
            <span class="title">${title}</span>
            <div class="controls">
              <button id="constBtn" class="${this._config.show_constellations ? "active" : ""}">${localize("constellations_btn", lang)}</button>
              <button id="planetBtn" class="${this._config.show_planets ? "active" : ""}">${localize("planets_btn", lang)}</button>
              <button id="rotateBtn" class="${this._config.auto_rotate ? "active" : ""}">${localize("auto_rotate", lang)}</button>
              <button id="resetBtn">${localize("reset_view", lang)}</button>
            </div>
          </div>
          <div class="viewport" id="viewport">
            <div class="overlay-msg" id="overlayMsg">${localize("loading_3d", lang)}</div>
          </div>
          <div class="telemetry">
            <div class="stat">
              <div class="stat-label">☀️ ${localize("sun", lang)} (${localize("elevation", lang)})</div>
              <div class="stat-val" id="sunVal">${sunElev.toFixed(1)}°</div>
            </div>
            <div class="stat">
              <div class="stat-label">🌙 ${localize("moon", lang)}</div>
              <div class="stat-val" id="moonVal">${localize(`phases.${moon.phaseKey}`, lang)} (${moon.illumination}%)</div>
            </div>
            <div class="stat">
              <div class="stat-label">🌌 ${localize("aurora", lang)} (${localize("kp_index", lang)})</div>
              <div class="stat-val" id="auroraVal">Kp ${kp.toFixed(1)} • ${localize(kpKey, lang)}</div>
            </div>
          </div>
          ${this._config.show_events ? `
            <div class="events-row">
              ${events.map((ev) => {
        const when = ev.days === 0
          ? localize("today", lang)
          : localize(ev.days === 1 ? "in_days_one" : "in_days_other", lang, { days: ev.days });
        return `<span class="event-chip"><span>${ev.icon}</span><span>${localize(`events_list.${ev.key}`, lang)}</span><span class="event-badge">${when}</span></span>`;
      }).join("")}
            </div>
          ` : ""}
        </ha-card>
      `;

      this.shadowRoot.getElementById("constBtn").addEventListener("click", () => {
        this._config.show_constellations = !this._config.show_constellations;
        this.shadowRoot.getElementById("constBtn").classList.toggle("active", this._config.show_constellations);
        if (this._sceneCtx?.constellationsGroup) {
          this._sceneCtx.constellationsGroup.visible = this._config.show_constellations;
        }
      });

      this.shadowRoot.getElementById("planetBtn").addEventListener("click", () => {
        this._config.show_planets = !this._config.show_planets;
        this.shadowRoot.getElementById("planetBtn").classList.toggle("active", this._config.show_planets);
        if (this._sceneCtx?.planetsGroup) {
          this._sceneCtx.planetsGroup.visible = this._config.show_planets;
        }
      });

      this.shadowRoot.getElementById("rotateBtn").addEventListener("click", () => {
        this._config.auto_rotate = !this._config.auto_rotate;
        this.shadowRoot.getElementById("rotateBtn").classList.toggle("active", this._config.auto_rotate);
        if (this._sceneCtx?.controls) {
          this._sceneCtx.controls.autoRotate = this._config.auto_rotate;
        }
      });

      this.shadowRoot.getElementById("resetBtn").addEventListener("click", () => {
        if (this._sceneCtx) {
          this._sceneCtx.camera.position.set(0, 3.6, 8.2);
          this._sceneCtx.controls.target.set(0, 0, 0);
          this._sceneCtx.controls.update();
        }
      });

      this._init3DScene();
    }

    async _init3DScene() {
      const viewport = this.shadowRoot.getElementById("viewport");
      const msgEl = this.shadowRoot.getElementById("overlayMsg");
      if (!viewport) return;

      try {
        const THREE = await ensureThreeJS();
        const width = viewport.clientWidth || 480;
        const height = viewport.clientHeight || this._config.height || 340;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
        camera.position.set(0, 3.6, 8.2);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        viewport.appendChild(renderer.domElement);

        const controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.06;
        controls.minDistance = 3.2;
        controls.maxDistance = 18;
        controls.autoRotate = this._config.auto_rotate;
        controls.autoRotateSpeed = 0.45;

        // Lighting
        const ambient = new THREE.AmbientLight(0x283652, 0.75);
        scene.add(ambient);
        const sunLight = new THREE.DirectionalLight(0xfff1d6, 2.4);
        scene.add(sunLight);

        // 3D Starfield
        const starPositions = new Float32Array(600 * 3);
        for (let i = 0; i < 600; i++) {
          const r = 38 + Math.random() * 25;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
          starPositions[i * 3 + 1] = r * Math.cos(phi);
          starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
        }
        const starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
        const starMat = new THREE.PointsMaterial({ color: 0xe6edf3, size: 0.14, transparent: true, opacity: 0.85 });
        scene.add(new THREE.Points(starGeo, starMat));

        // Load self-contained GLB models from ./models/
        const baseUrl = import.meta.url;
        const loader = new THREE.GLTFLoader();

        const loadBody = async (file, scale, fallbackColor, emissive = false) => {
          const urls = [
            new URL(`./models/${file}`, baseUrl).href,
            `https://cdn.jsdelivr.net/gh/adromir/ha-3d-astronomical-card@v${CARD_VERSION}/models/${file}`,
          ];
          for (const url of urls) {
            try {
              const gltf = await loader.loadAsync(url);
              const root = gltf.scene;
              root.scale.setScalar(scale);
              return root;
            } catch {
              // try next source
            }
          }
          const geo = new THREE.SphereGeometry(scale, 32, 24);
          const mat = emissive
            ? new THREE.MeshBasicMaterial({ color: fallbackColor })
            : new THREE.MeshStandardMaterial({ color: fallbackColor, roughness: 0.8 });
          return new THREE.Mesh(geo, mat);
        };

        const [earth, moon, sun] = await Promise.all([
          loadBody("earth.glb", 1.35, 0x1e6a8c, false),
          loadBody("moon.glb", 0.38, 0xcfd3dc, false),
          loadBody("sun.glb", 0.82, 0xffae1a, true),
        ]);

        // Earth group with axial tilt, atmospheric halo & Aurora Borealis/Australis rings
        const earthGroup = new THREE.Group();
        earthGroup.rotation.z = THREE.MathUtils.degToRad(23.4);
        earthGroup.add(earth);

        const atmoGeo = new THREE.SphereGeometry(1.43, 32, 24);
        const atmoMat = new THREE.MeshBasicMaterial({
          color: 0x41bdf5,
          transparent: true,
          opacity: 0.16,
          side: THREE.BackSide,
          blending: THREE.AdditiveBlending,
        });
        earthGroup.add(new THREE.Mesh(atmoGeo, atmoMat));

        const auroraGeo = new THREE.TorusGeometry(0.55, 0.045, 12, 48);
        const auroraMat = new THREE.MeshBasicMaterial({
          color: 0x3ddc84,
          transparent: true,
          opacity: 0.45,
          blending: THREE.AdditiveBlending,
        });
        const auroraNorth = new THREE.Mesh(auroraGeo, auroraMat);
        auroraNorth.rotation.x = Math.PI / 2;
        auroraNorth.position.y = 1.24;
        const auroraSouth = auroraNorth.clone();
        auroraSouth.position.y = -1.24;
        earthGroup.add(auroraNorth, auroraSouth);

        // Home Zone beacon marker attached to Earth mesh so it rotates & tilts with the globe
        const homeMarker = new THREE.Group();
        homeMarker.visible = false;
        const pinDot = new THREE.Mesh(
          new THREE.SphereGeometry(0.032, 16, 12),
          new THREE.MeshBasicMaterial({ color: 0x3ddc84 })
        );
        const pinRing = new THREE.Mesh(
          new THREE.RingGeometry(0.048, 0.072, 24),
          new THREE.MeshBasicMaterial({ color: 0x41bdf5, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
        );
        homeMarker.add(pinDot, pinRing);
        earth.add(homeMarker);

        scene.add(earthGroup);

        // Moon orbit ring & Moon
        const orbitGeo = new THREE.RingGeometry(3.28, 3.31, 64);
        const orbitMat = new THREE.MeshBasicMaterial({
          color: 0x8b98a9,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.25,
        });
        const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
        orbitRing.rotation.x = Math.PI / 2;
        scene.add(orbitRing);
        scene.add(moon);

        // Sun & Corona glow
        const coronaGeo = new THREE.SphereGeometry(1.05, 24, 18);
        const coronaMat = new THREE.MeshBasicMaterial({
          color: 0xff9d2e,
          transparent: true,
          opacity: 0.25,
          blending: THREE.AdditiveBlending,
        });
        sun.add(new THREE.Mesh(coronaGeo, coronaMat));
        scene.add(sun);

        // Helper for crisp 3D canvas text sprites
        const makeLabelSprite = (text, color = "#a5d8ff", scale = 2.4) => {
          const canvas = document.createElement("canvas");
          canvas.width = 256;
          canvas.height = 64;
          const ctx = canvas.getContext("2d");
          ctx.font = "600 26px system-ui, -apple-system, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "rgba(7, 11, 20, 0.72)";
          ctx.fillText(text, 130, 34);
          ctx.fillStyle = color;
          ctx.fillText(text, 128, 32);
          const tex = new THREE.CanvasTexture(canvas);
          const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
          const sprite = new THREE.Sprite(mat);
          sprite.scale.set(scale, scale * 0.25, 1);
          return sprite;
        };

        const { lang, homeName } = this._getStateData();
        const homeLabel = makeLabelSprite(homeName, "#3ddc84", 1.1);
        homeLabel.position.set(0, 0, -0.14);
        homeMarker.add(homeLabel);
        const constellationsGroup = new THREE.Group();
        constellationsGroup.visible = this._config.show_constellations;
        const lineMatWestern = new THREE.LineBasicMaterial({ color: 0x58a6ff, transparent: true, opacity: 0.48 });
        const lineMatAsian = new THREE.LineBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.52 });

        for (const c of CONSTELLATIONS_3D) {
          const isAsian = c.culture === "asian";
          const pts = c.stars.map(([ra, dec]) => equatorialToCartesian(ra, dec, isAsian ? 25.2 : 26));
          const starPos = new Float32Array(pts.length * 3);
          let cx = 0, cy = 0, cz = 0;
          pts.forEach((p, idx) => {
            starPos[idx * 3] = p.x;
            starPos[idx * 3 + 1] = p.y;
            starPos[idx * 3 + 2] = p.z;
            cx += p.x; cy += p.y; cz += p.z;
          });
          const sGeo = new THREE.BufferGeometry();
          sGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
          constellationsGroup.add(new THREE.Points(sGeo, new THREE.PointsMaterial({ color: isAsian ? 0xfde68a : 0xfff3c4, size: 0.34 })));

          const lineCoords = [];
          for (const [a, b] of c.lines) {
            lineCoords.push(pts[a].x, pts[a].y, pts[a].z, pts[b].x, pts[b].y, pts[b].z);
          }
          const lGeo = new THREE.BufferGeometry();
          lGeo.setAttribute("position", new THREE.Float32BufferAttribute(lineCoords, 3));
          constellationsGroup.add(new THREE.LineSegments(lGeo, isAsian ? lineMatAsian : lineMatWestern));

          const label = makeLabelSprite(localize(`constellations.${c.key}`, lang), isAsian ? "#fde68a" : "#8ecae6", 3.6);
          label.position.set(cx / pts.length, cy / pts.length + (isAsian ? -0.9 : 0.9), cz / pts.length);
          constellationsGroup.add(label);
        }
        scene.add(constellationsGroup);

        // 3D Planets (heliocentric orbits centered around the Sun: Mercury & Venus inner, Mars/Jupiter/Saturn outer)
        const planetsGroup = new THREE.Group();
        planetsGroup.visible = this._config.show_planets;
        const planetNodes = [];
        for (const p of computePlanetPositions()) {
          const pOrbit = new THREE.Mesh(
            new THREE.RingGeometry(p.orbitR - 0.02, p.orbitR + 0.02, 72),
            new THREE.MeshBasicMaterial({
              color: p.color,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.15,
            })
          );
          pOrbit.rotation.x = Math.PI / 2;
          planetsGroup.add(pOrbit);

          const pGroup = new THREE.Group();
          const pMesh = new THREE.Mesh(
            new THREE.SphereGeometry(p.size, 24, 18),
            new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.75, metalness: 0.05 })
          );
          pGroup.add(pMesh);
          if (p.hasRings) {
            const ring = new THREE.Mesh(
              new THREE.RingGeometry(p.size * 1.35, p.size * 2.25, 36),
              new THREE.MeshBasicMaterial({ color: 0xd9c28c, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
            );
            ring.rotation.x = Math.PI / 2.6;
            ring.rotation.y = 0.3;
            pGroup.add(ring);
          }
          const pLabel = makeLabelSprite(localize(`planets.${p.key}`, lang), "#ffe7a3", 2.2);
          pLabel.position.set(0, p.size + 0.42, 0);
          pGroup.add(pLabel);
          planetsGroup.add(pGroup);
          planetNodes.push({ data: p, node: pGroup });
        }
        scene.add(planetsGroup);

        if (msgEl) msgEl.style.display = "none";

        this._sceneCtx = {
          THREE,
          scene,
          camera,
          renderer,
          controls,
          earth,
          moon,
          sun,
          sunLight,
          auroraMat,
          constellationsGroup,
          planetsGroup,
          planetNodes,
          homeMarker,
        };
        this._updateTelemetryAndScene();

        this._resizeObs = new ResizeObserver(() => {
          const w = viewport.clientWidth || 480;
          const h = viewport.clientHeight || this._config.height || 340;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        });
        this._resizeObs.observe(viewport);

        const animate = () => {
          this._animId = requestAnimationFrame(animate);
          earth.rotation.y += 0.0022;
          sun.rotation.y += 0.0012;
          controls.update();
          renderer.render(scene, camera);
        };
        animate();
      } catch (err) {
        if (msgEl) {
          const { lang } = this._getStateData();
          msgEl.textContent = localize("webgl_error", lang);
        }
      }
    }

    _updateTelemetryAndScene() {
      const { lang, sunElev, sunAz, kp, moon, homeLat, homeLon } = this._getStateData();
      const sunEl = this.shadowRoot.getElementById("sunVal");
      const moonEl = this.shadowRoot.getElementById("moonVal");
      const aurEl = this.shadowRoot.getElementById("auroraVal");
      if (sunEl) sunEl.textContent = `${sunElev.toFixed(1)}°`;
      if (moonEl) moonEl.textContent = `${localize(`phases.${moon.phaseKey}`, lang)} (${moon.illumination}%)`;
      if (aurEl) aurEl.textContent = `Kp ${kp.toFixed(1)} • ${localize(kpVisibilityKey(kp), lang)}`;

      if (!this._sceneCtx) return;
      const { THREE, sun, moon: moonMesh, sunLight, auroraMat, planetsGroup, planetNodes, homeMarker } = this._sceneCtx;

      if (homeMarker) {
        if (Number.isFinite(homeLat) && Number.isFinite(homeLon)) {
          const hp = latLonToGlobePoint(homeLat, homeLon, 1.02);
          homeMarker.position.set(hp.x, hp.y, hp.z);
          homeMarker.lookAt(0, 0, 0);
          homeMarker.visible = true;
        } else {
          homeMarker.visible = false;
        }
      }

      // Keep Sun aligned on the ecliptic orbital plane (y = 0) while rotating by solar azimuth
      const azRad = THREE.MathUtils.degToRad(sunAz);
      const sunDist = 7.5;
      const sx = sunDist * Math.sin(azRad);
      const sy = 0;
      const sz = -sunDist * Math.cos(azRad);
      sun.position.set(sx, sy, sz);
      sunLight.position.copy(sun.position);

      // Update heliocentric planet orbits around the Sun relative to the Sun-Earth axis
      if (planetsGroup && planetNodes) {
        planetsGroup.position.copy(sun.position);
        const earthAngleFromSun = Math.atan2(-sz, -sx);
        for (const item of planetNodes) {
          const angle = earthAngleFromSun + item.data.deltaRad;
          item.node.position.set(
            Math.cos(angle) * item.data.orbitR,
            0,
            Math.sin(angle) * item.data.orbitR
          );
        }
      }

      // Position Moon along its phase angle relative to the Sun
      const phaseAngle = moon.fraction * Math.PI * 2;
      const sunFlatAngle = Math.atan2(sz, sx);
      const moonAngle = sunFlatAngle + phaseAngle;
      moonMesh.position.set(Math.cos(moonAngle) * 3.3, 0.25 * Math.sin(phaseAngle), Math.sin(moonAngle) * 3.3);
      moonMesh.lookAt(0, 0, 0);

      // Aurora intensity & color based on Kp index
      auroraMat.opacity = Math.min(0.95, 0.15 + (kp / 9) * 0.75);
      auroraMat.color.setHex(kp >= 6 ? 0xff4df0 : kp >= 4 ? 0x3ddc84 : 0x26b884);
    }
  }

  class Astronomical3DCardEditor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._config = {};
      this._hass = null;
    }

    set hass(hass) { this._hass = hass; }

    setConfig(config) {
      this._config = { ...config };
      this._render();
    }

    _emit(updated) {
      this._config = updated;
      this.dispatchEvent(
        new CustomEvent("config-changed", {
          bubbles: true,
          composed: true,
          detail: { config: this._config },
        })
      );
    }

    _render() {
      const lang = this._hass?.locale?.language || this._hass?.language || "en";
      this.shadowRoot.innerHTML = `
        <style>
          .form { display: flex; flex-direction: column; gap: 10px; padding: 8px 0; }
          label { display: flex; flex-direction: column; gap: 4px; font-size: 0.88rem; font-weight: 500; }
          label.inline { flex-direction: row; align-items: center; gap: 8px; }
          input[type="text"], input[type="number"] {
            padding: 7px 9px;
            border-radius: 6px;
            border: 1px solid var(--divider-color, #ccc);
            background: var(--card-background-color, transparent);
            color: var(--primary-text-color);
          }
        </style>
        <div class="form">
          <label>${localize("editor_title", lang)}<input id="title" type="text" value="${this._config.title || ""}" /></label>
          <label>${localize("editor_sun", lang)}<input id="sun" type="text" value="${this._config.sun_entity || "sun.sun"}" /></label>
          <label>${localize("editor_moon", lang)}<input id="moon" type="text" value="${this._config.moon_entity || ""}" /></label>
          <label>${localize("editor_aurora", lang)}<input id="aurora" type="text" value="${this._config.aurora_entity || ""}" /></label>
          <label>${localize("editor_kp_demo", lang)}<input id="kp" type="number" min="0" max="9" step="0.5" value="${this._config.kp_demo ?? 3.5}" /></label>
          <label>${localize("editor_height", lang)}<input id="height" type="number" min="200" max="900" step="20" value="${this._config.height ?? 340}" /></label>
          <label class="inline"><input id="rotate" type="checkbox" ${this._config.auto_rotate !== false ? "checked" : ""} />${localize("editor_rotate", lang)}</label>
          <label class="inline"><input id="events" type="checkbox" ${this._config.show_events !== false ? "checked" : ""} />${localize("editor_events", lang)}</label>
          <label class="inline"><input id="constellations" type="checkbox" ${this._config.show_constellations !== false ? "checked" : ""} />${localize("editor_constellations", lang)}</label>
          <label class="inline"><input id="planets" type="checkbox" ${this._config.show_planets !== false ? "checked" : ""} />${localize("editor_planets", lang)}</label>
        </div>
      `;

      this.shadowRoot.getElementById("title").addEventListener("input", (e) => this._emit({ ...this._config, title: e.target.value }));
      this.shadowRoot.getElementById("sun").addEventListener("change", (e) => this._emit({ ...this._config, sun_entity: e.target.value }));
      this.shadowRoot.getElementById("moon").addEventListener("change", (e) => this._emit({ ...this._config, moon_entity: e.target.value }));
      this.shadowRoot.getElementById("aurora").addEventListener("change", (e) => this._emit({ ...this._config, aurora_entity: e.target.value }));
      this.shadowRoot.getElementById("kp").addEventListener("change", (e) => this._emit({ ...this._config, kp_demo: parseFloat(e.target.value) || 0 }));
      this.shadowRoot.getElementById("height").addEventListener("change", (e) => this._emit({ ...this._config, height: Math.max(200, Math.min(900, parseInt(e.target.value, 10) || 340)) }));
      this.shadowRoot.getElementById("rotate").addEventListener("change", (e) => this._emit({ ...this._config, auto_rotate: e.target.checked }));
      this.shadowRoot.getElementById("events").addEventListener("change", (e) => this._emit({ ...this._config, show_events: e.target.checked }));
      this.shadowRoot.getElementById("constellations").addEventListener("change", (e) => this._emit({ ...this._config, show_constellations: e.target.checked }));
      this.shadowRoot.getElementById("planets").addEventListener("change", (e) => this._emit({ ...this._config, show_planets: e.target.checked }));
    }
  }

  if (!customElements.get("astronomical-3d-card")) {
    customElements.define("astronomical-3d-card", Astronomical3DCard);
  }
  if (!customElements.get("astronomical-3d-card-editor")) {
    customElements.define("astronomical-3d-card-editor", Astronomical3DCardEditor);
  }

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "astronomical-3d-card",
    name: "3D Astronomical Observatory",
    description: "Interactive Three.js 3D Sun, Moon & Earth observatory with Aurora Kp forecast and astronomical events.",
  });
  console.info(`%c ASTRONOMICAL-3D-CARD %c v${CARD_VERSION} `, "background:#049ef4;color:#fff;font-weight:700", "background:#1a222d;color:#fff");
}
