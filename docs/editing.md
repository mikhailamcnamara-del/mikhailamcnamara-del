# Editing the portfolio

The root [README](../README.md) is the portfolio visitors see on GitHub. Edit it on GitHub to update the text or feature images. Add images under `public/studio/`, then embed them in the README with relative paths and descriptive alt text.

The README uses [section links and a picture element](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax), a [Mermaid diagram](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams), and a [collapsible gallery](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/organizing-information-with-collapsed-sections). The studio reel uses `public/studio/studio-reel.gif`, with `public/studio/studio-reel-still.webp` for visitors who prefer reduced motion.

The [gallery animation source](../scripts/generate-art-motion.mjs) draws the contours and exports a GIF and a reduced-motion still. Regenerate both with `node scripts/generate-art-motion.mjs` using Node.js, FFmpeg with the `librsvg` decoder, and ImageMagick 7.

Regenerate the five [header animations](../scripts/generate-header-gifs.py) and their stills with `python scripts/generate-header-gifs.py` using Python and Pillow.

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
