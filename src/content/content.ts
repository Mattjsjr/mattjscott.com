/**
 * Everything on the page that changes over time. Edit this file, not the
 * components. TypeScript checks every entry against the shapes in types.ts.
 *
 * Use todo('...') for anything unfinished. It shows as a yellow note under
 * `npm run dev` and never appears on the live site.
 */
import awConcreteArt from '@/assets/projects/aw-concrete.svg';
import mlbPredictionsArt from '@/assets/projects/mlb-predictions.svg';
import perfectTeamArt from '@/assets/projects/perfect-team.svg';
import type { ContactDetails, ExperienceEntry, Photo, Project, SkillGroup } from './types';

export const contact: ContactDetails = {
  resume: '/Matt_Scott_Resume.pdf',
  linkedin: 'https://www.linkedin.com/in/mattjsjr',
  github: 'https://github.com/Mattjsjr',
  formKey: '4926cff1-b100-4d9a-ad9d-e6d57d3151b3',
};

/** Order matters: reviewers open the first project most. */
export const projects: readonly Project[] = [
  {
    id: 'perfect-team',
    size: 'large',
    title: 'Perfect Team',
    summary:
      "A full-stack fantasy football app. Enter your league's roster spots and scoring rules, and it works out the most valuable players for that exact league.",
    tech: ['Next.js', 'TypeScript', 'Python', 'Flask'],
    picture: {
      src: perfectTeamArt,
      alt: 'Cartoon of a football flying over goalposts in front of mountains',
    },
    links: [{ label: 'Open the app', url: 'https://perfect-team-three.vercel.app/' }],
    story: {
      problem: 'I wanted to win my fantasy football league, without paying for tools',
      decisions:
        'Python is my favorite for data crunching, so I used that as a backend. The frontend was built with Reach and TypeScript.',
      result:
        'My replacement-score projections were moderately accurate, being r = 0.53 across my top 150 offensive players.',
    },
  },
  /*   {
    id: 'trading-bot',
    size: 'normal',
    title: 'The Trading Bot',
    summary: 'A trading bot written in C++.',
    tech: ['C++'],
    picture: { src: tradingBotArt, alt: 'Cartoon robot waving beside a rising stock chart' },
    links: [{ label: 'See the code', url: 'https://github.com/Mattjsjr/the-trading-bot' }],
    story: {
      problem: todo('what you wanted the bot to do'),
      decisions: todo('the strategy, and why you chose C++'),
      result: todo('what works today and what you learned'),
    },
  }, */
  {
    id: 'mlb-predictions',
    size: 'normal',
    title: 'MLB Win Predictions',
    summary: 'Predicts MLB wins with predictive modeling in Python.',
    tech: ['Python'],
    picture: {
      src: mlbPredictionsArt,
      alt: 'Cartoon ballpark with baseballs rising along a trend line',
    },
    links: [
      {
        label: 'See the code',
        url: 'https://github.com/Mattjsjr/Predicting-Wins-with-Predictive-Modeling',
      },
    ],
    story: {
      problem: "I wanted to see for myself which stats predicted a team's success the most.",
      decisions: 'I used linear regression and scraped 30 years of baseball data.',
      result: 'The model gets an R2 score of 80%.',
    },
  },
  {
    id: 'aw-concrete',
    size: 'normal',
    title: 'AW Concrete',
    summary:
      'A website for a concrete business, with services, about and contact pages and a button to get a quote.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    picture: {
      src: awConcreteArt,
      alt: 'Cartoon cement mixer truck pouring a slab in front of mountains',
    },
    links: [{ label: 'Visit the site', url: 'https://awconcreteut.netlify.app/' }],
    story: {
      problem: 'Their legacy site was outdated and expensive',
      decisions:
        'The tools I used revlolved around what worked best with Netlify so their site could be hosted for free.',
      result: 'They were able to save $40/month and move away from shopify.',
    },
  },
];

/** Newest first. */
export const experience: readonly ExperienceEntry[] = [
  {
    title: 'Technical Support Engineer (Corporate)',
    place: 'Canopy',
    dates: 'April 2026 - Current',
    detail:
      'Assigned specifically to handle cases for our corporate and enterprise customers. I diagnose bugs with QA and engineering by tracing application errors and API request/response payloads in Datadog and Sentry.',
  },
  {
    title: 'Customer Support Tier 1',
    place: 'Canopy',
    dates: 'July 2025 - April 2026',
    detail:
      'Closed 3,000 support chats and made several contributions to internal troubleshooting documenatation.',
  },
  {
    title: "Bachelor's degree, Software Engineering",
    place: 'UVU',
    dates: '2022 - 2025',
  },
];

/** Only list what you'd be happy to be asked about. */
export const skillGroups: readonly SkillGroup[] = [
  { name: 'Languages', skills: ['TypeScript', 'JavaScript', 'Python', 'C++'] },
  { name: 'Web', skills: ['React', 'Next.js', 'Flask', 'HTML', 'CSS', 'Sass'] },
  { name: 'Spoken', skills: ['English', 'Japanese (日本語)'] },
];

/** While this is empty, the Photos section doesn't render. */
export const photos: readonly Photo[] = [];
