/**
 * =========================================================================
 * PROJECT DATA — Easy to expand!
 * To add a new project in the future, just copy one object below and paste
 * it into the `PROJECTS` array. Every project card and detail modal updates
 * automatically.
 * =========================================================================
 */

export const PROJECTS = [
  {
    id: 'llm-pipeline-explorer',
    title: 'LLM Pipeline Explorer',
    category: 'AI & Systems',
    tags: ['featured', 'ai', 'web'],
    badge: 'Featured Interactive Build',
    badgeTone: 'lavender',
    date: 'Nov 2026',
    status: 'Live Project',
    shortDescription:
      'An interactive educational web app that walks through how a large language model turns plain text into vocabulary IDs, tokens, embeddings, and similarity plots — right inside the browser.',
    fullDescription:
      'Built to make the inner steps of an LLM feel visual and approachable instead of mysterious. Type any text, build a custom vocabulary, watch sentences split into visual token chips, and compare simple spelling-based vectors against real semantic meaning embeddings reduced to 3D.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Plotly.js', 'Transformers.js'],
    illustration: 'llm',
    githubUrl: 'https://github.com/piushisharma/llm-pipeline-explorer',
    liveUrl: 'https://llm-pipeline-explorer-nu.vercel.app/',
    highlights: [
      'Builds a word vocabulary with frequency counts and numeric IDs from user input.',
      'Visualizes tokenization with interactive token chips.',
      'Generates spelling vectors and in-browser meaning embeddings using Hugging Face Transformers.js.',
      'Computes cosine similarity to highlight closest pairs and nearest sentences.',
      'Plots an interactive 3D-reduced embedding chart via Plotly.js.'
    ],
    learnings: [
      'Understanding how computers cannot read raw text — everything begins with mapping words and pieces into numbers.',
      'Seeing the real difference between comparing words by spelling versus comparing them by semantic meaning.',
      'Practicing DOM manipulation, modular JavaScript functions, and integrating browser-based ML libraries without a backend.'
    ],
    note: 'Single-file HTML/CSS/JS interactive explorer deployed on Vercel.'
  },
  {
    id: 'digital-detective',
    title: 'The Digital Detective',
    category: 'SnAI Coursework',
    tags: ['ai', 'systems'],
    badge: 'SnAI Mini System Report',
    badgeTone: 'sage',
    date: 'Nov 2026',
    status: 'Completed Missions 00–08',
    shortDescription:
      'A hands-on computer systems investigation exploring hardware, terminal CLI, operating systems, how programs run, binary & text encoding, Git workflows, and networking.',
    fullDescription:
      'My independent learning assignment for SnAI (System and AI): "The Digital Detective — Explore Your Computer • Build a Mini System Report." Each mission was executed directly on macOS with sanitized terminal logs, small Python scripts, and step-by-step Git commits.',
    tech: ['Python 3', 'macOS Terminal', 'Git & GitHub', 'Markdown'],
    illustration: 'detective',
    githubUrl: 'https://github.com/piushisharma/digital-detective-8410',
    liveUrl: null,
    highlights: [
      'Missions 00–01: Environment setup, hardware vs. software, and the IPOS model.',
      'Missions 02–03: Safe CLI navigation, file management, process IDs, and file permissions.',
      'Mission 04: Running Python code (hello.py) and comparing compilers vs. interpreters.',
      'Mission 05: Decimal, binary & hex conversions with ASCII/UTF-8 notes and number_converter.py.',
      'Missions 06–07: Branching, Pull Request workflow, DNS resolution, and web request lifecycles.',
      'Mission 08: Final verification review against the rubric with scrubbed terminal evidence logs.'
    ],
    learnings: [
      'Becoming much more comfortable working in the terminal instead of relying only on a GUI.',
      'Finally seeing how binary, hexadecimal, and character encodings actually map to everyday text.',
      'Practicing clean Git hygiene: feature branches, meaningful commits, and redacting private info before pushing.'
    ],
    note: 'Verified SnAI coursework repository with Missions 00 through 08 completed.'
  },
  {
    id: 'firstcommit',
    title: 'FirstCommit',
    category: 'Web & Open Source',
    tags: ['web', 'opensource', 'ai'],
    badge: 'Early Full-Stack MVP',
    badgeTone: 'blush',
    date: 'Oct 2026',
    status: 'Live MVP',
    shortDescription:
      'A retro-OS styled onboarding assistant created to help beginner programmers explore GitHub repos, understand file trees, find good first issues, and follow a 10-step contribution roadmap.',
    fullDescription:
      'An ambitious early MVP built while learning how full-stack apps connect together. It pairs a React + Vite frontend with an Express API, Supabase authentication, GitHub REST API integration via Octokit, and AI-guided explanations for navigating unfamiliar repositories.',
    tech: ['React 18', 'Vite', 'Express', 'Supabase', 'Octokit', 'Groq / Claude SDK'],
    illustration: 'firstcommit',
    githubUrl: 'https://github.com/piushisharma/firstcommit',
    liveUrl: 'https://firstcommit-indol.vercel.app/',
    highlights: [
      'Repo Explainer turning GitHub URLs into plain-English summaries and annotated folder maps.',
      'Interactive Codebase Explorer with collapsible file trees and beginner-friendly previews.',
      'Good First Issue Finder filterable by programming language and label.',
      '10-step First Contribution Roadmap checklist with progress tracking.',
      'Collaborative repo history including a merged documentation PR from a classmate.'
    ],
    learnings: [
      'How a frontend client, backend API routes, environment variables, and OAuth fit together in a monorepo.',
      'Debugging real deployment hiccups like SPA fallback routing on Vercel.',
      'Seeing firsthand why reading documentation carefully saves hours when integrating external APIs.'
    ],
    note: 'Built as an early learning MVP and deployed on Vercel.'
  },
  {
    id: 'web-dev-for-beginners',
    title: 'Web Dev for Beginners',
    category: 'Open Source',
    tags: ['opensource', 'web'],
    badge: 'Open-Source Fork & PRs',
    badgeTone: 'lavender',
    date: 'Dec 2026',
    status: '5 Open PRs Submitted',
    shortDescription:
      'My fork of nst-org/Web-Dev-For-Beginners — an open-source web development curriculum I am learning from while submitting documentation and verification pull requests.',
    fullDescription:
      'I did not create this original curriculum — it is forked from nst-org/Web-Dev-For-Beginners (24 lessons across 12 weeks). I use this fork to practice real collaborative open-source workflows: reading existing docs carefully, checking instructions, creating focused branches, and opening clear pull requests.',
    tech: ['Git', 'GitHub', 'Markdown', 'HTML', 'CSS', 'JavaScript'],
    illustration: 'opensource',
    githubUrl: 'https://github.com/piushisharma/Web-Dev-For-Beginners',
    liveUrl: null,
    highlights: [
      'PR #26: Added documentation for docsifytopdf.js (open, Dec 15, 2026).',
      'PR #27: Verified Typing Game claim in the Roadmap (open, Dec 16, 2026).',
      'PR #29: Documented CSS textarea height limitation (open, Dec 18, 2026).',
      'PR #35: Fixed browser extension installation instructions (open, Dec 19, 2026).',
      'PR #38: Improved code editor README (open, Dec 20, 2026).'
    ],
    learnings: [
      'How to fork a repository, keep feature branches clean, and submit scoped pull requests.',
      'That meaningful open-source contributions often start with clear docs, accurate instructions, and careful verification.',
      'How to read large real-world educational codebases without getting overwhelmed.'
    ],
    note: 'Attribution: Original curriculum belongs to nst-org/Web-Dev-For-Beginners (Microsoft Web-Dev-For-Beginners curriculum). My work consists of the fork and submitted pull requests listed above.'
  }
];

