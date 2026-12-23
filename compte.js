// Comptes clients. Sans configuration, la boutique fonctionne comme avant.
(()=>{
if(!SUPABASE_URL||!window.supabase)return;
const db=supabase.createClient(SUPABASE_URL,SUPABASE_KEY);let user=null;
const btn=document.createElement('button');btn.className='cartbtn';btn.textContent='Se connecter';
const panier=document.querySelector('.cartbtn'),zone=document.createElement('div');zone.className='actions';panier.before(zone);zone.append(btn,panier);
const d=document.createElement('dialog');d.id='compte';document.body.append(d);
document.head.insertAdjacentHTML('beforeend',`<style>.actions{display:flex;gap:10px}#compte{margin:auto;width:min(420px,92vw);padding:28px;border:0;border-radius:20px}#compte form,#compte>div{display:flex;flex-direction:column;gap:12px}#compte input,#compte button{font:inherit;padding:13px;border-radius:12px;border:1px solid #ddd;cursor:pointer}#compte .go{background:#e76f44;color:#fff;border:0}@media(pointer:coarse) and (max-device-width:600px){#compte{zoom:1.8}}</style>`);
const el=id=>document.getElementById(id);
function formulaire(neuf){
 d.innerHTML=`<form><h3>${neuf?'Créer un compte':'Connexion'}</h3>${neuf?'<input name="name" placeholder="Nom complet" required><input name="phone" type="tel" placeholder="Téléphone" required>':''}<input name="email" type="email" placeholder="E-mail" required><input name="password" type="password" placeholder="Mot de passe (8 caractères min.)" minlength="8" required><p role="status"></p><button class="go">${neuf?'Créer mon compte':'Se connecter'}</button><button type="button">${neuf?'J’ai déjà un compte':'Créer un compte'}</button><button type="button">Fermer</button></form>`;
 const f=d.firstChild,[,bascule,fermer]=f.querySelectorAll('button');bascule.onclick=()=>formulaire(!neuf);fermer.onclick=()=>d.close();
 f.onsubmit=async e=>{e.preventDefault();const {email,password,name,phone}=Object.fromEntries(new FormData(f));
  const {data,error}=neuf?await db.auth.signUp({email,password,options:{data:{name,phone},emailRedirectTo:location.href.split('#')[0]}}):await db.auth.signInWithPassword({email,password});
  const msg=f.querySelector('[role=status]');
  if(error)msg.textContent=error.message;else if(!data.session)msg.textContent='Vérifiez votre boîte e-mail pour confirmer votre compte.';else d.close()}
}
async function espace(){
 const [{data:p},{data:o}]=await Promise.all([db.from('profiles').select().eq('id',user.id).single(),db.from('orders').select().eq('user_id',user.id).order('created_at',{ascending:false}).limit(5)]);
 d.innerHTML='<div><h3></h3><ul></ul></div>';const box=d.firstChild;box.firstChild.textContent='Bonjour '+(p?.name||user.email);
 (o||[]).forEach(c=>{const li=document.createElement('li');li.textContent=`Commande n°${c.id} · ${fcfa(c.total)} · ${c.status}`;box.children[1].append(li)});
 const ajouter=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;box.append(b)};
 if(p?.role==='admin')ajouter('Espace admin',()=>location.href='admin.html');
 ajouter('Se déconnecter',async()=>{await db.auth.signOut();d.close()});ajouter('Fermer',()=>d.close())
}
btn.onclick=async()=>{user?await espace():formulaire(false);d.showModal()};
db.auth.onAuthStateChange((_,s)=>{user=s?.user||null;btn.textContent=user?'Mon compte':'Se connecter';
 if(user){el('buyerName').value||=user.user_metadata.name||'';el('buyerPhone').value||=user.user_metadata.phone||''}});
db.from('prices').select().then(({data})=>{(data||[]).forEach(r=>tarifs[r.id]=r.price);renderProducts();updateCart()});
const envoyer=window.sendWhatsApp;
window.sendWhatsApp=function(){
 const items=Object.entries(cart).map(([id,q])=>({id:+id,name:find(id).name,q,price:prix(id)}));
 if(user&&items.length&&el('buyerName').value.trim()&&el('buyerPhone').value.trim())
  db.from('orders').insert({items,total:items.reduce((a,i)=>a+i.q*i.price,0),area:el('buyerArea').value,note:el('buyerNote').value}).then(({error})=>error&&console.error(error));
 return envoyer()};
})();
