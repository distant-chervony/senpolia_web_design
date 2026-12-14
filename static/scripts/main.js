import './skill_table_navigation.js';
import './tiles_dialogues.js';
import './tiles_rotation.js';
import './page_navigation_transition.js';
import './invoke_acknowledgements.js';
import './license_dropdown.js';
import './weather_module.js';
import './copyright.js';

let controller;
const navButtons = document.querySelectorAll("header nav ul li a");
navButtons.forEach(btn => btn.addEventListener('mouseover', typeInConsole));
navButtons.forEach(btn => btn.addEventListener('mouseout', () => controller.abort()));

const aniTextContainer = document.querySelector("#text-container");
const text = "Websites created with passion, \n where dedication is engraved \n  in each line of code";
const caret = document.querySelector('#running-text-wrapper span');

const consoleText = document.querySelector("#console-text-container");
const consoleCaret = document.querySelector("#console-caret");

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// Here is the self-typing text
window.addEventListener('load', (event) => {
  (async () => {
    for (let i = 0; i < text.length; i++) {
      aniTextContainer.innerText += text[i]
      await sleep(150)
      }
    caret.style.animation = 'blinking 1.5s linear 1s infinite';
  })()
})

// Here is the 'console' with button names
async function typeInConsole(event) {
  if (controller) controller.abort();
  controller = new AbortController();
  const signal = controller.signal;
  signal.addEventListener('abort', () => {consoleText.textContent = ''; consoleCaret.style.animation = 'blinking 1s linear infinite';});
  
  if (consoleCaret.style.animation.length > 0) consoleCaret.style.animation = '';

  for (let i = 0; i < event.target.textContent.length; i++) {
    if (signal.aborted) break;
    consoleText.textContent += event.target.textContent[i];
    await sleep(100);
  }
  if (consoleText.textContent.length === event.target.textContent.length) {
    consoleCaret.style.animation = 'blinking 1s linear infinite';
  }
}
consoleCaret.style.animation = 'blinking 1s linear infinite';
