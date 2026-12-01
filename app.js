'use strict';
(()=>{
/* =========================================================
   Antiradar BG — cameras, average-speed zones, navigation
   ========================================================= */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
const DEF={lang:(navigator.language||'').toLowerCase().startsWith('bg')?'bg':'en',sec:120,voice:true,beep:true,cont:true,vib:true,veh:'car',tSpeed:true,tAvg:true,tRed:true,tMobile:true,dirOnly:true,range:3,view:'radar',mapTheme:'auto'};
const S=Object.assign({},DEF,LS.get('abg_set',{}));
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
demoTitle:'Test drive (demo)',demoCam:'Camera',demoZone:'Speed zone',demoRoute:'My route',demoNote:'Simulates driving so you can see and hear the alerts at home. Stop it with Stop.',demo_done:'Demo finished',
histClear:'Clear zone history',
about:'Cameras © OpenStreetMap contributors (ODbL). Average-speed zones: official BG TOLL list via SrednaBG (MIT licence). Map © OpenStreetMap, © CARTO. Routes: OSRM. Search: Photon by Komoot. Data can be incomplete — mobile radars only show if you or a friend report them. Keep the app open on screen while driving and always drive within the limit.',
started:'Antiradar on',limitX:'Limit {v} km/h',zLimits:'Car {car} · Truck {truck} · Bus {bus} · Moto {moto}',verified:'Checked {d}',
where:'Where to?',searching:'Searching…',noRes:'No results',searchFail:'Search failed — check internet',routing:'Finding the best routes…',routeFail:"Couldn't find a route — check internet",routesTo:'Routes to {n}',goNav:'Go',fastest:'Fastest',fewest:'Fewest cameras',
noTraffic:'Routes use road speeds, without live traffic.',arrived:'You have arrived',rerouting:'Recalculating route',inD:'In {d}',etaLine:'Arrive {t} · {d} · {k}',recenter:'Recenter',allBg:'All Bulgaria',pinned:'Selected point',mapNet:'The map needs internet',waitGps:'Waiting for GPS…',noGpsYet:'No GPS signal yet — try again outside',
mapInfo:'{n} cameras · {z} zones · tap the map to plan a route',routeHere:'Route here',mapFail:"The map can't run on this device",mapTheme:'Map',themeAuto:'Auto',themeLight:'Light',themeDark:'Dark',sndTitle:'Sound',sndTest:'Test sound',testPhrase:'Test. Speed camera in 500 metres.',sndInfo:'Beeps: {a} · voices on phone: {v} · {l} voice: {ok}',yes:'yes',no:'NO',ok:'working',noVoice:'No voice for this language on your phone — see Settings → Sound',noVoiceHelp:'Your phone has no voice for this language, so alerts are only beeps. Fix: phone Settings → General management → Text-to-speech → Preferred engine: Speech Services by Google → install voice data for the language. Menu names differ a little between phones.',navStart:"Let's go. About {d}.",
camsN1:'1 camera',camsN:'{n} cameras',zonesN1:'1 zone',zonesN:'{n} zones',bgTitle:'Antiradar BG is on',bgMsg:'Watching for cameras and zones while you use other apps',chAlert:'Camera alerts',chLive:'Distance to camera',nZoneB:'Average {avg} · you can do {max} · {left} left',nOver:'SLOW DOWN — over the limit',bgTitleS:'Background mode',bgNote:'Alerts keep working with Waze open or the screen off. On Samsung: phone Settings → Apps → Antiradar BG → Battery → Unrestricted.',bgBtn:'Battery settings',ttsInstall:'Install a voice',nativeFail:'Could not start background tracking',testNotif:'Test notification'},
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
demoTitle:'Тестово каране (демо)',demoCam:'Камера',demoZone:'Зона',demoRoute:'Моят маршрут',demoNote:'Симулира шофиране, за да видиш и чуеш предупрежденията вкъщи. Спираш го със Стоп.',demo_done:'Демото приключи',
histClear:'Изчисти историята',
about:'Камери © OpenStreetMap contributors (ODbL). Зони за средна скорост: официалният списък на БГ ТОЛ чрез SrednaBG (MIT лиценз). Карта © OpenStreetMap, © CARTO. Маршрути: OSRM. Търсене: Photon by Komoot. Данните може да са непълни — мобилните радари се виждат само ако ти или приятел ги докладвате. Дръж приложението отворено на екрана докато караш и винаги карай в ограничението.',
started:'Антирадарът е включен',limitX:'Ограничение {v} км/ч',zLimits:'Кола {car} · Камион {truck} · Автобус {bus} · Мотор {moto}',verified:'Проверено {d}',
where:'Къде отиваш?',searching:'Търся…',noRes:'Няма резултати',searchFail:'Търсенето не успя — провери интернета',routing:'Търся най-добрите маршрути…',routeFail:'Не намерих маршрут — провери интернета',routesTo:'Маршрути до {n}',goNav:'Тръгни',fastest:'Най-бърз',fewest:'Най-малко камери',
noTraffic:'Маршрутите са по скоростите на пътищата, без трафик на живо.',arrived:'Пристигнахте',rerouting:'Преизчислявам маршрута',inD:'След {d}',etaLine:'Пристигане {t} · {d} · {k}',recenter:'Центрирай',allBg:'Цяла България',pinned:'Избрана точка',mapNet:'Картата изисква интернет',waitGps:'Изчаквам GPS…',noGpsYet:'Още няма GPS сигнал — опитай навън',
mapInfo:'{n} камери · {z} зони · докосни картата за маршрут',routeHere:'Маршрут дотук',mapFail:'Картата не може да се зареди на това устройство',mapTheme:'Карта',themeAuto:'Авто',themeLight:'Светла',themeDark:'Тъмна',sndTitle:'Звук',sndTest:'Тест на звука',testPhrase:'Тест. Камера за скорост след 500 метра.',sndInfo:'Бипкане: {a} · гласове в телефона: {v} · глас на {l}: {ok}',yes:'има',no:'НЯМА',ok:'работи',noVoice:'Няма български глас в телефона — виж Настройки → Звук',noVoiceHelp:'В телефона няма български глас за четене, затова чуваш само бипкане. Оправяне: Настройки на телефона → Общо управление → Изход текст-към-говор (Text-to-speech) → Предпочитан модул: Google (Услуги за говор от Google) → инсталирай гласови данни → Български. Имената на менютата може леко да се различават.',navStart:'Тръгваме. Пътят е около {d}.',
camsN1:'1 камера',camsN:'{n} камери',zonesN1:'1 зона',zonesN:'{n} зони',bgTitle:'Antiradar BG е включен',bgMsg:'Следи за камери и зони, докато ползваш други приложения',chAlert:'Предупреждения за камери',chLive:'Разстояние до камерата',nZoneB:'Средна {avg} · можеш до {max} · остават {left}',nOver:'НАМАЛИ — над ограничението',bgTitleS:'Работа на заден план',bgNote:'Предупрежденията работят и с отворен Waze или заключен екран. За Samsung: Настройки на телефона → Приложения → Antiradar BG → Батерия → Без ограничения.',bgBtn:'Настройки на батерията',ttsInstall:'Инсталирай глас',nativeFail:'Не успях да пусна следенето на заден план',testNotif:'Тестово известие'}};
const t=(k,o)=>{let s=T[S.lang]&&T[S.lang][k];if(s==null)s=T.en[k];if(s==null)s=k;return o?s.replace(/\{(\w+)\}/g,(_,x)=>o[x]==null?'':o[x]):s};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{const m=String(v==null?'':v).match(/\d+/);return m?+m[0]:null};
const loc=()=>S.lang==='bg'?'bg-BG':'en-GB';
const dec=x=>S.lang==='bg'?String(x).replace('.',','):String(x);

