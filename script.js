"use strict";

const observationCopies = [
  ['#guide a[href="#profile"] .room-name', "記録"],
  ['#guide a[href="#writing"] .room-name', "作品"],
  ['#guide a[href="#music"] .room-name', "音響"],
  ['#guide a[href="#tools"] .room-name', "道具"],
  ['#guide a[href="#links"] .room-name', "痕跡"],
  ["#guide-title", "残された館内案内"],
  ["#profile-title", "観測記録"],
  [".profile-list div:nth-child(1) dt", "識別子"],
  [".profile-list div:nth-child(1) dd", "らきむぼん / 間間闇として記録されています"],
  [".profile-list div:nth-child(3) dt", "記録"],
  [".profile-list div:nth-child(3) dd", "短編小説を書いている、という記録があります"],
  [".profile-list div:nth-child(5) dt", "反復語"],
  ['#writing .section-heading p', "Confirmed works"],
  ['#writing .section-heading h2', "確認された作品"],
  ['#tools .section-heading p', "Remaining tools"],
  ['#tools .section-heading h2', "残された道具"],
  ['#guide a[href="toybox.html"] .room-name', "物証"],
  ['#likes .section-heading p', "Repeated words"],
  ["#likes-title", "本人が好んだ語"],
  ['#links .section-heading p', "References"],
  ["#links-title", "参照可能な痕跡"],
  [".site-footer > p:first-child", "fictional observation record"],
];

const observedNodes = observationCopies
  .map(([selector, observedText]) => {
    const node = document.querySelector(selector);
    if (!node) return null;
    return {
      node,
      normalText: node.textContent,
      observedText,
    };
  })
  .filter(Boolean);

// Three clicks on the site mark open the fictional observation record.
const trigger = document.querySelector(".site-mark");
const exit = document.querySelector(".observation-exit");
let triggerClicks = 0;
let triggerTimer = 0;

function setObservationMode(enabled) {
  document.body.classList.toggle("observation-mode", enabled);
  document.title = enabled
    ? "観測記録 | x0raki"
    : "らきむぼん / 間間闇 | x0raki";

  observedNodes.forEach(({ node, normalText, observedText }) => {
    node.textContent = enabled ? observedText : normalText;
  });
}

function countObservationClick() {
  window.clearTimeout(triggerTimer);
  triggerClicks += 1;

  if (triggerClicks >= 3) {
    triggerClicks = 0;
    setObservationMode(true);
    return;
  }

  triggerTimer = window.setTimeout(() => {
    triggerClicks = 0;
  }, 1200);
}

function exitObservationMode(event) {
  event?.preventDefault();
  setObservationMode(false);
  trigger?.focus({ preventScroll: true });
}

if (trigger) {
  trigger.addEventListener("click", countObservationClick);
}

if (exit) {
  exit.addEventListener("click", exitObservationMode);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.body.classList.contains("observation-mode")) {
    exitObservationMode();
  }
});
