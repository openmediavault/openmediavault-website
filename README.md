# openmediavault.org

Source of <https://www.openmediavault.org>, built with [Hugo](https://gohugo.io/) v0.173.2 and the [Blowfish](https://blowfish.page/) theme.

## Local development

```bash
git clone --recurse-submodules git@github.com:openmediavault/openmediavault.github.io.git
cd openmediavault.github.io
make serve         # http://localhost:1313
make build         # site in public/
```

Docker (or Podman) is the only requirement: Hugo runs in the official container image `ghcr.io/gohugoio/hugo`, so nothing has to be installed.

`make help` lists all targets. `HUGO_VERSION` and `PORT` can be overridden, e.g. `make serve PORT=8080`. Use `DOCKER=podman` for Podman, or `HUGO=hugo` to use a locally installed Hugo instead of the container.

## Writing a news post

```bash
make new POST=blog/$(date +%Y-%m-%d-%H%M)-new-updates-available.md
```

The archetype (`archetypes/blog.md`) fills in the front matter from the file name, with the date prefix removed and a unique ID appended to the slug:

```yaml
---
title: "New updates available"
date: 2026-11-20T01:17:14
slug: "new-updates-available-7fb9a538"
categories: ["News"]
---
```

The ID is generated once on creation, so the URL stays stable. Change `categories` if needed.

Edit the file, commit and push to `main`. GitHub Actions builds and deploys the site (`.github/workflows/pages.yml`).

Front matter: `title`, `date`, `categories` (`News`, `Common`, `Misc`, `Coding`, `Ubuntu`) and optionally `slug`.
The URL is `/blog/<year>/<month>/<slug>/`.

## Pages

Static pages live in `content/*.md` and set their URL explicitly (`url: "/about.html"`), so the old `.html` links keep working.

## Headings

The page or post title (`title` in the front matter) is rendered as the one and only `<h1>`. Headings in the Markdown start at `##` and never skip a level (`##`, then `###`, ...), in pages and in news posts alike. Do not use `#` in the content: it would create a second `<h1>`, which hurts the outline for screen readers and search engines. The sizes are set in the "Typography" block of `assets/css/custom.css`.

## Content elements

- Code: fenced blocks with a language (`bash`, `console`, `yaml`, ...). A copy button is added automatically.
- Alerts: `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`, `> [!CAUTION]`.
- Buttons: `{{< button href="/download.html" icon="mdi-download" >}}Download{{< /button >}}`. Material 3 types: filled (default, for main actions), `secondary` (neutral filled, e.g. for secondary actions or old releases) and `text` (for links in cards/pager). `center="true"` centers the button. All buttons (shortcode, hero, pager, ...) are rendered by `layouts/partials/omv-button.html`; the look is defined only in the "Buttons" block of `assets/css/custom.css` (`--btn-*` tokens, also for dark mode).
- Cards: wrap unordered lists (or any Markdown) in cards, optionally with title and icon. `cols="2"` places them in a two-column grid.

  ```text
  {{< cards cols="2" >}}
  {{< card title="Core" icon="mdi-home" >}}
  - Based on Debian Linux
  {{< /card >}}
  {{< card >}}
  - Link aggregation
  {{< /card >}}
  {{< /cards >}}
  ```

