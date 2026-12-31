# IRTECO website

Vue 3 site for the Irrigation Training and Economic Empowerment Organization. Every page is built as finished HTML, and the content comes from Contentful.

**Changing text, photos, projects or news? You do not need this repository.** See [EDITING.md](EDITING.md).

## Run it on your computer

```sh
npm install
cp .env.example .env   # add the Contentful space ID and delivery token
npm run dev
```

`npm run build` makes the finished site in `dist/`.

## First-time setup

1. **Contentful forms.** In Contentful, create a personal access token (a management token) and put it in `.env` as `CONTENTFUL_MANAGEMENT_TOKEN`. Run `npm run setup:contentful`. It adds the missing forms, text and photos and never changes entries you already have. Delete the token afterwards.
2. **Netlify variables.** Keep `VITE_CONTENTFUL_SPACE_ID` and `VITE_CONTENTFUL_ACCESS_TOKEN` as they are now.
3. **Publish button.** In Netlify create a build hook, then in Contentful add a webhook that calls it when entries or assets are published, unpublished or deleted. After that, pressing Publish updates the site by itself.
4. **Contact form.** In Netlify turn on form detection, redeploy, and add an email notification for the form called `contact`.
5. **Domain.** Keep `irtecotz.org` as the primary domain in Netlify. Page addresses and the sitemap follow it. To use another, set `SITE_URL`.

## Where things are

| Folder | What it holds |
| --- | --- |
| `content/site.json` | Starting text, used for any section that has nothing published in Contentful |
| `scripts/fetch-content.mjs` | Gets the content from Contentful before each build |
| `scripts/setup-contentful.mjs` | Creates the Contentful forms |
| `src/views` | One file per page |
| `src/components` | Shared parts: header, footer, lists |
| `src/style.css` | All colours, type and layout. Colours are at the top |

If Contentful cannot be reached, the build stops and Netlify keeps the last good version online.
