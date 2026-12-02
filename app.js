'use strict';
(()=>{
/* =========================================================
   Antiradar BG — cameras, average-speed zones, navigation
   ========================================================= */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
const DEF={lang:(navigator.language||'').toLowerCase().startsWith('bg')?'bg':'en',sec:120,voice:true,beep:true,cont:true,vib:true,veh:'car',tSpeed:true,tAvg:true,tRed:true,tMobile:true,dirOnly:true,mapTheme:'dark',mapMode:'3d',overWarn:true,rType:'fast',avMw:false,avUnp:false,traffic:true,bigAlert:true,bvol:80,vvol:100};
const S=Object.assign({},DEF,LS.get('abg_set',{}));if(S.mapTheme!=='light')S.mapTheme='dark';if(S.mapMode!=='2d')S.mapMode='3d';
const save=()=>LS.set('abg_set',S);

/* ---------- text ---------- */
const T={
en:{start:'Start',stop:'Stop',report:'+ Camera',gps_wait:'GPS…',gps_ok:'GPS ±{a} m',gps_off:'GPS off',gps_den:'No GPS',camsChip:'{n} cams',demoChip:'DEMO',
tabRadar:'Radar',tabMap:'Map',tabZones:'Zones',
next:'Next camera',none_ahead:'No cameras ahead',idle:'Tap Start before you drive',no_cams:'No camera data yet — Settings → Update cameras',
speed:'Speed camera',avg:'Average-speed zone',avg_from:'Average-speed zone start',avg_to:'Average-speed zone end',red:'Red-light camera',mobile:'Mobile radar',user:'My camera',
eta:'≈ {s} at this speed',km:'km',m:'m',kmw:'kilometres',mw:'metres',su:'s',minu:'min',hm:'{h} h {m} min',mm:'{m} min',
v1:'{type} in {dist}. Limit {lim}.',v1n:'{type} in {dist}.',v2:'Camera in 300 metres.',v2zone:'Zone starts in 300 metres.',v2over:'Slow down! Limit {lim}.',
updating:'Downloading every camera in Bulgaria…',updated:'Updated: {n} cameras',upd_fail:'Download failed — check internet and try again',
denied:'Location permission denied — allow it in the phone settings for this app',nogeo:'This phone/browser has no GPS access',need_gps:'Wait for GPS first, then report',saved:"Saved — you'll get alerts for it",
repTitle:'Report a camera here',repFixedT:'Fixed camera',repFixedS:'Saved permanently on this phone',repMobileT:'Mobile radar / police',repMobileS:'Disappears after 3 hours',
z_avg:'Average',z_max:'You can do',z_wait:'Measuring…',z_safe:'Safe',z_watch:'Careful',z_over:'Slow down!',z_lost:'Over the limit',
z_left:'{d} to the end',z_time:'{t} in zone',z_lostTrack:'Left the zone — measurement stopped',
zv_in:'Average speed zone. Limit {lim}. Length {len}.',zv_watch:'Careful. Average {avg}. Keep under {max}.',zv_over:'Slow down! Average {avg}, limit {lim}. Keep under {max}.',zv_lost:'Your average is already over the limit for this zone.',
zv_out:'Zone finished. Average {avg}, limit {lim}.',zv_ok:'Within the limit.',zv_bad:'Over the limit.',zv_endsoon:'Zone ends in {d}. Average {avg}.',
dir_east:'eastbound',dir_west:'westbound',dir_north:'northbound',dir_south:'southbound',
zl_search:'Search road or town',zl_info:'{n} official zones · data from {d}',zl_noHist:'No zones driven yet. Every zone you pass is saved here with your average.',zl_last:'last',zl_none:'Nothing found',
h_line:'{dur} · top {vmax} km/h',zl_zones:'Zones',zl_hist:'History',
veh:'Vehicle',car:'Car',truck:'Truck',bus:'Bus',moto:'Moto',
settings:'Settings',lang:'Language',warn:'Warn me before a camera',voice:'Voice',beep:'Beeps',cont:'Keep beeping until I pass the camera',vib:'Vibration',types:'Camera types',dirOnly:'Only cameras facing my direction',
data:'Data',camData:'Cameras: {n} · {d}',never:'not downloaded yet',updateBtn:'Update cameras',zoneData:'Average-speed zones: {n} · {d}',zonesBtn:'Update zones',zUpToDate:'Zones are up to date',zUpdated:'Zones updated: {n}',
mine:'My cameras',mineCount:'{n} saved on this phone',exp:'Copy / share mine',imp:'Import',clear:'Delete mine',paste:'Paste a list here, then tap Import',copied:'Copied — send it to a friend',imported:'Imported {n} cameras',badImport:"That doesn't look like a camera list",cleared:'Deleted',
demoTitle:'Test drive (demo)',demoCam:'Camera',demoZone:'Speed zone',demoRoute:'My route',demoNote:'Simulates driving so you can see and hear the alerts at home. Stop it with Stop.',demo_done:'Demo finished',demoSoon:'Demo started — the first warning comes in about 10 seconds',
histClear:'Clear zone history',
about:'Radarche. Cameras © OpenStreetMap contributors (ODbL), refreshed every 6 hours. Average-speed zones: official BG TOLL list via SrednaBG (MIT licence), refreshed daily. Data can be incomplete — mobile radars only show if you or a friend report them. Always drive within the limit.',
started:'Radarche is on',limitX:'Limit {v} km/h',zLimits:'Car {car} · Truck {truck} · Bus {bus} · Moto {moto}',verified:'Checked {d}',
where:'Where to?',searching:'Searching…',noRes:'No results',searchFail:'Search failed — check internet',routing:'Finding the best routes…',routeFail:"Couldn't find a route — check internet",routesTo:'Routes to {n}',goNav:'Go',fastest:'Fastest',fewest:'Fewest cameras',
noTraffic:'Routes use road speeds, without live traffic.',arrived:'You have arrived',rerouting:'Recalculating route',inD:'In {d}',etaLine:'Arrive {t} · {d} · {k}',recenter:'Recenter',allBg:'All Bulgaria',pinned:'Selected point',mapNet:'The map needs internet',waitGps:'Waiting for GPS…',noGpsYet:'No GPS signal yet — try again outside',
mapInfo:'{n} cameras · {z} zones · tap the map to plan a route',routeHere:'Route here',mapFail:"The map can't run on this device",mapTheme:'Map',themeAuto:'Auto',themeLight:'Light',themeDark:'Dark',sndTitle:'Sound',sndTest:'Test sound',testPhrase:'Test. Speed camera in 500 metres.',sndInfo:'Beeps: {a} · voices on phone: {v} · {l} voice: {ok}',yes:'yes',no:'NO',ok:'working',noVoice:'No voice for this language on your phone — see Settings → Sound',noVoiceHelp:'Your phone has no voice for this language, so alerts are only beeps. Fix: phone Settings → General management → Text-to-speech → Preferred engine: Speech Services by Google → install voice data for the language. Menu names differ a little between phones.',navStart:"Let's go. About {d}.",
camsN1:'1 camera',camsN:'{n} cameras',zonesN1:'1 zone',zonesN:'{n} zones',bgTitle:'Radarche is on',bigAck:'GOT IT',bvolL:'Beep volume',vvolL:'Voice volume',bigHint:'Tap anywhere — beeping stops, you go back to Waze',bigSet:'Full-screen warning over other apps',ovTitle:'Show warnings over Waze',ovText:'To jump in front of Waze with a big warning, Android needs the permission “Display over other apps”. Tap Allow, find Радарче and switch it on, then come back.',ovAllow:'Allow',ovLater:'Later',ovOk:'Over other apps: allowed',ovNo:'Over other apps: NOT allowed',zBigT:'Slow down — average-speed zone',zDoneT:'Zone finished · {road}',zDoneB:'Average {avg} km/h · limit {lim}.',zBigB:'Average {avg} · limit {lim} · keep under {max}',dataLine:'{n} cameras + {z} zones · updated {d} · {k} new — tap',justNow:'just now',minAgo:'{m} min ago',hAgo:'{h} h ago',newTitle:'New cameras',newNone:'No cameras added in the last 4 months.',newBadge:'NEW',addedOn:'added/updated {d}',fromYou:'{d} from you',onMap:'Map',newNote:'Cameras come from OpenStreetMap (updated by drivers), the official BG TOLL zone list and your own reports. The list refreshes every 6 hours.',newFound:'{n} new cameras added',newFound1:'1 new camera added',bgMsg:'Watching for cameras and zones while you use other apps',chAlert:'Camera alerts',chLive:'Distance to camera',nZoneB:'Average {avg} · you can do {max} · {left} left',nOver:'SLOW DOWN — over the limit',bgTitleS:'Background mode',bgNote:'Alerts keep working with Waze open or the screen off. On Samsung: phone Settings → Apps → Radarche → Battery → Unrestricted.',bgBtn:'Battery settings',ttsInstall:'Install a voice',nativeFail:'Could not start background tracking',testNotif:'Test notification',st_on:'Radarche is on',st_off:'Paused · tap to start',st_wait:'Finding GPS…',st_den:'No GPS access',paused:'Paused — tap the top button to start again',rep:'Report',opts:'Options',mapH:'Map',mapView:'View',theme:'Theme',overWarn:'Chime when I go over the road limit',newBtn:'{n} cameras + {z} zones · updated {d}',newBtn2:'{k} new cameras in the last 4 months',newBtn1:'1 new camera in the last 4 months',startNav:'Start',andThen:'then',whereQ:'Where to?',yourLoc:'Your location',later:'Later',avoid:'Avoid',routeType:'Route',rFast:'Fastest',rShort:'Shortest',avMw:'Motorways',avUnp:'Unpaved roads',apply:'Show routes',noMw:'No motorways',best:'Best',bestRoute:'Best route',trafOk:'Normal traffic',trafDelay:'Traffic: +{m} min',noTrafKey:'No live traffic — add a TomTom key in Options',viaL:'via {v}',recentT:'Recent',sNoKey:'Without a TomTom key search is weaker and routes have no traffic. Tip: long-press the map to pick a point.',keyBad:'The TomTom key does not work — using routes without traffic',ttH:'TomTom (traffic and routes)',ttNote:'Paste your free TomTom key. It stays only on this phone.',ttPh:'Paste the key here',ttSave:'Save and check',ttNone:'No key: search and routes without traffic.',ttUntested:'Key saved — tap Save and check.',ttTesting:'Checking the key…',ttRoutes:'routes',ttTraffic:'traffic map',ttSearchL:'search',ttBad:'Routes do not work with this key — check that you copied all of it.',trafficL:'Traffic on the map (red = jam)'},
bg:{start:'Старт',stop:'Стоп',report:'+ Камера',gps_wait:'GPS…',gps_ok:'GPS ±{a} м',gps_off:'GPS изкл.',gps_den:'Няма GPS',camsChip:'{n} камери',demoChip:'ДЕМО',
tabRadar:'Радар',tabMap:'Карта',tabZones:'Зони',
next:'Следваща камера',none_ahead:'Няма камери напред',idle:'Натисни Старт преди да тръгнеш',no_cams:'Още няма данни — Настройки → Обнови камерите',
speed:'Камера за скорост',avg:'Зона за средна скорост',avg_from:'Начало на зона за средна скорост',avg_to:'Край на зона за средна скорост',red:'Камера на светофар',mobile:'Мобилен радар',user:'Моя камера',
eta:'≈ {s} при тази скорост',km:'км',m:'м',kmw:'километра',mw:'метра',su:'с',minu:'мин',hm:'{h} ч {m} мин',mm:'{m} мин',
v1:'{type} след {dist}. Ограничение {lim}.',v1n:'{type} след {dist}.',v2:'Камера след 300 метра.',v2zone:'Зоната започва след 300 метра.',v2over:'Намали! Ограничение {lim}.',
updating:'Тегля всички камери в България…',updated:'Обновено: {n} камери',upd_fail:'Неуспешно — провери интернета и опитай пак',
denied:'Няма разрешение за локация — разреши го в настройките на телефона',nogeo:'Този телефон/браузър няма достъп до GPS',need_gps:'Изчакай GPS и тогава докладвай',saved:'Запазено — ще те предупреждава за нея',
repTitle:'Докладвай камера тук',repFixedT:'Стационарна камера',repFixedS:'Запазва се завинаги на телефона',repMobileT:'Мобилен радар / полиция',repMobileS:'Изчезва след 3 часа',
z_avg:'Средна',z_max:'Можеш до',z_wait:'Измервам…',z_safe:'Спокойно',z_watch:'Внимавай',z_over:'Намали!',z_lost:'Над лимита',
z_left:'Остават {d}',z_time:'{t} в зоната',z_lostTrack:'Излезе от зоната — измерването спря',
zv_in:'Зона за средна скорост. Ограничение {lim}. Дължина {len}.',zv_watch:'Внимание. Средната ти скорост е {avg}. Карай до {max}.',zv_over:'Намали! Средната ти скорост е {avg} при ограничение {lim}. Карай до {max}.',zv_lost:'Средната ти скорост вече е над лимита за тази зона.',
zv_out:'Край на зоната. Средна скорост {avg} при ограничение {lim}.',zv_ok:'В лимита си.',zv_bad:'Над лимита.',zv_endsoon:'Край на зоната след {d}. Средната ти скорост е {avg}.',
dir_east:'посока изток',dir_west:'посока запад',dir_north:'посока север',dir_south:'посока юг',
zl_search:'Търси път или град',zl_info:'{n} официални зони · данни от {d}',zl_noHist:'Още няма преминати зони. Всяка зона, през която минеш, се записва тук със средната ти скорост.',zl_last:'последно',zl_none:'Няма резултати',
h_line:'{dur} · максимум {vmax} км/ч',zl_zones:'Зони',zl_hist:'История',
veh:'Превозно средство',car:'Кола',truck:'Камион',bus:'Автобус',moto:'Мотор',
settings:'Настройки',lang:'Език',warn:'Предупреди ме преди камера',voice:'Глас',beep:'Звуков сигнал',cont:'Пиукай постоянно, докато подмина камерата',vib:'Вибрация',types:'Видове камери',dirOnly:'Само камери в моята посока',
data:'Данни',camData:'Камери: {n} · {d}',never:'още не са изтеглени',updateBtn:'Обнови камерите',zoneData:'Зони за средна скорост: {n} · {d}',zonesBtn:'Обнови зоните',zUpToDate:'Зоните са актуални',zUpdated:'Зоните са обновени: {n}',
mine:'Моите камери',mineCount:'{n} запазени на телефона',exp:'Копирай / сподели',imp:'Импортирай',clear:'Изтрий моите',paste:'Постави списък тук и натисни Импортирай',copied:'Копирано — прати го на приятел',imported:'Добавени {n} камери',badImport:'Това не прилича на списък с камери',cleared:'Изтрито',
demoTitle:'Тестово каране (демо)',demoCam:'Камера',demoZone:'Зона',demoRoute:'Моят маршрут',demoNote:'Симулира шофиране, за да видиш и чуеш предупрежденията вкъщи. Спираш го със Стоп.',demo_done:'Демото приключи',demoSoon:'Демото тръгна — първото предупреждение идва след ~10 секунди',
histClear:'Изчисти историята',
about:'Радарче. Камери © OpenStreetMap contributors (ODbL), обновяват се на всеки 6 часа. Зони за средна скорост: официалният списък на БГ ТОЛ чрез SrednaBG (MIT лиценз), обновяват се всеки ден. Данните може да са непълни — мобилните радари се виждат само ако ти или приятел ги докладвате. Винаги карай в ограничението.',
started:'Радарчето е включено',limitX:'Ограничение {v} км/ч',zLimits:'Кола {car} · Камион {truck} · Автобус {bus} · Мотор {moto}',verified:'Проверено {d}',
where:'Къде отиваш?',searching:'Търся…',noRes:'Няма резултати',searchFail:'Търсенето не успя — провери интернета',routing:'Търся най-добрите маршрути…',routeFail:'Не намерих маршрут — провери интернета',routesTo:'Маршрути до {n}',goNav:'Тръгни',fastest:'Най-бърз',fewest:'Най-малко камери',
noTraffic:'Маршрутите са по скоростите на пътищата, без трафик на живо.',arrived:'Пристигнахте',rerouting:'Преизчислявам маршрута',inD:'След {d}',etaLine:'Пристигане {t} · {d} · {k}',recenter:'Центрирай',allBg:'Цяла България',pinned:'Избрана точка',mapNet:'Картата изисква интернет',waitGps:'Изчаквам GPS…',noGpsYet:'Още няма GPS сигнал — опитай навън',
mapInfo:'{n} камери · {z} зони · докосни картата за маршрут',routeHere:'Маршрут дотук',mapFail:'Картата не може да се зареди на това устройство',mapTheme:'Карта',themeAuto:'Авто',themeLight:'Светла',themeDark:'Тъмна',sndTitle:'Звук',sndTest:'Тест на звука',testPhrase:'Тест. Камера за скорост след 500 метра.',sndInfo:'Бипкане: {a} · гласове в телефона: {v} · глас на {l}: {ok}',yes:'има',no:'НЯМА',ok:'работи',noVoice:'Няма български глас в телефона — виж Настройки → Звук',noVoiceHelp:'В телефона няма български глас за четене, затова чуваш само бипкане. Оправяне: Настройки на телефона → Общо управление → Изход текст-към-говор (Text-to-speech) → Предпочитан модул: Google (Услуги за говор от Google) → инсталирай гласови данни → Български. Имената на менютата може леко да се различават.',navStart:'Тръгваме. Пътят е около {d}.',
camsN1:'1 камера',camsN:'{n} камери',zonesN1:'1 зона',zonesN:'{n} зони',bgTitle:'Радарчето е включено',bigAck:'РАЗБРАХ',bvolL:'Сила на пиукането',vvolL:'Сила на гласа',bigHint:'Докосни където и да е — пиукането спира и се връщаш в Waze',bigSet:'Голямо предупреждение на цял екран над други приложения',ovTitle:'Показване над Waze',ovText:'За да изскача над Waze с голямо предупреждение, Android иска разрешение „Показване върху други приложения“. Натисни Разреши, намери Радарче и го включи, после се върни тук.',ovAllow:'Разреши',ovLater:'По-късно',ovOk:'Над други приложения: разрешено',ovNo:'Над други приложения: НЕ е разрешено',zBigT:'Намали — зона за средна скорост',zDoneT:'Край на зоната · {road}',zDoneB:'Средна {avg} км/ч · лимит {lim}.',zBigB:'Средна {avg} · лимит {lim} · карай до {max}',dataLine:'{n} камери + {z} зони · обновено {d} · {k} нови — виж',justNow:'току-що',minAgo:'преди {m} мин',hAgo:'преди {h} ч',newTitle:'Нови камери',newNone:'Няма добавени камери през последните 4 месеца.',newBadge:'НОВА',addedOn:'добавена/обновена {d}',fromYou:'{d} от теб',onMap:'Карта',newNote:'Камерите идват от OpenStreetMap (обновява се от шофьори), официалния списък с тол зони на БГ ТОЛ и твоите доклади. Списъкът се обновява на всеки 6 часа.',newFound:'Добавени {n} нови камери',newFound1:'Добавена 1 нова камера',bgMsg:'Следи за камери и зони, докато ползваш други приложения',chAlert:'Предупреждения за камери',chLive:'Разстояние до камерата',nZoneB:'Средна {avg} · можеш до {max} · остават {left}',nOver:'НАМАЛИ — над ограничението',bgTitleS:'Работа на заден план',bgNote:'Предупрежденията работят и с отворен Waze или заключен екран. За Samsung: Настройки на телефона → Приложения → Радарче → Батерия → Без ограничения.',bgBtn:'Настройки на батерията',ttsInstall:'Инсталирай глас',nativeFail:'Не успях да пусна следенето на заден план',testNotif:'Тестово известие',st_on:'Радарче работи',st_off:'Пауза · докосни за старт',st_wait:'Търся GPS…',st_den:'Няма достъп до GPS',paused:'Пауза — докосни горния бутон, за да тръгне пак',rep:'Докладвай',opts:'Опции',mapH:'Карта',mapView:'Изглед',theme:'Тема',overWarn:'Сигнал, когато карам над ограничението на пътя',newBtn:'{n} камери + {z} зони · обновено {d}',newBtn2:'{k} нови камери за последните 4 месеца',newBtn1:'1 нова камера за последните 4 месеца',startNav:'Старт',andThen:'и после',whereQ:'Накъде?',yourLoc:'Вашата локация',later:'По-късно',avoid:'Избягвай',routeType:'Маршрут',rFast:'Най-бърз',rShort:'Най-кратък',avMw:'Магистрали',avUnp:'Черни пътища',apply:'Покажи маршрутите',noMw:'Без магистрали',best:'Най-добър',bestRoute:'Най-добър маршрут',trafOk:'Нормален трафик',trafDelay:'Трафик: +{m} мин',noTrafKey:'Без трафик на живо — добави TomTom ключ в Опции',viaL:'през {v}',recentT:'Последни',sNoKey:'Без TomTom ключ търсенето е по-слабо, а маршрутите са без трафик. Съвет: задръж пръст на картата, за да избереш точка.',keyBad:'TomTom ключът не работи — ползвам маршрути без трафик',ttH:'TomTom (трафик и маршрути)',ttNote:'Постави безплатния си TomTom ключ. Остава само на този телефон.',ttPh:'Постави ключа тук',ttSave:'Запази и провери',ttNone:'Няма ключ: търсене и маршрути без трафик.',ttUntested:'Ключът е запазен — натисни Запази и провери.',ttTesting:'Проверявам ключа…',ttRoutes:'маршрути',ttTraffic:'трафик на картата',ttSearchL:'търсене',ttBad:'Маршрутите не работят с този ключ — провери дали си го копирал целия.',trafficL:'Трафик на картата (червено = задръстване)'}};
const t=(k,o)=>{let s=T[S.lang]&&T[S.lang][k];if(s==null)s=T.en[k];if(s==null)s=k;return o?s.replace(/\{(\w+)\}/g,(_,x)=>o[x]==null?'':o[x]):s};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{const m=String(v==null?'':v).match(/\d+/);return m?+m[0]:null};
const loc=()=>S.lang==='bg'?'bg-BG':'en-GB';
const dec=x=>S.lang==='bg'?String(x).replace('.',','):String(x);

/* ---------- Android app (Capacitor): background GPS, notifications, native sound + voice ---------- */
const CAP=window.Capacitor,NATIVE=!!(CAP&&CAP.isNativePlatform&&CAP.isNativePlatform());
const plug=n=>{if(!NATIVE)return null;try{return(CAP.Plugins&&CAP.Plugins[n])||(CAP.registerPlugin&&CAP.registerPlugin(n))||null}catch(e){return null}};
const BGP=plug('BackgroundGeolocation'),LNP=plug('LocalNotifications'),TTSP=plug('TextToSpeech'),NAP=plug('NativeAudio'),APPP=plug('App'),OVP=plug('Overlay'),BEEP=plug('Beeper');
let bgWatch=null,appVisible=true,ttsLangs=[],nbCount=0,notif={key:'',t:0};
const NOTIF_ID=7001;
async function nativeInit(){
  if(!NATIVE)return;
  document.documentElement.classList.add('native');
  try{await NAP.configure({fade:false,focus:false})}catch(e){}
  for(const id of SNDS){try{await NAP.preload({assetId:id,assetPath:'public/snd/'+id+'.wav',audioChannelNum:1,isUrl:false,volume:S.bvol/100})}catch(e){console.warn('preload',id,e)}}
  applyBeepVol();
  try{await LNP.createChannel({id:'cam_alert',name:t('chAlert'),importance:5,visibility:1,vibration:true,lights:true,lightColor:'#E3342F',sound:'alert.wav'})}catch(e){console.warn('channel',e)}
  try{await LNP.createChannel({id:'cam_live',name:t('chLive'),importance:2,visibility:1,vibration:false})}catch(e){console.warn('channel',e)}
  try{const r=await TTSP.getSupportedLanguages();ttsLangs=(r&&r.languages)||[]}catch(e){}
  if(APPP){
    try{APPP.addListener('appStateChange',st=>{appVisible=!!(st&&st.isActive);if(appVisible){clearNotif();if(OVP)OVP.canDrawOverlays().then(r=>{ovGranted=!!(r&&r.granted);renderSet()}).catch(()=>{})}})}catch(e){}
    try{APPP.addListener('backButton',()=>{if(!$('#bigAlert').hidden){ackBig()}else if(!$('#searchSheet').hidden){closeSearch()}else if(planOn&&rep.hidden){exitPlan()}else if(!rep.hidden||!set.hidden||!$('#newSheet').hidden||!$('#ovSheet').hidden){closeSheets();$('#ovSheet').hidden=true}else APPP.minimizeApp()})}catch(e){}
  }
}
document.addEventListener('visibilitychange',()=>{appVisible=document.visibilityState==='visible';if(appVisible)clearNotif()});
async function startNativeWatch(){
  if(!BGP||bgWatch!=null)return true;
  try{if(LNP)await LNP.requestPermissions()}catch(e){}
  try{
    const r=BGP.addWatcher({backgroundTitle:t('bgTitle'),backgroundMessage:t('bgMsg'),requestPermissions:true,stale:false,distanceFilter:0},(loc,err)=>{
      if(err){if(err.code==='NOT_AUTHORIZED'){msg(t('denied'));try{BGP.openSettings()}catch(e){}}return}
      if(!loc||demoT)return;
      onPos({coords:{latitude:loc.latitude,longitude:loc.longitude,accuracy:loc.accuracy,speed:loc.speed,heading:loc.bearing},timestamp:loc.time||Date.now()});
    });
    bgWatch=r&&typeof r.then==='function'?await r:r;return true;
  }catch(e){console.warn('bg watch',e);msg(t('nativeFail'));return false}
}
function stopNativeWatch(){setLoop(null);if(BGP&&bgWatch!=null){try{BGP.removeWatcher({id:bgWatch})}catch(e){}bgWatch=null}clearNotif()}
function nbeep(id){if(NAP&&S.beep)try{NAP.play({assetId:id}).catch(()=>{})}catch(e){}}
const SNDS=['b1','b2','b3','alarm','chime','l1','l2','l3','l4','la'];
function applyBeepVol(){if(BEEP){try{BEEP.setVolume({volume:Math.max(0,Math.min(1,S.bvol/100))}).catch(()=>{})}catch(e){}}if(!NAP)return;for(const id of SNDS){try{NAP.setVolume({assetId:id,volume:Math.max(0,Math.min(1,S.bvol/100))}).catch(()=>{})}catch(e){}}}
let loopId=null;
/* beep rhythm for each level: interval in ms, sound, optional alternate sound (two-tone alarm) */
const LOOPS={l1:[700,'b1'],l2:[400,'b1'],l3:[250,'b1'],l4:[130,'hi'],la:[110,'hi','lo']};
function setLoop(id){
  if(id===loopId)return;loopId=id;
  if(!BEEP)return;
  try{
    if(!id)BEEP.stop().catch(()=>{});
    else{const L=LOOPS[id];BEEP.start({interval:L[0],sound:L[1],alt:L[2]||null,volume:Math.max(0,Math.min(1,S.bvol/100))}).catch(()=>{})}
  }catch(e){}
}
/* continuous radar-detector beeping, played natively so it never stutters in the background */
function nativeBeepTick(){
  if(!NATIVE)return;
  if(!S.beep||!S.cont||!running||performance.now()<quietUntil){setLoop(null);return}
  if(zone&&zone.status==='over'){setLoop(zone.ack?null:'l2');return}
  const s=next&&st.get(next.c.id);
  if(!s||s.stage<1||s.passed||s.ack){setLoop(null);return}
  if(next.c.t==='avg'&&next.c.role==='to'&&!(zone&&!zone.ack&&zone.z.id===next.c.zone&&(zone.status==='watch'||zone.status==='over'))){setLoop(null);return}
  const ad=Math.max(250,spd*S.sec),fr=Math.min(1,next.d/ad),over=next.c.max&&!next.c.zone&&spd*3.6>next.c.max+3&&next.d<Math.max(400,spd*25);
  setLoop(over?'la':next.d<300?'l4':fr<.3?'l3':fr<.6?'l2':'l1');
}
function postNotif(key,title,body,loud,hush){
  if(!LNP)return;const now=Date.now(),isNew=notif.key!==key;
  if(!isNew&&!loud&&now-notif.t<1500)return;notif={key,t:now};
  try{LNP.schedule({notifications:[{id:NOTIF_ID,title,body,largeBody:body,channelId:(isNew||loud)&&!hush?'cam_alert':'cam_live',smallIcon:'ic_stat_antiradar',iconColor:'#E3342F',autoCancel:true,isExactNotification:false,foreground:true}]}).catch(e=>console.warn('notif',e))}catch(e){}
}
function clearNotif(){if(!notif.key)return;notif={key:'',t:0};try{LNP&&LNP.cancel({notifications:[{id:NOTIF_ID}]}).catch(()=>{})}catch(e){}}
function notifyTick(){
  if(!NATIVE||!LNP||!running)return;
  if(appVisible){clearNotif();return}
  if(zone){
    const c=zoneCalc(last?last.t:Date.now());
    postNotif('z'+zone.z.id+(zone.status==='over'?'!':''),t('avg')+' · '+zone.z.road+' · '+c.lim+' km/h',t('nZoneB',{avg:c.s<150?'—':Math.round(c.avg),max:zone.status==='wait'?'—':Math.max(0,Math.floor(c.maxNow)),left:fmtDist(c.rem)}),false,!!zone.ack);
    return;
  }
  if(next){
    const s=st.get(next.c.id),c=next.c;
    if(s&&s.stage>0&&!s.passed&&!(c.t==='avg'&&c.role==='to')){
      const over=c.max&&!c.zone&&spd*3.6>c.max+3&&next.d<Math.max(400,spd*25);
      postNotif(c.id+':'+s.stage+(over?'!':''),t(typeKey(c))+(c.max?' · '+c.max+' km/h':''),fmtDist(next.d)+(spd>3?' · '+t('eta',{s:fmtSec(next.d/spd)}):'')+(over?' · '+t('nOver'):''),false,!!s.ack);
      return;
    }
  }
  clearNotif();
}
function nativeVoiceOK(){return!ttsLangs.length||ttsLangs.some(l=>String(l).toLowerCase().startsWith(S.lang))}

/* ---------- geo ---------- */
const ER=6371000,rad=Math.PI/180;
const dist=(a,b,c,d)=>{const p=(c-a)*rad,q=(d-b)*rad,h=Math.sin(p/2)**2+Math.cos(a*rad)*Math.cos(c*rad)*Math.sin(q/2)**2;return 2*ER*Math.asin(Math.min(1,Math.sqrt(h)))};
const brg=(a,b,c,d)=>{const y=Math.sin((d-b)*rad)*Math.cos(c*rad),x=Math.cos(a*rad)*Math.sin(c*rad)-Math.sin(a*rad)*Math.cos(c*rad)*Math.cos((d-b)*rad);return(Math.atan2(y,x)/rad+360)%360};
const adiff=(a,b)=>{const d=Math.abs(a-b)%360;return d>180?360-d:d};
const dest=(lat,lon,br,m)=>{const d=m/ER,b=br*rad,p1=lat*rad,l1=lon*rad,p2=Math.asin(Math.sin(p1)*Math.cos(d)+Math.cos(p1)*Math.sin(d)*Math.cos(b)),l2=l1+Math.atan2(Math.sin(b)*Math.sin(d)*Math.cos(p1),Math.cos(d)-Math.sin(p1)*Math.sin(p2));return[p2/rad,l2/rad]};
const segDT=(px,py,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy;let q=L?((px-a[0])*dx+(py-a[1])*dy)/L:0;q=q<0?0:q>1?1:q;return[Math.hypot(a[0]+q*dx-px,a[1]+q*dy-py),q]};
const brgXY=(a,b)=>(Math.atan2(b[0]-a[0],b[1]-a[1])/rad+360)%360;

/* ---------- formatting ---------- */
const fmtDist=d=>d>=1000?dec((d/1000).toFixed(d>=10000?0:1))+' '+t('km'):Math.round(d/10)*10+' '+t('m');
const sayDist=d=>d>=950?dec(Math.round(d/100)/10)+' '+t('kmw'):Math.max(50,Math.round(d/50)*50)+' '+t('mw');
const fmtSec=s=>{s=Math.max(0,Math.round(s));return s<60?s+' '+t('su'):Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' '+t('minu')};
const fmtDur=s=>{const m=Math.max(1,Math.round(s/60));return m>=60?t('hm',{h:Math.floor(m/60),m:m%60}):t('mm',{m})};
const fmtClock=ms=>new Date(ms).toLocaleTimeString(loc(),{hour:'2-digit',minute:'2-digit'});
const fmtDay=v=>{const d=new Date(v);return isNaN(d)?String(v):d.toLocaleDateString(loc(),{day:'numeric',month:'short',year:'numeric'})};
const fmtDate=ms=>new Date(ms).toLocaleDateString(loc(),{day:'numeric',month:'short'})+', '+fmtClock(ms);
const camsTxt=n=>n===1?t('camsN1'):t('camsN',{n});
const zonesTxt=n=>n===1?t('zonesN1'):t('zonesN',{n});

/* ---------- camera data: OpenStreetMap via Overpass ---------- */
const BB='(41.2,22.3,44.25,28.7)';
const Q='[out:json][timeout:90];(node["highway"="speed_camera"]'+BB+';node["enforcement"]'+BB+';)->.n;rel["type"="enforcement"]'+BB+'->.r;(node(r.r:"device");node(r.r:"from");node(r.r:"to");)->.m;(.n;.m;.r;);out meta;';
const Q2='[out:json][timeout:90];(node["highway"="speed_camera"]'+BB+';node["enforcement"]'+BB+';);out meta;';
const EPS=['https://overpass-api.de/api/interpreter','https://overpass.private.coffee/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://overpass.osm.jp/api/interpreter'];
const CARD={N:0,NNE:22.5,NE:45,ENE:67.5,E:90,ESE:112.5,SE:135,SSE:157.5,S:180,SSW:202.5,SW:225,WSW:247.5,W:270,WNW:292.5,NW:315,NNW:337.5};
const dirOf=v=>{if(v==null)return null;v=String(v).trim().toUpperCase().split(/[;,]/)[0];if(v in CARD)return CARD[v];if(!/^-?\d+(\.\d+)?$/.test(v))return null;const n=parseFloat(v);return((n%360)+360)%360};
const RANK={speed:1,red:2,avg:3};
function parseOSM(j){
  const nodes={},out=new Map();
  for(const e of j.elements||[])if(e.type==='node')nodes[e.id]=e;
  const add=(n,type,max,extra)=>{
    if(!n||n.lat==null)return;const tg=n.tags||{},prev=out.get(n.id);
    if(prev&&RANK[prev.t]>=RANK[type]){if(max&&!prev.max)prev.max=max;return}
    out.set(n.id,Object.assign({id:'o'+n.id,d:String(n.timestamp||'').slice(0,10),lat:+(+n.lat).toFixed(6),lon:+(+n.lon).toFixed(6),t:type,max:max||num(tg.maxspeed)||(prev&&prev.max)||null,dir:dirOf(tg.direction!=null?tg.direction:tg['camera:direction'])},extra||{}));
  };
  for(const e of j.elements||[]){
    if(e.type!=='relation')continue;const tg=e.tags||{},en=tg.enforcement||'',max=num(tg.maxspeed);
    for(const m of e.members||[]){
      if(m.type!=='node')continue;const n=nodes[m.ref];
      if(en==='average_speed'){if(m.role==='from'||m.role==='to'||m.role==='device')add(n,'avg',max,{rel:e.id,role:m.role})}
      else if(en==='traffic_signals'){if(m.role==='device')add(n,'red',max)}
      else if(en==='maxspeed'||en==='mindistance'){if(m.role==='device')add(n,'speed',max)}
    }
  }
  for(const n of Object.values(nodes)){
    const tg=n.tags||{};
    if(tg.highway==='speed_camera'||tg.enforcement==='maxspeed')add(n,'speed',null);
    else if(tg.enforcement==='traffic_signals')add(n,'red',null);
    else if(tg.enforcement==='average_speed')add(n,'avg',null);
  }
  return[...out.values()];
}
let cams=LS.get('abg_cams',null)||{ts:0,list:[]};
let pins=LS.get('abg_pins',[]);
let busy=false;
function grab(ep,q,ms){
  const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),ms);
  return fetch(ep,{method:'POST',body:'data='+encodeURIComponent(q),headers:{'Content-Type':'application/x-www-form-urlencoded'},signal:ctl.signal})
    .then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(j=>{const l=parseOSM(j);if(!l.length)throw new Error('empty');return l})
    .finally(()=>clearTimeout(to));
}
const BGLIM={'bg:urban':50,'bg:rural':90,'bg:motorway':140,'bg:trunk':120,'bg:living_street':20};
const limOf=v=>{if(v==null)return null;v=String(v).trim().toLowerCase();if(BGLIM[v])return BGLIM[v];const m=v.match(/^(\d{2,3})(\s*mph)?$/);return m?(m[2]?Math.round(+m[1]*1.609):+m[1]):null};
async function enrichLimits(list){
  const miss=list.filter(c=>!c.max&&c.t!=='avg'&&/^o\d+$/.test(c.id));if(!miss.length)return 0;
  const q='[out:json][timeout:60];node(id:'+miss.map(c=>c.id.slice(1)).join(',')+')->.c;way(around.c:30)[highway][maxspeed];out tags geom;';
  const j=await Promise.any(EPS.map(ep=>{const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),60000);return fetch(ep,{method:'POST',body:'data='+encodeURIComponent(q),headers:{'Content-Type':'application/x-www-form-urlencoded'},signal:ctl.signal}).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).finally(()=>clearTimeout(to))}));
  const ways=(j.elements||[]).filter(w=>w.type==='way'&&w.geometry&&w.geometry.length>1).map(w=>({lim:limOf((w.tags||{}).maxspeed),g:w.geometry})).filter(w=>w.lim);
  let n=0;
  for(const c of miss){
    const kx=Math.cos(c.lat*rad)*111320,ky=110540,px=c.lon*kx,py=c.lat*ky;let bd=31,bl=null;
    for(const w of ways)for(let i=0;i<w.g.length-1;i++){const a=w.g[i],b=w.g[i+1];if(Math.abs(a.lat-c.lat)>.003&&Math.abs(b.lat-c.lat)>.003)continue;const d=segDT(px,py,[a.lon*kx,a.lat*ky],[b.lon*kx,b.lat*ky])[0];if(d<bd){bd=d;bl=w.lim}}
    if(bl){c.max=bl;c.road=1;n++}
  }
  return n;
}
async function update(silent){
  if(busy)return;busy=true;if(!silent)msg(t('updating'));renderSet();
  let list=null;
  try{list=await Promise.any(EPS.map(ep=>grab(ep,Q,70000)))}catch(e){console.warn('full query failed',e)}
  if(!list){try{list=await Promise.any(EPS.map(ep=>grab(ep,Q2,60000)))}catch(e){console.warn('simple query failed',e)}}
  if(list){try{await enrichLimits(list)}catch(e){console.warn('limits',e)}}
  busy=false;
  if(list){const prev=new Set(cams.list.map(c=>c.id)),fresh=cams.list.length?list.filter(c=>!prev.has(c.id)).map(c=>c.id):[],keep=(cams.newIds||[]).filter(id=>list.some(c=>c.id===id)&&Date.now()-(cams.newAt||0)<14*DAY);
    cams={ts:Date.now(),list,newIds:fresh.length?fresh.concat(keep):keep,newAt:fresh.length?Date.now():(cams.newAt||0)};LS.set('abg_cams',cams);msg(fresh.length?t(fresh.length===1?'newFound1':'newFound',{n:fresh.length}):t('updated',{n:list.length}));afterData();return true}
  if(!silent)msg(t('upd_fail'));renderSet();return false;
}

