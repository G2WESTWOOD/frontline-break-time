/* Manager cards. Each page sets <html data-card="..."> and is configured only through its link (?title=...&msg=...).
   Values from the link are always shown as plain text. Use /cards/ to build a link. */
{
const KIND=document.documentElement.dataset.card;
const Q=new URLSearchParams(location.search);
const get=(k,d="",max=160)=>{const v=(Q.get(k)||"").trim();return v?v.slice(0,max):d};
const $=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,"0");
const set=(id,v)=>{const e=$(id);if(!e)return;e.textContent=v;e.hidden=!v};
const card=$("card");

function clock(){const n=new Date(),h=n.getHours();$("clock").innerHTML=`${(h%12)||12}:${pad(n.getMinutes())}<span>${h<12?"AM":"PM"}</span>`}
clock();setInterval(clock,1000);

// "14:30" -> today at 2:30 PM; "2026-12-24T12:00" -> that local time
function parseWhen(v){
  if(!v)return null;
  if(/^\d{1,2}:\d{2}$/.test(v)){const[h,m]=v.split(":").map(Number);const d=new Date();d.setHours(h,m,0,0);return d}
  if(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v))return new Date(v);
  if(/^\d{4}-\d{2}-\d{2}$/.test(v)){const[y,mo,da]=v.split("-").map(Number);return new Date(y,mo-1,da,0,0,0)}
  return null;
}
const fmtTime=d=>`${(d.getHours()%12)||12}:${pad(d.getMinutes())} ${d.getHours()<12?"AM":"PM"}`;
const left=s=>{s=Math.max(0,Math.ceil(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return h?`${h}:${pad(m)}:${pad(x)}`:`${pad(m)}:${pad(x)}`};

const KINDS={
 announce(){
  set("tag",get("tag","Announcement",40));
  set("title",get("title","Heads up",80));
  set("body",get("msg","Add your message to the link: ?msg=Your%20message",280));
  const from=get("from","",60);set("meta",from?`— ${from}`:"");
  set("big","");
 },
 shoutout(){
  card.classList.add("dark");
  set("tag","Shout-out");
  set("title",get("title","Big thanks to",60));
  set("big",get("name","Your teammate",50));
  set("body",get("msg","",220));
  const from=get("from","",60);set("meta",from?`From ${from}`:"");
 },
 meeting(){
  const title=get("title","Meeting in progress",80),room=get("room","",40),end=parseWhen(get("until"));
  set("tag",room?`${room}`:"Meeting");
  set("title",title);
  const total=end?Math.max(60,(end-new Date())/1000):0;
  const tick=()=>{
   const n=new Date();
   if(!end){set("big","IN SESSION");set("body","Please keep it down. Thanks!");set("meta","");$("barw").hidden=true;return}
   const s=(end-n)/1000;
   if(s>0){set("big",left(s));set("body","Please keep it down. Thanks!");set("meta",`Wraps up at ${fmtTime(end)}`);$("barw").hidden=false;$("bar").style.width=Math.min(100,100*(1-s/total)).toFixed(2)+"%"}
   else{set("title",room?`${room} is free`:"Meeting's over");set("big","ALL CLEAR");set("body","Come on in.");set("meta","");$("barw").hidden=true}
  };
  tick();setInterval(tick,1000);
 },
 countdown(){
  set("tag",get("tag","Countdown",40));
  set("title",get("title","Holiday party",80));
  const when=parseWhen(get("to"));
  set("meta",when?when.toLocaleString("en-CA",{weekday:"long",month:"long",day:"numeric",hour:"numeric",minute:"2-digit"}):"Add ?to=2026-12-24T12:00 to the link");
  set("body",get("msg","",200));
  const tick=()=>{
   if(!when){$("units").hidden=true;set("big","SOON");return}
   const s=Math.max(0,(when-new Date())/1000);
   if(s<=0){$("units").hidden=true;set("big",get("done","IT'S TIME!",30));return}
   set("big","");$("units").hidden=false;
   const v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),Math.floor(s%60)];
   ["d","h","m","s"].forEach((k,i)=>$("u"+k).textContent=k==="d"?v[i]:pad(v[i]));
   $("ud").parentElement.hidden=v[0]===0;
  };
  tick();setInterval(tick,1000);
 },
 safety(){
  const T=(t,b,m)=>({t,b,m});
  let L=[
   T("Lift with your legs","Bend your knees, keep the load close, and don't twist.","LIFT SMART"),
   T("Forklifts have the right of way","Make eye contact with the driver before you cross.","LOOK"),
   T("Keep aisles and exits clear","Nothing parked in front of exits, extinguishers or panels.","CLEAR"),
   T("Wear your PPE","Safety shoes, vests and glasses wherever they're required.","PPE"),
   T("See a spill? Deal with it","Clean it up or block it off, then let someone know.","WIPE IT"),
   T("Report near misses","Today's close call is tomorrow's injury. Speak up.","SPEAK UP")
  ];
  const custom=get("msg","",200);
  if(custom)L.unshift(T(get("title","Today's reminder",80),custom,get("big","HEADS UP",14)));
  set("tag","Safety first");
  let i=0;const secs=Math.max(5,Math.min(120,Number(get("sec","12"))||12));
  const show=()=>{
   card.classList.add("out");
   setTimeout(()=>{const c=L[i];set("title",c.t);set("big",c.m);set("body",c.b);
    $("dots").innerHTML=L.map((_,k)=>`<i class="${k===i?"on":""}"></i>`).join("");
    card.classList.toggle("dark",i%2===1);card.classList.remove("out");i=(i+1)%L.length},500);
  };
  show();setInterval(show,secs*1000);
 }
};
(KINDS[KIND]||KINDS.announce)();

// keep the screen on where the browser allows it; click for fullscreen
const wake=async()=>{try{await navigator.wakeLock?.request("screen")}catch(_){}};wake();
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")wake()});
document.addEventListener("click",()=>{try{const p=document.documentElement.requestFullscreen?.();p&&p.catch(()=>{})}catch(_){}});
}
