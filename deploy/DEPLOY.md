# Deploying the prebuilt site

Neither host deploys from GitHub. Build locally, then upload the files in `dist/`.

## Prepare

```
npm run release:prep
```

This builds `dist/`, runs `npm run check:links`, and writes the upload bundles to
`/workspace/rootward/deploy-bundles/`:

- `cf-manifest.json` and `cf-batch-NN.json`: Cloudflare Pages Direct Upload batches (8 files or fewer each).
- `vercel-files.json`: the built files for the Vercel mirror.
- `vercel-project-settings.json`: the Vercel build settings to send with the deployment (copied from `deploy/vercel-project-settings.json`).

After uploading every Cloudflare batch, check Cloudflare's check-missing result before creating the deployment.

## Vercel mirror: static settings are required

The files uploaded to Vercel are already built. Use these `projectSettings` on every Vercel deployment of the mirror:

```json
{
  "buildCommand": "",
  "installCommand": "",
  "outputDirectory": ".",
  "framework": null
}
```

- Always copy them from `deploy/vercel-project-settings.json` or from `deploy-bundles/vercel-project-settings.json`.
- Never send `null` for `buildCommand`, `installCommand` or `outputDirectory`. `null` makes Vercel fall back to the project's Astro build, which fails on the prebuilt files. This failed in Growth Cycle 2, Batch 5 and Growth Cycle 7.
- `framework: null` means no framework preset.

## After deploying

Check that each changed URL returns HTTP 200 on https://rootward-seo.pages.dev and on https://rootward-seo.vercel.app, that canonicals point to rootward-seo.pages.dev, and that `/sitemap-0.xml` lists the expected number of URLs. A pushed commit is not a live page.
