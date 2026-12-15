<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application structure
- Keep the channel page at the index route and its visual variants in the global design system so the reference design stays consistent across screen sizes.
- Leave external channel destinations unset until the owner supplies a real URL; never substitute an unrelated Telegram channel.
- Keep browser advertising tracking in a client-initialized module; outbound Telegram clicks must never count as verified subscriptions because the browser cannot observe channel membership.
- Gate Meta initialization and sends through the shared consent module, and keep regional advertising choices separate from analytics; refusal and Global Privacy Control must stop further sending.
- Dispatch manual TelegramLinkClick events from the shared Telegram-opening handler, not initialization or copying, so measurement reflects outbound actions without implying membership.
- Keep GitHub Pages generation opt-in via GITHUB_PAGES, prerender only the public channel and privacy routes, and deploy only client output; GitHub Pages cannot run server handlers.
- Use the build base URL for router navigation and public asset links so repository subpaths work without changing Lovable hosting.
- Separate GitHub Pages upload and deployment into dependent jobs so publishing waits for artifact availability and failed deploy retries do not upload duplicates.
