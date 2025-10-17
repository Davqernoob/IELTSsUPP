// Firebase SDK v11 (через CDN)
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyASMQVumqcUi3kDYWLEwKik9cBn4JbfiCk",
  authDomain: "support-e2718.firebaseapp.com",
  projectId: "support-e2718",
  storageBucket: "support-e2718.firebasestorage.app",
  messagingSenderId: "1064540460509",
  appId: "1:1064540460509:web:8a482c1d121df123959234",
  measurementId: "G-MCQ7E4NNM6"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const notesDiv = document.getElementById("notes");

async function loadNotes() {
  notesDiv.innerHTML = "";
  const querySnapshot = await getDocs(collection(db, "notes"));
  querySnapshot.forEach((doc) => {
    const data = doc.data();
    const note = document.createElement("div");
    note.className = "note";
    note.textContent = data.text;
    notesDiv.appendChild(note);
  });
}

sendBtn.addEventListener("click", async () => {
  const text = messageInput.value.trim();
  if (text === "") return alert("Напиши что-нибудь!");
  
  await addDoc(collection(db, "notes"), { text });
  messageInput.value = "";
  loadNotes();
});

loadNotes();
