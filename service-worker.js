// Ја брише старата зачувана верзија и се исклучува, за сите да ја гледаат новата апликација.
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.map(function(c){return caches.delete(c)}))}).then(function(){return self.registration.unregister()}).then(function(){return self.clients.matchAll()}).then(function(cl){cl.forEach(function(c){c.navigate(c.url)})}))});