/* ---------- Android app (Capacitor): background GPS, notifications, native sound + voice ---------- */
const CAP=window.Capacitor,NATIVE=!!(CAP&&CAP.isNativePlatform&&CAP.isNativePlatform());
const plug=n=>{if(!NATIVE)return null;try{return(CAP.Plugins&&CAP.Plugins[n])||(CAP.registerPlugin&&CAP.registerPlugin(n))||null}catch(e){return null}};
const BGP=plug('BackgroundGeolocation'),LNP=plug('LocalNotifications'),TTSP=plug('TextToSpeech'),NAP=plug('NativeAudio'),APPP=plug('App');
let bgWatch=null,appVisible=true,ttsLangs=[],nbCount=0,notif={key:'',t:0};
const NOTIF_ID=7001;
async function nativeInit(){
  if(!NATIVE)return;
  document.documentElement.classList.add('native');
  try{await NAP.configure({fade:false,focus:false})}catch(e){}
  for(const id of['b1','b2','b3','alarm','chime']){try{await NAP.preload({assetId:id,assetPath:'public/snd/'+id+'.wav',audioChannelNum:1,isUrl:false})}catch(e){console.warn('preload',id,e)}}
  try{await LNP.createChannel({id:'cam_alert',name:t('chAlert'),importance:5,visibility:1,vibration:true,lights:true,lightColor:'#E3342F',sound:'alert.wav'})}catch(e){console.warn('channel',e)}
  try{await LNP.createChannel({id:'cam_live',name:t('chLive'),importance:2,visibility:1,vibration:false})}catch(e){console.warn('channel',e)}
  try{const r=await TTSP.getSupportedLanguages();ttsLangs=(r&&r.languages)||[]}catch(e){}
  if(APPP){
    try{APPP.addListener('appStateChange',st=>{appVisible=!!(st&&st.isActive);if(appVisible)clearNotif()})}catch(e){}
    try{APPP.addListener('backButton',()=>{if(!rep.hidden||!set.hidden||!$('#routeSheet').hidden){closeSheets();$('#routeSheet').hidden=true}else APPP.minimizeApp()})}catch(e){}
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
function stopNativeWatch(){if(BGP&&bgWatch!=null){try{BGP.removeWatcher({id:bgWatch})}catch(e){}bgWatch=null}clearNotif()}
function nbeep(id){if(NAP&&S.beep)try{NAP.play({assetId:id}).catch(()=>{})}catch(e){}}
function nativeBeepTick(){
  if(!NATIVE||!S.beep||!S.cont||!running)return;
  if(performance.now()<quietUntil)return;
  if(zone&&zone.status==='over'){nbeep('b1');return}
  if(!next)return;const s=st.get(next.c.id);if(!s||s.stage<1||s.passed)return;
  if(next.c.t==='avg'&&next.c.role==='to'&&!(zone&&zone.z.id===next.c.zone&&(zone.status==='watch'||zone.status==='over')))return;
  const ad=Math.max(250,spd*S.sec),fr=Math.min(1,next.d/ad),over=next.c.max&&!next.c.zone&&spd*3.6>next.c.max+3&&next.d<Math.max(400,spd*25);
  nbCount++;
  if(over)nbeep('alarm');else if(next.d<300)nbeep('b3');else if(fr<.3)nbeep('b2');else if(fr<.6||nbCount%2===0)nbeep('b1');
}
function postNotif(key,title,body,loud){
  if(!LNP)return;const now=Date.now(),isNew=notif.key!==key;
  if(!isNew&&!loud&&now-notif.t<1500)return;notif={key,t:now};
  try{LNP.schedule({notifications:[{id:NOTIF_ID,title,body,largeBody:body,channelId:isNew||loud?'cam_alert':'cam_live',smallIcon:'ic_stat_antiradar',iconColor:'#E3342F',autoCancel:true,isExactNotification:false,foreground:true}]}).catch(e=>console.warn('notif',e))}catch(e){}
}
function clearNotif(){if(!notif.key)return;notif={key:'',t:0};try{LNP&&LNP.cancel({notifications:[{id:NOTIF_ID}]}).catch(()=>{})}catch(e){}}
function notifyTick(){
  if(!NATIVE||!LNP||!running)return;
  if(appVisible){clearNotif();return}
  if(zone){
    const c=zoneCalc(last?last.t:Date.now());
    postNotif('z'+zone.z.id+(zone.status==='over'?'!':''),t('avg')+' · '+zone.z.road+' · '+c.lim+' km/h',t('nZoneB',{avg:c.s<150?'—':Math.round(c.avg),max:zone.status==='wait'?'—':Math.max(0,Math.floor(c.maxNow)),left:fmtDist(c.rem)}),false);
    return;
  }
  if(next){
    const s=st.get(next.c.id),c=next.c;
    if(s&&s.stage>0&&!s.passed&&!(c.t==='avg'&&c.role==='to')){
      const over=c.max&&!c.zone&&spd*3.6>c.max+3&&next.d<Math.max(400,spd*25);
      postNotif(c.id+':'+s.stage+(over?'!':''),t(typeKey(c))+(c.max?' · '+c.max+' km/h':''),fmtDist(next.d)+(spd>3?' · '+t('eta',{s:fmtSec(next.d/spd)}):'')+(over?' · '+t('nOver'):''),false);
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
const Q='[out:json][timeout:90];(node["highway"="speed_camera"]'+BB+';node["enforcement"]'+BB+';)->.n;rel["type"="enforcement"]'+BB+'->.r;(node(r.r:"device");node(r.r:"from");node(r.r:"to");)->.m;(.n;.m;.r;);out body;';
const Q2='[out:json][timeout:90];(node["highway"="speed_camera"]'+BB+';node["enforcement"]'+BB+';);out body;';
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
    out.set(n.id,Object.assign({id:'o'+n.id,lat:+(+n.lat).toFixed(6),lon:+(+n.lon).toFixed(6),t:type,max:max||num(tg.maxspeed)||(prev&&prev.max)||null,dir:dirOf(tg.direction!=null?tg.direction:tg['camera:direction'])},extra||{}));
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
async function update(silent){
  if(busy)return;busy=true;if(!silent)msg(t('updating'));renderSet();
  let list=null;
  try{list=await Promise.any(EPS.map(ep=>grab(ep,Q,70000)))}catch(e){console.warn('full query failed',e)}
  if(!list){try{list=await Promise.any(EPS.map(ep=>grab(ep,Q2,60000)))}catch(e){console.warn('simple query failed',e)}}
  busy=false;
  if(list){cams={ts:Date.now(),list};LS.set('abg_cams',cams);msg(t('updated',{n:list.length}));afterData();return true}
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
  for(const z of zones){const lim=zl(z);zoneCams.push({id:'zs_'+z.id,t:'avg',role:'from',zone:z.id,lat:z.s.lat,lon:z.s.lon,max:lim,dir:z.br0},{id:'ze_'+z.id,t:'avg',role:'to',zone:z.id,lat:z.e.lat,lon:z.e.lon,max:lim,dir:z.br1})}
}
async function loadZones(){
  const stored=LS.get('abg_zones',null);let bundled=null;
  try{bundled=await(await fetch('zones.json?v=4')).json()}catch(e){console.warn('bundled zones',e)}
  const pick=stored&&bundled?((stored.version||'')>=(bundled.version||'')?stored:bundled):(stored||bundled);
  if(pick)setZones(pick,false);
  afterData();
  if(navigator.onLine&&Date.now()-LS.get('abg_zchk',0)>3*864e5)checkZones(true);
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
const COL={speed:'#e3342f',avg:'#6f9dff',red:'#ff8a3d',mobile:'#ff5fa2',user:'#4fd1e0'};
function afterData(){renderCount();refreshMapData();evaluate();renderSet();if(S.view==='zones')renderZonesView()}

/* ---------- sound / voice ---------- */
let ac=null,acAt=0,hiddenAt=0,quietUntil=0,lastBeep=0,fixAt=0,voices=[];
function newCtx(){try{if(ac&&ac.close)ac.close().catch(()=>{})}catch(e){}ac=null;try{ac=new(window.AudioContext||window.webkitAudioContext)();acAt=Date.now()}catch(e){ac=null}}
function wakeAudio(){if(!ac||ac.state==='closed')newCtx();if(ac&&ac.state!=='running'){try{ac.resume()}catch(e){}}}
function tone(f,len,vol){wakeAudio();if(!ac)return;try{const o=ac.createOscillator(),g=ac.createGain(),s0=ac.currentTime+.01;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.0001,s0);g.gain.exponentialRampToValueAtTime(vol||.3,s0+.008);g.gain.exponentialRampToValueAtTime(.0001,s0+len);o.connect(g);g.connect(ac.destination);o.start(s0);o.stop(s0+len+.02)}catch(e){}}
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
function beep(n,f){if(!S.beep)return;if(NATIVE){lastBeep=performance.now()+n*220;nbeep(n>=3?'alarm':n===2?'b2':'b1');return}wakeAudio();if(!ac)return;lastBeep=performance.now()+n*220;try{for(let i=0;i<n;i++){const o=ac.createOscillator(),g=ac.createGain(),s0=ac.currentTime+i*.22;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.0001,s0);g.gain.exponentialRampToValueAtTime(.3,s0+.01);g.gain.exponentialRampToValueAtTime(.0001,s0+.17);o.connect(g);g.connect(ac.destination);o.start(s0);o.stop(s0+.19)}}catch(e){}}
let sq=[],speaking=false,spT=0,curU=null;
function say(txt){if(NATIVE&&TTSP){if(!S.voice||!txt)return;sq.push(txt);if(sq.length>3)sq.splice(0,sq.length-3);if(!speaking)speakNextNative();return}if(!S.voice||!('speechSynthesis'in window)||!txt)return;sq.push(txt);if(sq.length>3)sq.splice(0,sq.length-3);if(!speaking)speakNext()}
function speakNext(){
  const txt=sq.shift();if(!txt){speaking=false;curU=null;quietUntil=performance.now()+250;return}
  speaking=true;quietUntil=performance.now()+12000;
  try{
    const ss=speechSynthesis;if(!curU&&(ss.speaking||ss.pending))ss.cancel();
    const u=new SpeechSynthesisUtterance(txt);curU=u;u.lang=S.lang==='bg'?'bg-BG':'en-GB';
    const v=langVoice();if(v)u.voice=v;u.rate=1.05;u.volume=1;
    let done=false;const fin=()=>{if(done)return;done=true;clearTimeout(spT);setTimeout(speakNext,120)};
    u.onend=fin;u.onerror=ev=>{lastSpeechErr=(ev&&ev.error)||'error';fin()};spT=setTimeout(fin,Math.min(12000,2500+txt.length*90));
    setTimeout(()=>{try{ss.resume();ss.speak(u)}catch(e){fin()}},60);
  }catch(e){speaking=false;curU=null;quietUntil=0}
}
let lastSpeechErr='';
async function speakNextNative(){
  const txt=sq.shift();if(!txt){speaking=false;quietUntil=performance.now()+250;return}
  speaking=true;quietUntil=performance.now()+15000;
  try{await TTSP.speak({text:txt,lang:S.lang==='bg'?'bg-BG':'en-US',rate:1.0,pitch:1.0,volume:1.0,category:'playback',queueStrategy:1})}catch(e){lastSpeechErr=String((e&&e.message)||e).slice(0,60)}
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
  if(!demoT){const g=$('#gps');g.textContent=t('gps_ok',{a:Math.round(last.acc)});g.className='chip '+(last.acc<40?'ok':'')}
  if(nav)navUpdate();
  evaluate();zoneTick();renderAll();
  nativeBeepTick();notifyTick();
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
    if(s.was&&!s.passed&&s.d<450&&n.d<450){s.passed=true;if(s.stage>0&&!(n.c.zone))beep(1,520)}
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
    if(stage===1)alertOut(t('zv_endsoon',{d:sayDist(a.d),avg:Math.round(zc.avg)}),2,880,[200,100,200]);
    else if(zc.avg>lim)alertOut(t('v2over',{lim}),4,1320,[400,100,400]);
    return;
  }
  const over=lim&&spd*3.6>lim+3;
  if(stage===1)alertOut(t(lim?'v1':'v1n',{type:t(typeKey(c)),dist:sayDist(a.d),lim}),2,880,[220,120,220]);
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
  else if(s==='over'){zone.lastWarn=np;alertOut(t('zv_over',{avg:Math.round(c.avg),lim:c.lim,max:Math.floor(c.maxNow)}),3,1300,[300,100,300])}
  else if(s==='lost'&&prev!=='lost'){zone.lastWarn=np;alertOut(t('zv_lost'),2,500,[400])}
}
function finishZone(now){
  const z=zone.z,el=Math.max(1,(now-zone.t0)/1000),avg=z.len/el*3.6,lim=zl(z),ok=avg<=lim;
  const smp=zone.smp,step=Math.max(1,Math.ceil(smp.length/120)),h=LS.get('abg_hist',[]);
  h.unshift({id:z.id,road:z.road,desc:z.desc,dir:z.dir,ts:Date.now(),avg:Math.round(avg*10)/10,lim,vmax:Math.round(zone.vmax),dur:Math.round(el),len:z.len,veh:S.veh,demo:zone.demo,smp:smp.filter((x,i)=>i%step===0)});
  LS.set('abg_hist',h.slice(0,100));
  alertOut(t('zv_out',{avg:Math.round(avg),lim})+' '+t(ok?'zv_ok':'zv_bad'),ok?1:3,ok?660:1300,[200]);
  msg(t('zv_out',{avg:Math.round(avg),lim}));
  zone=null;renderZone();if(S.view==='zones')renderZonesView();
}

/* continuous radar-detector beeping */
setInterval(()=>{
  if(NATIVE||!running||!S.beep)return;
  const now=performance.now();if(now<quietUntil)return;
  if(zone&&S.cont&&zone.status==='over'){if(now-lastBeep>900){lastBeep=now;tone(1250,.06,.25)}return}
  if(!S.cont||!next)return;
  const s=st.get(next.c.id);if(!s||s.stage<1||s.passed)return;
  if(next.c.t==='avg'&&next.c.role==='to'&&!(zone&&zone.z.id===next.c.zone&&(zone.status==='watch'||zone.status==='over')))return;
  const d=Math.max(0,next.d-spd*(now-fixAt)/1000),ad=Math.max(250,spd*S.sec),fr=Math.min(1,d/ad);
  const over=next.c.max&&!next.c.zone&&spd*3.6>next.c.max+3&&d<Math.max(400,spd*25),gap=over?170:160+fr*1500;
  if(now-lastBeep<gap)return;lastBeep=now;
  tone(over?1500:d<300?1150:900,over?.07:.08,over?.35:.25);
},60);

/* ---------- render ---------- */
function renderCount(){$('#count').textContent=t('camsChip',{n:allCams().filter(c=>!c.zone).length});const h=$('#mhint');if(h)h.textContent=t('mapInfo',{n:allCams().filter(c=>!c.zone).length,z:zones.length})}
function renderAll(){renderCard();renderZone();if(!raf)draw()}
function renderCard(){
  const sp=Math.round(spd*3.6),over=!!(next&&next.c.max&&!next.c.zone&&sp>next.c.max+3&&(st.get(next.c.id)||{}).stage>0);
  $('#spd').textContent=sp;$('#mspd').textContent=sp;
  $('#speedBox').classList.toggle('over',over);$('#mspeed').classList.toggle('over',over);
  const lim=$('#lim'),set3=(a,b,c)=>{$('#ctype').textContent=a;const cd=$('#cdist');cd.textContent=b;cd.classList.toggle('txt',!/\d/.test(b)||b.length>9);$('#ceta').textContent=c};
  if(!cams.list.length&&!pins.length&&!zones.length){set3(t('next'),'—',t('no_cams'));lim.className='sign none';lim.textContent='–'}
  else if(!running&&!last){set3(t('next'),'—',t('idle'));lim.className='sign none';lim.textContent='–'}
  else if(!next){set3(t('next'),t('none_ahead'),'');lim.className='sign none';lim.textContent='–'}
  else{
    const c=next.c;set3(t(typeKey(c))+(c.zone?' · '+((zones.find(z=>z.id===c.zone)||{}).road||''):''),fmtDist(next.d),spd>3?t('eta',{s:fmtSec(next.d/spd)}):'');
    if(c.max){lim.className='sign';lim.textContent=c.max}else{lim.className='sign none';lim.textContent='?'}
  }
  $('#list').innerHTML=aheadList.slice(1,4).map(a=>'<li><span>'+esc(t(typeKey(a.c)))+(a.c.max?' · '+esc(a.c.max):'')+'</span><span>'+esc(fmtDist(a.d))+'</span></li>').join('');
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

/* radar scope */
const cv=$('#radar'),ctx=cv.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let raf=0;
function draw(){
  const w=cv.clientWidth,h=cv.clientHeight,dpr=window.devicePixelRatio||1;
  if(!w||!h)return;
  if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
  const cx=w/2,cy=h/2,R=Math.min(w,h)/2-10,rng=S.range*1000,hd=hdg||0;
  ctx.strokeStyle='#2a4256';ctx.lineWidth=1;
  for(let i=1;i<=3;i++){ctx.beginPath();ctx.arc(cx,cy,R*i/3,0,7);ctx.stroke()}
  ctx.beginPath();ctx.moveTo(cx-R,cy);ctx.lineTo(cx+R,cy);ctx.moveTo(cx,cy-R);ctx.lineTo(cx,cy+R);ctx.stroke();
  const na=-hd*rad;ctx.fillStyle='#8ea3b3';ctx.font='600 13px "Roboto Condensed",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(S.lang==='bg'?'С':'N',cx+Math.sin(na)*(R-10),cy-Math.cos(na)*(R-10));
  if(hdg!=null){const g=ctx.createLinearGradient(cx,cy,cx,cy-R);g.addColorStop(0,'#4fd1e033');g.addColorStop(1,'#4fd1e000');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R,-Math.PI/2-.42,-Math.PI/2+.42);ctx.closePath();ctx.fill()}
  if(running&&!reduce&&ctx.createConicGradient){const a=(performance.now()/2200)%1*Math.PI*2,g=ctx.createConicGradient(a-Math.PI/2,cx,cy);g.addColorStop(0,'#4fd1e055');g.addColorStop(.12,'#4fd1e000');g.addColorStop(1,'#4fd1e000');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill()}
  if(last){
    ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round';
    for(const z of nearZones){
      ctx.strokeStyle=zone&&zone.z===z?'#4fd1e0':'#6f9dffaa';ctx.beginPath();let on=false;
      for(const p of z.line){const d=dist(last.lat,last.lon,p[0],p[1]);if(d>rng*1.15){on=false;continue}const a=(brg(last.lat,last.lon,p[0],p[1])-hd)*rad,r=d/rng*R,x=cx+Math.sin(a)*r,y=cy-Math.cos(a)*r;if(on)ctx.lineTo(x,y);else{ctx.moveTo(x,y);on=true}}
      ctx.stroke();
    }
  }
  const ids=new Set(aheadList.map(a=>a.c.id));
  for(const n of nearby){
    if(n.d>rng*1.02)continue;const a=(n.b-hd)*rad,r=n.d/rng*R,x=cx+Math.sin(a)*r,y=cy-Math.cos(a)*r,ah=ids.has(n.c.id);
    ctx.globalAlpha=ah?1:.45;ctx.fillStyle=COL[n.c.t]||'#fff';ctx.beginPath();ctx.arc(x,y,ah?8:5,0,7);ctx.fill();
    if(next&&n.c.id===next.c.id){ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,13,0,7);ctx.stroke()}
  }
  ctx.globalAlpha=1;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(cx,cy-12);ctx.lineTo(cx+8,cy+9);ctx.lineTo(cx,cy+4);ctx.lineTo(cx-8,cy+9);ctx.closePath();ctx.fill();
}
function loop(){draw();raf=requestAnimationFrame(loop)}
new ResizeObserver(()=>draw()).observe(cv);
function renderLegend(){$('#legend').innerHTML=['speed','avg','red','mobile','user'].map(k=>'<span><i style="background:'+COL[k]+'"></i>'+esc(t(k))+'</span>').join('')}

/* ---------- views ---------- */
let mapOn=false;
function setView(v){
  if(!['radar','map','zones'].includes(v))v='radar';
  S.view=v;save();mapOn=v==='map';
  document.body.classList.remove('view-radar','view-map','view-zones');document.body.classList.add('view-'+v);
  $('#scope').hidden=v!=='radar';$('#mapView').hidden=v!=='map';$('#zonesView').hidden=v!=='zones';
  $$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.view===v));
  if(v==='map'&&initMap())setTimeout(()=>{map.resize();if(last&&follow)mapUpdate(true)},60);
  if(v==='zones')renderZonesView();
  if(v==='radar')setTimeout(draw,30);
}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button[data-view]');if(b)setView(b.dataset.view)});

