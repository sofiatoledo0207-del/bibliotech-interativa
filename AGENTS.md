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

## Project rules
- The deck lives in `src/deck/`: `code.ts` (original Python code, per-line notes, simulation logic), `quiz.ts`, `ui.tsx` (shared slide pieces), `slides.tsx` (slide components + `SLIDES` registry), `Deck.tsx` (shell). Why: adding a slide is one registry entry.
- Slides render at 1920x1080 inside `.slide-content` and scale to fit; on portrait phones a media query in `src/styles.css` turns the slide into a scrolling page with smaller `--slide-*` tokens. Why: one slide component serves projector and phone; never add a second scaling system.
- Slide type and spacing use the semantic classes and `--slide-*` tokens in `src/styles.css`, not Tailwind `text-*` sizes. Why: the tokens are the deck's master.
- `CODE` in `src/deck/code.ts` is the user's original code and is never edited; every non-blank line needs a `LINE_NOTES` entry (`src/test/deck.test.ts` enforces it).
- The current slide is the `?slide=N` search param on `/`. Why: refresh and shared links keep the place.
