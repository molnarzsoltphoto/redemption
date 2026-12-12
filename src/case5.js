// ===== 5. ÜGY: APADÁS =====
CASES.c5 = {
id:"c5", num:"5. ügy ·", title:"Apadás", tagline:"Július. Hőség, a Duna visszahúzódik, és a mederben ott áll egy autó, ami 2006 óta vár. Bence nem jött be dolgozni.",
date:[2027,6,12], par:4, variants:["a","b","c","d"],
order:["lengyel","major","erzsebet","bokszos"],
start:{t:420, loc:"otthon"},
onStart:function(S,A){S.f.bence_eltunt=1;S.alc=5;S.fat=25;S.crave=40;A.addEv("bence_sms")},
intro:function(S,A){
  let t="<p>Hétfő, július 12., 07:00. Harmincnyolc fok lesz. A Duna hetek óta apad, a rakparton látszanak a mederkövek, a hídpillérek alján a régi vízszint csíkjai, mint évgyűrűk.</p>";
  t+="<p>A telefonodon egy üzenet vasárnap 21:47-ről, Bencétől: <i>„Megtaláltam, ki hívta utoljára Lengyel Ildikót 2006-ban. Holnap elmondom. Ne haragudj, hogy nélküled kezdtem.”</i> Nem válaszoltál rá. Aludtál.</p>";
  t+="<p>Dr. Szép Viktória hív: „Az Újpesti-öbölben, az apadó vízben csütörtökön előkerült egy autó, benne csontok. Bence vitte, a saját kérésére. Ma reggel nem jött be. A telefonja ki van kapcsolva.” Csend. „Ez nem Bence, Mátrai. Bence soha nem késik.”</p>";
  if(S.f.kata_vad)t+="<p>Kata áprilisban felmondott. Azóta egy biztonsági cégnél dolgozik. Nem hívtad fel. Ő sem téged.</p>";
  if(S.f.aa_beszed)t+="<p>Négy hónapja nem ittál. Minden reggel számolod. Ma reggel is.</p>";
  if(S.f.lili_marad)t+="<p>Lili a szomszéd szobában alszik. A zongora mellett a hűtő, a hűtőben már nincs pálinka.</p>";
  return t;
},

suspects:{
 lengyel:{name:"Lengyel Tamás", short:"Lengyel", reveal:["met_lengyel","lengyel_feltekeny"]},
 major:{name:"Major Gábor", short:"Major", reveal:["met_major","major_viszony"]},
 bokszos:{name:"Szikszai „Bokszos” Imre", short:"Imre", reveal:["bokszos_gyanu"]},
 erzsebet:{name:"Majorné Erzsébet", short:"Majorné", reveal:["met_erzsebet"]}
},
victims:[
 {id:"v1", n:"Lengyel Ildikó", s:"Lengyel I.", d:"31 éves · eltűnt 2006. július 14-én, az autója a mederben"},
 {id:"v2", n:"Tóth Bence", s:"Bence", d:{$v:{b:"nyomozó · Budakeszi, a présház padlásán",c:"nyomozó · Budakeszi, a présház padlásán",d:"nyomozó · Kőbánya, a bontó konténerében",def:"nyomozó · Királyerdő, a kunyhóban"}}, known:"bence_halott"}
],
solution:{v1:{$v:{a:"bokszos",b:"major",c:"erzsebet",d:"lengyel"}}, v2:{$v:{a:"bokszos",b:"major",c:"major",d:"lengyel"}}},
over:function(S){return!!S.verd.v1&&(S.f.bence_mentve?true:(S.f.bence_halott?!!S.verd.v2:false))},
onVerdict:function(S,s,vids){vids.forEach(v=>S.f["verd_"+v]=S.t);if(S.verd.v1&&(S.verd.v2||S.f.bence_mentve))S.f.verd_all=S.t;const vv=S.variant||"a",K={a:"bokszos",b:"major",c:"major",d:"lengyel"}[vv];if(s===K){S.f.rejt_vad=S.t;S.f.bokszos_kert=S.t}if(s==="bokszos"&&vv==="a")S.f.bokszos_vad=S.t},
bossLine:"„Hozzon nevet és bizonyítékot, főhadnagy. És hozza vissza Bencét.”",

ev:{
 bence_sms:{n:"Bence utolsó üzenete", d:"Vasárnap 21:47: „Megtaláltam, ki hívta utoljára Lengyel Ildikót 2006-ban. Holnap elmondom. Ne haragudj, hogy nélküled kezdtem.”"},
 // 2006
 ildiko_test:{v:"v1", n:"Csontok az autóban", d:"Egy 2006-os Opel Astra a mederben, a vezetőülésen egy nő csontjai. A ruhák maradványai, egy karóra, megállt 0:52-kor."},
 kezifek:{v:"v1", n:"Kiengedett kézifék", d:"A kézifék kiengedve, a sebességváltó üresben. Az autó nem a vízbe hajtott: a vízbe tolták."},
 klubgyuru:{v:"v1", n:{$v:{d:"Kulcstartó a lábtérben",def:"Gyűrű a lábtérben"}}, d:{$v:{b:"Az utasoldali lábtérben, az iszap alatt egy férfi pecsétgyűrű, arany, MG monogrammal.",c:"Az utasoldali lábtérben, az iszap alatt egy vékony női jegygyűrű. Belül gravírozva: „G. & E. 1979”.",d:"Az utasoldali lábtérben, az iszap alatt egy rozsdás fém kulcstartó: „Lengyel Autómentő, éjjel-nappal”. Rajta egy kulcs.",def:"Az utasoldali lábtérben, az iszap alatt egy férfi pecsétgyűrű: „Csepeli Vasas, 1998, bajnok”."}}},
 ildiko_taska:{v:"v1", n:"Ildikó táskája", d:"A hátsó ülésen egy táska, benne egy Nokia, egy rúzs és egy vízben szétmállott fénykép két emberről egy bokszmeccs lelátóján."},
 oklos_ut:{v:"v1", n:"Ütés és esés", d:{$v:{b:"A bal járomcsont törése: erős ütés, a csonton egy gyűrű peremének nyomával. Utána a koponyaalap törése, éles peremre zuhanástól. Az ütés nem ölt. Az esés igen.",c:"A bal halántékon nehéz, tompa tárgy ütése, nem túl erős. Utána a koponyaalap törése, éles peremre zuhanástól. Az ütés nem ölt. Az esés igen.",def:"A bal járomcsont törése: ököl erejű, nagyon erős ütés. Utána a koponyaalap törése, éles peremre zuhanástól. Az ütés nem ölt. Az esés igen."}}},
 lengyel_feltekeny:{v:"v1", n:"A féltékeny férj", d:"Lengyel Tamás 2006-ban többször megfenyegette a tőle különváltan élő feleségét. Két feljelentés.", sup:[["lengyel","I","v1"]]},
 lengyel_nincs_alibi:{v:"v1", n:"Lengyelnek nem volt alibije", d:"A 2006-os akta szerint Lengyel azt állította, otthon aludt, egyedül. Senki nem igazolta.", sup:[["lengyel","A","v1"]]},
 lengyel_vontato:{v:"v1", n:"A vontató", d:"Lengyel 2006-ban autómentő-sofőr volt. Tudta, hogyan kell egy autót a vízbe juttatni.", sup:[["lengyel","M","v1"]]},
 lengyel_korhaz:{v:"v1", var:["a","b","c"], n:"Lengyel a kórházban", d:"2006. július 14-én 21:30-tól Lengyel Tamás a Szent László kórházban feküdt, sürgősségi vakbélműtét után. Kórházi napló igazolja.", clears:["lengyel","*"]},
 major_viszony:{v:"v1", n:"Major és Ildikó", d:"Major Gábor, Ildikó nős főnöke, fél éve viszonyt folytatott vele. Ildikó aznap este azt mondta neki, hogy döntött.", sup:[["major","I","v1"]]},
 major_hivas:{v:"v1", n:"Major hívása 22:30-kor", d:"Major 2006. július 14-én 22:30-kor felhívta Ildikót. Négy percig beszéltek.", sup:[["major","A","v1"]]},
 ildiko_szakit:{v:"v1", n:"Aznap este szakítani akart", d:"Ildikó aznap este azt mondta Majornak: „Ma este megmondom Imrének, hogy vége. Utána hozzád jövök.”"},
 denes_alibi_2006:{v:"v1", n:"Az alibi, amit te adtál", d:"A 2006-os aktában: „Szikszai Imre alibijét Mátrai Dénes r. járőr igazolta: egész éjjel együtt voltak a Hordóban.” A te aláírásod."},
 apa_megjegyzes:{v:"v1", n:"Apád ceruzás megjegyzése", d:"Az akta margóján apád írásával: „Dénes részeg volt. Imre nem. Nem kérdezek tovább. – M. Gy.”"},
 utolso_hivas_2006:{v:"v1", n:"Ildikó utolsó hívása", d:"2006. július 14., 23:41: Lengyel Ildikó utolsó hívása a 06-30-…-4417-es számra, két perc."},
 szam_imre:{n:"A szám tulajdonosa", d:"A 06-30-…-4417-es szám 2006-ban és ma is Szikszai Imréé."},
 alibi_hamis:{v:"v1", var:"a", n:"Imre elment éjjel", d:"Laci szerint 2006. július 14-én Dénes egykor bealudt a pultnál. Imre tizenegy után elment, és hajnalban jött vissza, csuromvizes cipőben.", sup:[["bokszos","A","v1"]]},
 bajnok1998:{n:"Az 1998-as bajnokcsapat", d:"A Vasas falán bekeretezett fotó: az 1998-as bajnokcsapat, mindegyikük ujján ugyanaz a pecsétgyűrű. Középen Szikszai Imre, nehézsúly."},
 bokszos_ildiko:{v:"v1", n:"Imre és Ildikó", d:"Imre anyja szerint 2006-ban Imre egy Ildikó nevű nővel járt, és el akarta venni. Aztán a nő eltűnt, és Imre azóta nem nősült meg.", sup:[["bokszos","I","v1"]]},
 bokszos_vallomas:{v:"v1", var:"a", n:"Imre vallomása", d:"„Megmondta, hogy elmegy. Megütöttem. Egyszer. Elesett, a rakpart peremén. Nem mozdult többet.”", sup:[["bokszos","I","v1"],["bokszos","A","v1"]]},
 // Bence
 bence_jegyzet:{n:"Bence jegyzetfüzete", d:"Bence asztalán a füzete, benne a 2006-os ügy jegyzetei."},
 bence_terv:{n:"„Vasárnap este a Vasasnál”", d:"Bence jegyzete: „Vasárnap este a Vasasnál találkozom vele. Négyszemközt. Dénest nem akarom belekeverni, a barátja.”"},
 bence_kartya:{v:"v2", var:"a", n:"Bence igazolványa", d:"Bence rendőrigazolványa a régi bokszterem ringje alatt, egy beszáradt vércsepp mellett.", sup:[["bokszos","A","v2"]]},
 bence_cella:{n:"Bence telefonja", d:{$v:{b:"Bence telefonja vasárnap 22:10-kor Csepelen, a Vasasnál, 23:05-kor Budakeszin jelentkezett. Utána nem.",c:"Bence telefonja vasárnap 22:10-kor Csepelen, a Vasasnál, 23:05-kor Budakeszin jelentkezett. Utána nem.",d:"Bence telefonja vasárnap 22:10-kor Csepelen, a Vasasnál, 23:20-kor Kőbányán, a vasút mentén jelentkezett. Utána nem.",def:"Bence telefonjának utolsó jelzése vasárnap 22:10-kor, Csepel, a Vasas sporttelep cellája."}}, sup:{$v:{b:[["major","A","v2"]],c:[["major","A","v2"]],d:[["lengyel","A","v2"]],def:[]}}},
 kerti_kulcs:{var:"a", n:"A kulcsostábla", d:"A bokszterem irodájában a kulcsostáblán egy felirat: „Szikszai – kiskert, Királyerdő, 47-es parcella”."},
 bence_test:{v:"v2", n:"Bence holtteste", d:{$v:{b:"Bence a présház padlásán, összekötözött kézzel. A padlásfeljáró kívülről lakatolva. A hőség ölte meg.",c:"Bence a présház padlásán, összekötözött kézzel. A padlásfeljáró kívülről lakatolva. A hőség ölte meg.",d:"Bence egy tengeri konténerben, összekötözött kézzel. Az ajtó kívülről lakatolva. A hőség ölte meg.",def:"Bence a kunyhó betonpadlóján, összekötözött kézzel. A kunyhó ajtaja kívülről lakatolva. A hőség ölte meg."}}},
 kunyho_lakat:{v:"v2", n:"Lakat kívülről", d:{$v:{b:"A présház padlásfeljáróján kívülről új lakat. Fent víz, egy üveg bor, ablak nincs, csak a cserép. Harmincnyolc fok kint, ötvenkettő a padláson.",c:"A présház padlásfeljáróján kívülről új lakat. Fent víz, egy üveg bor, ablak nincs, csak a cserép. Harmincnyolc fok kint, ötvenkettő a padláson.",d:"A tengeri konténer ajtaján kívülről új lakat. Bent víz, ablak nincs, a fémfal égeti a kezet. Harmincnyolc fok kint, hatvan bent.",def:"A kiskerti kunyhó ajtaján kívülről új lakat. Bent víz, élelem, ablak nincs. Harmincnyolc fok kint, ötvenegy bent."}}, sup:{$v:{b:[["major","M","v2"]],c:[["major","M","v2"]],d:[["lengyel","M","v2"]],def:[["bokszos","M","v2"]]}}},
 bence_tudta:{v:"v2", n:"Bence tudta, ki volt", d:{$v:{b:"Bence a Vasasnál megtudta, hová indult Ildikó azon az éjjelen, és még aznap este kiment Budakeszire, egyedül.",c:"Bence a Vasasnál megtudta, hová indult Ildikó azon az éjjelen, és még aznap este kiment Budakeszire, egyedül.",d:"Bence a Vasasnál megtudta, ki állt Ildikó kocsija mellett azon az éjjelen, és még aznap este kiment a bontóba, egyedül.",def:"Bence megtalálta Ildikó utolsó hívását, és vasárnap négyszemközt akart beszélni a szám tulajdonosával."}}, sup:{$v:{b:[["major","I","v2"]],c:[["major","I","v2"]],d:[["lengyel","I","v2"]],def:[["bokszos","I","v2"]]}}},
 bence_vallomas:{v:"v1", n:"Bence elmondja", d:{$v:{b:"„Major. A teraszon bort töltött nekem, és utána semmi. Fent azt mondta, nem akar bántani, csak időt akar, amíg eltünteti, ami huszonegy éve megmaradt.”",c:"„Major. Bort töltött, és utána semmi. Fent azt mondta, a feleségét védi. Hogy Erzsi volt, 2006-ban, egy borosüveggel, és ő takarított utána. Huszonegy éve takarít.”",d:"„Lengyel. A bontóban vártam rá, a konténerek között. Hátulról ütött. Azt mondta, nem akar bántani, csak időt akar, amíg elviszi a régi vontató roncsát.”",def:"„Imre volt. Azt mondta, nem akar bántani, csak időt akar. Hogy előbb neked akarja elmondani, de nem tudja, hogyan.”"}}, sup:{$v:{b:[["major","A","v1"]],c:[["erzsebet","A","v1"]],d:[["lengyel","A","v1"]],def:[["bokszos","A","v1"]]}}},
 // következtetések
 gyuru_bokszos:{v:"v1", var:"a", n:"Imre gyűrűje", d:"Csepeli Vasas, 1998, bajnok. A csapatképen csak egyetlen ember ujján volt ilyen gyűrű, aki ismerte Ildikót.", sup:[["bokszos","A","v1"]], ded:true},
 bokszos_ut:{v:"v1", var:"a", n:"Egy nehézsúlyú ütése", d:"Ököl erejű ütés a járomcsontra. Egy nehézsúlyú bokszoló egyetlen ütése, aztán egy perem.", sup:[["bokszos","M","v1"]], ded:true},
 hamis_alibi:{v:"v1", n:"Hamis alibi", d:"Te igazoltad Imre alibijét 2006-ban, részegen, és nem emlékszel. Apád tudta. És hallgatott, miattad.", ded:true, f:"tudod_2006"},
 imre_szama:{v:"v1", n:"Ildikó utolsó hívása Imrének", d:"23:41, két perc, Szikszai Imre. Ildikó megmondta neki, hogy vége. Egy órával később megállt az órája.", sup:[["bokszos","A","v1"]], ded:true, f:"bokszos_gyanu"},
 inditek_szakitas:{v:"v1", n:"Aznap éjjel szakított vele", d:"Ildikó azt mondta Majornak, ma este megmondja Imrének. Imre el akarta venni. Huszonegy év óta nem nősült meg.", sup:[["bokszos","I","v1"]], ded:true},
 // ---- változatok ----
 major_vallomas:{v:"v1", var:"b", n:"Major vallomása", d:"„Elesett. A medence pereme. Hajnalban elvittem a kocsiját Újpestre, és belöktem a vízbe.”", sup:[["major","I","v1"],["major","A","v1"]]},
 lengyel_vallomas:{v:"v1", var:"d", n:"Lengyel vallomása", d:"„Egyszer ütöttem. Elesett. A vontatóval vittem az öbölhöz.”", sup:[["lengyel","I","v1"],["lengyel","A","v1"]]},
 imre_visszajott:{v:"v1", var:["b","c","d"], n:"Imre visszajött", d:"Laci szerint 2006. július 14-én Imre tizenegy után kiment a vörös nő után, fél óra múlva visszajött, sírt, és reggelig ivott melletted a pultnál.", clears:["bokszos","v1"]},
 imre_vasarnap:{v:"v2", var:["b","c","d"], n:"Imre a Hordóban", d:"Laci szerint vasárnap fél tizenegytől záróráig Imre a Hordó sarokasztalánál ült. Kólát ivott.", clears:["bokszos","v2"]},
 ildiko_budakeszi:{v:"v1", var:["b","c"], n:"„Most megyek Gáborhoz”", d:"Imre szerint Ildikó 23:41-kor azt mondta a telefonba: vége, most megy Gáborhoz, Budakeszire.", sup:{$v:{b:[["major","A","v1"]],c:[]}}},
 lengyel_ott:{v:"v1", var:"d", n:"„Tamás itt áll”", d:"Imre szerint Ildikó 23:41-kor azt mondta a telefonba: „Tamás itt áll a kocsi mellett. Ne tedd le.” Aztán a vonal megszakadt.", sup:[["lengyel","A","v1"]]},
 major_gyuru_hiany:{v:"v1", var:"b", n:"Major csupasz ujja", d:"Major gyűrűsujján egy halvány, fehér csík, ahol évtizedekig gyűrű volt. Azt mondja, elvesztette. Régen."},
 gyuru_major:{v:"v1", var:"b", n:"Major gyűrűje", d:"Arany pecsétgyűrű, MG monogrammal, Ildikó kocsijának lábterében. Major Gábor ujján huszonegy éve csak a helye van.", sup:[["major","A","v1"]], ded:true},
 major_ut:{v:"v1", var:"b", n:"A gyűrű nyoma", d:"A járomcsonton egy gyűrű peremének nyoma. Egy pecsétgyűrűs kéz, és utána egy éles perem: a medence széle.", sup:[["major","M","v1"]], ded:true},
 erzsebet_inditek:{v:"v1", n:"Majorné tudta", d:"Majorné Erzsébet tudott a viszonyról. 2006 júliusában a férje bőröndöt pakolt, és azt mondta, elköltözik.", sup:[["erzsebet","I","v1"]]},
 erzsebet_alibi:{var:["a","b","d"], n:"Majorné Balatonon", d:"Majorné húga szerint Erzsébet 2006. július 10-től 16-ig Balatonfüreden volt, egész héten. Fényképek, vendégkönyv.", clears:["erzsebet","*"]},
 erzsebet_hazudott:{v:"v1", var:"c", n:"Majorné nem volt Balatonon", d:"Majorné húga szerint Erzsébet csak 2006. július 15-én reggel érkezett Balatonfüredre, „összetörve, éjjel vezetett”.", sup:[["erzsebet","A","v1"]]},
 erzsebet_gyuru_hiany:{v:"v1", var:"c", n:"Majorné csupasz ujja", d:"Majorné gyűrűsujján nincs jegygyűrű. Azt mondja, mosogatás közben veszett el, régen."},
 gyuru_erzsebet:{v:"v1", var:"c", n:"G. & E. 1979", d:"Gábor és Erzsébet, 1979. A jegygyűrű Ildikó kocsijának lábterében volt.", sup:[["erzsebet","A","v1"]], ded:true},
 uvegnyak:{v:"v1", var:"c", n:"Törött üvegnyak", d:"Az Astra hátsó ülése alatt egy törött borosüveg nyaka, a címke maradványa: „Major Pincészet, Budakeszi”.", sup:[["erzsebet","M","v1"]]},
 erzsebet_kiment:{v:"v1", var:"c", n:"Erzsi elment tizenegykor", d:"Major szerint azon az éjjelen Erzsébet nem Balatonon volt: tizenegykor elment otthonról egy üveg borral, hajnalban jött haza, és a kocsiban üvegszilánkok voltak.", sup:[["erzsebet","A","v1"]]},
 major_otthon:{v:"v1", var:["a","c","d"], n:"Major otthon várt", d:"A Major-villa vezetékes vonaláról 2006. július 14-én 23:50 és 01:40 között tizenegyszer hívták Ildikó mobilját. Major otthon várt.", clears:["major","v1"]},
 major_tenisz:{v:"v2", var:["a","d"], n:"Major a teniszklubban", d:"Major vasárnap este a teniszklub évadzáró vacsoráján ült hajnali egyig. Harminc vendég, fényképek.", clears:["major","v2"]},
 lengyel_vasarnap:{v:"v2", var:["a","b","c"], n:"Lengyel a bontóban", d:"Lengyel vasárnap éjjel a bontóban volt, a kapukamera szerint egy percre sem hagyta el, és senki nem járt nála.", clears:["lengyel","v2"]},
 lengyel_0140:{v:"v1", var:"d", n:"Felvétel 01:40-kor", d:"A Szent László felvételi naplója: Lengyel Tamás 2006. július 15-én 01:40-kor érkezett, „verekedés után, jobb kézfej zúzódás”. A vakbélműtét másnap volt.", sup:[["lengyel","A","v1"],["lengyel","M","v1"]]},
 kulcs_lengyel:{v:"v1", var:"d", n:"A vontató kulcsa", d:"Lengyel Autómentő, éjjel-nappal. A kulcs a 2006-os vontató gyújtáskulcsa. Ildikó kocsiját nem betolták: bevontatták.", sup:[["lengyel","A","v1"]], ded:true}
},

ded:[
 {var:"a", a:"klubgyuru", b:"bajnok1998", g:"gyuru_bokszos", f:"bokszos_gyanu", t:"Csepeli Vasas, 1998, bajnok. A képen öt ember, öt gyűrű. Csak egyikük ismerte Lengyel Ildikót. Gyerekkorod óta ismered."},
 {var:"a", a:"oklos_ut", b:"bajnok1998", g:"bokszos_ut", t:"Egyetlen ütés a járomcsontra, olyan erős, hogy eltörte. Egy nehézsúlyú bokszoló ütése."},
 {a:"denes_alibi_2006", b:"apa_megjegyzes", g:"hamis_alibi", t:"„Dénes részeg volt. Imre nem. Nem kérdezek tovább.” Apád huszonegy éve tudta, hogy hazudtál, és hallgatott, hogy ne kelljen a fiát kihallgatnia."},
 {var:"a", a:"denes_alibi_2006", b:"alibi_hamis", g:"hamis_alibi", t:"Egykor bealudtál a pultnál. Imre tizenegykor elment. És másnap aláírtad, hogy egész éjjel együtt voltatok."},
 {a:"utolso_hivas_2006", b:"szam_imre", g:"imre_szama", f:"bokszos_gyanu", t:"06-30-…-4417. Huszonegy éve ugyanaz a szám. Ezen a számon hívod fel, ha nem tudsz hazamenni a Hordóból."},
 {var:["b","c","d"], a:"denes_alibi_2006", b:"imre_visszajott", g:"hamis_alibi", t:"Egykor bealudtál a pultnál. Imre fél órára kiment, aztán reggelig melletted ivott. Másnap aláírtad, hogy egész éjjel együtt voltatok. Nem emlékeztél semmire. Igazad lett, véletlenül."},
 {var:"b", a:"klubgyuru", b:"major_gyuru_hiany", g:"gyuru_major", t:"MG. Major Gábor. A gyűrűsujján huszonegy éve egy fehér csík."},
 {var:"b", a:"oklos_ut", b:"major_gyuru_hiany", g:"major_ut", t:"Egy gyűrű peremének nyoma a csonton. Egy férfi, aki azóta nem hord gyűrűt."},
 {var:"c", a:"klubgyuru", b:"erzsebet_gyuru_hiany", g:"gyuru_erzsebet", t:"G. & E. 1979. Gábor és Erzsébet. A jegygyűrű a lábtérben, a feleség ujján csak a helye."},
 {var:"d", a:"klubgyuru", b:"lengyel_vontato", g:"kulcs_lengyel", t:"Lengyel Autómentő. A kulcs a régi vontatóé. Az Astra nem gurult a vízbe: bevontatták."},
 {a:"ildiko_szakit", b:"bokszos_ildiko", g:"inditek_szakitas", t:"Imre el akarta venni. Ildikó aznap este akarta megmondani neki, hogy elmegy egy nős főnökhöz. Te ott ültél mellette a Hordóban, részegen."}
],

docs:{
 csontok:{t:"Antropológiai vizsgálat – a mederben talált maradványok", b:{$v:{a:"IGAZSÁGÜGYI ORVOSTANI INTÉZET\nVizsgálta: dr. Keleti Mária\n\nAzonosítás (fogazat, korábbi törés): Lengyel Ildikó, szül. 1975, eltűnt 2006. 07. 14.\n[[oklos_ut|A bal járomcsonton ököl erejű, nagy energiájú ütés okozta törés. A koponyaalapon éles peremre zuhanásból eredő törés: ez okozta a halált.]]\nAz elhunyt a halál után került a gépkocsiba.\n\n— K. M.: „Dénes, apád vitte ezt az ügyet. Emlékszem, mennyire nem akarta lezárni. Aztán egyik napról a másikra lezárta.”",d:"IGAZSÁGÜGYI ORVOSTANI INTÉZET\nVizsgálta: dr. Keleti Mária\n\nAzonosítás (fogazat, korábbi törés): Lengyel Ildikó, szül. 1975, eltűnt 2006. 07. 14.\n[[oklos_ut|A bal járomcsonton ököl erejű, nagy energiájú ütés okozta törés. A koponyaalapon éles peremre zuhanásból eredő törés: ez okozta a halált.]]\nAz elhunyt a halál után került a gépkocsiba.\n\n— K. M.: „Dénes, apád vitte ezt az ügyet. Emlékszem, mennyire nem akarta lezárni. Aztán egyik napról a másikra lezárta.”",b:"IGAZSÁGÜGYI ORVOSTANI INTÉZET\nVizsgálta: dr. Keleti Mária\n\nAzonosítás (fogazat, korábbi törés): Lengyel Ildikó, szül. 1975, eltűnt 2006. 07. 14.\n[[oklos_ut|A bal járomcsonton erős ütés okozta törés, a csonton egy gyűrű peremének lenyomatával. A koponyaalapon éles, egyenes peremre zuhanásból eredő törés: ez okozta a halált.]]\nAz elhunyt a halál után került a gépkocsiba.\n\n— K. M.: „Dénes, apád vitte ezt az ügyet. Emlékszem, mennyire nem akarta lezárni. Aztán egyik napról a másikra lezárta.”",c:"IGAZSÁGÜGYI ORVOSTANI INTÉZET\nVizsgálta: dr. Keleti Mária\n\nAzonosítás (fogazat, korábbi törés): Lengyel Ildikó, szül. 1975, eltűnt 2006. 07. 14.\n[[oklos_ut|A bal halántékon nehéz, tompa, gömbölyű tárgy ütése, nem nagy erővel. A koponyaalapon éles peremre zuhanásból eredő törés: ez okozta a halált.]]\nAz elhunyt a halál után került a gépkocsiba.\n\n— K. M.: „Dénes, apád vitte ezt az ügyet. Emlékszem, mennyire nem akarta lezárni. Aztán egyik napról a másikra lezárta.”"}}},
 akta2006:{t:"BRFK akta, 2006 – Lengyel Ildikó eltűnése", b:"BUDAPESTI RENDŐR-FŐKAPITÁNYSÁG – Életvédelmi osztály\nEltűnés, 2006. 07. 14.\nVezető nyomozó: Mátrai Gyula főhadnagy\n\nAz eltűnt 31 éves, reklámügynökségi asszisztens. Utoljára 22:45-kor látták Csepelen, a Hordó presszó közelében, gépkocsijával.\n\n[[lengyel_feltekeny|Lengyel Tamás (különváltan élő férj): az eltűntet többször megfenyegette, két feljelentés.]] [[lengyel_nincs_alibi|Állítása szerint otthon aludt, tanúja nincs.]] [[lengyel_vontato|Foglalkozása: autómentő-sofőr.]]\n\n[[major_viszony|Major Gábor (munkáltató, nős): az eltűnttel viszonyt folytatott, ezt beismerte.]]\n\nSzikszai Imre (az eltűnt barátja, ökölvívó): [[denes_alibi_2006|alibijét Mátrai Dénes r. járőr igazolta: egész éjjel együtt voltak a Hordó presszóban.]]\n\nAz ügy holttest hiányában felfüggesztve.\n\n[[apa_megjegyzes|A margón, ceruzával, apád írásával: „Dénes részeg volt. Imre nem. Nem kérdezek tovább. – M. Gy.”]]"},
 bence_jegyzet:{t:"Tóth Bence jegyzetfüzete", b:{$v:{a:"Spirálfüzet, Bence gondos, kicsit gyerekes kézírása, a margón kérdőjelek.\n\nLengyel Ildikó, 2006. Az Astra a mederben, csütörtök óta nálam.\n\nAz akta: Mátrai Gy. vezette. Lengyel T. gyanús volt.\n[[lengyel_korhaz|Lengyel T. 2006. 07. 14-én 21:30-tól a Szent Lászlóban feküdt, vakbélműtét. Kizárva. (Kértem a kórházi naplót, megvan.)]]\n\nKikértem a 2006-os híváslistát az archívumból:\n[[utolso_hivas_2006|23:41, Lengyel I. utolsó hívása: 06-30-…-4417, 2 perc.]]\nHolnap kikérem a szolgáltatótól, kié a szám.\n\nVasárnap, délután:\nMegvan, kié. Nem akarom elhinni.\n[[bence_terv|Vasárnap este a Vasasnál találkozom vele. Négyszemközt. Dénest nem akarom belekeverni, a barátja.]]\n\nAz utolsó oldalon, aláhúzva: „Lehet, hogy tévedek. Remélem, tévedek.”",b:"Spirálfüzet, Bence gondos, kicsit gyerekes kézírása, a margón kérdőjelek.\n\nLengyel Ildikó, 2006. Az Astra a mederben, csütörtök óta nálam.\n\nAz akta: Mátrai Gy. vezette. Lengyel T. gyanús volt.\n[[lengyel_korhaz|Lengyel T. 2006. 07. 14-én 21:30-tól a Szent Lászlóban feküdt, vakbélműtét. Kizárva. (Kértem a kórházi naplót, megvan.)]]\n\nKikértem a 2006-os híváslistát az archívumból:\n[[utolso_hivas_2006|23:41, Lengyel I. utolsó hívása: 06-30-…-4417, 2 perc.]]\nHolnap kikérem a szolgáltatótól, kié a szám.\n\nVasárnap, délután:\nMegvan, kié. Nem akarom elhinni.\n[[bence_terv|Vasárnap este a Vasasnál találkozom vele. Négyszemközt. Dénest nem akarom belekeverni, a barátja.]]\n\nAz utolsó oldalon, aláhúzva: „Lehet, hogy tévedek. Remélem, tévedek.”",c:"Spirálfüzet, Bence gondos, kicsit gyerekes kézírása, a margón kérdőjelek.\n\nLengyel Ildikó, 2006. Az Astra a mederben, csütörtök óta nálam.\n\nAz akta: Mátrai Gy. vezette. Lengyel T. gyanús volt.\n[[lengyel_korhaz|Lengyel T. 2006. 07. 14-én 21:30-tól a Szent Lászlóban feküdt, vakbélműtét. Kizárva. (Kértem a kórházi naplót, megvan.)]]\n\nKikértem a 2006-os híváslistát az archívumból:\n[[utolso_hivas_2006|23:41, Lengyel I. utolsó hívása: 06-30-…-4417, 2 perc.]]\nHolnap kikérem a szolgáltatótól, kié a szám.\n\nVasárnap, délután:\nMegvan, kié. Nem akarom elhinni.\n[[bence_terv|Vasárnap este a Vasasnál találkozom vele. Négyszemközt. Dénest nem akarom belekeverni, a barátja.]]\n\nAz utolsó oldalon, aláhúzva: „Lehet, hogy tévedek. Remélem, tévedek.”",d:"Spirálfüzet, Bence gondos, kicsit gyerekes kézírása, a margón kérdőjelek.\n\nLengyel Ildikó, 2006. Az Astra a mederben, csütörtök óta nálam.\n\nAz akta: Mátrai Gy. vezette. Lengyel T. gyanús volt.\nLengyel T. szerint 2006. 07. 14-én 21:30-tól a Szent Lászlóban feküdt, vakbélműtét. Kértem a kórházi naplót, még nem jött meg.\n\nKikértem a 2006-os híváslistát az archívumból:\n[[utolso_hivas_2006|23:41, Lengyel I. utolsó hívása: 06-30-…-4417, 2 perc.]]\nHolnap kikérem a szolgáltatótól, kié a szám.\n\nVasárnap, délután:\nMegvan, kié. Nem akarom elhinni.\n[[bence_terv|Vasárnap este a Vasasnál találkozom vele. Négyszemközt. Dénest nem akarom belekeverni, a barátja.]]\n\nAz utolsó oldalon, aláhúzva: „Lehet, hogy tévedek. Remélem, tévedek.”"}}},
 szam:{t:"Előfizetői adatok – 06-30-…-4417", b:"SZOLGÁLTATÓI ADATSZOLGÁLTATÁS\nMegkereső: Rácz K. / Halász T. (Tóth B. vasárnapi megkeresése alapján)\n\n[[szam_imre|Előfizető 2003 óta: Szikszai Imre, Csepel, Szent Imre tér 4. A szám ma is aktív.]]\n\nA szolgáltató megjegyzése: ugyanezt az adatot vasárnap 14:20-kor Tóth Bence nyomozó is kikérte."},
 cella:{t:"Cellainformáció – Tóth Bence telefonja", b:{$v:{a:"SZOLGÁLTATÓI ADATSZOLGÁLTATÁS\nElőfizető: Tóth Bence\n\n2027. 07. 11. 20:40  Kőbánya (otthon)\n[[bence_cella|2027. 07. 11. 22:10  Csepel, a Vasas sporttelep cellája. Ezt követően a készülék nem jelentkezett be.]]",b:"SZOLGÁLTATÓI ADATSZOLGÁLTATÁS\nElőfizető: Tóth Bence\n\n2027. 07. 11. 20:40  Kőbánya (otthon)\n[[bence_cella|2027. 07. 11. 22:10  Csepel, a Vasas sporttelep cellája.\n2027. 07. 11. 23:05  Budakeszi, Szőlőhegy. Ezt követően a készülék nem jelentkezett be.]]",c:"SZOLGÁLTATÓI ADATSZOLGÁLTATÁS\nElőfizető: Tóth Bence\n\n2027. 07. 11. 20:40  Kőbánya (otthon)\n[[bence_cella|2027. 07. 11. 22:10  Csepel, a Vasas sporttelep cellája.\n2027. 07. 11. 23:05  Budakeszi, Szőlőhegy. Ezt követően a készülék nem jelentkezett be.]]",d:"SZOLGÁLTATÓI ADATSZOLGÁLTATÁS\nElőfizető: Tóth Bence\n\n2027. 07. 11. 20:40  Kőbánya (otthon)\n[[bence_cella|2027. 07. 11. 22:10  Csepel, a Vasas sporttelep cellája.\n2027. 07. 11. 23:20  Kőbánya, a vasút menti ipartelep cellája. Ezt követően a készülék nem jelentkezett be.]]"}}},
 korhaznaplo:{t:"Szent László Kórház – felvételi napló, 2006", var:"d", b:"SZENT LÁSZLÓ KÓRHÁZ – Sürgősségi felvétel\n2006. 07. 14–15.\n\n[[lengyel_0140|01:40  Lengyel Tamás, 35 é., saját lábon érkezik. Panasz: hasi fájdalom. Megjegyzés: „verekedés után, jobb kézfej zúzódás, a bütykökön friss hámhorzsolás”. Ruházata nedves.]]\n07:20  appendectomia\n\nKata megjegyzése: „Nem fél tízkor. Háromnegyed kettőkor. Vizes ruhában.”"},
 vezetekes:{t:"Híváslista, 2006 – a Major-villa vezetékes vonala", b:{$v:{b:"MAGYAR TELEKOM – archív hívásrészletező\nElőfizető: Major Gábor, Budakeszi\n2006. 07. 14–15.\n\n22:30  kimenő, Lengyel Ildikó mobil, 4 perc\nEzt követően a vonalról reggel 08:10-ig nem indult hívás.\n\nKata megjegyzése: „Fél tizenegy után senkit nem hívott. Pedig azt mondja, egész éjjel várta.”",def:"MAGYAR TELEKOM – archív hívásrészletező\nElőfizető: Major Gábor, Budakeszi\n2006. 07. 14–15.\n\n22:30  kimenő, Lengyel Ildikó mobil, 4 perc\n[[major_otthon|23:50–01:40  kimenő, Lengyel Ildikó mobil, tizenegy hívás, mind kicsengés, egyik sem fogadott]]\n\nKata megjegyzése: „Tizenegyszer hívta. Otthonról. Aki öl, az nem hívja tizenegyszer.”"}}},
 balaton:{t:"Tanúvallomás – Majorné húga, Balatonfüred", b:{$v:{c:"JEGYZŐKÖNYV, tanúmeghallgatás (telefonon)\nMeghallgatott: Kovács Ágnes, Balatonfüred\n\n„Erzsi? Azon a héten? Azt mondta, hétfőn jön, de csak szombat reggel ért ide. Hajnalban, egyedül vezetett. Összetörve. Azt mondta, Gábor el akarja hagyni.”\n[[erzsebet_hazudott|A tanú szerint Majorné 2006. július 15-én reggel hat körül érkezett, nem július 10-én.]]\n\nKata megjegyzése: „Huszonegy év után is pontosan emlékszik. Mondta, hogy a nővére aznap egy jegygyűrű nélkül jött.”",def:"JEGYZŐKÖNYV, tanúmeghallgatás (telefonon)\nMeghallgatott: Kovács Ágnes, Balatonfüred\n\n„Erzsi? Az egész hetet itt töltötte, július tizedikétől tizenhatodikáig. Minden nap fürödtünk.”\n[[erzsebet_alibi|A tanú fényképeket és a nyaraló vendégkönyvét is bemutatta: Majorné 2006. július 10. és 16. között Balatonfüreden tartózkodott.]]"}}}
},

locs:{
 vendeglo5:{la:1, m:"Vendéglő", n:"Kéményseprő vendéglő, Buda", x:380, y:330, side:"B", vis:"anna_vacsora_hiv5", gone:"anna_vacsora|anna_vacsora_rossz", open:[19,23], d:"Kockás abrosz, cserépkályha, a pincér úgy néz rád, mintha ismerne.", hs:[]},
 korhaz5:{m:"Kórház", n:"Szent János Kórház, traumatológia", x:250, y:220, side:"B", vis:"anna_met", open:[8,20], d:"A kórházban sincs klíma. A folyosón ventilátorok, a betegek az ablakoknál állnak.", hs:[]},
 otthon:{m:"Lakás", n:"Lakás a Körúton", x:612, y:338, side:"P", d:"Harmadik emelet, udvari szoba. Az ablakot hiába nyitod ki, odakint melegebb van. A hűtőben ásványvíz.", hs:[]},
 kapitanysag:{m:"Kapitányság", n:"Főkapitányság", x:705, y:196, side:"P", d:"A klíma elromlott, a folyosón ventilátorok zúgnak. Bence asztala üres, a monitorján egy sárga cetli: „Visszajövök. – B.”", hs:[
   {id:"asztal", l:"Bence asztala", t:"A fiókban Bence spirálfüzete, a borítóján egy matrica: egy rajzfilmes rendőrkutya, amit valaki évekkel ezelőtt viccből ragasztott rá. Benne a 2006-os ügy, gondos, kicsit gyerekes kézírással. Mellette a 2006-os akta fénymásolata.", doc:"bence_jegyzet", ev:"bence_jegyzet", f:"akta_nyitva"},
   {id:"akta", l:"A 2006-os akta", req:["akta_nyitva"], t:"Bence asztalán a 2006-os eltűnési akta fénymásolata, sárga kiemelővel. A vezető nyomozó neve: Mátrai Gyula. Apád. Az utolsó oldalt Bence kétszer is aláhúzta.", doc:"akta2006"}
 ]},
 hordo:{m:"Hordó", n:"Hordó", x:648, y:462, side:"P", open:[15,3], d:"A Hordóban a ventilátor csak a meleget kavarja. Laci a pult mögött, ugyanott, ahol 2006-ban is állt. Bokszos a sarokasztalnál ül, ahol mindig.", hs:[]},
 intezet:{m:"Intézet", n:"Orvostani Intézet", x:792, y:474, side:"P", open:[7,19], d:"A boncterem az egyetlen hűvös hely a városban. Keleti doktornő egy kartondobozban tartja Lengyel Ildikó csontjait, gondosan, mintha aludna.", hs:[]},
 temeto:{m:"Temető", n:"Farkasréti temető", x:150, y:420, side:"B", vis:"apa_halal", open:[7,20], d:"Kiszáradt fű, tücsökciripelés. Apád sírján a virág elhervadt. A fejfán a név, a rendfokozat, az évszámok.", hs:[]},
 meder:{m:"Újpesti-öböl", n:"Autó a mederben, Újpesti-öböl", x:515, y:96, side:"P", crime:1, d:"Az apadó víz mögött kiszáradt iszap, repedezett, mint egy régi festmény. Középen egy rozsdás Opel Astra, a sárga szalag szinte nevetséges a hőségben.", hs:[
   {id:"auto", l:"A vezetőülés", t:"A vezetőülésen egy nő csontjai, a biztonsági öv még becsatolva, mintha valaki gondosan becsatolta volna. A csuklón egy karóra, megállt 0:52-kor.", ev:"ildiko_test", f:"body1"},
   {id:"fek", l:"A kézifék és a váltó", t:"A kézifék kiengedve, a váltó üresben. Ez az autó nem hajtott a vízbe. Ezt az autót betolták.", ev:"kezifek"},
   {id:"labter", l:"Az utasoldali lábtér", t:{$v:{b:"Az iszap alatt valami kemény. Egy férfi pecsétgyűrű, nehéz, arany, MG monogrammal. Drága gyűrű. Nem egy csepeli fiúé.",c:"Az iszap alatt valami kemény. Egy vékony női jegygyűrű. Belül gravírozva, alig olvashatóan: „G. & E. 1979”. Ildikó 1975-ben született.",d:"Az iszap alatt valami kemény. Egy rozsdás fém kulcstartó, rajta egy nagy, régi gyújtáskulcs. A fémlapon: „Lengyel Autómentő, éjjel-nappal”.",def:"Az iszap alatt valami kemény. Egy férfi pecsétgyűrű, nehéz, ezüst: „Csepeli Vasas, 1998, bajnok”. Láttál már ilyet. Nem jut eszedbe, hol."}}, ev:"klubgyuru"},
   {id:"hatso", l:"A hátsó ülés", t:{$v:{c:"Egy női táska, benne egy Nokia, egy rúzs, és egy vízben szétmállott fénykép: két ember egy bokszmeccs lelátóján. Az ülés alatt egy törött borosüveg nyaka, a címke maradványa még olvasható: „Major Pincészet, Budakeszi”.",def:"Egy női táska, benne egy Nokia, egy rúzs, és egy vízben szétmállott fénykép: két ember egy bokszmeccs lelátóján. Az egyik nő, vörös hajú. A másik arca elmosódott."}}, ev:{$v:{c:["ildiko_taska","uvegnyak"],def:"ildiko_taska"}}}
 ]},
 vasas:{m:"Vasas", n:"Csepeli Vasas, régi bokszterem", x:650, y:648, side:"P", vis:"bence_terv|bence_cella", d:"Bezárt sportcsarnok, a kapu láncon, de a lánc nincs bezárva. Bent izzadtság és por szaga, egy ring, amit húsz éve nem használnak.", hs:[
   {id:"ring2", var:["b","c","d"], l:"A ring alatt", t:"A ring alatt por, és egy friss, összegyűrt kólásdoboz. Valaki vasárnap itt ült, és beszélgetett. Bence nem itt maradt."},
   {id:"ring", var:"a", l:"A ring alatt", t:"A ring alatt, a por közt egy rendőrigazolvány. Tóth Bence, nyomozó. Mellette egy beszáradt vércsepp. Bence itt volt vasárnap este. És nem ment el innen magától.", ev:"bence_kartya", f:"bence_itt"},
   {id:"fal", l:"A trófeafal", t:"Bekeretezett fényképek, megsárgult oklevelek. 1998, bajnokcsapat, öt fiatal férfi, mindegyikük ujján ugyanaz a pecsétgyűrű. Középen, a legnagyobb, nehézsúly: Szikszai Imre. Huszonkilenc évvel ezelőtt. Te is ott voltál a lelátón.", ev:"bajnok1998"},
   {id:"iroda", var:"a", l:"Az iroda", req:["bokszos_gyanu"], t:"Az iroda falán kulcsostábla, kézzel írt címkékkel. Egy szög üres, alatta a felirat: „Szikszai – kiskert, Királyerdő, 47-es parcella”.", ev:"kerti_kulcs", f:"bokszos_kert"}
 ]},
 kert:{la:1, m:{$v:{b:"Présház",c:"Présház",d:"Konténer",def:"Királyerdő"}}, n:{$v:{b:"Major présháza, Budakeszi",c:"Major présháza, Budakeszi",d:"Lengyel bontója, a konténersor",def:"Királyerdő, kiskert, 47-es parcella"}}, x:{$v:{b:95,c:95,d:915,def:560}}, y:{$v:{b:222,c:222,d:440,def:676}}, side:{$v:{b:"B",c:"B",def:"P"}}, vis:"bokszos_kert", d:{$v:{b:"Kőből rakott présház a szőlőhegy oldalán, a cseréptetőn vakítóan tűz a nap. Bent hordók, fent a padlás, ahova egy létra vezet.",c:"Kőből rakott présház a szőlőhegy oldalán, a cseréptetőn vakítóan tűz a nap. Bent hordók, fent a padlás, ahova egy létra vezet.",d:"Hat rozsdás tengeri konténer a vasút mentén, a bontó leghátsó sarkában. Az egyiken új lakat. A tetején hullámzik a levegő a hőségtől.",def:"Kiszáradt kiskertek a csepeli erdő szélén, rozsdás drótkerítés, egy bádogkunyhó, amin vakítóan tűz a nap."}}, hs:[
   {id:"mentes", l:{$v:{b:"Felmész a padlásra",c:"Felmész a padlásra",d:"Kinyitod a konténert",def:"Kinyitod a kunyhót"}}, req:["!bence_mentve","!bence_halott"], t:{$v:{b:"A lakat nehezen enged. Fent ötvenkét fok, a cserép alatt áll a levegő. Bence a padlódeszkán fekszik, összekötözött kézzel, a szája kicserepesedett, de a szeme nyitva. Amikor meglát, megpróbál mosolyogni. „Tudtam, hogy jössz” — suttogja. Vizet adsz neki, lassan, ahogy apád tanította egyszer egy nyári helyszínen.",c:"A lakat nehezen enged. Fent ötvenkét fok, a cserép alatt áll a levegő. Bence a padlódeszkán fekszik, összekötözött kézzel, a szája kicserepesedett, de a szeme nyitva. Amikor meglát, megpróbál mosolyogni. „Tudtam, hogy jössz” — suttogja. Vizet adsz neki, lassan, ahogy apád tanította egyszer egy nyári helyszínen.",d:"A lakat nehezen enged. Bent hatvan fok, a fémfal égeti a kezed. Bence a konténer padlóján fekszik, összekötözött kézzel, a szája kicserepesedett, de a szeme nyitva. Amikor meglát, megpróbál mosolyogni. „Tudtam, hogy jössz” — suttogja. Vizet adsz neki, lassan, ahogy apád tanította egyszer egy nyári helyszínen.",def:"A lakat nehezen enged. Bent ötven fok, a levegő áll, mint a víz. Bence a betonpadlón fekszik, összekötözött kézzel, a szája kicserepesedett, de a szeme nyitva. Amikor meglát, megpróbál mosolyogni. „Tudtam, hogy jössz” — suttogja. „Imre is tudta.” Vizet adsz neki, lassan, ahogy apád tanította egyszer egy nyári helyszínen."}}, ev:"bence_vallomas", f:["bence_mentve","bokszos_eltunt"]},
   {id:"halott", l:{$v:{b:"A padlás",c:"A padlás",d:"A konténer",def:"A kunyhó"}}, req:["bence_halott"], t:{$v:{b:"A padlásfeljáró kívülről lakatolva, a lakatot a helyszínelők már levágták. Fent ötvenkét fok. Bence a padlódeszkán fekszik, összekötözött kézzel, oldalra fordulva, mintha aludna. Mellette egy üres vizesflakon és egy bontatlan üveg bor, Major Pincészet.",c:"A padlásfeljáró kívülről lakatolva, a lakatot a helyszínelők már levágták. Fent ötvenkét fok. Bence a padlódeszkán fekszik, összekötözött kézzel, oldalra fordulva, mintha aludna. Mellette egy üres vizesflakon és egy bontatlan üveg bor, Major Pincészet.",d:"A konténer ajtaja kívülről lakatolva, a lakatot a helyszínelők már levágták. Bent hatvan fok. Bence a fémpadlón fekszik, összekötözött kézzel, oldalra fordulva, mintha aludna. A falon a körmével karcolt betűk: DÉNES.",def:"A kunyhó ajtaja kívülről lakatolva, a lakatot a helyszínelők már levágták. Bent ötvenegy fok. Bence a betonpadlón fekszik, összekötözött kézzel, oldalra fordulva, mintha aludna. A falon egy kréta-felirat, reszkető betűkkel: DÉNES TUDJA. Nem tudod, Imre írta-e, vagy Bence."}}, ev:["bence_test","kunyho_lakat","bence_tudta"]}
 ]},
 imreanya:{la:1, m:"Szikszai-lakás", n:"Szikszai-lakás, Csepel", x:705, y:612, side:"P", vis:"bokszos_gyanu", d:"Panelház, nyolcadik emelet, lift nélkül. Bokszos anyja nyit ajtót, és amikor meglát, elsírja magát.", hs:[]},
 lengyelhaz:{la:1, m:"Lengyel műhely", n:"Lengyel Tamás műhelye, Kőbánya", x:890, y:412, side:"P", vis:"akta_nyitva", d:"Autóbontó a vasút mellett. Rozsdás roncsok, egy kutya a láncon, és egy ötvenhat éves férfi, aki nem lepődik meg, hogy rendőr jött.", hs:[
   {id:"hatul", var:"d", l:"A bontó hátsó része", req:["bence_cella|met_lengyel"], t:"A roncsok mögött, a vasút felé, hat rozsdás tengeri konténer. A kutya oda húz, ahol egy új lakat csillog. A lánc nem enged tovább. Ő tudja, hol van valaki.", f:"bokszos_kert"}
 ]},
 major:{m:"Major-villa", n:"Major Gábor villája, Budakeszi", x:120, y:255, side:"B", vis:"akta_nyitva", d:"Medence, akácok, kerti bútor, amin soha nem ül senki. Major Gábor a teraszon vár, mintha húsz éve várna erre.", hs:[
   {id:"medence", var:"b", l:"A medence", req:["met_major"], t:"Régi, kőperemes medence, a perem éle éles, mint egy lépcsőfok. Major azt mondja, 2006 óta nem fürdik benne senki. A víz zöld."}
 ]},
 vargahaz:{la:1, m:"Varga háza", n:"Varga Ottó háza, Zugló", x:888, y:246, side:"P", gone:"varga_halott", d:"Zuglói ikerház. Áprilisban nyugdíjba ment, azóta paradicsomot nevel, és minden reggel elolvassa az újságot, az utolsó oldaltól előre.", hs:[]},
 aa:{m:"NA-gyűlés", n:"NA-gyűlés, templomalagsor", x:760, y:296, side:"P", vis:"aa1", open:[18,21], d:"A pince az egyetlen hűvös hely a környéken. Összecsukható székek, filterkávé, a tábla a falon: „Csak a mai nap.”", hs:[]},
 keleti:{m:"Keleti", n:"Keleti pályaudvar", x:820, y:360, side:"P", vis:"lili_elenged", open:[6,12], day:5, d:"A csarnokban harminckét fok, galambok, egy hangosbemondó, akit senki nem ért. A bécsi vonat a 6-os vágányról indul.", hs:[]}
},

people:{
 annaV5:{n:"Dr. Kerekes Bernadett", r:"vacsora", loc:"vendeglo5", h:[19,23], vis:"anna_vacsora_hiv5", gone:"anna_vacsora|anna_vacsora_rossz", bio:"Farmerben, köpeny nélkül, a szőke haja kibontva: szinte nem ismered meg. Már ül, amikor odaérsz, és két pohár víz áll az asztalon.", topics:[
  {id:"vacsora", l:"Leülsz vele", mins:120, dyn:"annaVacsora5"}
 ]},
 anna:{n:"Detti", r:"nálad", loc:"otthon", h:[20,24], vis:"anna_egyutt", bio:"Dr. Kerekes Bernadett, traumatológus. Négy hónapja hol nálad, hol nála. A hőségben a konyhakövön ül, mert az az egyetlen hűvös hely a lakásban.", topics:[
  {id:"bence", l:"Bencéről beszélsz neki", dyn:"annaBence"},
  {id:"koltozes", l:"Megkérdezed, beköltözne-e", req:["anna_bence"], excl:"nem", dyn:"annaKoltozes"},
  {id:"beszel", l:"Csak ültök", rep:1, eff:{crave:-15}, t:"A ventilátor zúg. Detti a lábát a kádba lógatja hideg vízzel, te mellette ülsz a kád szélén. „Megtalálod” — mondja. Nem kérdés."}
 ]},
 anna_korhaz:{n:"Dr. Kerekes Bernadett", r:"traumatológus", loc:"korhaz5", h:[8,20], bio:"41 éves traumatológus a Szent Jánosban. Alacsony, sportos, szőke, a haját lófarokban hordja, a csuklóján sportóra, a köpenyén kávéfolt. Úgy beszél a törésekről, mintha időjárás-jelentést olvasna fel, és közben a szeme nevet. Elvált, maratont fut, és azt mondja, rendőrökkel nem randevúzik, mert mind hazudnak.", topics:[
  {id:"bocsanat", l:"Bocsánatot kérsz a régi folyosóért", req:["anna_reszeg","!anna_bocsanat"], sober:1, t:"Felhúzza a szemöldökét. „Emlékszik rá? Akkor nem lehetett annyira részeg.” Aztán elmosolyodik. „Elfogadom. Egyszer.”", f:"anna_bocsanat"},
  {id:"vacsora", l:"Elhívod vacsorázni", req:["anna_met","!anna_reszeg|anna_bocsanat","!anna_vacsora","!anna_temetes","!anna_egyutt","!anna_vacsora_hiv5"], dyn:"annaHiv5"},
  {id:"elso", l:"Bemutatkozol", req:["!anna_met"], t:"„Mátrai? A Mátrai Gyula fia?” Kezet nyújt. „Kerekes Bernadett, de mindenki Dettinek hív. Én műtöttem az édesapját.” Rövid csend. „Sajnálom, hogy januárban…” Nem fejezi be.", f:"anna_met"},
  {id:"este", l:"Ma este?", req:["anna_vacsora","!anna_egyutt"], dyn:"annaEste5"},
  {id:"hello", l:"Beszélsz vele", req:["anna_met","!anna_egyutt"], t:"„Mátrai.” Leveszi a maszkot. „Láttam a hírekben a kollégáját. Ha megtalálja, és kiszáradt, ne öntsön bele vizet egyszerre. Lassan. És hívjon engem.” Ír egy számot a kezedre, golyóstollal. Megint.", f:"anna_tanacs"}
 ]},
 szep:{n:"Dr. Szép Viktória", r:"osztályvezető", loc:"kapitanysag", h:[8,20], bio:"44 éves. Májustól ő vezeti az osztályt. Bencét ő vette fel annak idején, és most egész nap a telefonját nézi.", topics:[
  {id:"elig", l:"Eligazítás", t:"„Bence csütörtökön kérte el az Astra-ügyet. Azt mondta, régi ügy, megoldja egyedül.” Leteszi a tollat. „Vasárnap este nyolckor még írt nekem egy e-mailt, hogy hétfőn beszélni akar velem. Nem írta meg, miről.” Rád néz. „Keresse meg, főhadnagy. Utána a csontokat.”", f:"briefed"},
  {id:"bevall", l:"Elmondod neki a 2006-os alibit", req:["hamis_alibi"], sober:1, t:"Hosszan hallgat, miközben beszélsz. Nem jegyzetel. Amikor végzel, lassan bólint. „Huszonegy éves hamis tanúzás, ami elévült.” Leveszi a szemüvegét. „Nem fogom felírni, Mátrai. De maga se felejtse el soha. Bencéért se.”", f:"denes_bevall", pat:-10},
  {id:"statusz", l:"Jelentés az ügyről", rep:1, dyn:"vargaStatus"}
 ]},
 bence:{n:"Tóth Bence", r:"nyomozó", loc:"kapitanysag", h:[7,21], staff:1, gone:"bence_eltunt", bio:"29 éves. Eltűnt.", topics:[{id:"gond", l:"Mit gondolsz?", rep:1, t:"…"}]},
 kata:{n:"Rácz Kata", r:"nyomozó", loc:"kapitanysag", h:[7,21], staff:1, gone:"kata_vad", bio:"36 éves. Bencét ő tanította meg a cellainformációk olvasására. Ma reggel óta nem ült le.", topics:[
  {id:"gond", l:"Mit gondolsz?", rep:1, dyn:"hintKata"}
 ]},
 bodnar:{n:"Bodnár Feri", r:"törzszászlós", loc:"kapitanysag", h:[7,21], staff:1, gone:"bodnar_vad", bio:"58 éves. Nyáron is kabátban jár.", topics:[{id:"gond", l:"Mit gondolsz?", rep:1, t:"„A gyerek? Biztos csajozik valahol. Fiatal.” Nem néz rád."}]},
 halasz:{n:"Halász Tamás", r:"nyomszakértő", loc:"kapitanysag", h:[8,22], staff:1, bio:"41 éves. Bencével minden pénteken sakkoztak a laborban. Ma nem szól az Omega.", topics:[{id:"gond", l:"Mi van a laborban?", rep:1, dyn:"hintHalasz"}]},
 feher:{n:"Dr. Fehér Judit", r:"pszichológus", loc:"kapitanysag", h:[9,17], staff:1, bio:"52 éves. Négy hónapja minden héten megkérdezi, hány napja vagy józan.", topics:[
  {id:"profil", l:"Ki tarthatja fogva Bencét?", req:["bence_itt|bence_terv"], t:"„Aki ezt tette, nem akarja megölni. Ha akarta volna, már megtette volna.” Leveszi a szemüvegét. „Időt akar. Valakinek el kell mondania valamit, és nem tudja, hogyan. Az ilyen ember valahova visz, ami az övé. Egy hely, ahol gyerekkorában biztonságban érezte magát.” Rád néz. „És főhadnagy: ebben a hőségben az ilyen helyeken napok kérdése.”"},
  {id:"jozan", l:"A józanságról", rep:1, dyn:"feherJozan"}
 ]},
 keleti:{n:"Dr. Keleti Mária", r:"igazságügyi orvosszakértő", loc:"intezet", h:[7,19], staff:1, bio:"61 éves. Apád barátja. A 2006-os ügyben ő azonosította volna a holttestet, ha lett volna holttest.", topics:[
  {id:"elozetes", l:"Előzetes vélemény", req:["body1"], t:"„Egy nő, harmincas, huszonegy éve van a vízben.” Rágyújt, pedig az ablak zárva. „Valaki nagyon erősen megütötte, Dénes. Nem kéz volt, ököl. Olyan ütés, amitől egy férfi is elterül.”"},
  {id:"2006", l:"Emlékszel a 2006-os ügyre?", t:"„Apád nem akarta lezárni. Hetekig ült rajta. Aztán egyik napról a másikra lezárta, és soha többé nem beszélt róla.” Kifújja a füstöt. „Azt hittem, valaki nyomást gyakorolt rá. Most már nem tudom.”"}
 ]},
 laci:{n:"Laci", r:"kocsmáros", loc:"hordo", h:[15,3], bio:"A Hordó kocsmárosa. 2006-ban is ő állt a pult mögött. Emlékszik mindenre. Ez a baja.", topics:[
  {id:"bence", l:"Láttad Bencét vasárnap?", t:{$v:{a:"„A fiatal kollégádat? Nem. Nem járt itt.” Törölgeti a poharat. „Imre vasárnap nem jött be. Húsz év alatt talán háromszor fordult elő.”",def:"„A fiatal kollégádat? Nem. Nem járt itt.” Törölgeti a poharat. „Imre viszont bejött, fél tizenegykor, és záróráig ült a sarokban. Kólát ivott. Húsz év alatt először.”"}}, ev:{$v:{a:null,def:"imre_vasarnap"}}, f:"imre_vasarnapf"},
  {id:"2006", l:"2006. július 14.", req:["denes_alibi_2006"], sober:1, t:{$v:{def:"Leteszi a poharat. Sokáig néz. „Emlékszem. A vb-döntő után volt pár nappal. Te egykor bealudtál a pultnál, én takartalak be. Imre tizenegy után kiment a vörös nő után. Fél óra múlva visszajött, sírt, és reggelig ivott melletted.” Elhallgat. „Másnap azt mondtad a nyomozóknak, hogy egész éjjel együtt voltatok. Nem emlékeztél rá. Csak véletlenül lett igazad.”",a:"Leteszi a poharat. Sokáig néz. „Emlékszem. A vb-döntő után volt pár nappal. Te egykor bealudtál a pultnál, én takartalak be. Imre tizenegy után elment, a vörös nő után. Hajnalban jött vissza, csuromvizes cipőben.” Elhallgat. „Másnap azt mondtad a nyomozóknak, hogy egész éjjel együtt voltatok. Én nem szóltam. Apád sem.”"}}, ev:{$v:{a:"alibi_hamis",def:"imre_visszajott"}}}
 ]},
 bokszos:{n:"Szikszai „Bokszos” Imre", r:"gyerekkori barát", loc:"hordo", h:[19,2], gone:{$v:{a:"bokszos_eltunt",def:"x_soha"}}, bio:"47 éves, volt nehézsúlyú bokszoló, éjszakai portás. Gyerekkorod óta ismered. Ma este a kezét az asztal alatt tartja.", topics:[
  {id:"bence", l:"Bencét keresem", t:{$v:{b:"„A gyereket? Bencét?” Iszik egy korty kólát. „Vasárnap ott volt a Vasasnál. Kérdezte, mit mondott Ildikó azon az éjjelen a telefonban. Elmondtam.” A kezét kiveszi az asztal alól. „Azt mondta: vége, Imre. Most megyek Gáborhoz, Budakeszire.” A bütykei lehorzsolva, frissen. „A falat ütöttem, Dénes. Utána.”",c:"„A gyereket? Bencét?” Iszik egy korty kólát. „Vasárnap ott volt a Vasasnál. Kérdezte, mit mondott Ildikó azon az éjjelen a telefonban. Elmondtam.” A kezét kiveszi az asztal alól. „Azt mondta: vége, Imre. Most megyek Gáborhoz, Budakeszire.” A bütykei lehorzsolva, frissen. „A falat ütöttem, Dénes. Utána.”",d:"„A gyereket? Bencét?” Iszik egy korty kólát. „Vasárnap ott volt a Vasasnál. Kérdezte, mit mondott Ildikó azon az éjjelen a telefonban. Elmondtam.” A kezét kiveszi az asztal alól. „Azt mondta: Tamás itt áll a kocsi mellett, ne tedd le. Aztán megszakadt.” A bütykei lehorzsolva, frissen. „A falat ütöttem, Dénes. Utána.”",def:"„A gyereket? Bencét?” Iszik. „Nem láttam. Vasárnap… nem, vasárnap nem jöttem be, fájt a fejem.” Felnéz. „Segítek keresni, Dénes. Bármit.” A kezét kiveszi az asztal alól, hogy megfogja a válladat. A bütykei lehorzsolva, frissen."}}, ev:{$v:{b:"ildiko_budakeszi",c:"ildiko_budakeszi",d:"lengyel_ott",def:null}}, f:"bokszos_kez"},
  {id:"ildiko", l:"Emlékszel Lengyel Ildikóra?", req:["body1"], t:"Sokáig nem válaszol. A poharát forgatja. „A vörös? Persze.” Halkan. „Jártunk egy darabig. Aztán eltűnt. Huszonegy éve.” Nem néz rád. „Megtalálták, ugye? Hallottam a rádióban. Az öbölben.”"},
  {id:"gyuru", var:"a", l:"Megkérdezed a gyűrűjéről", req:["klubgyuru"], sober:1, t:"A keze megáll a pohár fölött. „Elvesztettem. Régen.” Megdörzsöli a csupasz ujját, ahol a bőr ma is világosabb. „Miért kérdezed?” Most először látod rajta, hogy fél. Tőled."},
  {id:"regi", l:"Csak ültök", rep:1, dyn:"bokszosC5"}
 ]},
 bokszos2:{n:{$v:{b:"Major Gábor",c:"Major Gábor",d:"Lengyel Tamás",def:"Szikszai „Bokszos” Imre"}}, r:{$v:{b:"a présház előtt",c:"a présház előtt",d:"a konténerek előtt",def:"gyerekkori barát"}}, loc:"kert", h:[0,24], vis:"bokszos_eltunt", gone:"rejt_vad", bio:{$v:{b:"70 éves. Egy hordón ül a présház árnyékában, fehér ingben, mezítláb. Három napja nem borotválkozott. Amikor meglát, nem menekül.",c:"70 éves. Egy hordón ül a présház árnyékában, fehér ingben, mezítláb. Három napja nem borotválkozott. Amikor meglát, nem menekül.",d:"56 éves. Egy roncs motorháztetőjén ül a konténerek előtt, a kutya a lábánál. Három napja nem aludt. Amikor meglát, nem menekül.",def:"47 éves. A kunyhó előtt ül egy sörösládán, a napon. Három napja nem aludt. Amikor meglát, nem menekül."}}, topics:{$v:{a:[
  {id:"miert", l:"Miért, Imre?", sober:1, t:"„Megmondta, hogy elmegy. A főnökéhez. Hogy vége.” A kezét nézi. „Megütöttem. Egyszer, Dénes. Egyetlenegyszer életemben ütöttem meg nőt. Elesett, a rakpart peremén, és nem mozdult többet.” Felnéz. „Betettem a kocsijába, és betoltam a vízbe. Aztán visszamentem a Hordóba, és te ott aludtál a pultnál.”", ev:"bokszos_vallomas"},
  {id:"bence", l:"És Bence?", t:"„Nem akartam bántani. Vasárnap odajött a Vasashoz, egyedül, és azt mondta, tudja. Megijedtem. Leütöttem.” Megrázza a fejét. „Időt akartam. Hogy előbb neked mondjam el. Hogy te hallja tőlem, ne egy aktából. De nem tudtam, hogyan.”"},
  {id:"alibi", l:"A 2006-os alibi", req:["denes_alibi_2006"], t:"Hosszan néz. „Te adtad, Dénes. Másnap reggel megkérdeztem, emlékszel-e, hogy egész éjjel együtt voltunk. Azt mondtad, persze. Nem emlékeztél semmire.” Halkan nevet. „Te soha nem emlékszel semmire. Ezért voltál a legjobb barátom.”"}
 ],b:[
  {id:"miert", l:"Miért, Gábor?", sober:1, t:"„Eljött. Éjfélkor, ahogy mondta. A kapuban állt, egy bőrönddel, és azt mondta: döntöttem, most te jössz.” A szőlőt nézi. „Én nem döntöttem. Huszonöt év házasság, két gyerek, a cég. Kiabált. Megfogtam a karját, ő elrántotta, és én… a kezem. A gyűrű.” Megdörzsöli a csupasz ujját. „Elesett. A medence pereme. Hajnalban elvittem a kocsiját Újpestre, és belöktem a vízbe. Huszonegy évig senki nem kérdezte meg.”", ev:"major_vallomas"},
  {id:"bence", l:"És Bence?", t:"„Kedves fiú. Kint ültünk a teraszon, bort töltöttem neki, és a feleségem altatójából tettem bele. Nem akartam bántani.” Lehajtja a fejét. „Csak időt akartam. Hogy elégessem a leveleit. Huszonegy éve őrzöm őket.”"}
 ],c:[
  {id:"miert", l:"Miért, Gábor?", sober:1, t:"Sokáig hallgat. „Nem én voltam.” Felnéz. „Erzsi. Tizenegykor elment egy üveg borral, hogy beszéljen vele. Hajnalban jött haza, üvegszilánkokkal a kocsiban, és azt mondta: elesett.” A szőlőt nézi. „Én vittem el a kocsit Újpestre. Én löktem be. Huszonegy éve takarítok utána.”", ev:"erzsebet_kiment"},
  {id:"bence", l:"És Bence?", t:"„Kedves fiú. Kint ültünk a teraszon, bort töltöttem neki, és Erzsi altatójából tettem bele.” Lehajtja a fejét. „Nem akartam bántani. Csak időt. Hogy Erzsit elvigyem a húgához, mielőtt valaki kérdez. Ő már nem emlékszik mindenre. Néha engem sem ismer meg.”"}
 ],d:[
  {id:"miert", l:"Miért, Tamás?", sober:1, t:"„Követtem. A rakpartig. Ott állt a kocsija mellett, és telefonált annak a bokszolónak.” A kutyát simogatja. „Elvette tőlem a gyereket, akit sosem szült meg. Elvette a házat. És most megy egy harmadikhoz.” Felnéz. „Egyszer ütöttem. Elesett. A vontatóval vittem az öbölhöz, és hajnalban bementem a kórházba a hasammal. A kezemre senki nem kérdezett rá.”", ev:"lengyel_vallomas"},
  {id:"bence", l:"És Bence?", t:"„Idejött, este tizenegykor, egyedül. Azt mondta, tudja, hogy nem fél tízkor vittek be.” Megrázza a fejét. „Hátulról ütöttem meg. Nem akartam bántani. Csak időt, hogy a régi vontatót elvigyék a bontóból. Aztán nem tudtam, mit csináljak vele.”"}
 ]}}},
 imreanya:{n:"Szikszai Imréné", r:"Imre anyja", loc:"imreanya", h:[7,21], bio:"78 éves, egyedül él a nyolcadikon. Gyerekkorodban zsíros kenyeret adott neked, amikor apád késő estig dolgozott.", topics:[
  {id:"imre", l:"Hol van Imre?", t:{$v:{b:"„Imre? Itthon aludt vasárnap is, hétfőn is. Fél tizenegykor elment a Hordóba, éjfélkor jött haza, kólaszaggal.” Csodálkozva néz. „Kólaszaggal, Dénes. Húsz éve nem éreztem rajta kólát.”",c:"„Imre? Itthon aludt vasárnap is, hétfőn is. Fél tizenegykor elment a Hordóba, éjfélkor jött haza, kólaszaggal.” Csodálkozva néz. „Kólaszaggal, Dénes. Húsz éve nem éreztem rajta kólát.”",d:"„Imre? Itthon aludt vasárnap is, hétfőn is. Fél tizenegykor elment a Hordóba, éjfélkor jött haza, kólaszaggal.” Csodálkozva néz. „Kólaszaggal, Dénes. Húsz éve nem éreztem rajta kólát.”",def:"„Két napja nem alszik itthon. A kiskertbe jár, az apja régi kertjébe, a Királyerdőbe. Vizet visz, sok vizet.” Elhallgat. „Mit csinált, Dénes?”"}}, f:{$v:{a:"bokszos_kert",def:"imre_otthon"}}},
  {id:"ildiko", l:"Lengyel Ildikóról", t:"„A vörös lány? Imre el akarta venni. Gyűrűt is vett neki, a fizetéséből.” Megtörli a szemét. „Aztán a lány eltűnt, és Imre azóta egyedül él. Huszonegy éve.”", ev:"bokszos_ildiko"}
 ]},
 lengyel:{n:"Lengyel Tamás", r:"Ildikó volt férje", loc:"lengyelhaz", h:[7,19], suspect:1, gone:{$v:{d:"bokszos_eltunt",def:"x_soha"}}, bio:"56 éves, autóbontó. 2006-ban ő volt a fő gyanúsított. Azóta nem iszik, és ezt minden második mondatában elmondja.", topics:[
  {id:"ildiko", l:"Ildikóról", t:"„Megtalálták. Hallottam.” Leül egy roncs motorháztetejére. „Rossz férj voltam. Ittam, ordítottam. Fenyegettem is. Kétszer feljelentett.” Felnéz. „De nem öltem meg. Huszonegy évig mindenki azt hitte, én voltam.”", f:"met_lengyel"},
  {id:"hol", l:"Hol volt aznap éjjel?", sober:1, t:"„Kórházban, főhadnagy. Kilenckor rosszul lettem, vakbél. A Szent Lászlóban műtöttek éjfélkor.” Kesernyésen elmosolyodik. „Akkor senki nem nézte meg. Maga megnézi?”"},
  {id:"vasarnap", l:"Hol volt vasárnap este?", sober:1, t:{$v:{d:"„Itt. A bontóban. Egyedül, a kutyával.” Nem néz fel. „A kapukamera nem megy. Napok óta.”",def:"„Itt. Éjjeli műszak, a bontóban. A kapukamera mindent rögzít, főhadnagy, a biztosító miatt. Kérje el.”"}}, ev:{$v:{d:null,def:"lengyel_vasarnap"}}},
  {id:"kez", var:"d", l:"Szembesít: 01:40", req:["lengyel_0140"], sober:1, t:"A keze megáll a motorháztetőn. „Vakbél volt, főhadnagy.” Nem néz rád. „A kezemet egy roncs ajtaja csapta meg. Este. Előtte.” Huszonegy éve gyakorolja ezt a mondatot. Most hallod először, és már hamisan szól."}
 ]},
 major:{n:"Major Gábor", r:"Ildikó egykori főnöke", loc:"major", h:[9,20], suspect:1, gone:{$v:{b:"bokszos_eltunt",c:"bokszos_eltunt",def:"x_soha"}}, bio:"70 éves, nyugdíjas reklámügynökségi tulajdonos. Ősz, barna, tenisz és fehérbor. Húsz éve várja, hogy valaki megkérdezze.", topics:[
  {id:"viszony", l:"Ildikóról", t:"„Viszonyunk volt. A feleségem tudta. Mindenki tudta.” A medencét nézi. „Azt hittem, én vagyok a nagy szerelme. Aztán eltűnt.”", f:"met_major"},
  {id:"vasarnap", l:"Hol volt vasárnap este?", sober:1, t:{$v:{a:"„A teniszklubban, az évadzáró vacsorán. Hajnali egyig.” Felvonja a szemöldökét. „Harminc ember látott, főhadnagy. Fényképek is vannak, sajnos.”",d:"„A teniszklubban, az évadzáró vacsorán. Hajnali egyig.” Felvonja a szemöldökét. „Harminc ember látott, főhadnagy. Fényképek is vannak, sajnos.”",def:"„Itthon. A teraszon. Egyedül.” Tölt magának egy pohár fehérbort, és nem kínál meg. „A feleségem korán fekszik.”"}}, ev:{$v:{a:"major_tenisz",d:"major_tenisz",def:null}}},
  {id:"gyuru", var:"b", l:"A gyűrűjéről", req:["klubgyuru"], sober:1, t:"A kezét a pohárra teszi, aztán elveszi. A gyűrűsujján egy halvány, fehér csík. „Elvesztettem. Régen. Teniszezés közben.” Rád néz. „Miért kérdezi?”", ev:"major_gyuru_hiany"},
  {id:"este", l:"Aznap este", sober:1, t:"„Fél tizenegykor felhívtam. Azt mondta: »Ma este megmondom Imrének, hogy vége. Utána hozzád jövök.«” Elcsuklik a hangja. „Nem jött. Huszonegy évig azt hittem, meggondolta magát.”", ev:["ildiko_szakit","major_hivas"]}
 ]},
 erzsebet:{n:"Majorné Erzsébet", r:"Major felesége", loc:"major", h:[9,19], suspect:1, bio:"70 éves, egykor balerina. Egyenes háttal ül a kerti fotelben, egy kendővel a vállán harmincnyolc fokban. Néha félbehagyja a mondatot, és vár, hogy valaki befejezze helyette.", topics:[
  {id:"ildiko", l:"Lengyel Ildikóról", t:"„A lány.” Nem kérdés. „Tudtam róla. Gábor bőröndöt pakolt azon a nyáron. Azt mondta, elköltözik.” Elmosolyodik, udvariasan. „Aztán nem költözött el.”", ev:"erzsebet_inditek", f:"met_erzsebet"},
  {id:"hol", l:"Hol volt 2006. július 14-én?", t:"„A húgomnál, Balatonfüreden. Az egész héten.” A kendőjét igazítja. „Ági él. Kérdezze meg.”", f:"met_erzsebet"},
  {id:"gyuru", var:"c", l:"A jegygyűrűjéről", req:["klubgyuru"], sober:1, t:"A kezét a kendő alá csúsztatja. „Elveszett. Régen. Mosogatás közben.” Aztán, egy pillanatra, mintha elfelejtené, kinek beszél: „Pedig vigyáztam rá. Mindig levettem, ha…” Nem fejezi be.", ev:"erzsebet_gyuru_hiany"},
  {id:"ferj", var:["b","c"], l:"Hol van a férje?", req:["bokszos_eltunt|bence_cella"], t:"„Gábor? A présházban. A szőlő végén.” Az ablak felé int. „Napok óta ott alszik. Azt mondja, a meleg miatt.” Elhallgat. „Vizet visz fel. Sok vizet.”", f:"bokszos_kert"}
 ]},
 varga:{n:"Varga Ottó", r:"nyugalmazott alezredes", loc:"vargahaz", h:[8,21], gone:"varga_halott", bio:"56 éves, áprilistól nyugdíjas. Barnára sült, paradicsomot nevel, és most először látod úgy, hogy nem fáradt.", topics:[
  {id:"2006", l:"A 2006-os ügyről", t:"„Apád ügye volt. Én akkor kezdő voltam mellette.” Leteszi a metszőollót. „Egy reggel bejött, és lezárta. Azt mondta: nincs holttest, nincs ügy. Megkérdeztem, miért. Azt mondta: »Mert a fiam a tanú, Ottó.«” Rád néz. „Nem értettem. Most már érted, ugye?”"},
  {id:"bence", l:"Bencéről", t:"„A gyerek mindig olyan akart lenni, mint te.” Elhallgat. „Ne hagyd, hogy azzá váljon, amivé te.”"}
 ]},
 sanyi:{n:"Sanyi", r:"NA-gyűlés, szponzor", loc:"aa", h:[18,21], bio:"68 éves, huszonkét éve józan. Lassan beszél.", topics:[
  {id:"ul", l:"Leülsz a körbe", rep:1, mins:90, eff:{crave:-40}, dyn:"sanyiC5"}
 ]},
 lili:{n:"Mátrai Lili", r:"a lányod", loc:"otthon", h:[18,23], vis:"lili_marad", bio:"17 éves. Áprilistól nálad lakik. Esténként zongorázik, és ha rossz napod volt, hangosabban.", topics:[
  {id:"este", l:"Leülsz mellé", rep:1, dyn:"liliOtthon"}
 ]},
 apasir:{n:"Mátrai Gyula sírja", r:"apád", loc:"temeto", h:[7,20], vis:"apa_halal", bio:"Mátrai Gyula r. főhadnagy, 1952–2027.", topics:[
  {id:"beszel", l:"Beszélsz hozzá", rep:1, eff:{crave:-15}, t:"Leguggolsz a fejfa mellé. „Tudtad, apa. Huszonegy évig tudtad.” A tücskök ciripelnek. Arra gondolsz, hogy ő is itt guggolt volna, ha fordítva történik, és ugyanígy nem tudott volna mit mondani."}
 ]}
},

tasks:[
 {id:"csontok", l:"A maradványok vizsgálata", req:["body1"], dur:300, fit:{keleti:1}, doc:"csontok", ok:"Keleti végzett a maradványokkal."},
 {id:"cella", l:"Bence telefonjának cellainformációja", req:["bence_eltunt"], dur:240, fit:{kata:.92, halasz:.75, bodnar:.6}, doc:"cella", ok:"Megjött Bence cellainformációja.", fail:"A szolgáltató ügyelete csak holnap válaszol."},
 {id:"korhaznaplo", var:"d", l:"Lengyel 2006-os kórházi felvételének ellenőrzése", req:["met_lengyel"], dur:180, fit:{kata:.92, halasz:.7, bodnar:.65}, doc:"korhaznaplo", ok:"Megjött a Szent László 2006-os felvételi naplója. Kata kétszer is átolvasta."},
 {id:"vezetekes", l:"A Major-villa 2006-os híváslistája", req:["met_major"], dur:180, fit:{kata:.92, halasz:.75, bodnar:.65}, doc:"vezetekes", ok:"Megjött a Major-villa 2006-os híváslistája."},
 {id:"balaton", l:"Majorné húgának meghallgatása", req:["met_erzsebet"], dur:120, fit:{kata:.9, feher:.8, bodnar:.6}, doc:"balaton", ok:"Kata telefonon meghallgatta Majorné húgát."},
 {id:"szam", l:"A 2006-os szám tulajdonosa", req:["utolso_hivas_2006"], dur:180, fit:{kata:.92, halasz:.8, bodnar:.7}, doc:"szam", ok:"Megvan, kié a szám.", fail:"A szolgáltató archívuma nem válaszol. Újra kell kérni."}
],

leads:[
 {need:["bence_sms"], not:["bence_jegyzet"], x:"Bence a saját asztalánál dolgozott az ügyön. Nézd meg, mit hagyott ott (Kapitányság)."},
 {need:["bence_eltunt"], not:["doc:cella"], x:"Hol járt Bence telefonja vasárnap este? Kata vagy Halász kikérheti (Stáb)."},
 {need:["body1"], not:["doc:csontok"], x:"A maradványokat Keleti vizsgálhatja meg (Stáb)."},
 {need:["utolso_hivas_2006"], not:["szam_imre"], x:"Bence vasárnap kiderítette, kié a 2006-os szám. Kérd ki újra (Stáb)."},
 {need:["bence_terv|bence_cella"], not:["bence_kartya"], x:"Bence vasárnap este a Vasasnál találkozott valakivel. Nézd meg a régi boksztermet Csepelen."},
 {var:"a", need:["bokszos_gyanu"], not:["bokszos_kert","bence_mentve","bence_halott"], x:"Hova vinne valaki egy embert, ahol senki nem keresi? A Vasas irodájában, vagy Imre anyjánál talán tudják."},
 {need:["bokszos_kert"], not:["bence_mentve","bence_halott"], x:{$v:{b:"Major présháza, a szőlő végén, Budakeszin. Siess. Harmincnyolc fok van.",c:"Major présháza, a szőlő végén, Budakeszin. Siess. Harmincnyolc fok van.",d:"A bontó hátsó konténersora, Kőbányán. Siess. Harmincnyolc fok van.",def:"Királyerdő, 47-es parcella. Siess. Harmincnyolc fok van."}}},
 {var:["b","c"], need:["bence_cella"], not:["bokszos_kert","bence_mentve","bence_halott"], x:"Bence telefonja utoljára Budakeszin jelentkezett. Ki lakik ott ebben az ügyben? És hol tartana valaki egy embert, ahol senki nem keresi?"},
 {var:"d", need:["bence_cella"], not:["bokszos_kert","bence_mentve","bence_halott"], x:"Bence telefonja utoljára Kőbányán, a vasút mentén jelentkezett. Ki dolgozik ott ebben az ügyben?"},
 {var:["b","c","d"], need:["bence_terv"], not:["doc:cella"], x:"Bence a Vasasnál találkozott valakivel, de onnan továbbment. A telefonja megmondja, hová (Stáb)."},
 {need:["denes_alibi_2006"], not:["alibi_hamis","imre_visszajott"], x:"2006-ban te igazoltad Imre alibijét. Laci ott volt aznap éjjel a Hordóban. Ő emlékszik."},
 {var:["a","b","c"], need:["met_lengyel"], not:["lengyel_korhaz"], x:"Lengyel szerint kórházban volt. Bence ezt már ellenőrizte: nézd meg a jegyzeteit."},
 {var:"d", need:["met_lengyel"], not:["doc:korhaznaplo"], x:"Lengyel szerint fél tízkor már kórházban volt. Bence még várta a naplót. Kérd ki (Stáb)."},
 {need:["met_major"], not:["doc:vezetekes"], x:"Major szerint egész éjjel otthon várta Ildikót. A villa vezetékes vonalának 2006-os listája megmondja (Stáb)."},
 {need:["met_erzsebet"], not:["doc:balaton"], x:"Majorné szerint azon a héten Balatonon volt, a húgánál. A húga él (Stáb)."},
 {var:"b", need:["klubgyuru"], not:["major_gyuru_hiany"], x:"MG monogram, arany. Nézd meg, ki nem hord már gyűrűt."},
 {var:"c", need:["klubgyuru"], not:["erzsebet_gyuru_hiany"], x:"G. & E. 1979. Egy jegygyűrű. Ki házasodott 1979-ben ebben az ügyben?"},
 {var:"d", need:["klubgyuru"], not:["kulcs_lengyel"], x:"Lengyel Autómentő. Az aktában benne van, ki volt 2006-ban autómentő-sofőr."},
 {need:["met_major"], not:["ildiko_szakit"], x:"Major Gábor húsz éve vár arra, hogy valaki megkérdezze, mit mondott neki Ildikó aznap este."},
 {need:["hamis_alibi"], not:["denes_bevall"], x:"Huszonegy éve hamis alibit adtál. Ezt valakinek el kell mondanod."}
],

timed:[
 {id:"hirlap1", at:480, front:{h:"Apadás: autó a mederben",s:"Huszonegy éve eltűnt nő maradványait találták meg az Újpesti-öbölben",b:"A rendkívüli aszály miatt rekordalacsony Duna egy 2006-ban eltűnt Opel Astrát hozott felszínre. Lapunk értesülése szerint a gépkocsiban Lengyel Ildikó, egy 2006 júliusában nyomtalanul eltűnt csepeli nő maradványai voltak. Az ügyet akkor holttest hiányában felfüggesztették."}},
 {id:"hirlap2", at:1440+420, front:{h:"Eltűnt egy fiatal nyomozó",s:"Tóth Bence vasárnap este óta nem adott életjelet",b:"A rendőrség nagy erőkkel keresi a 29 éves nyomozót, aki az Újpesti-öbölben talált autó ügyén dolgozott. Dr. Szép Viktória osztályvezető: „Minden emberünk őt keresi.”"}},
 {id:"eltunik", at:2*1440+360, unless:"bence_mentve", f:"bokszos_eltunt", x:{$v:{b:"<b>Kata, SMS:</b> Major Gábor felesége hívott. A férje két napja a présházban alszik, és ma reggel nem engedte be. Furcsán beszélt, azt mondja.",c:"<b>Kata, SMS:</b> Major Gábor felesége hívott. A férje két napja a présházban alszik, és ma reggel nem engedte be. Furcsán beszélt, azt mondja.",d:"<b>Kata, SMS:</b> Lengyel bontója ma zárva. Az ajtón cetli: »Szabadság«. Júliusban, harmincnyolc fokban, egy autóbontó.",def:"<b>Laci, SMS:</b> Imre tegnap este nem jött be. Ma reggel az anyja hívott, hogy nem aludt otthon. Szólok, hátha."}}},
 {id:"hoseg", at:2*1440+720, unless:"bence_mentve", x:"<b>Rádió:</b> Harmadfokú hőségriasztás. Ma 39 fokot mérnek, éjjel sem lesz 25 fok alatt."},
 {id:"halal", at:3*1440+720, unless:"bence_mentve", f:["bence_halott","bokszos_kert","bokszos_eltunt"], ev:["bence_test","kunyho_lakat"], modal:{$v:{b:"<h2>Csütörtök, 12:00 – telefon</h2><p>Kata hangja. Először nem mond semmit, csak lélegzik. „Budakeszi. Egy présház a szőlőben, a padláson. A kutyák találták meg.” Szünet. „Késő, Dénes. Reggel még élt. Azt mondják, reggel még élt.”</p><p>Leteszed a telefont. A hűtő zúg. A hűtőben nincs pálinka. Leülsz a konyha kövére, és vársz, hogy elmúljon. Nem múlik el.</p>",c:"<h2>Csütörtök, 12:00 – telefon</h2><p>Kata hangja. Először nem mond semmit, csak lélegzik. „Budakeszi. Egy présház a szőlőben, a padláson. A kutyák találták meg.” Szünet. „Késő, Dénes. Reggel még élt. Azt mondják, reggel még élt.”</p><p>Leteszed a telefont. A hűtő zúg. A hűtőben nincs pálinka. Leülsz a konyha kövére, és vársz, hogy elmúljon. Nem múlik el.</p>",d:"<h2>Csütörtök, 12:00 – telefon</h2><p>Kata hangja. Először nem mond semmit, csak lélegzik. „Kőbánya. Egy konténer a bontóban. A kutyák találták meg.” Szünet. „Késő, Dénes. Reggel még élt. Azt mondják, reggel még élt.”</p><p>Leteszed a telefont. A hűtő zúg. A hűtőben nincs pálinka. Leülsz a konyha kövére, és vársz, hogy elmúljon. Nem múlik el.</p>",def:"<h2>Csütörtök, 12:00 – telefon</h2><p>Kata hangja. Először nem mond semmit, csak lélegzik. „Királyerdő. Egy kiskert, egy kunyhó. A kutyák találták meg.” Szünet. „Késő, Dénes. Reggel még élt. Azt mondják, reggel még élt.”</p><p>Leteszed a telefont. A hűtő zúg. A hűtőben nincs pálinka. Leülsz a konyha kövére, és vársz, hogy elmúljon. Nem múlik el.</p>"}}},
 {id:"nora", at:1440+1260, req:["nora_help"], modal:"<h2>Kedd, 21:00 – telefon, Szeged</h2><p>Nóra: „Láttam a hírekben a gyereket. A kollégádat.” Csend. „Megtalálod. Te mindig megtalálod őket. Csak néha későn.” Aztán: „Ma reggel a pékségben azt mondta egy vevő, hogy olyan vagyok, mint egy anyuka. Képzeld.”</p>"},
 {id:"becs", at:5*1440+360, req:["lili_elenged"], x:"<b>SMS, Lili:</b> Ma este 7-kor a záróhangverseny. Tudom, hogy nem tudsz jönni. De ha mégis: a vonat 9:40-kor indul a Keletiből."},
 {id:"vege", at:6*1440+1200, unless:"verd_all", pat:-500, modal:"<h2>Vasárnap, 20:00</h2><p>Az ügyet a sajtó nyomására átveszi egy másik csoport. Téged hazaküldenek. „Pihenjen, főhadnagy” — mondja Szép Viktória, és nem néz a szemedbe.</p>"}
],

actions:{
 vonat:{loc:"keleti", l:"Vonat Bécsbe Lili záróhangversenyére (oda-vissza, 13 óra)", req:["lili_elenged"], cost:12000, mins:780, f:"lili_becs", once:1, x:"Bécs. A Konzerthaus kistermében a harmadik sorban ülsz. Lili a második darab előtt megkeresi a szemével a nézőteret. Megtalál. Hajnalban, a hazafelé tartó vonaton, az ablaknak dőlve alszol, és most először hónapok óta nem álmodsz semmit."}
},

locEvents:[
 {id:"kunyho_figy", loc:"kert", when:S=>!S.f.bence_mentve&&!S.f.bence_halott, f:"bokszos_eltunt", html:{$v:{b:"<h2>A présház</h2><p>A szőlő végén kőből rakott présház, a padlásfeljáró ajtaján új lakat. Az árnyékban, egy hordón Major Gábor ül, fehér ingben, mezítláb, egy pohár bor a kezében.</p><p>Amikor meglát, leteszi a poharat. Nem menekül. A zsebéből kivesz egy kulcsot, és odadobja neked.</p>",c:"<h2>A présház</h2><p>A szőlő végén kőből rakott présház, a padlásfeljáró ajtaján új lakat. Az árnyékban, egy hordón Major Gábor ül, fehér ingben, mezítláb, egy pohár bor a kezében.</p><p>Amikor meglát, leteszi a poharat. Nem menekül. A zsebéből kivesz egy kulcsot, és odadobja neked.</p>",d:"<h2>A konténerek</h2><p>Hat rozsdás tengeri konténer a vasút mentén, az egyiken új lakat. Előttük egy roncs motorháztetőjén Lengyel Tamás ül, a kutya a lábánál.</p><p>Amikor meglát, feláll. Nem menekül. A zsebéből kivesz egy kulcsot, és odadobja neked.</p>",def:"<h2>A kunyhó</h2><p>A kiskert végében bádogkunyhó, az ajtaján új lakat. A kunyhó előtt egy sörösládán Bokszos ül, a napon, egy ötliteres vizesflakonnal a lába mellett.</p><p>Amikor meglát, feláll. Nem menekül. A zsebéből kivesz egy kulcsot, és odadobja neked.</p>"}}},
 {id:"drunk", loc:"kapitanysag", when:(S,h,A)=>A.inWin(h,[8,19])&&S.alc>55, pat:-15, html:"<h2>Megszagolnak</h2><p>Szép Viktória megáll melletted. „Ma? Pont ma, Mátrai?” Továbbmegy.</p>"}
],

dyn:{
  annaEste5(S){
    if((S.drinks||0)>0||S.alc>20)return'„Ma nem, Dénes.” Megérinti az arcodat. „Érzem rajtad. Majd ha nem.”';
    S.f.anna_egyutt=S.t;return'„Kilenc után végzek.” Kilenckor ott áll a kapud előtt, egy szatyor dinnyével, és azt mondja, hogy ebben a hőségben a rendőrök csak sört isznak, ezt is tudja a volt férjéről. „Te nem” — mondod. „Tudom” — mondja. „Azért jöttem.”';
  },
  annaHiv5(S){
    if(S.alc>40)return'Ránéz a kezedre, aztán a szemedre. „Most nem. Majd ha nem kell kapaszkodnia a pultba.” Nem dühös. Inkább szomorú.';
    S.f.anna_vacsora_hiv5=S.t;return'Sokáig néz. „Azt hittem, már nem kérdezi meg.” Megnézi a beosztását. „Bármelyik este hét után. Kéményseprő vendéglő, Budán.” Elteszi a telefont. „Ha részeg, ne jöjjön.”';
  },
  annaVacsora5(S){
    if(S.alc>40){S.f.anna_vacsora_rossz=S.t;return'Leülsz. Ő egy pillanatig néz, aztán félretolja a borlapot, és vizet tölt neked. Fél óra múlva udvariasan megköszöni a vacsorát, és kifizeti a sajátját. „Majd ha józan lesz, Mátrai.”'}
    S.f.anna_vacsora=S.t;S.crave=Math.max(0,S.crave-30);
    return'Rántott hús, savanyúság, ásványvíz. Detti a műtőről beszél, a futásról, a volt férjéről, aki szintén orvos volt, és szintén hazudott. Te az ügyeidről, apádról, a folyóról. Ő nem mondja, hogy sajnálja, csak hallgat, és néha közbekérdez, pontosan, mint egy jó orvos. Az utcán, a taxinál megcsókol. Rövid, és nagyon valódi.';
  },
  annaBence(S){
    S.f.anna_bence=S.t;
    if(S.f.bence_halott)return'Detti nem mond semmit. Leül melléd a konyhakőre, és a vállát a válladnak dönti. Órákig így ültök. Egyszer azt mondja: „Nem a te hibád.” Nem hiszed el. Ő tudja, hogy nem hiszed el, és mégis elmondja még egyszer.';
    return'Elmondod. Bencét, a sárga cetlit, Imrét. Detti hallgat, aztán azt mondja: „Ha megtalálod, és ki van száradva, ne itasd meg egyszerre. Lassan, kortyonként. És hívj engem, bármikor.” Felírja a mobilszámát a kezedre, golyóstollal, pedig tudod.';
  },
  annaKoltozes(S){
    if((S.drinks||0)>0){S.f.anna_varunk=S.t;return'Sokáig néz. „Ma ittál.” Nem kérdés. „Kérdezd meg újra, amikor egy egész hónapja nem.” Megcsókol. „Nem megyek sehova. De beköltözni sem.”'}
    S.f.anna_koltozik=S.t;return'Detti sokáig nem válaszol. Aztán: „A macskám utálni fogja a lépcsőt.” Ez igen. Mindketten tudjátok.';
  },
  hintKata(S){
    if(!S.docs.cella)return'„Bence telefonja. Kikérem a celláját, most. Ő tanította nekem, hogyan kell gyorsan.” Megáll. „Nem. Én tanítottam neki.”';
    if(S.ev.utolso_hivas_2006&&!S.ev.szam_imre)return'„A 2006-os szám. Bence vasárnap kikérte. Kikérem újra.”';
    if((S.variant||'a')==='a'&&S.f.bokszos_gyanu&&!S.f.bokszos_kert)return'„Bokszos?” Rád néz. „A barátod. Dénes… hova szokott menni, ha egyedül akar lenni?”';
    if(S.docs.cella&&!S.f.bokszos_kert&&(S.variant||'a')!=='a')return'„Bence nem a Vasasnál maradt. Továbbment. Nézd meg, hol jelentkezett utoljára, és ki van ott közel.”';
    return'„Megtaláljuk. Muszáj.”';
  },
  hintHalasz(S){
    if(S.ev.klubgyuru&&!S.ev.bajnok1998)return'„Egy klubgyűrű 1998-ból. A Csepeli Vasasnak volt egy bajnokcsapata. A teremben biztos kint van a fotó.”';
    return'„Bence pénteken mattot adott nekem. Először.” Nem néz fel a mikroszkópból.';
  },
  feherJozan(S){
    const d=(S.drinks||0);
    if(S.f.aa_beszed&&d===0)return'„Hány napja?” Százhuszonkettő. „És ma?” Ma különösen nehéz. Bólint. „Akkor ma különösen ne. Holnap ráér holnap.”';
    if(d>0)return'Ránéz a kezedre. „Ittál.” Nem kérdés. „Bencéért teszed, vagy magadért?” Nem tudsz válaszolni.';
    return'„Hogy bírja, főhadnagy?” Nehezen. „Az jó. Akkor még érzi.”';
  },
  bokszosC5(S){
    const A=['Ültök egymás mellett. A ventilátor kavarja a meleget. Bokszos egyszer megszólal: „Emlékszel, amikor apád elkapott minket a Népligetben?” Aztán elhallgat, mintha most jutna eszébe, hogy apád már nem él.',
      '„Te tényleg nem iszol?” Kólát kérsz. Ő is. Huszonöt év alatt egyszer sem láttad kólát inni.',
      'Bokszos a pohárba néz. „Mit csinálnál, ha a legjobb barátod valami szörnyűt tett volna, réges-régen?” Mielőtt válaszolhatnál, feláll, és kimegy cigizni. Nem jön vissza.'];
    S.f.bc=(S.f.bc||0)+1;return A[(S.f.bc-1)%A.length];
  },
  sanyiC5(S){
    if(S.f.bence_halott)return'Ülsz a körben. Valaki egy halott testvérről beszél. Te nem beszélsz. Sanyi a végén nem mond semmit, csak melléd ül, és fél órán át ott marad. Ez az este nem iszol. Csak ez az este.';
    return'Ülsz a körben. Valaki egy elveszített munkáról beszél, valaki egy lányról. Te elmondod, hogy egy kollégád eltűnt, és hogy a legjobb barátod talán hazudott neked húsz évig. Sanyi a végén azt mondja: „A hazugságot nem te találtad ki, testvér. Csak elhitted. Az más.”';
  },
  liliOtthon(S){
    const A=['Lili Chopint játszik, aztán abbahagyja. „Megtalálod Bencét?” Igen. Nem tudod, igaz-e. Ő is tudja, hogy nem tudod.',
      'Lili teát főz, ránéz az órára. „Ma is későn jöttél.” Nem szemrehányás. „Hagytam vacsorát.” Hagyott.',
      '„Nagyapa mindig azt mondta, hogy a jó rendőr az, aki emlékszik.” Lili lapoz a kottában. „Te emlékszel?” Most kezdesz.'];
    S.f.lo=(S.f.lo||0)+1;S.crave=Math.max(0,S.crave-10);return A[(S.f.lo-1)%A.length];
  }
},
rejectExtra:{},
bonus:function(S){const b=[];if(S.f.bence_mentve)b.push([10,'Bence él']);if(S.f.bence_halott)b.push([-20,'Bence meghalt']);if(S.f.denes_bevall)b.push([5,'Bevallottad a 2006-os alibit']);if((S.drinks||0)===0)b.push([5,'Egy kortyot sem ittál']);return b},
solveGoal:{$v:{a:["gyuru_bokszos","bokszos_ut","imre_szama","alibi_hamis","inditek_szakitas"],b:["gyuru_major","major_ut","ildiko_budakeszi","major_viszony","bence_tudta"],c:["gyuru_erzsebet","uvegnyak","erzsebet_hazudott","erzsebet_inditek","bence_tudta"],d:["kulcs_lengyel","lengyel_0140","lengyel_ott","lengyel_feltekeny","bence_tudta"]}},

end:{
 title:function(S){const ok=S.verd.v1&&S.verd.v1.ok;return ok?(S.f.bence_mentve?"Ügy lezárva":"Ügy lezárva – de túl későn"):"Ügy lezárva – de nem úgy"},
 multi:function(S){
  const V=S.verd,ok=v=>V[v]&&V[v].ok;let t="";
  if(S.f.bence_mentve)t+="<p>Bencét kiszáradva, félájultan hozod ki a kunyhóból. A mentőben a kezedet szorítja, és azt mondja: „Ne haragudj, hogy nélküled kezdtem.” Azt mondod neki, hogy legközelebb ne. Tudod, hogy legközelebb is így lesz. Pont ezért lesz jó rendőr.</p>";
  else if(S.f.bence_halott)t+="<p>Tóth Bencét kedden temetik, Kőbányán. Szép Viktória beszél, és egyszer elcsuklik a hangja. Halász sakk-készletet tesz a koporsóra. Te a sor végén állsz, és arra gondolsz, hogy vasárnap este aludtál, amikor Bence írt neked.</p>";
  const vv=S.variant||"a";
  if(ok("v1")){
    if(vv==="a")t+="<p>Szikszai Imre a kihallgatóban mindent elmond, és a végén megkérdezi: „Bejössz hozzám, Dénes? Néha?” Nem tudod, mit válaszolj. Bólintasz.</p><p>Lengyel Ildikót huszonegy év után eltemetik. Lengyel Tamás eljön, és a sír mellett áll, egyedül. Huszonegy évig mindenki őt hitte gyilkosnak.</p>";
    else if(vv==="b")t+="<p>Major Gábor a kihallgatóban az ügyvédje helyett beszél. Mindent elmond: a kaput, a bőröndöt, a medence peremét, Újpestet hajnalban. A leveleket, amiket huszonegy évig őrzött, a présház egyik hordójában találjátok meg. Majorné a tárgyaláson az első sorban ül, egyenes háttal, és egyszer sem néz a férjére.</p><p>Lengyel Ildikót huszonegy év után eltemetik. A temetésen ott van Imre, Lengyel Tamás, és te. Hárman, akiket huszonegy évig gyanúsítottak, vagy akik gyanúsítottak. Senki nem mond semmit.</p>";
    else if(vv==="c")t+="<p>Majorné Erzsébetet a kerti fotelből viszik be, a kendőjével a vállán. A kihallgatáson néha félbehagyja a mondatot. Az orvosszakértő szerint nem színlel. A bíróság végül kezelést rendel el, nem börtönt. Major Gábort bűnpártolásért és Bence elrablásáért ítélik el. Ő az ítélet után is csak a feleségéről beszél.</p><p>Lengyel Ildikót huszonegy év után eltemetik. A sírnál Imre áll, egyedül, egy gyűrűvel a zsebében, amit soha nem adott oda.</p>";
    else t+="<p>Lengyel Tamás a kihallgatóban nem tagad. Huszonegy évig mindenki azt hitte, ő volt. Huszonegy évig azt mondta mindenkinek, hogy nem. Most azt mondja: „Legalább már nem kell hazudnom.” A régi vontatót a bontó hátsó udvarán találjátok meg, egy ponyva alatt. Soha nem merte szétszedni.</p><p>Lengyel Ildikót huszonegy év után eltemetik. A sírnál Imre áll. Te mellette. Ő sír, te nem tudsz.</p>";
  }else if(V.v1){
    t+="<p>Az ügyészség vádat emel, a tárgyaláson a vádat ejtik. Lengyel Ildikó aktája visszakerül a polcra. "+({a:"Bokszos még egy évig ül a Hordóban a sarokasztalnál, aztán egy nap nem jön be többet.",b:"Major Gábor nyáron eladja a budakeszi villát. A medencét betemetik.",c:"Majorné Erzsébet ősszel egy szanatóriumba költözik. Major minden vasárnap meglátogatja, egy üveg borral.",d:"Lengyel Tamás bontója tovább működik a vasút mellett. A kutya ugat, ha rendőrautó jár arra."}[vv])+"</p>";
  }
  if(S.f.bence_halott&&!ok("v2")&&!ok("v1"))t+="<p>Bence gyilkosa szabadon jár. Tudod, ki az. Nem tudod bizonyítani.</p>";
  if(S.f.denes_bevall)t+="<p>Szép Viktória nem írta fel, amit mondtál. Te igen. Egy lapra, kézzel, ahogy apád szokta: „2006. július 14. Hamisan tanúskodtam. Nem emlékeztem. Ez nem mentség.” Beteszed apád régi jegyzetfüzetébe.</p>";
  else if(S.ev.hamis_alibi)t+="<p>A 2006-os alibiről senkinek nem beszélsz. Apád huszonegy évig hallgatott miattad. Most te hallgatsz miatta. Nem tudod eldönteni, melyik a rosszabb.</p>";
  if(S.f.lili_becs)t+="<p>Lili a koncert után a művészbejárónál vár. „Eljöttél.” Ezúttal nem kérdés, és nem csodálkozás. Csak megállapítás.</p>";
  else if(S.f.lili_marad)t+="<p>Este Lili zongorázik, te a konyhában ülsz, és hallgatod. Egyszer abbahagyja, kijön, és szó nélkül megölel. Aztán visszamegy játszani.</p>";
  if((S.drinks||0)===0)t+="<p>Százhuszonöt napja nem ittál. Ma este is a gyűlésre mész. Nem Bencéért, nem Imréért, nem apádért. Magadért. Csak a mai nap.</p>";
  else t+="<p>Ma este a Hordóban ülsz. A sarokasztal üres. Laci tölt, és nem kérdez. Te sem.</p>";
  if(S.f.anna_egyutt&&S.f.bence_mentve)t+="<p>A sürgősségin Detti vár, kesztyűben. Ő látja el Bencét, és ő mondja meg neked éjjel kettőkor a folyosón: „Kiszáradás, agyrázkódás, egy bordája repedt. Élni fog.” Aztán leül melléd a műanyag székre, és a fejét a válladra hajtja.</p>";
  else if(S.f.anna_tanacs&&S.f.bence_mentve)t+="<p>Ahogy Detti mondta: lassan, kortyonként. Bence a mentőben azt kérdezi, ki tanította ezt. Elmondod. „Hívd fel” — mondja Bence. Felhívod.</p>";
  if(S.f.anna_koltozik)t+="<p>Augusztusban Detti beköltözik, egy macskával és két doboz orvosi könyvvel. A macska utálja a lépcsőt. Lili szerint "+(S.f.lili_marad?"jó, hogy végre valaki rendet rak a konyhában":"jó, hogy végre van valaki, aki felhív, ha nem eszel")+".</p>";
  else if(S.f.anna_varunk)t+="<p>Detti nem költözik be. Még nem. Minden este felhív, hogy hány napja. Egyszer majd igent mond. Ezen múlik.</p>";
  return t;
 },
 fired:"<p>Az ügyet más viszi tovább. Téged szabadságra küldenek, „pihenni”.</p><p>Otthon ülsz, a ventilátor kavarja a meleget. A telefonodon még mindig ott Bence vasárnapi üzenete. Nem törlöd ki.</p>"
}
};
