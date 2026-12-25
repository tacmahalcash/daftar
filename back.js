// back.js - زر الرجوع المشترك
(function(){
var st=document.createElement('style');
st.textContent=
'#backBtn{position:fixed;top:66px;right:12px;z-index:9000;padding:9px 18px;font-size:16px;font-weight:bold;border:2px solid #0f766e;border-radius:10px;background:#fff;color:#0f766e;cursor:pointer;font-family:system-ui;box-shadow:0 2px 8px rgba(0,0,0,.12)}'
+'#backBtn:active{background:#f0fdfa}';
document.head.appendChild(st);
function add(){
 if(document.getElementById('backBtn'))return;
 var b=document.createElement('button');
 b.id='backBtn';b.textContent='➡️ رجوع';
 b.onclick=function(){
  if(history.length>1)history.back();
  else location.href='index.html';
 };
 document.body.appendChild(b);
}
if(document.body)add();else document.addEventListener('DOMContentLoaded',add);
})();