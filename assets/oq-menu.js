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
})();