/* ---------- average-speed zones (official BG TOLL list via SrednaBG, MIT) ---------- */
const ZURL='https://raw.githubusercontent.com/demosten-com/SrednaBG/main/backend/data/';
let zones=[],zMeta={v:''},zoneCams=[];
const zl=z=>(z.lim&&(z.lim[S.veh]||z.lim.car))||0;
function simplify(pts,tol){
  if(pts.length<3)return pts;
  const kx=Math.cos(pts[0][0]*rad)*111320,ky=110540,xy=pts.map(p=>[p[1]*kx,p[0]*ky]),keep=new Uint8Array(pts.length),stack=[[0,pts.length-1]];
  keep[0]=keep[pts.length-1]=1;
  while(stack.length){const[a,b]=stack.pop();let md=-1,mi=-1;for(let i=a+1;i<b;i++){const d=segDT(xy[i][0],xy[i][1],xy[a],xy[b])[0];if(d>md){md=d;mi=i}}if(md>tol){keep[mi]=1;stack.push([a,mi],[mi,b])}}
  return pts.filter((p,i)=>keep[i]);
}
function compactRemote(x){
  try{
    const sl=x.speed_limits||{},line=(x.centerline||[]).map(p=>[+(+p[0]).toFixed(5),+(+p[1]).toFixed(5)]).filter(p=>isFinite(p[0])&&isFinite(p[1]));
    if(line.length<2||!x.start||!x.end)return null;
    const pt=s=>({lat:+s.lat,lon:+s.lng,km:String(s.km_marker||''),name:String(s.settlement||''),nameL:String(s.settlement_latin||'')});
    return{id:String(x.id),road:String(x.road||''),roadL:String(x.road_latin||''),desc:String(x.description||''),dir:String(x.direction||''),s:pt(x.start),e:pt(x.end),len:+x.distance_m,lim:{car:num(sl.car),truck:num(sl.truck),bus:num(sl.bus),moto:num(sl.motorcycle)},type:String(x.road_type||''),ver:String(x.last_verified||''),line:simplify(line,3)};
  }catch(e){return null}
}
function prepZone(z){
  const ln=z.line,n=ln.length,kx=Math.cos(ln[0][0]*rad)*111320,ky=110540,xy=ln.map(p=>[p[1]*kx,p[0]*ky]),cum=[0];
  let a=90,b=-90,c=180,d=-180;
  for(let i=0;i<n;i++){if(i)cum.push(cum[i-1]+Math.hypot(xy[i][0]-xy[i-1][0],xy[i][1]-xy[i-1][1]));const p=ln[i];if(p[0]<a)a=p[0];if(p[0]>b)b=p[0];if(p[1]<c)c=p[1];if(p[1]>d)d=p[1]}
  let j=1;while(j<n-1&&cum[j]<40)j++;let k=n-2;while(k>0&&cum[n-1]-cum[k]<40)k--;
  return Object.assign({},z,{xy,cum,L:cum[n-1]||1,kx,ky,bb:[a,c,b,d],br0:brgXY(xy[0],xy[j]),br1:brgXY(xy[Math.max(0,k)],xy[n-1])});
}
function setZones(doc,store){
  const list=((doc&&doc.zones)||[]).filter(z=>z&&z.line&&z.line.length>1&&z.len>0&&z.lim&&z.s&&z.e).map(prepZone);
  if(list.length<5)return false;
  zones=list;zMeta={v:doc.version||''};
  if(store)LS.set('abg_zones',doc);
  buildZoneCams();return true;
}
function buildZoneCams(){
  zoneCams=[];
  for(const z of zones){const lim=zl(z);zoneCams.push({id:'zs_'+z.id,d:z.ver,t:'avg',role:'from',zone:z.id,lat:z.s.lat,lon:z.s.lon,max:lim,dir:z.br0},{id:'ze_'+z.id,d:z.ver,t:'avg',role:'to',zone:z.id,lat:z.e.lat,lon:z.e.lon,max:lim,dir:z.br1})}
}
async function loadZones(){
  const stored=LS.get('abg_zones',null);let bundled=null;
  try{bundled=await(await fetch('zones.json?v=4')).json()}catch(e){console.warn('bundled zones',e)}
  const pick=stored&&bundled?((stored.version||'')>=(bundled.version||'')?stored:bundled):(stored||bundled);
  if(pick)setZones(pick,false);
  afterData();
  if(navigator.onLine&&Date.now()-LS.get('abg_zchk',0)>DAY)checkZones(true);
}
async function checkZones(silent){
  LS.set('abg_zchk',Date.now());
  try{
    const v=await(await fetch(ZURL+'version.json',{cache:'no-store'})).json();
    if(v&&v.version&&v.version<=zMeta.v){if(!silent)msg(t('zUpToDate'));return}
    const doc=await(await fetch(ZURL+'zones.json',{cache:'no-store'})).json();
    const c={version:String(doc.version||''),zones:(doc.zones||[]).map(compactRemote).filter(Boolean)};
    if(setZones(c,true)){afterData();msg(t('zUpdated',{n:zones.length}))}else if(!silent)msg(t('upd_fail'));
  }catch(e){console.warn('zones update',e);if(!silent)msg(t('upd_fail'))}
  renderSet();
}
function allCams(){
  const now=Date.now(),n0=pins.length;pins=pins.filter(p=>p.t!=='mobile'||now-p.ts<3*3600e3);if(pins.length!==n0)LS.set('abg_pins',pins);
  const out=[],hasZ=zones.length>0;
  for(const c of cams.list){if(c.t==='speed'?!S.tSpeed:c.t==='red'?!S.tRed:c.t==='avg'?(hasZ||!S.tAvg):false)continue;out.push(c)}
  if(S.tAvg)for(const c of zoneCams)out.push(c);
  for(const p of pins){if(p.t==='mobile'&&!S.tMobile)continue;out.push(p)}
  return out;
}
const typeKey=c=>c.t==='avg'?(c.role==='from'?'avg_from':c.role==='to'?'avg_to':'avg'):c.t;
const COL={speed:'#e3342f',avg:'#f2b134',red:'#ff8a3d',mobile:'#ff5fa2',user:'#4fd1e0'};
function afterData(){renderCount();renderData();evaluate();renderSet()}

