// ============================================================
//  render.js: turns data.js into HTML elements.
//
//  Everything is made with createElement and textContent, never
//  innerHTML, so text from the data file can't turn into markup.
//
//  data-platform marks anything a figure can stand on. Stage 3
//  collects these with querySelectorAll("[data-platform]").
// ============================================================

import { site, contact, projects, experience, skills, photos } from "./data.js";

// ---- Helpers ------------------------------------------------

// el("p", { class: "x", text: "hi" }, child, child)
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === "text") node.textContent = value;
    else node.setAttribute(key, value === true ? "" : value);
  }
  node.append(...children.filter(Boolean));
  return node;
}

const isTodo = (text) => text.startsWith("TODO:");

// Real text becomes a normal element. "TODO:" text becomes a yellow
// note, or nothing at all when placeholders are hidden.
function textOrTodo(tag, className, text) {
  if (!text) return null;
  if (!isTodo(text)) return el(tag, { class: className, text });
  if (!site.showPlaceholders) return null;
  const note = el("span", { class: "todo", text: `Add: ${text.slice(5).trim()}` });
  return el(tag, { class: className }, note);
}

function externalLink(label, url, className, about) {
  return el("a", {
    class: className,
    href: url,
    target: "_blank",
    rel: "noopener",
    text: label,
    // "See the code" appears several times, so tell screen readers
    // which project each one belongs to.
    "aria-label": about ? `${label}: ${about}` : null,
  });
}

// ---- Projects -----------------------------------------------

function projectPicture(project) {
  if (project.video) {
    return el("video", {
      class: "card__picture",
      src: project.video,
      poster: project.picture,
      controls: true,
      playsinline: true,
      preload: "none", // costs nothing until someone presses play
      "aria-label": `${project.title} demo video`,
    });
  }
  return el("img", {
    class: "card__picture",
    src: project.picture,
    alt: project.pictureAlt,
    width: 800,
    height: 500,
    draggable: "false",
  });
}

function projectLinks(project) {
  const [main, ...others] = project.links;
  return el(
    "p",
    { class: "card__links" },
    externalLink(main.label, main.url, "button", project.title),
    ...others.map((link) => externalLink(link.label, link.url, "text-link", project.title))
  );
}

// <details> is a built-in open/close element. Mouse, touch, keyboard
// and screen readers all work with no JavaScript from us.
function projectStory(story) {
  if (!story) return null;
  const parts = [
    ["The problem", story.problem],
    ["Key decisions", story.decisions],
    ["The result", story.result],
  ]
    .map(([label, text]) => [label, textOrTodo("dd", "", text)])
    .filter(([, answer]) => answer);
  if (parts.length === 0) return null;

  return el(
    "details",
    { class: "card__story" },
    el("summary", { text: "How I built it" }),
    el("dl", {}, ...parts.flatMap(([label, answer]) => [el("dt", { text: label }), answer]))
  );
}

function projectCard(project) {
  return el(
    "li",
    { class: `card card--${project.size}`, id: project.id, "data-platform": "card" },
    projectPicture(project),
    el(
      "div",
      { class: "card__body" },
      el("h3", { text: project.title }),
      el("p", { class: "card__summary", text: project.summary }),
      el("ul", { class: "tags", "aria-label": "Built with" }, ...project.tech.map((name) => el("li", { text: name }))),
      projectLinks(project),
      projectStory(project.story)
    )
  );
}

function smallProject(project) {
  return el(
    "p",
    { class: "small-project", id: project.id },
    el("strong", { text: project.title }),
    el("span", { text: project.summary }),
    ...project.links.map((link) => externalLink(link.label, link.url, "text-link", project.title))
  );
}

export function renderProjects(container) {
  const cards = projects.filter((project) => project.size !== "small");
  const small = projects.filter((project) => project.size === "small");
  container.append(el("ul", { class: "cards" }, ...cards.map(projectCard)), ...small.map(smallProject));
}

// ---- Experience and skills ----------------------------------

export function renderExperience(container) {
  for (const stop of experience) {
    const title = textOrTodo("h3", "", stop.title);
    if (!title) continue; // an unfinished entry, with placeholders hidden

    container.append(
      el(
        "li",
        { class: "trail__stop" },
        title,
        el(
          "p",
          { class: "trail__meta" },
          textOrTodo("span", "", stop.place),
          textOrTodo("span", "", stop.dates)
        ),
        textOrTodo("p", "trail__detail", stop.detail)
      )
    );
  }
}

export function renderSkills(container) {
  for (const { group, items } of skills) {
    container.append(el("div", {}, el("dt", { text: group }), el("dd", { text: items.join(", ") })));
  }
}

// ---- Contact ------------------------------------------------

export function renderContact(container, heroActions) {
  const has = (value) => value && !isTodo(value);

  const rows = [
    ["Email", contact.email, has(contact.email) && el("a", { href: `mailto:${contact.email}`, text: contact.email })],
    ["Résumé", contact.resume, has(contact.resume) && externalLink("Open the PDF", contact.resume)],
    ["LinkedIn", contact.linkedin, has(contact.linkedin) && externalLink("mattjsjr", contact.linkedin)],
    ["GitHub", contact.github, has(contact.github) && externalLink("Mattjsjr", contact.github)],
  ];

  for (const [label, value, link] of rows) {
    const content = link || textOrTodo("span", "", value);
    if (content) container.append(el("li", {}, el("span", { class: "contact__label", text: label }), content));
  }

  // The same links again at the top, for people who only skim.
  if (has(contact.resume)) heroActions.append(externalLink("Résumé", contact.resume, "text-link"));
  if (has(contact.github)) heroActions.append(externalLink("GitHub", contact.github, "text-link"));
  if (has(contact.linkedin)) heroActions.append(externalLink("LinkedIn", contact.linkedin, "text-link"));
}

// ---- Photos -------------------------------------------------

export function renderPhotos(section, container) {
  section.hidden = photos.length === 0;
  for (const photo of photos) {
    container.append(
      el(
        "li",
        {},
        el(
          "figure",
          { class: "photo", "data-platform": "photo" },
          el("img", {
            src: photo.src,
            alt: photo.alt,
            width: photo.width,
            height: photo.height,
            loading: "lazy",
            draggable: "false",
          }),
          textOrTodo("figcaption", "", photo.caption)
        )
      )
    );
  }
}
