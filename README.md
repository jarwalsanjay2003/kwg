# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## GitHub Pages hosting

The GitHub Pages workflow publishes a static copy of the channel and privacy pages. It preserves the Telegram invite and click-only Meta Pixel; it does not deploy server handlers or verified Telegram-join tracking.

1. Connect GitHub from **Lovable → Project Settings → Git → GitHub**. This creates a new repository; connecting an existing repository is not supported by Lovable Git sync.
2. In the GitHub repository, open **Settings → Pages → Build and deployment → Source**, and select **GitHub Actions**.
3. Open **Actions → Deploy landing page to GitHub Pages → Run workflow** on `main`. Future pushes to `main` deploy automatically.
4. Use the website URL shown in the deployment and in **Settings → Pages**. The workflow reads the repository path automatically, including root/user sites and project sites.

GitHub Pages websites are public. GitHub Free supports Pages for public repositories; a private repository requires a GitHub plan that supports private-repository Pages. Review repository visibility before changing it.

To verify a project-site build locally: `PAGES_BASE_PATH=/landing-page/ bun run build:pages`. Publish only `dist/pages/`, never `.env` or server output. GitHub Pages lacks the regional trace endpoint used by Lovable hosting, so advertising remains off unless the visitor accepts through inline Cookie settings; Global Privacy Control and refusal still block sending. Each deployment bundles the artwork from the existing public Lovable site, which must remain reachable during the build.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
