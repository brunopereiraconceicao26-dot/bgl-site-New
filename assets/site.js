(function(){
  function $(s,r){return (r||document).querySelector(s)}
  function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}

  /* Menu e painel de soluções */
  var burger=$('#burger'),nav=$('#mainnav'),solBtn=$('#solBtn'),mega=$('#mega');
  function setMega(o){if(!mega)return;mega.hidden=!o;solBtn.setAttribute('aria-expanded',o)}
  if(solBtn){
    solBtn.addEventListener('click',function(e){e.stopPropagation();setMega(mega.hidden)});
    document.addEventListener('click',function(e){if(!mega.hidden&&!mega.contains(e.target)&&e.target!==solBtn)setMega(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')setMega(false)});
  }
  if(burger){burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)})}

  /* Banner rotativo */
  var hero=$('#hero');
  if(hero){
    var slides=$$('.slide',hero),dots=$$('.dots button',hero),pp=$('#pp'),snum=$('#snum');
    var cur=0,timer=null,paused=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function plan(){clearTimeout(timer);if(!paused)timer=setTimeout(function(){go(cur+1)},7000)}
    function go(i){
      slides[cur].classList.remove('on');dots[cur].classList.remove('on');dots[cur].setAttribute('aria-selected','false');
      cur=(i+slides.length)%slides.length;
      slides[cur].classList.add('on');var b=dots[cur];void b.offsetWidth;b.classList.add('on');b.setAttribute('aria-selected','true');
      snum.textContent='0'+(cur+1)+' / 0'+slides.length;plan();
    }
    function setPause(p){paused=p;hero.classList.toggle('paused',p);pp.textContent=p?'▶':'II';pp.setAttribute('aria-label',p?'Retomar destaques':'Pausar destaques');plan()}
    dots.forEach(function(d,i){d.addEventListener('click',function(){go(i)})});
    pp.addEventListener('click',function(){setPause(!paused)});
    hero.addEventListener('focusin',function(){clearTimeout(timer)});
    setPause(paused);
  }

  /* Segmentos */
  var segPanel=$('#seg-panel');
  if(segPanel){
    var seg={
      'tab-ind':['Indústria','Energia confiável, ativos acompanhados e plantas conectadas, da entrada de energia ao chão de fábrica.',[['Painéis e instalações elétricas','eletrica.html'],['Ensaios em motores e transformadores','ensaios.html'],['Ensaios de EPIs e ferramentas isoladas','plataformas.html#safetylab'],['Termografia de painéis e ativos','plataformas.html#thermo'],['Redes de fibra óptica e dados','telecom.html'],['Automação e supervisão','automacao.html'],['CFTV e controle de acesso','seguranca.html'],['Detecção e alarme de incêndio','incendio.html']]],
      'tab-ene':['Energia','Diagnóstico de ativos de potência, comunicação entre áreas operacionais e segurança patrimonial para usinas e subestações.',[['Diagnóstico de isolamento de geradores','ensaios.html'],['Análise de faltas e oscilografias','plataformas.html#fault'],['Análise de óleo isolante','plataformas.html#oilscan'],['Termografia de ativos','plataformas.html#thermo'],['Topologia de rede óptica','telecom.html'],['Certificação de redes ópticas','plataformas.html#netscan'],['Pareceres técnicos','ensaios.html'],['Controle de acesso e CFTV','seguranca.html'],['Ensaios de EPIs e ferramentas isoladas','plataformas.html#safetylab'],['Procedimentos e planos de manutenção','ensaios.html']]],
      'tab-com':['Comércio e serviços','Instalações eficientes, segurança integrada e operação sem interrupções para lojas, escritórios e clínicas.',[['Projetos e adequações elétricas','eletrica.html'],['Projetos luminotécnicos','eletrica.html'],['CFTV e controle de acesso','seguranca.html'],['Cabeamento estruturado','telecom.html'],['Automação de iluminação e clima','automacao.html'],['Alarme de incêndio','incendio.html']]],
      'tab-con':['Condomínios','Segurança, acesso e áreas comuns funcionando de forma integrada, com manutenção planejada.',[['Controle de acesso de pedestres e veículos','seguranca.html'],['CFTV com acesso remoto','seguranca.html'],['Manutenção de alarme de incêndio','incendio.html'],['SPDA e aterramento','eletrica.html'],['Automação de áreas comuns','automacao.html'],['Infraestrutura de rede','telecom.html']]],
      'tab-res':['Residências','Instalações seguras, automação residencial e câmeras acessíveis pelo celular.',[['Elétrica residencial','eletrica.html'],['Automação residencial','automacao.html'],['Câmeras com acesso pelo celular','seguranca.html'],['Fechaduras e acesso inteligente','seguranca.html'],['Rede Wi-Fi e cabeamento','telecom.html'],['Projeto luminotécnico','eletrica.html']]]
    };
    var tabs=$$('.seg-tabs button');
    function showSeg(id){
      tabs.forEach(function(t){t.setAttribute('aria-selected',t.id===id)});
      segPanel.setAttribute('aria-labelledby',id);
      var s=seg[id];$('#segT').textContent=s[0];$('#segD').textContent=s[1];
      var l=$('#segL');l.innerHTML='';
      s[2].forEach(function(x){var a=document.createElement('a');a.href=x[1];a.textContent=x[0];l.appendChild(a)});
      $$('.seg-media .pimg').forEach(function(p){p.classList.toggle('on',p.getAttribute('data-seg')===id)});
      var cap=$('#segCap');if(cap)cap.textContent=s[0];
    }
    tabs.forEach(function(t){t.addEventListener('click',function(){showSeg(t.id)})});
    showSeg('tab-ind');
  }

  /* Entrada suave ao rolar */
  var rv=$$('[data-reveal]');
  if(rv.length){
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
      rv.forEach(function(el,i){el.style.transitionDelay=(el.classList.contains('solcard')?(i%3)*90:0)+'ms';io.observe(el)});
    }else{rv.forEach(function(el){el.classList.add('in')})}
  }

  /* Sumário do código de ética */
  $$('.eth-toc a').forEach(function(a){a.addEventListener('click',function(e){var t=document.getElementById(a.getAttribute('href').slice(1));if(t){e.preventDefault();window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-96,behavior:'smooth'})}})});

  /* Copiar e-mail */
  var cm=$('#copyMail');
  if(cm){cm.addEventListener('click',function(){
    var m=$('#mail');function sel(){var r=document.createRange();r.selectNodeContents(m);var s=getSelection();s.removeAllRanges();s.addRange(r);cm.textContent='selecionado'}
    try{navigator.clipboard.writeText(m.textContent).then(function(){cm.textContent='copiado'},sel)}catch(e){sel()}
  })}

  /* Formulário */
  var f=$('#cf');
  if(f){
    var areaMap={eletrica:'Elétrica',ensaios:'Ensaios e diagnóstico',telecom:'Telecom',automacao:'Automação e sistemas inteligentes',sistemas:'Desenvolvimento de software',software:'Desenvolvimento de software',seguranca:'CFTV e controle de acesso',incendio:'Alarme de incêndio',fault:'BGL Fault Intelligence',oilscan:'BGL OilScan',thermo:'BGL Thermo Intelligence',netscan:'BGL NetScan',safetylab:'BGL Electrical Safety Lab'};
    var h=(location.hash||'').slice(1);if(areaMap[h])$('#area').value=areaMap[h];
    var msg=$('#fmsg');
    function waLink(){
      var g=function(id){return $('#'+id).value.trim()};
      var t='Solicitação pelo site BGL\nNome: '+g('nome')+(g('empresa')?'\nEmpresa: '+g('empresa'):'')+'\nE-mail: '+g('email')+'\nTelefone: '+g('tel')+(g('cidade')?'\nCidade: '+g('cidade'):'')+'\nSegmento: '+g('segmento')+'\nÁrea: '+g('area')+'\nTipo: '+g('tipo')+(g('mensagem')?'\n\n'+g('mensagem'):'');
      return 'https://wa.me/5515998162971?text='+encodeURIComponent(t);
    }
    f.addEventListener('submit',function(e){
      e.preventDefault();var bad=null;
      $$('[required]',f).forEach(function(el){
        var ok=el.type==='checkbox'?el.checked:el.value.trim()!=='';
        if(ok&&el.type==='email')ok=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim());
        var w=el.closest('.fld');if(w)w.classList.toggle('bad',!ok);
        if(!ok&&!bad)bad=el;
      });
      if(bad){msg.className='msg bad';msg.textContent=bad.id==='lgpd'?'Marque a autorização de uso dos dados para enviar.':'Revise os campos destacados para enviar.';bad.focus();return}
      function fallback(){msg.className='msg';msg.innerHTML='';var a=document.createElement('a');a.href=waLink();a.target='_blank';a.rel='noopener';a.textContent='Enviar esta solicitação pelo WhatsApp';msg.appendChild(document.createTextNode('Para concluir, '));msg.appendChild(a)}
      if(!/bglgroup\.com\.br$|netlify\.app$/.test(location.hostname)){fallback();return}
      msg.className='msg';msg.textContent='Enviando…';
      fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()})
        .then(function(r){if(!r.ok)throw 0;f.reset();msg.className='msg ok';msg.textContent='Solicitação enviada. Nossa equipe retornará pelo telefone ou e-mail informado.'})
        .catch(fallback);
    });
  }
})();

