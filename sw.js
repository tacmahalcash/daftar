var CACHE='daftar-v2';
var FILES=[
'./','index.html','login.html','admin.html','box.html','currencies.html',
'debts.html','persons.html','person.html','profits.html','project.html',
'projects.html','statement.html','tree.html','workers.html',
'common.js','config.js','header.js','footer.js','guard.js','back.js','edit.js',
'manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png'
];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(FILES.map(function(f){return c.add(f).catch(function(){})}));
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var url=new URL(e.request.url);
  if(url.hostname.indexOf('supabase.co')>-1)return;
  e.respondWith(
    fetch(e.request).then(function(r){
      var copy=r.clone();
      caches.open(CACHE).then(function(c){c.put(e.request,copy)});
      return r;
    }).catch(function(){
      return caches.match(e.request,{ignoreSearch:true}).then(function(m){
        return m||caches.match('index.html');
      });
    })
  );
});