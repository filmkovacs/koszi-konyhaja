// Receptek. Hozzávaló: [élelmiszer-kulcs a FOODS-ból, gramm, megjelenített szöveg].
// A makrókat az app számolja a FOODS táblából. "(X perc)" a lépésben = indítható időzítő.
// w: heti új recept sorszáma (1 = 2026-12-21 hétfő, 2 = 12-28 ...).
// fsz: az ajándék fűszerek, amik illenek hozzá (gulyas, fokhagymas, steak, nagymama, chili). Ha nincs w, rögtön elérhető.
(function(){
const R=[];const r=(o)=>R.push(o);
const F="fűszer";

/* ───────── CSIRKE ───────── */
r({id:"mezes-szojas-csirke",fam:1,c:"csirke",t:"Mézes-szójás csirketál",s:"A tömegelés klasszikusa: édes, sós, ragacsos, pont jó.",m:25,n:2,
i:[["csirkemell",400,"400 g csirkemell"],["rizs",140,"140 g rizs (szárazon)"],["szójaszósz",40,"3 ek szójaszósz"],["méz",20,"1 ek méz"],["fokhagyma",6,"2 gerezd fokhagyma"],["gyömbér",5,"1 kis darab gyömbér"],["kukoricakeményítő",8,"1 tk kukoricakeményítő"],["olívaolaj",10,"1 ek olaj"],["brokkoli",250,"250 g brokkoli"],["szezám",5,"1 tk szezámmag"]],
p:["Tedd fel a rizst főni a csomagoláson írt módon (12 perc).","Vágd kockára a csirkét, a brokkolit szedd rózsáira.","Keverd össze a szójaszószt, a mézet, a reszelt fokhagymát, a gyömbért és a keményítőt 3 ek vízzel.","Hevítsd az olajat, és süsd a csirkét nagy lángon aranybarnára (6 perc).","Dobd mellé a brokkolit és 2 ek vizet, fedd le (3 perc).","Öntsd rá a szószt, és kevergesd, amíg besűrűsödik (1 perc). Szórd meg szezámmal, tálald a rizzsel."],
tip:"A keményítő a titok: ettől lesz fényes és sűrű a szósz, mint a kínai büfében."});

r({id:"citromos-tepsis-csirke",fam:1,fsz:["fokhagymas","nagymama"],c:"csirke",t:"Citromos tepsis csirke",s:"Egy tepsi, alig mosogatás. A sütő dolgozik helyetted.",m:40,n:2,
i:[["csirkecomb",500,"500 g filézett csirkecomb"],["krumpli",500,"500 g krumpli"],["citrom",60,"1 citrom"],["fokhagyma",12,"4 gerezd fokhagyma"],["olívaolaj",15,"1 ek olívaolaj"],[F,0,"oregánó, só, bors, pirospaprika"],["görögjoghurt0",100,"100 g görög joghurt a tálaláshoz"]],
p:["Melegítsd elő a sütőt 220 fokra.","Vágd a krumplit cikkekre, a csirkét nagyobb darabokra.","Forgasd össze egy tepsiben az olajjal, a citrom levével és reszelt héjával, a zúzott fokhagymával és a fűszerekkel.","Süsd, amíg a krumpli puha és a csirke ropogós (30 perc). Félidőben forgasd át.","Tálald egy kanál görög joghurttal."],
tip:"A citromhéjat a sütés előtt reszeld le, utána már nehéz."});

r({id:"csirkes-fajitas-tal",fsz:["chili"],c:"csirke",t:"Csirkés fajitas tál",s:"Mexikói fiesta tortilla nélkül, hogy több fehérje férjen bele.",m:25,n:2,
i:[["csirkemell",400,"400 g csirkemell"],["paprika",300,"2 kaliforniai paprika"],["lilahagyma",100,"1 lila hagyma"],["rizs",120,"120 g rizs (szárazon)"],["vörösbabkonzerv",120,"1/2 doboz vörösbab"],["olívaolaj",10,"1 ek olaj"],[F,0,"1 ek fajitasfűszer (kömény, paprika, chili)"],["lime",30,"1/2 lime"],["görögjoghurt0",80,"80 g görög joghurt"],["salsa",60,"4 ek salsa"]],
p:["Tedd fel a rizst főni (12 perc).","Vágd csíkokra a csirkét, a paprikát és a hagymát.","Forgasd össze a csirkét a fűszerrel, és süsd meg forró olajon (6 perc).","Add hozzá a zöldségeket, és süsd tovább, amíg kicsit megpirulnak (4 perc).","Melegítsd át a lecsepegtetett babot.","Rakd tálba: rizs, bab, csirke, zöldség, joghurt, salsa, lime."]});

r({id:"buffalo-csirkesalata",fsz:["fokhagymas"],c:"csirke",t:"Buffalo csirkesaláta",s:"Csípős, ropogós, és még salátának is számít.",m:20,n:2,
i:[["csirkemell",400,"400 g csirkemell"],["csípősszósz",40,"3 ek csípős szósz (pl. Frank's)"],["vaj",10,"10 g vaj"],["saláta",150,"1 fej római saláta"],["koktélparadicsom",150,"150 g koktélparadicsom"],["uborka",150,"1/2 uborka"],["répa",80,"1 sárgarépa"],["görögjoghurt0",120,"120 g görög joghurt"],["citrom",15,"1/4 citrom"],[F,0,"fokhagymapor, só, bors, snidling"]],
p:["Süsd meg a sózott, borsozott csirkemellet serpenyőben, oldalanként 5-6 percig (12 perc).","Olvaszd fel a vajat, keverd el a csípős szósszal, és forgasd bele a felszeletelt csirkét.","Keverd ki az öntetet: joghurt, citromlé, fokhagymapor, só, snidling.","Vágd fel a zöldségeket, tedd tálba, rá a csirke, a tetejére az öntet."]});

r({id:"teriyaki-csirke-wok",fam:1,c:"csirke",t:"Teriyakis csirke wokban",s:"Gyorsabban kész, mint a házhoz rendelt kaja. Komolyan, mérd le!",m:20,n:2,
i:[["csirkemell",400,"400 g csirkemell"],["rizs",140,"140 g rizs (szárazon)"],["teriyaki",80,"80 ml teriyakiszósz"],["paprika",150,"1 paprika"],["répa",100,"1 sárgarépa"],["edamame",100,"100 g edamame (fagyasztott)"],["olívaolaj",10,"1 ek olaj"],["szezám",5,"1 tk szezám"]],
p:["Tedd fel a rizst (12 perc).","Vágd csíkokra a csirkét és a zöldségeket.","Forró wokban vagy serpenyőben süsd a csirkét nagy lángon (5 perc).","Add hozzá a zöldségeket és az edamamét (4 perc).","Öntsd rá a teriyakit, forgasd össze (1 perc), szórd meg szezámmal."]});

r({id:"parmezanos-csirkemell",fam:1,fsz:["nagymama"],c:"csirke",t:"Parmezános csirkemell airfryerben",s:"Ropogós bunda, olajfürdő nélkül.",m:25,n:2,
i:[["csirkemell",400,"2 csirkemell (400 g)"],["parmezán",30,"30 g reszelt parmezán"],["pankó",30,"30 g pankómorzsa"],["tojás",50,"1 tojás"],["passata",150,"150 g passata"],["mozzarellalight",60,"60 g light mozzarella"],["krumpli",400,"400 g krumpli"],[F,0,"oregánó, fokhagymapor, só"]],
p:["Vágd a krumplit hasábokra, fűszerezd, és süsd airfryerben 200 fokon (15 perc).","Vágd ketté vízszintesen a csirkemelleket, hogy vékonyak legyenek.","Mártsd a felvert tojásba, majd a parmezános pankóba.","Süsd airfryerben 200 fokon (10 perc).","Tegyél rá passatát és mozzarellát, és süsd még, amíg a sajt megolvad (3 perc)."],
tip:"Nincs airfryer? Sütőben 220 fokon 18 perc."});

r({id:"kung-pao-csirke",fsz:["chili"],c:"csirke",t:"Kung pao csirke",s:"Csípős, mogyorós, és a pálcikával evés is edzés.",m:25,n:2,
i:[["csirkecomb",400,"400 g filézett csirkecomb"],["rizs",140,"140 g rizs (szárazon)"],["mogyoró",30,"30 g pörkölt földimogyoró"],["paprika",150,"1 piros paprika"],["szójaszósz",30,"2 ek szójaszósz"],["rizsecet",15,"1 ek rizsecet"],["méz",10,"2 tk méz"],["kukoricakeményítő",8,"1 tk keményítő"],["fokhagyma",6,"2 gerezd fokhagyma"],["szezámolaj",5,"1 tk szezámolaj"],[F,0,"szárított chili, újhagyma"]],
p:["Tedd fel a rizst (12 perc).","Vágd kockára a csirkét és a paprikát. Keverd össze a szójaszószt, ecetet, mézet, keményítőt és 3 ek vizet.","Hevítsd fel a szezámolajat, és pirítsd meg benne a chilit és a fokhagymát (30 mp).","Süsd a csirkét nagy lángon (6 perc), add hozzá a paprikát (2 perc).","Öntsd rá a szószt, forgasd bele a mogyorót, szórd meg újhagymával."]});

r({id:"csirkes-burrito-bowl",fam:1,fsz:["chili"],c:"csirke",t:"Csirkés burrito bowl",s:"Minden, ami a burritóban jó, csak tányéron.",m:25,n:2,
i:[["csirkemell",400,"400 g csirkemell"],["rizs",120,"120 g rizs (szárazon)"],["vörösbabkonzerv",150,"150 g vörösbab"],["kukoricakonzerv",100,"100 g kukorica"],["avokádó",80,"1/2 avokádó"],["salsa",80,"80 g salsa"],["cheddar",30,"30 g cheddar"],["lime",30,"1/2 lime"],["olívaolaj",10,"1 ek olaj"],[F,0,"kömény, füstölt paprika, chili, só"]],
p:["Főzd meg a rizst, a végén keverj bele lime-levet (12 perc).","Fűszerezd a csirkét, és süsd meg serpenyőben, oldalanként 5 percig (10 perc). Szeleteld fel.","Melegítsd át a babot és a kukoricát.","Rakd össze a tálat: rizs, bab, kukorica, csirke, salsa, avokádó, reszelt cheddar."]});

r({id:"csirke-souvlaki",fam:1,fsz:["nagymama"],c:"csirke",t:"Csirkés souvlaki-nyárs",s:"Görög nyaralás a sütőben, repülőjegy nélkül.",m:35,n:2,
i:[["csirkemell",400,"400 g csirkemell"],["görögjoghurt0",150,"150 g görög joghurt"],["citrom",30,"1/2 citrom"],["fokhagyma",9,"3 gerezd fokhagyma"],["olívaolaj",10,"1 ek olívaolaj"],["pita",120,"2 pita"],["paradicsom",150,"1 paradicsom"],["uborka",100,"1/3 uborka"],["lilahagyma",50,"1/2 lila hagyma"],[F,0,"oregánó, só, bors, nyársak"]],
p:["Pácold a kockára vágott csirkét 50 g joghurtban, citromlében, olajban, 2 gerezd fokhagymában és oregánóban (10 perc).","Húzd nyársra, és süsd sütőben 220 fokon, félidőben megfordítva (18 perc).","Közben keverd ki a tzatzikit: 100 g joghurt, reszelt uborka, 1 gerezd fokhagyma, só.","Tálald melegített pitával, paradicsommal, hagymával és tzatzikivel."]});

r({id:"csirkes-quesadilla",fam:1,c:"csirke",t:"Csirkés quesadilla",s:"Két tortilla, sok sajt, még több csirke.",m:20,n:2,
i:[["csirkemell",300,"300 g csirkemell"],["teljeskiörlésűtortilla",160,"4 teljes kiőrlésű tortilla"],["mozzarellalight",100,"100 g light mozzarella"],["vörösbabkonzerv",100,"100 g vörösbab"],["paprika",100,"1/2 paprika"],["salsa",60,"salsa a mártogatáshoz"],["görögjoghurt0",60,"60 g görög joghurt"],[F,0,"tacofűszer, só"]],
p:["Vágd apróra a csirkét, fűszerezd, és süsd meg (7 perc).","Törd össze villával a babot, vágd apróra a paprikát.","Egy tortillára tegyél babot, csirkét, paprikát, sajtot, rá a másik tortillát.","Süsd száraz serpenyőben oldalanként, amíg a sajt megolvad (3 perc).","Vágd cikkekre, tálald salsával és joghurttal."]});

r({id:"paprikas-csirke",fam:1,fsz:["gulyas"],c:"csirke",t:"Paprikás csirke, könnyítve",s:"Nagyi receptje, csak megjárta az edzőtermet.",m:40,n:2,
i:[["csirkecomb",500,"500 g filézett csirkecomb"],["hagyma",120,"1 nagy hagyma"],["paprika",100,"1 paprika"],["paradicsom",100,"1 paradicsom"],["görögjoghurt2",150,"150 g görög joghurt"],["liszt",10,"1 ek liszt"],["olívaolaj",10,"1 ek olaj"],["penne",120,"120 g tészta vagy nokedli (szárazon)"],[F,0,"2 ek pirospaprika, só, bors"]],
p:["Párold üvegesre az apróra vágott hagymát az olajon (5 perc).","Húzd le a tűzről, keverd bele a pirospaprikát, majd add hozzá a csirkét és egy kevés vizet.","Tedd bele a felvágott paprikát és paradicsomot, sózd, fedd le, és párold (25 perc).","Közben főzd ki a tésztát.","Keverd simára a joghurtot a liszttel és egy kis szafttal, majd keverd a csirkéhez. Már ne forrald, csak melegítsd át (2 perc)."],
tip:"A pirospaprika megég, ha forró olajba kerül, ezért kell levenni a tűzről."});

r({id:"pesztos-csirke",fam:1,c:"csirke",t:"Pesztós csirke cukkinivel",s:"Zöld, mint egy spenótos turmix, csak sokkal finomabb.",m:20,n:2,
i:[["csirkemell",400,"400 g csirkemell"],["cukkini",300,"1 nagy cukkini"],["koktélparadicsom",150,"150 g koktélparadicsom"],["pesztó",40,"2 ek pesztó"],["parmezán",15,"15 g parmezán"],["orzo",120,"120 g orzotészta"],["olívaolaj",5,"1 tk olaj"]],
p:["Főzd ki az orzót (10 perc).","Vágd kockára a csirkét, és süsd meg az olajon (6 perc).","Add hozzá a félholdakra vágott cukkinit és a félbevágott paradicsomot (4 perc).","Keverd bele a pesztót és az orzót, szórd meg parmezánnal."]});

/* ───────── TÉSZTA ÉS GNOCCHI ───────── */
r({id:"kremes-paradicsomos-gnocchi",fam:1,fsz:["chili"],c:"teszta",t:"Krémes paradicsomos gnocchi csirkével",s:"Puha párnácskák, krémes szósz. Comfort food a bicepsznek.",m:25,n:2,
i:[["gnocchi",500,"500 g gnocchi"],["csirkemell",300,"300 g csirkemell"],["passata",300,"300 g passata"],["főzőtejszín",100,"100 ml főzőtejszín"],["spenót",80,"2 marék spenót"],["fokhagyma",6,"2 gerezd fokhagyma"],["parmezán",20,"20 g parmezán"],["olívaolaj",10,"1 ek olaj"],[F,0,"bazsalikom, chilipehely, só"]],
p:["Süsd meg a kockára vágott csirkét az olajon (6 perc), majd vedd ki.","Ugyanott pirítsd meg a fokhagymát, majd öntsd fel a passatával és a tejszínnel (3 perc).","Közben főzd ki a gnocchit, amíg feljön a víz tetejére (2 perc).","Tedd a szószba a gnocchit, a csirkét és a spenótot, keverd, amíg a spenót összeesik (2 perc).","Szórd meg parmezánnal és bazsalikommal."]});

r({id:"serpenyos-gnocchi",fsz:["chili"],c:"teszta",t:"Serpenyős gnocchi pulykakolbásszal",s:"Ropogósra sütött gnocchi. Ha egyszer kipróbálod, nincs visszaút.",m:20,n:2,
i:[["gnocchi",500,"500 g gnocchi"],["pulykakolbasz",200,"200 g pulykakolbász"],["spenót",100,"100 g spenót"],["koktélparadicsom",150,"150 g koktélparadicsom"],["mozzarellalight",60,"60 g light mozzarella"],["olívaolaj",10,"1 ek olaj"],[F,0,"fokhagyma, chilipehely"]],
p:["Hevítsd az olajat, és süsd a nyers gnocchit forgatva, amíg aranybarna (8 perc). Nem kell előfőzni!","Add hozzá a karikára vágott kolbászt (3 perc).","Dobd bele a paradicsomot és a spenótot (2 perc).","Szórd meg tépett mozzarellával, és fedd le, amíg olvad (1 perc)."]});

r({id:"bolognai",fam:1,c:"teszta",t:"Bolognai fehérjetésztával",s:"Az örök kedvenc, dupla fehérjével.",m:35,n:2,
i:[["marhadarált5",350,"350 g sovány darált marha"],["fehérjetészta",160,"160 g fehérjetészta"],["hámozottparadicsom",400,"1 doboz hámozott paradicsom"],["hagyma",100,"1 hagyma"],["répa",80,"1 sárgarépa"],["fokhagyma",6,"2 gerezd fokhagyma"],["paradicsompüré",20,"1 ek paradicsompüré"],["olívaolaj",5,"1 tk olaj"],["parmezán",15,"15 g parmezán"],[F,0,"oregánó, bazsalikom, só, bors"]],
p:["Pirítsd meg az apróra vágott hagymát és a reszelt répát (5 perc).","Add hozzá a húst, és süsd morzsásra, amíg megbarnul (6 perc).","Keverd bele a fokhagymát és a paradicsompürét (1 perc), majd a paradicsomot és a fűszereket.","Főzd kis lángon, fedő nélkül (15 perc).","Közben főzd ki a tésztát, keverd össze a szósszal, szórd meg parmezánnal."]});

r({id:"konnyitett-carbonara",fam:1,c:"teszta",t:"Könnyített carbonara",s:"Tejszín nélkül, ahogy a rómaiak is készítik. Csak ők kevesebbet guggolnak.",m:20,n:2,
i:[["spagetti",160,"160 g spagetti"],["pulykasonka",120,"120 g pulykasonka vagy bacon"],["tojás",100,"2 tojás"],["tojássárgája",17,"1 tojássárgája"],["parmezán",40,"40 g parmezán"],["skyr",60,"60 g skyr"],[F,0,"bors bőven"]],
p:["Főzd ki a tésztát sós vízben (10 perc). Tegyél félre egy bögre főzővizet!","Vágd csíkokra a sonkát, és pirítsd meg száraz serpenyőben (4 perc).","Keverd ki a tojásokat, a sárgáját, a reszelt parmezánt, a skyrt és sok borsot.","Húzd le a serpenyőt a tűzről! Tedd bele a tésztát, öntsd rá a tojásos keveréket és egy kis főzővizet, és keverd gyorsan, amíg krémes lesz.","Azonnal tálald."],
tip:"Ha a serpenyő túl forró, rántotta lesz belőle. Mindig a tűzről levéve keverd!"});

r({id:"gnocchi-al-forno",fam:1,c:"teszta",t:"Gnocchi al forno",s:"Sütőben sült, sajtos, buborékos. Egy tál boldogság.",m:30,n:2,
i:[["gnocchi",500,"500 g gnocchi"],["csirkedarált",250,"250 g darált csirke"],["passata",400,"400 g passata"],["mozzarellalight",100,"100 g light mozzarella"],["parmezán",15,"15 g parmezán"],["fokhagyma",6,"2 gerezd fokhagyma"],["olívaolaj",5,"1 tk olaj"],[F,0,"oregánó, bazsalikom, só"]],
p:["Melegítsd elő a sütőt 220 fokra.","Süsd morzsásra a darált csirkét a fokhagymával (6 perc), öntsd fel a passatával, fűszerezd (5 perc).","Keverd bele a nyers gnocchit, öntsd tepsibe.","Szórd meg mozzarellával és parmezánnal, és süsd, amíg buborékos és aranybarna (15 perc)."]});

r({id:"gombas-csirkes-penne",fam:1,c:"teszta",t:"Tejszínes-gombás csirkés penne",s:"Krémes, mint egy olasz mama ölelése.",m:25,n:2,
i:[["penne",160,"160 g penne"],["csirkemell",300,"300 g csirkemell"],["gomba",250,"250 g gomba"],["főzőtejszín",150,"150 ml főzőtejszín"],["parmezán",20,"20 g parmezán"],["fokhagyma",6,"2 gerezd fokhagyma"],["olívaolaj",10,"1 ek olaj"],[F,0,"kakukkfű, petrezselyem, só, bors"]],
p:["Főzd ki a tésztát (11 perc).","Süsd meg a csíkokra vágott csirkét (6 perc), majd vedd ki.","Pirítsd meg a szeletelt gombát, amíg a leve elfő (5 perc), add hozzá a fokhagymát.","Öntsd fel a tejszínnel, tedd vissza a csirkét, főzd sűrűre (2 perc).","Keverd bele a tésztát és a parmezánt, szórd meg petrezselyemmel."]});

r({id:"turos-lasagne",fam:1,c:"teszta",t:"Túrós lasagne",s:"Besamel helyett túró. A legjobb csel a konyhában.",m:60,n:4,
i:[["marhadarált5",500,"500 g sovány darált marha"],["lasagnelap",200,"200 g lasagnelap"],["hámozottparadicsom",800,"2 doboz hámozott paradicsom"],["hagyma",100,"1 hagyma"],["fokhagyma",9,"3 gerezd fokhagyma"],["túró",500,"500 g túró"],["tojás",50,"1 tojás"],["mozzarellalight",125,"125 g light mozzarella"],["parmezán",20,"20 g parmezán"],[F,0,"oregánó, bazsalikom, só, bors"]],
p:["Süsd morzsásra a húst a hagymával és a fokhagymával (8 perc), add hozzá a paradicsomot, fűszerezd, és főzd (15 perc).","Keverd össze a túrót a tojással, a parmezánnal, sóval és borssal.","Rétegezd egy tepsibe: ragu, lap, túró, ragu, lap, túró, ragu, a tetejére mozzarella.","Süsd 190 fokon fólia alatt (25 perc), majd fólia nélkül, amíg megpirul (10 perc).","Pihentesd 10 percig, mielőtt felvágod. Másnap még jobb!"],
tip:"Négy adag: kettő ma, kettő holnap ebédre. Meal prep bajnok vagy."});

r({id:"arrabbiata-tonhallal",fsz:["chili"],c:"teszta",t:"Arrabbiata tonhallal",s:"A kamra mentőöve: konzervből 15 perc alatt.",m:15,n:2,
i:[["penne",160,"160 g penne"],["tonhalkonzerv",240,"2 doboz tonhal (saját lében)"],["hámozottparadicsom",400,"1 doboz hámozott paradicsom"],["fokhagyma",9,"3 gerezd fokhagyma"],["olívaolaj",10,"1 ek olívaolaj"],["parmezán",15,"15 g parmezán"],[F,0,"chilipehely, petrezselyem, só"]],
p:["Főzd ki a tésztát (11 perc).","Közben pirítsd meg a fokhagymát és a chilit az olajon (1 perc).","Add hozzá a paradicsomot, és főzd sűrűre (8 perc).","Keverd bele a lecsöpögtetett tonhalat és a tésztát, szórd meg parmezánnal és petrezselyemmel."]});

r({id:"mac-and-cheese",fam:1,c:"teszta",t:"Fehérjebomba mac and cheese",s:"Gyerekkori kedvenc, felnőtt makrókkal.",m:20,n:2,
i:[["makaróni",160,"160 g makaróni"],["cottage",200,"200 g cottage cheese"],["cheddar",60,"60 g cheddar"],["tej15",100,"100 ml tej"],["pulykasonka",100,"100 g pulykasonka"],["brokkoli",200,"200 g brokkoli"],[F,0,"mustár, füstölt paprika, só"]],
p:["Főzd ki a tésztát, az utolsó 4 percben dobd mellé a brokkolit (11 perc).","Botmixerrel turmixold simára a cottage cheese-t a tejjel és 1 tk mustárral.","Melegítsd fel egy lábasban, keverd bele a reszelt cheddart, amíg megolvad (2 perc).","Keverd bele a leszűrt tésztát, a brokkolit és a felkockázott sonkát. Szórd meg füstölt paprikával."]});

r({id:"garnelas-linguine",fsz:["fokhagymas","chili"],c:"teszta",t:"Garnélás-fokhagymás linguine",s:"Tengerparti hangulat, kedden este is.",m:20,n:2,
i:[["linguine",160,"160 g linguine"],["garnéla",300,"300 g garnéla (tisztított)"],["fokhagyma",12,"4 gerezd fokhagyma"],["koktélparadicsom",200,"200 g koktélparadicsom"],["olívaolaj",15,"1 ek olívaolaj"],["citrom",30,"1/2 citrom"],["vaj",10,"10 g vaj"],[F,0,"chilipehely, petrezselyem, só"]],
p:["Főzd ki a tésztát (10 perc), tegyél félre egy bögre főzővizet.","Hevítsd az olajat, pirítsd meg a szeletelt fokhagymát és a chilit (1 perc).","Add hozzá a garnélát, és süsd, amíg rózsaszín (3 perc).","Dobd bele a félbevágott paradicsomot (2 perc), majd a tésztát, a vajat, a citromlevet és egy kis főzővizet.","Forgasd össze, szórd meg petrezselyemmel."]});

/* ───────── GYROS ÉS WRAP ───────── */
r({id:"csirkegyros-tal",fam:1,fsz:["fokhagymas"],c:"gyros",t:"Csirkegyrostál házi tzatzikivel",s:"Az igazi gyrosélmény, csak nem csöpög a pólódra.",m:30,n:2,
i:[["csirkecomb",400,"400 g filézett csirkecomb"],["rizs",120,"120 g rizs (szárazon)"],["görögjoghurt0",200,"200 g görög joghurt"],["uborka",150,"1/2 uborka"],["paradicsom",150,"1 paradicsom"],["lilahagyma",60,"1/2 lila hagyma"],["feta",40,"40 g feta"],["fokhagyma",9,"3 gerezd fokhagyma"],["olívaolaj",10,"1 ek olaj"],[F,0,"gyrosfűszer (oregánó, kömény, paprika, egy csipet fahéj), só"]],
p:["Főzd meg a rizst (12 perc).","Vágd vékony csíkokra a csirkét, forgasd össze a gyros fűszerrel, 2 gerezd fokhagymával és az olajjal.","Süsd forró serpenyőben nagy lángon, amíg a széle pirul (8 perc).","Tzatziki: reszeld le az uborkát, nyomd ki a levét, keverd össze a joghurttal, 1 gerezd fokhagymával és sóval.","Tálald: rizs, gyros, paradicsom, hagyma, morzsolt feta, tzatziki."]});

r({id:"gyros-pita",fam:1,fsz:["fokhagymas"],c:"gyros",t:"Pitás gyros airfryeres sült krumplival",s:"Az éjféli gyros klasszikusa, csak józanul.",m:30,n:2,
i:[["csirkemell",350,"350 g csirkemell"],["pita",160,"2 nagy pita"],["krumpli",300,"300 g krumpli"],["görögjoghurt0",150,"150 g görög joghurt"],["uborka",80,"1/4 uborka"],["paradicsom",100,"1 paradicsom"],["lilahagyma",40,"1/4 lila hagyma"],["saláta",40,"pár levél saláta"],["olívaolaj",10,"1 ek olaj"],[F,0,"gyrosfűszer, fokhagyma, só"]],
p:["Vágd hasábokra a krumplit, forgasd össze fél ek olajjal és sóval, majd süsd airfryerben 200 fokon, időnként megrázva (18 perc).","Közben vágd csíkokra a csirkét, fűszerezd, és süsd meg a maradék olajon (8 perc).","Keverj tzatzikit a joghurtból, a reszelt uborkából, fokhagymából és sóból.","Melegítsd meg a pitát, és töltsd meg: csirke, zöldség, pár szál krumpli, tzatziki. A maradék krumplit tálald mellé."]});

r({id:"gyros-salata",fsz:["fokhagymas"],c:"gyros",t:"Gyrossaláta",s:"Ha nyáron is gyrost ennél, de a strandra is mennél.",m:20,n:2,
i:[["csirkemell",400,"400 g csirkemell"],["saláta",150,"1 fej saláta"],["paradicsom",200,"2 paradicsom"],["uborka",150,"1/2 uborka"],["lilahagyma",60,"1/2 lila hagyma"],["feta",50,"50 g feta"],["görögjoghurt0",150,"150 g görög joghurt"],["pita",60,"1 pita (krutonnak)"],["olívaolaj",10,"1 ek olaj"],[F,0,"gyrosfűszer, fokhagyma, só"]],
p:["Fűszerezd, és süsd meg a csíkokra vágott csirkét (8 perc).","Vágd kockára a pitát, és pirítsd ropogósra száraz serpenyőben vagy airfryerben (4 perc).","Keverj tzatzikit a joghurtból, fokhagymából, sóból.","Rakd össze: saláta, zöldségek, csirke, feta, pitakrutonok, tzatziki."]});

r({id:"gyros-tortillapizza",fam:1,c:"gyros",t:"Gyrosos tortillapizza",s:"Pizza vagy gyros? FOMO helyett legyen mindkettő.",m:20,n:2,
i:[["teljeskiörlésűtortilla",120,"2 nagy tortilla"],["csirkemell",250,"250 g csirkemell"],["passata",80,"80 g passata"],["mozzarellalight",100,"100 g light mozzarella"],["lilahagyma",40,"1/4 lila hagyma"],["paradicsom",80,"1 kis paradicsom"],["görögjoghurt0",100,"100 g görög joghurt"],[F,0,"gyrosfűszer, oregánó, só"]],
p:["Melegítsd elő a sütőt 220 fokra.","Fűszerezd, és süsd meg a vékony csíkokra vágott csirkét (7 perc).","Kend meg a tortillákat passatával, szórd rá a mozzarellát, a csirkét és a hagymát.","Süsd sütőpapíron, amíg a széle ropogós (8 perc).","Tegyél rá friss paradicsomot és joghurtos öntetet."]});

r({id:"kebab-bowl",fsz:["steak","chili"],c:"gyros",t:"Köfte bowl bulgurral",s:"Fűszeres húsrudacskák, mint egy isztambuli utcasarkon.",m:30,n:2,
i:[["marhadarált5",350,"350 g sovány darált marha"],["bulgur",120,"120 g bulgur"],["hagyma",50,"1/2 hagyma"],["görögjoghurt0",150,"150 g görög joghurt"],["uborka",100,"1/3 uborka"],["paradicsom",150,"1 paradicsom"],["lilahagyma",40,"1/4 lila hagyma"],["citrom",15,"1/4 citrom"],[F,0,"kömény, egy csipet fahéj, chili, petrezselyem, menta, só"]],
p:["Öntsd le a bulgurt kétszeres mennyiségű forró vízzel, fedd le, és hagyd állni (15 perc).","Keverd össze a darált húst a reszelt hagymával, a fűszerekkel és sóval, formázz belőle kis hosszúkás rudakat (köftét).","Süsd serpenyőben forgatva, amíg átsül (10 perc).","Keverd ki a joghurtot mentával, citromlével és sóval.","Rakd tálba: bulgur, köfte, zöldségek, joghurtos mártás."]});

r({id:"lila-feher-wrap",fsz:["fokhagymas"],c:"gyros",t:"Lila-fehér csirkés wrap",s:"Lila káposzta, fehér joghurtszósz: meccsnapi wrap az újpesti szívnek. Hajrá, Lilák!",m:20,n:2,
i:[["csirkemell",400,"400 g csirkemell"],["teljeskiörlésűtortilla",120,"2 nagy tortilla"],["saláta",150,"150 g lila káposzta"],["lilahagyma",40,"1/2 lila hagyma"],["görögjoghurt0",150,"150 g görög joghurt"],["feta",40,"40 g feta"],["citrom",15,"1/4 citrom"],["olívaolaj",10,"1 ek olaj"],[F,0,"gyrosfűszer vagy Extra fokhagymás, só, bors"]],
p:["Vágd csíkokra a csirkét, fűszerezd, és süsd meg forró olajon (8 perc).","Gyalulj vékonyra a lila káposztát, keverd össze a lila hagymával, egy kis citromlével és sóval.","Fehér szósz: keverd össze a joghurtot a morzsolt fetával és egy csipet fokhagymás fűszerrel.","Melegítsd meg a tortillákat, kend meg a szósszal, rakd rá a káposztát és a csirkét, és tekerd fel.","Vágd félbe ferdén, hogy látsszon a lila-fehér belseje."],
tip:"Meccs előtt is elkészítheted: fóliába tekerve a hűtőben egy napig jó marad."});

/* ───────── INDIAI ───────── */
r({id:"butter-chicken",fam:1,fsz:["chili"],c:"indiai",t:"Butter chicken, gyúrós kiadás",s:"Krémes, illatos, és a vaj nagy része csak gondolatban van benne.",m:35,n:2,
i:[["csirkemell",450,"450 g csirkemell"],["basmati",140,"140 g basmati rizs"],["görögjoghurt0",150,"150 g görög joghurt"],["passata",250,"250 g passata"],["főzőtejszín",80,"80 ml főzőtejszín"],["vaj",15,"15 g vaj"],["hagyma",80,"1 kis hagyma"],["fokhagyma",9,"3 gerezd fokhagyma"],["gyömbér",10,"2 cm gyömbér"],[F,0,"2 tk garam masala, 1 tk kurkuma, 1 tk kömény, chili, só, koriander"]],
p:["Pácold a kockára vágott csirkét 100 g joghurtban, 1 tk garam masalában és sóban (5 perc).","Tedd fel a rizst (12 perc).","Pirítsd meg a csirkét forró serpenyőben, ne piszkáld, hagyd barnulni (6 perc). Vedd ki.","Olvaszd fel a vajat, pirítsd meg a hagymát, a fokhagymát és a gyömbért (4 perc), majd a fűszereket (30 mp).","Öntsd fel a passatával, főzd (5 perc), keverd bele a tejszínt és a maradék joghurtot, tedd vissza a csirkét (3 perc).","Szórd meg korianderrel, tálald a rizzsel."]});

r({id:"tikka-masala",c:"indiai",t:"Csirke tikka masala",s:"Az angolok nemzeti étele, és még az indiaiak szerint is jó.",m:35,n:2,
i:[["csirkemell",450,"450 g csirkemell"],["basmati",140,"140 g basmati rizs"],["görögjoghurt0",120,"120 g görög joghurt"],["hámozottparadicsom",400,"1 doboz hámozott paradicsom"],["hagyma",100,"1 hagyma"],["paprika",100,"1 paprika"],["kókusztejlight",100,"100 ml light kókusztej"],["fokhagyma",9,"3 gerezd fokhagyma"],["gyömbér",10,"2 cm gyömbér"],["olívaolaj",10,"1 ek olaj"],[F,0,"2 ek tikka masala fűszerkeverék, só, koriander"]],
p:["Pácold a csirkét a joghurtban és 1 ek fűszerkeverékben (5 perc).","Tedd fel a rizst (12 perc).","Süsd meg a csirkét forró serpenyőben, vagy airfryerben 200 fokon (10 perc).","Közben pirítsd meg a hagymát, a paprikát, a fokhagymát és a gyömbért az olajon (5 perc), add hozzá a maradék fűszert.","Öntsd fel a paradicsommal és a kókusztejjel, főzd (8 perc), tedd bele a csirkét."]});

r({id:"tandoori-csirke",fsz:["steak"],c:"indiai",t:"Tandoori csirke sütőben",s:"Nincs tandoorkemencéd? A sütő is megteszi.",m:40,n:2,
i:[["csirkecomb",500,"500 g filézett csirkecomb"],["görögjoghurt0",200,"200 g görög joghurt"],["tandoorifűszer",15,"2 ek tandoorifűszer"],["citrom",30,"1/2 citrom"],["fokhagyma",6,"2 gerezd fokhagyma"],["basmati",120,"120 g basmati rizs"],["uborka",100,"1/3 uborka"],["lilahagyma",50,"1/2 lila hagyma"],[F,0,"menta, só"]],
p:["Keverd össze 120 g joghurtot a fűszerrel, a citromlével és a fokhagymával, forgasd bele a csirkét (10 perc, de egy éjszaka a hűtőben a legjobb).","Süsd rácson 230 fokon, amíg a széle megpirul (25 perc).","Közben főzd meg a rizst (12 perc).","Raita: a maradék joghurt, reszelt uborka, menta, só.","Tálald lilahagymával, rizzsel és raitával."]});

r({id:"csicseriborsos-curry",c:"indiai",t:"Csicseriborsós csirkecurry",s:"Kétféle fehérje egy lábasban. Igazi csapatmunka.",m:30,n:2,
i:[["csirkemell",350,"350 g csirkemell"],["csicseriborsókonzerv",240,"1 doboz csicseriborsó"],["hámozottparadicsom",400,"1 doboz hámozott paradicsom"],["spenót",100,"100 g spenót"],["hagyma",100,"1 hagyma"],["currypaszta",40,"2 ek currypaszta"],["kókusztejlight",100,"100 ml light kókusztej"],["olívaolaj",10,"1 ek olaj"],["basmati",100,"100 g basmati rizs"]],
p:["Tedd fel a rizst (12 perc).","Pirítsd meg a hagymát (5 perc), add hozzá a currypasztát (1 perc).","Tedd bele a kockára vágott csirkét, kevergetve süsd (5 perc).","Öntsd fel a paradicsommal és a kókusztejjel, add hozzá a lecsöpögtetett csicseriborsót, főzd (10 perc).","Keverd bele a spenótot, amíg összeesik."]});

r({id:"keema",fsz:["gulyas","chili"],c:"indiai",t:"Keema: darált marha curry borsóval",s:"Indiai bolognai. Gyors, olcsó, durván jó.",m:30,n:2,
i:[["marhadarált5",400,"400 g sovány darált marha"],["zöldborsó",150,"150 g zöldborsó (fagyasztott)"],["hagyma",100,"1 hagyma"],["hámozottparadicsom",200,"1/2 doboz paradicsom"],["fokhagyma",9,"3 gerezd fokhagyma"],["gyömbér",10,"2 cm gyömbér"],["olívaolaj",5,"1 tk olaj"],["basmati",120,"120 g basmati rizs"],["görögjoghurt0",80,"80 g görög joghurt"],[F,0,"garam masala, kömény, kurkuma, chili, só"]],
p:["Tedd fel a rizst (12 perc).","Pirítsd meg a hagymát, a fokhagymát és a gyömbért (5 perc).","Add hozzá a húst, süsd morzsásra (6 perc), szórd rá a fűszereket (30 mp).","Öntsd hozzá a paradicsomot és a borsót, főzd (8 perc).","Tálald rizzsel és egy kanál joghurttal."]});

r({id:"kokuszos-garnelacurry",c:"indiai",t:"Kókuszos garnélacurry",s:"Goa tengerpartja egy serpenyőben.",m:25,n:2,
i:[["garnéla",350,"350 g garnéla"],["kókusztejlight",250,"250 ml light kókusztej"],["paradicsom",150,"1 paradicsom"],["hagyma",80,"1 kis hagyma"],["currypaszta",30,"1,5 ek currypaszta"],["spenót",60,"1 marék spenót"],["lime",30,"1/2 lime"],["basmati",140,"140 g basmati rizs"],["olívaolaj",5,"1 tk olaj"]],
p:["Tedd fel a rizst (12 perc).","Pirítsd meg a hagymát (4 perc), add hozzá a currypasztát (1 perc).","Öntsd fel a kókusztejjel, add hozzá a felkockázott paradicsomot, főzd (5 perc).","Tedd bele a garnélát, és főzd, amíg rózsaszín (3 perc). Keverd bele a spenótot.","Facsarj rá lime-levet, és tálald rizzsel."]});

r({id:"csirke-biryani",fam:1,c:"indiai",t:"Egyedényes csirke biryani",s:"Egy lábas, ezerféle illat, egyetlen mosogatás.",m:40,n:3,
i:[["csirkecomb",450,"450 g filézett csirkecomb"],["basmati",200,"200 g basmati rizs"],["hagyma",150,"1 nagy hagyma"],["görögjoghurt0",150,"150 g görög joghurt"],["zöldborsó",100,"100 g zöldborsó"],["kesudió",20,"20 g kesudió"],["olívaolaj",10,"1 ek olaj"],["alaplé",400,"400 ml alaplé"],[F,0,"biryani-fűszerkeverék vagy garam masala, kurkuma, babérlevél, koriander, só"]],
p:["Mosd át a rizst többször, amíg a víz tiszta lesz.","Pácold a csirkét a joghurtban és 1 ek fűszerkeverékben (5 perc).","Pirítsd aranybarnára a vékonyra szeletelt hagymát (8 perc), tegyél félre belőle egy keveset a tetejére.","Add hozzá a csirkét (5 perc), majd a rizst, a borsót, a maradék fűszert és az alaplevet.","Forrald fel, fedd le, és kis lángon főzd (15 perc). Ne nyitogasd!","Pihentesd lefedve (5 perc), szórd meg pirított hagymával, kesudióval és korianderrel."]});

/* ───────── TENGER GYÜMÖLCSEI ───────── */
r({id:"fokhagymas-garnela",fsz:["fokhagymas","chili"],c:"tenger",t:"Fokhagymás-vajas garnéla rizzsel",s:"Húsz perc, és úgy érzed magad, mint egy portugál halász.",m:20,n:2,
i:[["garnéla",400,"400 g garnéla"],["rizs",140,"140 g rizs (szárazon)"],["vaj",20,"20 g vaj"],["fokhagyma",15,"5 gerezd fokhagyma"],["citrom",30,"1/2 citrom"],["brokkoli",200,"200 g brokkoli"],[F,0,"chilipehely, petrezselyem, só"]],
p:["Tedd fel a rizst (12 perc), a brokkolit párold meg mellette (5 perc).","Olvaszd fel a vajat, pirítsd meg benne a fokhagymát és a chilit (1 perc).","Tedd bele a garnélát, süsd oldalanként, amíg rózsaszín (3 perc).","Facsard rá a citromot, szórd meg petrezselyemmel. Tálald rizzsel és brokkolival."]});

r({id:"teriyaki-lazac",fam:1,c:"tenger",t:"Teriyaki lazactál edamaméval",s:"Omega-3 a szívnek, teriyaki a léleknek.",m:25,n:2,
i:[["lazac",300,"2 szelet lazac (300 g)"],["rizs",140,"140 g rizs (szárazon)"],["edamame",120,"120 g edamame"],["teriyaki",60,"4 ek teriyakiszósz"],["uborka",120,"1/2 uborka"],["répa",80,"1 sárgarépa"],["szezám",5,"1 tk szezám"],[F,0,"újhagyma"]],
p:["Tedd fel a rizst (12 perc).","Kend be a lazacot 2 ek teriyakival, és süsd airfryerben 200 fokon vagy sütőben 210 fokon (10 perc).","Főzd meg az edamamét sós vízben (4 perc).","Szeleteld fel az uborkát, reszeld le a répát.","Rakd tálba: rizs, lazac, zöldségek, edamame, a maradék szósz, szezám, újhagyma."]});

r({id:"tonhalas-poke",c:"tenger",t:"Tonhalas poke bowl",s:"Hawaii, csak konzervből. Senki sem fogja megtudni.",m:20,n:2,
i:[["tonhalkonzerv",240,"2 doboz tonhal (saját lében)"],["rizs",140,"140 g rizs (szárazon)"],["edamame",100,"100 g edamame"],["avokádó",80,"1/2 avokádó"],["uborka",120,"1/2 uborka"],["répa",80,"1 sárgarépa"],["szójaszósz",30,"2 ek szójaszósz"],["sriracha",15,"1 ek sriracha"],["görögjoghurt0",40,"40 g görög joghurt"],["rizsecet",10,"2 tk rizsecet"],["szezám",5,"1 tk szezám"]],
p:["Főzd meg a rizst, keverd bele a rizsecetet (12 perc).","Főzd meg az edamamét (4 perc).","Keverd össze a tonhalat 1 ek szójaszósszal. A srirachát keverd ki a joghurttal: kész a csípős öntet.","Rakd tálba szépen sorban: rizs, tonhal, edamame, avokádó, uborka, répa.","Locsold meg a maradék szójaszósszal és a csípős öntettel, szórd meg szezámmal."]});

r({id:"sult-lazac",fam:1,c:"tenger",t:"Sült lazac citromos joghurttal",s:"Elegáns, mint egy étteremben, egyszerű, mint egy tojásrántotta.",m:25,n:2,
i:[["lazac",300,"2 szelet lazac (300 g)"],["édesburgonya",400,"400 g édesburgonya"],["brokkoli",250,"250 g brokkoli"],["görögjoghurt0",120,"120 g görög joghurt"],["citrom",30,"1/2 citrom"],["olívaolaj",10,"1 ek olaj"],[F,0,"kapor, fokhagymapor, só, bors"]],
p:["Melegítsd elő a sütőt 210 fokra.","Vágd kockára az édesburgonyát, forgasd össze fél ek olajjal és sóval, és süsd (10 perc).","Tedd a tepsibe a lazacot és a brokkolit is, locsold meg a maradék olajjal, fűszerezd, és süsd tovább (12 perc).","Keverd ki a joghurtot citromlével, reszelt héjjal, kaporral és sóval."]});

r({id:"garnelas-tacos",c:"tenger",t:"Garnélás taco",s:"Tacós kedd. Akkor is, ha épp csütörtök van. Ez a vibe.",m:20,n:2,
i:[["garnéla",300,"300 g garnéla"],["tortilla",120,"6 kis tortilla"],["saláta",80,"lila káposzta vagy saláta"],["avokádó",80,"1/2 avokádó"],["görögjoghurt0",80,"80 g görög joghurt"],["sriracha",10,"2 tk sriracha"],["lime",30,"1/2 lime"],["olívaolaj",5,"1 tk olaj"],[F,0,"füstölt paprika, kömény, fokhagymapor, koriander"]],
p:["Forgasd össze a garnélát a fűszerekkel.","Süsd forró olajon, amíg rózsaszín (3 perc).","Keverd össze a joghurtot a srirachával és egy kis lime-mal.","Melegítsd meg a tortillákat száraz serpenyőben (1 perc).","Töltsd meg: káposzta, garnéla, avokádó, szósz, koriander, lime."]});

r({id:"fish-and-chips",fam:1,fsz:["nagymama"],c:"tenger",t:"Airfryeres fish and chips",s:"London ködös utcái, olajszag nélkül.",m:30,n:2,
i:[["tőkehal",400,"400 g tőkehal filé"],["krumpli",500,"500 g krumpli"],["pankó",40,"40 g pankó"],["tojás",50,"1 tojás"],["liszt",15,"1 ek liszt"],["zöldborsó",150,"150 g zöldborsó"],["görögjoghurt0",80,"80 g görög joghurt"],["olívaolaj",10,"1 ek olaj"],["citrom",30,"citrom a tálaláshoz"],[F,0,"kapor, só, bors"]],
p:["Vágd hasábokra a krumplit, forgasd össze az olajjal és sóval, és süsd airfryerben 200 fokon (20 perc).","Forgasd a halat lisztbe, tojásba, majd pankóba.","Süsd airfryerben 200 fokon, a krumpli után vagy mellette (10 perc).","Főzd meg a borsót, törd össze villával, sózd.","Könnyített tartármártás: joghurt, kapor, apróra vágott uborka, citrom."]});

r({id:"szezamos-tonhalsteak",c:"tenger",t:"Szezámos tonhalsteak",s:"Kívül ropogós, belül rózsaszín. Michelin-csillag a konyhádban.",m:15,n:2,
i:[["tonhalsteak",300,"2 tonhalsteak (300 g)"],["szezám",20,"20 g szezámmag"],["rizs",120,"120 g rizs (szárazon)"],["brokkoli",200,"200 g brokkoli"],["szójaszósz",30,"2 ek szójaszósz"],["lime",15,"1/4 lime"],["szezámolaj",5,"1 tk szezámolaj"],["gyömbér",5,"egy kis gyömbér"]],
p:["Tedd fel a rizst (12 perc), a brokkolit párold (5 perc).","Forgasd a tonhalsteaket szezámmagba.","Nagyon forró serpenyőben süsd oldalanként (1 perc). Belül maradjon rózsaszín!","Keverd ki a szószt: szójaszósz, lime, szezámolaj, reszelt gyömbér.","Szeleteld fel a tonhalat, és tálald a rizzsel, brokkolival és szósszal."]});

/* ───────── ÉDES, DE FEHÉRJÉS ───────── */
r({id:"feherjes-palacsinta",rg:1,fam:1,c:"edes",t:"Fehérjés palacsinta",s:"Vasárnap reggel, lelkiismeret-furdalás nélkül.",m:20,n:1,
i:[["zabpehely",40,"40 g zabpehely"],["tojás",100,"2 tojás"],["fehérjepor",30,"30 g vaníliás fehérjepor"],["tej15",100,"100 ml tej"],["banán",60,"1/2 banán"],["görögjoghurt0",80,"80 g görög joghurt"],["bogyós",80,"80 g bogyós gyümölcs"]],
p:["Turmixold össze a zabot, a tojásokat, a fehérjeport, a tejet és a banánt (1 perc).","Hagyd állni, hogy besűrűsödjön (3 perc).","Tapadásmentes serpenyőben süss belőle kis palacsintákat, oldalanként (2 perc).","Tálald joghurttal és gyümölccsel."]});

r({id:"overnight-zab",rg:1,c:"edes",t:"Csokis-mogyoróvajas overnight zab",s:"Este 3 perc munka, reggel jutalom.",m:5,n:1,
i:[["zabpehely",50,"50 g zabpehely"],["skyr",150,"150 g skyr"],["tej15",100,"100 ml tej"],["fehérjepor",20,"20 g csokis fehérjepor"],["kakaópor",5,"1 tk kakaó"],["mogyoróvaj",15,"1 ek mogyoróvaj"],["banán",60,"1/2 banán"]],
p:["Keverd össze egy üvegben a zabot, a skyrt, a tejet, a fehérjeport és a kakaót.","Zárd le, és tedd a hűtőbe éjszakára (legalább 4 óra).","Reggel tegyél rá szeletelt banánt és mogyoróvajat."]});

r({id:"turokrem-bogyos",rg:1,c:"edes",t:"Túrókrém bogyós gyümölccsel",s:"A legegyszerűbb desszert. Ennyi, tényleg.",m:5,n:1,
i:[["túró",250,"250 g túró"],["görögjoghurt0",80,"80 g görög joghurt"],["bogyós",120,"120 g bogyós gyümölcs (fagyasztott is jó)"],["méz",10,"2 tk méz vagy édesítő"],["citrom",5,"citromhéj"]],
p:["Keverd krémesre a túrót a joghurttal, a mézzel és a citromhéjjal (villával vagy botmixerrel).","Tedd pohárba, a tetejére a gyümölcs. Kész."]});

r({id:"bogres-suti",c:"edes",t:"Bögrés süti fehérjeporral",s:"Két perc a mikróban. Gyorsabban kész, mint ahogy megkívánod.",m:5,n:1,
i:[["fehérjepor",30,"30 g csokis fehérjepor"],["zabliszt",20,"20 g zabliszt (darált zab)"],["kakaópor",5,"1 tk kakaó"],["tojás",50,"1 tojás"],["tej15",50,"50 ml tej"],["sütőpor",2,"1/2 tk sütőpor"],["étcsoki",10,"10 g étcsoki"]],
p:["Keverd össze a száraz hozzávalókat egy nagy bögrében.","Add hozzá a tojást és a tejet, keverd csomómentesre. Nyomd bele a csokit.","Mikrózd teljes fokozaton (1 perc). Ha még nagyon nedves, adj neki még 15 másodpercet."],
tip:"Akkor a legjobb, ha a közepe még kicsit krémes. Ne süsd túl, mert gumis lesz."});

r({id:"bananos-muffin",fam:1,c:"edes",t:"Banános fehérjemuffin",s:"Edzés utáni zsebrakéta. 6 darab.",m:30,n:6,
i:[["banán",240,"2 érett banán"],["zabliszt",120,"120 g zabliszt"],["fehérjepor",60,"60 g vaníliás fehérjepor"],["tojás",100,"2 tojás"],["görögjoghurt0",150,"150 g görög joghurt"],["sütőpor",8,"2 tk sütőpor"],["étcsoki",30,"30 g étcsoki"],[F,0,"fahéj, csipet só"]],
p:["Melegítsd elő a sütőt 180 fokra.","Törd össze villával a banánt, keverd hozzá a tojást és a joghurtot.","Add hozzá a zablisztet, a fehérjeport, a sütőport és a fahéjat, majd az apróra vágott csokit.","Oszd el 6 muffinformában, és süsd, amíg egy beleszúrt tűre nem ragad semmi (20 perc)."]});

r({id:"csokis-skyr-mousse",c:"edes",t:"Csokis skyr mousse",s:"Csokimousse, ami valójában az edzésterv része.",m:5,n:1,
i:[["skyr",200,"200 g skyr"],["kakaópor",10,"2 tk kakaó"],["fehérjepor",15,"15 g csokis fehérjepor"],["méz",5,"1 tk méz vagy édesítő"],["étcsoki",10,"10 g étcsoki"]],
p:["Keverd simára a skyrt, a kakaót, a fehérjeport és a mézet.","Tedd pohárba, reszeld rá a csokit. Hűtve még jobb (15 perc)."]});

r({id:"poharkrem-sajttorta",c:"edes",t:"Sajttorta pohárban",s:"Sajttorta sütés nélkül, 10 perc alatt.",m:10,n:2,
i:[["zabkeksz",40,"4 db zabkeksz"],["krémsajtlight",100,"100 g light krémsajt"],["skyr",200,"200 g skyr"],["fehérjepor",20,"20 g vaníliás fehérjepor"],["méz",10,"2 tk méz"],["citrom",10,"citromhéj és -lé"],["bogyós",120,"120 g bogyós gyümölcs"]],
p:["Morzsold szét a kekszet, és tedd két pohár aljára.","Keverd simára a krémsajtot, a skyrt, a fehérjeport, a mézet és a citromot.","Rétegezd a kekszre, a tetejére kerüljön a gyümölcs. Hűtsd (30 perc), ha bírod kivárni."]});

r({id:"feherjegolyo",fam:1,c:"edes",t:"Zabos-datolyás fehérjegolyó",s:"Zsebben hordható energia. 12 darab.",m:15,n:12,
i:[["datolya",120,"120 g magozott datolya"],["zabpehely",80,"80 g zabpehely"],["fehérjepor",60,"60 g fehérjepor"],["mogyoróvaj",60,"60 g mogyoróvaj"],["kakaópor",10,"1 ek kakaó"],["kókuszreszelék",15,"kókuszreszelék a forgatáshoz"]],
p:["Áztasd a datolyát forró vízben, hogy megpuhuljon (5 perc), majd csöpögtesd le.","Aprítógépben dolgozd össze az összes hozzávalót, amíg összeáll. Ha túl száraz, adj hozzá egy kanál vizet.","Formázz belőle 12 golyót, forgasd kókuszba. Hűtőben egy hétig eláll."]});

r({id:"feherjes-gofri",rg:1,fam:1,c:"edes",t:"Fehérjés gofri",s:"Ropogós kívül, puha belül, mint a jó edző.",m:15,n:1,
i:[["zabliszt",40,"40 g zabliszt"],["fehérjepor",30,"30 g vaníliás fehérjepor"],["tojás",50,"1 tojás"],["görögjoghurt0",100,"100 g görög joghurt"],["tej15",50,"50 ml tej"],["sütőpor",3,"1/2 tk sütőpor"],["bogyós",80,"80 g gyümölcs a tetejére"],["juharszirup",10,"2 tk juharszirup"]],
p:["Keverd össze a zablisztet, a fehérjeport és a sütőport.","Add hozzá a tojást, 50 g joghurtot és a tejet, keverd csomómentesre.","Süsd gofrisütőben, amíg aranybarna (4 perc).","Tálald a maradék joghurttal, gyümölccsel és juharsziruppal."],
tip:"Ha nincs gofrisütőd, serpenyőben amerikai palacsintának is tökéletes."});

/* Gyerekbarát édességek (fam:1) */
r({id:"turos-palacsinta",fam:1,rg:1,c:"edes",t:"Palacsinta túrós töltelékkel",s:"Nagyi palacsintája, egy kis extra fehérjével. A gyerekek a lekvárosat is imádják.",m:35,n:4,
i:[["liszt",150,"150 g liszt"],["tej15",350,"350 ml tej"],["tojás",100,"2 tojás"],["olívaolaj",10,"1 ek olaj (+ a sütéshez)"],["túró",250,"250 g túró"],["görögjoghurt0",100,"100 g görög joghurt"],["méz",30,"2 ek méz"],["citrom",5,"citromhéj"],[F,0,"csipet só, vaníliás cukor ízlés szerint, lekvár a gyerekeknek"]],
p:["Keverd csomómentesre a lisztet a tej felével, majd add hozzá a tojásokat, a maradék tejet, az olajat és egy csipet sót. Pihentesd (10 perc).","Közben keverd ki a tölteléket: túró, joghurt, méz, citromhéj.","Forró, kiolajozott serpenyőben süss vékony palacsintákat, oldalanként kb. 1 percig (15 perc).","Töltsd meg túróval vagy lekvárral, és tekerd fel. A kicsik a töltést is csinálhatják."],
tip:"Kb. 12 palacsinta lesz belőle. Az első mindig a szakácsé, az a szabály."});

r({id:"bananos-zabkeksz",fam:1,c:"edes",t:"Banános-zabos keksz csokidarabokkal",s:"Három hozzávaló, nulla hozzáadott cukor, és a gyerekek is gyúrhatják.",m:20,n:4,
i:[["banán",240,"2 érett banán"],["zabpehely",120,"120 g zabpehely"],["mogyoróvaj",30,"2 ek mogyoróvaj"],["étcsoki",30,"30 g étcsoki"],[F,0,"fahéj"]],
p:["Melegítsd elő a sütőt 180 fokra, és bélelj ki egy tepsit sütőpapírral.","Törd pépesre a banánt villával (ez a gyerekek feladata!), majd keverd bele a zabot, a mogyoróvajat, a fahéjat és az apróra vágott csokit.","Vizes kanállal rakj belőle 12 kupacot a tepsire, és lapítsd el őket.","Süsd aranybarnára (14 perc). Hagyd kihűlni, akkor lesz tartásuk."]});

r({id:"zoldseges-csokis-muffin",fam:1,c:"edes",t:"Titkos csokis muffin",s:"Csokis, puha, és van benne egy cukkini. Erről a gyerekeknek nem kell tudniuk.",m:35,n:6,
i:[["zabliszt",150,"150 g zabliszt"],["cukkini",150,"1 kis cukkini (reszelve)"],["tojás",100,"2 tojás"],["görögjoghurt0",150,"150 g görög joghurt"],["kakaópor",20,"2 ek kakaó"],["méz",60,"4 ek méz"],["sütőpor",8,"2 tk sütőpor"],["étcsoki",40,"40 g étcsoki"]],
p:["Melegítsd elő a sütőt 180 fokra, és tegyél papírkapszlit a muffinformába.","Reszeld le finomra a cukkinit, és nyomd ki a levét.","Keverd össze a tojást, a joghurtot és a mézet, majd a cukkinit.","Add hozzá a zablisztet, a kakaót és a sütőport, végül a csokidarabokat.","Oszd el 12 formában, és süsd, amíg a beleszúrt tű tisztán jön ki (20 perc)."],
tip:"12 muffin lesz belőle, adagonként kettő. Fagyasztva egy hónapig eláll."});

r({id:"turogomboc",fam:1,c:"edes",t:"Túrógombóc fahéjas morzsában",s:"A menza legjobb emléke, csak most otthon és frissen.",m:35,n:4,
i:[["túró",500,"500 g túró"],["tojás",100,"2 tojás"],["zabliszt",80,"80 g zabliszt vagy búzadara"],["zabkeksz",60,"60 g keksz vagy zsemlemorzsa"],["vaj",15,"15 g vaj"],["görögjoghurt0",150,"150 g görög joghurt a tetejére"],["méz",20,"1 ek méz"],[F,0,"fahéj, csipet só, citromhéj"]],
p:["Keverd össze a túrót a tojással, a zabliszttel, egy csipet sóval és citromhéjjal. Tedd a hűtőbe (15 perc).","Közben pirítsd meg a morzsát a vajon fahéjjal, amíg illatos (3 perc).","Vizes kézzel formázz 12 gombócot. A gyerekek itt nagy segítség!","Főzd lobogó, enyhén sós vízben, amíg feljönnek a víz tetejére, utána még 2 percig (8 perc).","Forgasd meg a morzsában, és tálald mézes joghurttal."]});

r({id:"bananos-amerikai-palacsinta",fam:1,rg:1,c:"edes",t:"Banános amerikai palacsinta mosolygós arccal",s:"Három hozzávaló, és a tányéron mindenki maga rajzol arcot gyümölcsből.",m:15,n:4,
i:[["banán",240,"2 érett banán"],["tojás",200,"4 tojás"],["zabliszt",120,"120 g zabliszt"],["sütőpor",4,"1 tk sütőpor"],["bogyós",200,"200 g bogyós gyümölcs"],["görögjoghurt0",200,"200 g görög joghurt"],["juharszirup",20,"juharszirup vagy méz"]],
p:["Turmixold össze a banánt, a tojásokat, a zablisztet és a sütőport (1 perc).","Tapadásmentes serpenyőben süss belőle kis palacsintákat, oldalanként kb. 1-2 percig (10 perc).","Tálald joghurttal, és rakjatok rá gyümölcsből szemet, orrot és mosolyt."]});

r({id:"csaladi-gofri",fam:1,rg:1,c:"edes",t:"Családi gofri",s:"Vasárnap reggeli program: mindenki maga díszíti a sajátját.",m:25,n:4,
i:[["liszt",150,"150 g liszt"],["zabliszt",50,"50 g zabliszt"],["tojás",100,"2 tojás"],["tej15",300,"300 ml tej"],["vaj",30,"30 g olvasztott vaj"],["méz",20,"1 ek méz"],["sütőpor",8,"2 tk sütőpor"],["görögjoghurt0",200,"200 g görög joghurt"],["bogyós",200,"200 g gyümölcs a díszítéshez"]],
p:["Keverd össze a lisztet, a zablisztet és a sütőport.","Add hozzá a tojást, a tejet, az olvasztott vajat és a mézet, és keverd simára.","Süsd gofrisütőben aranybarnára, adagonként kb. 4 percig (16 perc).","Tegyétek ki középre a joghurtot és a gyümölcsöt, és mindenki díszítse a sajátját."]});

r({id:"joghurtos-jegkrem",fam:1,c:"edes",t:"Gyümölcsös joghurtos jégkrém",s:"Nyáron sztár, télen is népszerű. 5 perc munka, a többit a fagyasztó végzi.",m:5,n:6,
i:[["görögjoghurt0",400,"400 g görög joghurt"],["bogyós",250,"250 g bogyós gyümölcs (fagyasztott is jó)"],["méz",40,"2 ek méz"],["banán",120,"1 banán"]],
p:["Turmixold össze a gyümölcs felét a banánnal és a mézzel.","Keverd hozzá a joghurtot és a maradék egész gyümölcsöt.","Töltsd jégkrémformákba (vagy kis poharakba, és szúrj bele egy kanalat), majd fagyaszd le (legalább 4 óra)."],
tip:"A gyerekek választhatják ki a gyümölcsöt. Ettől sokkal jobban ízlik."});

r({id:"zabszelet-sutes-nelkul",fam:1,c:"edes",t:"Csokis-mogyoróvajas zabszelet sütés nélkül",s:"Kirándulásra, uzsonnára, edzés után. Sütő sem kell hozzá.",m:15,n:8,
i:[["zabpehely",200,"200 g zabpehely"],["mogyoróvaj",120,"120 g mogyoróvaj"],["méz",80,"4 ek méz"],["fehérjepor",30,"30 g vaníliás fehérjepor"],["étcsoki",60,"60 g étcsoki"]],
p:["Melegítsd langyosra a mogyoróvajat a mézzel, hogy könnyen keverhető legyen (1 perc).","Keverd bele a zabot és a fehérjeport, majd nyomkodd egy sütőpapírral bélelt kis tepsibe.","Olvaszd meg a csokit, és csorgasd a tetejére.","Hűtsd, amíg megszilárdul (30 perc), majd vágd 8 szeletre."]});

r({id:"csokifondu",fam:1,c:"edes",t:"Csokifondü gyümölcsökkel",s:"Közös családi mártogatás. Garantált csokis mosolyok.",m:10,n:4,
i:[["étcsoki",100,"100 g étcsoki"],["tej15",80,"80 ml tej"],["görögjoghurt0",150,"150 g görög joghurt"],["banán",240,"2 banán"],["bogyós",250,"250 g eper vagy más gyümölcs"],["zabkeksz",40,"pár keksz"]],
p:["Olvaszd fel a csokit a tejjel kis lángon vagy mikróban, kevergetve (3 perc).","Keverd bele a joghurtot, hogy krémes és kevésbé tömény legyen.","Vágd falatnyira a gyümölcsöt, és mindenki villával vagy nyárssal mártogasson."],
tip:"Kisgyerekeknél a csoki legyen langyos, ne forró."});


/* ───────── REGGELI ───────── */
r({id:"feherjes-rantotta",fam:1,fsz:["fokhagymas"],c:"reggeli",t:"Krémes fehérjés rántotta pirítóssal",s:"A reggeli alapgyakorlat. Lassú tűz, sok fehérje, nulla stressz.",m:10,n:1,
i:[["tojás",150,"3 tojás"],["tojásfehérje",100,"100 g tojásfehérje"],["cottage",50,"50 g cottage cheese"],["kenyér",60,"1 szelet teljes kiőrlésű kenyér"],["vaj",5,"5 g vaj"],["koktélparadicsom",100,"100 g koktélparadicsom"],[F,0,"só, bors, snidling"]],
p:["Verd fel a tojásokat a tojásfehérjével, sózd, borsozd.","Olvaszd fel a vajat egy serpenyőben, kis lángon.","Öntsd bele a tojást, és fakanállal lassan, folyamatosan tologasd, amíg krémesen megszilárdul (4 perc).","Húzd le a tűzről, keverd bele a cottage cheese-t, és szórd meg snidlinggel.","Pirítsd meg a kenyeret, és tálald a rántottával és a paradicsommal."],
tip:"A titok a kis láng: ha sietsz, gumis lesz. Vedd le a tűzről, amikor még kicsit fényes."});

r({id:"sonkas-melegszendvics",fam:1,c:"reggeli",t:"Sonkás-sajtos melegszendvics",s:"A klasszikus, amit mindenki szeret. Most több sonkával.",m:15,n:2,
i:[["kenyér",160,"4 szelet teljes kiőrlésű kenyér"],["pulykasonka",150,"150 g pulykasonka"],["mozzarellalight",100,"100 g light mozzarella"],["paradicsom",100,"1 paradicsom"],["tejföl12",40,"2 ek tejföl"],[F,0,"oregánó, bors"]],
p:["Melegítsd elő a sütőt 200 fokra, vagy kapcsold be az airfryert.","Kend meg a kenyereket vékonyan tejföllel.","Tegyél rájuk sonkát, paradicsomkarikát és reszelt sajtot, majd szórd meg oregánóval.","Süsd, amíg a sajt megolvad és a széle ropogós (7 perc)."],
tip:"Szendvicssütőben is működik: két szelet közé tedd a tölteléket."});

r({id:"csirkes-pesztos-melegszendvics",c:"reggeli",t:"Csirkés-pesztós melegszendvics",s:"Melegszendvics, ami szintet lépett.",m:15,n:2,
i:[["kenyér",160,"4 szelet kenyér"],["csirkemell",200,"200 g sült csirkemell (maradék is jó)"],["pesztó",30,"2 ek pesztó"],["mozzarellalight",100,"100 g light mozzarella"],["koktélparadicsom",100,"100 g koktélparadicsom"],["spenót",30,"1 marék spenót"]],
p:["Szeleteld vékonyra a csirkét, a paradicsomot vágd félbe.","Kend meg a kenyereket pesztóval, rakj rájuk spenótot, csirkét, paradicsomot és sajtot.","Süsd sütőben 200 fokon vagy airfryerben, amíg a sajt megolvad (7 perc)."]});

r({id:"tonhalas-melegszendvics",fsz:["chili"],c:"reggeli",t:"Tonhalas-cheddaros melegszendvics",s:"Amerikában tuna meltnek hívják, itthon egyszerűen nagyon jó.",m:12,n:2,
i:[["kenyér",160,"4 szelet kenyér"],["tonhalkonzerv",160,"1 doboz tonhal (saját lében)"],["görögjoghurt0",60,"60 g görög joghurt"],["cheddar",50,"50 g cheddar"],["lilahagyma",30,"1/4 lila hagyma"],["uborka",50,"1 kis csemegeuborka vagy friss uborka"],[F,0,"mustár, bors, chilipehely"]],
p:["Keverd össze a lecsöpögtetett tonhalat a joghurttal, egy kis mustárral, apróra vágott hagymával és uborkával.","Kend a kenyerekre, és szórd meg reszelt cheddarral.","Süsd sütőben 200 fokon vagy airfryerben, amíg a sajt bugyog (6 perc)."]});

r({id:"croque-madame",c:"reggeli",t:"Tükörtojásos melegszendvics",s:"A francia croque madame laza, hazai változata. Reggelire és másnaposan is.",m:15,n:2,
i:[["kenyér",160,"4 szelet kenyér"],["pulykasonka",120,"120 g pulykasonka"],["mozzarellalight",80,"80 g light mozzarella"],["tojás",100,"2 tojás"],["vaj",5,"5 g vaj"],[F,0,"mustár, bors, snidling"]],
p:["Kend meg a kenyereket vékonyan mustárral, rakj rájuk sonkát és sajtot.","Süsd sütőben 200 fokon vagy airfryerben, amíg a sajt megolvad (6 perc).","Közben a vajon süss két tükörtojást, a sárgája maradjon folyós (3 perc).","Tegyél mindkét adag tetejére egy tojást, és szórd meg borssal, snidlinggel."]});

r({id:"spenotos-fetas-omlett",fsz:["fokhagymas"],c:"reggeli",t:"Spenótos-fetás omlett",s:"Popeye reggelije, görög beütéssel.",m:10,n:1,
i:[["tojás",150,"3 tojás"],["tojásfehérje",60,"60 g tojásfehérje"],["spenót",60,"2 marék spenót"],["feta",30,"30 g feta"],["koktélparadicsom",60,"pár koktélparadicsom"],["olívaolaj",5,"1 tk olaj"],["kenyér",40,"1 kis szelet kenyér"],[F,0,"só, bors, fokhagymapor"]],
p:["Hevítsd az olajat, dobd bele a spenótot, és hagyd összeesni (1 perc).","Verd fel a tojásokat a fehérjével és a fűszerekkel, öntsd a spenótra.","Kis lángon, fedő alatt süsd, amíg a teteje majdnem megszilárdul (4 perc).","Morzsold rá a fetát és a félbevágott paradicsomot, hajtsd félbe, és tálald kenyérrel."]});

r({id:"tojasmuffin",fam:1,c:"reggeli",t:"Sonkás-zöldséges tojásmuffin",s:"Vasárnap megsütöd, hétköznap csak felkapod. Meal prep reggelire.",m:30,n:4,
i:[["tojás",400,"8 tojás"],["pulykasonka",120,"120 g pulykasonka"],["paprika",100,"1 paprika"],["spenót",50,"1 marék spenót"],["cheddar",50,"50 g cheddar"],["olívaolaj",5,"egy kevés olaj a formához"],[F,0,"só, bors, édes paprika"]],
p:["Melegítsd elő a sütőt 180 fokra, és kend ki a 12 lyukú muffinformát.","Vágd apróra a sonkát, a paprikát és a spenótot, oszd el a formában.","Verd fel a tojásokat a fűszerekkel, öntsd a zöldségekre, és szórd meg sajttal.","Süsd, amíg a közepe is megszilárdul (20 perc).","Hűtőben 4 napig eláll, mikróban 30 mp alatt átmelegszik."],
tip:"A gyerekeknek is ideális: kézbe fogható, és mindenki maga válogathatja a tölteléket."});

r({id:"avokados-tojasos-piritos",fsz:["chili"],c:"reggeli",t:"Avokádós pirítós buggyantott tojással",s:"A hipszter kávézók kedvence, otthon fél áron.",m:15,n:1,
i:[["kenyér",80,"2 szelet teljes kiőrlésű kenyér"],["avokádó",70,"1/2 avokádó"],["tojás",100,"2 tojás"],["cottage",60,"60 g cottage cheese"],["citrom",5,"pár csepp citromlé"],[F,0,"só, bors, chilipehely, 1 ek ecet a vízbe"]],
p:["Forralj vizet egy kis lábasban, tegyél bele 1 ek ecetet, és vedd lejjebb a lángot, hogy csak gyöngyözzön.","Kavard örvénybe a vizet, és engedd bele egyenként a tojásokat (3 perc). Szűrőkanállal vedd ki őket.","Közben pirítsd meg a kenyeret, és törd össze villával az avokádót citromlével, sóval.","Kend a kenyérre a cottage cheese-t, rá az avokádót és a tojást. Szórd meg chilipehellyel."],
tip:"Buggyantás helyett lágy tojás is jó: forrásban lévő vízben 6 és fél perc."});

r({id:"feherjes-bundas-kenyer",fam:1,c:"reggeli",t:"Fehérjés bundás kenyér",s:"Nagyi bundás kenyere, csak edzésterv szerint.",m:15,n:2,
i:[["kenyér",160,"4 szelet kenyér (lehet tegnapi)"],["tojás",150,"3 tojás"],["tej15",80,"80 ml tej"],["fehérjepor",20,"20 g vaníliás fehérjepor"],["vaj",10,"10 g vaj"],["skyr",150,"150 g skyr"],["bogyós",100,"100 g bogyós gyümölcs"],[F,0,"fahéj, csipet só"]],
p:["Verd fel a tojást a tejjel, a fehérjeporral, a fahéjjal és egy csipet sóval.","Áztasd bele a kenyérszeleteket mindkét oldalukon pár másodpercig.","Süsd a vajon közepes lángon, oldalanként aranybarnára (6 perc).","Tálald skyrrel és gyümölccsel."],
tip:"Sós változat: fehérjepor és fahéj helyett só, bors, és tejföl meg sonka a tetejére."});

r({id:"reggeli-burrito",fsz:["chili"],c:"reggeli",t:"Reggeli burrito",s:"Egy kézzel ehető reggeli. A másik kéz a kávéé.",m:15,n:2,
i:[["teljeskiörlésűtortilla",120,"2 nagy tortilla"],["tojás",200,"4 tojás"],["pulykakolbasz",100,"100 g pulykakolbász"],["vörösbabkonzerv",80,"80 g vörösbab"],["cheddar",40,"40 g cheddar"],["salsa",60,"4 ek salsa"],[F,0,"só, bors, chili, koriander"]],
p:["Pirítsd meg a felkarikázott kolbászt egy száraz serpenyőben (3 perc).","Öntsd rá a felvert tojást, és süsd rántottának (3 perc). Keverd bele a babot.","Töltsd a tortillákba, szórd meg sajttal és salsával, majd tekerd fel szorosan.","Pirítsd meg a serpenyőben a záró oldalával lefelé (2 perc)."],
tip:"Előre is megcsinálhatod: fóliába tekerve a hűtőben 3 napig eláll, mikróban 1 perc."});

r({id:"lecsos-tojas",fam:1,fsz:["gulyas"],c:"reggeli",t:"Lecsós tojás kolbásszal",s:"Hétvégi magyar reggeli. A kenyérrel kitörölt tányér kötelező.",m:25,n:2,
i:[["paprika",300,"3 lecsópaprika"],["paradicsom",200,"2 paradicsom"],["hagyma",80,"1 hagyma"],["pulykakolbasz",120,"120 g pulykakolbász"],["tojás",200,"4 tojás"],["olívaolaj",10,"1 ek olaj"],["kenyér",80,"2 szelet kenyér"],[F,0,"pirospaprika, só"]],
p:["Párold üvegesre a hagymát az olajon (4 perc), add hozzá a karikára vágott kolbászt (2 perc).","Tedd bele a felcsíkozott paprikát, és párold, amíg megpuhul (6 perc).","Add hozzá a felkockázott paradicsomot, sózd, szórd meg pirospaprikával, és főzd (5 perc).","Üsd rá a tojásokat, és kevergetve süsd, amíg megszilárdulnak (3 perc). Tálald kenyérrel."]});

r({id:"zabos-feherjeshake",c:"reggeli",t:"Zabos-banános reggeli shake",s:"Ha 5 perced sincs, csak 2. Reggeli turmixpohárban.",m:2,n:1,
i:[["zabpehely",40,"40 g zabpehely"],["banán",120,"1 banán"],["fehérjepor",30,"30 g fehérjepor"],["tej15",300,"300 ml tej"],["mogyoróvaj",15,"1 ek mogyoróvaj"]],
p:["Tegyél mindent egy turmixgépbe.","Turmixold simára (1 perc). Kész, indulhat a nap."]});

/* ───────── CSALÁDI (4 fő: 2 felnőtt + 2 gyerek) ───────── */
r({id:"rejtett-zoldseges-bolognai",fsz:["chili"],c:"csalad",t:"Rejtett zöldséges bolognai",s:"A gyerekek nem tudják, hogy répát és cukkinit esznek. Ne áruld el!",m:35,n:4,
i:[["marhadarált5",500,"500 g sovány darált marha"],["spagetti",320,"320 g spagetti"],["passata",700,"700 g passata"],["répa",150,"2 sárgarépa"],["cukkini",200,"1 cukkini"],["hagyma",100,"1 hagyma"],["olívaolaj",10,"1 ek olaj"],["parmezán",30,"30 g parmezán"],[F,0,"bazsalikom, oregánó, só"]],
p:["Reszeld le finomra a répát, a cukkinit és a hagymát. Minél finomabb, annál láthatatlanabb.","Pirítsd meg a zöldségeket az olajon, amíg összeesnek (6 perc).","Add hozzá a húst, és süsd morzsásra (6 perc).","Öntsd fel a passatával, fűszerezd, és főzd kis lángon (15 perc).","Közben főzd ki a tésztát, és tálald parmezánnal."],
tip:"A felnőtt adagba utólag mehet chilipehely, így a gyerekeké enyhe marad."});
r({id:"sutos-csirkefalatok",fsz:["nagymama"],c:"csalad",t:"Sütős csirkefalatok édesburgonyával",s:"Házi nugget, amire a gyerekek is ráharapnak. Szó szerint.",m:35,n:4,
i:[["csirkemell",600,"600 g csirkemell"],["zabpehely",80,"80 g zabpehely (darálva)"],["parmezán",30,"30 g parmezán"],["tojás",100,"2 tojás"],["édesburgonya",700,"700 g édesburgonya"],["olívaolaj",15,"1 ek olaj"],["görögjoghurt0",150,"150 g görög joghurt"],["kecsap",40,"kecsap a gyerekeknek"],[F,0,"fokhagymapor, édes paprika, só"]],
p:["Melegítsd elő a sütőt 210 fokra. Vágd hasábokra az édesburgonyát, forgasd össze az olajjal és sóval, és tedd be sütni (30 perc).","Vágd falatnyi darabokra a csirkét.","Keverd össze a darált zabot, a parmezánt és a fűszereket. A gyerekek itt segíthetnek!","Forgasd a csirkét a felvert tojásba, majd a zabos keverékbe, és tedd sütőpapíros tepsire.","Süsd a krumpli mellett, félidőben megfordítva (18 perc).","Mártogatós: joghurt egy kis fokhagymával és sóval, a gyerekeknek kecsap."]});
r({id:"sonkas-rakott-teszta",c:"csalad",t:"Sajtos-sonkás rakott tészta",s:"A menzás kedvenc, csak sokkal jobb.",m:40,n:4,
i:[["penne",320,"320 g penne"],["pulykasonka",250,"250 g pulykasonka"],["tojás",150,"3 tojás"],["tejföl12",200,"200 g tejföl (12%)"],["túró",250,"250 g túró"],["mozzarellalight",125,"125 g light mozzarella"],["zöldborsó",150,"150 g zöldborsó"],[F,0,"só, bors, szerecsendió"]],
p:["Melegítsd elő a sütőt 200 fokra, és főzd ki a tésztát (10 perc).","Keverd össze a tojást, a tejfölt, a túrót és a fűszereket.","Keverd össze a tésztát a felkockázott sonkával, a borsóval és a tojásos keverékkel.","Öntsd tepsibe, szórd meg a mozzarellával, és süsd aranybarnára (20 perc)."]});
r({id:"husgomboc-gnocchival",c:"csalad",t:"Mini húsgombócok gnocchival",s:"Kis gombócok kis kezeknek, nagy adag a nagy embernek.",m:35,n:4,
i:[["marhadarált5",500,"500 g sovány darált marha"],["tojás",50,"1 tojás"],["parmezán",30,"30 g parmezán"],["pankó",30,"30 g zsemlemorzsa"],["gnocchi",800,"800 g gnocchi"],["passata",700,"700 g passata"],["mozzarellalight",100,"100 g light mozzarella"],["olívaolaj",10,"1 ek olaj"],[F,0,"bazsalikom, oregánó, fokhagyma, só"]],
p:["Gyúrd össze a húst a tojással, a parmezánnal, a morzsával és a sóval. Formázz belőle diónyi golyókat. Gyerekmunkának tökéletes!","Süsd meg a golyókat az olajon körbe (8 perc).","Öntsd rá a passatát, fűszerezd, és főzd fedő alatt (10 perc).","Közben főzd ki a gnocchit (2 perc), és forgasd bele a szószba.","Szórd meg tépett mozzarellával, és fedd le, amíg megolvad (2 perc)."]});
r({id:"csaladi-quesadilla",c:"csalad",t:"Csirkés-kukoricás quesadilla-háromszögek",s:"Kézzel ehető, nyúlik a sajt, mindenki szereti.",m:25,n:4,
i:[["csirkemell",500,"500 g csirkemell"],["tortilla",320,"8 tortilla"],["kukoricakonzerv",200,"1 doboz kukorica"],["cheddar",100,"100 g cheddar"],["mozzarellalight",100,"100 g light mozzarella"],["görögjoghurt0",150,"150 g görög joghurt"],["avokádó",120,"1 avokádó"],[F,0,"enyhe fűszer: kömény, édes paprika, só"]],
p:["Vágd apróra a csirkét, fűszerezd enyhén, és süsd meg (8 perc).","Keverd össze a kukoricával és a reszelt sajtokkal.","Tegyél a keverékből 4 tortillára, fedd be a többivel.","Süsd száraz serpenyőben oldalanként, amíg a sajt megolvad (2-3 perc), és vágd háromszögekre.","Tálald joghurttal és avokádóval. A felnőtteknek mehet mellé salsa."]});
r({id:"tepsis-csirkecomb-csalad",fsz:["nagymama"],c:"csalad",t:"Tepsis csirkecomb krumplival és répával",s:"Vasárnapi ebéd, amit a sütő főz meg helyetted.",m:55,n:4,
i:[["csirkecomb",900,"4 egész csirkecomb (bőr nélkül kb. 900 g hús)"],["krumpli",800,"800 g krumpli"],["répa",300,"4 sárgarépa"],["hagyma",100,"1 hagyma"],["olívaolaj",20,"1,5 ek olaj"],["görögjoghurt0",150,"150 g görög joghurt"],[F,0,"édes paprika, fokhagyma, rozmaring, só"]],
p:["Melegítsd elő a sütőt 200 fokra.","Vágd fel a krumplit, a répát és a hagymát, forgasd össze az olaj felével és a sóval egy nagy tepsiben.","Dörzsöld be a combokat a maradék olajjal és a fűszerekkel, és tedd a zöldségek tetejére.","Süsd, amíg a hús átsül és a krumpli ropogós (45 perc). Félidőben locsold meg a kisült lével.","Tálald joghurttal."]});
r({id:"hazi-halrudacska",c:"csalad",t:"Házi halrudacska krumplipürével",s:"Olyan, mint a bolti, csak ebben tényleg hal van.",m:35,n:4,
i:[["tőkehal",600,"600 g tőkehal filé"],["pankó",80,"80 g pankó"],["tojás",100,"2 tojás"],["liszt",30,"2 ek liszt"],["krumpli",800,"800 g krumpli"],["tej15",150,"150 ml tej"],["vaj",15,"15 g vaj"],["zöldborsó",300,"300 g zöldborsó"],["olívaolaj",10,"1 ek olaj"],[F,0,"citrom, só"]],
p:["Főzd puhára a krumplit sós vízben (18 perc).","Közben vágd a halat ujjnyi rudakra, sózd, és forgasd lisztbe, tojásba, majd pankóba.","Süsd airfryerben 200 fokon (10 perc), vagy sütőben, olajjal meglocsolva, 220 fokon (14 perc).","Főzd meg a borsót (4 perc).","Törd össze a krumplit a meleg tejjel és a vajjal. Tálald citromkarikával."]});
r({id:"enyhe-csirke-korma",fsz:["chili"],c:"csalad",t:"Enyhe csirkekorma",s:"Indiai curry gyerekszájra hangolva: krémes, kesudiós, nem csíp.",m:35,n:4,
i:[["csirkemell",700,"700 g csirkemell"],["basmati",280,"280 g basmati rizs"],["kókusztejlight",400,"400 ml light kókusztej"],["görögjoghurt0",200,"200 g görög joghurt"],["kesudió",40,"40 g kesudió"],["hagyma",150,"1 nagy hagyma"],["fokhagyma",9,"3 gerezd fokhagyma"],["olívaolaj",10,"1 ek olaj"],[F,0,"enyhe currypor, kurkuma, garam masala csipet, só"]],
p:["Tedd fel a rizst (12 perc).","Pirítsd meg a hagymát és a fokhagymát az olajon (6 perc), szórd rá a fűszereket (30 mp).","Add hozzá a kockára vágott csirkét, és kevergetve süsd (6 perc).","Öntsd fel a kókusztejjel, és főzd kis lángon (10 perc).","Botmixerrel pépesítsd a kesudiót egy kis szafttal, és a joghurttal együtt keverd vissza a curryhez. Melegítsd át, de ne forrald fel."],
tip:"A felnőtt adagba utólag keverj chilit vagy egy kanál currypasztát."});
r({id:"tortillapizza-est",c:"csalad",t:"Pizzaest tortillán",s:"Mindenki maga rakja meg a sajátját. Péntek esti hagyomány lehet belőle.",m:20,n:4,
i:[["teljeskiörlésűtortilla",240,"4 nagy tortilla"],["passata",200,"200 g passata"],["mozzarellalight",250,"250 g light mozzarella"],["pulykasonka",200,"200 g pulykasonka"],["csirkemell",200,"200 g csirkemell (sütve)"],["kukoricakonzerv",100,"100 g kukorica"],["paprika",100,"1 paprika"],["gomba",100,"100 g gomba"],[F,0,"oregánó"]],
p:["Melegítsd elő a sütőt 220 fokra. Süsd meg és szeleteld fel a csirkét (10 perc).","Tedd ki a feltéteket tálkákba, és mindenki rakja meg a saját tortilláját: passata, sajt, feltétek.","Süsd sütőpapíron, amíg a széle ropogós (8 perc)."]});
r({id:"konnyitett-rakott-krumpli",fsz:["gulyas"],c:"csalad",t:"Könnyített rakott krumpli",s:"A magyar klasszikus, fehérjével megpakolva.",m:60,n:4,
i:[["krumpli",1000,"1 kg krumpli"],["tojás",300,"6 tojás"],["pulykakolbasz",250,"250 g pulykakolbász"],["tejföl12",200,"200 g tejföl (12%)"],["görögjoghurt0",200,"200 g görög joghurt"],["mozzarellalight",80,"80 g light mozzarella"],[F,0,"só, bors, pirospaprika"]],
p:["Főzd meg a krumplit héjában (25 perc) és a tojásokat keményre (10 perc). Hűtsd le, hámozd meg, és karikázd fel.","Keverd össze a tejfölt a joghurttal és sóval.","Rétegezd egy kivajazott tálba: krumpli, tojás, kolbász, tejfölös keverék, majd ismételd. A tetejére krumpli és krém kerüljön.","Szórd meg sajttal és paprikával, és süsd 200 fokon aranybarnára (25 perc)."]});

/* ───────── A FŰSZERCSOMAG RECEPTJEI ───────── */
r({id:"feherjes-marhagulyas",c:"csalad",fam:1,fsz:["gulyas"],t:"Fehérjés marhagulyás",s:"A Gulyás Cuvée ezért született. Nagyi is büszke lenne.",m:90,n:4,
i:[["marhahátszín",700,"700 g marhalábszár vagy -lapocka (kockázva)"],["krumpli",500,"500 g krumpli"],["répa",200,"2 sárgarépa"],["hagyma",200,"2 hagyma"],["paprika",100,"1 paprika"],["paradicsom",100,"1 paradicsom"],["olívaolaj",15,"1 ek olaj"],["kenyér",160,"4 szelet kenyér"],[F,0,"2 ek Gulyás Cuvée Mesterkeverék, só"]],
p:["Párold üvegesre az apróra vágott hagymát az olajon (6 perc).","Húzd le a tűzről, és keverd bele a Gulyás Cuvée fűszerkeveréket. Így nem ég meg.","Add hozzá a húst, és pirítsd körbe (5 perc). Öntsd fel 1,5 liter vízzel, sózd, és főzd fedő alatt kis lángon (50 perc).","Tedd bele a felkockázott krumplit, répát, paprikát és paradicsomot, és főzd, amíg minden puha (25 perc).","Tálald friss kenyérrel. Másnap még jobb!"],
tip:"A Cuvée önmagában nem csíp erősen. Csípős paprikát csak a felnőttek tányérjára tegyél."});
r({id:"fokhagymas-csirkesteak",c:"csirke",fam:1,fsz:["fokhagymas"],t:"Extra fokhagymás csirkesteak",s:"Vámpírmentes övezet. A kollégák holnap tudni fogják, mit ettél.",m:25,n:2,
i:[["csirkemell",450,"2 nagy csirkemell"],["olívaolaj",10,"1 ek olaj"],["krumpli",500,"500 g újkrumpli"],["görögjoghurt0",150,"150 g görög joghurt"],["brokkoli",200,"200 g brokkoli"],[F,0,"1 ek Ínyenc extra fokhagymás fűszerkeverék, só, citrom"]],
p:["Főzd meg a félbevágott krumplit sós vízben (15 perc), a végén mellé a brokkolit (4 perc).","Klopfold egyenletesre a csirkét (itt a klopfolóvívás ideje!), és dörzsöld be a fokhagymás keverékkel és az olaj felével.","Süsd forró serpenyőben, közben ne mozgasd (oldalanként 5 perc). Utána pihentesd (3 perc).","Keverj a joghurtba egy csipet fokhagymás fűszert és citromlevet: kész a mártás.","Forgasd össze a krumplit a maradék olajjal és egy kis fűszerrel."]});
r({id:"pecsenye-steak",c:"gyros",fsz:["steak"],t:"Serpenyős steak édesburgonyával",s:"Vasárnap este, Koszi grillez. Akkor is, ha esik.",m:30,n:2,
i:[["marhahátszín",400,"2 szelet marhahátszín (400 g)"],["édesburgonya",500,"500 g édesburgonya"],["olívaolaj",15,"1 ek olaj"],["vaj",10,"10 g vaj"],["paprika",150,"1 paprika"],["görögjoghurt0",100,"100 g görög joghurt"],[F,0,"Pecsenye-grill-steak fűszerkeverék, rozmaring, fokhagyma"]],
p:["Vágd hasábokra az édesburgonyát, forgasd össze az olaj felével és egy kis steakfűszerrel, és süsd sütőben 210 fokon vagy airfryerben (25 perc).","Vedd ki a húst a hűtőből 20 perccel sütés előtt, és dörzsöld be bőven a steakfűszerrel.","Nagyon forró serpenyőben süsd oldalanként 2-3 percig, hogy közepesen átsült (medium) legyen (3 perc).","Az utolsó percben dobd mellé a vajat, a fokhagymát és a rozmaringot, és locsold vele a húst.","Pihentesd 5 percig, mielőtt felvágod! A paprikát csíkokra vágva pirítsd meg ugyanabban a serpenyőben, és tálald joghurttal."],
tip:"Pihentetés nélkül kifolyik a leve. Ez a nap legnehezebb 5 perce."});
r({id:"nagymama-grillcsirke",c:"csalad",fam:1,fsz:["nagymama"],t:"Nagymama grillcsirkéje tepsiben",s:"Ropogós, illatos, és az egész lakást belengi a vasárnapi ebéd illata.",m:60,n:4,
i:[["csirkecomb",1000,"1 kg csirkecomb és -szárny (bőr nélkül kb. 1 kg hús)"],["krumpli",800,"800 g krumpli"],["hagyma",150,"2 lila hagyma"],["paprika",150,"1 paprika"],["olívaolaj",20,"1,5 ek olaj"],["görögjoghurt0",150,"150 g görög joghurt"],[F,0,"2 ek Nagymama Grill fűszerkeverék, só"]],
p:["Melegítsd elő a sütőt 200 fokra.","Forgasd össze a csirkét az olaj felével és a Nagymama Grill fűszerrel. Ha van időd, hagyd állni 30 percig.","Vágd cikkekre a krumplit, a hagymát és a paprikát, forgasd össze a maradék olajjal, sóval és egy kevés fűszerrel.","Tedd a zöldségeket tepsibe, rájuk a csirkét, és süsd aranybarnára (45 perc). Félidőben fordítsd meg.","Tálald joghurttal."]});

/* ───────── HETI ÚJ RECEPTEK (2026-12-21-től hétfőnként 3) ───────── */
r({w:1,id:"karacsonyi-pulykatekercs",fam:1,fsz:["nagymama"],c:"csirke",t:"Ünnepi pulykatekercs spenóttal",s:"Ünnepi fogás, ami nem borítja a bulkot. Na jó, csak egy kicsit.",m:45,n:3,
i:[["pulykamell",600,"600 g pulykamell egyben"],["spenót",100,"100 g spenót"],["feta",60,"60 g feta"],["fokhagyma",6,"2 gerezd fokhagyma"],["édesburgonya",500,"500 g édesburgonya"],["olívaolaj",15,"1 ek olaj"],[F,0,"kakukkfű, rozmaring, só, bors, konyhai zsineg"]],
p:["Melegítsd elő a sütőt 200 fokra.","Vágd fel a pulykamellet hosszában, és nyisd ki, mint egy könyvet. Klopfold egyenletes vastagságúra. Itt jön a klopfolóvívás!","Szórd meg spenóttal, morzsolt fetával és fokhagymával, tekerd fel, és kösd át zsineggel.","Kend be olajjal és fűszerekkel, tedd tepsibe a cikkekre vágott édesburgonyával.","Süsd, amíg a hús átsül (35 perc). Pihentesd (5 perc), és szeleteld fel."]});
r({w:1,id:"mezeskalacs-zabkasa",rg:1,c:"edes",t:"Mézeskalácsos fehérjezabkása",s:"Advent egy tálban.",m:10,n:1,
i:[["zabpehely",50,"50 g zabpehely"],["tej15",200,"200 ml tej"],["fehérjepor",25,"25 g vaníliás fehérjepor"],["méz",10,"2 tk méz"],["görögjoghurt0",60,"60 g görög joghurt"],[F,0,"mézeskalács-fűszerkeverék (fahéj, gyömbér, szegfűszeg)"]],
p:["Főzd a zabot a tejjel és a fűszerrel, kevergetve (5 perc).","Húzd le a tűzről, és csak utána keverd bele a fehérjeport, mert forrón csomós lesz.","Tálald joghurttal és mézzel."]});
r({w:1,id:"garnelas-rizsteszta",fsz:["chili"],c:"tenger",t:"Garnélás pad thai",s:"Thai utcai étel. A wok a súlyzód.",m:25,n:2,
i:[["garnéla",250,"250 g garnéla"],["tojás",100,"2 tojás"],["rizs",140,"140 g rizstészta"],["mogyoró",20,"20 g földimogyoró"],["szójaszósz",30,"2 ek szójaszósz"],["lime",30,"1/2 lime"],["méz",10,"2 tk méz"],["olívaolaj",10,"1 ek olaj"],[F,0,"újhagyma, chili, csíra"]],
p:["Áztasd be a rizstésztát forró vízbe (8 perc), majd szűrd le.","Keverd ki a szószt: szójaszósz, lime, méz.","Süsd meg a garnélát forró olajon (3 perc), told a serpenyő szélére, és mellette süsd meg rántottának a felvert tojást.","Add hozzá a tésztát és a szószt, forgasd össze (2 perc).","Szórd meg mogyoróval, újhagymával, csírával."]});

r({w:2,id:"csirkes-ramen",fsz:["chili"],c:"csirke",t:"15 perces csirkés ramen",s:"Kollégiumi kaja, felnőtt kiadásban.",m:15,n:2,
i:[["csirkemell",300,"300 g csirkemell"],["spagetti",120,"120 g ramentészta"],["tojás",100,"2 tojás"],["alaplé",800,"800 ml csirkealaplé"],["szójaszósz",30,"2 ek szójaszósz"],["spenót",60,"1 marék spenót"],["gomba",100,"100 g gomba"],["gyömbér",5,"gyömbér"],[F,0,"újhagyma, chili, szezám"]],
p:["Főzd a tojásokat lágyra (6 perc), majd tedd őket hideg vízbe.","Forrald fel az alaplevet a szójaszósszal és a gyömbérrel, főzd benne a vékonyra szelt csirkét és a gombát (6 perc).","Add hozzá a tésztát (3 perc), a végén a spenótot.","Tálald félbevágott tojással, újhagymával."]});
r({w:2,id:"airfryer-chicken-wings",fsz:["steak","chili"],c:"csirke",t:"Mézes-chilis csirkeszárny",s:"Meccsnézős kaja. Gól! Hajrá, Lilák!",m:30,n:2,
i:[["csirkecomb",600,"600 g csirkeszárny vagy alsócomb"],["méz",20,"1 ek méz"],["sriracha",20,"1 ek sriracha"],["szójaszósz",15,"1 ek szójaszósz"],["görögjoghurt0",100,"100 g görög joghurt"],[F,0,"fokhagymapor, füstölt paprika, só"]],
p:["Fűszerezd a csirkét sóval, fokhagymaporral és paprikával.","Süsd airfryerben 200 fokon, félidőben megforgatva (22 perc).","Keverd össze a mézet, a srirachát és a szójaszószt, forgasd bele a forró csirkét.","Mártogatós: joghurt, fokhagyma, snidling."]});
r({w:2,id:"tiramisu-pohar",c:"edes",t:"Fehérjés tiramisu pohárban",s:"Olasz desszert, ami nem cheat meal. Na jó, csak egy kicsit.",m:10,n:2,
i:[["skyr",250,"250 g skyr"],["krémsajtlight",80,"80 g light krémsajt"],["fehérjepor",20,"20 g vaníliás fehérjepor"],["zabkeksz",40,"4 db keksz vagy babapiskóta"],["kakaópor",5,"kakaó a tetejére"],["méz",10,"2 tk méz"],[F,0,"1 csésze erős kávé"]],
p:["Keverd simára a skyrt, a krémsajtot, a fehérjeport és a mézet.","Mártsd a kekszet gyorsan a kávéba, és tedd a poharak aljára.","Rétegezd: krém, keksz, krém. Szórd meg kakaóval, hűtsd (30 perc)."]});

r({w:3,id:"chili-con-carne",fsz:["gulyas","chili"],c:"gyros",t:"Chili con carne",s:"Egy lábas, három napra elég, mindennap jobb.",m:45,n:4,
i:[["marhadarált5",500,"500 g sovány darált marha"],["vörösbabkonzerv",400,"2 doboz vörösbab"],["hámozottparadicsom",400,"1 doboz paradicsom"],["kukoricakonzerv",150,"1 kis doboz kukorica"],["hagyma",150,"1 nagy hagyma"],["paprika",150,"1 paprika"],["étcsoki",10,"10 g étcsoki (titkos összetevő)"],["rizs",200,"200 g rizs (szárazon)"],[F,0,"kömény, chili, füstölt paprika, oregánó, só"]],
p:["Pirítsd meg a hagymát és a paprikát (5 perc).","Add hozzá a húst, és süsd morzsásra (6 perc), szórd rá a fűszereket.","Öntsd hozzá a paradicsomot, a babot, a kukoricát és a csokit, főzd kis lángon (25 perc).","Tálald rizzsel és egy kanál joghurttal."]});
r({w:3,id:"tonhalas-tojasrantotta-wrap",rg:1,fsz:["chili"],c:"tenger",t:"Reggeli tonhalas wrap",s:"Reggeli, amivel 40 g fehérjével indul a nap.",m:10,n:1,
i:[["teljeskiörlésűtortilla",60,"1 nagy tortilla"],["tojás",100,"2 tojás"],["tonhalkonzerv",80,"1/2 doboz tonhal"],["spenót",30,"1 marék spenót"],["cottage",50,"50 g cottage cheese"],[F,0,"só, bors, chili"]],
p:["Süsd meg a tojásokat rántottának a spenóttal (3 perc).","Keverd hozzá a tonhalat és a cottage cheese-t.","Tekerd tortillába, és pirítsd meg száraz serpenyőben (1 perc)."]});
r({w:3,id:"palak-csirke",c:"indiai",t:"Spenótos csirke curry (palak)",s:"Popeye indiai nyaralása.",m:30,n:2,
i:[["csirkemell",400,"400 g csirkemell"],["spenót",300,"300 g spenót"],["hagyma",100,"1 hagyma"],["görögjoghurt0",100,"100 g görög joghurt"],["fokhagyma",9,"3 gerezd fokhagyma"],["gyömbér",10,"gyömbér"],["olívaolaj",10,"1 ek olaj"],["basmati",120,"120 g basmati"],[F,0,"garam masala, kömény, kurkuma, só"]],
p:["Tedd fel a rizst (12 perc).","Párold meg a spenótot, majd turmixold pürére (3 perc).","Pirítsd meg a hagymát, a fokhagymát és a gyömbért (5 perc), add hozzá a fűszereket és a csirkét (6 perc).","Keverd bele a spenótpürét, főzd (5 perc), a végén a joghurtot."]});

r({w:4,id:"lazacos-teszta",fam:1,c:"teszta",t:"Krémes lazacos tészta",s:"Pénteki randevú önmagaddal.",m:20,n:2,
i:[["penne",160,"160 g tészta"],["lazac",250,"250 g lazac"],["főzőtejszín",100,"100 ml főzőtejszín"],["spenót",80,"2 marék spenót"],["citrom",20,"citromhéj és -lé"],["parmezán",15,"15 g parmezán"],[F,0,"kapor, bors, só"]],
p:["Főzd ki a tésztát (11 perc).","Süsd meg a kockára vágott lazacot (4 perc).","Öntsd rá a tejszínt, add hozzá a spenótot és a citromot (2 perc).","Keverd bele a tésztát, szórd meg parmezánnal és kaporral."]});
r({w:4,id:"bbq-pulled-chicken",fam:1,fsz:["steak"],c:"csirke",t:"Tépett BBQ-csirkés burger",s:"Texasi grillparti, serpenyőben.",m:30,n:2,
i:[["csirkecomb",400,"400 g filézett csirkecomb"],["kecsap",40,"3 ek kecsap"],["méz",10,"2 tk méz"],["kenyér",140,"2 teljes kiőrlésű zsemle"],["saláta",80,"káposztasaláta: káposzta, répa"],["görögjoghurt0",60,"60 g görög joghurt"],[F,0,"füstölt paprika, fokhagymapor, mustár, ecet, só"]],
p:["Fűszerezd a csirkét, és párold kevés vízzel fedő alatt (20 perc).","Tépd szét két villával, keverd bele a kecsapot, a mézet, a mustárt és egy csepp ecetet (3 perc).","Káposztasaláta: a reszelt káposztát és répát keverd össze joghurttal és sóval.","Töltsd a zsemlébe."]});
r({w:4,id:"banana-bread",fam:1,c:"edes",t:"Fehérjés banánkenyér",s:"A legjobb dolog, ami túlérett banánnal történhet.",m:50,n:8,
i:[["banán",360,"3 túlérett banán"],["zabliszt",150,"150 g zabliszt"],["fehérjepor",60,"60 g vaníliás fehérjepor"],["tojás",100,"2 tojás"],["görögjoghurt0",150,"150 g görög joghurt"],["sütőpor",8,"2 tk sütőpor"],["mogyoró",30,"30 g dió vagy mogyoró"],[F,0,"fahéj, csipet só"]],
p:["Melegítsd elő a sütőt 175 fokra, béleld ki a formát.","Törd össze a banánt, keverd hozzá a tojást és a joghurtot.","Add hozzá a száraz hozzávalókat, keverd össze, öntsd a formába, szórd meg dióval.","Süsd, amíg a beleszúrt tű tisztán jön ki (40 perc)."]});

r({w:5,id:"shakshuka",rg:1,fsz:["gulyas","chili"],c:"gyros",t:"Fetás shakshuka",s:"Reggeli, ebéd, vacsora. Bármikor jó.",m:25,n:2,
i:[["tojás",250,"5 tojás"],["hámozottparadicsom",400,"1 doboz paradicsom"],["paprika",150,"1 paprika"],["hagyma",80,"1 hagyma"],["feta",60,"60 g feta"],["kenyér",100,"2 szelet kenyér"],["olívaolaj",10,"1 ek olaj"],[F,0,"kömény, paprika, chili, petrezselyem"]],
p:["Pirítsd meg a hagymát és a paprikát (5 perc), add hozzá a fűszereket.","Öntsd rá a paradicsomot, főzd sűrűre (8 perc).","Nyomj mélyedéseket a szószba, üsd beléjük a tojásokat, és fedd le (6 perc).","Szórd meg fetával és petrezselyemmel, tálald kenyérrel."]});
r({w:5,id:"csirkes-gnocchi-leves",fam:1,c:"teszta",t:"Krémes csirkés gnocchileves",s:"Hideg téli estékre. Ölelés kanállal.",m:30,n:3,
i:[["csirkemell",400,"400 g csirkemell"],["gnocchi",400,"400 g gnocchi"],["alaplé",800,"800 ml alaplé"],["főzőtejszín",100,"100 ml főzőtejszín"],["répa",100,"1 répa"],["hagyma",80,"1 hagyma"],["spenót",80,"2 marék spenót"],[F,0,"kakukkfű, fokhagyma, só, bors"]],
p:["Pirítsd meg a hagymát és a kockára vágott répát (5 perc).","Öntsd fel az alaplével, tedd bele a csirkét egészben, főzd (15 perc).","Vedd ki a csirkét, tépd szét, és tedd vissza a gnocchival együtt (3 perc).","Keverd bele a tejszínt és a spenótot."]});
r({w:5,id:"tandoori-lazac",c:"indiai",t:"Tandoori lazac",s:"Indiai fűszer, északi hal. Fúzió!",m:20,n:2,
i:[["lazac",300,"2 szelet lazac"],["görögjoghurt0",150,"150 g görög joghurt"],["tandoorifűszer",10,"1 ek tandoorifűszer"],["basmati",120,"120 g basmati"],["uborka",100,"1/3 uborka"],["citrom",20,"citrom"]],
p:["Kend be a lazacot 50 g joghurt és a fűszer keverékével.","Süsd 220 fokon (12 perc). Közben főzd meg a rizst.","Raita: joghurt, reszelt uborka, só, menta."]});

r({w:6,id:"marhas-burrito",fsz:["steak"],c:"gyros",t:"Marhás burrito",s:"Egy kézzel is ehető, a másikkal edzhetsz.",m:25,n:2,
i:[["marhadarált5",300,"300 g sovány darált marha"],["teljeskiörlésűtortilla",120,"2 nagy tortilla"],["rizs",80,"80 g rizs (szárazon)"],["vörösbabkonzerv",120,"120 g vörösbab"],["cheddar",30,"30 g cheddar"],["salsa",60,"salsa"],["görögjoghurt0",60,"60 g görög joghurt"],[F,0,"tacofűszer"]],
p:["Főzd meg a rizst (12 perc).","Süsd meg a húst a fűszerrel (8 perc), add hozzá a babot.","Töltsd a tortillába: rizs, hús, sajt, salsa, joghurt. Tekerd fel szorosan.","Pirítsd meg a serpenyőben, a záró oldalával lefelé (2 perc)."]});
r({w:6,id:"tonhalas-teszta-salata",c:"tenger",t:"Tonhalas tésztasaláta",s:"Másnapi ebéd dobozban, irodai irigység garantálva.",m:15,n:2,
i:[["penne",140,"140 g tészta"],["tonhalkonzerv",240,"2 doboz tonhal"],["kukoricakonzerv",100,"100 g kukorica"],["koktélparadicsom",150,"150 g koktélparadicsom"],["görögjoghurt0",100,"100 g görög joghurt"],["lilahagyma",40,"1/4 lila hagyma"],[F,0,"mustár, citrom, só, bors"]],
p:["Főzd ki a tésztát, és hűtsd le (11 perc).","Keverd össze a joghurtot egy kis mustárral, citrommal, sóval.","Forgasd össze mindennel. Hűtőben 2 napig eláll."]});
r({w:6,id:"proteinfagyi",c:"edes",t:"Banános fehérjefagyi",s:"Egyetlen hozzávalóból készülő varázslat, plusz fehérje.",m:5,n:1,
i:[["banán",180,"1,5 fagyasztott banán"],["fehérjepor",25,"25 g fehérjepor"],["tej15",40,"40 ml tej"],["mogyoróvaj",10,"2 tk mogyoróvaj"]],
p:["Turmixold össze a fagyasztott banánt, a fehérjeport és a tejet, amíg krémes (2 perc).","Tegyél a tetejére mogyoróvajat, és azonnal edd meg!"]});

r({w:7,id:"thai-csirke-curry",c:"csirke",t:"Zöld thai csirkecurry",s:"Bangkok illata a konyhában.",m:25,n:2,
i:[["csirkemell",400,"400 g csirkemell"],["kókusztejlight",250,"250 ml light kókusztej"],["currypaszta",30,"1,5 ek zöld currypaszta"],["paprika",100,"1 paprika"],["brokkoli",150,"150 g brokkoli"],["basmati",140,"140 g jázmin vagy basmati rizs"],["lime",15,"lime"]],
p:["Tedd fel a rizst (12 perc).","Pirítsd meg a currypasztát (1 perc), öntsd fel a kókusztejjel.","Add hozzá a csirkét és a zöldségeket, főzd (10 perc).","Facsarj rá lime-levet."]});
r({w:7,id:"cottage-pancake",rg:1,fam:1,c:"edes",t:"Túrós amerikai palacsinta",s:"Pihe-puha, és 30 g fehérje egy tányéron.",m:15,n:1,
i:[["túró",150,"150 g túró"],["tojás",100,"2 tojás"],["zabliszt",40,"40 g zabliszt"],["sütőpor",3,"1/2 tk sütőpor"],["bogyós",80,"gyümölcs"],["juharszirup",10,"juharszirup"]],
p:["Turmixold össze a túrót, a tojást, a zablisztet és a sütőport.","Süss belőle kis palacsintákat (oldalanként 2 perc).","Tálald gyümölccsel és sziruppal."]});
r({w:7,id:"garnelas-rizs",fam:1,c:"tenger",t:"Garnélás sült rizs",s:"A maradék rizs legjobb barátja.",m:15,n:2,
i:[["garnéla",250,"250 g garnéla"],["rizs",140,"140 g rizs (előző napi, főtt állapotban kb. 400 g)"],["tojás",100,"2 tojás"],["zöldborsó",100,"100 g borsó"],["répa",80,"1 répa"],["szójaszósz",30,"2 ek szójaszósz"],["szezámolaj",10,"2 tk szezámolaj"]],
p:["Hevítsd a szezámolajat, süsd meg a garnélát (3 perc), vedd ki.","Süsd meg a zöldségeket (3 perc), told félre, üsd mellé a tojásokat, és keverd rántottává.","Add hozzá a rizst és a szójaszószt, süsd nagy lángon (4 perc), tedd vissza a garnélát."]});

r({w:8,id:"svedgolyo",fam:1,fsz:["steak"],c:"teszta",t:"Svéd húsgolyó krumplipürével",s:"Bútorbolti klasszikus, csavarhúzó nélkül.",m:35,n:2,
i:[["marhadarált5",350,"350 g sovány darált marha"],["tojás",50,"1 tojás"],["pankó",20,"20 g zsemlemorzsa"],["krumpli",500,"500 g krumpli"],["tej15",100,"100 ml tej"],["főzőtejszín",80,"80 ml főzőtejszín"],["alaplé",200,"200 ml alaplé"],["bogyós",40,"áfonyalekvár (ha van)"],[F,0,"szerecsendió, szegfűbors, só"]],
p:["Főzd puhára a krumplit (18 perc), törd össze a tejjel.","Gyúrd össze a húst a tojással, a morzsával és a fűszerekkel, formázz kis golyókat.","Süsd meg őket (8 perc), öntsd fel alaplével és tejszínnel, főzd sűrűre (5 perc).","Tálald pürével és egy kevés áfonyalekvárral."]});
r({w:8,id:"csirke-saltimbocca",fam:1,c:"csirke",t:"Csirke saltimbocca",s:"A neve olaszul azt jelenti: „beugrik a szájba”. Igazuk van.",m:20,n:2,
i:[["csirkemell",400,"2 csirkemell"],["pulykasonka",60,"4 szelet sonka"],["vaj",10,"10 g vaj"],["citrom",20,"citrom"],["orzo",120,"120 g orzo"],["spenót",100,"100 g spenót"],[F,0,"zsálya, só, bors"]],
p:["Főzd ki az orzót (10 perc).","Klopfold vékonyra a csirkét, tegyél rá zsályát és sonkát.","Süsd a sonkás oldalával kezdve (oldalanként 3 perc).","Ugyanabban a serpenyőben olvaszd fel a vajat, facsard bele a citromot, és locsold meg vele a húst. A spenótot egy percre dobd a serpenyőbe, és tálald mellé."]});
r({w:8,id:"csokis-chia-puding",rg:1,c:"edes",t:"Csokis fehérjepuding",s:"Este elkészül, reggel már te is.",m:5,n:1,
i:[["skyr",150,"150 g skyr"],["tej15",100,"100 ml tej"],["fehérjepor",20,"20 g csokis fehérjepor"],["zabpehely",20,"20 g zabpehely"],["kakaópor",5,"1 tk kakaó"],["bogyós",60,"gyümölcs"]],
p:["Keverd össze mindent egy üvegben.","Tedd a hűtőbe éjszakára (legalább 4 óra), reggel gyümölccsel edd."]});

window.RECIPES=R;
})();
