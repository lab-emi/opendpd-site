# OpenDPD website

[OpenDPD](https://opendpd.com/) introduces power amplifier modeling and digital predistortion, links to the [hosted Studio](https://opendpd.com/studio/) and provides a quick start for the published Python package.

| To change | Edit |
| --- | --- |
| Homepage text, commands, research links and navigation | `src/App.jsx` |
| Search and social metadata | `index.html` |
| Homepage screenshots and logos | `public/` |
| Studio and its API | [OpenDPD](https://github.com/lab-emi/OpenDPD) |
| [Documentation](https://lab-emi.github.io/OpenDPD/) | [OpenDPD documentation sources](https://github.com/lab-emi/OpenDPD/tree/main/docs) |

## Work locally

Use Node.js 22.22.2 or a compatible later version of Node 22 and npm. From this checkout, run the following commands.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. The development server serves the homepage only. See [Quick start](QUICK_START.md) for production preview and link checks.

## Update the project information

- Keep `RELEASE`, the Python range, notebook link and sample commands aligned with the [installation guide](https://lab-emi.github.io/OpenDPD/install/). A wheel user has `opendpd` and `opendpd-cli` available. The file `main.py` belongs to a source checkout.
- Verify hosted limits and deletion behavior against the [operator guide](https://lab-emi.github.io/OpenDPD/architecture/public-studio/) and [user guide](https://lab-emi.github.io/OpenDPD/guides/server-load/).
- Quote Arena results from the [published configuration table](https://lab-emi.github.io/OpenDPD/performance/arena-reference-results/). Include the dataset, evaluation method, seed aggregation and model size. Keep [paper reproduction](https://lab-emi.github.io/OpenDPD/reproducing/) separate.

## Publish

[Deployment](DEPLOYMENT.md) explains the combined Pages build, the public Cloudflare Worker and rollback. Only the OpenDPD repository publishes the MkDocs site. See [contribution guidance](https://github.com/lab-emi/OpenDPD/blob/main/CONTRIBUTING.md) and the [project license](https://github.com/lab-emi/OpenDPD/blob/main/LICENSE).
