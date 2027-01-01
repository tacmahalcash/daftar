// header.js
var HEADER_COLOR = '#0F766E';
var ADMIN_EMAIL = 'anwar.abrash@gmail.com';
(function(){
  var css = ""
    + "body{padding-top:60px!important;padding-bottom:70px!important}"
    + "#header{position:fixed!important;top:0!important;left:0!important;right:0!important;width:100%!important;height:60px!important;z-index:9999!important}"
    + ".topBar{position:fixed!important;top:0!important;left:0!important;right:0!important;width:100%!important;height:60px!important;z-index:9999!important;background:"+HEADER_COLOR+"!important;color:#fff!important;padding:0 8px!important;display:flex!important;justify-content:space-between!important;align-items:center!important;gap:6px!important;box-sizing:border-box!important;flex-wrap:nowrap!important}"
    + ".topBar #topDate{flex:none!important;white-space:nowrap!important;font-size:14px!important}"
    + ".logoutBtn{width:38px!important;height:38px!important;min-width:38px!important;flex:none!important;background:"+HEADER_COLOR+"!important;border:none!important;cursor:pointer!important;padding:0!important;margin:0!important;border-radius:50%!important;display:flex!important;align-items:center!important;justify-content:center!important}"
    + ".logoutBtn svg{width:28px!important;height:40px!important}"
    + ".switchBtn{width:38px!important;height:38px!important;min-width:38px!important;flex:none!important;background:#fff!important;border:none!important;cursor:pointer!important;padding:0!important;margin:0!important;border-radius:50%!important;display:none!important;align-items:center!important;justify-content:center!important;font-size:20px!important}"
    + ".topBtns{display:flex!important;gap:6px!important;align-items:center!important;flex:none!important}"
    + ".userName{white-space:nowrap!important;font-size:15px!important;background:#fff!important;color:"+HEADER_COLOR+"!important;padding:5px 8px!important;border-radius:20px!important;display:flex!important;gap:6px!important;align-items:center!important;direction:ltr!important;position:relative!important;min-width:0!important;max-width:62vw!important;box-sizing:border-box!important}"
    + "#headerUserName{overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;max-width:140px!important}"
    + ".userIdBadge{background:"+HEADER_COLOR+"!important;color:#fff!important;font-size:12px!important;padding:3px 8px!important;border-radius:20px!important;font-weight:900!important;flex:none!important;white-space:nowrap!important}"
    + ".userIdBadge:empty{display:none!important}"
    + ".adminBtn{width:30px!important;height:30px!important;min-width:30px!important;flex:none!important;background:"+HEADER_COLOR+"!important;color:#fff!important;border:none!important;border-radius:50%!important;font-size:20px!important;display:flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important}"
    + ".menuBox{display:none;position:fixed!important;top:60px!important;right:8px!important;left:auto!important;background:#fff;color:#111;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,.25);width:220px;max-width:90vw;overflow:hidden;text-align:right;z-index:10001!important;direction:rtl}"
    + ".menuBox div{padding:14px 16px;border-bottom:1px solid #eee;font-size:18px;font-weight:bold;cursor:pointer}"
    + "@media(max-width:600px){.topBar #topDate{display:none!important}.userName{max-width:calc(100vw - 110px)!important}#headerUserName{max-width:90px!important}}";
  var st=document.createElement('style');st.setAttribute('data-header','1');st.textContent=css;document.head.appendChild(st);

  function sessionEmail(){
    try{
      var s=JSON.parse(localStorage.getItem('sb_session')||'null');
      return ((s&&s.user&&s.user.email)||'').trim().toLowerCase();
    }catch(e){ return ''; }
  }
  function isEmployeeHere(){
    try{
      var s=JSON.parse(localStorage.getItem('sb_session')||'null');
      return !!((s&&(s.is_employee||s.employee_name||s.employeeName||s.role==='employee'))
        ||localStorage.getItem('employeeName')
        ||localStorage.getItem('isEmployee')==='1');
    }catch(e){ return false; }
  }
  function showName(){
    var a=document.getElementById('headerUserName');
    var b=document.getElementById('headerUserId');
    if(a) a.textContent=localStorage.getItem('currentUser')||'ضيف';
    if(b){
      var f=localStorage.getItem('currentUserNumber');
      if(f){b.textContent='ID '+f;b.style.display='inline-block'}
      else{b.textContent='';b.style.display='none'}
    }
  }
  async function checkSwitch(){
    var btn=document.getElementById('switchBtn');
    if(!btn) return;
    if(isEmployeeHere()){ btn.style.setProperty('display','none','important'); return; }
    var em=sessionEmail();
    if(em){
      btn.style.setProperty('display',em===ADMIN_EMAIL?'flex':'none','important');
      if(em===ADMIN_EMAIL) localStorage.setItem('isAdminApp','1');
      else localStorage.removeItem('isAdminApp');
      return;
    }
    try{
      if(!window.supabaseClient) return;
      var res=await supabaseClient.auth.getUser();
      var user=res&&res.data?res.data.user:null;
      if(!user) return;
      var admin=(user.email||'').toLowerCase().trim()===ADMIN_EMAIL;
      btn.style.setProperty('display',admin?'flex':'none','important');
      if(admin) localStorage.setItem('isAdminApp','1');
    }catch(e){}
  }
  function build(){
    var holder=document.getElementById('header');
    if(!holder) return false;
    if(holder.getAttribute('data-built')==='1') return true;
    holder.setAttribute('data-built','1');
    holder.innerHTML='<div class="topBar"><span class="userName"><span id="headerUserName">...</span><span class="userIdBadge" id="headerUserId"></span><button id="adminLinkBtn" class="adminBtn">⋮</button></span>'
      +'<div id="menuBox" class="menuBox"><div onclick="location.href=\'currencies.html\'">العملات</div><div onclick="location.href=\'tree.html\'">شجرة المصاريف</div><div onclick="location.href=\'workers.html\'">الموظفين</div><div onclick="daftarBackupsMenu()">استعادة النسخة الاحتياطية</div><div onclick="location.href=\'../hawala/reset-password.html\'">تغيير كلمة السر</div><div onclick="location.href=\'admin.html?app=daftar\'">حزمة الاشتراك</div></div>'
      +'<span id="topDate"></span>'
      +'<span class="topBtns"><button id="switchBtn" class="switchBtn" title="الحوالات" style="display:none" onclick="location.href=\'../hawala/index.html\'"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0F766E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 8.5A8.5 8.5 0 0 0 5.6 5.6L4 7"/><path d="M4 3v4h4"/><path d="M4 15.5A8.5 8.5 0 0 0 18.4 18.4L20 17"/><path d="M20 21v-4h-4"/><text x="12" y="15.5" text-anchor="middle" font-size="9" font-weight="900" fill="#0F766E" stroke="none">$</text></svg></button>'
      +'<button class="logoutBtn" onclick="logout()"><svg viewBox="0 0 24 24" fill="none" stroke-linecap="round"><path d="M12 2.5 L12 9.5" stroke="#1e293b" stroke-width="2.6"/><path d="M18.2 6.2 A8 8 0 1 1 5.8 6.2" stroke="#dc2626" stroke-width="2.6"/></svg></button></span></div>';
    showName();
    checkSwitch();
    [600,1500,3000,5000].forEach(function(ms){ setTimeout(checkSwitch,ms); });
    setInterval(checkSwitch,2000);
    var d=new Date(),td=document.getElementById('topDate');
    if(td) td.innerText=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    var mb=document.getElementById('adminLinkBtn'),mbox=document.getElementById('menuBox');
    mb.onclick=function(e){e.stopPropagation();mbox.style.display=mbox.style.display==='block'?'none':'block'};
    document.addEventListener('click',function(){mbox.style.display='none'});
    mbox.onclick=function(e){e.stopPropagation()};
    return true;
  }
  function tryBuild(n){if(build())return;if(n<5)setTimeout(function(){tryBuild(n+1)},300)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){tryBuild(0)});
  else tryBuild(0);
  window.addEventListener('load',function(){tryBuild(0)});
})();
// ===== قائمة استعادة النسخة الاحتياطية والاسترجاع =====
function daftarBackupsMenu(){
  var mbox=document.getElementById('menuBox');
  if(mbox)mbox.style.display='none';
  if(window.__daftarOffline){if(window.showWarnMsg)showWarnMsg('غير متصل بالنت');return}
  if(!window.daftarListBackups){if(window.showWarnMsg)showWarnMsg('استنى شوي وحاول مرة تانية');return}
  daftarListBackups().then(function(days){
    var old=document.getElementById('backupBox');
    if(old)old.remove();
    var d=document.createElement('div');
    d.id='backupBox';
    d.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.6);z-index:1000002;display:flex;align-items:center;justify-content:center;padding:18px;direction:rtl';
    var rows=days.length?days.map(function(day){
      return '<div data-day="'+day+'" style="padding:14px 16px;border-bottom:1px solid #eee;font-size:18px;font-weight:bold;cursor:pointer;display:flex;justify-content:space-between"><span>نسخة '+day+'</span><span>↩️</span></div>';
    }).join(''):'<div style="padding:20px;font-size:17px;font-weight:bold;color:#475569;text-align:center">ما في نسخ محفوظة بعد</div>';
    d.innerHTML='<div style="background:#fff;border-radius:16px;max-width:420px;width:100%;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.35)">'
      +'<div style="background:'+HEADER_COLOR+';color:#fff;padding:16px;font-size:20px;font-weight:900;text-align:center">استعادة النسخة الاحتياطية</div>'
      +'<div style="padding:10px 16px;font-size:15px;font-weight:700;color:#475569;text-align:center">اضغط عالتاريخ مشان ترجع لنسخة هاليوم</div>'
      +rows
      +'<button id="backupClose" style="width:100%;padding:14px;border:0;background:#e2e8f0;color:#111;font-size:18px;font-weight:900;cursor:pointer;font-family:system-ui">إغلاق</button>'
      +'</div>';
    document.body.appendChild(d);
    document.getElementById('backupClose').onclick=function(){d.remove()};
    d.onclick=function(e){if(e.target===d)d.remove()};
    d.querySelectorAll('[data-day]').forEach(function(row){
      row.onclick=function(){
        var day=row.getAttribute('data-day');
        d.remove();
        var go=function(){
          daftarRestoreBackup(day).then(function(ok){
            if(ok){if(window.showWarnMsg)showWarnMsg('عم يسترجع نسخة '+day)}
            else if(window.showWarnMsg)showWarnMsg('ما زبط الاسترجاع، حاول مرة تانية');
          });
        };
        if(window.askConfirm)askConfirm().then(function(yes){if(yes)go()});
        else if(confirm('ترجع لنسخة '+day+'؟'))go();
      };
    });
  });
}
function logout(){
  try{localStorage.setItem('justLoggedOut','1')}catch(e){}
  try{sessionStorage.clear();localStorage.removeItem('appStarted');localStorage.removeItem('currentUser');localStorage.removeItem('currentUserNumber');localStorage.removeItem('isAdminApp')}catch(e){}
  if(window.supabaseClient){ supabaseClient.auth.signOut().finally(function(){ location.replace('login.html'); }); }
  else location.replace('login.html');
}