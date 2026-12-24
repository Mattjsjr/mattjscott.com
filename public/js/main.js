// main.js: the starting point. It builds the page from the data
// file, then switches on calm mode.

import { renderProjects, renderExperience, renderSkills, renderContact, renderPhotos } from "./render.js";
import { initCalmMode } from "./calm.js";

const find = (selector) => document.querySelector(selector);

initCalmMode(find("#calm-toggle"));
renderProjects(find("#project-list"));
renderExperience(find("#experience-list"));
renderSkills(find("#skill-list"));
renderContact(find("#contact-list"), find("#hero-actions"));
renderPhotos(find("#photos"), find("#photo-list"));
