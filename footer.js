(function(){
  function build(){
    var f = document.getElementById('footer');
    if(!f) return;
    document.querySelectorAll('style[data-footer]').forEach(function(s){ s.remove(); });
    var style = document.createElement('style');
    style.setAttribute('data-footer','1');
    style.innerHTML = `
      #footer{position:fixed !important;bottom:0 !important;left:0 !important;right:0 !important;width:100% !important;height:calc(54px + env(safe-area-inset-bottom)) !important;background:#fff !important;border-top:1px solid #ddd !important;display:flex !important;z-index:99999 !important;padding:3px 2px calc(3px + env(safe-area-inset-bottom)) !important;margin:0 !important;box-sizing:border-box !important}
      #footer a{flex:1 1 0 !important;min-width:0 !important;text-align:center !important;text-decoration:none !important;color:#64748b !important;font-size:11px !important;font-weight:bold !important;display:flex !important;justify-content:center !important;align-items:center !important;background:none !important;-webkit-tap-highlight-color:transparent !important;padding:0 !important;margin:0 !important}
      #footer a .pill{display:flex !important;flex-direction:column !important;align-items:center !important;justify-content:center !important;gap:1px !important;padding:3px 2px !important;width:100% !important;border-radius:8px !important;line-height:1.2 !important;background:none !important;color:inherit !important;white-space:nowrap !important;font-size:11px !important}
      #footer a .pill svg{width:20px !important;height:20px !important;flex:none !important;stroke:#64748b !important;fill:none !important;stroke-width:2 !important}
      #footer a.active{color:#0f766e !important}
      #footer a.active .pill{background:rgba(15,118,110,0.82) !important;color:#fff !important;box-shadow:0 4px 14px rgba(15,118,110,0.45) !important}
      #footer a.active .pill svg{stroke:#fff !important}
      @media(min-width:700px){
        #footer{height:60px !important}
        #footer a{font-size:13px !important}
        #footer a .pill{flex-direction:row !important;gap:5px !important;width:auto !important;padding:6px 12px !important;font-size:13px !important}
      }
    `;
    document.head.appendChild(style);
    document.body.style.setProperty('padding-bottom','64px','important');
    var file = location.pathname.toLowerCase().split('/').pop() || 'index.html';
    if(file === '') file = 'index.html';
    var isProjects = ['projects.html','project.html'].includes(file);
    var isPersons = ['persons.html','person.html'].includes(file);
    var isWorkers = file === 'workers.html';
    var isBox = file === 'box.html';
    var isProfit = file === 'profits.html';
    var isHome = file === 'index.html';
    f.innerHTML = `
      <a href="index.html" class="${isHome?'active':''}"><span class="pill"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 L12 3 L21 11"/><path d="M5 9.5 V21 H19 V9.5"/><path d="M9.5 21 V15 H14.5 V21"/></svg>الرئيسية</span></a>
      <a href="projects.html" class="${isProjects?'active':''}"><span class="pill"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7 H10 M14 7 H15 M9 11 H10 M14 11 H15 M9 15 H10 M14 15 H15"/><path d="M10 21 V18 H14 V21"/></svg>المشاريع</span></a>
      <a href="persons.html" class="${isPersons?'active':''}"><span class="pill"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7 V5 a2 2 0 0 1 2-2 h2 a2 2 0 0 1 2 2 v2"/><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M3 12 H21"/><path d="M10 12 v3 h4 v-3"/></svg>اصحاب المهن</span></a>
      <a href="workers.html" class="${isWorkers?'active':''}"><span class="pill"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10 a6 6 0 0 1 4-5.6 V3 h4 v1.4 a6 6 0 0 1 4 5.6"/><path d="M4 10 H20"/><circle cx="12" cy="14" r="2.6"/><path d="M5 21 a7 4.5 0 0 1 14 0"/></svg>عمال اليومية</span></a>
      <a href="box.html" class="${isBox?'active':''}"><span class="pill"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7 a2 2 0 0 1 2-2 h13 a1 1 0 0 1 1 1 v2"/><path d="M3 7 V18 a2 2 0 0 0 2 2 H20 a1 1 0 0 0 1-1 V9 a1 1 0 0 0-1-1 H5 a2 2 0 0 1-2-1 Z"/><circle cx="16.5" cy="14" r="1" fill="currentColor"/></svg>الصندوق</span></a>
      <a href="profits.html" class="${isProfit?'active':''}"><span class="pill"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3 V21 H21"/><path d="M7 16 L11 11 L14 13.5 L20 6"/><path d="M15 6 H20 V11"/></svg>الأرباح</span></a>
    `;
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();