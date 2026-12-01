# Mikhaila McNamara’s Gitfolio

An abstract-art portfolio shell based on the [GitHub Samples Gitfolio template](https://github.com/github-samples/gitfolio). It uses Next.js, Tailwind CSS, and GitHub Pages. The template is distributed under the [MIT License](LICENSE).

## Add your content

Open `app/page.tsx` and edit the `portfolio` object at the top of the file.

- **Intro and about.** Edit `intro`, `bio`, and `skills`.
- **Portrait.** Add your photo to `public/`, then add `portrait: { src: "/me.jpg", alt: "Mikhaila McNamara" }` to the object.
- **Projects.** Set each project’s title and description. Add a project image to `public/` and include an `image` object with its path and alt text. Use `href` for a link to the repository or demo and `tags` for any technologies you want to list.
- **Contact.** Edit `contact` and add links to `links`. Your GitHub profile is already included.

## Preview locally

```sh
npm ci
npm run dev
```

Open `http://localhost:3000` to preview. Run `npm run build` to create a static export in `out/`.

## Publish with GitHub Pages

In the GitHub repository, open **Settings → Pages** and choose **GitHub Actions** as the source. Then run **Deploy Next.js site to Pages** from the Actions tab, or push an update to `main`. The workflow uses the Pages base path for the repository and its media files.
