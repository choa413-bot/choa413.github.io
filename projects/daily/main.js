const imagePath = "./images";

const photos = [
  ["155d3.png", "Painted street object"],
  ["07d75.png", "Sketchbook drawing", "Me & Izzi\nRadio show"],
  ["33ab7.png", "Two friends together"],
  ["34720.png", "Nara artwork", "Nara\nExhibit"],
  ["5d1ef.png", "Minion magnets listing"],
  ["1f27e.png", "Colorful fish artwork"],
  ["959cb.png", "Friend holding a drink"],
  ["4dfcb.png", "Yogurt cigarette packet", "greekkkkk\nyogurt cigs"],
  ["9cac6.png", "Friend in a fuzzy hat"],
  ["fb5f5.png", "Cat reaching through a fence"],
  ["bbd20.png", "Cat in a shop"],
  ["1a741.png", "Two friends posing"],
  ["4dfd5.png", "Lucky cat figures"],
  ["9566d.png", "Bird on a screen"],
  ["23dd0.png", "Penguin shopping bag", "I think me and this penguin have some serious resemblance"],
];

const searchItems = [
  ["f63e5.png", "The Sugar Cubes", "The Sugar Cubes", 0.12, 0.36, 82, -43],
  ["267a4.png", "Book binding", "Book binding", 0.03, 0.72, -54, -78],
  ["bd952.png", "Zipper bracelet", "Zipper Bracelet", 0.62, 0.7, 96, 32],
];

const notes = [
  ["Japan", "note-1", "Eyewear?\nGlasses\nSunglasesv\n\nBra\nJewerly\nBlack monolid shaped curler\n\nSmall vest black\nTint q tip\nAloe?\nFeet pads"],
  ["", "note-2", "Fix Margins\nDon ‘t be scared of things overlap\nWeird Orientations\nColors?"],
  ["URGENT! Due TMRW", "note-3", "Go to Design\nLab to finish\nbook binding", true],
  ["", "note-4", "Walk around koenji\n\nShinjuku park\nUeno park\nYutenji\nHarajuku\ndining bar miss\nShimokitzawa\n\nSuper second street"],
  ["", "note-5", "Do you rlly like orbit gum?\n\nNo it’s just my gum of teh week\n\nPink From joe and the juice\n\nRed is ibuprofen\n\nFrom charm hat broke off\n\nOnce every four months"],
  ["Issey Interview Notes", "note-6", "The relationship between the wearer and the clothes\n\nThe product isn’t just the clothes it’s the result of the wearer and the clothes\n\nApoc up to the person to cut it\nPleats please\nBoaboa\nHomme\n\nInvested there’s new and challwngeing\nCurious person learn things very throughly\n\n3 strengths 3 weakness\nGood relationship previous teachers\nGood design philosophy\nNot just the garment for the wearer\n-> the brand philosophy -> what do I like\nUr education and experience in PR\n-> support issey miyake\nEditorials\nCommunication and PR"],
  ["Email Abby and Nate", "note-7", "Jewerly\n\nNon ferrous\n\nDisability student services\n\nApply early\nUsually just a statement advisor recommendation\n2-3\nCopenhagen\nNext spring semester is when it would open"],
  ["Cucumber Salad", "note-8", "slice up cucumbers into bite sized pieces\nsalt cucumbers\nlet sit so water come out\nsqueeze out excess water\n\nsauce cucmbers\nwhat ever is avaible\n\nseasame oil\nmsg\nsoy sauce\nchili oil\nrice vinegar\ngochugaru\nminced garlic\na dash of sugar"],
  ["", "note-9", ""],
];

const app = document.querySelector("#app");
let page = "check-in";
let checkInOpen = true;
let reminder = null;
let reminderTimer = 0;
let animationStops = [];

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

function backButton() {
  return '<button class="back-button" data-page="home">← Home</button>';
}

function popup(text, isReminder = false) {
  return `
    <div class="popup-backdrop" role="dialog" aria-modal="true" aria-label="${escapeHtml(text)}">
      <div class="window-popup">
        <div class="window-bar">
          <button class="close-button" data-popup-action="${isReminder ? "dismiss-reminder" : "close-check-in"}" aria-label="Close"><span></span><span></span></button>
        </div>
        <div class="window-content">
          <h1>${escapeHtml(text)}</h1>
          <div class="popup-actions">
            <button data-popup-action="${isReminder ? "dismiss-reminder" : "enter"}">Yes</button>
            <button data-popup-action="${isReminder ? "dismiss-reminder" : "close-check-in"}">No</button>
          </div>
        </div>
      </div>
    </div>`;
}

function homePage() {
  return `
    <main class="bounce-stage home-stage">
      <div class="bouncer home-link" data-start-x=".08" data-start-y=".14" data-vx="93" data-vy="67"><button data-page="notes">Notes App</button></div>
      <div class="bouncer home-link" data-start-x=".72" data-start-y=".42" data-vx="-76" data-vy="54"><button data-page="camera">Camera Roll</button></div>
      <div class="bouncer home-link" data-start-x=".25" data-start-y=".76" data-vx="108" data-vy="-72"><button data-page="search">Search History</button></div>
    </main>`;
}

