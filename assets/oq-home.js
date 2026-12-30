(function(){
  /* mobile menu */
  var burger=document.getElementById('burger'),menu=document.getElementById('mobileMenu');
  if(burger&&menu){
    burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o?'true':'false');});
    menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');});});
  }

  /* review slider */
  var track=document.getElementById('track'),dotsBox=document.getElementById('dots'),counter=document.getElementById('counter');
  var total=track?track.children.length:0,cur=0,timer=null;
  function bn(n){return String(n).replace(/\d/g,function(d){return '০১২৩৪৫৬৭৮৯'[d];});}
  function go(n){
    if(!total)return;
    cur=(n+total)%total;
    track.style.transform='translateX(-'+(cur*100)+'%)';
    dotsBox.querySelectorAll('.dot').forEach(function(d,i){d.classList.toggle('active',i===cur);});
    if(counter)counter.textContent=bn(cur+1)+' / '+bn(total);
  }
  function restart(){clearInterval(timer);timer=setInterval(function(){go(cur+1);},5200);}
  if(total){
    for(var i=0;i<total;i++){
      var d=document.createElement('button');
      d.className='dot'+(i===0?' active':'');
      d.setAttribute('aria-label','মতামত '+(i+1));
      (function(idx){d.addEventListener('click',function(){go(idx);restart();});})(i);
      dotsBox.appendChild(d);
    }
    document.getElementById('prevBtn').addEventListener('click',function(){go(cur-1);restart();});
    document.getElementById('nextBtn').addEventListener('click',function(){go(cur+1);restart();});
    var startX=null;
    track.addEventListener('touchstart',function(e){startX=e.touches[0].clientX;},{passive:true});
    track.addEventListener('touchend',function(e){
      if(startX===null)return;
      var dx=e.changedTouches[0].clientX-startX;
      if(Math.abs(dx)>42){go(cur+(dx<0?1:-1));restart();}
      startX=null;
    },{passive:true});
    restart();
  }

  /* reveal on scroll */
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});
    },{threshold:.05,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){io.observe(el);});
    /* safety: never leave content hidden */
    setTimeout(function(){
      els.forEach(function(el){
        var r=el.getBoundingClientRect();
        if(r.top<window.innerHeight)el.classList.add('in');
      });
    },100);
  }else{
    els.forEach(function(el){el.classList.add('in');});
  }

  /* email (anti-spam obfuscation) + year */
  var em=document.getElementById('eml');
  if(em){
    var a=document.createElement('a'),u='info',dom='oqlcglobal.com';
    a.href='mailto:'+u+'@'+dom;a.textContent=u+'@'+dom;
    em.appendChild(a);
  }
  var yr=document.getElementById('yr');
  if(yr)yr.textContent=bn(new Date().getFullYear());

  /* ===== CLASS VIDEOS — নতুন ভিডিও যোগ করতে শুধু এই তালিকায় এক লাইন যোগ করুন =====
     {id:'YouTube ভিডিও আইডি', thumb:'থাম্বনেইল ছবি (না থাকলে null)', name:'শিক্ষার্থীর নাম', note:'এক লাইনের বর্ণনা'}
     thumb null হলে YouTube-এর নিজের থাম্বনেইল আসবে। তালিকার প্রথম ৬টি দেখায়, বাকিগুলো "আরও ভিডিও" বোতামে। */
  var CLASS_VIDEOS=[{id:'c31gdzO8wpI',thumb:null,name:'আয়েশা',note:'কুরআন ও হাদীস মুখস্থ'},{id:'lQUdorrS6YU',thumb:null,name:'আসুয়া',note:'কুরআন শেখা'},{id:'zTMmH3ZcOPU',thumb:null,name:'আদি',note:'আমপারা পড়ছে'},{id:'CG4OjJ9irNw',thumb:null,name:'আয়েশা',note:'সূরা আত-তাকভীর হিফজ'},{id:'m_Zk-PxFmgg',thumb:null,name:'হামদান',note:'তাজবীদ তিলাওয়াত'},{id:'iwPDKdXQMz4',thumb:null,name:'নিয়ামাহ্',note:'সূরা আবাসা মুখস্থ'},{id:'E3hNgT0fbDs',thumb:null,name:'মোয়াজ্জাম',note:'কায়দা থেকে কুরআন'},{id:'B47l2Lh993s',thumb:null,name:'জুরাইব',note:'সূরা আবাসা হিফজ'},{id:'46Pf-2M-hbo',thumb:null,name:'জুনাইরা',note:'কুরআন মাশক'},{id:'lLOYoSQCA5o',thumb:null,name:'ইহান',note:'নিয়মিত কুরআন ক্লাস'},{id:'QKTNvP7ywOA',thumb:null,name:'নিবরাস',note:'কুরআন মাশক ক্লাস'},{id:'8bSy3ZMvcbQ',thumb:null,name:'আয়েশা',note:'সূরা আত-তাকভীর'}];
  (function(){
    var grid=document.getElementById('videoGrid');if(!grid)return;
    var shown=0,PAGE=5;
    function card(v){
      var a=document.createElement('article');a.className='video-card';
      var thumb=v.thumb||('https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg');
      a.innerHTML='<button class="video-facade" type="button" aria-label="'+v.name+'-এর ক্লাসের ভিডিও চালান"><img src="'+thumb+'" alt="'+v.name+'-এর ক্লাসের মুহূর্ত" width="480" height="360" loading="lazy" decoding="async"><span class="play-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></button><div class="video-cap"><b>'+v.name+'</b><span>'+v.note+'</span></div>';
      a.querySelector('.video-facade').addEventListener('click',function(){
        var f=document.createElement('iframe');
        f.className='video-frame';
        f.src='https://www.youtube-nocookie.com/embed/'+v.id+'?autoplay=1&rel=0';
        f.title=v.name+'-এর ক্লাসের ভিডিও';
        f.allow='accelerometer; autoplay; encrypted-media; picture-in-picture';
        f.allowFullscreen=true;
        this.replaceWith(f);
      });
      return a;
    }
    function render(){
      var next=CLASS_VIDEOS.slice(shown,shown+PAGE);
      next.forEach(function(v){grid.appendChild(card(v));});
      shown+=next.length;
      var more=document.getElementById('videoMore');
      if(more)more.style.display=shown<CLASS_VIDEOS.length?'':'none';
    }
    render();
    var more=document.getElementById('videoMore');
    if(more)more.addEventListener('click',render);
  })();

  /* course finder */
  var fAge=null,fLevel=null,fTeacher=null;
  var courses={
    'new':['নূরানী কায়দা কোর্স','হরফ চেনা থেকে শুরু করে ধাপে ধাপে কুরআন পড়ার মজবুত ভিত্তি গড়ে উঠবে। তাড়াহুড়ো নয়, নিজের গতিতেই এগোবে।'],
    'letters':['নূরানী কায়দা থেকে কুরআন','হরফ জানা আছে মানে অর্ধেক পথ এগিয়ে। কায়দা শেষ করে সরাসরি কুরআন পড়ায় চলে যাওয়া যাবে।'],
    'errors':['তাজবীদ ও মাখরাজ কোর্স','পড়তে পারা আর সহীহভাবে পড়া এক নয়। মাখরাজ ও তাজবীদের নিয়ম ঠিক করে নিলে তিলাওয়াত হবে সুন্দর ও নির্ভুল।'],
    'hifz':['হিফজুল কুরআন কোর্স','সহীহ তিলাওয়াত জানা থাকলে মুখস্থের পথ অনেক সহজ। ধাপে ধাপে, নিয়মিত শোনানোর মাধ্যমে হিফজ এগিয়ে যাবে।'],
    'arabic':['আরবি ভাষা কোর্স','বর্ণমালা থেকে কথা বলা পর্যন্ত — কুরআনের অর্থ বোঝার দরজাও খুলে যাবে ইনশাআল্লাহ।']
  };
  var levelLabel={'new':'একদম নতুন','letters':'হরফ চিনি','errors':'কুরআন পড়তে পারি, ভুল হয়','hifz':'সহীহ পড়তে পারি, মুখস্থ করতে চাই','arabic':'আরবি ভাষা শিখতে চাই'};
  function finderUpdate(){
    if(!fAge||!fLevel||!fTeacher)return;
    var c=courses[fLevel];
    document.getElementById('finderTitle').textContent='আপনার জন্য মানানসই: '+c[0];
    document.getElementById('finderText').textContent=c[1]+' প্রথম ট্রায়াল ক্লাস সম্পূর্ণ ফ্রি — আগে করে দেখুন।';
    var msg='আসসালামু আলাইকুম! আমি ফ্রি ট্রায়াল ক্লাস বুক করতে চাই। শিক্ষার্থীর বয়স: '+fAge+' , বর্তমান পর্যায়: '+levelLabel[fLevel]+' , আগ্রহী কোর্স: '+c[0]+' , শিক্ষক পছন্দ: '+fTeacher;
    document.getElementById('finderCta').href='https://wa.me/8801533654259?text='+encodeURIComponent(msg);
    document.getElementById('finderResult').classList.add('show');
  }
  function chipGroup(id,cb){
    var box=document.getElementById(id);if(!box)return;
    box.querySelectorAll('.fchip').forEach(function(ch){
      ch.addEventListener('click',function(){
        box.querySelectorAll('.fchip').forEach(function(x){x.classList.remove('sel');});
        ch.classList.add('sel');cb(ch);finderUpdate();
      });
    });
  }
  chipGroup('ageChips',function(ch){fAge=ch.getAttribute('data-age');});
  chipGroup('levelChips',function(ch){fLevel=ch.getAttribute('data-level');});
  chipGroup('teacherChips',function(ch){fTeacher=ch.getAttribute('data-teacher');});

  /* expat clocks */
  function tickClocks(){
    document.querySelectorAll('#clockRow b[data-tz]').forEach(function(el){
      try{
        el.textContent=new Intl.DateTimeFormat('bn-BD',{hour:'numeric',minute:'2-digit',hour12:true,timeZone:el.getAttribute('data-tz')}).format(new Date());
      }catch(e){el.textContent='--:--';}
    });
  }
  tickClocks();setInterval(tickClocks,30000);

  /* sticky bar hides when footer visible */
  var bar=document.getElementById('stickyBar'),foot=document.querySelector('footer');
  if(bar&&foot&&'IntersectionObserver' in window){
    new IntersectionObserver(function(en){
      en.forEach(function(e){bar.classList.toggle('hide',e.isIntersecting);});
    },{threshold:0,rootMargin:'0px 0px -60px 0px'}).observe(foot);
  }
})();
