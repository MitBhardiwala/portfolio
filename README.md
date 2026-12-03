# mitbh.in: personal portfolio

The personal portfolio of Mitkumar Bhardiwala, built with React, TypeScript, Vite, Tailwind CSS and Motion.

Live at **https://mitbh.in**

## Development

```bash
npm install
npm run dev        # start the dev server
npm run build      # type-check and build to dist/
npm run preview    # serve the production build locally
npm run lint
npm run format
```

## Updating content

All content lives in typed data files, so most updates don't touch any component:

| What                                             | File                                    |
| ------------------------------------------------ | --------------------------------------- |
| Name, hero text, contacts, socials, about, stats | `src/data/profile.ts`                   |
| Experience, education, skills                    | `src/data/resume.ts`                    |
| Projects (`featured: true` gets a large card)    | `src/data/projects.ts`                  |
| Certifications                                   | `src/data/certifications.ts`            |
| Downloadable resume                              | `public/Mitkumar_Bhardiwala_Resume.pdf` |

It's a single scrolling page. Each section has a link: `/#about`, `/#experience`, `/#projects`, `/#skills`, `/#education`, `/#contact`. Links from the old tabbed site (`/#resume`, `/#portfolio`, `/#certification`) redirect to the matching section.

## Design

- Theme colours are CSS variables in `src/index.css`. Change `--accent` to re-colour the whole site.
- Light and dark themes follow the visitor's system setting until they use the toggle.
- Animations use [Motion](https://motion.dev) and are turned off for visitors who set "reduce motion".

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which lints, type-checks and builds the site, then copies `dist/` to the EC2 server with `scp`.

## Credits

Originally based on the open-source vCard portfolio template.