function cameraPage() {
  const tiles = photos
    .map(
      ([src, alt, caption]) => `
        <figure class="photo-tile">
          <img src="${imagePath}/${src}" alt="${escapeHtml(alt)}" />
          ${caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : ""}
        </figure>`,
    )
    .join("");
  return `<main class="camera-page">${backButton()}<h1 class="sr-only">Camera Roll</h1><div class="photo-grid">${tiles}</div></main>`;
}

function searchPage() {
  const cards = searchItems
    .map(
      ([src, alt, caption, x, y, vx, vy], index) => `
        <div class="bouncer search-card search-card-${index}" data-start-x="${x}" data-start-y="${y}" data-vx="${vx}" data-vy="${vy}">
          <figure><img src="${imagePath}/${src}" alt="${escapeHtml(alt)}" /><figcaption>${escapeHtml(caption)}</figcaption></figure>
        </div>`,
    )
    .join("");
  return `
    <main class="search-page bounce-stage">
      ${backButton()}<h1>Search History</h1>
      <div class="bouncer search-prompt" data-start-x=".05" data-start-y=".18" data-vx="70" data-vy="38"><span>You googled....</span></div>
      <div class="bouncer search-phrase" data-start-x=".42" data-start-y=".08" data-vx="-62" data-vy="57"><span>How to print booklet Indesign?</span></div>
      <div class="bouncer crashbox-card" data-start-x=".7" data-start-y=".3" data-vx="46" data-vy="-76"><img src="${imagePath}/66ed7.png" alt="Crashbox" /></div>
      ${cards}
    </main>`;
}

function notesPage() {
  const cards = notes
    .map(
      ([title, sprite, body, urgent]) => `
        <article class="note ${sprite}">
          <div class="note-image" aria-hidden="true"><img src="${imagePath}/84d45.png" alt="" /></div>
          <div class="note-copy">
            ${title ? `<h2 class="${urgent ? "urgent" : ""}">${escapeHtml(title)}</h2>` : ""}
            ${body ? `<p>${escapeHtml(body)}</p>` : ""}
          </div>
        </article>`,
    )
    .join("");
  return `<main class="notes-page">${backButton()}<h1>Notes App</h1><div class="notes-grid">${cards}</div></main>`;
}

function stopAnimations() {
  animationStops.forEach((stop) => stop());
  animationStops = [];
}

function startBouncers() {
  document.querySelectorAll(".bouncer").forEach((element) => {
    const parent = element.parentElement;
    let previous = performance.now();
    const maxStartX = Math.max(1, parent.clientWidth - element.offsetWidth);
    const maxStartY = Math.max(1, parent.clientHeight - element.offsetHeight);
    let x = maxStartX * Number(element.dataset.startX || Math.random());
    let y = maxStartY * Number(element.dataset.startY || Math.random());
    let dx = Number(element.dataset.vx || 80);
    let dy = Number(element.dataset.vy || 60);

    let frame = 0;
    const move = (now) => {
      const elapsed = Math.min((now - previous) / 1000, 0.04);
      previous = now;
      const maxX = Math.max(0, parent.clientWidth - element.offsetWidth);
      const maxY = Math.max(0, parent.clientHeight - element.offsetHeight);
      x += dx * elapsed;
      y += dy * elapsed;
      if (x <= 0 || x >= maxX) {
        x = Math.min(maxX, Math.max(0, x));
        dx *= -1;
      }
      if (y <= 0 || y >= maxY) {
        y = Math.min(maxY, Math.max(0, y));
        dy *= -1;
      }
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    animationStops.push(() => cancelAnimationFrame(frame));
  });
}

function scheduleReminder() {
  clearTimeout(reminderTimer);
  if (page === "check-in" || reminder) return;
  reminderTimer = setTimeout(() => {
    reminder = Math.random() > 0.5 ? "Did you eat yet?" : "Go to sleep.";
    render();
  }, 240000 + Math.random() * 300000);
}

function render() {
  stopAnimations();
  let content = "";
  if (page === "home") content = homePage();
  if (page === "camera") content = cameraPage();
  if (page === "search") content = searchPage();
  if (page === "notes") content = notesPage();
  if (page === "check-in" && !checkInOpen) content = '<button class="reopen-check-in">Check in?</button>';
  if (page === "check-in" && checkInOpen) content += popup("Check In?");
  if (reminder) content += popup(reminder, true);
  app.innerHTML = `<div class="app-shell">${content}</div>`;
  startBouncers();
  scheduleReminder();
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.classList.contains("reopen-check-in")) {
    checkInOpen = true;
    render();
    return;
  }
  if (button.dataset.page) {
    page = button.dataset.page;
    render();
    return;
  }
  const action = button.dataset.popupAction;
  if (action === "enter") {
    page = "home";
    render();
  } else if (action === "close-check-in") {
    checkInOpen = false;
    render();
  } else if (action === "dismiss-reminder") {
    reminder = null;
    render();
  }
});

render();
