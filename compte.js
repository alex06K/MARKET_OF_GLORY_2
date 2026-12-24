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
document.head.insertAdjacentHTML('beforeend',`<style>.actions{display:flex;gap:10px}#compte{margin:auto;width:min(420px,92vw);padding:28px;border:0;border-radius:20px}#compte form,#compte>div{display:flex;flex-direction:column;gap:12px}#compte input,#compte button{font:inherit;padding:13px;border-radius:12px;border:1px solid #ddd;cursor:pointer}#compte .go{background:#e76f44;color:#fff;border:0}#compte{max-height:92dvh;overflow:auto}#compte input{font-size:16px}</style>`);
const el=id=>document.getElementById(id);
function formulaire(neuf){
 d.innerHTML=`<form><h3>${neuf?'Créer un compte':'Connexion'}</h3>${neuf?'<input name="name" placeholder="Nom complet" required><input name="phone" type="tel" placeholder="Téléphone" required>':''}<input name="email" type="email" placeholder="E-mail" required><input name="password" type="password" placeholder="Mot de passe (8 caractères min.)" minlength="8" required><p role="status"></p><button class="go">${neuf?'Créer mon compte':'Se connecter'}</button><button type="button">${neuf?'J’ai déjà un compte':'Créer un compte'}</button><button type="button">Fermer</button></form>`;
 const f=d.firstChild,[,bascule,fermer]=f.querySelectorAll('button');
 if(!neuf){const o=document.createElement('button');o.type='button';o.textContent='Mot de passe oublié ?';fermer.before(o);
  o.onclick=async()=>{const m=f.querySelector('[role=status]'),email=f.elements.email.value.trim();if(!email)return m.textContent='Saisissez d’abord votre e-mail.';
   const {error}=await db.auth.resetPasswordForEmail(email,{redirectTo:new URL('compte.html',location.href).href});m.textContent=error?'Envoi impossible pour le moment. Réessayez plus tard.':'Si un compte existe, un lien vient d’être envoyé à cette adresse.'}}bascule.onclick=()=>formulaire(!neuf);fermer.onclick=()=>{sessionStorage.removeItem('mog-commander');d.close()};
 f.onsubmit=async e=>{e.preventDefault();const {email,password,name,phone}=Object.fromEntries(new FormData(f));
  const {data,error}=neuf?await db.auth.signUp({email,password,options:{data:{name,phone},emailRedirectTo:location.href.split('#')[0]}}):await db.auth.signInWithPassword({email,password});
  const msg=f.querySelector('[role=status]');
  if(error)msg.textContent=error.message;else if(!data.session)msg.textContent='Vérifiez votre boîte e-mail pour confirmer votre compte.';else{d.close();if(sessionStorage.getItem('mog-commander')){sessionStorage.removeItem('mog-commander');location.href='commande.html'}}}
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
 cart=garde;renderFilters();remises()});
document.head.insertAdjacentHTML('beforeend','<style>.checkout h4,.checkout .field,.checkout input,.checkout textarea,.checkout .note{display:none!important}</style>');
document.querySelector('.checkout .whatsapp').textContent='Passer la commande';
window.sendWhatsApp=()=>{if(!Object.keys(cart).length)return;if(user)return location.href='commande.html';
 sessionStorage.setItem('mog-commander','1');closeCart();demander()};
function demander(){formulaire(false);d.querySelector('h3').textContent='Connectez-vous pour commander';if(!d.open)d.showModal()}
db.auth.getSession().then(({data})=>{if(!sessionStorage.getItem('mog-commander'))return;if(data.session){sessionStorage.removeItem('mog-commander');location.href='commande.html'}else demander()});
})();
