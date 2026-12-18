import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
document.querySelector("#menuToggle")?.addEventListener("click", () => document.querySelector("#nav")?.classList.toggle("open"));

const form = document.querySelector("#admissionForm");
if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.querySelector("#formStatus");
    const button = document.querySelector("#submitBtn");
    if (firebaseConfig.apiKey === "PASTE_API_KEY_HERE" || firebaseConfig.projectId === "PASTE_PROJECT_ID") {
      status.textContent = "The website is ready, but Firebase configuration has not been added yet.";
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    data.status = "pending";
    data.createdAt = serverTimestamp();
    button.disabled = true; status.textContent = "Submitting...";
    try {
      const app = initializeApp(firebaseConfig);
      const db = getFirestore(app);
      await addDoc(collection(db, "admissionApplications"), data);
      form.reset(); status.textContent = "Your application has been submitted successfully. Thank you.";
    } catch (error) {
      console.error(error);
      status.textContent = "Submission failed. Please check your internet connection or contact the school.";
    } finally { button.disabled = false; }
  });
}