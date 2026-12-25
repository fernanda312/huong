
function enc(){try{return JSON.parse(localStorage.huong_enc||'[]')}catch(e){return[]}}
function guardarEnc(a){localStorage.huong_enc=JSON.stringify(a);let n=a.reduce((s,i)=>s+i.qty,0);let c=document.getElementById('encCount');if(c)c.textContent=n>0?' ('+n+')':'';}
function adicionar(id,tam){let a=enc();let k=id+'|'+(tam||'');let f=a.find(i=>i.key===k);if(f)f.qty++;else a.push({key:k,id:id,tam:tam||'',qty:1});guardarEnc(a);let m=document.getElementById('addMsg');if(m)m.textContent='Adicionado à encomenda.';}
function fmt(v){return Number(v).toLocaleString('pt-PT')+' MT'}
function card(p){return `<a class="card" href="produto.html?id=${p.id}"><div class="ph"><img src="${p.img}" alt="${p.nome}" loading="lazy"><img class="b" src="${p.img2}" alt="" loading="lazy"></div><h3>${p.nome}</h3><div class="price">${fmt(p.preco)}</div></a>`}
document.addEventListener('DOMContentLoaded',()=>guardarEnc(enc()));

/* huong2 — animação: revelar ao rolar, prateleiras a deslizar, header ao rolar */
document.addEventListener('DOMContentLoaded',()=>{
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.05,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('section,.frame,.grid5,.journal a').forEach(el=>{el.classList.add('reveal');io.observe(el)});
  document.querySelectorAll('.shelf').forEach(sh=>{
    [...sh.querySelectorAll('.card')].forEach((c,i)=>{c.classList.add('reveal');c.style.setProperty('--d',(i%6)*0.07+'s');io.observe(c)});
    let pause=false;
    ['pointerdown','touchstart','mouseenter'].forEach(ev=>sh.addEventListener(ev,()=>pause=true,{passive:true}));
    ['pointerup','touchend','mouseleave'].forEach(ev=>sh.addEventListener(ev,()=>setTimeout(()=>pause=false,2500),{passive:true}));
    (function slide(){if(!pause&&sh.scrollWidth>sh.clientWidth+8){sh.scrollLeft+=0.55;if(sh.scrollLeft>=sh.scrollWidth-sh.clientWidth-2)sh.scrollLeft=0}requestAnimationFrame(slide)})();
  });
  const hd=document.querySelector('header');
  if(hd)addEventListener('scroll',()=>hd.classList.toggle('scrolled',scrollY>40),{passive:true});
});

/* huong3 — menu compacto */
(()=>{const hd=document.querySelector('header'),b=document.querySelector('.menuBtn');if(!hd||!b)return;b.addEventListener('click',()=>{const o=hd.classList.toggle('open');b.setAttribute('aria-expanded',o)});hd.querySelectorAll('.menuPanel a').forEach(a=>a.addEventListener('click',()=>{hd.classList.remove('open');b.setAttribute('aria-expanded','false')}))})();

/* huong5 — vídeo fixo como fundo de todo o site */
(()=>{if(!window.HUONG_HERO_VIDEO||document.querySelector('.bgVideo'))return;
const v=document.createElement('video');v.className='bgVideo';v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.preload='auto';v.src=window.HUONG_HERO_VIDEO;
const veil=document.createElement('div');veil.className='bgVeil';veil.setAttribute('aria-hidden','true');
document.body.prepend(veil);document.body.prepend(v);
const play=()=>{const p=v.play();if(p)p.catch(()=>{})};play();
addEventListener('pointerdown',play,{once:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)v.pause();else play()});})();
