// Style « verre liquide » : transparence, reflets et mouvements souples
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
:root{--ressort:linear(0,.35 9%,.78 20%,1.04 31%,1.09 39%,1.04 52%,.99 68%,1);--doux:cubic-bezier(.22,1,.36,1);
 --verre:linear-gradient(135deg,#ffffffa8,#ffffff4d);--bord:inset 0 1px 1px #fff,inset 0 -1px 2px #ffffff80,0 8px 32px #1e25231a}
html{background:#f4f2ee}body{background:transparent!important}
/* Fond coloré qui dérive lentement derrière le verre */
.halos{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
.halos i{position:absolute;width:70vmax;height:70vmax;border-radius:50%;animation:derive 22s ease-in-out infinite alternate}
.halos i:nth-child(1){left:-25vmax;top:-10vmax;background:radial-gradient(closest-side,#f08a5d80,transparent)}
.halos i:nth-child(2){right:-30vmax;top:20vh;background:radial-gradient(closest-side,#e9b44c6b,transparent);animation-delay:-8s}
.halos i:nth-child(3){left:15vw;bottom:-35vmax;background:radial-gradient(closest-side,#6f9d8f66,transparent);animation-delay:-15s}
@keyframes derive{to{translate:12vw 10vh;scale:1.2}}
header,.bar{background:linear-gradient(180deg,#ffffff8c,#ffffff59)!important;-webkit-backdrop-filter:blur(22px) saturate(190%);backdrop-filter:blur(22px) saturate(190%);box-shadow:var(--bord);border-color:#ffffff80!important}
.chip,.search,.more,header .cartbtn,.go,.primary{box-shadow:var(--bord)}
.chip,.search,.more{background:var(--verre)!important;border-color:#ffffffb3!important}
.chip.active,header .cartbtn{background:linear-gradient(150deg,#1e2523e6,#1e2523b8)!important;color:#fff;box-shadow:inset 0 1px 1px #ffffff73,0 8px 22px #1e252340}
.chip.active{animation:goutte .6s var(--ressort)}
@keyframes goutte{0%{scale:.8 1}45%{scale:1.1 .92}}
.card,.atouts>div,.box,.kpi{background:var(--verre)!important;border:1px solid #ffffffb3!important;box-shadow:var(--bord)}
.card{border-radius:26px;transition:translate .5s var(--doux),box-shadow .4s}
@media(hover:hover){.card:hover{translate:0 -8px;box-shadow:inset 0 1px 1px #fff,0 24px 48px #1e252326}}
.card .media{background:#ffffff59}
.drawer,#zoom,#compte{background:#fffdf9c7!important;-webkit-backdrop-filter:blur(30px) saturate(180%);backdrop-filter:blur(30px) saturate(180%);box-shadow:var(--bord)}
#compte input{background:#ffffff99}
.toast{-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}
/* Reflet qui suit le doigt ou la souris, et appui élastique */
button,.primary,.arch,.card{--x:50%;--y:-150%}
.chip,.more,.primary,.go,.plus,header .cartbtn,.card{background-image:radial-gradient(160px circle at var(--x) var(--y),#ffffff66,transparent 60%)!important}
.chip:not(.active),.more{background-color:#ffffff80!important}.chip.active,header .cartbtn{background-color:#1e2523d9!important}
.card{background-color:#ffffff80!important}.primary,.go,.plus.in{background-color:#e76f44e6!important}
button:not(:disabled),.primary{transition:scale .6s var(--ressort),translate .4s var(--doux),box-shadow .3s,background-color .3s}
button:not(:disabled):active,.primary:active{scale:.92;transition-duration:.1s}
/* Apparition des articles au défilement */
@supports(animation-timeline:view()){.card,.atouts>div{animation:surgir both var(--doux);animation-timeline:view();animation-range:entry 0% entry 45%}}
@keyframes surgir{from{opacity:0;scale:.9}}
@media(prefers-reduced-transparency:reduce){header,.bar,.drawer,#zoom,#compte,.card{background:#fffdf9!important;backdrop-filter:none;-webkit-backdrop-filter:none}}
@media(prefers-reduced-motion:reduce){.halos i,.chip.active,.card,.atouts>div{animation:none!important}}
</style>`);
document.body.insertAdjacentHTML('afterbegin','<div class="halos" aria-hidden="true"><i></i><i></i><i></i></div>');
const reflet=e=>{const el=e.target.closest?.('button,.primary,.card');if(!el)return;const r=el.getBoundingClientRect();
 el.style.setProperty('--x',(e.clientX-r.left)/r.width*100+'%');el.style.setProperty('--y',(e.clientY-r.top)/r.height*100+'%')};
addEventListener('pointermove',reflet,{passive:true});addEventListener('pointerdown',reflet,{passive:true});
})();
