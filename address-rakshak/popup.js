function checkAddress(raw){
  const a=(raw||"").trim();
  if(!a) return {cls:"warn",msg:"Pehle address dalo."};
  if(/^0x[0-9a-fA-F]{40}$/.test(a)) return {cls:"bad",msg:"❌ Ye Ethereum wala address hai, Monero ka nahi. Koi ise Monero bolkar de raha hai toh ruk jao."};
  const b58=/^[1-9A-HJ-NP-Za-km-z]+$/;
  if(!b58.test(a)) return {cls:"bad",msg:"❌ Isme aise akshar hain jo Monero address me hote hi nahi. Nakli lagta hai."};
  if(a.length===95 && a[0]==="4") return {cls:"ok",msg:"✅ Format sahi hai — 95 akshar, 4 se shuru. Ye standard Monero address lagta hai."};
  if(a.length===95 && a[0]==="8") return {cls:"ok",msg:"✅ Format sahi hai — 95 akshar, 8 se shuru. Ye subaddress lagta hai."};
  if(a.length===106 && a[0]==="4") return {cls:"ok",msg:"✅ Format sahi hai — 106 akshar. Ye integrated address lagta hai."};
  return {cls:"bad",msg:"❌ Lambai "+a.length+" hai. Monero address 95 ya 106 akshar ka hota hai. Nakli lagta hai."};
}
document.getElementById("check").addEventListener("click",()=>{
  const r=checkAddress(document.getElementById("addr").value);
  const el=document.getElementById("result");
  el.className=r.cls; el.textContent=r.msg;
});
