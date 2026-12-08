// ========== SWITCHING PAGES ==========
let currentPage = "check-in";

function showPage(name) {
  currentPage = name;

  // hide every page, then show the one we want
  const pages = document.querySelectorAll(".page");
  for (const page of pages) {
    page.classList.add("hidden");
  }
  const newPage = document.getElementById(name);
  newPage.classList.remove("hidden");

  startBouncing(newPage);
}

// ========== CHECK-IN POPUP ==========
function closeCheckIn() {
  document.getElementById("check-in-popup").classList.add("hidden");
  document.getElementById("reopen-check-in").classList.remove("hidden");
}

function openCheckIn() {
  document.getElementById("check-in-popup").classList.remove("hidden");
  document.getElementById("reopen-check-in").classList.add("hidden");
}

function enterSite() {
  document.getElementById("check-in-popup").classList.add("hidden");
  showPage("home");
  startReminderTimer();
}

// ========== REMINDER POPUP ==========
// shows up randomly after 4 to 9 minutes
let reminderTimer;

function startReminderTimer() {
  clearTimeout(reminderTimer);
  if (currentPage === "check-in") return; // no reminders on the check-in screen
  reminderTimer = setTimeout(showReminder, 240000 + Math.random() * 300000);
}

function showReminder() {
  let message = "Go to sleep.";
  if (Math.random() > 0.5) {
    message = "Did you eat yet?";
  }
  document.getElementById("reminder-text").textContent = message;
  document.getElementById("reminder-popup").classList.remove("hidden");
}

function closeReminder() {
  document.getElementById("reminder-popup").classList.add("hidden");
  startReminderTimer();
}

// ========== BOUNCING ==========
// moves every .bouncer on the page around, bouncing off the edges
let bounceFrame;

function startBouncing(page) {
  cancelAnimationFrame(bounceFrame);

  // set up each bouncer: where it is now + how fast it moves (from data-vx / data-vy in the HTML)
  const things = [];
  for (const element of page.querySelectorAll(".bouncer")) {
    things.push({
      element: element,
      x: element.offsetLeft,
      y: element.offsetTop,
      vx: Number(element.dataset.vx),
      vy: Number(element.dataset.vy),
    });
  }

  let lastTime = performance.now();

  function move(now) {
    const seconds = Math.min((now - lastTime) / 1000, 0.04);
    lastTime = now;

    for (const thing of things) {
      const maxX = page.clientWidth - thing.element.offsetWidth;
      const maxY = page.clientHeight - thing.element.offsetHeight;

      thing.x += thing.vx * seconds;
      thing.y += thing.vy * seconds;

      // bounce off left / right
      if (thing.x < 0) {
        thing.x = 0;
        thing.vx = Math.abs(thing.vx);
      }
      if (thing.x > maxX) {
        thing.x = maxX;
        thing.vx = -Math.abs(thing.vx);
      }

      // bounce off top / bottom
      if (thing.y < 0) {
        thing.y = 0;
        thing.vy = Math.abs(thing.vy);
      }
      if (thing.y > maxY) {
        thing.y = maxY;
        thing.vy = -Math.abs(thing.vy);
      }

      thing.element.style.left = thing.x + "px";
      thing.element.style.top = thing.y + "px";
    }

    bounceFrame = requestAnimationFrame(move);
  }

  bounceFrame = requestAnimationFrame(move);
}
