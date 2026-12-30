/* BGL — contagem de acessos das plataformas (painel: bglgroup.com.br/painel.html).
   Sem cookies e sem dados pessoais: envia só a plataforma, o primeiro trecho do endereço,
   o tempo de tela e a origem. Nunca envia título, parâmetros, códigos da URL ou dados do usuário.
   Mesmo arquivo em todas as plataformas; original em bgl-site-New/assets/bgl-acessos.js.
   Para não contar um aparelho, abra a plataforma uma vez com ?bgl=nao-contar (desfaz: ?bgl=contar). */
(function(){
  try{
    /* só o endereço oficial conta: prévias (xx--projeto.netlify.app) e testes locais ficam de fora */
    var m=/^([a-z0-9-]+)\.netlify\.app$/.exec(location.hostname);
    if(!m||m[1].indexOf('--')>-1||navigator.webdriver) return;
    var q=new URLSearchParams(location.search), L=localStorage;
    if(q.get('bgl')==='nao-contar') L.setItem('bglNoTrack','1');
    if(q.get('bgl')==='contar') L.removeItem('bglNoTrack');
    if(L.getItem('bglNoTrack')==='1') return;

    var URL_API='https://bglgroup.com.br/api/track', SESSAO_MS=30*60000;
    var rid=function(){
      if(window.crypto&&crypto.randomUUID) return crypto.randomUUID();
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0;return (c==='x'?r:(r&3|8)).toString(16)});
    };
    var ler=function(k){try{return JSON.parse(L.getItem(k))}catch(e){return null}};
    var gravar=function(k,v){try{L.setItem(k,JSON.stringify(v))}catch(e){}};

    var porNome=function(s){
      s=(s||'').toLowerCase();
      if(!s) return '';
      if(/(^|\.)bglgroup\.com\.br$/.test(s)) return 'site';
      if(/insta|^ig$|^ig_/.test(s)) return 'instagram';
      if(/google|gclid|adwords/.test(s)) return 'google';
      if(/facebook|^fb/.test(s)) return 'facebook';
      if(/whats|^wa$/.test(s)) return 'whatsapp';
      if(/linkedin|lnkd/.test(s)) return 'linkedin';
      if(/bing/.test(s)) return 'bing';
      if(/youtube|youtu\.be/.test(s)) return 'youtube';
      return 'outros';
    };
    var host='';
    try{ if(document.referrer) host=new URL(document.referrer).hostname.replace(/^www\./,''); }catch(e){}
    if(host===location.hostname) host='';
    var src=porNome(q.get('utm_source'))||(q.get('gclid')?'google':'')||(/Instagram/i.test(navigator.userAgent)?'instagram':'')||porNome(host);

    var agora=Date.now(), vid=ler('bglVid');
    if(typeof vid!=='string'){ vid=rid(); gravar('bglVid',vid); }
    var s=ler('bglSessao'), nova=!s||!s.id||agora-(s.t||0)>SESSAO_MS||(src&&src!==s.src);
    if(nova) s={id:rid(),src:src||'direto'};
    s.t=agora; gravar('bglSessao',s);

    /* só o primeiro trecho (e o do idioma /es), e só se for uma palavra: códigos e identificadores não saem daqui */
    var partes=location.pathname.replace(/\.html$/,'').split('/').filter(Boolean), max=partes[0]==='es'?2:1, rota='';
    for(var i=0;i<partes.length&&i<max;i++){ if(!/^[a-z][a-z-]{0,29}$/.test(partes[i])) break; if(partes[i]!=='index') rota+='/'+partes[i]; }

    var pv=rid();
    var enviar=function(d){
      var corpo=JSON.stringify(d);
      try{
        if(navigator.sendBeacon&&navigator.sendBeacon(URL_API,new Blob([corpo],{type:'text/plain'}))) return;
        fetch(URL_API,{method:'POST',mode:'no-cors',body:corpo,keepalive:true}).catch(function(){});
      }catch(e){}
    };
    enviar({t:'v',id:pv,vid:vid,sid:s.id,path:'/app/'+m[1]+rota,src:s.src,ref:nova?host:''});

    /* tempo de tela: só enquanto a aba está visível */
    var visivel=0, desde=document.visibilityState==='visible'?Date.now():0, ultimo=0;
    var reporta=function(min){
      if(desde){ visivel+=Date.now()-desde; desde=document.visibilityState==='visible'?Date.now():0; }
      var seg=Math.round(visivel/1000);
      if(seg-ultimo>=min){ ultimo=seg; enviar({t:'d',id:pv,d:seg}); s.t=Date.now(); gravar('bglSessao',s); }
    };
    document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden') reporta(1); else desde=Date.now(); });
    window.addEventListener('pagehide',function(){ reporta(1); });
    setInterval(function(){ if(document.visibilityState==='visible') reporta(60); },15000);
  }catch(e){}
})();
