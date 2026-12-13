## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Brand

All UI follows the Sneller brand in `SNELLER_BRAND.md` (copied from github.com/snellersg/sneller-brand). The brand's `tokens.css` and `signature.css` are copied verbatim into `src/styles/sneller/` (re-copy them when the brand changes; don't edit them here), and `src/styles/starwind.css` maps Starwind's extra role names (`card`, `error`, `outline`, …) onto them. Use role classes (`bg-primary`, `text-muted-foreground`, …), never raw hex, Tailwind palette colors or `--ssg-*` tokens. Dark mode follows the OS; the header toggle sets `data-theme` on `<html>`, so don't add a `.dark` class.
