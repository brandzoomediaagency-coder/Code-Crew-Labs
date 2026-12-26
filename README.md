# Code Crew Labs

The website for Code Crew Labs, New Delhi.

```bash
npm install
npm run dev
```

| What | Where |
| --- | --- |
| Phone, WhatsApp, email | `src/content/site.ts` |
| Page text | `src/content/` |
| Client projects, hidden until each client agrees | `src/content/projects.ts` |
| Email and analytics settings | environment variables, listed in `.env.example` |
| Rules for changes | `CLAUDE.md` |
| Design | `docs/design-plan.md` |
| How to launch on Hostinger | `docs/launch.md` |
| What to do after launch | `docs/after-launch.md` |

## Run it as on the server

```bash
npm run build
npm start
```

Node 22. The contact form needs a running Node.js server, so the site cannot be uploaded as plain files.
