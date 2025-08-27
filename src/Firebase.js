// firebase.js
import { initializeApp } from "firebase/app";
import { getMessaging, getToken, isSupported } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyCGWMqLizY7xcBrR2bzHZEDLqyIQL94CrA",
  authDomain: "salesandexpenses-8d9f3.firebaseapp.com",
  projectId: "salesandexpenses-8d9f3",
  storageBucket: "salesandexpenses-8d9f3.firebasestorage.app",
  messagingSenderId: "297569714939",
  appId: "1:297569714939:web:7a43429f8e27868d49e65e",
  measurementId: "G-CQS2NZRLTB"
};

const firebaseApp = initializeApp(firebaseConfig);

let messaging = null;

export const generateFCMToken = async () => {
  const supported = await isSupported();

  if (!supported) {
    console.warn("Firebase Messaging is not supported in this browser.");
    return null;
  }

  try {
    messaging = getMessaging(firebaseApp);

    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      console.warn("Notification permission not granted.");
      return null;
    }

    const currentToken = await getToken(messaging, {
      vapidKey: "BCMYarhBILDxrh_K0LIo7kJxHHdjjRDCeZ9EQ14CsRzrc-tE5u8o2B5x1eIRHoyVkIAdZ5OlBV161p_KK_Xa9oQ",
    });

    if (currentToken) {
      console.log("FCM Token:", currentToken);
      return currentToken;
    } else {
      console.warn("No registration token available.");
      return null;
    }
  } catch (error) {
    console.error("Error generating FCM token:", error);
    return null;
  }
};
