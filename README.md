# Aman Verma | Developer portfolio

[![Aman Verma’s portfolio preview featuring MockStar and NeuroTrade](./portfolio-preview.jpg)](https://aman-code31.github.io/)

## About

I’m a B.Tech Computer Science student in Delhi building full-stack apps with AI features.
I’m looking for internships in full-stack development or applied AI.

[Live portfolio](https://aman-code31.github.io/) · [Email](mailto:amani1231.aasram@gmail.com) · [LinkedIn](https://www.linkedin.com/in/aman-verma109/)

## Featured work

### MockStar · AI interview practice

I built the FastAPI Coach endpoint that retrieves past interview feedback before Gemini answers. I also contributed to sign-in, the database schema, résumé parsing, and computer vision integration.

**Stack:** Next.js, FastAPI, Supabase Auth, Postgres/pgvector, Gemini API, MediaPipe, OpenCV.

[Case study](https://aman-code31.github.io/#mockstar) · [App (sign-in required)](https://mockstar-7414.vercel.app/) · [Merged feedback chatbot PR](https://github.com/aryanassit/MOCKSTAR/pull/4) · [Illustrative Coach walkthrough](https://aman-code31.github.io/#mockstar-coach-example)

### NeuroTrade AI · Market research dashboard

I combined LSTM price forecasts and FinBERT headline sentiment in a React dashboard backed by FastAPI, with MongoDB for saved predictions and Gemini for written insights.

**Stack:** React, FastAPI, MongoDB, LSTM, FinBERT, Gemini API.

[Case study](https://aman-code31.github.io/#neurotrade) · [App (sign-in required)](https://ai-driven-stock-market-sentiment-pr.vercel.app/) · [Source](https://github.com/Aman-Code31/NeuroTrade-AI) · [Illustrative forecast walkthrough](https://aman-code31.github.io/#neurotrade-signal-example)

## How this site is built

- **React + Vite:** The production build prerenders the page to HTML for GitHub Pages. Visitors can read the content and use key links with JavaScript disabled.
- **Reduced motion:** The site respects `prefers-reduced-motion`, including disabling the animated cursor effect.
- **Automated checks:** `npm test` rebuilds the site and checks the generated HTML for key links and contact actions.

## Run locally

Use Node.js 22.12 or newer. The source is in [`react-portfolio/`](./react-portfolio/).

```sh
cd react-portfolio
npm ci
npm run dev
```

Run `npm test` to build and test, or `npm run build` followed by `npm run preview` to inspect the production build.

## Design credits

[Juncie](https://juncie.com/) inspired the large shortcut cards. The [Developer Portfolios collection](https://github.com/emmabostian/developer-portfolios) was a source of design references.