/* zones list + history */
let zTab='zones';
function renderZonesView(){
  const box=$('#zlist');
  $$('#zTabs button').forEach(b=>b.classList.toggle('on',b.dataset.zt===zTab));
  $('#ztZones').textContent=t('zl_zones');$('#ztHist').textContent=t('zl_hist');$('#zq').placeholder=t('zl_search');
  $('#zq').hidden=zTab!=='zones';
  if(zTab==='hist'){
    const h=LS.get('abg_hist',[]);$('#zinfo').textContent='';
    if(!h.length){box.innerHTML='<div class="empty">'+esc(t('zl_noHist'))+'</div>';return}
    box.innerHTML=h.map((x,i)=>'<button class="hrow" data-h="'+i+'"><div class="hh"><span>'+esc(x.road)+' · '+esc(x.desc)+(x.demo?' · '+esc(t('demoChip')):'')+'</span><b class="'+(x.avg>x.lim?'bad':'good')+'">'+esc(Math.round(x.avg))+' / '+esc(x.lim)+'</b></div><small>'+esc(fmtDate(x.ts))+' · '+esc(t('h_line',{dur:fmtSec(x.dur),vmax:x.vmax}))+'</small><div class="hg"></div></button>').join('')+'<div class="btns"><button class="btn danger" id="hClr">'+esc(t('histClear'))+'</button></div>';
    return;
  }
  $('#zinfo').textContent=t('zl_info',{n:zones.length,d:zMeta.v?fmtDay(zMeta.v):'—'});
  const q=$('#zq').value.trim().toLowerCase(),h=LS.get('abg_hist',[]),lastBy={};
  for(const x of h)if(!lastBy[x.id])lastBy[x.id]=x;
  const list=zones.filter(z=>!q||[z.road,z.roadL,z.desc,z.s.name,z.e.name,z.s.nameL,z.e.nameL].join(' ').toLowerCase().includes(q));
  if(!list.length){box.innerHTML='<div class="empty">'+esc(t('zl_none'))+'</div>';return}
  const groups=new Map();for(const z of list){if(!groups.has(z.road))groups.set(z.road,[]);groups.get(z.road).push(z)}
  let html='';
  for(const[road,zs]of groups){
    html+='<div class="zgrp">'+esc(road)+' · '+esc(zonesTxt(zs.length))+'</div>';
    for(const z of zs){const lh=lastBy[z.id];html+='<button class="zrow" data-z="'+esc(z.id)+'"><span class="zs">'+esc(zl(z))+'</span><span class="zm"><div>'+esc(z.desc)+'</div><small>'+esc(fmtDist(z.len))+' · '+esc(t('dir_'+z.dir))+(z.s.km?' · km '+esc(z.s.km):'')+'</small></span>'+(lh?'<span class="zl">'+esc(t('zl_last'))+'<b class="'+(lh.avg>lh.lim?'bad':'')+'">'+esc(Math.round(lh.avg))+'</b></span>':'')+'</button>'}
  }
  box.innerHTML=html;
}
function graphSVG(x){
  const s=x.smp||[];if(s.length<2)return'';
  const W=320,H=90,mx=Math.max(x.lim+10,...s.map(p=>p[1])),X=v=>(v/Math.max(1,x.dur)*W).toFixed(1),Y=v=>(H-4-v/mx*(H-10)).toFixed(1);
  return'<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none"><line x1="0" x2="'+W+'" y1="'+Y(x.lim)+'" y2="'+Y(x.lim)+'" stroke="#e3342f" stroke-dasharray="5 4" stroke-width="1.5"/><polyline fill="none" stroke="#4fd1e0" stroke-width="2" points="'+s.map(p=>X(p[0])+','+Y(p[1])).join(' ')+'"/></svg>';
}
$('#zTabs').addEventListener('click',e=>{const b=e.target.closest('button[data-zt]');if(!b)return;zTab=b.dataset.zt;renderZonesView()});
$('#zq').addEventListener('input',()=>renderZonesView());
$('#zlist').addEventListener('click',e=>{
  if(e.target.closest('#hClr')){LS.set('abg_hist',[]);renderZonesView();return}
  const hr=e.target.closest('.hrow');
  if(hr){const x=LS.get('abg_hist',[])[+hr.dataset.h],g=hr.querySelector('.hg');if(x&&g)g.innerHTML=g.innerHTML?'':graphSVG(x);return}
  const zr=e.target.closest('.zrow');
  if(zr){const z=zones.find(q=>q.id===zr.dataset.z);if(!z)return;setView('map');if(!map)return;follow=false;$('#recenter').hidden=!last;setTimeout(()=>{map.resize();fitLine(z.line,{top:60,bottom:60});const m=z.line[Math.floor(z.line.length/2)];openPop([m[1],m[0]],zonePopup(z))},120)}
});

