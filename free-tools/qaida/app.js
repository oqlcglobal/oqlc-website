"use strict";
// Qaida letters (teaching content): glyph + Bengali name
const LETTERS = [
  ["ا","আলিফ"],["ب","বা"],["ت","তা"],["ث","ছা"],["ج","জীম"],["ح","হা"],["خ","খা"],
  ["د","দাল"],["ذ","যাল"],["ر","র"],["ز","ঝা"],["س","সীন"],["ش","শীন"],["ص","সদ"],
  ["ض","দদ"],["ط","ত্ব"],["ظ","জ্ব"],["ع","আইন"],["غ","গাইন"],["ف","ফা"],["ق","ক্বফ"],
  ["ك","কাফ"],["ل","লাম"],["م","মীম"],["ن","নূন"],["ه","হা (গোল)"],["و","ওয়াও"],["ي","ইয়া"]
];
const bnNum = n => String(n).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);

// --- letters practice (local only) ---
const todayKey = "oqlc-qaida-" + new Date().toISOString().slice(0,10);
let done = new Set(JSON.parse(localStorage.getItem(todayKey) || "[]"));
const lettersEl = document.getElementById("letters");
function renderLetters(){
  lettersEl.innerHTML = "";
  LETTERS.forEach(([glyph,name],i)=>{
    const b=document.createElement("button");
    b.className="letter"+(done.has(i)?" done":"");
    b.setAttribute("aria-pressed", done.has(i)?"true":"false");
    b.innerHTML=`<span class="glyph" lang="ar" dir="rtl">${glyph}</span><span class="name">${name}${done.has(i)?" ✓":""}</span>`;
    b.onclick=()=>{ done.has(i)?done.delete(i):done.add(i);
      localStorage.setItem(todayKey, JSON.stringify([...done])); renderLetters(); };
    lettersEl.appendChild(b);
  });
  const pct = Math.round(done.size/LETTERS.length*100);
  document.getElementById("progressBar").style.width = pct+"%";
  document.getElementById("progressText").textContent =
    `আজ ${bnNum(done.size)} / ${bnNum(LETTERS.length)}টি হরফ অনুশীলন হয়েছে (${bnNum(pct)}%)` +
    (done.size===LETTERS.length ? " — মাশাআল্লাহ, আজকের অনুশীলন শেষ!" : "");
}
renderLetters();
document.getElementById("resetBtn").onclick=()=>{
  done.clear(); localStorage.removeItem(todayKey); renderLetters();
};

// --- quiz ---
let quizIdx=0, score=0, asked=0, answered=false;
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
function newQuiz(){
  answered=false;
  quizIdx=Math.floor(Math.random()*LETTERS.length);
  document.getElementById("quizLetter").textContent=LETTERS[quizIdx][0];
  document.getElementById("quizMsg").textContent="";
  const wrong=shuffle(LETTERS.map((_,i)=>i).filter(i=>i!==quizIdx)).slice(0,3);
  const opts=shuffle([quizIdx,...wrong]);
  const box=document.getElementById("quizOptions"); box.innerHTML="";
  opts.forEach(i=>{
    const b=document.createElement("button");
    b.textContent=LETTERS[i][1];
    b.onclick=()=>{
      if(answered) return; answered=true; asked++;
      if(i===quizIdx){ score++; b.classList.add("right");
        document.getElementById("quizMsg").textContent="সঠিক হয়েছে, মাশাআল্লাহ!";
      } else { b.classList.add("wrong");
        document.getElementById("quizMsg").textContent=
          `এটা ${LETTERS[quizIdx][1]}। আরেকবার দেখে নিন, তারপর পরের হরফে যান।`;
        [...box.children].forEach(c=>{ if(c.textContent===LETTERS[quizIdx][1]) c.classList.add("right"); });
      }
      document.getElementById("quizScore").textContent=
        `স্কোর: ${bnNum(score)} / ${bnNum(asked)}`;
    };
    box.appendChild(b);
  });
}
document.getElementById("nextQuiz").onclick=newQuiz;
newQuiz();

// --- timezone routine helper ---
const tzSelect=document.getElementById("tzSelect");
function fmt(date,tz){
  return new Intl.DateTimeFormat("bn-BD",{timeZone:tz,hour:"numeric",minute:"2-digit",hour12:true}).format(date);
}
function renderTz(){
  const tz=tzSelect.value;
  // example: 17:00 in the parent's city today -> what time in Dhaka
  const now=new Date();
  const parts=new Intl.DateTimeFormat("en-CA",{timeZone:tz,year:"numeric",month:"2-digit",day:"2-digit"}).format(now);
  const [y,m,d]=parts.split("-").map(Number);
  // find UTC instant whose local time in tz is 17:00 (iterate offset twice)
  let guess=Date.UTC(y,m-1,d,17,0);
  for(let k=0;k<2;k++){
    const local=new Date(new Date(guess).toLocaleString("en-US",{timeZone:tz}));
    const utc=new Date(new Date(guess).toLocaleString("en-US",{timeZone:"UTC"}));
    guess += (Date.UTC(y,m-1,d,17,0) - (guess + (local-utc)));
  }
  const when=new Date(guess);
  document.getElementById("tzOut").textContent =
    `উদাহরণ: আপনার শহরে বিকেল ${fmt(when,tz)} মানে ঢাকায় ${fmt(when,"Asia/Dhaka")}। ` +
    `এখন আপনার শহরে ${fmt(now,tz)}, ঢাকায় ${fmt(now,"Asia/Dhaka")}। ক্লাসের সময় আপনার সুবিধামতো ঠিক করা হয়।`;
}
tzSelect.onchange=renderTz; renderTz();

// --- install prompt + service worker ---
let deferred=null;
const installBtn=document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt",e=>{
  e.preventDefault(); deferred=e; installBtn.hidden=false;
});
installBtn.onclick=async()=>{
  if(!deferred) return;
  deferred.prompt(); await deferred.userChoice;
  deferred=null; installBtn.hidden=true;
};
if(/iphone|ipad|ipod/i.test(navigator.userAgent) && !window.navigator.standalone){
  document.getElementById("iosHint").hidden=false;
}
if("serviceWorker" in navigator){
  window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js"));
}