export const OPEN_SOURCE_PRS = [
  {
    repo: 'NST-DEVFORGE/DevForge',
    number: 198,
    title: 'Add profile metadata',
    state: 'merged',
    date: 'Oct 2026',
    url: 'https://github.com/NST-DEVFORGE/DevForge/pull/198'
  },
  {
    repo: 'NST-DEVFORGE/workbook',
    number: 83,
    title: 'Sign/piushisharma (DevForge 10 PR Journey workbook)',
    state: 'open',
    date: 'Oct 4, 2026',
    url: 'https://github.com/NST-DEVFORGE/workbook/pull/83'
  },
  {
    repo: 'nst-org/Web-Dev-For-Beginners',
    number: 38,
    title: 'F5-0248: Improve code editor README',
    state: 'open',
    date: 'Dec 20, 2026',
    url: 'https://github.com/nst-org/Web-Dev-For-Beginners/pull/38'
  },
  {
    repo: 'nst-org/Web-Dev-For-Beginners',
    number: 35,
    title: 'Fix browser extension installation instructions',
    state: 'open',
    date: 'Dec 19, 2026',
    url: 'https://github.com/nst-org/Web-Dev-For-Beginners/pull/35'
  },
  {
    repo: 'nst-org/Web-Dev-For-Beginners',
    number: 29,
    title: 'Document CSS textarea height limitation',
    state: 'open',
    date: 'Dec 18, 2026',
    url: 'https://github.com/nst-org/Web-Dev-For-Beginners/pull/29'
  },
  {
    repo: 'nst-org/Web-Dev-For-Beginners',
    number: 27,
    title: 'F2-0248: Verify Typing Game claim in Roadmap',
    state: 'open',
    date: 'Dec 16, 2026',
    url: 'https://github.com/nst-org/Web-Dev-For-Beginners/pull/27'
  },
  {
    repo: 'nst-org/Web-Dev-For-Beginners',
    number: 26,
    title: 'F1-0248: Documentation for docsifytopdf.js',
    state: 'open',
    date: 'Dec 15, 2026',
    url: 'https://github.com/nst-org/Web-Dev-For-Beginners/pull/26'
  }
];
