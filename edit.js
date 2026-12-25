// edit.js - فورم تعديل الحركة المشترك
(function(){
var st=document.createElement('style');
st.textContent=
'#editBox{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9999;display:none;align-items:center;justify-content:center;padding:10px;overflow:hidden}'
+'#editBox.show{display:flex}'
+'.editCard{background:#fff;border-radius:14px;padding:12px 14px;width:100%;max-width:640px;overflow:visible;font-family:system-ui}'
+'.eGrid{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}'
+'.eGrid>div{min-width:0}'
+'.editCard label{display:block!important;font-weight:bold;margin:6px 0 2px;font-size:14px;text-align:right!important;color:#0f172a}'
+'.editCard input,.editCard select,.editCard textarea{display:block!important;width:100%!important;max-width:100%!important;padding:7px!important;font-size:15px!important;border:2px solid #cbd5e1!important;border-radius:9px!important;font-family:system-ui;background:#fff!important;text-align:right!important;color:#0f172a!important;box-sizing:border-box}'
+'.editCard textarea{height:38px;resize:none}'
+'#eDate{direction:ltr;text-align:right!important}'
+'.eCombo{position:relative}'
+'.eComboList{position:absolute;top:100%;right:0;left:0;background:#fff;border:2px solid #0f766e;border-radius:10px;z-index:10000;max-height:200px;overflow:auto;display:none;box-shadow:0 8px 20px rgba(0,0,0,.15)}'
+'.eComboList.show{display:block}'
+'.eComboList div{padding:9px 12px;font-weight:bold;cursor:pointer;border-bottom:1px solid #f1f5f9;text-align:right;color:#0f172a}'
+'.eComboList div:hover{background:#f0fdfa}.eComboList .new{color:#0f766e}'
+'.editBtns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}'
+'.editBtns button{padding:11px;font-size:16px;font-weight:bold;border:0;border-radius:10px;cursor:pointer;font-family:system-ui;width:100%}'
+'.eWide{grid-column:1/-1}';
document.head.appendChild(st);

function addBox(){
 if(document.getElementById('editBox'))return;
 document.body.insertAdjacentHTML('beforeend',
 '<div id="editBox"><div class="editCard">'
 +'<b id="eTitle" style="font-size:18px;color:#0f766e">تعديل الحركة</b>'
 +'<div class="eGrid">'
 +'<div id="eProjRow"><label>المشروع</label><select id="eProj"></select></div>'
 +'<div id="eCurrRow"><label id="eCurrLabel">العملة</label><select id="eCurr" onchange="fillEToCurr()"></select></div>'
 +'<div id="eCatRow"><label>تصنيف المصروف</label><div class="eCombo"><input id="eCat" autocomplete="off"><div class="eComboList" id="eCatList"></div></div></div>'
 +'<div id="eSubRow"><label>فرع المصروف</label><div class="eCombo"><input id="eSub" autocomplete="off"><div class="eComboList" id="eSubList"></div></div></div>'
 +'<div id="eWhoRow"><label>صرفت لمين</label><div class="eCombo"><input id="eWho" autocomplete="off"><div class="eComboList" id="eWhoList"></div></div></div>'
 +'<div id="eAmtRow"><label id="eAmtLabel">المبلغ الكامل</label><input id="eAmt" type="number" inputmode="decimal"></div>'
 +'<div id="ePaidRow"><label>دفعت منه</label><input id="ePaid" type="number" inputmode="decimal"></div>'
 +'<div id="eToCurrRow" style="display:none"><label>إلى عملة</label><select id="eToCurr"></select></div>'
 +'<div id="eToAmtRow" style="display:none"><label>المبلغ</label><input id="eToAmt" type="number" inputmode="decimal"></div>'
 +'<div id="eDateRow"><label>التاريخ</label><input id="eDate" type="date"></div>'
 +'<div class="eWide" id="eNoteRow"><label>البيان</label><input id="eNote"></div>'
 +'<div class="eWide" id="eNotesRow"><label>ملاحظات</label><textarea id="eNotes" rows="1"></textarea></div>'
 +'</div>'
 +'<div class="editBtns">'
 +'<button style="background:#0f766e;color:#fff" onclick="saveEditTx()">حفظ التعديل</button>'
 +'<button style="background:#e2e8f0;color:#0f172a" onclick="closeEditTx()">إلغاء</button>'
 +'</div></div></div>');
 bindCombos();
}
if(document.body)addBox();else document.addEventListener('DOMContentLoaded',addBox);

function load(k){try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}}
function tree(){try{return JSON.parse(localStorage.getItem('daftar_tree')||'null')||{}}catch(e){return{}}}
function persons(){
 var names=load('daftar_persons');
 load('daftar_tx').forEach(function(t){if(t.to&&names.indexOf(t.to)===-1)names.push(t.to)});
 return names;
}
function combo(input,list,getItems,onPick){
 function show(filter){
  var q=filter?input.value.trim():'';
  var items=getItems().filter(function(x){return !q||x.indexOf(q)>-1});
  list.innerHTML=items.map(function(x){return '<div data-v="'+x+'">'+x+'</div>'}).join('')
   +(q&&getItems().indexOf(q)===-1?'<div class="new" data-v="'+q+'">+ جديد: '+q+'</div>':'');
  list.classList.add('show');
  [].forEach.call(list.children,function(el){
   el.onmousedown=function(e){e.preventDefault();input.value=el.dataset.v;list.classList.remove('show');if(onPick)onPick()};
  });
 }
 input.addEventListener('focus',function(){show(false)});
 input.addEventListener('click',function(){show(false)});
 input.addEventListener('input',function(){show(true)});
 input.addEventListener('blur',function(){setTimeout(function(){list.classList.remove('show')},150)});
}
function bindCombos(){
 var eCat=document.getElementById('eCat'),eSub=document.getElementById('eSub'),eWho=document.getElementById('eWho');
 combo(eCat,document.getElementById('eCatList'),function(){return Object.keys(tree())},function(){eSub.value=''});
 combo(eSub,document.getElementById('eSubList'),function(){return tree()[eCat.value.trim()]||[]});
 combo(eWho,document.getElementById('eWhoList'),persons);
}
window.fillEToCurr=function(){
 var g=function(i){return document.getElementById(i)};
 var cur=g('eToCurr').value;
 g('eToCurr').innerHTML=getMyCurrencies()
  .filter(function(c){return c.code!==g('eCurr').value})
  .map(function(c){return '<option value="'+c.code+'">'+c.name+'</option>'}).join('');
 if(cur&&cur!==g('eCurr').value)g('eToCurr').value=cur;
};
var editId=null,onDone=null;
window.openEditTx=function(id,cb){
 addBox();
 var t=load('daftar_tx').find(function(x){return x.id===id});
 if(!t)return;
 editId=id;onDone=cb||null;
 var g=function(i){return document.getElementById(i)};
 g('eProj').innerHTML=load('daftar_projects').map(function(p){return '<option value="'+p.id+'">'+p.name+'</option>'}).join('');
 g('eProj').value=t.projectId||'';
 g('eCurr').innerHTML=getMyCurrencies().map(function(c){return '<option value="'+c.code+'">'+c.name+'</option>'}).join('');
 g('eCurr').value=t.currency;
 fillEToCurr();
 if(t.toCurrency)g('eToCurr').value=t.toCurrency;
 var isM=t.type==='masrouf',isQ=t.type==='qabda',isX=t.type==='exchange',isS=t.type==='sup';
 g('eTitle').textContent=isX?'تعديل التصريف':isQ?'تعديل القبضة':isS?'تعديل سحب نسبة الإشراف':(isM?'تعديل المصروف':'تعديل الدفعة');
 g('eProjRow').style.display=(isM||isQ||isX||isS)?'block':'none';
 g('eCatRow').style.display=isM?'block':'none';
 g('eSubRow').style.display=isM?'block':'none';
 g('eWhoRow').style.display=isM?'block':'none';
 g('ePaidRow').style.display=(isM&&!t.advance)?'block':'none';
 g('eToCurrRow').style.display=isX?'block':'none';
 g('eToAmtRow').style.display=isX?'block':'none';
 g('eCurrLabel').textContent=isX?'تصريف من عملة':'العملة';
 g('eAmtLabel').textContent=isS?'مبلغ السحب':isX?'المبلغ':isQ?'المبلغ':(t.advance?'مبلغ السحبة':(isM?'المبلغ الكامل':'المبلغ'));
 var order=isX?{eProjRow:1,eCurrRow:2,eAmtRow:3,eToCurrRow:4,eToAmtRow:5,eDateRow:6,eNoteRow:7,eNotesRow:8}:{};
 ['eProjRow','eCurrRow','eCatRow','eSubRow','eWhoRow','eAmtRow','ePaidRow','eToCurrRow','eToAmtRow','eDateRow','eNoteRow','eNotesRow']
 .forEach(function(i){g(i).style.order=order[i]||''});
 g('eProjRow').classList.toggle('eWide',isX);
 g('eCat').value=t.cat||'';g('eSub').value=t.sub||'';g('eWho').value=t.to||'';
 g('eAmt').value=t.amount||'';g('ePaid').value=t.paid||'';g('eToAmt').value=t.toAmount||'';
 g('eDate').value=String(t.date||'').slice(0,10);g('eNote').value=t.note||'';g('eNotes').value=t.notes||'';
 document.body.style.overflow='hidden';
 g('editBox').classList.add('show');
};
window.closeEditTx=function(){
 document.getElementById('editBox').classList.remove('show');
 document.body.style.overflow='';editId=null;
};
window.saveEditTx=async function(){
 var g=function(i){return document.getElementById(i)};
 var amt=parseAmount(g('eAmt').value);
 if(!amt){await showWarnMsg('اكتب المبلغ');return}
 var all=load('daftar_tx');
 var t=all.find(function(x){return x.id===editId});
 if(!t){closeEditTx();return}
 if(t.type==='exchange'){
  var toAmt=parseAmount(g('eToAmt').value);
  if(!toAmt){await showWarnMsg('اكتب المبلغ اللي طلعلك');return}
  t.toAmount=toAmt;t.toCurrency=g('eToCurr').value;t.rate=toAmt/amt;
 }
 var paid=(t.type==='masrouf'&&!t.advance)?parseAmount(g('ePaid').value):amt;
 if(paid>amt){await showWarnMsg('المدفوع أكبر من المبلغ الكامل');return}
 t.amount=amt;t.paid=paid;t.date=g('eDate').value;t.currency=g('eCurr').value;
 t.note=g('eNote').value.trim();t.notes=g('eNotes').value.trim();
 if(t.type==='masrouf'||t.type==='qabda'||t.type==='exchange'||t.type==='sup')t.projectId=g('eProj').value;
 if(t.type==='masrouf'){
  t.cat=g('eCat').value.trim();t.sub=g('eSub').value.trim();t.to=g('eWho').value.trim();
  if(t.cat){
   var T=tree();if(!T[t.cat])T[t.cat]=[];
   if(t.sub&&T[t.cat].indexOf(t.sub)===-1)T[t.cat].push(t.sub);
   localStorage.setItem('daftar_tree',JSON.stringify(T));
  }
  if(t.to){
   var ps=load('daftar_persons');
   if(ps.indexOf(t.to)===-1){ps.push(t.to);localStorage.setItem('daftar_persons',JSON.stringify(ps))}
  }
 }
 localStorage.setItem('daftar_tx',JSON.stringify(all));
 var cb=onDone;closeEditTx();
 if(cb)cb();
 await showCheck();
};
window.delTxAsk=async function(id,cb){
 if(!await askConfirm())return;
 var all=load('daftar_tx').filter(function(x){return x.id!==id});
 localStorage.setItem('daftar_tx',JSON.stringify(all));
 if(cb)cb();
 await showCheck();
};
})();