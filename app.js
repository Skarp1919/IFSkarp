(function(){
  // Header solid on scroll
  var top=document.querySelector('.top');
  function onScroll(){top.classList.toggle('solid',window.scrollY>40);}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  // Mobile menu
  var burger=document.querySelector('.burger'),menu=document.getElementById('meny');
  burger.addEventListener('click',function(){
    var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);
    document.body.style.overflow=o?'hidden':'';
  });
  document.querySelectorAll('.dd>button').forEach(function(b){
    b.addEventListener('click',function(){if(window.innerWidth<=1100)b.parentNode.classList.toggle('open');});
  });

  // Calendar tabs
  document.querySelectorAll('.tabs button').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('.tabs button').forEach(function(x){x.setAttribute('aria-selected',x===b);});
      document.querySelectorAll('.calcard').forEach(function(f){f.classList.toggle('on',f.dataset.i===b.dataset.cal);});
    });
  });

  // Reveal on scroll
  var els=document.querySelectorAll('.tile,.card,.stats div,.mile li,.hist-txt,.join-in>*,.head,.div3-t,.lag,.lag-gh,.calcard');
  els.forEach(function(e){e.classList.add('rv');});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(e){io.observe(e);});
  } else els.forEach(function(e){e.classList.add('in');});

  // News: read the latest posts from the club's IdrettenOnline front page
  var box=document.getElementById('newscards');
  function esc(s){return (s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  if(box)fetch('https://www.ifskarp.no/?t='+Math.floor(Date.now()/300000)).then(function(r){return r.text();}).then(function(h){
    var d=new DOMParser().parseFromString(h,'text/html');
    var seen={},items=[];
    d.querySelectorAll('h1 a[href*="blog/click"],h2 a[href*="blog/click"],h3 a[href*="blog/click"],h4 a[href*="blog/click"]').forEach(function(a){
      var href=a.getAttribute('href');if(seen[href])return;seen[href]=1;
      var m=a.closest('.media,[class*="col-"]')||a.parentNode.parentNode;
      var u=new URL(href,'https://www.ifskarp.no/');var real=u.searchParams.get('url');
      var link=real?('https://www.ifskarp.no'+decodeURIComponent(real)):u.href;
      var img=m.querySelector('img');var src='';
      if(img){src=img.getAttribute('data-original-image')||(img.getAttribute('src')||'');src=src.split('?')[0]+'?width=900&height=600&mode=crop&scale=both';}
      var title=a.textContent.replace(/\s+/g,' ').trim();
      var ex=m.textContent.replace(/\s+/g,' ').trim();
      if(ex.indexOf(title)===0)ex=ex.slice(title.length);
      ex=ex.replace(/[…\s]*→?\s*(av|Av) Idrettsforeningen Skarp.*$/,'').replace(/\s*Les mer\s*$/,'').replace(/^\s*Av [^\n]{0,60}?\d{4}\s*/,'').trim();
      if(ex.length>170)ex=ex.slice(0,167).replace(/\s\S*$/,'')+' …';
      else if(ex&&!/[.!?…]$/.test(ex))ex+=' …';
      items.push({link:link,src:src,title:title,ex:ex});
    });
    if(!items.length)throw 0;
    var vis=items.slice(0,4);box.className='cards n'+vis.length;box.innerHTML=vis.map(function(it){
      return '<a class="card" href="'+esc(it.link)+'"><div class="ph-w"><div class="ph" style="background-image:url(\''+esc(it.src)+'\')"></div></div><div class="bd"><h3>'+esc(it.title)+'</h3><p>'+esc(it.ex)+'</p><span class="rd">Les saken →</span></div></a>';
    }).join('');
    /* hent full tittel, ingress og bilde fra selve saken */
    vis.forEach(function(it,i){
      fetch(it.link).then(function(r){return r.text();}).then(function(p){
        var pd=new DOMParser().parseFromString(p,'text/html');
        function og(k){var m=pd.querySelector('meta[property="og:'+k+'"]');return m?m.getAttribute('content'):'';}
        var c=box.children[i];if(!c)return;
        var t=og('title')||((pd.querySelector('h1')||{}).textContent||'').trim();
        if(t)c.querySelector('h3').textContent=t;
        var ds=og('description');
        if(ds){ds=ds.replace(/\.{3}$/,'').replace(/([!?.])(?=[A-ZÆØÅ])/g,'$1 ').trim();if(t&&ds.indexOf(t)===0)ds=ds.slice(t.length).trim();if(ds.length>170)ds=ds.slice(0,167).replace(/\s\S*$/,'');c.querySelector('p').textContent=ds+' …';}
      }).catch(function(){});
    });
  }).catch(function(){
    box.innerHTML='<p>Nyhetene kunne ikke hentes akkurat nå.</p>';
  });
})();

/* tellende tall */
(function(){
  var els=document.querySelectorAll('[data-n]'); if(!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return; io.unobserve(e.target);
    var el=e.target,n=+el.dataset.n,s=n>1000?n-120:0,t0=null,d=1600;
    function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/d,1),k=1-Math.pow(1-p,4);el.textContent=Math.round(s+(n-s)*k);if(p<1)requestAnimationFrame(f);}
    requestAnimationFrame(f);
  });},{threshold:.6});
  els.forEach(function(el){io.observe(el);});
})();

/* fremdriftslinje + filmknapp */
(function(){
  var pr=document.querySelector('.prog');
  function u(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;pr.style.transform='scaleX('+(m>0?h.scrollTop/m:0)+')';}
  window.addEventListener('scroll',u,{passive:true});u();
  var v=document.querySelector('.hero-v'),b=document.querySelector('.vbtn');
  if(v&&b)b.addEventListener('click',function(){if(v.paused){v.play();b.classList.remove('p');b.setAttribute('aria-label','Pause film');}else{v.pause();b.classList.add('p');b.setAttribute('aria-label','Spill film');}});
})();
