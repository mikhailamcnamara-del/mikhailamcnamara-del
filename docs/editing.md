# Editing the portfolio

The root [README](../README.md) is the portfolio visitors see on GitHub. Edit it on GitHub to update the text or feature images. Add images under `public/studio/`, then embed them in the README with relative paths and descriptive alt text.

The optional website uses the [GitHub Samples Gitfolio template](https://github.com/github-samples/gitfolio) with Next.js and Tailwind CSS. Its artwork and copy are set in the `portfolio` object in [app/page.tsx](../app/page.tsx). Use a path relative to `public/` with a leading slash, such as `/studio/painting.webp`. You can give each image its width and height to preserve its proportions while it loads.

## Preview locally

```sh
npm ci
npm run dev
```

Open `http://localhost:3000` to preview. Run `npm run build` to create a static export in `out/`.

## GitHub Pages

The README displays directly on GitHub. To publish the separate website, choose **GitHub Actions** under **Settings → Pages** when Pages is available for the repository, then run **Deploy Next.js site to Pages** from the Actions tab.

The Gitfolio template is distributed under the [MIT License](../LICENSE).
