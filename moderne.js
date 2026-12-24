// Habillage moderne : animations et transitions (retirer la balise <script> pour l'annuler)
(()=>{
const calme=matchMedia('(prefers-reduced-motion: reduce)').matches,souris=matchMedia('(hover:hover) and (pointer:fine)').matches;
const css=document.createElement('style');css.textContent=`
@view-transition{navigation:auto}html{scroll-behavior:smooth}::selection{background:#e76f44;color:#fff}
::view-transition-old(root){animation:sortie .25s both}::view-transition-new(root){animation:entree .45s cubic-bezier(.22,1,.36,1) both}
@keyframes sortie{to{opacity:0}}@keyframes entree{from{opacity:0;transform:translateY(14px)}}
button,a{transition:translate .25s,box-shadow .25s,background-color .25s,color .25s}button:active{scale:.97}
.barre{position:fixed;top:0;left:0;height:3px;width:100%;transform-origin:left;transform:scaleX(0);background:linear-gradient(90deg,#e76f44,#e9b44c);z-index:99}
.haut{position:fixed;right:18px;bottom:18px;width:48px;height:48px;border-radius:50%;border:0;background:#1e2523;color:#fff;font-size:20px;cursor:pointer;z-index:15;opacity:0;visibility:hidden;translate:0 16px;transition:.35s}.haut.voir{opacity:1;visibility:visible;translate:0}
.boutique .hero{position:relative;overflow:hidden;isolation:isolate}.boutique .hero::before,.boutique .hero::after{content:"";position:absolute;width:46vmax;height:46vmax;border-radius:50%;z-index:-1;background:radial-gradient(circle,#e76f4455,transparent 65%);top:-20%;left:-10%;animation:flotte 14s ease-in-out infinite alternate}
.boutique .hero::after{background:radial-gradient(circle,#e9b44c33,transparent 65%);top:auto;left:auto;right:-12%;bottom:-30%;animation-delay:-7s}
@keyframes flotte{to{transform:translate(12%,14%) scale(1.15)}}
.mot{display:inline-block;animation:mot .9s cubic-bezier(.22,1,.36,1) both}@keyframes mot{from{opacity:0;translate:0 .7em;rotate:4deg;filter:blur(8px)}}
.defile{overflow:hidden;background:#e76f44;color:#fff;font:700 15px "DM Sans",sans-serif;letter-spacing:.18em;text-transform:uppercase;white-space:nowrap;padding:13px 0}.defile div{display:inline-block;animation:defile 30s linear infinite}.defile span{padding:0 26px}@keyframes defile{to{transform:translateX(-50%)}}
.card{transition:opacity .7s,translate .8s cubic-bezier(.22,1,.36,1),transform .35s ease-out,box-shadow .35s}.card:hover{box-shadow:0 24px 48px #1e252322}
.apparait{opacity:0;translate:0 36px}.apparait.vu{opacity:1;translate:0;transition:opacity .9s,translate .9s cubic-bezier(.22,1,.36,1)}
@media(max-width:800px){
.boutique .nav{height:auto;flex-wrap:wrap;padding-block:10px 0}.boutique .menu{display:flex;order:3;width:100%;justify-content:space-between;gap:6px;font-size:14px;border-top:1px solid #e5e4de}.boutique .menu a{padding:10px 2px}
.boutique .head{margin-top:24px}.boutique .atouts>div{background:#fff;border-radius:16px;padding:18px}.boutique .atouts{padding:12px;gap:10px}
.boutique .pied{text-align:center}.boutique .pied p{margin-inline:auto}.boutique .pied .brand{justify-content:center}.boutique .pied .droits{justify-self:center;border-top:1px solid #ffffff22;padding-top:18px;width:100%}
.defile{font-size:12px;padding:10px 0}.haut{width:42px;height:42px}}
@media(max-width:600px){main nav{display:grid!important;grid-template-columns:repeat(3,1fr);overflow:visible!important}main nav button{margin:0;padding:11px 4px;font-size:13px;white-space:normal}.stats{grid-template-columns:1fr 1fr!important;gap:10px!important}.stats b{font-size:20px!important}.stats .o{margin:0!important}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation:none!important;transition:none!important}::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important}}`;
document.head.append(css);
const hero=document.getElementById('list')&&document.querySelector('.hero');if(!hero)return;
document.body.classList.add('boutique');
const barre=document.createElement('div');barre.className='barre';
const haut=document.createElement('button');haut.className='haut';haut.textContent='↑';haut.setAttribute('aria-label','Revenir en haut');haut.onclick=()=>scrollTo({top:0,behavior:calme?'auto':'smooth'});
document.body.append(barre,haut);
addEventListener('scroll',()=>{barre.style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`;haut.classList.toggle('voir',scrollY>600)},{passive:true});
const bande=document.createElement('div');bande.className='defile';bande.setAttribute('aria-hidden','true');
const mots=['Chaussures','Montres','Parfums','Sacs','Mode','Market of Glory'].map(t=>`<span>${t}</span><span>✦</span>`).join('');bande.innerHTML=`<div>${mots.repeat(4)}</div>`;hero.after(bande);
if(calme)return;
const h1=hero.querySelector('h1');
if(h1){let n=0;const decoupe=el=>[...el.childNodes].forEach(c=>{if(c.nodeType===1)return decoupe(c);if(c.nodeType!==3)return;const f=document.createDocumentFragment();
 c.textContent.split(/(\s+)/).forEach(m=>{if(!m.trim())return f.append(m);const s=document.createElement('span');s.className='mot';s.textContent=m;s.style.animationDelay=n++*90+'ms';f.append(s)});c.replaceWith(f)});decoupe(h1);h1.style.animation='none'}
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.atouts,footer .pied>*').forEach(e=>{e.classList.add('apparait');io.observe(e)});
if(!souris)return;
let actif;document.addEventListener('pointermove',e=>{const c=e.target.closest?.('.card');if(actif&&actif!==c)actif.style.transform='';actif=c;if(!c)return;const r=c.getBoundingClientRect();
 c.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*6}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*6}deg)`});
})();
