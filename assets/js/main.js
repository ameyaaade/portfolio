import { initHeroScene } from "./animations/heroScene.js";
import { initAboutScene } from "./animations/aboutScene.js";
import { initSkillsScene } from "./animations/skillsScene.js";
import { initContactScene } from "./animations/contactScene.js";
import { initScrollReveal } from "./animations/scrollReveal.js";

document.addEventListener("DOMContentLoaded", () => {
  initHeroScene();
  initAboutScene();
  initSkillsScene();
  initContactScene();
  initScrollReveal();
});