/* Transição entre páginas: o hexágono do emblema BGL fecha a página atual e abre a próxima */
(function(){
  var d=document.documentElement, rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function clear(){ d.classList.remove('bgl-cover','bgl-reveal','bgl-intro','bgl-leaving'); }
  function reveal(){
    if(!d.classList.contains('bgl-cover')) return;
    requestAnimationFrame(function(){ requestAnimationFrame(function(){
      d.classList.add('bgl-reveal');
      setTimeout(clear, d.classList.contains('bgl-intro')?1500:950);
    }); });
  }
  var ready=(document.fonts&&document.fonts.ready)?document.fonts.ready:Promise.resolve();
  Promise.race([ready,new Promise(function(r){setTimeout(r,450)})]).then(reveal);
  window.addEventListener('pageshow',function(e){ if(e.persisted) clear(); });
  document.addEventListener('click',function(e){
    if(rm||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var a=e.target.closest&&e.target.closest('a[href]'); if(!a) return;
    if((a.target&&a.target!=='_self')||a.hasAttribute('download')) return;
    var u; try{ u=new URL(a.getAttribute('href'),location.href); }catch(_){ return; }
    if(u.protocol!==location.protocol||u.host!==location.host) return;
    if(u.pathname===location.pathname) return;
    if(!/(\.html?|\/)$/.test(u.pathname)) return;
    e.preventDefault();
    try{ sessionStorage.setItem('bglNav','1'); }catch(_){}
    d.classList.add('bgl-leaving');
    setTimeout(function(){ location.href=u.href; },470);
  });
})();

/* Abas de conteúdo (v2) */
(function(){
  var sec=document.querySelector('.tabsec');if(!sec)return;
  var tabs=[].slice.call(sec.querySelectorAll('[role=tab]')),panels=[].slice.call(sec.querySelectorAll('.tabpanel'));
  var bar=sec.querySelector('.tabbar');
  function hh(){var h=document.querySelector('header.top');return h?h.offsetHeight:0}
  function show(i,focus,scroll){
    tabs.forEach(function(t,j){var on=j===i;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;panels[j].hidden=!on});
    if(focus)tabs[i].focus();
    tabs[i].scrollIntoView({block:'nearest',inline:'center'});
    if(scroll){var y=sec.getBoundingClientRect().top+window.pageYOffset-hh()+1;if(window.pageYOffset>y+4||scroll==='force')window.scrollTo({top:y,behavior:'smooth'})}
    panels[i].querySelectorAll('[data-reveal]').forEach(function(el){el.classList.add('in')});
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){show(i,false,true)});
    t.addEventListener('keydown',function(e){var k=e.key,n=null;if(k==='ArrowRight')n=(i+1)%tabs.length;else if(k==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;else if(k==='Home')n=0;else if(k==='End')n=tabs.length-1;if(n!==null){e.preventDefault();show(n,true,false)}});
  });
  function fromHash(scroll){
    var h=decodeURIComponent(location.hash.slice(1));if(!h)return;
    var el=document.getElementById(h),p=el&&el.closest?el.closest('.tabpanel'):null;
    if(!p)panels.forEach(function(x){if((' '+(x.getAttribute('data-ids')||'')+' ').indexOf(' '+h+' ')>-1)p=x});
    if(!p&&el===sec)p=panels[0];
    if(p){show(panels.indexOf(p),false,false);if(scroll)setTimeout(function(){var y=sec.getBoundingClientRect().top+window.pageYOffset-hh()+1;window.scrollTo({top:y,behavior:'smooth'})},30)}
  }
  window.addEventListener('hashchange',function(){fromHash(true)});
  if(location.hash){fromHash(true)}
  /* sombra da barra quando fixa */
  if('IntersectionObserver' in window&&bar){var s=document.createElement('div');s.className='tab-sentinel';sec.insertBefore(s,bar);new IntersectionObserver(function(e){bar.classList.toggle('stuck',!e[0].isIntersecting)},{rootMargin:'-'+(hh()+1)+'px 0px 0px 0px'}).observe(s)}
})();

