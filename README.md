# mattjscott.com

My portfolio site, built with React, TypeScript and Vite. The page is one walk down a mountain, and every scene on it is drawn in SVG.

## Run it

Needs Node 22.12 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:5173.

| Command              | What it does                                         |
| -------------------- | ---------------------------------------------------- |
| `npm run dev`        | Starts the site with live reload                     |
| `npm run check`      | Formatting, lint, types and tests, the same as CI    |
| `npm run test:watch` | Re-runs tests as files change                        |
| `npm run format`     | Formats every file                                   |
| `npm run build`      | Type-checks, then writes the production site to dist |
| `npm run preview`    | Serves that production build locally                 |

## Where things live

```
src/
  content/      What the page says, and its types. Most edits happen here.
  sections/     The parts of the page, top to bottom.
  features/     Behavior with its own state and logic: calm mode, contact form.
  components/   Small pieces used by more than one section.
  hooks/        Reusable React hooks.
  styles/       Design tokens, fonts and global element styles.
  assets/       Images and fonts that get bundled.
public/         Files served exactly as they are.
```

Styles, tests and components sit next to each other.

## Editing the content

Projects, experience, skills, contact details and photos are all in `src/content/content.ts`. Mark anything unfinished with `todo('...')`. It shows as a yellow note in development and is left out of production builds.

## Contact form

Messages go through [Web3Forms](https://web3forms.com), because Firebase's free plan can't send email. Its access key is `contact.formKey` in `content.ts`. The key is public by design, since all it can do is send mail to one inbox. Without a key, the form is left out of production builds.

## Decisions

- **Calm mode is a small store outside React.** Components read it with `useSyncExternalStore`, and code that isn't React can read the same store. The switch is marked "coming soon" for now, so the site follows the visitor's "reduce motion" setting.
- **CSS Modules and custom properties.** Class names can't clash, and shared colors live in `tokens.css`.
- **Built-in elements first.** Expanding sections use `<details>`, so keyboard and screen reader support comes with them.

## Deployment

GitHub Actions runs `npm run check` and a build on every pull request, then posts a preview link. Merging to `main` deploys to Firebase Hosting.