/* ---------- map: MapLibre + OpenFreeMap (free, no API key) ---------- */
let map=null,meMk=null,follow=true,mapCams=[],popup=null,themeNow='';
const BGB=[[22.35,41.23],[28.62,44.22]];
const STYLE={light:'https://tiles.openfreemap.org/styles/liberty',dark:'https://tiles.openfreemap.org/styles/dark'};
const theme=()=>S.mapTheme==='light'||S.mapTheme==='dark'?S.mapTheme:((h=>h>=19||h<7)(new Date().getHours())?'dark':'light');
const backupStyle=dark=>({version:8,sources:{osm:{type:'raster',tiles:['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],tileSize:256,maxzoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}},layers:[{id:'osm',type:'raster',source:'osm',paint:dark?{'raster-brightness-max':.62,'raster-saturation':-.35,'raster-contrast':.12}:{}}]});
let styleT=0,styleOK=false,usingBackup=false;
function loadStyle(){styleOK=false;clearTimeout(styleT);if(!usingBackup)styleT=setTimeout(()=>{if(!styleOK&&map){usingBackup=true;map.setStyle(backupStyle(themeNow==='dark'),{diff:false})}},8000);map.setStyle(usingBackup?backupStyle(themeNow==='dark'):STYLE[themeNow],{diff:false})}
function initMap(){
  if(map)return true;
  if(!window.maplibregl){msg(t('mapNet'));return false}
  themeNow=theme();
  const o={container:'map',style:{version:8,sources:{},layers:[{id:'bg',type:'background',paint:{'background-color':'#0c151d'}}]},attributionControl:{compact:true},maxPitch:60,dragRotate:true,touchPitch:true};
  if(last){o.center=[last.lon,last.lat];o.zoom=15}else{o.center=[25.48,42.73];o.zoom=6}
  try{map=new maplibregl.Map(o)}catch(e){console.warn('map',e);map=null;msg(t('mapFail'));return false}
  if(!last)map.fitBounds(BGB,{padding:20,duration:0});
  map.on('style.load',onStyle);
  loadStyle();
  map.on('movestart',e=>{if(e&&e.originalEvent){follow=false;$('#recenter').hidden=!last}});
  map.on('click',onMapClick);
  map.on('error',e=>console.warn('map error',e&&e.error&&e.error.message));
  return true;
}
function onStyle(){
  if(map.getStyle().name!==undefined||map.getStyle().layers.length>1){styleOK=true;clearTimeout(styleT)}
  try{
    const tf=S.lang==='bg'?['coalesce',['get','name:bg'],['get','name']]:['coalesce',['get','name:en'],['get','name_en'],['get','name:latin'],['get','name']];
    for(const l of map.getStyle().layers||[]){if(l.type!=='symbol')continue;const v=map.getLayoutProperty(l.id,'text-field');if(v&&JSON.stringify(v).includes('name'))map.setLayoutProperty(l.id,'text-field',tf)}
  }catch(e){console.warn('labels',e)}
  addOverlays();
}
function addOverlays(){
  if(!map)return;
  const dark=themeNow==='dark',src=(id,data)=>{if(!map.getSource(id))map.addSource(id,{type:'geojson',data})},add=l=>{if(!map.getLayer(l.id))map.addLayer(l)},lay={'line-cap':'round','line-join':'round'};
  src('zones',zonesGeo());src('routes',routesGeo());src('cams',camsGeo());
  add({id:'zones-line',type:'line',source:'zones',layout:lay,paint:{'line-color':'#6f9dff','line-width':['interpolate',['linear'],['zoom'],6,2.5,12,5,17,9],'line-opacity':.9}});
  add({id:'route-alt',type:'line',source:'routes',filter:['==',['get','sel'],0],layout:lay,paint:{'line-color':dark?'#7d8fa1':'#8193a8','line-width':['interpolate',['linear'],['zoom'],8,4,16,9],'line-opacity':.95}});
  add({id:'route-case',type:'line',source:'routes',filter:['==',['get','sel'],1],layout:lay,paint:{'line-color':'#06323a','line-width':['interpolate',['linear'],['zoom'],8,7,16,14]}});
  add({id:'route-main',type:'line',source:'routes',filter:['==',['get','sel'],1],layout:lay,paint:{'line-color':dark?'#4fd1e0':'#12a4bb','line-width':['interpolate',['linear'],['zoom'],8,4.5,16,9]}});
  add({id:'cams-c',type:'circle',source:'cams',paint:{'circle-color':['match',['get','t'],'speed','#e3342f','avg','#6f9dff','red','#ff8a3d','mobile','#ff5fa2','user','#4fd1e0','#ffffff'],'circle-radius':['interpolate',['linear'],['zoom'],5,2.5,9,4,13,6.5,17,9],'circle-stroke-width':1.5,'circle-stroke-color':dark?'#0b1218':'#ffffff'}});
}
const zonesGeo=()=>({type:'FeatureCollection',features:zones.map((z,i)=>({type:'Feature',properties:{i},geometry:{type:'LineString',coordinates:z.line.map(p=>[p[1],p[0]])}}))});
function camsGeo(){mapCams=allCams();return{type:'FeatureCollection',features:mapCams.map((c,i)=>({type:'Feature',properties:{i,t:c.t},geometry:{type:'Point',coordinates:[c.lon,c.lat]}}))}}
const routesGeo=()=>({type:'FeatureCollection',features:routeOpts.map((o,i)=>({type:'Feature',properties:{i,sel:i===selRoute?1:0},geometry:{type:'LineString',coordinates:o.co.map(p=>[p[1],p[0]])}}))});
function setSrc(id,data){const sc=map&&map.getSource(id);if(sc)sc.setData(data)}
function refreshMapData(){if(!map)return;setSrc('zones',zonesGeo());setSrc('cams',camsGeo())}
function refreshRoutes(){if(map)setSrc('routes',routesGeo())}
function pop(title,lines){const d=document.createElement('div'),b=document.createElement('b');b.textContent=title;d.appendChild(b);for(const l of lines){if(!l)continue;const p=document.createElement('div');p.className='pm';p.textContent=l;d.appendChild(p)}return d}
function zonePopup(z){return pop(z.road+' · '+z.desc,[t('dir_'+z.dir)+' · '+fmtDist(z.len),t('zLimits',{car:z.lim.car||'–',truck:z.lim.truck||'–',bus:z.lim.bus||'–',moto:z.lim.moto||'–'}),z.s.km?'km '+z.s.km+' → '+z.e.km:'',z.ver?t('verified',{d:fmtDay(z.ver)}):''])}
function camPopup(c){if(c.zone){const z=zones.find(x=>x.id===c.zone);if(z)return zonePopup(z)}return pop(t(typeKey(c)),[c.max?t('limitX',{v:c.max}):'',c.t==='mobile'?t('repMobileS'):''])}
function routeBtn(d){const b=document.createElement('button');b.className='btn pri popbtn';b.textContent=t('routeHere');b.onclick=()=>{closePop();pickDest(d)};return b}
function openPop(ll,el,d){closePop();if(d&&!nav)el.appendChild(routeBtn(d));popup=new maplibregl.Popup({closeButton:true,maxWidth:'290px',offset:12}).setLngLat(ll).setDOMContent(el).addTo(map)}
function closePop(){if(popup){popup.remove();popup=null}}
function onMapClick(e){
  const p=e.point,box=[[p.x-14,p.y-14],[p.x+14,p.y+14]],ids=['cams-c','route-alt','zones-line'].filter(id=>map.getLayer(id));
  const fs=ids.length?map.queryRenderedFeatures(box,{layers:ids}):[];
  const f=fs.find(x=>x.layer.id==='cams-c')||fs.find(x=>x.layer.id==='route-alt')||fs.find(x=>x.layer.id==='zones-line');
  if(f&&f.layer.id==='cams-c'){const c=mapCams[+f.properties.i];if(c)openPop(e.lngLat,camPopup(c),{name:t(typeKey(c)),sub:'',lat:c.lat,lon:c.lon});return}
  if(f&&f.layer.id==='route-alt'){selRoute=+f.properties.i;refreshRoutes();showRouteSheet();return}
  const ll={lat:e.lngLat.lat,lon:e.lngLat.lng};
  if(f&&f.layer.id==='zones-line'){const z=zones[+f.properties.i];if(z)openPop(e.lngLat,zonePopup(z),{name:z.road+' · '+z.desc,sub:'',lat:ll.lat,lon:ll.lon});return}
  if(nav){closePop();return}
  const sub=ll.lat.toFixed(5)+', '+ll.lon.toFixed(5);openPop(e.lngLat,pop(t('pinned'),[sub]),{name:t('pinned'),sub,lat:ll.lat,lon:ll.lon});
}
function fitLine(co,pad){
  let a=90,b=-90,c=180,d=-180;for(const p of co){if(p[0]<a)a=p[0];if(p[0]>b)b=p[0];if(p[1]<c)c=p[1];if(p[1]>d)d=p[1]}
  const H=map.getContainer().clientHeight||400,P=Object.assign({top:80,bottom:40,left:30,right:30},pad||{});
  if(P.top+P.bottom>H-60){const k=(H-60)/(P.top+P.bottom);P.top=Math.round(P.top*k);P.bottom=Math.round(P.bottom*k)}
  map.fitBounds([[c,a],[d,b]],{padding:P,bearing:0,pitch:0,duration:600,maxZoom:16});
}
function mapUpdate(force){
  if(!map||!mapOn||!last)return;
  if(!meMk){const el=document.createElement('div');el.className='me';el.innerHTML='<svg viewBox="0 0 34 34"><circle cx="17" cy="17" r="15" fill="#4fd1e0" opacity=".3"/><path d="M17 5 L26 27 L17 22 L8 27 Z" fill="#fff" stroke="#0f171e" stroke-width="1.5" stroke-linejoin="round"/></svg>';meMk=new maplibregl.Marker({element:el,rotationAlignment:'map',pitchAlignment:'map'}).setLngLat([last.lon,last.lat]).addTo(map)}
  meMk.setLngLat([last.lon,last.lat]);meMk.setRotation(hdg||0);
  if(!follow)return;
  const H=map.getContainer().clientHeight||400;
  if(nav)map.easeTo({center:[last.lon,last.lat],zoom:spd>25?15:spd>13?16:17,bearing:hdg==null?map.getBearing():hdg,pitch:50,padding:{top:Math.round(H*.42),bottom:0,left:0,right:0},duration:force?0:950,easing:x=>x});
  else map.easeTo({center:[last.lon,last.lat],zoom:force?Math.max(map.getZoom(),15):map.getZoom(),bearing:0,pitch:0,padding:{top:0,bottom:0,left:0,right:0},duration:force?0:800});
}
$('#bgBtn').onclick=()=>{if(!initMap())return;follow=false;$('#recenter').hidden=!last;map.fitBounds(BGB,{padding:20,bearing:0,pitch:0,duration:700})};
$('#recenter').onclick=()=>{follow=true;$('#recenter').hidden=true;mapUpdate(true)};
setInterval(()=>{if(map&&theme()!==themeNow){themeNow=theme();loadStyle()}},300000);

/* ---------- search + routes + navigation ---------- */
let qT=0,qCtl=null,resItems=[],routeOpts=[],selRoute=0,destP=null;
$('#q').addEventListener('input',()=>{clearTimeout(qT);const v=$('#q').value.trim();$('#qx').hidden=!v;if(v.length<2){showRecent();return}qT=setTimeout(()=>search(v),350)});
$('#q').addEventListener('focus',()=>{if(!$('#q').value.trim())showRecent()});
$('#q').addEventListener('keydown',e=>{if(e.key==='Enter'&&resItems[0])pickDest(resItems[0])});
$('#qx').onclick=()=>{$('#q').value='';$('#qx').hidden=true;$('#results').hidden=true;if(!nav){routeOpts=[];refreshRoutes();$('#routeSheet').hidden=true}};
async function search(v){
  if(qCtl)qCtl.abort();qCtl=new AbortController();showResults(null,t('searching'));
  let u='https://photon.komoot.io/api/?limit=7&bbox=22.3,41.2,28.7,44.25&q='+encodeURIComponent(v);
  if(last)u+='&lat='+last.lat.toFixed(4)+'&lon='+last.lon.toFixed(4);
  try{
    const j=await(await fetch(u,{signal:qCtl.signal})).json();
    const items=(j.features||[]).map(f=>{const p=f.properties||{},co=(f.geometry&&f.geometry.coordinates)||[0,0],street=[p.street,p.housenumber].filter(Boolean).join(' '),name=String(p.name||street||p.city||'?');
      const sub=[p.name&&street?street:'',p.city||p.town||p.village||'',p.state||''].filter((x,i,a)=>x&&a.indexOf(x)===i&&x!==name).join(', ');return{name,sub,lat:+co[1],lon:+co[0]}}).filter(x=>isFinite(x.lat)&&isFinite(x.lon));
    showResults(items,t('noRes'));
  }catch(e){if(e.name!=='AbortError')showResults([],t('searchFail'))}
}
function showResults(items,empty){
  const ul=$('#results');resItems=items||[];ul.hidden=false;
  ul.innerHTML=resItems.length?resItems.map((r,i)=>'<li><button data-i="'+i+'">'+esc(r.name)+(r.sub?'<small>'+esc(r.sub)+'</small>':'')+'</button></li>').join(''):'<li class="empty">'+esc(empty||'')+'</li>';
}
function showRecent(){const rc=LS.get('abg_recent',[]);if(!rc.length){$('#results').hidden=true;resItems=[];return}showResults(rc,'')}
$('#results').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b)pickDest(resItems[+b.dataset.i])});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.mtop'))$('#results').hidden=true});
async function pickDest(d){
  if(!d)return;
  $('#results').hidden=true;$('#q').blur();$('#q').value=d.name;$('#qx').hidden=false;destP=d;
  const rc=LS.get('abg_recent',[]).filter(x=>!(Math.abs(x.lat-d.lat)<1e-4&&Math.abs(x.lon-d.lon)<1e-4));
  rc.unshift({name:d.name,sub:d.sub||'',lat:d.lat,lon:d.lon});LS.set('abg_recent',rc.slice(0,6));
  if(!running)start();
  if(!last){msg(t('waitGps'));const t0=Date.now();while(!last&&Date.now()-t0<20000)await new Promise(r=>setTimeout(r,300))}
  if(!last){msg(t('noGpsYet'));return}
  msg(t('routing'));
  try{
    const rs=await getRoutes(last,d);
    routeOpts=rs.map(prepRoute).sort((a,b)=>a.dur-b.dur);selRoute=0;
    showRouteSheet();drawRoutes(true);msg('');
  }catch(e){console.warn('route',e);msg(t('routeFail'))}
}
async function getRoutes(a,b){
  const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),20000);
  try{
    const u='https://router.project-osrm.org/route/v1/driving/'+a.lon.toFixed(6)+','+a.lat.toFixed(6)+';'+(+b.lon).toFixed(6)+','+(+b.lat).toFixed(6)+'?overview=full&geometries=geojson&steps=true&alternatives=3';
    const j=await(await fetch(u,{signal:ctl.signal})).json();
    if(j.code!=='Ok'||!j.routes||!j.routes.length)throw new Error(j.code||'no route');
    return j.routes;
  }finally{clearTimeout(to)}
}
function prepRoute(r){
  const co=r.geometry.coordinates.map(c=>[c[1],c[0]]),n=co.length,kx=Math.cos(co[0][0]*rad)*111320,ky=110540,xy=co.map(c=>[c[1]*kx,c[0]*ky]),cum=[0];
  let a=90,b=-90,c1=180,d1=-180;
  for(let i=0;i<n;i++){if(i)cum.push(cum[i-1]+Math.hypot(xy[i][0]-xy[i-1][0],xy[i][1]-xy[i-1][1]));const p=co[i];if(p[0]<a)a=p[0];if(p[0]>b)b=p[0];if(p[1]<c1)c1=p[1];if(p[1]>d1)d1=p[1]}
  const steps=[];let si=0;
  for(const leg of r.legs||[])for(const s of leg.steps||[]){
    const m=s.maneuver||{},lc=m.location||[co[0][1],co[0][0]],px=lc[0]*kx,py=lc[1]*ky;let bi=si,bd=1e18;
    for(let i=si;i<Math.min(n,si+6000);i++){const dd=(xy[i][0]-px)**2+(xy[i][1]-py)**2;if(dd<bd){bd=dd;bi=i}}
    si=bi;steps.push({type:m.type||'',mod:m.modifier||'',exit:m.exit||0,name:String(s.name||''),idx:bi,cum:cum[bi]});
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
  return{co,xy,kx,ky,cum,steps,camPos,nc,nz,total:cum[n-1]||1,dur:r.duration,dist:r.distance};
}
function drawRoutes(fit){
  if(!map)return;refreshRoutes();const sr=routeOpts[selRoute];
  if(fit&&sr){follow=false;$('#recenter').hidden=false;const R=map.getContainer().getBoundingClientRect(),pn=$('#routeSheet .panel'),over=pn&&!$('#routeSheet').hidden?Math.max(0,R.bottom-(innerHeight-pn.offsetHeight)):0;fitLine(sr.co,{top:80,bottom:over+30})}
}
function showRouteSheet(){
  let few=0;routeOpts.forEach((o,i)=>{if(o.nc+o.nz<routeOpts[few].nc+routeOpts[few].nz)few=i});
  $('#rTitle').textContent=t('routesTo',{n:destP?destP.name:''});
  $('#routeList').innerHTML=routeOpts.map((o,i)=>'<button class="ropt'+(i===selRoute?' on':'')+'" data-r="'+i+'"><b>'+esc(fmtDur(o.dur))+'</b><span class="meta">'+esc(fmtDist(o.dist))+' · '+esc(camsTxt(o.nc))+' · '+esc(zonesTxt(o.nz))+'</span><br>'+(i===0?'<span class="badge c">'+esc(t('fastest'))+'</span>':'')+(routeOpts.length>1&&i===few&&o.nc+o.nz<routeOpts[0].nc+routeOpts[0].nz?'<span class="badge">'+esc(t('fewest'))+'</span>':'')+'</button>').join('')+'<button class="go" id="rGo">'+esc(t('goNav'))+'</button><p class="note">'+esc(t('noTraffic'))+'</p>';
  $('#routeSheet').hidden=false;
}
$('#routeList').addEventListener('click',e=>{
  if(e.target.closest('#rGo')){startNav();return}
  const b=e.target.closest('.ropt');if(b){selRoute=+b.dataset.r;showRouteSheet();drawRoutes(true)}
});
$('#rX').onclick=()=>{$('#routeSheet').hidden=true;if(!nav){routeOpts=[];refreshRoutes()}};
function startNav(){
  const o=routeOpts[selRoute];if(!o)return;
  nav=Object.assign(o,{idx:0,pos:0,off:0,lastRe:Date.now(),dest:destP,busy:false});
  for(const s of nav.steps)s.a1=s.a2=s.a3=0;
  routeOpts=[nav];selRoute=0;$('#routeSheet').hidden=true;drawRoutes(false);
  $('#searchBox').hidden=true;$('#results').hidden=true;$('#navBanner').hidden=false;$('#navFoot').hidden=false;$('#mhint').hidden=true;$('#bgBtn').hidden=true;
  follow=true;$('#recenter').hidden=true;
  if(!running)start();unlock();st.clear();navUpdate();evaluate();mapUpdate(true);
  const s0=nav.steps[0];say((s0&&s0.type==='depart'?stepText(s0)+'. ':'')+t('navStart',{d:fmtDur(nav.dur)}));
}
function endNav(){
  nav=null;routeOpts=[];refreshRoutes();closePop();if(map){map.setPadding({top:0,bottom:0,left:0,right:0});map.easeTo({bearing:0,pitch:0,duration:500})}
  $('#navBanner').hidden=true;$('#navFoot').hidden=true;$('#searchBox').hidden=false;$('#mhint').hidden=false;$('#bgBtn').hidden=false;$('#q').value='';$('#qx').hidden=true;
}
$('#navEnd').onclick=()=>{endNav();st.clear();evaluate();renderAll()};
const MOD={bg:{left:'наляво',right:'надясно','slight left':'леко наляво','slight right':'леко надясно','sharp left':'рязко наляво','sharp right':'рязко надясно',straight:'направо',uturn:'обратно'},en:{left:'left',right:'right','slight left':'slightly left','slight right':'slightly right','sharp left':'sharp left','sharp right':'sharp right',straight:'straight',uturn:'around'}};
const ORD={bg:['','първия','втория','третия','четвъртия','петия','шестия','седмия'],en:['','first','second','third','fourth','fifth','sixth','seventh']};
function stepText(s){
  const bg=S.lang==='bg',m=(MOD[S.lang]||MOD.en)[s.mod]||'',side=s.mod.includes('left')?(bg?'вляво':'left'):s.mod.includes('right')?(bg?'вдясно':'right'):(bg?'направо':'straight'),nm=s.name?(bg?' по ':' onto ')+s.name:'',to=s.name?(bg?' към ':' towards ')+s.name:'';
  switch(s.type){
    case'depart':return bg?'Тръгни'+nm:'Head out'+(s.name?' on '+s.name:'');
    case'arrive':return bg?'Пристигате':'You will arrive';
    case'roundabout':case'rotary':case'roundabout turn':{const o=(ORD[bg?'bg':'en'][s.exit])||(s.exit?s.exit+'.':'');return bg?'На кръговото вземи '+(o||'')+' изход'+to:'At the roundabout take the '+(o||'')+' exit'+nm}
    case'fork':return bg?'Дръж се '+side+to:'Keep '+side+to;
    case'on ramp':return bg?'Поеми по отбивката '+side+to:'Take the ramp on the '+side+to;
    case'off ramp':return bg?'Излез '+side+to:'Take the exit on the '+side+to;
    case'merge':return bg?'Влез в движението'+nm:'Merge'+nm;
    case'end of road':case'turn':return s.mod==='uturn'?(bg?'Направи обратен завой':'Make a U-turn'):s.mod==='straight'?(bg?'Продължи направо'+nm:'Continue straight'+nm):(bg?'Завий '+m+nm:'Turn '+m+nm);
    default:return(bg?'Продължи':'Continue')+(s.mod&&s.mod!=='straight'&&s.mod!=='uturn'?' '+m:'')+nm;
  }
}
const ARW={straight:0,'slight right':40,right:90,'sharp right':135,uturn:180,'sharp left':-135,left:-90,'slight left':-40};
const lowerFirst=s=>s?s[0].toLowerCase()+s.slice(1):s;
function sayNav(txt,force){if(!force&&performance.now()<quietUntil-300)return false;if(NATIVE)nbeep('chime');else tone(660,.07,.15);say(txt);return true}
function navUpdate(){
  if(!nav||!last)return;
  const px=last.lon*nav.kx,py=last.lat*nav.ky,xy=nav.xy,a0=Math.max(0,nav.idx-5),a1=Math.min(xy.length-2,nav.idx+800);
  let bi=-1,bd=1e18,bt=0;
  for(let i=a0;i<=a1;i++){const r=segDT(px,py,xy[i],xy[i+1]);if(r[0]<bd){bd=r[0];bi=i;bt=r[1]}}
  if(bi<0)return;
  if(bd>Math.max(45,last.acc*1.5)){nav.off++;if(nav.off>=3&&Date.now()-nav.lastRe>12000)reroute()}
  else{nav.off=0;nav.idx=bi;nav.pos=nav.cum[bi]+bt*(nav.cum[bi+1]-nav.cum[bi])}
  const remain=Math.max(0,nav.total-nav.pos);
  if(remain<35&&nav.off===0){sayNav(t('arrived'),true);msg(t('arrived'));endNav();return}
  let s=nav.steps.find(x=>x.cum>nav.pos+3&&x.type!=='depart');if(!s)s=nav.steps[nav.steps.length-1];if(!s)return;
  const dS=Math.max(0,s.cum-nav.pos);
  $('#navDist').textContent=fmtDist(dS);$('#navText').textContent=stepText(s);
  $('#navArrow').style.transform='rotate('+(s.type==='arrive'?0:(ARW[s.mod]||0))+'deg)';
  const left=nav.dur*remain/nav.total;
  $('#navFoot').textContent=t('etaLine',{t:fmtClock(Date.now()+left*1000),d:fmtDur(left),k:fmtDist(remain)});
  const far=spd>22?1500:600,mid=spd>22?500:200;
  if(!s.a1&&dS<=far&&dS>mid+150){if(sayNav(t('inD',{d:sayDist(dS)})+' '+lowerFirst(stepText(s))))s.a1=1}
  else if(!s.a2&&dS<=mid&&dS>80){if(sayNav(t('inD',{d:sayDist(dS)})+' '+lowerFirst(stepText(s)))){s.a2=1;s.a1=1}}
  else if(!s.a3&&dS<=60&&s.type!=='arrive'){if(sayNav(stepText(s))){s.a3=1;s.a2=1;s.a1=1}}
}
async function reroute(){
  if(!nav||nav.busy||!last)return;nav.busy=true;nav.lastRe=Date.now();sayNav(t('rerouting'),true);
  const d=nav.dest;
  try{const rs=await getRoutes(last,d);if(!nav)return;const o=prepRoute(rs[0]);nav=Object.assign(o,{idx:0,pos:0,off:0,lastRe:Date.now(),dest:d,busy:false});routeOpts=[nav];selRoute=0;drawRoutes(false);st.clear()}
  catch(e){if(nav)nav.busy=false}
}

/* ---------- start / stop ---------- */
async function keepAwake(){try{if('wakeLock'in navigator&&document.visibilityState==='visible')wake=await navigator.wakeLock.request('screen')}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&running)keepAwake()});
function setRunning(on){
  running=on;document.body.classList.toggle('running',on);const b=$('#go');b.textContent=on?t('stop'):t('start');b.classList.toggle('on',on);
  if(on&&!reduce&&!raf)loop();if(!on&&raf){cancelAnimationFrame(raf);raf=0;draw()}
}
function start(){
  unlock();
  if(!('geolocation'in navigator)){msg(t('nogeo'));return}
  setRunning(true);$('#gps').textContent=t('gps_wait');$('#gps').className='chip';
  if(NATIVE){startNativeWatch();keepAwake();beep(1,880);msg(t('started'));if(!cams.list.length||Date.now()-cams.ts>7*864e5)update(!!cams.list.length);return}
  watchId=navigator.geolocation.watchPosition(onPos,e=>{$('#gps').textContent=e.code===1?t('gps_den'):t('gps_wait');$('#gps').className='chip bad';if(e.code===1){msg(t('denied'));stop()}},{enableHighAccuracy:true,maximumAge:0,timeout:20000});
  keepAwake();beep(1,880);msg(t('started'));
  if(!cams.list.length||Date.now()-cams.ts>7*864e5)update(!!cams.list.length);
}
function stopTracking(){
  if(watchId!=null){navigator.geolocation.clearWatch(watchId);watchId=null}
  if(demoT){clearInterval(demoT);demoT=null}
  stopNativeWatch();
  try{wake&&wake.release()}catch(e){}wake=null;
  setRunning(false);st.clear();zone=null;next=null;spd=0;aheadList=[];nearby=[];resetVoice();document.body.classList.remove('alert','pulse');
  $('#gps').textContent=t('gps_off');$('#gps').className='chip';
}
function stop(){stopTracking();if(nav)endNav();renderAll()}
$('#go').onclick=()=>running?stop():start();
$('#range').onclick=()=>{S.range=S.range===1?3:S.range===3?6:1;save();$('#range').textContent=S.range+' '+t('km');draw()};

