# Electrification Collaboration website: design and archive notes

Snapshot of <https://www.electrificationcollaboration.com/> as served on 2026-12-29 (UTC).

## At a glance

| | |
|---|---|
| Pages | **4**: Home, About, Resources, Contact |
| Leftover pages, not linked from the site | 2: the WordPress sample post (`/hello-world/`) and its category page (`/category/uncategorized/`) |
| Fonts | **Poppins** and **Raleway**, both from Google Fonts |
| Main colors | blue `#34639f`, gold `#d59343`, red `#c72727`, dark navy `#292a40` |
| Built with | WordPress 7.2, Astra theme 4.8.3, Spectra blocks 2.19.28 |
| Search engine plugin | All in One SEO 4.8.1.1 |
| Forms | None on the 4 pages. Contact is a plain-text email address. |

The page count comes from following every link, the sitemap, and WordPress's own public page list. All three agree.

## What is in this folder

| Path | Contents |
|---|---|
| `site/` | Working offline copy. Open `site/index.html` in a browser. Links, images, CSS (Cascading Style Sheets), scripts and fonts point to local files. |
| `original-html/` | HTML of each page exactly as the server sent it, plus the 404 page |
| `css/` | Every stylesheet, clearly named. `inline-*.css` holds the styles embedded in each page, which include most of the theme settings. |
| `screenshots/laptop/` | 18 screenshots, 1280 x 800 window, numbered top to bottom |
| `screenshots/phone/` | 23 screenshots, 390 x 844 window with a mobile browser identity, including the open menu |
| `screenshots/tablet/` | 4 full-page screenshots, 768 px wide, taken from the offline copy |
| `wordpress-data/` | Page, post and media records from WordPress's public API (Application Programming Interface), sitemaps, feeds, `robots.txt` |
| `files.csv` | Every downloaded file with its size, original address, and whether a live page uses it |

Consecutive screenshots overlap slightly. `resources` is the page at `/services/`; its address and title differ.

## Pages

| Page | Address | Height, laptop | Height, phone | Last edited |
|---|---|---|---|---|
| Home | `/` | 3352 px | 5730 px | 2026-10-22 |
| About | `/about/` | 1408 px | 3250 px | 2026-04-12 |
| Resources | `/services/` | 3926 px | 2434 px | 2025-08-29 |
| Contact | `/contact/` | 1312 px | 1324 px | 2025-01-19 |

- **Home:** lightning hero, logo and mission, "Why electrify?" band, five appliance cards, contact lines, Freepik credit, Citizens' Climate Education logo.
- **About:** blue title band, introduction, six headshots with first names.
- **Resources:** blue title band, then homeowner (red band) and renter (gold band) brochures, each shown as two images.
- **Contact:** email line, blue section with the City of Palo Alto electric house illustration and credit.

## Fonts

Poppins is the base font (menu, body, captions, footer). Raleway is used for most headings.
Copies of the font files are in `site/fonts/`.

Weights the pages use: Poppins 400; Raleway 300, 400, 500, 600, and 400 italic. (Poppins 700 is loaded but not used by the text measured below.)

| Element | Font and weight | Laptop | Phone | Color |
|---|---|---|---|---|
| Home hero, "electrify your life!" | Poppins 400 | 117 px | 72 px | `#f7ec00` |
| Hero subtitle | Raleway 400 | 20 px | 20 px | `#f7ec00` |
| Page titles (About, Resources) | Raleway 400 | 76 px | 54 px | `#ffffff` |
| Mission text (Home) | Raleway 400 | 35 px | 24 px | `#34639f` |
| Introduction (About) | Raleway 400 | 36 px | 24 px | `#292a40` |
| "Why electrify?" | Raleway 500 | 67 px | 67 px | `#ffffff` |
| "Electric appliances are..." | Raleway 300 | 40 px | 34 px | `#292a40` |
| Appliance names | Raleway 600 | 20 px | 24 px | `#292a40` |
| Email line (Home) | Raleway 500 | 40 px | 34 px | `#d59343` |
| Email line (Contact) | Raleway 400 | 38 px | 38 px | `#34639f` |
| Brochure headings | Poppins 400 | 40 px | 34 px | `#ffffff` |
| Brochure link lines | Raleway 400 italic | 16 px | 14.6 px | `#dcc1a7` / `#292a40` |
| Body, captions, footer | Poppins 400 | 16 px | 14.6 px | `#292a40` |
| Top menu | Poppins 400 | 16 px | see below | `#34639f`, current page `#d59343` |

Large headings use tight letter spacing (-2 px, or -3 px on page titles). Body line height is 1.7.

## Colors

These are the theme's global colors, taken from the CSS.

