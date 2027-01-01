// فك التغليف المزدوج عن بيانات الدفتر
(function(){
  for(var i=0;i<localStorage.length;i++){
    var k=localStorage.key(i);
    if(!k||(k.indexOf('daftar_')!==0&&k!=='my_currencies'))continue;
    var v=localStorage.getItem(k),p;
    try{p=JSON.parse(v)}catch(e){continue}
    var changed=false;
    while(typeof p==='string'){
      try{p=JSON.parse(p);changed=true}catch(e){break}
    }
    if(changed)localStorage.setItem(k,JSON.stringify(p));
  }
})();
// common.js - إشارات الحوالات
function _get(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function _set(k,v){localStorage.setItem(k,JSON.stringify(v))}
function todayStr(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
// الأرقام بكسورها: 10.7 بتضل 10.7 ، و 10,7 كمان 10.7 ، لحد منزلتين
function parseAmount(v){
 if(v==null||v==='')return 0;
 var s=String(v).trim(),ar='٠١٢٣٤٥٦٧٨٩',o='';
 for(var i=0;i<s.length;i++){var ai=ar.indexOf(s[i]);o+=ai>=0?ai:s[i]}
 o=o.replace(/٫/g,'.').replace(/\s/g,'');
 if(o.indexOf('.')===-1&&(o.match(/,/g)||[]).length===1)o=o.replace(',','.');
 o=o.replace(/,/g,'').replace(/،/g,'');
 var n=Number(o);
 return isNaN(n)?0:Math.round(n*100)/100;
}
function fmtAmount(n){return Number(n||0).toLocaleString('en-US',{minimumFractionDigits:0,maximumFractionDigits:2})}
function sbNormCurr(c){if(!Array.isArray(c))return null;var o=[];c.forEach(function(x){if(typeof x==='string'){if(x)o.push({name:x,code:x})}else if(x&&(x.code||x.symbol||x.id)){var cd=x.code||x.symbol||x.id;o.push({name:x.name||x.label||cd,code:cd})}});return o.length?o:null}
function getMyCurrencies(){return sbNormCurr(_get('my_currencies',null))||[{name:'دولار أمريكي',code:'USD'},{name:'ليرة سورية',code:'SYP'},{name:'ليرة تركية',code:'TRY'}]}
function fillCurrencySelect(sel){if(!sel)return;var old=sel.value;sel.innerHTML=getMyCurrencies().map(function(c){return '<option value="'+c.code+'">'+c.name+' - '+c.code+'</option>'}).join('');if(old)sel.value=old}
(function(){var st=document.createElement('style');st.textContent='.commonOverlay{position:fixed;inset:0;background:transparent!important;display:none;align-items:center;justify-content:center;flex-direction:column;gap:16px;z-index:50000}.commonOverlay.show{display:flex}.commonBox{background:transparent!important;box-shadow:none!important;width:180px;height:180px;display:flex;align-items:center;justify-content:center;flex-direction:column;transform:scale(.5);opacity:0;transition:all .25s ease}.commonOverlay.show .commonBox{transform:scale(1);opacity:1}.commonCircle{stroke-width:6;fill:none;stroke-dasharray:290;stroke-dashoffset:290;stroke-linecap:round}.commonLine,.commonLine2{stroke-width:10;fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:80;stroke-dashoffset:80}.commonOverlay.show .commonCircle{animation:commonDrawCircle .6s ease forwards}.commonOverlay.show .commonLine{animation:commonDrawCheck .4s .5s ease forwards}.commonOverlay.show .commonLine2{animation:commonDrawCheck .4s .75s ease forwards}@keyframes commonDrawCircle{to{stroke-dashoffset:0}}@keyframes commonDrawCheck{to{stroke-dashoffset:0}}#commonConfirmBtns{display:none;gap:14px}#commonConfirmBtns button{width:64px;height:64px;border-radius:50%;font-size:28px;padding:0;display:flex;align-items:center;justify-content:center;border:none;cursor:pointer}#commonConfirmYes{background:#16a34a!important;color:#fff!important}#commonConfirmNo{background:#e2e8f0!important;color:#333!important}body.daftarOffline button{opacity:.45!important;pointer-events:none!important}body.daftarOffline button.iconWrap,body.daftarOffline #footer button,body.daftarOffline .clearSearch{opacity:1!important;pointer-events:auto!important}';document.head.appendChild(st);
function addOverlay(){if(!document.getElementById('commonOverlay'))document.body.insertAdjacentHTML('beforeend','<div id="commonOverlay" class="commonOverlay"><div class="commonBox" id="commonBoxContent"></div><div id="commonConfirmBtns"><button id="commonConfirmYes">✓</button><button id="commonConfirmNo">✕</button></div></div>')}
if(document.body)addOverlay();else document.addEventListener('DOMContentLoaded',addOverlay);
})();
function buildCommonSvg(type){var color=type==='error'?'#dc2626':type==='warning'?'#f59e0b':'#16a34a',inner=type==='error'?'<path class="commonLine" d="M35 35 L65 65" stroke="'+color+'"/><path class="commonLine2" d="M65 35 L35 65" stroke="'+color+'"/>':type==='warning'?'<path class="commonLine" d="M50 32 L50 58" stroke="'+color+'"/><path class="commonLine2" d="M50 68 L50 70" stroke="'+color+'"/>':'<path class="commonLine" d="M30 52 L45 66 L72 34" stroke="'+color+'"/>';return '<svg width="180" height="180" viewBox="0 0 100 100"><circle class="commonCircle" cx="50" cy="50" r="46" stroke="'+color+'"/>'+inner+'</svg>'}
function showCheck(){return new Promise(function(res){var o=document.getElementById('commonOverlay');if(!o)return res(true);var b=document.getElementById('commonBoxContent');document.getElementById('commonConfirmBtns').style.display='none';b.style.cssText='';o.classList.remove('show');void o.offsetWidth;b.innerHTML=buildCommonSvg('success');o.classList.add('show');setTimeout(function(){o.classList.remove('show');res(true)},1300);o.onclick=function(e){if(e.target===o){o.classList.remove('show');o.onclick=null;res(true)}}})}
function showSuccess(){return showCheck()}
function askConfirm(){return new Promise(function(res){var o=document.getElementById('commonOverlay'),b=document.getElementById('commonBoxContent'),btns=document.getElementById('commonConfirmBtns'),yes=document.getElementById('commonConfirmYes'),no=document.getElementById('commonConfirmNo');b.style.cssText='';o.classList.remove('show');void o.offsetWidth;b.innerHTML=buildCommonSvg('warning');btns.style.display='flex';o.classList.add('show');var done=function(v){o.classList.remove('show');btns.style.display='none';yes.onclick=no.onclick=o.onclick=null;res(v)};yes.onclick=function(){done(true)};no.onclick=function(){done(false)};o.onclick=function(e){if(e.target===o)done(false)}})}
function showWarnMsg(msg){return new Promise(function(res){var o=document.getElementById('commonOverlay');if(!o){alert(msg);return res(true)}var b=document.getElementById('commonBoxContent');document.getElementById('commonConfirmBtns').style.display='none';o.classList.remove('show');void o.offsetWidth;b.style.cssText='width:auto;height:auto;min-width:260px;max-width:90vw;background:#fff!important;border-radius:16px;padding:16px 20px;box-shadow:0 10px 30px rgba(0,0,0,.25);display:flex;align-items:center;gap:12px;transform:scale(.9);opacity:1';b.innerHTML='<div style="width:48px;height:48px;min-width:48px;border-radius:50%;background:#fef3c7;display:flex;align-items:center;justify-content:center;font-size:26px">⚠️</div><div style="font-size:18px;font-weight:800;color:#111;line-height:1.4;text-align:right">'+msg+'</div>';o.classList.add('show');o.style.background='rgba(0,0,0,.25)';var close=function(){o.classList.remove('show');o.style.background='transparent';b.style.cssText='';o.onclick=null;res(true)};setTimeout(close,1800);o.onclick=function(e){if(e.target===o)close()}})}
window.showWarnMsg=showWarnMsg;
// العرض بكسور لحد منزلتين بكل الصفحات، بدون تقريب لعدد صحيح
(function(){var _orig=Number.prototype.toLocaleString;Number.prototype.toLocaleString=function(locales,options){
 if(!options)options={minimumFractionDigits:0,maximumFractionDigits:2};
 else if(options.maximumFractionDigits===undefined)options.maximumFractionDigits=2;
 return _orig.call(this,'en-US',options);
}})();

// ===== قفل اشتراك الدفتر =====
(function(){
  var page=location.pathname.split('/').pop().toLowerCase();
  if(page==='login.html'||page==='admin.html')return;
  function lock(msg,btnText,url){
    function show(){
      if(document.getElementById('daftarLock'))return;
      var d=document.createElement('div');
      d.id='daftarLock';
      d.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.72);z-index:999999;display:flex;align-items:center;justify-content:center;padding:18px;direction:rtl';
      d.innerHTML='<div style="background:#fff;border-radius:18px;padding:26px 22px;max-width:420px;width:100%;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.35)">'
        +'<div style="font-size:64px;line-height:1.2">🔒</div>'
        +'<div style="font-size:23px;font-weight:900;color:#0f172a;margin:8px 0">الدفتر مقفل</div>'
        +'<div style="font-size:17px;font-weight:700;color:#475569;line-height:1.6">'+msg+'</div>'
        +'<button id="daftarLockBtn" style="width:100%;margin-top:18px;padding:14px;border:0;border-radius:12px;background:#0f766e;color:#fff;font-size:19px;font-weight:900;cursor:pointer;font-family:system-ui">'+btnText+'</button>'
        +'</div>';
      document.body.appendChild(d);
      document.getElementById('daftarLockBtn').onclick=function(){location.href=url};
    }
    if(document.body)show();else document.addEventListener('DOMContentLoaded',show);
  }
  function check(){
    try{
      var client=window.supabase.createClient('https://epiyxiedashqzpltaklc.supabase.co','sb_publishable_H0LgEOQNnPSnVyZaz3PqFA_VXSj4ouQ');
      client.auth.getUser().then(function(res){
        var user=res&&res.data?res.data.user:null;
        if(!user){lock('سجل دخول أولاً مشان تستعمل الدفتر','تسجيل الدخول','login.html');return}
        if((user.email||'').toLowerCase().trim()==='anwar.abrash@gmail.com')return;
        client.from('app_users').insert({user_id:user.id,app:'daftar'}).then(function(){},function(){});
        fetch('https://ipapi.co/json/').then(function(r){return r.json()}).then(function(d){
  if(d&&d.city)client.from('app_users').update({last_country:(d.country_name||'')+' | '+(d.region||'')+' | '+(d.org||''),last_city:d.city||'',last_ip:d.ip||'',last_seen_at:new Date().toISOString()}).eq('user_id',user.id).eq('app','daftar').then(function(){},function(){});
}).catch(function(){});
        client.from('subscriptions').select('*').eq('user_id',user.id).eq('app','daftar').order('created_at',{ascending:false}).limit(1).maybeSingle().then(function(r){
          var s=null;if(r)s=r.data;
          var ok=!!s&&s.status==='active'&&!(s.plan&&String(s.plan).indexOf('lifetime')===-1&&s.end_date&&s.end_date<new Date().toISOString().substring(0,10));
          if(!ok)lock('اشتراكك بالدفتر مو مفعّل أو منتهي. اشترك مشان تشتغل الأزرار والمشاريع','اشترك هلا','admin.html?app=daftar');
        },function(){lock('اشتراكك بالدفتر مو مفعّل أو منتهي. اشترك مشان تشتغل الأزرار والمشاريع','اشترك هلا','admin.html?app=daftar')});
      },function(){lock('سجل دخول أولاً مشان تستعمل الدفتر','تسجيل الدخول','login.html')});
    }catch(e){lock('اشتراكك بالدفتر مو مفعّل أو منتهي. اشترك مشان تشتغل الأزرار والمشاريع','اشترك هلا','admin.html?app=daftar')}
  }
  if(window.supabase&&window.supabase.createClient){check()}
  else{
    var sc=document.createElement('script');
    sc.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    sc.onload=check;
    sc.onerror=function(){lock('اشتراكك بالدفتر مو مفعّل أو منتهي. اشترك مشان تشتغل الأزرار والمشاريع','اشترك هلا','admin.html?app=daftar')};
    document.head.appendChild(sc);
  }
})();
// ===== مزامنة الدفتر + جهاز واحد =====
(function(){
  var page=location.pathname.split('/').pop().toLowerCase();
  if(page==='login.html'||page==='admin.html')return;
  var deviceId=localStorage.getItem('device_id');
  if(!deviceId){deviceId='d'+Date.now()+'-'+Math.random().toString(36).slice(2,10);localStorage.setItem('device_id',deviceId)}
  var client=null,user=null,started=false,pushing=false,pushAgain=false;
  function isSyncKey(k){return k&&(k.indexOf('daftar_')===0||k==='my_currencies')}
  function dirty(){try{return JSON.parse(localStorage.getItem('__daftar_dirty')||'[]')}catch(e){return[]}}
  function setDirty(a){localStorage.setItem('__daftar_dirty',JSON.stringify(a))}
  var origSet=localStorage.setItem.bind(localStorage);
  localStorage.setItem=function(k,v){
    if(isSyncKey(k)&&window.__daftarOffline){
      if(window.showWarnMsg)window.showWarnMsg('غير متصل بالنت، ما انحفظ شي');
      throw new Error('offline');
    }
    origSet(k,v);
    if(isSyncKey(k)){
      var d=dirty();if(d.indexOf(k)===-1){d.push(k);setDirty(d)}
      setTimeout(push,800);
    }
  };
  function lockDevice(){
    function show(){
      if(document.getElementById('deviceLock'))return;
      var d=document.createElement('div');
      d.id='deviceLock';
      d.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.85);z-index:1000000;display:flex;align-items:center;justify-content:center;padding:18px;direction:rtl';
      d.innerHTML='<div style="background:#fff;border-radius:18px;padding:26px 22px;max-width:420px;width:100%;text-align:center"><div style="font-size:64px">📱</div><div style="font-size:23px;font-weight:900;margin:8px 0">الحساب مفتوح بجهاز تاني</div><div style="font-size:17px;font-weight:700;color:#475569;line-height:1.6">ما بيشتغل الحساب بجهازين بنفس الوقت. سكّر البرنامج من الجهاز الأول واستنى شوي.</div><button onclick="location.reload()" style="width:100%;margin-top:18px;padding:14px;border:0;border-radius:12px;background:#0f766e;color:#fff;font-size:19px;font-weight:900;font-family:system-ui">حاول مرة تانية</button></div>';
      document.body.appendChild(d);
    }
    if(document.body)show();else document.addEventListener('DOMContentLoaded',show);
  }
  function heartbeat(){
    if(!client||!user)return;
    if((user.email||'').toLowerCase().trim()==='anwar.abrash@gmail.com')return;
    client.from('active_sessions').select('*').eq('user_id',user.id).maybeSingle().then(function(r){
      var s=r&&r.data;
      var fresh=s&&(Date.now()-new Date(s.last_seen).getTime()<20000);
      if(fresh&&s.device_id!==deviceId){lockDevice();return}
      client.from('active_sessions').upsert({user_id:user.id,device_id:deviceId,last_seen:new Date().toISOString()}).then(function(){},function(){});
    },function(){});
  }
  function push(){
    if(!client||!user||!navigator.onLine)return;
    if(pushing){pushAgain=true;return}
    var d=dirty();if(!d.length)return;
    pushing=true;
    var snapshot={};
    var rows=d.map(function(k){
      snapshot[k]=localStorage.getItem(k);
      var v;try{v=JSON.parse(snapshot[k]||'null')}catch(e){v=snapshot[k]}
      while(typeof v==='string'){try{v=JSON.parse(v)}catch(e){break}}
      return {user_id:user.id,app:'daftar',key:k,value:v,updated_at:new Date().toISOString()};
    });
    client.from('app_data').upsert(rows).then(function(r){
      pushing=false;
      if(!r||!r['err'+'or']){
        var left=dirty().filter(function(k){return localStorage.getItem(k)!==snapshot[k]});
        setDirty(left);
        if(left.length||pushAgain){pushAgain=false;setTimeout(push,300)}
      }else if(pushAgain){pushAgain=false;setTimeout(push,3000)}
    },function(){pushing=false;if(pushAgain){pushAgain=false;setTimeout(push,3000)}});
  }
  function pull(){
    if(!client||!user)return;
    if(dirty().length||pushing){push();return}
    client.from('app_data').select('key,value').eq('user_id',user.id).eq('app','daftar').then(function(r){
      if(dirty().length||pushing){push();return}
      var rows=(r&&r.data)||[];
      if(!rows.length){
        var keys=[];
        for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(isSyncKey(k))keys.push(k)}
        if(keys.length){setDirty(keys);push()}
        return;
      }
      var changed=false;
      rows.forEach(function(row){
        if(dirty().indexOf(row.key)>-1)return;
        var val=row.value;
        while(typeof val==='string'){try{val=JSON.parse(val)}catch(e){break}}
        var v=JSON.stringify(val);
        if(localStorage.getItem(row.key)!==v){origSet(row.key,v);changed=true}
      });
      if(changed)location.reload();
    },function(){});
  }
  function start(){
    if(started)return;started=true;
    client=window.supabase.createClient('https://epiyxiedashqzpltaklc.supabase.co','sb_publishable_H0LgEOQNnPSnVyZaz3PqFA_VXSj4ouQ');
    client.auth.getUser().then(function(res){
      user=res&&res.data?res.data.user:null;
      if(!user)return;
      var owner=localStorage.getItem('__daftar_owner');
      if(owner&&owner!==user.id){
        var remove=[];
        for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(isSyncKey(k))remove.push(k)}
        remove.forEach(function(k){localStorage.removeItem(k)});
        setDirty([]);
        sessionStorage.removeItem('daftar_pulled');
      }
      localStorage.setItem('__daftar_owner',user.id);
      heartbeat();pull();push();
      setInterval(heartbeat,8000);
      setInterval(push,15000);
      window.addEventListener('online',function(){heartbeat();push();pull()});
    },function(){});
  }
  if(window.supabase&&window.supabase.createClient)start();
  else{
    var sc=document.createElement('script');
    sc.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    sc.onload=start;
    document.head.appendChild(sc);
  }
})();
// ===== تشغيل الأوفلاين =====
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('sw.js').then(function(){},function(){});
}
// ===== إشارة عدم الاتصال: تصفح مسموح، أزرار مسكرة =====
(function(){
  var checking=false;
  window.__daftarOffline=!navigator.onLine;
  function pill(){
    var b=document.getElementById('offlinePill');
    if(b)return b;
    b=document.createElement('div');
    b.id='offlinePill';
    b.style.cssText='position:fixed;bottom:76px;left:50%;transform:translateX(-50%);z-index:1000001;direction:rtl;display:none;padding:8px 18px;border-radius:20px;font-family:system-ui;font-size:15px;font-weight:900;color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.3);pointer-events:none;white-space:nowrap';
    function add(){document.body.appendChild(b)}
    if(document.body)add();else document.addEventListener('DOMContentLoaded',add);
    return b;
  }
  function setOffline(off){
    var was=window.__daftarOffline;
    window.__daftarOffline=off;
    function apply(){
      if(document.body)document.body.classList.toggle('daftarOffline',off);
    }
    if(document.body)apply();else document.addEventListener('DOMContentLoaded',apply);
    var b=pill();
    if(off){
      b.style.background='#dc2626';
      b.textContent='📵 غير متصل بالنت';
      b.style.display='block';
    }else if(was){
      b.style.background='#16a34a';
      b.textContent='✅ رجع الاتصال';
      b.style.display='block';
      setTimeout(function(){if(!window.__daftarOffline)b.style.display='none'},2500);
    }
  }
  function ping(){
    if(checking)return;
    if(!navigator.onLine){setOffline(true);return}
    checking=true;
    var ctrl=('AbortController' in window)?new AbortController():null;
    var timer=ctrl?setTimeout(function(){ctrl.abort()},4000):null;
    fetch('https://epiyxiedashqzpltaklc.supabase.co/rest/v1/',{
      headers:{apikey:'sb_publishable_H0LgEOQNnPSnVyZaz3PqFA_VXSj4ouQ'},
      cache:'no-store',
      signal:ctrl?ctrl.signal:undefined
    }).then(function(){
      checking=false;if(timer)clearTimeout(timer);
      setOffline(false);
    },function(){
      checking=false;if(timer)clearTimeout(timer);
      setOffline(true);
    });
  }
  window.addEventListener('offline',function(){setOffline(true)});
  window.addEventListener('online',ping);
  if(window.__daftarOffline)setOffline(true);
  ping();
  setInterval(ping,10000);
})();
// ===== نسخة احتياطية تلقائية، محاولة كل ٥ دقايق وتجديد كل ساعة، آخر ٧ أيام =====
(function(){
  var page=location.pathname.split('/').pop().toLowerCase();
  if(page==='login.html'||page==='admin.html')return;
  var client=null,user=null;
  function snapshot(){
    var data={},count=0,size=0;
    for(var i=0;i<localStorage.length;i++){
      var k=localStorage.key(i);
      if(!k||(k.indexOf('daftar_')!==0&&k!=='my_currencies'))continue;
      var v=localStorage.getItem(k);
      if(v==null||v===''||v==='[]'||v==='{}'||v==='null')continue;
      try{data[k]=JSON.parse(v)}catch(e){data[k]=v}
      count++;size+=v.length;
    }
    if(!count||size<=20)return null;
    return data;
  }
  function backup(){
    if(!client||!user||window.__daftarOffline||!navigator.onLine)return;
    var last=Number(localStorage.getItem('__daftar_backup_at')||0);
    if(Date.now()-last<60*60*1000)return;
    var data=snapshot();
    if(!data)return;
    var today=todayStr();
    var row={user_id:user.id,app:'daftar_backup',key:today};
    row.value={date:today};
    row.value.data=data;
    row['updated_at']=new Date().toISOString();
    client.from('app_data').upsert(row).then(function(r){
      if(r&&r['err'+'or'])return;
      localStorage.setItem('__daftar_backup_at',String(Date.now()));
      localStorage.setItem('__daftar_backup_day',today);
      var cut=new Date();cut.setDate(cut.getDate()-7);
      var cutStr=cut.getFullYear()+'-'+String(cut.getMonth()+1).padStart(2,'0')+'-'+String(cut.getDate()).padStart(2,'0');
      client.from('app_data').delete().eq('user_id',user.id).eq('app','daftar_backup').lt('key',cutStr).then(function(){},function(){});
    },function(){});
  }
  window.daftarListBackups=function(){
    return new Promise(function(res){
      if(!client||!user)return res([]);
      client.from('app_data').select('key').eq('user_id',user.id).eq('app','daftar_backup').order('key',{ascending:false}).then(function(r){
        res(((r&&r.data)||[]).map(function(x){return x.key}));
      },function(){res([])});
    });
  };
  window.daftarRestoreBackup=function(day){
    return new Promise(function(res){
      if(!client||!user||window.__daftarOffline)return res(false);
      client.from('app_data').select('value').eq('user_id',user.id).eq('app','daftar_backup').eq('key',day).maybeSingle().then(function(r){
        var data=null;
        if(r&&r.data&&r.data.value)data=r.data.value.data;
        if(!data||!Object.keys(data).length)return res(false);
        Object.keys(data).forEach(function(k){
          localStorage.setItem(k,JSON.stringify(data[k]));
        });
        setTimeout(function(){location.reload()},3000);
        res(true);
      },function(){res(false)});
    });
  };
  function start(){
    client=window.supabase.createClient('https://epiyxiedashqzpltaklc.supabase.co','sb_publishable_H0LgEOQNnPSnVyZaz3PqFA_VXSj4ouQ');
    client.auth.getUser().then(function(res){
      user=res&&res.data?res.data.user:null;
      if(!user)return;
      setTimeout(backup,6000);
      setInterval(backup,5*60*1000);
      window.addEventListener('online',function(){setTimeout(backup,3000)});
    },function(){});
  }
  if(window.supabase&&window.supabase.createClient)start();
  else{
    var sc=document.createElement('script');
    sc.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    sc.onload=start;
    document.head.appendChild(sc);
  }
})();