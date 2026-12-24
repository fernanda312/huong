
function enc(){try{return JSON.parse(localStorage.huong_enc||'[]')}catch(e){return[]}}
function guardarEnc(a){localStorage.huong_enc=JSON.stringify(a);let n=a.reduce((s,i)=>s+i.qty,0);let c=document.getElementById('encCount');if(c)c.textContent=n>0?' ('+n+')':'';}
function adicionar(id,tam){let a=enc();let k=id+'|'+(tam||'');let f=a.find(i=>i.key===k);if(f)f.qty++;else a.push({key:k,id:id,tam:tam||'',qty:1});guardarEnc(a);let m=document.getElementById('addMsg');if(m)m.textContent='Adicionado à encomenda.';}
function fmt(v){return Number(v).toLocaleString('pt-PT')+' MT'}
function card(p){return `<a class="card" href="produto.html?id=${p.id}"><div class="ph"><img src="${p.img}" alt="${p.nome}" loading="lazy"><img class="b" src="${p.img2}" alt="" loading="lazy"></div><h3>${p.nome}</h3><div class="price">${fmt(p.preco)}</div></a>`}
document.addEventListener('DOMContentLoaded',()=>guardarEnc(enc()));
