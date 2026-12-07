// Baize Club push notifications (Firebase Cloud Messaging)
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({"apiKey": "AIzaSyDcAh2wXryEWE-cnHG5GwPCQ7ThdYtwJiA", "authDomain": "baize-club.firebaseapp.com", "projectId": "baize-club", "storageBucket": "baize-club.firebasestorage.app", "messagingSenderId": "878999546490", "appId": "1:878999546490:web:4e52ccc3220394eafee9c3"});
const messaging = firebase.messaging();
self.addEventListener('notificationclick', e => {
  const link = (e.notification.data && e.notification.data.FCM_MSG && e.notification.data.FCM_MSG.data && e.notification.data.FCM_MSG.data.link) || 'https://baizeclub.pro/';
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => { for (const c of list) if (c.url.startsWith('https://baizeclub.pro') && 'focus' in c) return c.focus(); return clients.openWindow(link); }));
});
