# Preview the OpenDPD homepage

To run OpenDPD experiments, open [Studio](https://opendpd.com/studio/) or follow the [Python installation guide](https://lab-emi.github.io/OpenDPD/install/). The commands here are for website contributors.

## Develop

From this checkout, use Node.js 22.22.2 or a compatible later Node 22 release with npm.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Edit `src/App.jsx` for homepage text. Stop the server with Ctrl+C.

## Check the production build

```sh
npm run lint
npm run build
npm run preview
```

Open the preview on a desktop and at a narrow viewport. Verify that installation commands wrap, the notebook opens the maintained GitHub file, and the documentation links reach the intended sections. Try the PA and DPD commands from an empty directory with the published package. Check both models' settings if you change the example.

A local Vite build produces the homepage in `dist/`. The [deployment workflow](DEPLOYMENT.md) adds `dist/studio/` from a separate checkout. Check Studio navigation on the combined build. Launch a real public session only on the canonical origin.
