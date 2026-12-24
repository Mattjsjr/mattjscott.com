// ============================================================
//  data.js: the one file to edit when your content changes.
//
//  PLACEHOLDERS
//  Text that starts with "TODO:" shows on the page as a yellow
//  "Add: ..." note. Set showPlaceholders to false to hide them.
// ============================================================

export const site = {
  showPlaceholders: true,
};

// ------------------------------------------------------------
//  CONTACT
//  resume: put a PDF in public/ and write its name here, e.g.
//    "matt-scott-resume.pdf". A Résumé button then also appears
//    at the top of the page.
// ------------------------------------------------------------
export const contact = {
  email: "TODO: the email address you want employers to use",
  resume: "TODO: your résumé as a PDF",
  linkedin: "https://www.linkedin.com/in/mattjsjr",
  github: "https://github.com/Mattjsjr",
};

// ------------------------------------------------------------
//  PROJECTS
//  Order matters: the first one gets the big card.
//  size:    "large", "normal", or "small" (one line, no picture).
//  summary: what it is, in plain words. Always visible.
//  story:   opens under "How I built it". This is where you show
//           how you think: the problem, your decisions, the result.
//  video:   path to a small .mp4, or null. When set, it replaces
//           the picture and only loads when someone presses play.
//  links:   the first link is the main one.
// ------------------------------------------------------------
export const projects = [
  {
    id: "perfect-team",
    size: "large",
    title: "Perfect Team",
    summary: "A full-stack fantasy football app. Enter your league's roster spots and scoring rules, and it works out the most valuable players for that exact league.",
    tech: ["Next.js", "TypeScript", "Python", "Flask"],
    picture: "images/projects/perfect-team.svg",
    pictureAlt: "Cartoon of a football flying over goalposts in front of mountains",
    video: null,
    links: [
      { label: "Open the app", url: "https://perfect-team-three.vercel.app/" },
    ],
    story: {
      problem: "TODO: what bugged you about existing draft tools",
      decisions: "TODO: one or two choices you made, and why",
      result: "TODO: how it turned out, with a number if you have one",
    },
  },
  {
    id: "trading-bot",
    size: "normal",
    title: "The Trading Bot",
    summary: "A trading bot written in C++.",
    tech: ["C++"],
    picture: "images/projects/trading-bot.svg",
    pictureAlt: "Cartoon robot waving beside a rising stock chart",
    video: null,
    links: [
      { label: "See the code", url: "https://github.com/Mattjsjr/the-trading-bot" },
    ],
    story: {
      problem: "TODO: what you wanted the bot to do",
      decisions: "TODO: the strategy, and why you chose C++",
      result: "TODO: what works today and what you learned",
    },
  },
  {
    id: "mlb-predictions",
    size: "normal",
    title: "MLB Win Predictions",
    summary: "Predicts MLB wins with predictive modeling in Python.",
    tech: ["Python"],
    picture: "images/projects/mlb-predictions.svg",
    pictureAlt: "Cartoon ballpark with baseballs rising along a trend line",
    video: null,
    links: [
      { label: "See the code", url: "https://github.com/Mattjsjr/Predicting-Wins-with-Predictive-Modeling" },
    ],
    story: {
      problem: "TODO: the question you set out to answer",
      decisions: "TODO: the data and model you picked, and why",
      result: "TODO: how close the predictions were",
    },
  },
  {
    id: "aw-concrete",
    size: "normal",
    title: "AW Concrete",
    summary: "A website for a concrete business, with services, about and contact pages and a button to get a quote.",
    tech: ["JavaScript", "HTML", "CSS"],
    picture: "images/projects/aw-concrete.svg",
    pictureAlt: "Cartoon cement mixer truck pouring a slab in front of mountains",
    video: null,
    links: [
      { label: "Visit the site", url: "https://awconcreteut.netlify.app/" },
    ],
    story: {
      problem: "TODO: what the business needed",
      decisions: "TODO: one or two choices you made, and why",
      result: "TODO: what happened after launch",
    },
  },
  {
    id: "tic-tac-toe",
    size: "small",
    title: "Tic Tac Toe",
    summary: "The classic game, playable in the browser.",
    tech: ["JavaScript", "HTML", "CSS"],
    links: [
      { label: "Play it", url: "https://mattjsjr.github.io/TicTacToe/" },
      { label: "See the code", url: "https://github.com/Mattjsjr/TicTacToe" },
    ],
  },
];

// ------------------------------------------------------------
//  EXPERIENCE (newest first)
// ------------------------------------------------------------
export const experience = [
  {
    title: "TODO: your current job title",
    place: "TODO: company",
    dates: "TODO: start date to present",
    detail: "TODO: one thing you built or improved there, with a number if you can",
  },
  {
    title: "Bachelor's degree, Software Engineering",
    place: "UVU",
    dates: "TODO: graduation year",
    detail: null,
  },
];

// ------------------------------------------------------------
//  SKILLS
//  Only list what you'd be happy to be asked about.
// ------------------------------------------------------------
export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "C++"] },
  { group: "Web", items: ["React", "Next.js", "Flask", "HTML", "CSS", "Sass"] },
  { group: "Spoken", items: ["English", "Japanese (日本語)"] },
];

// ------------------------------------------------------------
//  PHOTOS
//  Empty, so the Photos section is hidden. To bring it back, add
//  entries like this one. width and height are the image's real
//  pixel size, which lets the browser reserve the space.
//
//  { src: "images/golf.webp", alt: "Matt teeing off",
//    caption: "Golf", width: 1000, height: 1333 },
// ------------------------------------------------------------
export const photos = [];

// Characters (looks and traits) get added here in Stage 2.
