# evenfold.day

The website of EvenFold / 晨昏报, served by Cloudflare Workers Static Assets. Plain HTML, CSS and JavaScript: no bundler, no framework, no analytics, no cookies and no third-party requests.

It looks the way the app does. One roll of full-width coloured papers starts with the morning edition and ends with the evening one. The colours are those of the app's default theme, light and dark; they live at the top of `assets/site.css` and come from `PaperStock.swift` in the app.

## Pages

English and Simplified Chinese, each at its own address: `/`, `/privacy/`, `/terms/`, `/support/`, and the same under `/zh/`. Someone whose browser prefers Chinese is taken from an English address to the Chinese one until they choose English.

```sh
node scripts/build-pages.mjs      # writes the pages from src/ and content/
node scripts/stage-static.mjs     # does the same, then copies what is public to dist/
```

- `src/config.mjs`: the download address and the contact address. While `macDownload` is empty the pages say that the app is on its way.
- `src/home.mjs`: the front page in both languages. Its stories and kept things are the app's own example edition.
- `content/privacy.*.md`, `content/terms.*.md`: copies of `docs/legal/` in the app's repository. Change them there first, so that the app and the site say the same.
- `content/support.*.md`: the help page.

- `_headers`: response headers. They also keep Cloudflare from adding its analytics script to the pages, so check a live page for outside requests after changing them.

The HTML files are written by the script. Edit the sources instead.

## Fonts and pictures

Headlines use Songti SC where the system has it. Elsewhere they use the cut-down copies in `assets/fonts/`, which hold only the characters that occur on the pages. Run `scripts/subset-fonts.py` again when a Chinese headline changes.

`assets/img/app/` shows the real window with the example edition. The app's repository draws it: `SITE_ROOT=<this folder> bash scripts/check-report-visuals.sh --live=site`.

## Deployment

```sh
node scripts/stage-static.mjs
wrangler deploy
```

## Releases

EvenFold is independent, closed-source personal software. This repository holds only the website. Each macOS release is a signed and notarized `EvenFold-<version>.dmg`, served by the site itself from `/downloads/` with a `.sha256` file beside it. Put the file into `downloads/`, which git ignores, and name it in `src/config.mjs`. Staging stops when it is missing. There is no built-in updater.