- ISO release card (download page): `{{< release label="Stable" version="8.3.1" debian="Debian 13 (Trixie)" >}}SHA256{{< /release >}}`, placed inside `{{< cards cols="2" >}}`. The download URL is built from `version`, the SHA256 is the content and gets a copy button. `class="secondary"` makes the download button a secondary neutral one. For a new release only `version` and the checksum in `content/download.md` change.
- YouTube: `{{< youtubeLite id="VIDEOID" >}}`
- Image zoom: [PhotoSwipe](https://photoswipe.com/) (`assets/lib/photoswipe/`, started by `assets/js/gallery.js`) for images in news posts and in galleries (`<div class="omv-gallery"><a href="full.png"><img src="thumb.png" alt="Caption" loading="lazy"></a> ...</div>`). A linked image opens its link target, `alt` is the caption, `class="nozoom"` excludes an image. The two library files are the unmodified `dist/` files of the latest 5.x release tag of [dimsemenov/PhotoSwipe](https://github.com/dimsemenov/PhotoSwipe) on GitHub; `make update-photoswipe` replaces them (version in the banner of `photoswipe.esm.min.js`). Then check an image on `/screenshots.html` and commit.
- All of these are shown on `/styleguide/` (not linked, not indexed).

## Icons

Icons are inline SVG in `assets/icons/`, used with `{{< icon "NAME" >}}`. UI icons come from [Material Design Icons](https://pictogrammers.com/library/mdi/) (prefix `mdi-`, e.g. `mdi-download`), brand logos from [Simple Icons](https://simpleicons.org/) (prefix `si-`, e.g. `si-youtube`). `search.svg` and `xmark.svg` have no prefix on purpose: they replace the Blowfish icons in its search dialog. To add an icon:

```bash
curl -s https://raw.githubusercontent.com/Templarian/MaterialDesign-SVG/master/svg/NAME.svg \
  | sed -E 's/ id="mdi-[^"]*"//; s/<path /<path fill="currentColor" /' > assets/icons/mdi-NAME.svg

# brand logo from Simple Icons
curl -s https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/NAME.svg \
  | sed -E 's/ role="img"//; s#<title>[^<]*</title>##; s/<path /<path fill="currentColor" /' > assets/icons/si-NAME.svg
```

## Ads

Google AdSense is only loaded on pages with `ads: true` in the front matter. Place the ad with `{{< adsense >}}`.
Publisher and slot IDs are in `config/_default/params.toml` (`[adsense]`). `static/ads.txt` is served as `/ads.txt`.
`hugo server` shows a placeholder instead of the ad.

## Branding

- Colors: `assets/css/schemes/omv.css` (palettes from the Workbench `_colors.scss`) and the alert colors in `assets/css/custom.css`
- Fonts and styles: `assets/css/custom.css` (Inter is self-hosted in `static/fonts/`)
- Icons: [Material Design Icons](https://pictogrammers.com/library/mdi/) as SVG in `assets/icons/` (files with theme icon names, e.g. `search.svg`, replace the Blowfish icons)
- Logo: `assets/img/logo.svg` (header, inline SVG); icons: `static/favicon.svg` (original), PNG/ICO variants next to it
- Menus: `config/_default/menus.en.toml`

## Updating the theme

The theme is a git submodule pinned to a release. Theme files are never edited; customizations live in `assets/`, `layouts/` and `config/`.

```bash
make update        # checks out the latest release tag (shallow)
```

If `git push` then fails with "The following submodule paths contain changes that can not be found on any remote: themes/blowfish" (happens with `push.recurseSubmodules=check`, because the shallow tag fetch leaves no remote branch containing the commit), run once:

```bash
git -C themes/blowfish fetch --depth 1 origin main
```

Then compare `config/_default/params.toml` with `themes/blowfish/config/_default/params.toml` for new options and use a Hugo version the theme supports (see `themes/blowfish/theme.toml`).

Own template files (the look of the original WordPress site):

- `layouts/partials/header/omv.html`: blue navigation bar and the hero of the home page (`hero:` in the front matter of `content/_index.md`: title, subtitle, text, buttons, highlights)
- `layouts/partials/footer.html`: footer with the three link columns (`config/_default/menus.en.toml`, menu `footer`)
- `layouts/partials/home/omv.html`, `layouts/partials/omv-post.html`, `layouts/blog/list.html`: home page and news posts
- `layouts/partials/omv-button.html`, `layouts/shortcodes/button.html`: the one button markup, used everywhere
- `layouts/shortcodes/cards.html`, `layouts/shortcodes/card.html`: cards for lists
- `layouts/partials/extend-head-uncached.html`, `layouts/shortcodes/adsense.html`: AdSense
- `layouts/partials/favicons.html`: favicons