| Theme variable | Value | Where it appears |
|---|---|---|
| `--ast-global-color-0` | `#c72727` red | Homeowner band, phone menu button |
| `--ast-global-color-1` | `#dcc1a7` tan | Footer links |
| `--ast-global-color-2` | `#d59343` gold | Links, current menu item, renter band |
| `--ast-global-color-3` | `#292a40` navy | Text, footer background |
| `--ast-global-color-4` | `#34639f` blue | Bands, menu, scroll-to-top button |
| `--ast-global-color-5` | `#ffffff` white | Page background |
| `--ast-global-color-6` | `#000000` black | Credit line |
| `--ast-global-color-7` | `#4b4f58` gray | Theme default |
| `--ast-global-color-8` | `#f6f7f8` light gray | Header background |
| (not a theme color) | `#f7ec00` yellow | Home hero text |

Use these values rather than sampling the screenshots, which carry the Mac display's color profile and look slightly muted.

## Laptop and phone differences

| | Laptop | Phone |
|---|---|---|
| Menu | Horizontal, right side of header | Red round button that opens a stacked list |
| Header | Sits over the page with a 10 px gap above | Flush with the top |
| Appliance cards | 3 across, then 2 | 1 per row |
| Headshots | 4 across, then 2 | 1 per row |
| Footer | One row: menu, logo, copyright | Stacked and centered |

- Theme breakpoints: 921 px (switch to phone menu) and 544 px. Spectra block breakpoints: 976 px and 767 px.
- Header height is 70 px. Main content width is 1140 px inside a 1280 px window.

## Existing problems worth fixing in a rebuild

1. **Brochure addresses are not clickable.** Both "Downloadable .pdf version" addresses on Resources are plain text. The only brochure link is on a homeowner image, and it goes to a different Google Drive file from the address printed above it.
2. **Hidden placeholder text.** "Your Attractive Heading" is still on Resources in white on white. It also appears in the page description given to search engines.
3. **Missing images.** The About and Resources title bands request `2021/11/header-hero-1.jpg` and `2021/11/services-hero.jpg`, which return "not found". A solid blue layer covers the gap.
4. **Email is not clickable** on Home or Contact, and on phones the Contact page splits it as "googlegroups.c / om".
5. **The Citizens' Climate Education logo** is slightly too wide for a phone and touches both edges.
6. **The WordPress sample post** is public, listed in the sitemap, and shows the site's WordPress username.
7. **Resources lives at `/services/`.** Keep or redirect that address if the site moves.

## Details found while rebuilding

Measured from the offline copy while building `staging/`, on 2026-12-29.

### Tablet and in-between sizes

The site changes at five widths, not only laptop and phone:

| Width | What changes |
|---|---|
| 976 px and below | Hero title 98 px, page titles 70 px, more space above sections, appliance photos keep a 373:464 shape instead of a fixed 464 px height |
| 921 px and below | Red menu button, body text 14.592 px, default headings 38 px (h2) and 21 px (h3), footer stacked |
| 767 px and below | One column, hero title 72 px, page titles 54 px, mission text 24 px |
| 544 px and below | Header flush with the top, logo 50 px wide (60 px above this), default headings 34 px (h2) and 24 px (h3), footer menu becomes vertical |

Page heights at 768 px: Home 3421, About 1362, Resources 3522, Contact 1278.
The Resources title band is 458 px tall at 768 px; the one on About is 330 px.

### Fonts

- The slanted brochure lines on Resources are **not** real Raleway Italic. That page never loads the italic font, so the browser slants the regular one. The real italic is about 4% narrower.
- The theme sets `-webkit-font-smoothing: antialiased` on the page. Without it, all text looks slightly bolder on Macs, although its size and position stay the same.

### Behavior

- **Back-to-top button:** blue circle, 44 px, 30 px from the bottom right corner. It appears after scrolling 300 px and scrolls smoothly to the top.
- **Phone menu:** white rows 44.8 px tall with `#dddddd` lines between them, black text, current page in red `#c72727`. The three-line icon becomes an X.
- **Link hover color:** tan `#dcc1a7`.
- **Current page in the footer menu:** blue `#34639f` on navy, which is hard to read.

### Small quirks

- The short line above the Freepik credit is `#0170b9`, a theme default that is not one of the site colors. It is a 2px `double` border, so sharp (Retina) screens show two hairlines and it looks paler than a solid line. Its width is 12% of the window width minus 20px, even on wide screens.
- Radhika's photo is stretched about 3% taller than it should be.
- On phones, the Citizens' Climate Education logo makes the page 2 px wider than the screen, so it can scroll sideways slightly.

## What this archive does not include

- **WordPress itself:** the database, PHP code, settings, drafts, users and plugins. These need a login. A full backup would come from the DreamHost panel or from WordPress under Tools > Export.
- **One media item:** WordPress reports 48 and lists 47 publicly. All 47 are here. 26 of the downloaded uploads are not used on any of the 4 pages, including two copies of a "DFS Project Files" template zip.
- **Unused image sizes:** WordPress creates several sizes of each image. This archive has every listed media file and each size the pages reference. Two very large uploads (names ending in `-scaled`) are WordPress's reduced versions; their full-size originals are only on the server.
- **The brochure PDFs,** which are stored on Google Drive, not on the website.

## How it was checked

The offline copy was opened at both window sizes. All images and both fonts loaded, and page heights matched the live site within 1 px. The only failed requests were the two images that are also missing on the live site.
