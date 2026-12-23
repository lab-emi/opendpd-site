# Publishing the OpenDPD website

The homepage and Studio frontend share one static artifact. The [GitHub Actions workflow](.github/workflows/deploy.yml) builds it and deploys a copy to GitHub Pages. A separate Cloudflare Worker serves [opendpd.com](https://opendpd.com/) and [Studio](https://opendpd.com/studio/). A green Pages deployment alone leaves the current Worker serving its previous assets.

The [documentation](https://lab-emi.github.io/OpenDPD/) has its own workflow in the OpenDPD repository. The public API and GPU worker also have a [separate rollout](https://lab-emi.github.io/OpenDPD/architecture/public-studio/#deployment). Updating homepage text does not require restarting them.

## Build the combined site

1. Complete [local checks](QUICK_START.md), review the PR against the current branch and record the approved commit.
2. Check `STUDIO_REF` in this repository. Pin the full OpenDPD commit that matches the running API. For a homepage-only change, retain the existing approved reference. For a coordinated upgrade, verify the compute service first.
3. A push to `main` builds and deploys Pages. Manual dispatch accepts `studio_ref`, which overrides the repository variable for that run only. Supply an explicit reviewed reference if the variable is missing. Do not rely on the workflow’s historical fallback.
4. Save the successful run URL, website commit, Studio commit and `github-pages` artifact digest. Verify the archive before staging it for the public site.

The workflow installs the homepage dependencies with `npm ci`, builds `dist/`, then builds `frontend/` from the selected OpenDPD checkout using these settings.

```dotenv
VITE_STUDIO_MODE=web
VITE_API_ORIGIN=https://api.opendpd.com
VITE_BASE_PATH=./
```

The second build goes under `dist/studio/`. The combined artifact retains the homepage at `/` and includes `.nojekyll`. Keep API credentials, tunnel configuration and private service files out of the frontend.

## Publish on the public domain

- Record the serving Worker version and its asset binding. Compare the staged homepage against the reviewed build. For a homepage-only update, check that the deployed Studio application files are unchanged.
- Upload a new version using the verified static files. Preserve the existing Worker script, asset routing, custom domains and redirects. The canonical origin is `https://opendpd.com`. The `/studio` path needs the trailing slash for relative assets.
- Verify the new version and configuration before switching traffic. Keep the previous version available for rollback.

## Verify and recover

From a fresh browser session, check the homepage version, installation commands and study links. Open Studio through the homepage and check [build metadata](https://opendpd.com/studio/build-info.json) against the intended release. Verify that the client reaches the public API on the canonical origin. For a Studio change, follow the [service validation procedure](https://lab-emi.github.io/OpenDPD/architecture/public-studio/#deployment).

If the public check fails, route traffic back to the recorded Worker version and recheck both paths. For a source rollback, revert the website change through a reviewed PR and restore the earlier `STUDIO_REF` if it changed. Verify the replacement Pages artifact independently.

The Netlify and Vercel configuration files apply only to optional standalone previews. Those builds do not assemble the production Studio client or grant access to the hosted API.
