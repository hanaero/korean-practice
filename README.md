# 조각 · Jogak — Korean in Pieces

A small, standalone Korean learning web app built for visual, explanation-first learning. No dependencies, accounts, or paid APIs.

## Run locally

Use Node.js 22.12+ (22.x) or Node.js 24+. From the repository root:

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Use `npm run typecheck` to check the lesson data and app, or `npm run build` to type-check and build the static site into `dist/`. Use `npm run preview` to serve that production build locally.

## What's included

- **Short lessons** with examples in Korean, including a Sino-Korean numbers lesson covering digits, tens, hundreds, thousands, and prices.
- **Tap-to-explain word pieces**: nouns, particles, and verbs, with plain-English explanations and particle-form rules.
- **Consistent particle colours:** subject = green, object = coral, topic = blue, place/direction = purple. The app also labels roles in words, not only colour.
- **Three stages of support:** guided colour backgrounds, colour-only markings, and natural Korean.
- **Short practice questions** across the lessons. Hints and skips are allowed; there are no penalties.
- **Local progress tracking** using your browser's `localStorage` when permitted.

## Publish on GitHub Pages

In the repository’s **Settings → Pages**, set the build source to **GitHub Actions**. The Pages workflow checks the build on pull requests and deploys the static `dist/` output on pushes to `main`. Switch the source before merging this migration so Pages deploys compiled files.

The published app runs entirely in the browser. Progress is stored locally on the same browser and site origin.

## Editing lesson content

The Lessons tab shows lessons newest first. Set `createdAt` to an ISO 8601 UTC timestamp when adding a lesson. Lessons with the same timestamp keep their order from the registry.

Each Explore and Practise lesson has a `lesson.ts` in its own folder under `src/lessons/`. Start with an existing lesson:

- [Grammar lesson](src/lessons/who-does-what/lesson.ts) uses `kind: 'sentences'` and particle-colour hints.
- [Sino-Korean numbers lesson](src/lessons/sino-korean-numbers/lesson.ts) uses `kind: 'numbers'` and requires a written hint for each practice question.
- [Seven-day course](src/courses/seven-day.ts) uses one template per activity type. Set `type` to `explore`, `spot`, `choice`, `build`, or `recall` and TypeScript checks the fields for that activity.

A lesson exports its example definitions and its lesson plan. Example keys must be unique across lessons. Use those keys to choose the Explore order and reference examples from questions or course activities. Register the new lesson and its examples in `src/lessons/index.ts`, then run `npm run build`.

Keep existing lesson IDs, question order, and the order of course days and activities stable so earlier browser progress still points to the right content.

## Current limitations

- There is no audio or spaced-repetition scheduler yet.
- Progress is tied to the current browser and site origin, not synced between devices.
- Sentence content has been manually curated; it is not a general-purpose Korean parser.
- The app is designed for learning common particles, not as a complete Korean grammar reference.
