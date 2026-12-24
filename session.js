// Déconnexion automatique 1 h 30 après la connexion
(()=>{
const DUREE=90*60,cle=SUPABASE_URL&&'sb-'+new URL(SUPABASE_URL).hostname.split('.')[0]+'-auth-token';
if(!cle)return;
function verifier(){
 try{
  const s=JSON.parse(localStorage.getItem(cle));if(!s?.access_token)return;
  const jeton=JSON.parse(atob(s.access_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));
  const debut=Math.max(0,...(jeton.amr||[]).map(a=>a.timestamp||0));
  if(!debut||Date.now()/1000-debut<DUREE)return;
  fetch(SUPABASE_URL+'/auth/v1/logout?scope=local',{method:'POST',keepalive:true,headers:{apikey:SUPABASE_KEY,Authorization:'Bearer '+s.access_token}}).catch(()=>{});
  localStorage.removeItem(cle);sessionStorage.setItem('mog-expire','1');location.reload();
 }catch(e){console.error(e)}
}
verifier();setInterval(verifier,15000);document.addEventListener('visibilitychange',verifier);
addEventListener('DOMContentLoaded',()=>{if(!sessionStorage.getItem('mog-expire'))return;sessionStorage.removeItem('mog-expire');
 const m=document.createElement('div');m.setAttribute('role','alert');m.textContent='Votre session de 1 h 30 a expiré. Reconnectez-vous.';
 m.style.cssText='position:fixed;left:16px;right:16px;bottom:16px;z-index:99;max-width:460px;margin:auto;padding:14px;border-radius:12px;background:#1e2523;color:#fff;text-align:center;font:15px system-ui';
 document.body.append(m);setTimeout(()=>m.remove(),8000)});
})();
