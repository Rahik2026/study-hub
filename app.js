import {
  auth,
  db,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  collection,
  addDoc,
  getDocs
} from "./firebase.js";

// AUTH
window.signup = async () => {
  const email = emailEl().value;
  const pass = passEl().value;
  await createUserWithEmailAndPassword(auth, email, pass);
  enterApp();
};

window.login = async () => {
  const email = emailEl().value;
  const pass = passEl().value;
  await signInWithEmailAndPassword(auth, email, pass);
  enterApp();
};

window.logout = async () => {
  await signOut(auth);
  location.reload();
};

function emailEl(){ return document.getElementById("email"); }
function passEl(){ return document.getElementById("password"); }

// NAVIGATION
window.show = (page) => {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(page).classList.add("active");
};

// ENTER APP
function enterApp(){
  document.getElementById("authView").classList.remove("active");
  document.getElementById("mainView").classList.add("active");
  loadAll();
}

// HOMEWORK
window.addHomework = async () => {
  await addDoc(collection(db, "homework"), {
    text: document.getElementById("hwText").value
  });
  loadAll();
};

// NOTES
window.addNote = async () => {
  await addDoc(collection(db, "notes"), {
    text: document.getElementById("noteText").value
  });
  loadAll();
};

// EXAMS
window.addExam = async () => {
  await addDoc(collection(db, "exams"), {
    text: document.getElementById("examText").value
  });
  loadAll();
};

// POSTS
window.addPost = async () => {
  await addDoc(collection(db, "posts"), {
    text: document.getElementById("postText").value
  });
  loadAll();
};

// LOAD DATA
async function loadAll(){
  load("homework", "hwList");
  load("notes", "noteList");
  load("exams", "examList");
  load("posts", "postList");
}

async function load(col, elId){
  const snap = await getDocs(collection(db, col));
  const el = document.getElementById(elId);
  el.innerHTML = "";
  snap.forEach(d => {
    el.innerHTML += `<div class="card">${d.data().text}</div>`;
  });
}

