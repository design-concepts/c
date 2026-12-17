(function(){
  var b=document.getElementById('burger'),n=document.getElementById('nav'),h=document.getElementById('hdr');
  var dd=document.getElementById('dd'),db=document.getElementById('ddbtn');
  b.addEventListener('click',function(){
    var o=n.getAttribute('data-open')==='true';
    n.setAttribute('data-open',String(!o));b.setAttribute('aria-expanded',String(!o));
    h.setAttribute('data-solid',String(!o||window.scrollY>40));
  });
  db.addEventListener('click',function(e){
    e.stopPropagation();
    var o=dd.getAttribute('data-open')==='true';
    dd.setAttribute('data-open',String(!o));db.setAttribute('aria-expanded',String(!o));
  });
  document.addEventListener('click',function(e){if(!dd.contains(e.target)){dd.setAttribute('data-open','false');db.setAttribute('aria-expanded','false');}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){dd.setAttribute('data-open','false');db.setAttribute('aria-expanded','false');}});
  n.addEventListener('click',function(e){if(e.target.tagName==='A'&&e.target.getAttribute('href').indexOf('#')>-1){n.setAttribute('data-open','false');b.setAttribute('aria-expanded','false');}});
  function solid(){if(n.getAttribute('data-open')==='true')return;h.setAttribute('data-solid',String(window.scrollY>40));}
  window.addEventListener('scroll',solid,{passive:true});solid();

  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){io.observe(el);});
  } else {els.forEach(function(el){el.classList.add('in');});}

  // Lot filter
  var chips=document.querySelectorAll('.chip');
  chips.forEach(function(c){c.addEventListener('click',function(){
    chips.forEach(function(x){x.setAttribute('aria-pressed','false');});
    c.setAttribute('aria-pressed','true');
    var f=c.getAttribute('data-f');
    document.querySelectorAll('.lt').forEach(function(t){
      var s=t.getAttribute('data-s');
      t.hidden=!(f==='all'||s===f||(f==='sold'&&false));
    });
  });});

  // Gallery lightbox
  var lb=document.getElementById('lb');
  if(lb&&lb.showModal){
    var im=document.getElementById('lbimg'),cap=document.getElementById('lbcap');
    document.querySelectorAll('[data-lb]').forEach(function(btn){btn.addEventListener('click',function(){
      im.src=btn.getAttribute('data-lb');im.alt=btn.getAttribute('data-cap');cap.textContent=btn.getAttribute('data-cap');lb.showModal();
    });});
    document.getElementById('lbx').addEventListener('click',function(){lb.close();});
    lb.addEventListener('click',function(e){if(e.target===lb)lb.close();});
  }
})();
