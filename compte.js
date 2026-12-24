// Comptes clients. Sans configuration, la boutique fonctionne comme avant.
(()=>{
if(!SUPABASE_URL||!window.supabase)return;
const db=supabase.createClient(SUPABASE_URL,SUPABASE_KEY);let user=null,catalogue=[],perso=0;
window.ancien={};
function remises(){if(!catalogue.length)return;catalogue.forEach(p=>{const r=Math.max(p.discount||0,perso);tarifs[p.id]=Math.round(p.price*(100-r)/100);window.ancien[p.id]=r&&p.price?p.price:0});renderProducts();updateCart()}
const btn=document.createElement('button');btn.className='cartbtn';btn.textContent='Se connecter';
const panier=document.querySelector('.cartbtn'),zone=document.createElement('div');zone.className='actions';panier.before(zone);zone.append(btn,panier);panier.hidden=true;
const ajoutPanier=window.add;window.add=function(id){if(user)return ajoutPanier(id);if($('zoom').open)$('zoom').close();formulaire(false);d.querySelector('h3').textContent='Connectez-vous pour commander';d.showModal()};
const d=document.createElement('dialog');d.id='compte';document.body.append(d);
document.head.insertAdjacentHTML('beforeend',`<style>.actions{display:flex;gap:10px}
/* Fenêtre de connexion */
#compte{--e:cubic-bezier(.22,1,.36,1);margin:auto;padding:0;border:0;border-radius:28px;width:min(820px,94vw);max-width:none;max-height:92dvh;overflow:auto;background:#fff;color:#1e2523;box-shadow:0 40px 90px #0007}
#compte::backdrop{background:#0d1211b8;backdrop-filter:blur(8px)}
#compte[open]{animation:mc-entree .55s var(--e)}#compte[open]::backdrop{animation:mc-voile .4s ease}
#compte.sortie{animation:mc-sortie .22s ease-in forwards}#compte.sortie::backdrop{animation:mc-voile .22s ease-in reverse forwards}
@keyframes mc-entree{from{opacity:0;translate:0 34px;scale:.96}}@keyframes mc-sortie{to{opacity:0;translate:0 18px;scale:.97}}@keyframes mc-voile{from{opacity:0}}
#compte .mc{display:grid;grid-template-columns:320px 1fr;gap:0;padding:0;position:relative}
#compte .mc-visuel{display:flex;flex-direction:column;justify-content:flex-end;gap:22px;padding:34px 34px 32px;background:radial-gradient(90% 60% at 50% 20%,#3b4743,#1e2523 75%);color:#fff}
#compte .mc-arche{flex:1;min-height:250px;position:relative;border-radius:200px 200px 14px 14px;overflow:hidden;outline:1px solid #e76f4488;outline-offset:9px;margin-top:8px}
#compte .mc-arche img{position:absolute;inset:0;width:100%;height:100%;max-height:none;object-fit:cover}
#compte[open] .mc-arche{animation:mc-rideau 1s .08s var(--e) both}#compte[open] .mc-arche img{animation:mc-zoom 1.6s var(--e) both}
@keyframes mc-rideau{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(-12px)}}@keyframes mc-zoom{from{scale:1.18}}
#compte .mc-visuel p{font:700 23px/1.3 "Playfair Display",Georgia,serif;text-align:center;margin:0}
#compte .mc-corps{display:block;padding:52px 48px 36px;align-self:center}
#compte form{display:flex;flex-direction:column;gap:14px;margin:0}
#compte h3{font:700 32px/1.15 "Playfair Display",Georgia,serif;margin:0;text-wrap:balance}
#compte .mc-intro{margin:-6px 0 8px;color:#6b716e;font-size:15px}
#compte .champ{display:block;position:relative;padding:0}
#compte input{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:24px 16px 8px;border:1.5px solid transparent;border-radius:14px;background:#f3f2ed;color:inherit;outline:0;transition:border-color .25s,background-color .25s,box-shadow .35s}
#compte input:hover{background:#eeede7}
#compte input:focus{background:#fff;border-color:#e76f44;box-shadow:0 0 0 4px #e76f4426}
#compte .champ span{position:absolute;left:18px;top:17px;color:#6b716e;pointer-events:none;transform-origin:left top;transition:transform .3s var(--e),color .25s}
#compte input:focus+span,#compte input:not(:placeholder-shown)+span,#compte input:autofill+span{transform:translateY(-10px) scale(.76)}
#compte input:focus+span{color:#b4461f}
#compte .champ.mdp input{padding-right:92px}
#compte button{font:inherit;cursor:pointer;border:0;background:none;color:inherit;padding:0}
#compte .oeil{position:absolute;right:8px;top:10px;padding:8px 10px;border-radius:9px;color:#6b716e;font-weight:500}#compte .oeil:hover{background:#0000000a;color:#1e2523}
#compte .aide{margin:-6px 0 0;font-size:13px;color:#6b716e;transition:color .3s}#compte .aide.ok{color:#2f7a4f}
#compte .lien{font-weight:700;color:#b4461f;background:linear-gradient(currentColor,currentColor) left bottom/0 1.5px no-repeat;transition:background-size .35s var(--e)}
#compte .lien:hover,#compte .lien:focus-visible{background-size:100% 1.5px}
#compte .oubli{align-self:flex-end;margin-top:-4px;font-weight:500}
#compte [role=status]{margin:0;font-size:14px;padding:11px 14px;border-radius:12px;background:#fdeee7;color:#8f3414;animation:mc-monte .35s var(--e)}
#compte [role=status]:empty{display:none}#compte [role=status].bon{background:#e8f4ec;color:#1f5c39}
#compte .go{display:flex;justify-content:center;align-items:center;gap:10px;min-height:52px;margin-top:6px;background:#e76f44;color:#fff;font-weight:700;transition:translate .3s var(--e),box-shadow .3s,background-color .25s,scale .15s}
#compte .go:hover{background:#d85f34;translate:0 -2px;box-shadow:0 12px 26px #e76f4455}#compte .go:active{scale:.98}
#compte .go:disabled{cursor:wait;opacity:.85;translate:0}
#compte .go.attente::before{content:"";width:16px;height:16px;border-radius:50%;border:2px solid #fff6;border-top-color:#fff;animation:mc-tour .7s linear infinite}
@keyframes mc-tour{to{rotate:360deg}}
#compte .bascule{margin:10px 0 0;text-align:center;font-size:14px;color:#6b716e}
#compte .croix{position:absolute;top:14px;right:14px;width:40px;height:40px;border-radius:50%;font-size:24px!important;line-height:1;background:#f3f2ed;transition:rotate .35s var(--e),background-color .25s}
#compte .croix:hover{rotate:90deg;background:#e7e5de}
#compte button:focus-visible{outline:2px solid #e76f44;outline-offset:3px}
#compte form>*{animation:mc-monte .5s var(--e) both}
#compte form>:nth-child(2){animation-delay:.04s}#compte form>:nth-child(3){animation-delay:.08s}#compte form>:nth-child(4){animation-delay:.12s}#compte form>:nth-child(5){animation-delay:.16s}#compte form>:nth-child(n+6){animation-delay:.2s}
@keyframes mc-monte{from{opacity:0;translate:0 12px}}
@media(max-width:720px){#compte{width:min(440px,94vw)}#compte .mc{grid-template-columns:1fr}#compte .mc-visuel{display:none}#compte .mc-corps{padding:56px 24px 28px}}
/* Téléphones : le site s'affiche en 980px de large, la fenêtre est agrandie en conséquence */
@media(max-device-width:600px){#compte{zoom:2.2;width:420px;max-height:calc(92dvh / 2.2)}#compte .mc{grid-template-columns:1fr}#compte .mc-visuel{display:none}#compte .mc-corps{padding:56px 26px 28px}}
@media(prefers-reduced-motion:reduce){#compte,#compte *,#compte::backdrop{animation:none!important;transition:none!important}}
</style>`);
const el=id=>document.getElementById(id);
const calme=matchMedia('(prefers-reduced-motion: reduce)').matches,clavier=matchMedia('(pointer:fine)').matches;
let attente=0;
function fermer(){if(!d.open||attente)return;if(calme)return d.close();d.classList.add('sortie');attente=setTimeout(()=>{attente=0;d.classList.remove('sortie');d.close()},220)}
function abandonner(){sessionStorage.removeItem('mog-commander');fermer()}
d.addEventListener('cancel',e=>{e.preventDefault();abandonner()});
const champ=(nom,type,libelle,auto,plus='')=>`<label class="champ${type==='password'?' mdp':''}"><input name="${nom}" type="${type}" autocomplete="${auto}" placeholder=" " required ${plus}><span>${libelle}</span>${type==='password'?'<button type="button" class="oeil" aria-pressed="false">Afficher</button>':''}</label>`;
const erreurs={'Invalid login credentials':'E-mail ou mot de passe incorrect.','Email not confirmed':'Confirmez d’abord votre adresse grâce au lien reçu par e-mail.','User already registered':'Un compte existe déjà avec cet e-mail. Connectez-vous.'};
function formulaire(neuf){
 clearTimeout(attente);attente=0;d.classList.remove('sortie');
 let corps=d.querySelector('.mc-corps');
 const avant=d.open&&corps?corps.offsetHeight:0,email=corps?.querySelector('[name=email]')?.value||'';
 if(!corps){d.innerHTML='<div class="mc"><div class="mc-visuel" aria-hidden="true"><div class="mc-arche"><img src="assets/article_018.jpeg" alt=""></div><p>Le style qui vous distingue.</p></div><div class="mc-corps"></div><button type="button" class="croix" aria-label="Fermer">×</button></div>';
  corps=d.querySelector('.mc-corps');d.querySelector('.croix').onclick=abandonner}
 d.setAttribute('aria-labelledby','mc-titre');
 corps.innerHTML=`<form><h3 id="mc-titre">${neuf?'Créer un compte':'Connexion'}</h3><p class="mc-intro">${neuf?'Quelques informations suffisent pour commander.':'Retrouvez vos commandes et votre panier.'}</p>${neuf?champ('name','text','Nom complet','name')+champ('phone','tel','Téléphone','tel'):''}${champ('email','email','E-mail','email',clavier?'autofocus':'')}${champ('password','password','Mot de passe',neuf?'new-password':'current-password','minlength="8"')}${neuf?'<p class="aide">8 caractères minimum</p>':'<button type="button" class="lien oubli">Mot de passe oublié ?</button>'}<p role="status"></p><button class="go">${neuf?'Créer mon compte':'Se connecter'}</button><p class="bascule">${neuf?'Vous avez déjà un compte ?':'Pas encore de compte ?'} <button type="button" class="lien">${neuf?'Se connecter':'Créer un compte'}</button></p></form>`;
 const f=corps.firstChild,msg=f.querySelector('[role=status]'),go=f.querySelector('.go'),mdp=f.elements.password,oeil=f.querySelector('.oeil');
 const dire=(t,bon=false)=>{msg.classList.toggle('bon',bon);msg.textContent=t};
 f.elements.email.value=email;
 oeil.onclick=()=>{const voir=mdp.type==='password';mdp.type=voir?'text':'password';oeil.textContent=voir?'Masquer':'Afficher';oeil.setAttribute('aria-pressed',voir)};
 if(neuf)mdp.oninput=()=>f.querySelector('.aide').classList.toggle('ok',mdp.value.length>=8);
 f.querySelector('.bascule button').onclick=()=>{formulaire(!neuf);if(clavier)d.querySelector('input').focus()};
 const oubli=f.querySelector('.oubli');
 if(oubli)oubli.onclick=async()=>{const adresse=f.elements.email.value.trim();if(!adresse){dire('Saisissez d’abord votre e-mail.');return f.elements.email.focus()}
  oubli.disabled=true;const {error}=await db.auth.resetPasswordForEmail(adresse,{redirectTo:new URL('compte.html',location.href).href});oubli.disabled=false;
  error?dire('Envoi impossible pour le moment. Réessayez plus tard.'):dire('Si un compte existe, un lien vient d’être envoyé à cette adresse.',true)};
 f.onsubmit=async e=>{e.preventDefault();if(go.disabled)return;const {email,password,name,phone}=Object.fromEntries(new FormData(f));
  const texte=go.textContent;dire('');go.disabled=true;go.classList.add('attente');go.textContent=neuf?'Création en cours…':'Connexion en cours…';
  let data,error;
  try{({data,error}=neuf?await db.auth.signUp({email,password,options:{data:{name,phone},emailRedirectTo:location.href.split('#')[0]}}):await db.auth.signInWithPassword({email,password}))}catch(x){error=x}
  go.disabled=false;go.classList.remove('attente');go.textContent=texte;
  if(error)dire(erreurs[error.message]||'Impossible pour le moment. Vérifiez votre connexion internet et réessayez.');
  else if(!data.session)dire('Vérifiez votre boîte e-mail pour confirmer votre compte.',true);
  else{fermer();if(sessionStorage.getItem('mog-commander')){sessionStorage.removeItem('mog-commander');location.href='commande.html'}}};
 if(avant&&!calme)corps.animate([{height:avant+'px'},{height:corps.offsetHeight+'px'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'});
}
async function espace(){
 const [{data:p},{data:o}]=await Promise.all([db.from('profiles').select().eq('id',user.id).single(),db.from('orders').select().eq('user_id',user.id).order('created_at',{ascending:false}).limit(5)]);
 d.innerHTML='<div><h3></h3><ul></ul></div>';const box=d.firstChild;box.firstChild.textContent='Bonjour '+(p?.name||user.email);
 (o||[]).forEach(c=>{const li=document.createElement('li');li.textContent=`Commande n°${c.id} · ${fcfa(c.total)} · ${c.status}`;box.children[1].append(li)});
 const ajouter=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;box.append(b)};
 ajouter('Suivre mes commandes',()=>location.href='compte.html');
 if(p?.role==='admin')ajouter('Espace admin',()=>location.href='admin.html');
 ajouter('Se déconnecter',async()=>{await db.auth.signOut();d.close()});ajouter('Fermer',()=>d.close())
}
btn.onclick=()=>{if(user)return location.href='compte.html';formulaire(false);d.showModal()};
db.auth.onAuthStateChange((_,s)=>{user=s?.user||null;
 setTimeout(async()=>{perso=user?(await db.from('client_discounts').select().eq('user_id',user.id).maybeSingle()).data?.percent||0:0;remises()});btn.textContent=user?'Mon compte':'Se connecter';panier.hidden=!user;if(!user)closeCart();
 if(user){el('buyerName').value||=user.user_metadata.name||'';el('buyerPhone').value||=user.user_metadata.phone||''}});
db.from('products').select().eq('active',true).order('id').then(({data})=>{if(!data?.length)return;
 let garde={};try{garde=JSON.parse(localStorage.getItem('mog-cart'))||{}}catch(e){}
 products.splice(0,products.length,...data);catalogue=data;data.forEach(p=>{if(!order.includes(p.category))order.push(p.category)});
 window.charge=true;cart=garde;renderFilters();remises()});
document.head.insertAdjacentHTML('beforeend','<style>.checkout h4,.checkout .field,.checkout input,.checkout textarea,.checkout .note{display:none!important}</style>');
document.querySelector('.checkout .whatsapp').textContent='Passer la commande';
window.sendWhatsApp=()=>{if(!Object.keys(cart).length)return;if(user)return location.href='commande.html';
 sessionStorage.setItem('mog-commander','1');closeCart();demander()};
function demander(){formulaire(false);d.querySelector('h3').textContent='Connectez-vous pour commander';if(!d.open)d.showModal()}
db.auth.getSession().then(({data})=>{if(!sessionStorage.getItem('mog-commander'))return;if(data.session){sessionStorage.removeItem('mog-commander');location.href='commande.html'}else demander()});
})();