/* ---------- demo drives ---------- */
function follow_(path,v){
  const cum=[0];for(let i=1;i<path.length;i++)cum.push(cum[i-1]+dist(path[i-1][0],path[i-1][1],path[i][0],path[i][1]));
  const total=cum[cum.length-1];let d=0,i=0;
  last=null;spd=0;hdg=null;setRunning(true);unlock();if(S.voice&&!voiceOK())msg(t('noVoice'));if(NATIVE)startNativeWatch();
  $('#gps').textContent=t('demoChip');$('#gps').className='chip demo';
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
  follow_([dest(best.lat,best.lon,(dir+180)%360,4000),[best.lat,best.lon],dest(best.lat,best.lon,dir,700)],25);
}
function demoZone(){
  closeSheets();stop();
  if(!zones.length){msg(t('upd_fail'));return}
  const ref=last||{lat:42.1354,lon:24.7453};let best=null,bd=1e15;
  for(const z of zones){const d=dist(ref.lat,ref.lon,z.s.lat,z.s.lon);if(d<bd){bd=d;best=z}}
  follow_([dest(best.s.lat,best.s.lon,(best.br0+180)%360,3500)].concat(best.line,[dest(best.e.lat,best.e.lon,best.br1,600)]),(zl(best)+12)/3.6);
}
function demoRoute(){
  if(!nav)return;closeSheets();stopTracking();
  nav.idx=0;nav.pos=0;nav.off=0;for(const s of nav.steps)s.a1=s.a2=s.a3=0;
  follow=true;follow_(nav.co.slice(),25);
}