/* ---------- sound / voice ---------- */
let ac=null,acAt=0,hiddenAt=0,quietUntil=0,lastBeep=0,fixAt=0,voices=[];
function newCtx(){try{if(ac&&ac.close)ac.close().catch(()=>{})}catch(e){}ac=null;try{ac=new(window.AudioContext||window.webkitAudioContext)();acAt=Date.now()}catch(e){ac=null}}
function wakeAudio(){if(!ac||ac.state==='closed')newCtx();if(ac&&ac.state!=='running'){try{ac.resume()}catch(e){}}}
function tone(f,len,vol){wakeAudio();if(!ac)return;try{const o=ac.createOscillator(),g=ac.createGain(),s0=ac.currentTime+.01;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.0001,s0);g.gain.exponentialRampToValueAtTime(Math.max(.0002,(vol||.3)*S.bvol/100),s0+.008);g.gain.exponentialRampToValueAtTime(.0001,s0+len);o.connect(g);g.connect(ac.destination);o.start(s0);o.stop(s0+len+.02)}catch(e){}}
function loadVoices(){try{voices=speechSynthesis.getVoices()||[]}catch(e){voices=[]}}
const langVoice=()=>voices.find(v=>(v.lang||'').toLowerCase().replace('_','-').startsWith(S.lang));
const voiceOK=()=>NATIVE?nativeVoiceOK():(!voices.length||!!langVoice());
if('speechSynthesis'in window){loadVoices();try{speechSynthesis.addEventListener('voiceschanged',loadVoices)}catch(e){speechSynthesis.onvoiceschanged=loadVoices}}
function unlock(){
  if(!ac||ac.state==='closed'||hiddenAt>acAt)newCtx();wakeAudio();
  try{const b=ac.createBuffer(1,1,22050),src=ac.createBufferSource();src.buffer=b;src.connect(ac.destination);src.start(0)}catch(e){}
  loadVoices();
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')hiddenAt=Date.now()});
function beep(n,f){if(!S.beep)return;if(NATIVE){lastBeep=performance.now()+n*220;nbeep(n>=3?'alarm':n===2?'b2':'b1');return}wakeAudio();if(!ac)return;lastBeep=performance.now()+n*220;try{for(let i=0;i<n;i++){const o=ac.createOscillator(),g=ac.createGain(),s0=ac.currentTime+i*.22;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.0001,s0);g.gain.exponentialRampToValueAtTime(Math.max(.0002,.3*S.bvol/100),s0+.01);g.gain.exponentialRampToValueAtTime(.0001,s0+.17);o.connect(g);g.connect(ac.destination);o.start(s0);o.stop(s0+.19)}}catch(e){}}
let sq=[],speaking=false,spT=0,curU=null;
function say(txt){if(NATIVE&&TTSP){if(!S.voice||!txt)return;sq.push(txt);if(sq.length>3)sq.splice(0,sq.length-3);if(!speaking)speakNextNative();return}if(!S.voice||!('speechSynthesis'in window)||!txt)return;sq.push(txt);if(sq.length>3)sq.splice(0,sq.length-3);if(!speaking)speakNext()}
function speakNext(){
  const txt=sq.shift();if(!txt){speaking=false;curU=null;quietUntil=performance.now()+250;return}
  speaking=true;quietUntil=performance.now()+12000;
  try{
    const ss=speechSynthesis;if(!curU&&(ss.speaking||ss.pending))ss.cancel();
    const u=new SpeechSynthesisUtterance(txt);curU=u;u.lang=S.lang==='bg'?'bg-BG':'en-GB';
    const v=langVoice();if(v)u.voice=v;u.rate=1.05;u.volume=Math.max(0,Math.min(1,S.vvol/100));
    let done=false;const fin=()=>{if(done)return;done=true;clearTimeout(spT);setTimeout(speakNext,120)};
    u.onend=fin;u.onerror=ev=>{lastSpeechErr=(ev&&ev.error)||'error';fin()};spT=setTimeout(fin,Math.min(12000,2500+txt.length*90));
    setTimeout(()=>{try{ss.resume();ss.speak(u)}catch(e){fin()}},60);
  }catch(e){speaking=false;curU=null;quietUntil=0}
}
let lastSpeechErr='';
async function speakNextNative(){
  const txt=sq.shift();if(!txt){speaking=false;quietUntil=performance.now()+250;setTimeout(nativeBeepTick,300);return}
  speaking=true;quietUntil=performance.now()+15000;setLoop(null);
  try{await TTSP.speak({text:txt,lang:S.lang==='bg'?'bg-BG':'en-US',rate:1.0,pitch:1.0,volume:Math.max(0,Math.min(1,S.vvol/100)),category:'playback',queueStrategy:1})}catch(e){lastSpeechErr=String((e&&e.message)||e).slice(0,60)}
  setTimeout(speakNextNative,120);
}
function resetVoice(){sq=[];speaking=false;curU=null;clearTimeout(spT);if(NATIVE&&TTSP){try{TTSP.stop()}catch(e){}}try{if('speechSynthesis'in window){speechSynthesis.cancel();speechSynthesis.resume()}}catch(e){}quietUntil=0}
function vib(p){if(S.vib&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}}
function flash(){const el=$('#flash');if(!el)return;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
function alertOut(txt,n,f,v){beep(n,f);vib(v);flash();setTimeout(()=>say(txt),S.beep?n*230+80:0)}

/* ---------- tracking + camera alerts ---------- */
let running=false,watchId=null,last=null,spd=0,hdg=null,demoT=null,wake=null,next=null,nearby=[],aheadList=[],nearZones=[],zone=null,nav=null;
const st=new Map();
function onPos(p){
  const c=p.coords,now=p.timestamp||Date.now();
  let v=(c.speed!=null&&isFinite(c.speed)&&c.speed>=0)?c.speed:null,h=(c.heading!=null&&isFinite(c.heading)&&c.heading>=0)?c.heading:null;
  if(last){
    const d=dist(last.lat,last.lon,c.latitude,c.longitude),dt=(now-last.t)/1000;
    if(v==null&&dt>=.5){const cv=d/dt;v=cv<70?cv:null}
    if(v==null&&dt<.5)v=spd;
    if(h==null&&d>8)h=brg(last.lat,last.lon,c.latitude,c.longitude);
  }
  v=v||0;spd=last?spd*.35+v*.65:v;if(v<.5)spd=v;
  if(h!=null&&spd>1.5)hdg=h;
  last={lat:c.latitude,lon:c.longitude,t:now,acc:c.accuracy||0};fixAt=performance.now();
  if(!demoT)setStatus('on','st_on');
  if(nav)navUpdate();
  evaluate();zoneTick();roadTick();renderAll();
  bigTick();nativeBeepTick();notifyTick();
  if(mapOn&&appVisible)mapUpdate();
}
function evaluate(){
  if(!last){renderAll();return}
  const{lat,lon}=last,list=allCams(),near=[],ahead=[],alertDist=Math.max(250,spd*S.sec),seen=new Set(),onRoute=nav&&nav.off===0;
  for(const c of list){
    if(Math.abs(c.lat-lat)>.12||Math.abs(c.lon-lon)>.16)continue;
    const d=dist(lat,lon,c.lat,c.lon);if(d>12000)continue;
    const b=brg(lat,lon,c.lat,c.lon),o={c,d,b};near.push(o);
    let isAhead;
    if(onRoute){const cp=nav.camPos.get(c.id);isAhead=!!cp&&cp.pos>nav.pos-8;if(isAhead)o.d=Math.max(0,cp.pos-nav.pos)}
    else{
      isAhead=hdg==null?d<350:adiff(b,hdg)<=(d>1500?45:d>400?65:85);
      if(isAhead&&hdg!=null&&c.dir!=null&&(c.zone||S.dirOnly)&&adiff(c.dir,hdg)>(c.zone?70:100))isAhead=false;
    }
    if(isAhead&&c.zone&&c.role==='from'&&zone&&zone.z.id===c.zone)isAhead=false;
    if(isAhead)ahead.push(o);
  }
  ahead.sort((a,b)=>a.d-b.d);nearby=near;aheadList=ahead;
  nearZones=zones.filter(z=>lat>z.bb[0]-.08&&lat<z.bb[2]+.08&&lon>z.bb[1]-.11&&lon<z.bb[3]+.11);
  for(const a of ahead){
    seen.add(a.c.id);let s=st.get(a.c.id);if(!s){s={stage:0,d:a.d,was:true};st.set(a.c.id,s)}
    s.d=a.d;s.was=true;
    const quiet=a.c.t==='avg'&&a.c.role==='to'&&!(zone&&zone.z.id===a.c.zone);
    if(s.stage===0&&a.d<=alertDist&&(spd>=3||a.d<=250)){s.stage=1;if(!quiet)announce(a,1)}
    if(s.stage===1&&a.d<=300&&spd>=3){s.stage=2;if(!quiet)announce(a,2)}
  }
  for(const[id,s]of st){
    if(seen.has(id))continue;
    const n=near.find(x=>x.c.id===id);
    if(!n){st.delete(id);continue}
    if(s.was&&!s.passed&&s.d<450&&n.d<450){s.passed=true;if(s.stage>0&&!s.ack&&!(n.c.zone))beep(1,520)}
    s.d=n.d;if(n.d>Math.max(2500,alertDist*1.6))st.delete(id);
  }
  next=ahead[0]||null;
  const ns=next&&st.get(next.c.id),hot=!!(ns&&ns.stage>0&&!(next.c.t==='avg'&&next.c.role==='to'&&!(zone&&zone.z.id===next.c.zone)));
  document.body.classList.toggle('alert',hot);
  document.body.classList.toggle('pulse',!!(hot&&next.c.max&&spd*3.6>next.c.max+3&&!next.c.zone));
}
function announce(a,stage){
  const c=a.c,lim=c.max,inZ=zone&&c.t==='avg'&&c.role==='to'&&zone.z.id===c.zone;
  if(inZ){
    const zc=zoneCalc(last?last.t:Date.now());
    if(zone.ack){if(stage===1)say(t('zv_endsoon',{d:sayDist(a.d),avg:Math.round(zc.avg)}));return}
    if(stage===1)alertOut(t('zv_endsoon',{d:sayDist(a.d),avg:Math.round(zc.avg)}),2,880,[200,100,200]);
    else if(zc.avg>lim)alertOut(t('v2over',{lim}),4,1320,[400,100,400]);
    return;
  }
  const over=lim&&spd*3.6>lim+3,ss=st.get(c.id);
  if(ss&&ss.ack){if(stage===2)say(over&&!c.zone?t('v2over',{lim}):c.zone&&c.role==='from'?t('v2zone'):t('v2'));return}
  if(stage===1){alertOut(t(lim?'v1':'v1n',{type:t(typeKey(c)),dist:sayDist(a.d),lim}),2,880,[220,120,220]);showBig(a);return}
  else if(c.zone&&c.role==='from')alertOut(t('v2zone'),1,1040,[160]);
  else alertOut(over&&!c.zone?t('v2over',{lim}):t('v2'),over&&!c.zone?4:1,over&&!c.zone?1320:1040,over?[400,100,400,100,400]:[160]);
}

/* ---------- zone tracker ---------- */
function snapZone(z,lat,lon,i0,i1){
  const px=lon*z.kx,py=lat*z.ky,a=Math.max(0,i0|0),e=Math.min(z.xy.length-2,i1==null?z.xy.length-2:i1);let bd=1e18,bi=a,bt=0;
  for(let i=a;i<=e;i++){const r=segDT(px,py,z.xy[i],z.xy[i+1]);if(r[0]<bd){bd=r[0];bi=i;bt=r[1]}}
  return{d:bd,s:z.cum[bi]+bt*(z.cum[bi+1]-z.cum[bi]),i:bi,br:brgXY(z.xy[bi],z.xy[bi+1])};
}
function zoneCalc(now){
  const z=zone.z,el=Math.max(.5,(now-zone.t0)/1000),s=zone.s*z.len/z.L,lim=zl(z),tAllow=z.len/(lim/3.6),tLeft=tAllow-el,rem=Math.max(0,z.len-s);
  return{el,s,avg:s/el*3.6,lim,rem,tLeft,maxNow:tLeft>0?rem/tLeft*3.6:0};
}
function zoneTick(){
  if(!last||!zones.length)return;
  const now=last.t;
  if(zone){
    const z=zone.z,p=snapZone(z,last.lat,last.lon,zone.i-3,zone.i+120);
    if(p.d<Math.max(60,last.acc*2)){if(p.s>zone.s){zone.s=p.s;zone.i=p.i}zone.lastOn=now}
    const el=(now-zone.t0)/1000;
    if(el-zone.ls>=3){zone.ls=el;zone.smp.push([Math.round(el),Math.round(spd*3.6)])}
    zone.vmax=Math.max(zone.vmax,spd*3.6);
    if(zone.s>=z.L-20){finishZone(now);return}
    if(now-zone.lastOn>60000){zone=null;msg(t('z_lostTrack'));renderZone();return}
    zoneStatus(now);
    return;
  }
  if(!S.tAvg||spd<4||hdg==null)return;
  for(const z of nearZones){
    if(dist(last.lat,last.lon,z.s.lat,z.s.lon)>700)continue;
    const p=snapZone(z,last.lat,last.lon,0,60);
    if(p.d<Math.max(30,last.acc*1.5)&&p.s<450&&adiff(hdg,p.br)<45){
      zone={z,t0:now-p.s/Math.max(spd,5)*1000,s:p.s,i:p.i,lastOn:now,vmax:spd*3.6,smp:[],ls:-99,status:'',lastWarn:0,demo:!!demoT};
      st.delete('zs_'+z.id);
      alertOut(t('zv_in',{lim:zl(z),len:sayDist(z.len)}),2,700,[150,80,150]);
      zoneStatus(now);break;
    }
  }
}
function zoneStatus(now){
  const c=zoneCalc(now);let s;
  if(c.s<150)s='wait';else if(c.tLeft<=0)s='lost';else if(c.maxNow>=c.lim)s='safe';else if(c.maxNow>=c.lim*.9)s='watch';else s='over';
  const prev=zone.status,np=performance.now();zone.status=s;
  if(s===prev&&!(s==='over'&&np-zone.lastWarn>40000))return;
  if(s==='watch'&&prev!=='over'&&prev!=='lost'&&np-zone.lastWarn>20000){zone.lastWarn=np;alertOut(t('zv_watch',{avg:Math.round(c.avg),max:Math.floor(c.maxNow)}),1,1000,[150])}
  else if(s==='over'){zone.lastWarn=np;if(!zone.ack)showBigZone(c);alertOut(t('zv_over',{avg:Math.round(c.avg),lim:c.lim,max:Math.floor(c.maxNow)}),3,1300,[300,100,300])}
  else if(s==='lost'&&prev!=='lost'){zone.lastWarn=np;alertOut(t('zv_lost'),2,500,[400])}
}
function finishZone(now){
  const z=zone.z,el=Math.max(1,(now-zone.t0)/1000),avg=z.len/el*3.6,lim=zl(z),ok=avg<=lim;
  const smp=zone.smp,step=Math.max(1,Math.ceil(smp.length/120)),h=LS.get('abg_hist',[]);
  h.unshift({id:z.id,road:z.road,desc:z.desc,dir:z.dir,ts:Date.now(),avg:Math.round(avg*10)/10,lim,vmax:Math.round(zone.vmax),dur:Math.round(el),len:z.len,veh:S.veh,demo:zone.demo,smp:smp.filter((x,i)=>i%step===0)});
  LS.set('abg_hist',h.slice(0,100));
  alertOut(t('zv_out',{avg:Math.round(avg),lim})+' '+t(ok?'zv_ok':'zv_bad'),ok?1:3,ok?660:1300,[200]);
  msg(t('zv_out',{avg:Math.round(avg),lim}));
  if(NATIVE&&LNP&&!appVisible){const body=t('zDoneB',{avg:Math.round(avg),lim})+' '+t(ok?'zv_ok':'zv_bad');try{LNP.schedule({notifications:[{id:7002,title:t('zDoneT',{road:z.road}),body,largeBody:body,channelId:'cam_alert',smallIcon:'ic_stat_antiradar',iconColor:ok?'#4FD1E0':'#E3342F',autoCancel:true,isExactNotification:false,foreground:true}]}).catch(()=>{})}catch(e){}}
  zone=null;renderZone();
}

/* continuous radar-detector beeping */
setInterval(()=>{
  if(NATIVE||!running||!S.beep)return;
  const now=performance.now();if(now<quietUntil)return;
  if(zone&&S.cont&&zone.status==='over'){if(!zone.ack&&now-lastBeep>900){lastBeep=now;tone(1250,.06,.25)}return}
  if(!S.cont||!next)return;
  const s=st.get(next.c.id);if(!s||s.stage<1||s.passed||s.ack)return;
  if(next.c.t==='avg'&&next.c.role==='to'&&!(zone&&!zone.ack&&zone.z.id===next.c.zone&&(zone.status==='watch'||zone.status==='over')))return;
  const d=Math.max(0,next.d-spd*(now-fixAt)/1000),ad=Math.max(250,spd*S.sec),fr=Math.min(1,d/ad);
  const over=next.c.max&&!next.c.zone&&spd*3.6>next.c.max+3&&d<Math.max(400,spd*25),gap=over?120:d<300?130:120+fr*580;
  if(now-lastBeep<gap)return;lastBeep=now;
  tone(over?1500:d<300?1150:900,over?.07:.08,over?.35:.25);
},60);

/* ---------- full-screen warning with GOT IT ---------- */
let bigFor=null,broughtFront=false;
const bigEl=()=>$('#bigAlert');
function showBig(a){
  if(!S.bigAlert)return;bigFor=a.c.id;fillBig();bigEl().hidden=false;bigEl().classList.remove('zonebig');
  if(NATIVE&&!appVisible&&OVP){try{OVP.bringToFront().then(()=>{broughtFront=true}).catch(()=>{})}catch(e){}}
}
function showBigZone(c){
  if(!S.bigAlert)return;bigFor='zone';const el=bigEl();el.classList.add('zonebig');
  $('#bSign').textContent=c.lim;$('#bSign').className='bsign';$('#bType').textContent=t('zBigT');
  $('#bDist').textContent=Math.round(c.avg)+' '+(S.lang==='bg'?'км/ч':'km/h');$('#bEta').textContent=t('zBigB',{avg:Math.round(c.avg),lim:c.lim,max:Math.max(0,Math.floor(c.maxNow))});
  el.hidden=false;
  if(NATIVE&&!appVisible&&OVP){try{OVP.bringToFront().then(()=>{broughtFront=true}).catch(()=>{})}catch(e){}}
}
function fillBig(){
  if(!bigFor||bigFor==='zone')return;
  const a=aheadList.find(x=>x.c.id===bigFor),c=a?a.c:null;if(!c)return;
  const sg=$('#bSign');if(c.max){sg.className='bsign';sg.textContent=c.max}else{sg.className='bsign none';sg.textContent='!'}
  $('#bType').textContent=t(typeKey(c));$('#bDist').textContent=fmtDist(a.d);$('#bEta').textContent=spd>3?t('eta',{s:fmtSec(a.d/spd)}):'';
}
function hideBig(goBack){
  if(bigEl().hidden&&!bigFor)return;bigEl().hidden=true;bigFor=null;
  if(goBack&&NATIVE&&broughtFront&&APPP){try{APPP.minimizeApp()}catch(e){}}
  broughtFront=false;
}
function ackBig(){
  if(bigFor==='zone'){if(zone)zone.ack=true}
  else if(bigFor){const s=st.get(bigFor);if(s)s.ack=true}
  resetVoice();try{navigator.vibrate&&navigator.vibrate(0)}catch(e){}
  if(NATIVE)setLoop(null);
  hideBig(true);document.body.classList.remove('pulse');
}
function bigTick(){
  if(!bigFor)return;
  if(bigFor==='zone'){if(!zone||zone.status!=='over')hideBig(true);return}
  const s=st.get(bigFor);
  if(!s||s.passed||!aheadList.some(x=>x.c.id===bigFor))hideBig(true);else fillBig();
}
$('#bigAlert').addEventListener('click',ackBig);
/* ask once a day for “display over other apps” */
async function checkOverlay(force){
  if(!NATIVE||!OVP||!S.bigAlert)return;
  try{const r=await OVP.canDrawOverlays();ovGranted=!!(r&&r.granted)}catch(e){return}
  if(ovGranted)return;
  if(!force&&Date.now()-LS.get('abg_ovask',0)<864e5)return;
  LS.set('abg_ovask',Date.now());
  $('#ovTitle').textContent=t('ovTitle');$('#ovText').textContent=t('ovText');$('#ovAllow').textContent=t('ovAllow');$('#ovLater').textContent=t('ovLater');
  $('#ovSheet').hidden=false;
}
let ovGranted=null;
$('#ovAllow').onclick=()=>{$('#ovSheet').hidden=true;try{OVP&&OVP.requestPermission()}catch(e){}};
$('#ovLater').onclick=()=>{$('#ovSheet').hidden=true};

/* ---------- render ---------- */
function renderCount(){refreshMapData()}
function renderAll(){renderCard();renderZone()}
function renderCard(){
  const sp=Math.round(spd*3.6),ns=next&&st.get(next.c.id),camOver=!!(next&&next.c.max&&!next.c.zone&&sp>next.c.max+3&&ns&&ns.stage>0);
  $('#spd').textContent=running&&last?sp:'–';
  $('#speedBox').classList.toggle('over',camOver||RL.overN>=3);
  const rs=$('#roadLim');if(running&&RL.lim){rs.hidden=false;rs.textContent=RL.lim}else rs.hidden=true;
  const card=$('#card'),ad=Math.max(250,spd*S.sec);
  const show=!!(running&&next&&!(zone&&next.c.zone===zone.z.id)&&((ns&&ns.stage>0)||next.d<Math.max(1500,ad*1.3)));
  card.hidden=!show;if(!show)return;
  const c=next.c,lim=$('#lim'),road=c.zone?((zones.find(z=>z.id===c.zone)||{}).road||''):'';
  $('#ctype').textContent=t(typeKey(c))+(road?' · '+road:'');
  const cd=$('#cdist');cd.textContent=fmtDist(next.d);cd.classList.remove('txt');
  $('#ceta').textContent=spd>3?fmtSec(next.d/spd):'';
  if(c.max){lim.className='sign';lim.textContent=c.max}else{lim.className='sign none';lim.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-label="camera"><path d="M9 5h4v1.5h4.5A1.5 1.5 0 0 1 19 8v8a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 16V8a1.5 1.5 0 0 1 1.5-1.5H9z"/><circle cx="12" cy="12" r="3" fill="#27324a"/></svg>'}
}
function renderZone(){
  const p=$('#zpanel');
  if(!zone){p.hidden=true;return}
  const z=zone.z,c=zoneCalc(last?last.t:Date.now()),s=zone.status||'wait';
  p.hidden=false;p.className='zpanel '+s;
  $('#zroad').textContent=z.road+' · '+z.desc;$('#zstat').textContent=t('z_'+s);
  $('#zavgL').textContent=t('z_avg');$('#zmaxL').textContent=t('z_max');
  $('#zavg').textContent=c.s<150?'—':Math.round(c.avg);
  $('#zmax').textContent=s==='wait'?'—':s==='lost'?'0':c.maxNow>199?'199+':Math.floor(c.maxNow);
  $('#zlimS').textContent=c.lim;
  $('#zprog').style.width=Math.min(100,c.s/z.len*100).toFixed(1)+'%';
  $('#zleft').textContent=t('z_left',{d:fmtDist(c.rem)});$('#ztime').textContent=t('z_time',{t:fmtSec(c.el)});
}

/* ---------- map (MapLibre + OpenFreeMap, our own dark look) ---------- */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const STYLE='https://tiles.openfreemap.org/styles/liberty';
const BG_BOUNDS=[[22.3,41.2],[28.7,44.25]];
const mapOn=true;
let touching=false,map=null,mapLoaded=false,usedRaster=false,styleT=0,follow=true,meMk=null,pop=null,nextId=null,zoneOnId=null,rafM=0;
const PIN={speed:['#e3342f','cam'],red:['#ff8a3d','light'],avg:['#f2b134','watch'],mobile:['#ff5fa2','alert'],user:['#4fd1e0','star']};
const dark=()=>S.mapTheme!=='light';
function pinImage(col,gl){
  const W=48,H=60,k=2,cv=document.createElement('canvas');cv.width=W*k;cv.height=H*k;const g=cv.getContext('2d');g.scale(k,k);
  g.fillStyle='rgba(0,0,0,.38)';g.beginPath();g.ellipse(24,57,8,2.6,0,0,7);g.fill();
  g.beginPath();g.moveTo(24,55);g.bezierCurveTo(18,45,5,36,5,22);g.arc(24,22,19,Math.PI,0);g.bezierCurveTo(43,36,30,45,24,55);g.closePath();
  g.fillStyle=col;g.fill();g.lineWidth=3;g.strokeStyle='#fff';g.stroke();
  g.fillStyle='#fff';g.strokeStyle='#fff';g.lineCap='round';g.lineJoin='round';
  const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
  if(gl==='cam'){rr(12,15,24,15,3.5);g.fill();rr(17,11.5,8,5,1.5);g.fill();g.fillStyle=col;g.beginPath();g.arc(24,22.5,4.6,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(24,22.5,1.8,0,7);g.fill()}
  else if(gl==='light'){rr(18,8,12,28,4);g.fill();g.fillStyle=col;for(const y of[14,22,30]){g.beginPath();g.arc(24,y,3.2,0,7);g.fill()}}
  else if(gl==='watch'){g.lineWidth=3;g.beginPath();g.arc(24,24,9.5,0,7);g.stroke();g.fillRect(21.5,10,5,3.5);g.beginPath();g.moveTo(24,24);g.lineTo(24,17.5);g.moveTo(24,24);g.lineTo(28.5,26.5);g.stroke()}
  else if(gl==='alert'){rr(21.5,10,5,15,2.5);g.fill();g.beginPath();g.arc(24,30.5,2.8,0,7);g.fill()}
  else{g.beginPath();for(let i=0;i<10;i++){const r=i%2?4.6:10.5,a=-Math.PI/2+i*Math.PI/5;g.lineTo(24+Math.cos(a)*r,22.5+Math.sin(a)*r)}g.closePath();g.fill()}
  return g.getImageData(0,0,W*k,H*k);
}
const ME_SVG='<svg viewBox="0 0 56 56"><circle cx="28" cy="28" r="23" fill="rgba(79,209,224,.16)"/><circle cx="28" cy="28" r="17" fill="#0f1522" stroke="#fff" stroke-width="3"/><path d="M28 15.5 37.5 37 28 32.2 18.5 37z" fill="#4fd1e0" stroke="#4fd1e0" stroke-width="1.5" stroke-linejoin="round"/></svg>';
function rasterStyle(){
  return{version:8,sources:{osm:{type:'raster',tiles:['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],tileSize:256,maxzoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}},
    layers:[{id:'bg',type:'background',paint:{'background-color':dark()?'#151b27':'#eef0f3'}},{id:'osm',type:'raster',source:'osm',paint:dark()?{'raster-brightness-min':.92,'raster-brightness-max':.08,'raster-hue-rotate':200,'raster-saturation':-.55,'raster-contrast':.05}:{}}]};
}
function initMap(){
  const ML=window.maplibregl;
  if(!ML){$('#map').classList.add('nomap');hideBoot();return}
  try{map=new ML.Map({container:'map',style:STYLE,bounds:BG_BOUNDS,fitBoundsOptions:{padding:24},attributionControl:{compact:true},maxPitch:70,fadeDuration:0,pitchWithRotate:true})}
  catch(e){console.warn('map',e);map=null;$('#map').classList.add('nomap');msg(t('mapFail'));return}
  map.on('style.load',onStyle);
  map.on('error',e=>console.warn('map error',e&&e.error&&e.error.message));
  styleT=setTimeout(()=>{if(!mapLoaded){usedRaster=true;map.setStyle(rasterStyle())}},8000);
  map.on('movestart',e=>{if(e.originalEvent)setFollow(false)});
  /* the follow camera must never fight the driver's finger: pause it on touch, release it on a real drag */
  const cc=map.getCanvasContainer();let pd=null;
  cc.addEventListener('pointerdown',e=>{pd=[e.clientX,e.clientY];touching=true},true);
  cc.addEventListener('pointermove',e=>{if(pd&&follow&&Math.hypot(e.clientX-pd[0],e.clientY-pd[1])>6)setFollow(false)},true);
  const up=()=>{pd=null;touching=false;if(follow)kick()};cc.addEventListener('pointerup',up,true);cc.addEventListener('pointercancel',up,true);
  cc.addEventListener('wheel',()=>setFollow(false),{capture:true,passive:true});
  map.on('rotate',needle);
  for(const L of['cam-pin','cam-dot']){
    map.on('click',L,e=>{const f=e.features&&e.features[0];if(f)openPop(f.properties.id)});
    map.on('mouseenter',L,()=>{map.getCanvas().style.cursor='pointer'});map.on('mouseleave',L,()=>{map.getCanvas().style.cursor=''});
  }
  map.on('click','route-alt',e=>{const f=e.features&&e.features[0];if(f&&planOn)selectRoute(+f.properties.i)});
  map.on('contextmenu',e=>longPress(e.lngLat));
  {let lpT=0,lp=null;const clr=()=>{clearTimeout(lpT);lp=null};
   cc.addEventListener('touchstart',e=>{clr();if(e.touches.length!==1)return;const p=e.touches[0];lp=[p.clientX,p.clientY];lpT=setTimeout(()=>{if(!lp)return;const r=cc.getBoundingClientRect();longPress(map.unproject([lp[0]-r.left,lp[1]-r.top]));lp=null},650)},{passive:true});
   cc.addEventListener('touchmove',e=>{if(lp&&e.touches[0]&&Math.hypot(e.touches[0].clientX-lp[0],e.touches[0].clientY-lp[1])>10)clr()},{passive:true});
   cc.addEventListener('touchend',clr,{passive:true});cc.addEventListener('touchcancel',clr,{passive:true});}
  map.on('click','zone-hit',e=>{const f=e.features&&e.features[0];if(f&&!map.queryRenderedFeatures(e.point,{layers:['cam-pin','cam-dot']}).length)zonePop(f.properties.id,e.lngLat)});
}
function onStyle(){
  mapLoaded=true;clearTimeout(styleT);hideBoot();
  try{tint()}catch(e){console.warn('tint',e)}
  try{addLayers()}catch(e){console.warn('layers',e)}
  try{applyTraffic()}catch(e){}
  nextId=zoneOnId=null;refreshMapData();refreshRoutes();if(planOn)placeBubbles();mapUpdate();needle();
}
function localize(){
  for(const l of map.getStyle().layers||[]){
    if(l.type!=='symbol')continue;const tf=l.layout&&l.layout['text-field'];
    if(tf&&/name/.test(JSON.stringify(tf)))try{map.setLayoutProperty(l.id,'text-field',S.lang==='bg'?['coalesce',['get','name:bg'],['get','name']]:['coalesce',['get','name:en'],['get','name:latin'],['get','name']])}catch(e){}
  }
}
function tint(){
  if(usedRaster)return;
  localize();
  const P=(id,k,v)=>{try{map.setPaintProperty(id,k,v)}catch(e){}},Lo=(id,k,v)=>{try{map.setLayoutProperty(id,k,v)}catch(e){}};
  for(const l of map.getStyle().layers||[]){
    const id=l.id,sl=l['source-layer']||'',ty=l.type,s=(id+' '+sl).toLowerCase();
    if(ty==='symbol'&&(/poi|housenumber|aerodrome|aeroway/.test(s))){Lo(id,'visibility','none');continue}
    if(!dark())continue;
    if(ty==='background'){P(id,'background-color','#151b27');continue}
    if(ty==='fill'){
      if(l.paint&&l.paint['fill-pattern'])P(id,'fill-pattern',null);
      const c=sl==='water'?'#0c1320':sl==='building'?'#1e2637':/park|wood|forest|grass|wetland|landcover|scrub|farm/.test(s)?'#172029':sl==='aeroway'?'#1c2332':'#19202d';
      P(id,'fill-color',c);P(id,'fill-outline-color',c);continue}
    if(ty==='fill-extrusion'){P(id,'fill-extrusion-color','#232c3e');P(id,'fill-extrusion-opacity',.8);continue}
    if(ty==='line'){
      if(l.paint&&l.paint['line-pattern'])P(id,'line-pattern',null);
      let c='#2a3346';
      if(sl==='waterway'||/water|river|canal|stream/.test(s))c='#14233b';
      else if(sl==='boundary'||/boundary|admin/.test(s))c='#59637d';
      else if(/rail|transit|ferry/.test(s))c='#2c3548';
      else if(sl==='transportation'||/road|bridge|tunnel|highway|street/.test(s)){
        c=/casing|outline/.test(s)?'#0d1219':/motorway/.test(s)?'#7a8db5':/trunk|primary/.test(s)?'#5e6f96':/secondary|tertiary/.test(s)?'#47567a':/path|pedestrian|foot|cycle|track|steps|service/.test(s)?'#252e40':'#36425d';
      }
      P(id,'line-color',c);continue}
    if(ty==='symbol'){
      P(id,'text-color',sl==='water_name'?'#6d88b3':sl==='place'?'#e8edf5':'#b3bed0');
      P(id,'text-halo-color','#10151f');P(id,'text-halo-width',1.5);continue}
  }
}
function addLayers(){
  for(const k in PIN)if(!map.hasImage('pin-'+k))map.addImage('pin-'+k,pinImage(PIN[k][0],PIN[k][1]),{pixelRatio:2});
  if(!map.getSource('zones'))map.addSource('zones',{type:'geojson',data:zonesGJ()});
  if(!map.getSource('cams'))map.addSource('cams',{type:'geojson',data:camsGJ()});
  const firstSym=((map.getStyle().layers||[]).find(l=>l.type==='symbol')||{}).id;
  const W=(a,b,c)=>['interpolate',['linear'],['zoom'],6,a,11,b,16,c];
  map.addLayer({id:'zone-case',type:'line',source:'zones',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':dark()?'#1d1505':'#ffffff','line-width':W(3.5,7,14),'line-opacity':.95}},firstSym);
  map.addLayer({id:'zone-line',type:'line',source:'zones',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#f2b134','line-width':W(1.6,3.6,8)}},firstSym);
  map.addLayer({id:'zone-on',type:'line',source:'zones',filter:['==',['get','id'],''],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#3ddc97','line-width':W(2,4.5,9)}},firstSym);
  map.addLayer({id:'zone-hit',type:'line',source:'zones',paint:{'line-color':'#000','line-opacity':0,'line-width':W(10,18,28)}},firstSym);
  addRouteLayers(firstSym);
  map.addLayer({id:'next-ring',type:'circle',source:'cams',filter:['==',['get','id'],''],paint:{'circle-radius':['interpolate',['linear'],['zoom'],8,12,16,30],'circle-color':'rgba(227,52,47,.22)','circle-stroke-color':'#ff6b66','circle-stroke-width':2.5,'circle-pitch-alignment':'map'}});
  map.addLayer({id:'cam-dot',type:'circle',source:'cams',maxzoom:10.5,paint:{'circle-radius':['interpolate',['linear'],['zoom'],5,2.8,10.5,6],'circle-color':['match',['get','t'],'red','#ff8a3d','avg','#f2b134','mobile','#ff5fa2','user','#4fd1e0','#e3342f'],'circle-stroke-color':dark()?'#0f1522':'#ffffff','circle-stroke-width':1.4}});
  map.addLayer({id:'cam-pin',type:'symbol',source:'cams',minzoom:10.5,layout:{'icon-image':['concat','pin-',['get','t']],'icon-anchor':'bottom','icon-allow-overlap':true,'icon-ignore-placement':true,'icon-size':['interpolate',['linear'],['zoom'],10.5,.72,15,1],'symbol-sort-key':['get','k']}});
}
function camsGJ(){
  return{type:'FeatureCollection',features:allCams().filter(c=>!(c.zone&&c.role==='to')).map(c=>({type:'Feature',geometry:{type:'Point',coordinates:[c.lon,c.lat]},properties:{id:c.id,t:PIN[c.t]?c.t:'speed',k:-c.lat}}))};
}
function zonesGJ(){return{type:'FeatureCollection',features:S.tAvg?zones.map(z=>({type:'Feature',geometry:{type:'LineString',coordinates:z.line.map(p=>[p[1],p[0]])},properties:{id:z.id}})):[]}}
function refreshMapData(){
  if(!map||!mapLoaded)return;
  try{const a=map.getSource('cams');if(a)a.setData(camsGJ());const b=map.getSource('zones');if(b)b.setData(zonesGJ())}catch(e){console.warn(e)}
}
function closePop(){if(pop){try{pop.remove()}catch(e){}pop=null}}
function openPop(id){
  const c=allCams().find(x=>x.id===id);if(!c||!map)return;closePop();
  const z=c.zone&&zones.find(q=>q.id===c.zone),bits=[];
  if(c.max)bits.push(t('limitX',{v:c.max}));
  if(z)bits.push(z.road+' · '+z.desc);
  if(c.d)bits.push(t('addedOn',{d:fmtDay(c.d)}));
  if(last)bits.push(t('fromYou',{d:fmtDist(dist(last.lat,last.lon,c.lat,c.lon))}));
  pop=new maplibregl.Popup({offset:[0,-40],maxWidth:'280px',closeButton:true}).setLngLat([c.lon,c.lat]).setHTML('<b>'+esc(t(typeKey(c)))+'</b>'+bits.map(b=>'<div class="pm">'+esc(b)+'</div>').join('')).addTo(map);
}
function zonePop(id,ll){
  const z=zones.find(q=>q.id===id);if(!z||!map)return;closePop();
  pop=new maplibregl.Popup({maxWidth:'290px'}).setLngLat(ll).setHTML('<b>'+esc(t('avg'))+' · '+esc(z.road)+'</b><div class="pm">'+esc(z.desc)+'</div><div class="pm">'+esc(t('limitX',{v:zl(z)}))+' · '+esc(fmtDist(z.len))+'</div><div class="pm">'+esc(t('zLimits',{car:z.lim.car||'—',truck:z.lim.truck||'—',bus:z.lim.bus||'—',moto:z.lim.moto||'—'}))+'</div>').addTo(map);
}
function showOnMap(id){
  const c=allCams().find(x=>x.id===id);if(!c||!map)return;
  setFollow(false);map.flyTo({center:[c.lon,c.lat],zoom:15.5,duration:reduce?0:1400,essential:true});
  map.once('moveend',()=>openPop(id));
}
function needle(){
  const n=$('#needle');if(n)n.style.transform='rotate('+(map?-map.getBearing():0)+'deg)';
  $('#modeTxt').textContent=S.mapMode==='3d'?'3D':'2D';
}
function setFollow(on){
  follow=on;$('#recenter').hidden=on||!last;
  if(on)kick();
}
/* smooth camera: marker glides between GPS fixes, the map follows it every frame */
const cam={p:null,p0:null,p1:null,t0:0,dur:1000,h:0,ht:0,z:null,pitch:0,pt:0,pb:0};
function camTarget(){
  const H=window.innerHeight||700,kmh=spd*3.6,three=S.mapMode==='3d';
  const z=(kmh<20?16.6:kmh<50?16.2:kmh<80?15.6:kmh<110?15.1:14.6)-(three?0:.5);
  const eh=effHdg();return{z,pitch:three?58:0,h:eh!=null?eh:0,pt:three?Math.round(H*(nav?.52:.44)):Math.round(H*(nav?.56:.3)),pb:(three?90:140)+(nav?40:0)};
}
function moveMe(){
  if(!map||!last)return;
  if(!meMk){const el=document.createElement('div');el.className='me';el.innerHTML=ME_SVG;meMk=new maplibregl.Marker({element:el,rotationAlignment:'map',pitchAlignment:'map'}).setLngLat([last.lon,last.lat]).addTo(map);cam.p=[last.lon,last.lat];
    if(follow){const c=map.getCenter();cam.p=[c.lng,c.lat]}}
  const now=performance.now();
  cam.p0=cam.p||[last.lon,last.lat];cam.p1=[last.lon,last.lat];cam.dur=cam.t0?Math.max(300,Math.min(1200,now-cam.t0)):1200;cam.t0=now;
  {const eh=effHdg();if(eh!=null)cam.ht=eh}
  $('#recenter').hidden=follow;
  kick();
}
/* phone compass: while standing or crawling the arrow points where the phone points; once moving, GPS course takes over */
let compassH=null,compassAt=-1e9;
function effHdg(){return(spd*3.6<8||hdg==null)&&compassH!=null&&performance.now()-compassAt<3000?compassH:hdg}
function onOrient(e){
  let h=null;
  if(e.webkitCompassHeading!=null&&isFinite(e.webkitCompassHeading))h=+e.webkitCompassHeading;
  else if((e.absolute||e.type==='deviceorientationabsolute')&&e.alpha!=null&&isFinite(e.alpha))h=360-e.alpha;
  if(h==null)return;
  const so=(screen.orientation&&screen.orientation.angle)||+window.orientation||0;
  h=((h+so)%360+360)%360;
  const big=compassH==null||adiff(h,compassH)>=1.5;compassH=h;compassAt=performance.now();
  if(big&&spd*3.6<8&&cam.p1){cam.ht=h;kick()}
}
if('ondeviceorientationabsolute'in window)window.addEventListener('deviceorientationabsolute',onOrient,true);
else window.addEventListener('deviceorientation',onOrient,true);
function kick(){if(!rafM&&map)rafM=requestAnimationFrame(frame)}
function frame(){
  rafM=0;if(!map||!cam.p1)return;
  const now=performance.now(),k=reduce?1:Math.min(1,(now-cam.t0)/cam.dur),e=reduce?1:.12;
  cam.p=[cam.p0[0]+(cam.p1[0]-cam.p0[0])*k,cam.p0[1]+(cam.p1[1]-cam.p0[1])*k];
  let dh=((cam.ht-cam.h+540)%360)-180;cam.h=(cam.h+dh*(reduce?1:.15)+360)%360;
  meMk.setLngLat(cam.p);meMk.setRotation(cam.h);
  let busy=k<1||Math.abs(dh)>.5;
  if(follow&&!touching){
    const T=camTarget();if(cam.z==null){cam.z=map.getZoom();cam.pitch=map.getPitch();cam.pt=0;cam.pb=0;cam.b=map.getBearing()}
    cam.z+=(T.z-cam.z)*e*.6;cam.pitch+=(T.pitch-cam.pitch)*e;cam.pt+=(T.pt-cam.pt)*e;cam.pb+=(T.pb-cam.pb)*e;
    const db=((T.h-cam.b+540)%360)-180;cam.b=(cam.b+db*(reduce?1:.12)+360)%360;
    map.jumpTo({center:cam.p,zoom:cam.z,pitch:cam.pitch,bearing:cam.b,padding:{top:cam.pt,bottom:cam.pb,left:0,right:0}});
    busy=busy||Math.abs(T.z-cam.z)>.01||Math.abs(T.pitch-cam.pitch)>.3||Math.abs(db)>.3||Math.abs(T.pt-cam.pt)>1;
  }
  if(busy)rafM=requestAnimationFrame(frame);
}
function mapUpdate(){
  if(!map)return;
  if(last)moveMe();
  if(!mapLoaded)return;
  const ns=next&&st.get(next.c.id),nid=ns&&ns.stage>0&&!next.c.zone?next.c.id:'';
  if(nid!==nextId){nextId=nid;try{map.setFilter('next-ring',['==',['get','id'],nid])}catch(e){}}
  const zid=zone?zone.z.id:'';
  if(zid!==zoneOnId){zoneOnId=zid;try{map.setFilter('zone-on',['==',['get','id'],zid])}catch(e){}}
}
function setMapTheme(){if(!map)return;mapLoaded=false;usedRaster=false;map.setStyle(STYLE);clearTimeout(styleT);styleT=setTimeout(()=>{if(!mapLoaded){usedRaster=true;map.setStyle(rasterStyle())}},8000)}
$('#compass').onclick=()=>{
  S.mapMode=S.mapMode==='3d'?'2d':'3d';save();needle();
  if(last){cam.z=null;setFollow(true)}else if(map)map.easeTo({pitch:S.mapMode==='3d'?50:0,bearing:0,duration:reduce?0:600});
  renderSet();
};
$('#recenter').onclick=()=>{cam.z=null;setFollow(true)};
window.addEventListener('resize',()=>{if(follow)kick()});

/* ---------- speed limit of the road you are on (OpenStreetMap maxspeed) ---------- */
const RL={bb:null,ways:[],at:-1e9,busy:false,lim:null,limAt:0,overN:0,chimeAt:-1e9};
async function roadFetch(){
  RL.busy=true;RL.at=performance.now();
  const la=last.lat,lo=last.lon,b=[la-.025,lo-.034,la+.025,lo+.034];
  const q='[out:json][timeout:25];way('+b.map(x=>x.toFixed(4)).join(',')+')[highway~"^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street)(_link)?$"][maxspeed];out tags geom;';
  for(const ep of EPS){
    try{
      const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),30000);
      const r=await fetch(ep,{method:'POST',body:'data='+encodeURIComponent(q),headers:{'Content-Type':'application/x-www-form-urlencoded'},signal:ctl.signal}).finally(()=>clearTimeout(to));
      if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json();
      RL.ways=(j.elements||[]).filter(w=>w.type==='way'&&w.geometry&&w.geometry.length>1).map(w=>{const g=w.tags||{};return{g:w.geometry,lim:limOf(g.maxspeed),fw:limOf(g['maxspeed:forward']),bw:limOf(g['maxspeed:backward']),ow:g.oneway==='yes'||/^motorway/.test(g.highway||'')}}).filter(w=>w.lim||w.fw||w.bw);
      RL.bb=b;break;
    }catch(e){console.warn('road limit',e&&e.message)}
  }
  RL.busy=false;
}
function roadTick(){
  if(!last)return;
  const b=RL.bb,m=.007,now=performance.now();
  if((!b||last.lat<b[0]+m||last.lat>b[2]-m||last.lon<b[1]+m*1.4||last.lon>b[3]-m*1.4)&&!RL.busy&&now-RL.at>20000&&navigator.onLine!==false)roadFetch();
  const kx=Math.cos(last.lat*rad)*111320,ky=110540,px=last.lon*kx,py=last.lat*ky;let best=null,bd=Math.max(22,Math.min(40,(last.acc||10)*1.3));
  for(const w of RL.ways)for(let i=0;i<w.g.length-1;i++){
    const a=w.g[i],c=w.g[i+1];
    if((Math.abs(a.lat-last.lat)>.004&&Math.abs(c.lat-last.lat)>.004)||(Math.abs(a.lon-last.lon)>.006&&Math.abs(c.lon-last.lon)>.006))continue;
    const A=[a.lon*kx,a.lat*ky],B=[c.lon*kx,c.lat*ky],d=segDT(px,py,A,B)[0];if(d>=bd)continue;
    let v=w.lim;
    if(hdg!=null&&spd>3){const df=adiff(brgXY(A,B),hdg);if(df>35&&df<145)continue;const fwd=df<=35;if(w.ow&&!fwd)continue;if(fwd&&w.fw)v=w.fw;if(!fwd&&w.bw)v=w.bw}
    if(!v)continue;bd=d;best=v;
  }
  if(best){RL.lim=best;RL.limAt=now}else if(now-RL.limAt>12000)RL.lim=null;
  RL.overN=RL.lim&&spd*3.6>RL.lim+5?RL.overN+1:0;
  const camHot=next&&(st.get(next.c.id)||{}).stage>0;
  if(RL.overN>=3&&S.overWarn&&running&&!camHot&&!zone&&now>quietUntil&&now-RL.chimeAt>30000){RL.chimeAt=now;overChime()}
}
function overChime(){
  if(!S.beep)return;
  if(NATIVE){nbeep('chime')}else{tone(1320,.09,.22);setTimeout(()=>tone(1760,.12,.22),140)}
  vib([90,60,90]);
}

/* ---------- search, routes, navigation ----------
   With a TomTom key: TomTom search + routes with live traffic (classic Routing v1, or Orbis v2 if the key only allows that).
   Without a key: Photon search + OSRM routes (no traffic). Directions are shown on screen only (no voice). */
const TT='https://api.tomtom.com';
const ttKey=()=>String(LS.get('abg_tt','')||'').trim();
let resItems=[],routeOpts=[],selRoute=0,destP=null,bubbles=[],planOn=false,qSeq=0,qT=0,ttMode=LS.get('abg_ttmode','v1'),ttStat=LS.get('abg_ttstat',null);
function fetchJ(u,ms,opt){
  const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),ms||20000);
  return fetch(u,Object.assign({signal:ctl.signal},opt||{})).then(r=>{if(!r.ok){const e=new Error('HTTP '+r.status);e.status=r.status;throw e}return r.json()}).finally(()=>clearTimeout(to));
}
const ICON={pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>'};

/* search screen */
function openSearch(){closeSheets();closePop();$('#searchSheet').hidden=false;const q=$('#q');q.placeholder=t('whereQ');q.value='';$('#qx').hidden=true;showRecent();setTimeout(()=>{try{q.focus()}catch(e){}},80)}
function closeSearch(){$('#searchSheet').hidden=true;try{$('#q').blur()}catch(e){}}
$('#where').onclick=openSearch;
$('#sBack').onclick=closeSearch;
$('#q').addEventListener('input',()=>{clearTimeout(qT);const v=$('#q').value.trim();$('#qx').hidden=!v;if(v.length<2){showRecent();return}qT=setTimeout(()=>search(v),350)});
$('#q').addEventListener('keydown',e=>{if(e.key!=='Enter')return;clearTimeout(qT);const v=$('#q').value.trim();if(resItems[0]&&!resItems[0].recent)pickDest(resItems[0]);else if(v.length>1)search(v)});
$('#qx').onclick=()=>{$('#q').value='';$('#qx').hidden=true;showRecent();try{$('#q').focus()}catch(e){}};
$('#results').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b)pickDest(resItems[+b.dataset.i])});
async function photon(v,ref){
  let u='https://photon.komoot.io/api/?limit=8&bbox=22.3,41.2,28.7,44.25&q='+encodeURIComponent(v);
  if(ref)u+='&lat='+ref.lat.toFixed(4)+'&lon='+ref.lon.toFixed(4);
  const j=await fetchJ(u,12000);
  return(j.features||[]).map(f=>{const p=f.properties||{},co=(f.geometry&&f.geometry.coordinates)||[0,0],street=[p.street,p.housenumber].filter(Boolean).join(' '),name=String(p.name||street||p.city||'?');
    const sub=[p.name&&street?street:'',p.city||p.town||p.village||'',p.state||''].filter((x,i,a)=>x&&a.indexOf(x)===i&&x!==name).join(', ');return{name,sub,lat:+co[1],lon:+co[0]}}).filter(x=>isFinite(x.lat)&&isFinite(x.lon));
}
async function ttSearch(v,ref,k){
  let u=TT+'/search/2/search/'+encodeURIComponent(v)+'.json?key='+encodeURIComponent(k)+'&countrySet=BG&limit=8&typeahead=true&language='+(S.lang==='bg'?'bg-BG':'en-GB');
  if(ref)u+='&lat='+ref.lat.toFixed(4)+'&lon='+ref.lon.toFixed(4);
  const j=await fetchJ(u,12000);
  return(j.results||[]).map(r=>{const a=r.address||{},p=r.position||{},poi=r.poi&&r.poi.name,street=[a.streetName,a.streetNumber].filter(Boolean).join(' '),name=poi||street||a.municipality||a.freeformAddress||'?';
    const sub=[poi?street:'',a.municipality||a.municipalitySubdivision||'',a.countrySubdivision||''].filter((x,i,arr)=>x&&arr.indexOf(x)===i&&x!==name).join(', ');return{name,sub,lat:+p.lat,lon:+p.lon}}).filter(x=>isFinite(x.lat)&&isFinite(x.lon));
}
async function search(v){
  const my=++qSeq,k=ttKey(),ref=last||(map?{lat:map.getCenter().lat,lon:map.getCenter().lng}:null);
  showResults(null,t('searching'),'');
  let items=null;
  if(k){try{items=await ttSearch(v,ref,k)}catch(e){console.warn('tt search',e&&e.message)}}
  if(!items||!items.length){try{const p=await photon(v,ref);if(p.length||!items)items=p}catch(e){if(!items){if(my===qSeq)showResults([],t('searchFail'),'');return}}}
  if(my===qSeq)showResults(items,t('noRes'),'');
}
function showResults(items,empty,head){
  const ul=$('#results');resItems=items||[];$('#sHead').textContent=head||'';
  $('#sNote').textContent=ttKey()?'':t('sNoKey');
  ul.innerHTML=resItems.length?resItems.map((r,i)=>'<li><button data-i="'+i+'"><span class="ri">'+(r.recent?ICON.clock:ICON.pin)+'</span><span class="rt"><b>'+esc(r.name)+'</b>'+(r.sub?'<small>'+esc(r.sub)+'</small>':'')+'</span>'+(last?'<span class="rd">'+esc(fmtDist(dist(last.lat,last.lon,r.lat,r.lon)))+'</span>':'')+'</button></li>').join(''):(items===null||empty?'<li class="empty">'+esc(empty||'')+'</li>':'');
}
function showRecent(){const rc=LS.get('abg_recent',[]).map(x=>Object.assign({},x,{recent:true}));showResults(rc,'',rc.length?t('recentT'):'')}

/* destination chosen → routes */
async function pickDest(d){
  if(!d)return;closeSearch();closePop();
  destP={name:d.name,sub:d.sub||'',lat:+d.lat,lon:+d.lon};
  if(!d.pinned){const rc=LS.get('abg_recent',[]).filter(x=>!(Math.abs(x.lat-d.lat)<1e-4&&Math.abs(x.lon-d.lon)<1e-4));rc.unshift({name:d.name,sub:d.sub||'',lat:+d.lat,lon:+d.lon});LS.set('abg_recent',rc.slice(0,8))}
  if(nav)endNav();
  if(!running)start(false);
  enterPlan();
  if(!last){$('#rTime').textContent=t('waitGps');const t0=Date.now();while(!last&&Date.now()-t0<25000&&planOn)await new Promise(r=>setTimeout(r,300))}
  if(!planOn)return;
  if(!last){msg(t('noGpsYet'));exitPlan();return}
  await plan();
}
async function plan(){
  if(!destP||!last)return;
  $('#rTime').textContent=t('routing');$('#rKm').textContent='';$('#rVia').textContent='';$('#rTraf').textContent='';$('#rCams').innerHTML='';$('#rGo').disabled=true;
  try{
    const rs=await getRoutes(last,destP,2);if(!planOn)return;
    routeOpts=rs.map(prepRoute);selRoute=0;markFewest();
    refreshRoutes();renderPlan();fitRoutes();clearBubbles();setTimeout(placeBubbles,reduce?60:1000);
  }catch(e){console.warn('route',e);if(planOn){$('#rTime').textContent=t('routeFail');routeOpts=[];refreshRoutes();clearBubbles()}}
}
function markFewest(){let f=0;routeOpts.forEach((o,i)=>{if(o.nc+o.nz<routeOpts[f].nc+routeOpts[f].nz)f=i});routeOpts.forEach((o,i)=>{o.fewest=routeOpts.length>1&&i===f&&o.nc+o.nz<routeOpts[0].nc+routeOpts[0].nz})}

/* route providers */
async function getRoutes(a,b,alts){
  const k=ttKey();
  if(k){
    const order=ttMode==='v2'?['v2','v1']:['v1','v2'];
    for(const m of order){
      try{const r=m==='v1'?await ttV1(a,b,alts,k):await ttV2(a,b,alts,k);if(ttMode!==m){ttMode=m;LS.set('abg_ttmode',m)}return r}
      catch(e){console.warn('tomtom '+m,e&&e.message);if(!(e&&(e.status===401||e.status===403||e.status===404||e.status===400||e.status===596)))break}
    }
    msg(t('keyBad'));
  }
  return osrm(a,b,alts);
}
function ttCommon(a,b,alts,k){
  const av=[];if(S.avMw)av.push('motorways');if(S.avUnp)av.push('unpavedRoads');
  return'/'+a.lat.toFixed(6)+','+a.lon.toFixed(6)+':'+b.lat.toFixed(6)+','+b.lon.toFixed(6)+'/json?key='+encodeURIComponent(k)+'&maxAlternatives='+alts+'&sectionType=traffic&travelMode=car'+av.map(x=>'&avoid='+x).join('')+(hdg!=null&&spd>3?'&vehicleHeading='+Math.round(hdg):'');
}
function ttParse(j,withGuide){
  if(!j||!j.routes||!j.routes.length)throw new Error('no route');
  return j.routes.map(r=>{
    const co=[];for(const L of r.legs||[])for(const p of L.points||[])co.push([+p.latitude,+p.longitude]);
    const traffic=(r.sections||[]).filter(s=>String(s.sectionType).toUpperCase()==='TRAFFIC').map(s=>[s.startPointIndex|0,s.endPointIndex|0,s.magnitudeOfDelay|0,s.simpleCategory||'']);
    const ins=(withGuide&&r.guidance&&r.guidance.instructions)||[],via=[];
    for(const i of ins)for(const n of i.roadNumbers||[])if(!via.includes(n))via.push(n);
    const sm=r.summary||{};
    return{co,dur:+sm.travelTimeInSeconds||0,dist:+sm.lengthInMeters||0,delay:+sm.trafficDelayInSeconds||0,traffic,steps:ins.length?ins.map(i=>Object.assign(ttStep(i),{idx:i.pointIndex|0})):null,via:via.slice(0,4),tt:true};
  });
}
async function ttV1(a,b,alts,k){
  const u=TT+'/routing/1/calculateRoute'+ttCommon(a,b,alts,k)+'&traffic=true&routeType='+(S.rType==='short'?'shortest':'fastest')+'&instructionsType=coded&language='+(S.lang==='bg'?'bg-BG':'en-GB');
  return ttParse(await fetchJ(u,20000),true);
}
async function ttV2(a,b,alts,k){
  const u=TT+'/maps/orbis/routing/calculateRoute'+ttCommon(a,b,alts,k)+'&apiVersion=2&traffic=live&routeType='+(S.rType==='short'?'short':'fast');
  return ttParse(await fetchJ(u,20000),false);
}
function ttStep(i){
  const m=String(i.maneuver||''),name=i.street||(i.roadNumbers||[]).join(', ')||i.signpostText||'';
  const side=/LEFT/.test(m)?'left':/RIGHT/.test(m)?'right':'straight';
  if(m==='DEPART')return{type:'depart',mod:'',name};
  if(/^ARRIVE/.test(m))return{type:'arrive',mod:'',name};
  if(/^ROUNDABOUT/.test(m))return{type:'roundabout',mod:m==='ROUNDABOUT_BACK'?'uturn':m==='ROUNDABOUT_CROSS'?'straight':side,exit:i.roundaboutExitNumber|0,name};
  if(/UTURN/.test(m))return{type:'turn',mod:'uturn',name};
  if(/^TURN_/.test(m))return{type:'turn',mod:side,name};
  if(/^BEAR_/.test(m))return{type:'turn',mod:'slight '+side,name};
  if(/^SHARP_/.test(m))return{type:'turn',mod:'sharp '+side,name};
  if(/^KEEP_/.test(m))return{type:'fork',mod:'slight '+side,name};
  if(/EXIT/.test(m))return{type:'off ramp',mod:side==='left'?'slight left':'slight right',name};
  if(/^ENTER_|ENTRANCE_RAMP/.test(m))return{type:'on ramp',mod:(+i.turnAngleInDecimalDegrees||0)<0?'slight left':'slight right',name};
  return{type:'continue',mod:'straight',name};
}
async function osrm(a,b,alts){
  const base='https://router.project-osrm.org/route/v1/driving/'+a.lon.toFixed(6)+','+a.lat.toFixed(6)+';'+b.lon.toFixed(6)+','+b.lat.toFixed(6)+'?overview=full&geometries=geojson&steps=true&alternatives='+(alts?alts:'false');
  let j;
  try{j=await fetchJ(base+(S.avMw?'&exclude=motorway':''),20000)}catch(e){if(S.avMw)j=await fetchJ(base,20000);else throw e}
  if(j.code!=='Ok'||!j.routes||!j.routes.length)throw new Error(j.code||'no route');
  return j.routes.sort((x,y)=>S.rType==='short'?x.distance-y.distance:x.duration-y.duration).map(r=>{
    const co=r.geometry.coordinates.map(c=>[c[1],c[0]]),steps=[],via=[];
    for(const leg of r.legs||[])for(const s of leg.steps||[]){const m=s.maneuver||{};steps.push({type:m.type||'',mod:m.modifier||'',exit:m.exit||0,name:String(s.name||s.ref||''),loc:m.location});if(s.ref)for(const x of String(s.ref).split(';'))if(x&&!via.includes(x.trim()))via.push(x.trim())}
    return{co,dur:r.duration,dist:r.distance,delay:0,traffic:[],steps,via:via.slice(0,4),tt:false};
  });
}
/* turns from the route shape when the provider gives no instructions (Orbis v2) */
function shapeSteps(o){
  const out=[{type:'depart',mod:'',name:'',idx:0}],n=o.co.length,W=25;let lastPos=-1e9;
  const at=(pos)=>{let i=0;while(i<n-2&&o.cum[i+1]<pos)i++;return i};
  for(let i=1;i<n-1;i++){
    const p=o.cum[i];if(p-lastPos<60||p<30||o.total-p<30)continue;
    const i0=at(p-W),i1=Math.min(n-1,at(p+W)+1);if(i0>=i||i1<=i)continue;
    const b0=brgXY(o.xy[i0],o.xy[i]),b1=brgXY(o.xy[i],o.xy[i1]),d=((b1-b0+540)%360)-180,ad=Math.abs(d);
    if(ad<35)continue;
    const side=d<0?'left':'right',mod=ad>150?'uturn':ad>120?'sharp '+side:ad>60?side:'slight '+side;
    out.push({type:'turn',mod,name:'',idx:i});lastPos=p;
  }
  out.push({type:'arrive',mod:'',name:'',idx:n-1});
  return out;
}
function prepRoute(r){
  const co=r.co,n=co.length,kx=Math.cos(co[0][0]*rad)*111320,ky=110540,xy=co.map(c=>[c[1]*kx,c[0]*ky]),cum=[0];
  let a=90,b=-90,c1=180,d1=-180;
  for(let i=0;i<n;i++){if(i)cum.push(cum[i-1]+Math.hypot(xy[i][0]-xy[i-1][0],xy[i][1]-xy[i-1][1]));const p=co[i];if(p[0]<a)a=p[0];if(p[0]>b)b=p[0];if(p[1]<c1)c1=p[1];if(p[1]>d1)d1=p[1]}
  const o=Object.assign(r,{xy,kx,ky,cum,total:cum[n-1]||1,bb:[a,c1,b,d1]});
  if(!o.steps||!o.steps.length)o.steps=shapeSteps(o);
  let si=0;
  for(const s of o.steps){
    if(s.loc){const px=s.loc[0]*kx,py=s.loc[1]*ky;let bi=si,bd=1e18;for(let i=si;i<Math.min(n,si+8000);i++){const dd=(xy[i][0]-px)**2+(xy[i][1]-py)**2;if(dd<bd){bd=dd;bi=i}}s.idx=bi}
    s.idx=Math.max(0,Math.min(n-1,s.idx|0));si=s.idx;s.cum=cum[s.idx];
  }
  const camPos=new Map();let nc=0,nz=0;const mg=.004;
  for(const c of allCams()){
    if(c.lat<a-mg||c.lat>b+mg||c.lon<c1-mg||c.lon>d1+mg)continue;
    const px=c.lon*kx,py=c.lat*ky;let bd=1e18,bi=0,bt=0;
    for(let i=0;i<n-1;i++){const A=xy[i],B=xy[i+1];if((A[0]-px>300&&B[0]-px>300)||(px-A[0]>300&&px-B[0]>300)||(A[1]-py>300&&B[1]-py>300)||(py-A[1]>300&&py-B[1]>300))continue;const rr=segDT(px,py,A,B);if(rr[0]<bd){bd=rr[0];bi=i;bt=rr[1]}}
    if(bd>(c.zone?40:30))continue;
    const br=brgXY(xy[bi],xy[bi+1]);
    if(c.dir!=null&&(c.zone||S.dirOnly)&&adiff(c.dir,br)>(c.zone?70:100))continue;
    camPos.set(c.id,{pos:cum[bi]+bt*(cum[bi+1]-cum[bi]),br});
    if(c.zone){if(c.role==='from')nz++}else nc++;
  }
  return Object.assign(o,{camPos,nc,nz});
}

/* drawing */
function routesGJ(){return{type:'FeatureCollection',features:routeOpts.map((o,i)=>({type:'Feature',geometry:{type:'LineString',coordinates:o.co.map(p=>[p[1],p[0]])},properties:{i,sel:i===selRoute?1:0}}))}}
function trafGJ(){
  const o=routeOpts[selRoute],f=[];
  if(o&&o.traffic)for(const s of o.traffic){const seg=o.co.slice(Math.max(0,s[0]),Math.min(o.co.length,s[1]+1));if(seg.length>1)f.push({type:'Feature',geometry:{type:'LineString',coordinates:seg.map(p=>[p[1],p[0]])},properties:{mag:s[3]==='ROAD_CLOSURE'?4:s[2]}})}
  return{type:'FeatureCollection',features:f};
}
let manData=null;
function manGJ(){return manData||{type:'FeatureCollection',features:[]}}
function setMan(d){manData=d;if(map&&mapLoaded){try{const m=map.getSource('man');if(m)m.setData(manGJ())}catch(e){}}}
function posAt(o,pos){pos=Math.max(0,Math.min(o.total,pos));let i=0;while(i<o.cum.length-2&&o.cum[i+1]<pos)i++;const L=o.cum[i+1]-o.cum[i]||1,f=(pos-o.cum[i])/L,a=o.co[i],b=o.co[i+1]||a;return{i,p:[a[1]+(b[1]-a[1])*f,a[0]+(b[0]-a[0])*f]}}
function manArrow(o,s){
  const a=posAt(o,s.cum-35),b=posAt(o,s.cum+28),pts=[a.p];
  for(let i=a.i+1;i<=b.i;i++)pts.push([o.co[i][1],o.co[i][0]]);
  pts.push(b.p);
  const q=pts[pts.length-2]||a.p,br=brg(q[1],q[0],b.p[1],b.p[0]);
  return{type:'FeatureCollection',features:[{type:'Feature',geometry:{type:'LineString',coordinates:pts},properties:{}},{type:'Feature',geometry:{type:'Point',coordinates:b.p},properties:{b:br}}]};
}
function refreshRoutes(){
  if(!map||!mapLoaded)return;
  try{const a=map.getSource('routes');if(a)a.setData(routesGJ());const b=map.getSource('rtraf');if(b)b.setData(trafGJ())}catch(e){}
}
function addRouteLayers(before){
  if(!map.getSource('routes'))map.addSource('routes',{type:'geojson',data:routesGJ()});
  if(!map.getSource('rtraf'))map.addSource('rtraf',{type:'geojson',data:trafGJ()});
  const W=(a,b,c)=>['interpolate',['linear'],['zoom'],6,a,11,b,16,c],L={'line-cap':'round','line-join':'round'};
  map.addLayer({id:'route-alt-case',type:'line',source:'routes',filter:['==',['get','sel'],0],layout:L,paint:{'line-color':dark()?'#0d1219':'#ffffff','line-width':W(6,9,16)}},before);
  map.addLayer({id:'route-alt',type:'line',source:'routes',filter:['==',['get','sel'],0],layout:L,paint:{'line-color':dark()?'#6b768d':'#9aa3b5','line-width':W(3.5,6,11)}},before);
  map.addLayer({id:'route-case',type:'line',source:'routes',filter:['==',['get','sel'],1],layout:L,paint:{'line-color':dark()?'#0a4a55':'#0b6a78','line-width':W(8,12,20)}},before);
  map.addLayer({id:'route-line',type:'line',source:'routes',filter:['==',['get','sel'],1],layout:L,paint:{'line-color':'#4fd1e0','line-width':W(5,8,14)}},before);
  map.addLayer({id:'route-traf',type:'line',source:'rtraf',layout:L,paint:{'line-color':['match',['get','mag'],4,'#9b0d1e',3,'#e3342f',2,'#ff7a2f','#f5b942'],'line-width':W(5,8,14)}},before);
  if(!map.hasImage('arrowhead')){const k=2,c=document.createElement('canvas');c.width=c.height=40*k;const g=c.getContext('2d');g.scale(k,k);g.beginPath();g.moveTo(20,3);g.lineTo(37,33);g.lineTo(20,26);g.lineTo(3,33);g.closePath();g.lineJoin='round';g.lineWidth=4;g.strokeStyle='#0d1219';g.stroke();g.fillStyle='#fff';g.fill();map.addImage('arrowhead',g.getImageData(0,0,40*k,40*k),{pixelRatio:k})}
  if(!map.getSource('man'))map.addSource('man',{type:'geojson',data:manGJ()});
  map.addLayer({id:'man-case',type:'line',source:'man',filter:['==',['geometry-type'],'LineString'],layout:L,paint:{'line-color':'#0d1219','line-width':W(6,9,15)}});
  map.addLayer({id:'man-line',type:'line',source:'man',filter:['==',['geometry-type'],'LineString'],layout:L,paint:{'line-color':'#ffffff','line-width':W(3,5.5,10)}});
  map.addLayer({id:'man-head',type:'symbol',source:'man',filter:['==',['geometry-type'],'Point'],layout:{'icon-image':'arrowhead','icon-rotate':['get','b'],'icon-rotation-alignment':'map','icon-pitch-alignment':'map','icon-allow-overlap':true,'icon-ignore-placement':true,'icon-size':['interpolate',['linear'],['zoom'],12,.55,16,1]}});
}
function routeAt(o,f){const want=o.total*f;let i=0;while(i<o.cum.length-2&&o.cum[i+1]<want)i++;return o.co[i]}
function clearBubbles(){for(const b of bubbles)try{b.remove()}catch(e){}bubbles=[]}
function placeBubbles(){
  clearBubbles();if(!map||!planOn||!routeOpts.length)return;
  if(map.isMoving()){map.once('moveend',()=>placeBubbles());return}
  const W=map.getContainer().clientWidth,H=map.getContainer().clientHeight,rp=$('#routePanel'),ph=rp&&!rp.hidden?rp.offsetHeight:220;
  const top=Math.min(140,H*.2),bot=H-ph-8,placed=[],hit=(a,b)=>a[0]<b[2]+6&&a[2]>b[0]-6&&a[1]<b[3]+6&&a[3]>b[1]-6;
  const order=routeOpts.map((o,i)=>i).sort((x,y)=>(y===selRoute)-(x===selRoute));
  for(const i of order){
    const o=routeOpts[i],n=o.co.length,step=Math.max(1,Math.floor(n/120)),tags=[];
    if(i===0&&o.tt)tags.push(t('best'));if(o.fewest)tags.push(t('fewest'));
    const bw=i===selRoute?150:128,bh=38+(tags.length?18:0)+(o.delay>300?18:0);
    let best=null,bs=-1;
    for(let k=Math.floor(n*.06);k<n*.94;k+=step){
      const p=o.co[k],sp=map.project([p[1],p[0]]),right=sp.x>W*.55;
      const r=right?[sp.x+16-bw,sp.y-bh-10,sp.x+16,sp.y-10]:[sp.x-16,sp.y-bh-10,sp.x-16+bw,sp.y-10];
      if(r[0]<6||r[2]>W-6||r[1]<top||r[3]>bot)continue;
      if(placed.some(q=>hit(r,q)))continue;
      let md=1e18;routeOpts.forEach((q,j)=>{if(j===i)return;const s2=Math.max(1,Math.floor(q.co.length/150));for(let m=0;m<q.co.length;m+=s2){const d=(q.co[m][0]-p[0])**2+((q.co[m][1]-p[1])*.74)**2;if(d<md)md=d}});
      if(routeOpts.length===1)md=1-Math.abs(k/n-.5);
      if(md>bs){bs=md;best={p,r,right}}
    }
    if(!best){const p=routeAt(o,.5),sp=map.project([p[1],p[0]]),right=sp.x>W*.55;best={p,right,r:[sp.x-80,sp.y-60,sp.x+80,sp.y]}}
    placed.push(best.r);
    const el=document.createElement('div');el.className='rbub'+(i===selRoute?' on':'')+(best.right?' r':'');
    el.innerHTML=esc(fmtDur(o.dur))+(tags.length?'<small>'+esc(tags.join(' · '))+'</small>':'')+(o.delay>300?'<small class="bad">+'+esc(fmtDur(o.delay))+'</small>':'');
    el.onclick=ev=>{ev.stopPropagation();selectRoute(i)};
    bubbles.push(new maplibregl.Marker({element:el,anchor:best.right?'bottom-right':'bottom-left',offset:[best.right?16:-16,0]}).setLngLat([best.p[1],best.p[0]]).addTo(map));
  }
}
function selectRoute(i){if(!routeOpts[i]||i===selRoute)return;selRoute=i;refreshRoutes();renderPlan();placeBubbles()}
function fitRoutes(){
  if(!map||!routeOpts.length)return;let a=90,b=-90,c=180,d=-180;
  for(const o of routeOpts){a=Math.min(a,o.bb[0]);c=Math.min(c,o.bb[1]);b=Math.max(b,o.bb[2]);d=Math.max(d,o.bb[3])}
  const rp=$('#routePanel'),ph=rp&&!rp.hidden?rp.offsetHeight:220,H=window.innerHeight||700;
  try{map.setPadding({top:0,bottom:0,left:0,right:0});map.fitBounds([[c,a],[d,b]],{padding:{top:Math.min(170,H*.22),bottom:Math.min(H*.55,ph+40),left:36,right:56},bearing:0,pitch:0,duration:reduce?0:900,maxZoom:16})}catch(e){}
}

/* plan mode (route overview) */
function enterPlan(){
  planOn=true;document.body.classList.add('plan');setFollow(false);
  $('#pFrom').textContent=t('yourLoc');$('#pTo').textContent=destP?destP.name:'';$('#avoidT').textContent=t('avoid');
  $('#planBar').hidden=false;$('#avoidBtn').hidden=false;$('#routePanel').hidden=false;
  $('#rLater').textContent=t('later');$('#rGo').textContent=t('startNav');$('#rTime').textContent='…';
  document.documentElement.style.setProperty('--rph',($('#routePanel').offsetHeight||240)+'px');
}
function exitPlan(){
  planOn=false;document.body.classList.remove('plan');
  $('#planBar').hidden=true;$('#avoidBtn').hidden=true;$('#routePanel').hidden=true;clearBubbles();
  if(!nav){routeOpts=[];refreshRoutes()}
  cam.z=null;if(last)setFollow(true);
}
function renderPlan(){
  const o=routeOpts[selRoute];if(!o)return;
  $('#rGo').disabled=false;
  $('#rTime').textContent=fmtDur(o.dur);$('#rKm').textContent=fmtDist(o.dist);
  $('#rVia').textContent=o.via&&o.via.length?t('viaL',{v:o.via.join(', ')}):'';
  const rt=$('#rTraf');
  if(!o.tt){rt.className='rtraf none';rt.textContent=t('noTrafKey')}
  else if(o.delay>120){rt.className='rtraf bad';rt.textContent=t('trafDelay',{m:Math.round(o.delay/60)})}
  else{rt.className='rtraf';rt.textContent=selRoute===0?t('bestRoute')+', '+t('trafOk').toLowerCase():t('trafOk')}
  $('#rCams').innerHTML='<span class="'+(o.nc?'':'')+'">'+esc(camsTxt(o.nc))+'</span><span>'+esc(zonesTxt(o.nz))+'</span>'+(o.fewest?'<span class="hl">'+esc(t('fewest'))+'</span>':'')+(S.rType==='short'?'<span>'+esc(t('rShort'))+'</span>':'')+(S.avMw?'<span>'+esc(t('noMw'))+'</span>':'');
  document.documentElement.style.setProperty('--rph',($('#routePanel').offsetHeight||240)+'px');
}
$('#planBack').onclick=()=>{exitPlan();openSearch()};
$('#rLater').onclick=()=>exitPlan();
$('#rGo').onclick=()=>startNav();
$('#avoidBtn').onclick=()=>{renderAvoid();$('#avoidSheet').hidden=false};
function renderAvoid(){
  const seg=(k,opts)=>'<div class="seg" data-aseg="'+k+'">'+opts.map(o=>'<button data-v="'+o[0]+'" class="'+(String(S[k])===String(o[0])?'on':'')+'">'+esc(o[1])+'</button>').join('')+'</div>';
  const tg=(k,label)=>'<div class="row"><label for="a_'+k+'">'+esc(label)+'</label><input type="checkbox" class="tg" id="a_'+k+'" data-ak="'+k+'"'+(S[k]?' checked':'')+'></div>';
  $('#avoidPanel').innerHTML='<h2><span>'+esc(t('avoid'))+'</span><button class="x" data-close aria-label="Close">×</button></h2>'+
    '<div class="row"><span>'+esc(t('routeType'))+'</span>'+seg('rType',[['fast',t('rFast')],['short',t('rShort')]])+'</div>'+
    tg('avMw',t('avMw'))+tg('avUnp',t('avUnp'))+'<div class="btns"><button class="btn pri" id="a_ok">'+esc(t('apply'))+'</button></div>';
}
$('#avoidPanel').addEventListener('click',e=>{
  const sb=e.target.closest('[data-aseg] button');if(sb){S[sb.parentNode.dataset.aseg]=sb.dataset.v;save();renderAvoid();return}
  if(e.target.id==='a_ok'){$('#avoidSheet').hidden=true;if(planOn)plan()}
});
$('#avoidPanel').addEventListener('change',e=>{const k=e.target.dataset.ak;if(k){S[k]=e.target.checked;save()}});

/* turn-by-turn on screen */
const MOD={bg:{left:'наляво',right:'надясно','slight left':'леко наляво','slight right':'леко надясно','sharp left':'рязко наляво','sharp right':'рязко надясно',straight:'направо',uturn:'обратно'},en:{left:'left',right:'right','slight left':'slightly left','slight right':'slightly right','sharp left':'sharp left','sharp right':'sharp right',straight:'straight',uturn:'around'}};
const ORD={bg:['','първия','втория','третия','четвъртия','петия','шестия','седмия'],en:['','first','second','third','fourth','fifth','sixth','seventh']};
function stepText(s){
  const bg=S.lang==='bg',m=(MOD[S.lang]||MOD.en)[s.mod]||'',side=s.mod.includes('left')?(bg?'вляво':'left'):s.mod.includes('right')?(bg?'вдясно':'right'):(bg?'направо':'straight'),nm=s.name?(bg?' по ':' onto ')+s.name:'',to=s.name?(bg?' към ':' towards ')+s.name:'';
  switch(s.type){
    case'depart':return bg?'Тръгни'+nm:'Head out'+(s.name?' on '+s.name:'');
    case'arrive':return destP?destP.name:(bg?'Пристигане':'Arrival');
    case'roundabout':case'rotary':case'roundabout turn':{const o=(ORD[bg?'bg':'en'][s.exit])||(s.exit?s.exit+'.':'');return bg?'На кръговото вземи '+(o?o+' ':'')+'изход'+to:'At the roundabout take the '+(o?o+' ':'')+'exit'+nm}
    case'fork':return bg?'Дръж '+side+to:'Keep '+side+to;
    case'on ramp':return bg?'Поеми по отбивката '+side+to:'Take the ramp on the '+side+to;
    case'off ramp':return bg?'Излез '+side+to:'Take the exit on the '+side+to;
    case'merge':return bg?'Влез в движението'+nm:'Merge'+nm;
    case'end of road':case'turn':return s.mod==='uturn'?(bg?'Направи обратен завой':'Make a U-turn'):s.mod==='straight'?(bg?'Продължи направо'+nm:'Continue straight'+nm):(bg?'Завий '+m+nm:'Turn '+m+nm);
    default:return(bg?'Продължи':'Continue')+(s.mod&&s.mod!=='straight'&&s.mod!=='uturn'?' '+m:'')+nm;
  }
}
const ARW={straight:0,'slight right':45,right:90,'sharp right':135,uturn:180,'sharp left':-135,left:-90,'slight left':-45};
function stepIcon(s){
  if(s.type==='arrive')return'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M24 44s13-11 13-22a13 13 0 0 0-26 0c0 11 13 22 13 22z"/><circle cx="24" cy="22" r="4.5" fill="currentColor"/></svg>';
  if(/roundabout|rotary/.test(s.type)){const L=s.mod.includes('left'),Sx=s.mod==='straight'||!s.mod;
    const ex=Sx?'<path d="M24 12V3"/><path d="M18 8l6-6 6 6"/>':L?'<path d="M16 20H5"/><path d="M10 14l-6 6 6 6"/>':'<path d="M32 20h11"/><path d="M38 14l6 6-6 6"/>';
    return'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="20" r="8" stroke-dasharray="4 3"/><path d="M24 45V28"/>'+ex+'</svg>'}
  if(s.mod==='uturn')return'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><path d="M32 44V18a10 10 0 0 0-20 0v14"/><path d="M5 25l7 8 7-8"/></svg>';
  const a=ARW[s.mod]||0;
  return'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate('+a+' 24 26)"><path d="M24 44V8"/><path d="M13 19 24 8l11 11"/></g></svg>';
}
function startNav(){
  const o=routeOpts[selRoute];if(!o)return;
  nav=Object.assign(o,{idx:0,pos:0,off:0,lastRe:Date.now(),lastTr:Date.now(),dest:destP,busy:false});
  routeOpts=[nav];selRoute=0;planOn=false;document.body.classList.remove('plan');document.body.classList.add('nav');
  $('#planBar').hidden=true;$('#avoidBtn').hidden=true;$('#routePanel').hidden=true;clearBubbles();refreshRoutes();
  $('#navBanner').hidden=false;$('#navFoot').hidden=false;
  if(!running)start(false);
  cam.z=null;setFollow(true);navUpdate();evaluate();renderAll();
}
function endNav(){
  nav=null;routeOpts=[];document.body.classList.remove('nav');
  $('#navBanner').hidden=true;$('#navFoot').hidden=true;$('#roadChip').hidden=true;setMan(null);refreshRoutes();clearBubbles();
  cam.z=null;if(last)setFollow(true);
}
$('#navEnd').onclick=()=>{endNav();evaluate();renderAll()};
function navUpdate(){
  if(!nav||!last)return;
  const px=last.lon*nav.kx,py=last.lat*nav.ky,xy=nav.xy,a0=Math.max(0,nav.idx-5),a1=Math.min(xy.length-2,nav.idx+800);
  let bi=-1,bd=1e18,bt=0;
  for(let i=a0;i<=a1;i++){const r=segDT(px,py,xy[i],xy[i+1]);if(r[0]<bd){bd=r[0];bi=i;bt=r[1]}}
  if(bi<0)return;
  if(bd>Math.max(45,last.acc*1.5)){nav.off++;if(nav.off>=3&&Date.now()-nav.lastRe>12000)reroute(false)}
  else{nav.off=0;nav.idx=bi;nav.pos=nav.cum[bi]+bt*(nav.cum[bi+1]-nav.cum[bi])}
  const remain=Math.max(0,nav.total-nav.pos);
  if(remain<35&&nav.off===0){if(NATIVE)nbeep('chime');else tone(660,.1,.2);msg(t('arrived'));endNav();return}
  let s=nav.steps.find(x=>x.cum>nav.pos+3&&x.type!=='depart');if(!s)s=nav.steps[nav.steps.length-1];if(!s)return;
  const dS=Math.max(0,s.cum-nav.pos);
  $('#navDist').textContent=fmtDist(dS);
  $('#navStreet').textContent=s.type==='arrive'?'':s.name||'';
  $('#navText').textContent=stepText(s.type==='arrive'?s:Object.assign({},s,{name:''}));
  const ic=$('#navIcon'),key=s.type+'|'+s.mod;if(ic.dataset.k!==key){ic.dataset.k=key;ic.innerHTML=stepIcon(s)}
  const si=nav.steps.indexOf(s),s2=nav.steps[si+1],th=$('#navThen');
  if(s2&&s2.type!=='depart'&&s2.cum-s.cum<300){th.hidden=false;$('#navThenT').textContent=t('andThen');const ti=$('#navThenIcon'),k2=s2.type+'|'+s2.mod;if(ti.dataset.k!==k2){ti.dataset.k=k2;ti.innerHTML=stepIcon(s2)}}else th.hidden=true;
  let cur=null;for(const x of nav.steps){if(x.cum<=nav.pos+3){if(x.name)cur=x.name}else break}
  const rc=$('#roadChip');if(cur){rc.hidden=false;rc.textContent=cur}else rc.hidden=true;
  const mk=si+':'+Math.round(nav.pos/5);if(dS<500&&s.type!=='arrive'&&s.type!=='depart'&&s.mod!=='straight'){if(nav.mk!==mk){nav.mk=mk;setMan(manArrow(nav,s))}}else if(nav.mk!==''){nav.mk='';setMan(null)}
  const left=nav.dur*remain/nav.total;
  $('#nfEta').textContent=fmtClock(Date.now()+left*1000);
  $('#nfLeft').innerHTML=esc(fmtDur(left))+' · '+esc(fmtDist(remain))+(nav.tt&&nav.delay>120?' · <span class="bad">+'+esc(fmtDur(nav.delay))+'</span>':'');
  /* refresh live traffic + arrival time every 4 minutes */
  if(nav.tt&&!nav.busy&&Date.now()-nav.lastTr>240000&&remain>2000)reroute(true);
}
async function reroute(quiet){
  if(!nav||nav.busy||!last)return;nav.busy=true;nav.lastRe=nav.lastTr=Date.now();if(!quiet)msg(t('rerouting'));
  const d=nav.dest;
  try{
    const rs=await getRoutes(last,d,0);if(!nav)return;
    const o=prepRoute(rs[0]);nav=Object.assign(o,{idx:0,pos:0,off:0,lastRe:Date.now(),lastTr:Date.now(),dest:d,busy:false});
    routeOpts=[nav];selRoute=0;refreshRoutes();navUpdate();
  }catch(e){if(nav)nav.busy=false}
}

/* long-press on the map → route to that point */
function longPress(ll){
  if(!map||nav)return;closePop();vib(30);
  pop=new maplibregl.Popup({maxWidth:'260px'}).setLngLat(ll).setHTML('<b>'+esc(t('pinned'))+'</b><div class="pm">'+(last?esc(t('fromYou',{d:fmtDist(dist(last.lat,last.lon,ll.lat,ll.lng))})):'')+'</div><button class="btn pri popbtn" id="popRoute">'+esc(t('routeHere'))+'</button>').addTo(map);
  const b=pop.getElement().querySelector('#popRoute');if(b)b.onclick=()=>{closePop();pickDest({name:t('pinned'),sub:'',lat:ll.lat,lon:ll.lng,pinned:true})};
}

/* TomTom key + traffic layer */
function trafficURL(){return TT+'/traffic/map/4/tile/flow/relative-delay/{z}/{x}/{y}.png?key='+encodeURIComponent(ttKey())+'&tileSize=512&thickness=10&ts='+Math.floor(Date.now()/300000)}
function applyTraffic(){
  if(!map||!mapLoaded)return;
  try{if(map.getLayer('traffic'))map.removeLayer('traffic');if(map.getSource('traffic'))map.removeSource('traffic')}catch(e){}
  if(!ttKey()||!S.traffic)return;
  try{
    map.addSource('traffic',{type:'raster',tiles:[trafficURL()],tileSize:512,minzoom:6,maxzoom:15,attribution:'Traffic © TomTom'});
    map.addLayer({id:'traffic',type:'raster',source:'traffic',paint:{'raster-opacity':.95,'raster-fade-duration':0}},map.getLayer('zone-case')?'zone-case':undefined);
  }catch(e){console.warn('traffic',e)}
}
setInterval(()=>{try{const s=map&&mapLoaded&&map.getSource('traffic');if(s&&s.setTiles)s.setTiles([trafficURL()])}catch(e){}},300000);
async function testKey(){
  const k=ttKey(),r={v1:false,v2:false,search:false,traffic:false,at:Date.now()};
  if(!k){ttStat=null;LS.set('abg_ttstat',null);renderSet();return}
  ttStat={busy:true};renderSet();
  const a={lat:42.1354,lon:24.7453},b={lat:42.6977,lon:23.3219};
  await Promise.all([
    ttV1(a,b,0,k).then(()=>{r.v1=true}).catch(()=>{}),
    ttV2(a,b,0,k).then(()=>{r.v2=true}).catch(()=>{}),
    ttSearch('Пловдив',a,k).then(x=>{r.search=x.length>0}).catch(()=>{}),
    fetch(TT+'/traffic/map/4/tile/flow/relative-delay/10/583/379.png?key='+encodeURIComponent(k)+'&tileSize=256').then(x=>{r.traffic=x.ok}).catch(()=>{})
  ]);
  if(r.v1){ttMode='v1'}else if(r.v2){ttMode='v2'}LS.set('abg_ttmode',ttMode);
  ttStat=r;LS.set('abg_ttstat',r);renderSet();applyTraffic();
}
function keyStatus(){
  if(!ttKey())return'<p class="note">'+esc(t('ttNone'))+'</p>';
  if(!ttStat)return'<p class="note">'+esc(t('ttUntested'))+'</p>';
  if(ttStat.busy)return'<p class="note">'+esc(t('ttTesting'))+'</p>';
  const y=(ok,l)=>'<span class="'+(ok?'ok2':'warnTxt')+'">'+(ok?'✓ ':'✗ ')+esc(l)+'</span>';
  return'<p class="note">'+[y(ttStat.v1||ttStat.v2,t('ttRoutes')+(ttStat.v1?'':ttStat.v2?' (Orbis)':'')),y(ttStat.traffic,t('ttTraffic')),y(ttStat.search,t('ttSearchL'))].join(' · ')+'</p>'+(!(ttStat.v1||ttStat.v2)?'<p class="note warnTxt">'+esc(t('ttBad'))+'</p>':'');
}

/* new / recently added cameras */
const DAY=864e5;
function camDate(c){return c.d||''}
function newCams(){
  const now=Date.now(),newIds=new Set(cams.newIds||[]),out=[];
  for(const c of allCams()){
    if(c.zone)continue;
    const d=camDate(c),age=d?(now-new Date(d).getTime())/DAY:1e9;
    if(newIds.has(c.id)||age<=120)out.push({c,d,age,fresh:newIds.has(c.id)});
  }
  out.sort((a,b)=>(b.fresh-a.fresh)||(a.age-b.age));
  return out;
}
function renderData(){
  const el=$('#dataLine');if(!el)return;
  const n=allCams().filter(c=>!c.zone).length,ts=Math.max(cams.ts||0,0),nn=newCams().length;
  el.textContent=t('dataLine',{n,z:zones.length,d:ts?fmtAgo(ts):t('never'),k:nn});
}
function fmtAgo(ts){const m=Math.round((Date.now()-ts)/60000);if(m<2)return t('justNow');if(m<60)return t('minAgo',{m});const h=Math.round(m/60);if(h<24)return t('hAgo',{h});return fmtDay(ts)}
function renderNewSheet(){
  const list=newCams(),box=$('#newList');
  $('#newTitle').textContent=t('newTitle');
  if(!list.length){box.innerHTML='<p class="note">'+esc(t('newNone'))+'</p>';return}
  box.innerHTML=list.slice(0,80).map(x=>{const c=x.c,dk=last?fmtDist(dist(last.lat,last.lon,c.lat,c.lon)):'';
    return '<button class="nrow" data-cam="'+esc(c.id)+'"><span class="nd" style="background:'+(COL[c.t]||'#fff')+'"></span><span class="nm"><b>'+esc(t(typeKey(c)))+(c.max?' · '+esc(c.max)+' '+(S.lang==='bg'?'км/ч':'km/h'):'')+'</b><small>'+(x.fresh?esc(t('newBadge'))+' · ':'')+(x.d?esc(t('addedOn',{d:fmtDay(x.d)})):'')+(dk?' · '+esc(t('fromYou',{d:dk})):'')+'</small></span><span class="ngo">'+esc(t('onMap'))+' ›</span></button>'}).join('')+'<p class="note">'+esc(t('newNote'))+'</p>';
}
$('#newList').addEventListener('click',e=>{const b=e.target.closest('[data-cam]');if(!b)return;closeSheets();showOnMap(b.dataset.cam)});

/* ---------- start / stop ---------- */
async function keepAwake(){try{if('wakeLock'in navigator&&document.visibilityState==='visible')wake=await navigator.wakeLock.request('screen')}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&running)keepAwake()});
let stKey='st_off',stState='off';
function setStatus(state,key){if(state===stState&&key===stKey)return;stState=state;stKey=key;$('#go').dataset.s=state;$('#gps').textContent=t(key)}
function setRunning(on){running=on;document.body.classList.toggle('running',on);renderSet()}
function start(auto){
  if(!auto)unlock();
  if(!('geolocation'in navigator)&&!NATIVE){msg(t('nogeo'));setStatus('bad','st_den');return}
  setRunning(true);setStatus('wait','st_wait');
  if(NATIVE){startNativeWatch();checkOverlay(false);keepAwake();if(!auto)beep(1,880);msg(t('started'));if(!cams.list.length||Date.now()-cams.ts>6*3600e3)update(!!cams.list.length);return}
  watchId=navigator.geolocation.watchPosition(onPos,e=>{setStatus(e.code===1?'bad':'wait',e.code===1?'st_den':'st_wait');if(e.code===1){msg(t('denied'));stop()}},{enableHighAccuracy:true,maximumAge:0,timeout:20000});
  keepAwake();if(!auto)beep(1,880);msg(t('started'));
  if(!cams.list.length||Date.now()-cams.ts>6*3600e3)update(!!cams.list.length);
}
function stopTracking(){
  if(watchId!=null){navigator.geolocation.clearWatch(watchId);watchId=null}
  if(demoT){clearInterval(demoT);demoT=null}
  stopNativeWatch();
  try{wake&&wake.release()}catch(e){}wake=null;
  setRunning(false);hideBig(false);st.clear();zone=null;next=null;spd=0;aheadList=[];nearby=[];RL.overN=0;resetVoice();document.body.classList.remove('alert','pulse');
  if(stState!=='bad')setStatus('off','st_off');
}
function stop(){stopTracking();if(nav)endNav();if(planOn)exitPlan();renderAll();mapUpdate()}
$('#go').onclick=()=>{if(running){stop();msg(t('paused'))}else start(false)};

/* ---------- demo drives ---------- */
function follow_(path,v){
  const cum=[0];for(let i=1;i<path.length;i++)cum.push(cum[i-1]+dist(path[i-1][0],path[i-1][1],path[i][0],path[i][1]));
  const total=cum[cum.length-1];let d=0,i=0;
  last=null;spd=0;hdg=null;setRunning(true);unlock();beep(1,880);vib([120]);msg(t('demoSoon'));checkOverlay(false);if(S.voice&&!voiceOK())msg(t('noVoice'));if(NATIVE)startNativeWatch();
  setStatus('demo','demoChip');cam.z=null;setFollow(true);
  demoT=setInterval(()=>{
    while(i<cum.length-2&&cum[i+1]<d)i++;
    const L0=cum[i+1]-cum[i]||1,f=Math.min(1,Math.max(0,(d-cum[i])/L0)),a=path[i],b=path[i+1];
    onPos({coords:{latitude:a[0]+(b[0]-a[0])*f,longitude:a[1]+(b[1]-a[1])*f,speed:v,heading:brg(a[0],a[1],b[0],b[1]),accuracy:5},timestamp:Date.now()});
    d+=v;if(d>total+v){stop();last=null;msg(t('demo_done'));renderAll()}
  },1000);
}
function demoCam(){
  closeSheets();stop();
  const list=allCams().filter(c=>!c.zone);if(!list.length){msg(t('no_cams'));return}
  const ref=last||{lat:42.1354,lon:24.7453};let best=null,bd=1e15;
  for(const c of list){const d=dist(ref.lat,ref.lon,c.lat,c.lon);if(d<bd){bd=d;best=c}}
  const dir=best.dir!=null?best.dir:90;
  const sd=25*S.sec+250;follow_([dest(best.lat,best.lon,(dir+180)%360,sd),[best.lat,best.lon],dest(best.lat,best.lon,dir,700)],25);
}
function demoZone(){
  closeSheets();stop();
  if(!zones.length){msg(t('upd_fail'));return}
  const ref=last||{lat:42.1354,lon:24.7453};let best=null,bd=1e15;
  for(const z of zones){const d=dist(ref.lat,ref.lon,z.s.lat,z.s.lon);if(d<bd){bd=d;best=z}}
  const zv=(zl(best)+12)/3.6;follow_([dest(best.s.lat,best.s.lon,(best.br0+180)%360,zv*S.sec+250)].concat(best.line,[dest(best.e.lat,best.e.lon,best.br1,600)]),(zl(best)+12)/3.6);
}
/* ---------- report ---------- */
const rep=$('#avoidSheet'),set=$('#setSheet');
function closeSheets(){rep.hidden=true;set.hidden=true;$('#newSheet').hidden=true;$('#ovSheet').hidden=true}
document.addEventListener('click',e=>{if(e.target.closest('[data-close]')||e.target===rep||e.target===set||e.target===$('#newSheet'))closeSheets()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheets()});


/* ---------- settings ---------- */
function renderSet(){
  if(set.hidden)return;
  if(document.activeElement&&document.activeElement.id==='ttKey')return;
  const tg=(k,label)=>'<div class="row"><label for="s_'+k+'">'+esc(label)+'</label><input type="checkbox" class="tg" id="s_'+k+'" data-k="'+k+'"'+(S[k]?' checked':'')+'></div>';
  const rng=(k,label)=>'<div class="row rng"><label for="r_'+k+'">'+esc(label)+' <b id="rv_'+k+'">'+S[k]+'%</b></label><input type="range" min="0" max="100" step="5" id="r_'+k+'" data-r="'+k+'" value="'+S[k]+'"></div>';
  const seg=(k,opts)=>'<div class="seg" data-seg="'+k+'">'+opts.map(o=>'<button data-v="'+o[0]+'" class="'+(String(S[k])===String(o[0])?'on':'')+'">'+esc(o[1])+'</button>').join('')+'</div>';
  const cd=cams.ts?new Date(cams.ts).toLocaleDateString(loc()):'';
  const nn=newCams().length,ts=cams.ts||0;
  $('#setPanel').innerHTML='<h2><span>'+esc(t('opts'))+'</span><button class="x" data-close aria-label="Close">×</button></h2>'+
  '<button class="card2'+(running?' on':'')+'" id="b_run"><i class="dot"></i><span>'+esc(running?t('st_on'):t('st_off'))+'</span><em>'+esc(running?t('stop'):t('start'))+'</em></button>'+
  '<button class="card2" id="b_new"><span>'+esc(t('newBtn',{n:allCams().filter(c=>!c.zone).length,z:zones.length,d:ts?fmtAgo(ts):t('never')}))+'<small>'+esc(t(nn===1?'newBtn1':'newBtn2',{k:nn}))+'</small></span><em>›</em></button>'+
  '<h3>'+esc(t('mapH'))+'</h3><div class="row"><span>'+esc(t('mapView'))+'</span>'+seg('mapMode',[['2d','2D'],['3d','3D']])+'</div><div class="row"><span>'+esc(t('theme'))+'</span>'+seg('mapTheme',[['dark',t('themeDark')],['light',t('themeLight')]])+'</div>'+tg('overWarn',t('overWarn'))+
  '<h3>'+esc(t('ttH'))+'</h3><p class="note">'+esc(t('ttNote'))+'</p><div class="keyrow"><input id="ttKey" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+esc(t('ttPh'))+'" value="'+esc(ttKey())+'"></div><div class="btns"><button class="btn pri" id="b_tt">'+esc(t('ttSave'))+'</button></div>'+keyStatus()+(ttKey()?tg('traffic',t('trafficL')):'')+
  '<h3>'+esc(t('settings'))+'</h3>'+
  '<div class="row"><span>'+esc(t('lang'))+'</span>'+seg('lang',[['bg','БГ'],['en','EN']])+'</div>'+
  '<div class="row"><span>'+esc(t('veh'))+'</span>'+seg('veh',[['car',t('car')],['truck',t('truck')],['bus',t('bus')],['moto',t('moto')]])+'</div>'+
  '<div class="row"><span>'+esc(t('warn'))+'</span>'+seg('sec',[[60,'1 '+t('minu')],[120,'2 '+t('minu')],[180,'3 '+t('minu')]])+'</div>'+
  (NATIVE?'<h3>'+esc(t('bgTitleS'))+'</h3><p class="note">'+esc(t('bgNote'))+'</p><div class="btns"><button class="btn" id="b_bat">'+esc(t('bgBtn'))+'</button><button class="btn" id="b_ntest">'+esc(t('testNotif'))+'</button></div>':'')+'<h3>'+esc(t('sndTitle'))+'</h3><div class="btns"><button class="btn pri" id="b_snd">'+esc(t('sndTest'))+'</button>'+(NATIVE?'<button class="btn" id="b_tts">'+esc(t('ttsInstall'))+'</button>':'')+'</div><p class="note">'+esc(sndInfo())+'</p>'+(S.voice&&!voiceOK()?'<p class="note warnTxt">'+esc(t('noVoiceHelp'))+'</p>':'')+
  rng('bvol',t('bvolL'))+rng('vvol',t('vvolL'))+
  tg('voice',t('voice'))+tg('beep',t('beep'))+tg('cont',t('cont'))+tg('vib',t('vib'))+tg('bigAlert',t('bigSet'))+(NATIVE&&S.bigAlert?'<div class="row"><span class="'+(ovGranted?'':'warnTxt')+'">'+esc(ovGranted?t('ovOk'):t('ovNo'))+'</span>'+(ovGranted?'':'<button class="btn pri" id="b_ov">'+esc(t('ovAllow'))+'</button>')+'</div>':'')+
  '<h3>'+esc(t('types'))+'</h3>'+tg('tSpeed',t('speed'))+tg('tAvg',t('avg'))+tg('tRed',t('red'))+tg('tMobile',t('mobile'))+tg('dirOnly',t('dirOnly'))+
  '<h3>'+esc(t('demoTitle'))+'</h3><div class="btns"><button class="btn pri" id="b_dCam">'+esc(t('demoCam'))+'</button><button class="btn pri" id="b_dZone">'+esc(t('demoZone'))+'</button>'+'</div><p class="note">'+esc(t('demoNote'))+'</p>'+
  '<h3>'+esc(t('data'))+'</h3><div>'+esc(cams.ts?t('camData',{n:cams.list.length,d:cd}):t('never'))+'</div>'+
  '<div class="btns"><button class="btn" id="b_upd"'+(busy?' disabled':'')+'>'+esc(busy?t('updating'):t('updateBtn'))+'</button></div>'+
  '<div style="margin-top:10px">'+esc(t('zoneData',{n:zones.length,d:zMeta.v?fmtDay(zMeta.v):'—'}))+'</div><div class="btns"><button class="btn" id="b_zupd">'+esc(t('zonesBtn'))+'</button></div>'+
  '<h3>'+esc(t('mine'))+'</h3><div>'+esc(t('mineCount',{n:pins.length}))+'</div>'+
  '<div class="btns"><button class="btn" id="b_exp">'+esc(t('exp'))+'</button><button class="btn" id="b_imp">'+esc(t('imp'))+'</button><button class="btn danger" id="b_clr">'+esc(t('clear'))+'</button></div>'+
  '<p class="note">'+esc(t('paste'))+'</p><textarea id="io" spellcheck="false"></textarea>'+
  '<p class="note">'+esc(t('about'))+'</p>';
}
function sndInfo(){if(NATIVE)return t('sndInfo',{a:NAP?t('ok'):'—',v:ttsLangs.length,l:S.lang==='bg'?'БГ':'EN',ok:ttsLangs.length?(nativeVoiceOK()?t('yes'):t('no')):'?'})+(lastSpeechErr?' · '+lastSpeechErr:'');return t('sndInfo',{a:ac?(ac.state==='running'?t('ok'):ac.state):'—',v:voices.length,l:S.lang==='bg'?'БГ':'EN',ok:voices.length?(langVoice()?t('yes'):t('no')):'?'})+(lastSpeechErr?' · '+lastSpeechErr:'')}
$('#openSet').onclick=()=>{loadVoices();set.hidden=false;renderSet();if(NATIVE&&OVP)OVP.canDrawOverlays().then(r=>{ovGranted=!!(r&&r.granted);renderSet()}).catch(()=>{})};
$('#setPanel').addEventListener('input',e=>{const r=e.target.dataset.r;if(!r)return;S[r]=+e.target.value;const v=$('#rv_'+r);if(v)v.textContent=S[r]+'%'});
$('#setPanel').addEventListener('change',e=>{const r=e.target.dataset.r;if(r){S[r]=+e.target.value;save();unlock();if(r==='bvol'){applyBeepVol();beep(2,880)}else{resetVoice();say(t('testPhrase'))}return}
  const k=e.target.dataset.k;if(!k)return;S[k]=e.target.checked;save();if(k==='tAvg'||k==='tSpeed'||k==='tRed'||k==='tMobile'){afterData()}if(k==='overWarn')RL.chimeAt=-1e9;if(k==='traffic')applyTraffic();else evaluate()});
$('#setPanel').addEventListener('click',async e=>{
  const sb=e.target.closest('[data-seg] button');
  if(sb){const k=sb.parentNode.dataset.seg,v=sb.dataset.v;S[k]=k==='sec'?+v:v;save();if(k==='lang')applyLang();if(k==='veh'){buildZoneCams();afterData()}if(k==='mapMode'){needle();if(last){cam.z=null;setFollow(true)}}if(k==='mapTheme')setMapTheme();renderSet();evaluate();renderAll();return}
  const id=(e.target.closest('button')||e.target).id;
  if(id==='b_tt'){const v=($('#ttKey').value||'').replace(/\s+/g,'');LS.set('abg_tt',v);$('#ttKey').blur();testKey();return}
  if(id==='b_run'){closeSheets();if(running){stop();msg(t('paused'))}else start(false);return}
  if(id==='b_new'){closeSheets();renderNewSheet();$('#newSheet').hidden=false;return}
  if(id==='b_ov'){try{OVP&&OVP.requestPermission()}catch(err){}return}
  if(id==='b_bat'){try{BGP&&BGP.openSettings()}catch(err){}return}
  if(id==='b_tts'){try{TTSP&&TTSP.openInstall()}catch(err){}return}
  if(id==='b_ntest'){try{if(LNP){await LNP.requestPermissions();const b='1,2 '+t('km')+' · '+t('eta',{s:fmtSec(48)});await LNP.schedule({notifications:[{id:NOTIF_ID,title:t('speed')+' · 50 km/h',body:b,largeBody:b,channelId:'cam_alert',smallIcon:'ic_stat_antiradar',iconColor:'#E3342F',autoCancel:true,isExactNotification:false,foreground:true}]});notif={key:'test',t:Date.now()}}}catch(err){console.warn(err)}return}
  if(id==='b_snd'){unlock();beep(2,880);vib([200,100,200]);flash();setTimeout(()=>say(t('testPhrase')),520);setTimeout(()=>{loadVoices();renderSet()},1600)}
  else if(id==='b_upd'){unlock();update()}
  else if(id==='b_zupd'){checkZones(false)}
  else if(id==='b_dCam')demoCam();
  else if(id==='b_dZone')demoZone();
  else if(id==='b_exp'){const txt=JSON.stringify(pins);$('#io').value=txt;let ok=false;
    try{if(navigator.share){await navigator.share({title:'Радарче',text:txt});ok=true}}catch(err){}
    if(!ok){try{await navigator.clipboard.writeText(txt)}catch(err){}}
    msg(t('copied'))}
  else if(id==='b_imp'){try{const arr=JSON.parse($('#io').value);if(!Array.isArray(arr))throw 0;let n=0;
      for(const p of arr){if(!p||!isFinite(+p.lat)||!isFinite(+p.lon)||Math.abs(+p.lat)>90||Math.abs(+p.lon)>180)continue;const pid='u'+String(p.id||Date.now()+n).replace(/[^\w]/g,'').slice(-20);if(pins.some(x=>x.id===pid))continue;
        pins.push({id:pid,lat:+p.lat,lon:+p.lon,t:p.t==='mobile'?'mobile':'user',dir:p.dir!=null&&isFinite(+p.dir)?+p.dir:null,ts:isFinite(+p.ts)?+p.ts:Date.now(),max:num(p.max)});n++}
      LS.set('abg_pins',pins);afterData();msg(t('imported',{n}))}catch(err){msg(t('badImport'))}}
  else if(id==='b_clr'){pins=[];LS.set('abg_pins',pins);afterData();msg(t('cleared'))}
});

let msgT=0;function msg(s){const m=$('#msg');m.textContent=s||'';clearTimeout(msgT);if(s)msgT=setTimeout(()=>{m.textContent=''},7000)}
function applyLang(){
  document.documentElement.lang=S.lang;$('#bAck').textContent=t('bigAck');$('#bHint').textContent=t('bigHint');
  $('#navMapT').textContent=t('tabMap');$('#navWhereT').textContent=t('whereQ');$('#navSetT').textContent=t('opts');$('#spdU').textContent=S.lang==='bg'?'км/ч':'km/h';
  $('#gps').textContent=t(stKey);
  if(map&&mapLoaded&&!usedRaster)localize();
  renderCount();renderData();renderAll();
}

/* ---------- boot ---------- */
const bootT0=performance.now();let bootDone=false;
function hideBoot(){if(bootDone)return;bootDone=true;const b=$('#boot');if(!b)return;const w=Math.max(0,900-(performance.now()-bootT0));setTimeout(()=>{b.classList.add('out');setTimeout(()=>b.remove(),500)},w)}
setTimeout(hideBoot,4000);
if(S.lang!=='bg'){const bt=$('#bootTag');if(bt)bt.textContent='Cameras · Routes · Traffic';const bn=$('.bname');if(bn)bn.textContent='Radarche'}
applyLang();needle();
initMap();
loadZones();
if(navigator.onLine){if(!cams.list.length)update(false);else if(Date.now()-cams.ts>6*3600e3)update(true)}
setInterval(()=>{if(navigator.onLine&&!busy&&Date.now()-cams.ts>6*3600e3)update(true);if(navigator.onLine&&Date.now()-LS.get('abg_zchk',0)>DAY)checkZones(true);renderData();refreshMapData()},10*60e3);
document.addEventListener('pointerdown',()=>unlock(),{once:true,capture:true});
if(!NATIVE&&'serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
nativeInit().then(()=>start(true),()=>start(true));
})();
