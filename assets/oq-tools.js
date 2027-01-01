(function(){
"use strict";
var WA='https://wa.me/8801533654259?text=';
function bn(n){return String(n).replace(/[0-9]/g,function(d){return '০১২৩৪৫৬৭৮৯'[d];});}
function pushEv(name,label,extra){window.dataLayer=window.dataLayer||[];var o={event:name,event_label:label,page_path:location.pathname};if(extra)for(var k in extra)o[k]=extra[k];window.dataLayer.push(o);}

/* tabs */
var tabs=[].slice.call(document.querySelectorAll('.tab'));
function openTab(id){tabs.forEach(function(t){var on=t.id==='tab-'+id;t.setAttribute('aria-selected',on?'true':'false');document.getElementById('panel-'+t.id.slice(4)).classList.toggle('active',on);});}
tabs.forEach(function(t){t.addEventListener('click',function(){openTab(t.id.slice(4));});});
tabs.forEach(function(t,i){t.addEventListener('keydown',function(e){var j=null;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;if(j!==null){e.preventDefault();tabs[j].focus();openTab(tabs[j].id.slice(4));}});});
if(location.hash==='#quiz')openTab('quiz');else if(location.hash==='#fee')openTab('fee');

/* level test */
var LQ=[
{q:'১. শিক্ষার্থীর বয়স কত?',opts:[['৪–৬ বছর',0],['৭–১২ বছর',0],['১৩–১৭ বছর',0],['প্রাপ্তবয়স্ক',0]],key:'age'},
{q:'২. আরবি হরফ চিনতে পারে কি?',opts:[['একদমই না / সবে শুরু',0],['কিছু হরফ চেনে',1],['সব হরফ চেনে',2]],key:'letters'},
{q:'৩. হরকত (যবর-যের-পেশ) দিয়ে যুক্ত বর্ণ পড়তে পারে কি?',opts:[['পারে না',0],['ধীরে ধীরে, ভুল হয়',1],['সাবলীলভাবে পারে',2]],key:'join'},
{q:'৪. আমপারা পড়া হয়েছে কি?',opts:[['হয়নি',0],['কিছু সূরা পড়েছে',1],['আমপারা শেষ',2]],key:'ampara'},
{q:'৫. কুরআন দেখে পড়তে পারে কি?',opts:[['পারে না',0],['পড়ে, তবে ভুল/আটকায়',1],['সাবলীলভাবে পড়ে',2]],key:'quran'},
{q:'৬. তাজবীদের নিয়ম (গুন্নাহ, মাদ্দ, মাখরাজ) জানা আছে কি?',opts:[['জানা নেই',0],['কিছুটা জানা',1],['নিয়ম মেনে পড়তে পারে',2]],key:'tajweed'},
{q:'৭. মূল লক্ষ্য কোনটি?',opts:[['সহীহভাবে কুরআন পড়া শেখা',0],['তাজবীদ ঠিক করা',0],['হিফজ (মুখস্থ) করা',0],['আরবি ভাষা শেখা',0]],key:'goal'}
];
var lAns={},lBox=document.getElementById('levelQs');
LQ.forEach(function(item,qi){
  var p=document.createElement('p');p.className='q';p.textContent=item.q;lBox.appendChild(p);
  var c=document.createElement('div');c.className='chips';
  item.opts.forEach(function(o){
    var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=o[0];
    b.addEventListener('click',function(){
      [].forEach.call(c.children,function(x){x.classList.remove('sel');});b.classList.add('sel');
      lAns[item.key]={label:o[0],score:o[1]};
    });c.appendChild(b);
  });lBox.appendChild(c);
});
document.getElementById('levelBtn').addEventListener('click',function(){
  var warn=document.getElementById('levelWarn');
  if(Object.keys(lAns).length<LQ.length){warn.textContent='সবগুলো প্রশ্নের উত্তর দিন, তারপর রেজাল্ট দেখুন।';return;}
  warn.textContent='';
  var score=lAns.letters.score+lAns.join.score+lAns.ampara.score+lAns.quran.score+lAns.tajweed.score;
  var course,text;
  if(lAns.goal.label.indexOf('আরবি')===0){course='আরবি ভাষা কোর্স';text='বর্ণ ও শব্দ থেকে শুরু করে বাক্য গঠন ও কথোপকথন — লক্ষ্য অনুযায়ী সাজানো হবে।';}
  else if(score<=2){course='নূরানী কায়দা থেকে শুরু';text='হরফ, মাখরাজ আর হরকতের ভিত্তি শক্ত করে ধাপে ধাপে আমপারা ও কুরআনের দিকে এগোনো হবে।';}
  else if(score<=5){course='কায়দা থেকে আমপারা / কুরআন তিলাওয়াত';text='ভিত্তি আছে — যুক্ত বর্ণ ও আমপারা পড়া পাকা করে কুরআন তিলাওয়াতে ওঠা হবে।';}
  else if(score<=8){course='কুরআন তিলাওয়াত (নাজেরা) + তাজবীদ';text='দেখে পড়তে পারছে — এখন থামা-চলা, গুন্নাহ-মাদ্দ আর মাখরাজ সহীহ করার দিকে জোর দেওয়া হবে।';}
  else if(lAns.goal.label.indexOf('হিফজ')===0){course='হিফজ ট্র্যাক';text='পড়া সাবলীল — সবক, সাবকি ও মনজিল পদ্ধতিতে মুখস্থ ও ধরে রাখার কাজ শুরু করা যাবে।';}
  else{course='তাজবীদ ও মাখরাজ (উন্নত)';text='ভিত্তি শক্ত — মাখরাজ, সিফাত আর নিয়মের প্রয়োগ আরও নিখুঁত করার ট্র্যাক মানানসই হবে।';}
  document.getElementById('levelTitle').textContent='পরামর্শ: '+course;
  document.getElementById('levelText').textContent=text+' এটি প্রাথমিক ধারণা — প্রথম ফ্রি ট্রায়াল ক্লাসে শিক্ষক পড়া শুনে চূড়ান্ত ধাপ ঠিক করবেন।';
  var msg='আসসালামু আলাইকুম! ওয়েবসাইটের লেভেল টেস্টে আমাদের রেজাল্ট: '+course+'। বয়স: '+lAns.age.label+', লক্ষ্য: '+lAns.goal.label+'। ফ্রি ট্রায়াল ক্লাস বুক করতে চাই।';
  document.getElementById('levelWa').href=WA+encodeURIComponent(msg);
  document.getElementById('levelResult').classList.add('show');
  pushEv('level_test_complete',course,{recommended_course:course,score:score});
});

/* quiz */
var QUIZ=[
{q:'ক্বলক্বলাহর হরফ কয়টি?',opts:['৩টি','৫টি','৭টি'],a:1,why:'ক্বলক্বলাহর হরফ ৫টি — ক্বফ, ত্ব, বা, জীম, দাল।'},
{q:'নুন সাকিন বা তানবীনের পর “বা” এলে কোন নিয়ম হয়?',opts:['ইযহার','ইদগাম','ইক্বলাব'],a:2,why:'ইক্বলাব হয় — নুনের আওয়াজ মীমে বদলে গুন্নাহসহ পড়া হয়।'},
{q:'ইযহারের হরফ কোনগুলো?',opts:['গলার ৬টি হরফ','ইয়ানমু-র ৪টি হরফ','ক্বলক্বলাহর ৫টি হরফ'],a:0,why:'ইযহার হয় গলার ৬ হরফের আগে — হামযাহ, হা, আইন, হা (গলার মাঝ), গাইন, খা।'},
{q:'গুন্নাহসহ ইদগামের হরফ কোনগুলো?',opts:['রা ও লাম','ইয়া, নুন, মীম, ওয়াও','বা ও মীম'],a:1,why:'গুন্নাহসহ ইদগামের হরফ ৪টি — ইয়া, নুন, মীম, ওয়াও।'},
{q:'মাদ্দে ত্ববীঈ (স্বাভাবিক মাদ্দ) কত হরকত টানতে হয়?',opts:['১ হরকত','২ হরকত','৪ হরকত'],a:1,why:'মাদ্দে ত্ববীঈ টানতে হয় ২ হরকত।'},
{q:'গুন্নাহর পরিমাণ কত?',opts:['১ হরকত','২ হরকত','৫ হরকত'],a:1,why:'গুন্নাহ পড়া হয় ২ হরকত পরিমাণ।'},
{q:'সূরা আল-কাওসারে আয়াত কয়টি?',opts:['৩টি','৫টি','৭টি'],a:0,why:'সূরা আল-কাওসার কুরআনের সবচেয়ে ছোট সূরা — ৩ আয়াত।'},
{q:'কুরআনের সবচেয়ে বড় সূরা কোনটি?',opts:['সূরা আলে ইমরান','সূরা আল-বাক্বারাহ','সূরা আন-নিসা'],a:1,why:'সূরা আল-বাক্বারাহ সবচেয়ে বড় সূরা — ২৮৬ আয়াত।'},
{q:'সর্বপ্রথম নাযিল হওয়া সূরা কোনটি?',opts:['সূরা আল-ফাতিহা','সূরা আল-আলাক্ব','সূরা আল-মুদ্দাসসির'],a:1,why:'প্রথম ওহী সূরা আল-আলাক্বের প্রথম ৫ আয়াত।'},
{q:'“মাখরাজ” বলতে কী বোঝায়?',opts:['থামার জায়গা','হরফ উচ্চারণের স্থান','টেনে পড়ার নিয়ম'],a:1,why:'মাখরাজ হলো মুখ ও গলার যেখান থেকে প্রতিটি হরফ উচ্চারিত হয়।'}
];
var qi=0,qScore=0,qAnswered=false;
var qMeta=document.getElementById('quizMeta'),qQ=document.getElementById('quizQ'),qOpts=document.getElementById('quizOpts'),
qFb=document.getElementById('quizFb'),qNext=document.getElementById('quizNext'),qBar=document.getElementById('quizBar');
function quizShow(){
  qAnswered=false;var item=QUIZ[qi];
  qMeta.textContent='প্রশ্ন '+bn(qi+1)+' / '+bn(QUIZ.length)+' · স্কোর '+bn(qScore);
  qBar.style.width=(qi/QUIZ.length*100)+'%';
  qQ.textContent=item.q;qFb.textContent='';qNext.style.display='none';qOpts.innerHTML='';
  item.opts.forEach(function(o,oi){
    var b=document.createElement('button');b.type='button';b.className='opt';b.textContent=bn(oi+1)+'. '+o;
    b.addEventListener('click',function(){
      if(qAnswered)return;qAnswered=true;
      var right=oi===item.a;if(right)qScore++;
      [].forEach.call(qOpts.children,function(x,xi){x.disabled=true;if(xi===item.a)x.classList.add('right');});
      if(!right)b.classList.add('wrong');
      qFb.textContent=(right?'সঠিক! ':'সঠিক উত্তর: '+item.opts[item.a]+'। ')+item.why;
      qMeta.textContent='প্রশ্ন '+bn(qi+1)+' / '+bn(QUIZ.length)+' · স্কোর '+bn(qScore);
      qNext.textContent=qi===QUIZ.length-1?'রেজাল্ট দেখুন':'পরের প্রশ্ন →';qNext.style.display='inline-block';
    });qOpts.appendChild(b);
  });
}
qNext.addEventListener('click',function(){
  if(qi<QUIZ.length-1){qi++;quizShow();return;}
  qBar.style.width='100%';qQ.textContent='কুইজ শেষ!';qOpts.innerHTML='';qFb.textContent='';qNext.style.display='none';
  qMeta.textContent='স্কোর '+bn(qScore)+' / '+bn(QUIZ.length);
  var t=qScore>=8?'মাশাআল্লাহ, ভিত্তি বেশ শক্ত!':qScore>=5?'ভালো করেছেন — আরেকটু অনুশীলনেই পাকা হবে।':'শুরুটা এখান থেকেই হোক — ধাপে ধাপে শেখা যাবে।';
  document.getElementById('quizTitle').textContent='আপনার স্কোর: '+bn(qScore)+' / '+bn(QUIZ.length);
  document.getElementById('quizText').textContent=t+' শিক্ষকের সঙ্গে লাইভ ক্লাসে নিজের পড়া যাচাই করতে প্রথম ট্রায়াল ক্লাস ফ্রি।';
  document.getElementById('quizWa').href=WA+encodeURIComponent('আসসালামু আলাইকুম! ওয়েবসাইটের তাজবীদ কুইজে আমার স্কোর '+qScore+'/'+QUIZ.length+'। ফ্রি ট্রায়াল ক্লাস বুক করতে চাই।');
  document.getElementById('quizResult').classList.add('show');
  pushEv('quiz_complete',String(qScore)+'/'+QUIZ.length,{score:qScore,total:QUIZ.length});
});
document.getElementById('quizRestart').addEventListener('click',function(){
  qi=0;qScore=0;document.getElementById('quizResult').classList.remove('show');quizShow();
});
quizShow();

/* fee calculator */
var FEES={qaida:{name:'নূরানী কায়দা থেকে কুরআন',3:1850,5:3050},tajweed:{name:'তাজবীদ ও মাখরাজ',3:1850,5:3050},
hifz:{name:'হিফজ',5:3550},arabic:{name:'আরবি ভাষা',5:3550}};
var RATES={BDT:{sym:'৳',rate:1},USD:{sym:'$',rate:1/124.7},GBP:{sym:'£',rate:1/159.1},SAR:{sym:'SAR ',rate:1/33.25}};
var el=function(id){return document.getElementById(id);};
function money(bdt,cur){var r=RATES[cur];var v=bdt*r.rate;var s=cur==='BDT'?Math.round(v).toLocaleString('en-IN'):v.toFixed(v<100?2:0);return r.sym+bn(s);}
function feeUpdate(){
  var course=el('feeCourse').value,daysSel=el('feeDays'),region=el('feeRegion')?el('feeRegion').value:'bd';
  var only5=!FEES[course][3];
  daysSel.disabled=region!=='bd';if(region!=='bd')daysSel.value='4';daysSel.querySelector('option[value="3"]').disabled=only5;
  if(only5&&region==='bd')daysSel.value='5';
  var days=region==='bd'?+daysSel.value:4,monthly=region==='gulf'?3500:region==='other'?4500:FEES[course][days],adm=+el('feeAdmission').value,
      months=+el('feeMonths').value,cur=el('feeCurrency').value;
  el('feeMonthsVal').textContent=bn(months);
  el('feeMonthly').textContent=money(monthly,cur)+' / মাস';
  el('feePerClass').textContent=money(monthly/(days*4),cur);
  el('feeDueNow').textContent=money(adm,cur);
  el('feeTotalLabel').textContent='মোট (ভর্তি ফি + '+bn(months)+' মাসের ফি)';
  el('feeTotal').textContent=money(adm+monthly*months,cur);
  el('feeNote').textContent=(region!=='bd'?'প্রবাসী প্যাকেজ: সব কোর্স সপ্তাহে ৪ দিন। দ্বিতীয় sibling ১০% ছাড়, referral প্রযোজ্য। ':(only5?'এই কোর্স সপ্তাহে ৫ দিনের। ':''))+(cur==='BDT'?'':'বিদেশি মুদ্রার হিসাব আনুমানিক — চূড়ান্ত পরিমাণ WhatsApp-এ নিশ্চিত করুন।');
  var msg='আসসালামু আলাইকুম! ফি ক্যালকুলেটরে হিসাব করলাম: '+FEES[course].name+', সপ্তাহে '+days+' দিন, মাসিক ৳'+monthly+', ভর্তি ফি ৳'+adm+'। ফ্রি ট্রায়াল ক্লাস বুক করতে চাই।';
  el('feeWa').href=WA+encodeURIComponent(msg);
}
var feeUsed=false;
function feeUser(){feeUpdate();if(feeUsed)return;feeUsed=true;pushEv('fee_calculator_use',el('feeCourse').value+'/'+el('feeDays').value+'d',{course:el('feeCourse').value,days_per_week:+el('feeDays').value});}
['feeRegion','feeCourse','feeDays','feeAdmission','feeCurrency','feeMonths'].forEach(function(id){
  el(id).addEventListener('change',feeUser);el(id).addEventListener('input',feeUser);
});
feeUpdate();var syncRegion=function(v){var a=el('feeRegion'),b=document.getElementById('oqlc-region');if(a&&a.value!==v){a.value=v;feeUpdate();}if(b&&b.value!==v){b.value=v;b.dispatchEvent(new Event('change'));}};if(el('feeRegion'))el('feeRegion').addEventListener('change',function(){syncRegion(this.value)});var _r=document.getElementById('oqlc-region');if(_r)_r.addEventListener('change',function(){syncRegion(this.value)});
})();