/* Cabeçalho transparente sobre o banner (v2.1) */
(function(){
  var d=document.documentElement,first=document.querySelector('main>section:first-child');
  if(!first||!/(^|\s)(hero|phero|eth-hero)(\s|$)/.test(first.className))return;
  d.classList.add('hdr-over');
  var nav=document.getElementById('mainnav'),mega=document.getElementById('mega');
  function upd(){var solid=window.pageYOffset>24||(nav&&nav.classList.contains('open'))||(mega&&!mega.hidden)||(function(m){return m&&!m.hidden})(document.getElementById('megaPlat'));d.classList.toggle('hdr-solid',!!solid)}
  window.addEventListener('scroll',upd,{passive:true});
  document.addEventListener('click',function(){setTimeout(upd,0)});
  document.addEventListener('keydown',function(){setTimeout(upd,0)});
  upd();
})();

/* Menu suspenso de Plataformas (v2.2) */
(function(){
  var btn=document.getElementById('platBtn'),mg=document.getElementById('megaPlat');if(!btn||!mg)return;
  var sb=document.getElementById('solBtn'),sm=document.getElementById('mega');
  function set(o){mg.hidden=!o;btn.setAttribute('aria-expanded',o)}
  btn.addEventListener('click',function(e){e.stopPropagation();var o=mg.hidden;if(o&&sm&&!sm.hidden){sm.hidden=true;sb&&sb.setAttribute('aria-expanded',false)}set(o)});
  if(sb)sb.addEventListener('click',function(){set(false)});
  document.addEventListener('click',function(e){if(!mg.hidden&&!mg.contains(e.target)&&e.target!==btn)set(false)});
  mg.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a'))setTimeout(function(){set(false)},0)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
})();
