// Map each pad letter to its drum sound. The letters spell "David".
// Keyboard: "d" plays Tom 2, Shift+D ("D") plays the crash.
var sounds = {
  "D": "recordings/crash.mp3",
  "a": "recordings/kick-bass.mp3",
  "v": "recordings/snare.mp3",
  "i": "recordings/tom-1.mp3",
  "d": "recordings/tom-2.mp3"
};

var buttons = document.querySelectorAll(".btn");

for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    playPad(this.innerHTML);
  });
}

document.addEventListener("keydown", function (event) {
  if (event.repeat) return;
  playPad(event.key);
});

function playPad(key) {
  var file = sounds[key];
  if (!file) return;

  var audio = new Audio(file);
  audio.play();
  animatePad(key);
}

function animatePad(key) {
  var pad = document.querySelector(".btn." + key);
  if (!pad) return;

  pad.classList.add("pressed");
  setTimeout(function () {
    pad.classList.remove("pressed");
  }, 100);
}
