document.addEventListener("DOMContentLoaded", () => {
  if ("Notification" in window) {
    Notification.requestPermission();
  }
});
// HOME PAGE BUTTONS
function startRevision() {
  alert("Let's start revising! 🎯");
}

function relaxMind() {
  alert("Time to relax your mind! 😌");
}

function setReminder() {
  alert("Set a reminder! 📝");
}
function startRevision() {
  alert("Start reading now! 📘");
}

let timerInterval;

function startStudyTimer() {
  
  }

  // Check JS loading
console.log("script.js loaded");

// Request notification permission
if ("Notification" in window) {
  Notification.requestPermission();
}
function startStudyTimer() {
  const minutesInput = document.getElementById("minutes");
  const timerDisplay = document.getElementById("timer");

  let minutes = parseInt(minutesInput.value);

  if (isNaN(minutes) || minutes <= 0) {
    alert("Please enter valid minutes");
    return;
  }

  let timeLeft = minutes * 60;

  const interval = setInterval(() => {
    let mins = Math.floor(timeLeft / 60);
    let secs = timeLeft % 60;

    timerDisplay.innerText =
      `Timer: ${mins}:${secs < 10 ? "0" : ""}${secs}`;

    timeLeft--;

    if (timeLeft < 0) {
      clearInterval(interval);
      timerDisplay.innerText = "✅ Study time completed!";

      // 🔔 Notification AFTER timer ends
      if (Notification.permission === "granted") {
        new Notification("⏰ Study Time Over", {
          body: "Great job! Take a break 😊",
          icon: "https://cdn-icons-png.flaticon.com/512/3064/3064197.png"
        });
      }
    }
  }, 1000);
}

// Mental Health – Positive Thought
function changeThought() {
  const thoughts = [
    "You are stronger than you think 💪",
    "Small steps lead to big success 🌱",
    "Your effort matters ⭐",
    "Breathe. You’ve got this 🌈",
    "Take one step at a time 🧠"
  ];

  const thoughtText = document.getElementById("positiveThought");

  if (!thoughtText) {
    alert("Thought text not found");
    return;
  }

  const randomIndex = Math.floor(Math.random() * thoughts.length);
  thoughtText.textContent = thoughts[randomIndex];
}// Ask notification permission once
if ("Notification" in window && Notification.permission !== "granted") {
  Notification.requestPermission();
}
alarm.currentTime = 0;
alarm.volume = 0.7;
alarm.play().catch(() => {});

// Desktop Notification
if ("Notification" in window && Notification.permission === "granted") {
  new Notification("⏰ Focus Time Complete!", {
    body: "Great job! Take a short break 🌿",
    icon: "https://cdn-icons-png.flaticon.com/512/3064/3064197.png"
  });
}