/* ---------- report ---------- */
const rep=$('#repSheet'),set=$('#setSheet');
function closeSheets(){rep.hidden=true;set.hidden=true}
document.addEventListener('click',e=>{if(e.target.closest('[data-close]')||e.target===rep||e.target===set)closeSheets()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeSheets();$('#results').hidden=true}});
$('#report').onclick=()=>{$('#repTitle').textContent=t('repTitle');for(const k of['repFixedT','repFixedS','repMobileT','repMobileS'])$('#'+k).textContent=t(k);rep.hidden=false};
function addPin(kind){
  closeSheets();if(!last){msg(t('need_gps'));return}
  pins.push({id:'u'+Date.now(),lat:+last.lat.toFixed(6),lon:+last.lon.toFixed(6),t:kind,dir:hdg==null?null:Math.round(hdg),ts:Date.now(),max:null});
  LS.set('abg_pins',pins);afterData();msg(t('saved'));beep(1,660);
}
$('#repFixed').onclick=()=>addPin('user');
$('#repMobile').onclick=()=>addPin('mobile');

/* ---------- settings ---------- */
function renderSet(){
  if(set.hidden)return;
  const tg=(k,label)=>'<div class="row"><label for="s_'+k+'">'+esc(label)+'</label><input type="checkbox" class="tg" id="s_'+k+'" data-k="'+k+'"'+(S[k]?' checked':'')+'></div>';
  const seg=(k,opts)=>'<div class="seg" data-seg="'+k+'">'+opts.map(o=>'<button data-v="'+o[0]+'" class="'+(String(S[k])===String(o[0])?'on':'')+'">'+esc(o[1])+'</button>').join('')+'</div>';
  const cd=cams.ts?new Date(cams.ts).toLocaleDateString(loc()):'';
  $('#setPanel').innerHTML='<h2><span>'+esc(t('settings'))+'</span><button class="x" data-close aria-label="Close">×</button></h2>'+
  '<div class="row"><span>'+esc(t('lang'))+'</span>'+seg('lang',[['bg','БГ'],['en','EN']])+'</div>'+
  '<div class="row"><span>'+esc(t('veh'))+'</span>'+seg('veh',[['car',t('car')],['truck',t('truck')],['bus',t('bus')],['moto',t('moto')]])+'</div>'+
  '<div class="row"><span>'+esc(t('warn'))+'</span>'+seg('sec',[[60,'1 '+t('minu')],[120,'2 '+t('minu')],[180,'3 '+t('minu')]])+'</div>'+
  '<div class="row"><span>'+esc(t('mapTheme'))+'</span>'+seg('mapTheme',[['auto',t('themeAuto')],['light',t('themeLight')],['dark',t('themeDark')]])+'</div>'+
  (NATIVE?'<h3>'+esc(t('bgTitleS'))+'</h3><p class="note">'+esc(t('bgNote'))+'</p><div class="btns"><button class="btn" id="b_bat">'+esc(t('bgBtn'))+'</button><button class="btn" id="b_ntest">'+esc(t('testNotif'))+'</button></div>':'')+'<h3>'+esc(t('sndTitle'))+'</h3><div class="btns"><button class="btn pri" id="b_snd">'+esc(t('sndTest'))+'</button>'+(NATIVE?'<button class="btn" id="b_tts">'+esc(t('ttsInstall'))+'</button>':'')+'</div><p class="note">'+esc(sndInfo())+'</p>'+(S.voice&&!voiceOK()?'<p class="note warnTxt">'+esc(t('noVoiceHelp'))+'</p>':'')+
  tg('voice',t('voice'))+tg('beep',t('beep'))+tg('cont',t('cont'))+tg('vib',t('vib'))+
  '<h3>'+esc(t('types'))+'</h3>'+tg('tSpeed',t('speed'))+tg('tAvg',t('avg'))+tg('tRed',t('red'))+tg('tMobile',t('mobile'))+tg('dirOnly',t('dirOnly'))+
  '<h3>'+esc(t('demoTitle'))+'</h3><div class="btns"><button class="btn pri" id="b_dCam">'+esc(t('demoCam'))+'</button><button class="btn pri" id="b_dZone">'+esc(t('demoZone'))+'</button>'+(nav?'<button class="btn pri" id="b_dRoute">'+esc(t('demoRoute'))+'</button>':'')+'</div><p class="note">'+esc(t('demoNote'))+'</p>'+
  '<h3>'+esc(t('data'))+'</h3><div>'+esc(cams.ts?t('camData',{n:cams.list.length,d:cd}):t('never'))+'</div>'+
  '<div class="btns"><button class="btn" id="b_upd"'+(busy?' disabled':'')+'>'+esc(busy?t('updating'):t('updateBtn'))+'</button></div>'+
  '<div style="margin-top:10px">'+esc(t('zoneData',{n:zones.length,d:zMeta.v?fmtDay(zMeta.v):'—'}))+'</div><div class="btns"><button class="btn" id="b_zupd">'+esc(t('zonesBtn'))+'</button></div>'+
  '<h3>'+esc(t('mine'))+'</h3><div>'+esc(t('mineCount',{n:pins.length}))+'</div>'+
  '<div class="btns"><button class="btn" id="b_exp">'+esc(t('exp'))+'</button><button class="btn" id="b_imp">'+esc(t('imp'))+'</button><button class="btn danger" id="b_clr">'+esc(t('clear'))+'</button></div>'+
  '<p class="note">'+esc(t('paste'))+'</p><textarea id="io" spellcheck="false"></textarea>'+
  '<p class="note">'+esc(t('about'))+'</p>';
}
function sndInfo(){if(NATIVE)return t('sndInfo',{a:NAP?t('ok'):'—',v:ttsLangs.length,l:S.lang==='bg'?'БГ':'EN',ok:ttsLangs.length?(nativeVoiceOK()?t('yes'):t('no')):'?'})+(lastSpeechErr?' · '+lastSpeechErr:'');return t('sndInfo',{a:ac?(ac.state==='running'?t('ok'):ac.state):'—',v:voices.length,l:S.lang==='bg'?'БГ':'EN',ok:voices.length?(langVoice()?t('yes'):t('no')):'?'})+(lastSpeechErr?' · '+lastSpeechErr:'')}
$('#openSet').onclick=()=>{loadVoices();set.hidden=false;renderSet()};
$('#setPanel').addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;S[k]=e.target.checked;save();if(k==='tAvg'||k==='tSpeed'||k==='tRed'||k==='tMobile'){afterData()}else evaluate()});
$('#setPanel').addEventListener('click',async e=>{
  const sb=e.target.closest('[data-seg] button');
  if(sb){const k=sb.parentNode.dataset.seg,v=sb.dataset.v;S[k]=k==='sec'?+v:v;save();if(k==='lang')applyLang();if(k==='veh'){buildZoneCams();afterData()}if(k==='mapTheme'&&map&&theme()!==themeNow){themeNow=theme();loadStyle()}renderSet();evaluate();renderAll();return}
  const id=e.target.id;
  if(id==='b_bat'){try{BGP&&BGP.openSettings()}catch(err){}return}
  if(id==='b_tts'){try{TTSP&&TTSP.openInstall()}catch(err){}return}
  if(id==='b_ntest'){try{if(LNP){await LNP.requestPermissions();const b='1,2 '+t('km')+' · '+t('eta',{s:fmtSec(48)});await LNP.schedule({notifications:[{id:NOTIF_ID,title:t('speed')+' · 50 km/h',body:b,largeBody:b,channelId:'cam_alert',smallIcon:'ic_stat_antiradar',iconColor:'#E3342F',autoCancel:true,isExactNotification:false,foreground:true}]});notif={key:'test',t:Date.now()}}}catch(err){console.warn(err)}return}
  if(id==='b_snd'){unlock();beep(2,880);vib([200,100,200]);flash();setTimeout(()=>say(t('testPhrase')),520);setTimeout(()=>{loadVoices();renderSet()},1600)}
  else if(id==='b_upd'){unlock();update()}
  else if(id==='b_zupd'){checkZones(false)}
  else if(id==='b_dCam')demoCam();
  else if(id==='b_dZone')demoZone();
  else if(id==='b_dRoute')demoRoute();
  else if(id==='b_exp'){const txt=JSON.stringify(pins);$('#io').value=txt;let ok=false;
    try{if(navigator.share){await navigator.share({title:'Antiradar BG',text:txt});ok=true}}catch(err){}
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
  document.documentElement.lang=S.lang;$('#go').textContent=running?t('stop'):t('start');$('#report').textContent=t('report');
  $('#tRadar').textContent=t('tabRadar');$('#tMap').textContent=t('tabMap');$('#tZones').textContent=t('tabZones');
  $('#q').placeholder=t('where');$('#recenter').textContent=t('recenter');$('#bgBtn').textContent=t('allBg');
  $('#range').textContent=S.range+' '+t('km');if(!running)$('#gps').textContent=t('gps_off');
  renderLegend();renderCount();renderAll();if(S.view==='zones')renderZonesView();
  if(map&&map.isStyleLoaded())onStyle();
}

/* ---------- boot ---------- */
applyLang();setView(S.view);draw();
loadZones();
if(navigator.onLine){if(!cams.list.length)update(false);else if(Date.now()-cams.ts>7*864e5)update(true)}
if(!NATIVE&&'serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
nativeInit();
})();
