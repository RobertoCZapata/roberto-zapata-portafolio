import type { Content } from './types'

export const en: Content = {
  meta: {
    title: 'Roberto Zapata · Senior Frontend Engineer',
    description:
      "Senior frontend engineer with 8+ years in React and TypeScript. Currently on Ticketmaster's Event Discovery Platform, and co-founder of Doit, an AI coach for endurance athletes.",
    doitTitle: 'Doit case study · Roberto Zapata',
    doitDescription:
      'How I co-founded and built Doit: a 46-page Next.js web app, a React Native app for iOS and Android, and an AI coach chat, on one FastAPI backend.',
  },
  nav: {
    results: 'Results',
    doit: 'Doit',
    experience: 'Experience',
    toolkit: 'Toolkit',
    contact: 'Contact',
    skip: 'Skip to content',
    switchTo: 'Español',
  },
  hero: {
    kicker: 'Roberto Zapata · Senior Frontend Engineer',
    cta: 'Email me',
    secondary: 'Read the Doit case study',
    before: 'Frontend engineer. Built for',
    marked: 'on-sale day.',
    lede: "I'm Roberto Zapata. I build React and TypeScript interfaces on Ticketmaster's Event Discovery Platform, where a major on-sale brings millions of fans to the site at once. Outside work I co-founded Doit, an AI coach for endurance athletes, and I train for triathlons with it.",
  },
  splits: {
    heading: 'Results',
    note: 'Four numbers from the last five years, read like race splits.',
    items: [
      {
        label: 'Split 01',
        value: '−35%',
        title: 'Page load on high-traffic event pages',
        detail: 'Ticketmaster · code splitting, lazy-loaded routes, React render work',
      },
      {
        label: 'Split 02',
        value: '85%+',
        title: 'Test coverage, with 30% fewer production incidents',
        detail: 'Ticketmaster · Jest, React Testing Library, Cypress, Playwright',
      },
      {
        label: 'Split 03',
        value: '−40%',
        title: 'Server requests after moving data fetching to RTK Query',
        detail: 'Ticketmaster · Redux Toolkit caching',
      },
      {
        label: 'Split 04',
        value: '950+',
        title: 'Jest tests behind the Doit mobile app',
        detail: 'Doit · React Native and Expo, iOS and Android from one codebase',
      },
    ],
  },
  doitTeaser: {
    eyebrow: 'Case study · Dec 2025 to now',
    title: 'Doit, an AI coach that reads your watch',
    body: 'Co-founder and engineer. A 46-page Next.js web app in production, a React Native app in beta, and one FastAPI backend behind both.',
    cta: 'Read the case study',
    shotAlt: "Doit's Today screen: the daily verdict with readiness, HRV and sleep, next to the planned session",
  },
  building: {
    heading: 'Also building',
    note: 'Not finished yet. Shown as it stands today.',
    items: [
      {
        name: 'iPROVA',
        tagline: 'Operations platform for a law firm',
        status: 'In progress',
        period: 'Jul 2026 to now',
        role: 'Design and engineering',
        summary:
          'The public site, a client area and the internal panel of a criminal law firm in Colombia, plus an AI analyzer for urgent constitutional claims (tutelas), which have court deadlines counted in hours and days.',
        points: [
          'Internal panel for cases, tasks per team member and fee tracking, with role-based access.',
          'Client area where each client signs in to follow their case and download payment receipts as PDF.',
          'Analyzer that reads the PDF of a claim with the Claude API, validates the structured result against a schema, computes the response deadline in Colombian business days and drafts the reply as a Word document for the lawyer to complete.',
          'Every milestone starts as a written spec and an architecture decision record, and lands through pull requests with CI.',
        ],
        stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Drizzle', 'Auth.js', 'Claude API', 'Vitest', 'Playwright'],
      },
    ],
  },
  experience: {
    heading: 'Experience',
    roles: [
      {
        company: 'Globant',
        title: 'Senior Frontend Developer',
        period: 'Apr 2021 to now',
        place: 'Remote',
        summary: 'Assigned to US and global brands in entertainment, media and retail, working remotely with US teams.',
        clients: [
          {
            client: 'Ticketmaster (Live Nation)',
            context: 'Event Discovery Platform · current',
            stats: [
              { value: '−35%', label: 'page load time' },
              { value: '85%+', label: 'test coverage' },
              { value: '−40%', label: 'server requests' },
            ],
            points: [
              'Sped up high-traffic event pages with code splitting, lazy-loaded routes, React render optimization and RTK Query caching, improving LCP and CLS.',
              'Built the test suites: Jest and React Testing Library, Cypress for ticket purchase flows and Playwright for cross-browser regression. Production incidents dropped 30%.',
              'Build and maintain 50+ reusable UI components in TypeScript strict mode, in an npm workspaces monorepo with GitHub Actions CI. I also mentor one engineer on the team.',
              'Shipped Face Value Resale and Platinum offer modules, Smart Queue request headers, and GA4 ecommerce tracking for international on-sales.',
            ],
          },
          {
            client: 'Disney / ABC News',
            context: 'Samsung Tizen Smart TV',
            points: [
              'Led the migration of a legacy Smart TV codebase to React, TypeScript and Kepler, inside the memory and performance limits of TV hardware.',
              'Diagnosed and fixed rendering bottlenecks and memory leaks reported by Samsung Tizen QA.',
            ],
          },
          {
            client: "L'Occitane NA and Palacio de Hierro",
            context: 'Salesforce B2C Commerce Cloud',
            stats: [{ value: '~12%', label: "conversion lift at L'Occitane NA" }],
            points: [
              'Refactored legacy checkout code into components and added a suggested-products module.',
              'Implemented ADA and WCAG 2.1 AA fixes across landing pages with semantic HTML and ARIA.',
            ],
          },
        ],
      },
      {
        company: 'INDRA',
        title: 'Frontend Developer',
        period: 'Dec 2020 to Apr 2021',
        place: 'Remote',
        line: 'Validation flows for 10+ financial forms with React Hook Form and Yup, with 30% fewer input errors. Migrated 30+ class components to Hooks and fixed 50+ iOS-specific bugs.',
      },
      {
        company: 'Tecno.co',
        title: 'Frontend Developer',
        period: 'Feb 2020 to Dec 2020',
        place: 'Colombia',
        line: 'Rebuilt the UI of 4+ internal platforms with Atomic Design, Angular and Bootstrap.',
      },
      {
        company: 'ASOPENESSA',
        title: 'Frontend Developer',
        period: 'Jan 2019 to Feb 2020',
        place: 'Colombia',
        line: 'Refactored 20+ class components to React Hooks and built reusable form components with Formik and Yup.',
      },
      {
        company: 'Droes',
        title: 'Junior Frontend Developer',
        period: 'Jan 2018 to Dec 2018',
        place: 'Colombia',
        line: 'Built 10+ UI modules with React and Redux for three internal management systems.',
      },
    ],
  },
  toolkit: {
    heading: 'Toolkit',
    groups: [
      { name: 'Core', items: ['TypeScript', 'React', 'Next.js', 'Redux Toolkit', 'RTK Query', 'TanStack Query', 'React Hook Form', 'React Native', 'Expo', 'Node.js', 'Python'] },
      { name: 'Backend and data', items: ['FastAPI', 'LangChain', 'PostgreSQL', 'Redis', 'Drizzle', 'Auth.js'] },
      { name: 'Testing', items: ['Jest', 'React Testing Library', 'Playwright', 'Cypress', 'Vitest', 'MSW'] },
      { name: 'Performance and accessibility', items: ['Core Web Vitals', 'Code splitting', 'Lazy loading', 'WCAG 2.1 AA', 'Semantic HTML', 'ARIA'] },
      { name: 'Styling', items: ['CSS', 'Sass', 'Styled Components', 'Tailwind CSS', 'Chakra UI'] },
      { name: 'Tooling', items: ['GitHub Actions', 'npm workspaces', 'pnpm', 'Turborepo', 'Mapbox', 'GA4', 'Figma'] },
      { name: 'AI-assisted development', items: ['Claude Code', 'Claude API', 'Cursor', 'Spec-driven development', 'Model Context Protocol'] },
    ],
    certsHeading: 'Certifications',
    certsIssuer: 'Anthropic Academy, 2026',
    certs: [
      'Claude Code in Action',
      'Introduction to Model Context Protocol',
      'Claude Platform 101',
      'Claude Code 101',
      'Introduction to Claude Cowork',
      'Claude 101',
    ],
    educationHeading: 'Education',
    education: 'Technologist in Electronics Engineering, Unidades Tecnológicas de Santander, 2012',
    languagesHeading: 'Languages',
    languages: 'Spanish (native) · English (B2+, five years working daily with US teams)',
  },
  contact: {
    heading: 'Hiring for a frontend role?',
    body: 'I work remotely from Bucaramanga, Colombia (GMT-5), which overlaps the full US working day. Email is the fastest way to reach me.',
    emailLabel: 'Email',
    elsewhere: 'Elsewhere',
  },
  footer: {
    built: 'Built with Next.js and plain CSS. No tracking.',
    source: 'Source on GitHub',
  },
  doit: {
    back: 'Back to home',
    eyebrow: 'Case study · Co-founder and engineer · Dec 2025 to now',
    title: 'Doit: an AI coach that reads your watch and explains your training',
    intro:
      'Doit is an endurance training platform for running, cycling, swimming and triathlon. It builds your season backward from your race, reads what your watch records, and tells you in plain language how the session went and what to do tomorrow. I co-founded it and build it in a two-engineer team.',
    facts: [
      { value: '46', label: 'pages in the web app, live in production' },
      { value: '3', label: 'frontends on one backend: athlete web, coach web, mobile' },
      { value: '950+', label: 'Jest tests on mobile' },
      { value: '65%', label: 'web coverage with Vitest and MSW' },
    ],
    problem: {
      heading: 'The problem',
      paragraphs: [
        'A training plan downloaded from the internet does not know your week. A watch gives you dozens of numbers after every session and no sentence that says what they mean. Most amateur athletes sit between the two: a generic plan on one side, raw data on the other.',
        'Doit closes that gap. You tell it your race and the days you can train. It builds the season, sends each session to your Garmin, and after you train it answers two questions: how did it go, and at what cost.',
      ],
    },
    role: {
      heading: 'What I built',
      intro: 'I work across the three frontends and the contracts they share with the API.',
      points: [
        'The athlete web app: 46 responsive pages in Next.js, React and TypeScript, with TanStack Query for server state.',
        'The mobile app for iOS and Android from one React Native and Expo codebase, with an offline-first architecture. It is in store beta testing.',
        'The AI coach chat with streaming responses on web and mobile, on top of an LLM backend built with LangChain.',
        'Training calendar, Mapbox route maps, social feed and in-app notifications on both platforms.',
        'The test suites: Vitest and MSW on web, Jest on mobile, Playwright for end-to-end flows.',
      ],
    },
    screens: {
      heading: 'The product',
      note: 'Real screens from my own account. The interface is in Spanish, the first market.',
      web: [
        {
          src: '/doit/today-verdict.webp',
          width: 2168,
          height: 1392,
          alt: 'Today screen with a verdict headline, readiness 91, HRV 57 and sleep 7:30, and the planned easy run',
          caption: 'Today. One verdict, then the reasons: readiness, HRV against your own baseline, and sleep. The planned session sits next to it.',
        },
        {
          src: '/doit/session-cost.webp',
          width: 1216,
          height: 1128,
          alt: 'Session analysis for a long run showing heart rate zones and 0.5% aerobic drift',
          caption: 'After a session. "At what cost?" places your average and peak heart rate on your zones and explains aerobic drift in one sentence.',
        },
        {
          src: '/doit/season.webp',
          width: 1224,
          height: 963,
          alt: 'Season card counting 175 days to a half marathon, with the training phases on a timeline',
          caption: 'The season. Phases are laid out backward from the goal race, with today marked on the line.',
        },
      ],
      mobile: [
        {
          src: '/doit/mobile-today.webp',
          width: 780,
          height: 1694,
          alt: 'Mobile home screen with the goal race countdown, season phases and this week',
          caption: 'Mobile home: the race you are training for, where you are in the season, and today.',
        },
        {
          src: '/doit/mobile-coach.webp',
          width: 780,
          height: 1694,
          alt: 'Mobile chat where the AI coach confirms two sessions were changed and synced to Garmin',
          caption: 'Coach chat: ask for a change, and the coach edits the calendar and syncs it to the watch.',
        },
      ],
    },
    architecture: {
      heading: 'Architecture',
      intro: 'One pnpm and Turborepo monorepo. Three frontends talk to one API through a shared package of contract types.',
      clients: [
        { name: 'Athlete web', tech: 'Next.js · TanStack Query' },
        { name: 'Coach web', tech: 'Next.js' },
        { name: 'Mobile app', tech: 'React Native · Expo' },
      ],
      contract: { name: 'Shared contract types', tech: 'TypeScript package used by all three' },
      api: { name: 'API and AI backend', tech: 'FastAPI · LangChain · PostgreSQL · Redis' },
      services: ['Garmin Health API', 'Apple Health (iOS)', 'FIT, TCX and GPX files', 'Mapbox'],
    },
    decisions: {
      heading: 'Decisions that shaped the frontend',
      items: [
        {
          title: 'Port the capability, not the layout',
          body: 'The mobile app is a deliberate subset of the web: the jobs an athlete does from a phone. When a feature moves to mobile we read the web page as a spec of data and actions, then design the screen natively. We rejected 1:1 parity early, and it kept the app small enough to test well.',
        },
        {
          title: 'Share contracts, never UI',
          body: 'Web runs on Chakra UI and mobile on React Native, so sharing components would mean fighting two rendering models. What the apps share is the request and response types. That is the layer where two clients drift apart from the API without anyone noticing.',
        },
        {
          title: 'The numbers are computed. The AI narrates',
          body: 'Zones, training load and drift come from a deterministic engine that can be audited and tested. The language model only explains them. On the frontend this means every sentence from the coach can sit next to the number it is talking about.',
        },
        {
          title: 'The coach asks before it changes your plan',
          body: 'Adjustments based on how you slept or recovered are proposals. They only lower the load, and they apply only when you accept. The UI treats a change to the calendar as something you confirm, never as something that happens to you.',
        },
        {
          title: 'Specs first, then code',
          body: 'We work spec-driven with Claude Code: a written spec per feature, then implementation and tests against it. For a two-person team it is what makes three frontends sustainable.',
        },
      ],
    },
    testing: {
      heading: 'Testing',
      body: 'A product that tells people how hard to train has to be right. The API is mocked at the network layer with MSW so web tests exercise real fetching and caching code.',
      items: [
        { value: '950+', label: 'Jest tests on the mobile app' },
        { value: '65%', label: 'coverage on web with Vitest and MSW' },
        { value: 'E2E', label: 'Playwright on the main web flows' },
      ],
    },
    cta: {
      heading: 'See it running',
      body: 'The web app is live and free during the beta.',
      button: 'Open Doit',
    },
  },
}
