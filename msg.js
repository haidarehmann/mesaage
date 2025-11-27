// Import Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
import { 
    getDatabase, ref, push, set, onChildAdded, onChildRemoved, remove 
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

// Firebase Config
const firebaseConfig = {
    apiKey: "AIzaSyC7hkNUaetAHCHQrGLxIgmMEiRMnT6vopo",
    authDomain: "message-9d24a.firebaseapp.com",
    databaseURL: "https://message-9d24a-default-rtdb.firebaseio.com", // Important
    projectId: "message-9d24a",
    storageBucket: "message-9d24a.firebasestorage.app",
    messagingSenderId: "846703836890",
    appId: "1:846703836890:web:fc06d2b397dab31bfb2fe3",
    measurementId: "G-0B9X53VPY5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
getAnalytics(app);

// Initialize Realtime Database
const db = getDatabase(app);

// Get username
let myName = prompt("ENTER YOUR NAME");

// SEND MESSAGE
window.sendMessage = () => {
    const messageInput = document.getElementById("message");
    const message = messageInput.value.trim();
    if (!message) return false;

    const messagesRef = ref(db, "messages");
    set(push(messagesRef), {
        sender: myName,
        message: message
    });

    messageInput.value = "";
    return false;
};

// LISTEN FOR NEW MESSAGES
const messagesRef = ref(db, "messages");
onChildAdded(messagesRef, (snap) => {
    const li = document.createElement("li");
    li.id = "message" + snap.key;

    const sender = snap.val().sender;
    const messageText = snap.val().message;

    // SENDER (you)
    if (sender === myName) {
        li.style.textAlign = "right";
        li.style.padding = "8px 12px";
        li.style.borderRadius = "15px";
        li.style.margin = "5px";

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.onclick = () => deleteMessage(snap.key);
        li.appendChild(delBtn);

        li.appendChild(document.createTextNode(` {${sender}}: ${messageText}`));
    } else {
        // RECEIVER (others)
        li.style.textAlign = "left";
        li.style.backgroundColor = "#e0f7ff";
        li.style.color = "#222";
        li.style.padding = "8px 12px";
        li.style.borderRadius = "15px";
        li.style.margin = "5px";
        li.appendChild(document.createTextNode(` {${sender}}: ${messageText}`));
    }

    document.getElementById("messages").appendChild(li);
});

// DELETE MESSAGE
function deleteMessage(messageId) {
    remove(ref(db, "messages/" + messageId));
}

// LISTEN FOR REMOVED MESSAGES
onChildRemoved(messagesRef, (snap) => {
    const li = document.getElementById("message" + snap.key);
    if (li) li.innerHTML = "<i>This message has been removed</i>";
});
