 // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyCLE7Kf764QuD90vFpcR4iaST2xgCCraHo",
    authDomain: "handeni-open-secondary-school.firebaseapp.com",
    projectId: "handeni-open-secondary-school",
    storageBucket: "handeni-open-secondary-school.firebasestorage.app",
    messagingSenderId: "760978915760",
    appId: "1:760978915760:web:8b838169f563449e719675",
    measurementId: "G-NTRGMW0SFT"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
