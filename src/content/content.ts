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
import tradingBotArt from '@/assets/projects/trading-bot.svg';
import { todo } from './copy';
import type { ContactDetails, ExperienceEntry, Photo, Project, SkillGroup } from './types';

export const contact: ContactDetails = {
  email: todo('the email address you want employers to use'),
  resume: todo('your résumé as a PDF'),
  linkedin: 'https://www.linkedin.com/in/mattjsjr',
  github: 'https://github.com/Mattjsjr',
  formKey: todo('a free access key from web3forms.com, to turn this form on'),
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
      problem: todo('what bugged you about existing draft tools'),
      decisions: todo('one or two choices you made, and why'),
      result: todo('how it turned out, with a number if you have one'),
    },
  },
  {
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
  },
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
      problem: todo('the question you set out to answer'),
      decisions: todo('the data and model you picked, and why'),
      result: todo('how close the predictions were'),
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
      problem: todo('what the business needed'),
      decisions: todo('one or two choices you made, and why'),
      result: todo('what happened after launch'),
    },
  },
  {
    id: 'tic-tac-toe',
    size: 'small',
    title: 'Tic Tac Toe',
    summary: 'The classic game, playable in the browser.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    links: [
      { label: 'Play it', url: 'https://mattjsjr.github.io/TicTacToe/' },
      { label: 'See the code', url: 'https://github.com/Mattjsjr/TicTacToe' },
    ],
  },
];

/** Newest first. */
export const experience: readonly ExperienceEntry[] = [
  {
    title: todo('your current job title'),
    place: todo('company'),
    dates: todo('start date to present'),
    detail: todo('one thing you built or improved there, with a number if you can'),
  },
  {
    title: "Bachelor's degree, Software Engineering",
    place: 'UVU',
    dates: todo('graduation year'),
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
