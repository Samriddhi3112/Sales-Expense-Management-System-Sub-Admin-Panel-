importScripts(
  "https://www.gstatic.com/firebasejs/10.3.1/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.3.1/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyCGWMqLizY7xcBrR2bzHZEDLqyIQL94CrA",
  authDomain: "salesandexpenses-8d9f3.firebaseapp.com",
  projectId: "salesandexpenses-8d9f3",
  storageBucket: "salesandexpenses-8d9f3.firebasestorage.app",
  messagingSenderId: "297569714939",
  appId: "1:297569714939:web:7a43429f8e27868d49e65e",
  measurementId: "G-CQS2NZRLTB",
});

const messaging = firebase.messaging();

// Listen to push events directly to control duplicate notifications
self.addEventListener("push", async function (event) {
  const payload = event.data ? event.data.json() : {};
  const data = payload.data || {};

  // Check if any client window is visible (app in foreground)
  const clientList = await clients.matchAll({
    type: "window",
    includeUncontrolled: true,
  });
  const isClientVisible = clientList.some(
    (client) => client.visibilityState === "visible"
  );

  if (isClientVisible) {
    console.log("[Service Worker] App in foreground - skipping notification");
    return;
  }

  const notificationTitle = "🔔 ARTIXIO";
  const notificationOptions = {
    body: data.body || "",
    icon: "/images/Logo.png",
    badge: "/images/Logo.png",
    image: (payload.notification && payload.notification.image) || undefined,
    vibrate: [200, 100, 200],
    requireInteraction: true,
    data: {
      url: data.url || "http://15.206.16.230/Sales_Expenses/",
      payload: data,
    },
    // actions: [
    //   {
    //     action: 'open_app',
    //     title: 'Open App',
    //     icon: '/images/Logo.png'
    //   },
    //   {
    //     action: 'dismiss',
    //     title: 'Dismiss',
    //     icon: '/images/Logo.png'
    //   }
    // ],
    // data: {
    //   url: (payload.data && payload.data.url) || 'http://15.206.16.230/Sales_Expenses/',
    //   payload,
    // },
  };

  event.waitUntil(
    self.registration.showNotification(notificationTitle, notificationOptions)
  );
});

// Notification click handler
self.addEventListener("notificationclick", function (event) {
  event.notification.close();

  const { url } = event.notification.data || {};

  event.waitUntil(
    clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          if (client.url === url && "focus" in client) {
            return client.focus();
          }
        }
        if (clients.openWindow) {
          return clients.openWindow(url);
        }
      })
  );
});
