import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const loginPanel=document.querySelector("#loginPanel"), dashboard=document.querySelector("#dashboard");
const loginStatus=document.querySelector("#loginStatus"), body=document.querySelector("#applicationsBody");
let auth, db;
const configured=firebaseConfig.apiKey!=="PASTE_API_KEY_HERE" && firebaseConfig.projectId!=="PASTE_PROJECT_ID";
if(!configured) loginStatus.textContent="Add your Firebase Web App configuration in firebase-config.js first.";
else {
 const app=initializeApp(firebaseConfig); auth=getAuth(app); db=getFirestore(app);
 onAuthStateChanged(auth,user=>{loginPanel.classList.toggle("hidden",!!user);dashboard.classList.toggle("hidden",!user);if(user)loadApplications();});
}
document.querySelector("#loginBtn").addEventListener("click",async()=>{
 if(!configured)return;
 loginStatus.textContent="Signing in...";
 try{await signInWithEmailAndPassword(auth,document.querySelector("#email").value,document.querySelector("#password").value);loginStatus.textContent="";}
 catch(e){loginStatus.textContent="Sign-in failed. Check your email and password.";console.error(e);}
});
document.querySelector("#logoutBtn").addEventListener("click",()=>signOut(auth));
async function loadApplications(){
 const label=document.querySelector("#countLabel"), status=document.querySelector("#dashboardStatus");
 label.textContent="Loading...";body.replaceChildren();
 try{
  const snap=await getDocs(query(collection(db,"admissionApplications"),orderBy("createdAt","desc")));
  label.textContent=`${snap.size} application(s)`;
  snap.forEach(doc=>{
   const d=doc.data(),tr=document.createElement("tr");
   const values=[d.fullName,d.phone,d.residence,d.classApplying,d.previousSchool,d.message,d.status,d.createdAt?.toDate?.().toLocaleString()||"—"];
   values.forEach((v,i)=>{const td=document.createElement("td");td.textContent=v||"—";if(i===6){const span=document.createElement("span");span.className="pill";span.textContent=v||"pending";td.replaceChildren(span);}tr.appendChild(td);});
   body.appendChild(tr);
  });
  status.textContent="";
 }catch(e){status.textContent="Could not load applications. Check Firestore security rules and administrator access.";console.error(e);}
}