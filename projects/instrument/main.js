let keyDisplay = document.querySelector(".key-display");
let synthName = document.querySelector(".synth-name");

// PolySynth lets several notes play at the same time
let synth = new Tone.PolySynth(Tone.FMSynth).toDestination();
synth.volume.value = -10;

// Which key plays which note
let notes = {
  a: "C4",
  s: "D4",
  d: "E4",
  w: "G4",
  arrowleft: "A4",
  arrowdown: "C5",
  arrowright: "D5",
  arrowup: "E5"
};

// Swap in a new synth and change the page's color theme (colors live in the CSS)
function changeSynth(type, name, theme) {
  synth.dispose();
  synth = new Tone.PolySynth(type).toDestination();
  synth.volume.value = -10;
  synthName.textContent = name;
  document.body.className = theme;
}

// Light up an on-screen key for a moment
function lightUp(tile) {
  tile.classList.add("active");
  setTimeout(function () {
    tile.classList.remove("active");
  }, 150);
}

async function handleKey(event) {
  await Tone.start();

  let key = event.key.toLowerCase();

  // number keys change the synth
  if (key === "1") {
    changeSynth(Tone.FMSynth, "FM Synth", "fm");
  }
  else if (key === "2") {
    changeSynth(Tone.MembraneSynth, "Membrane Synth", "membrane");
  }
  else if (key === "3") {
    changeSynth(Tone.AMSynth, "AM Synth", "am");
  }
  else if (key === "4") {
    changeSynth(Tone.Synth, "Basic Synth", "basic");
  }

  // space plays every note at once
  else if (key === " ") {
    synth.triggerAttackRelease(Object.values(notes), "4n");
    keyDisplay.textContent = "ALL";

    let allKeys = document.querySelectorAll(".key");
    for (let i = 0; i < allKeys.length; i++) {
      lightUp(allKeys[i]);
    }
  }

  // any key in the notes list plays its note
  else if (notes[key]) {
    synth.triggerAttackRelease(notes[key], "8n");
    keyDisplay.textContent = notes[key];
    lightUp(document.querySelector('[data-key="' + key + '"]'));
  }
}

document.addEventListener("keydown", handleKey);