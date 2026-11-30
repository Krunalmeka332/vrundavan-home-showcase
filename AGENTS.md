<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project architecture

- Public sitemap URLs are derived from TanStack routes explicitly marked with `staticData.sitemap`, so public pages do not need a separately maintained URL list.
- Keep featured product data in one shared catalog module so the visible product cards and Product structured data stay synchronized.
- Keep the public site URL and verified business contact/location details in one shared module so metadata and structured data use consistent facts.
