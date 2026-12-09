## Summary

<!-- Brief description of the change -->

## Type

- [ ] New project added
- [ ] Project improved (a11y / responsive / images / deps)
- [ ] Showcase UI change
- [ ] Build / CI / tooling
- [ ] Security fix
- [ ] Docs

## Checklist

- [ ] `npm run manifest` regenerated `assets/projects.json` + `assets/js/projects.data.js` if a project was added/changed
- [ ] `npm run sass` recompiled showcase CSS if `assets/scss/*` changed
- [ ] `npm run build:apps` succeeds for every React project (9/9)
- [ ] No broken images / 404s in any `projects/<slug>/`
- [ ] No secrets (`.env`, API keys) committed
- [ ] Lighthouse / manual check passed for affected pages
