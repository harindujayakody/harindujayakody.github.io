# Writing content

Everything is a file in the repo. Edit, commit, push to `master`, and the site rebuilds in about a minute.

## Posts

**Start from the example:** [`src/content/blog/sample-post.md`](../src/content/blog/sample-post.md) uses every feature (headings, cover and inline images, an X embed, code, tables, lists) with comments. It's a draft, so it only shows in `npm run dev` at `/blog/sample-post/`. Copy it, rename it and set `draft: false`.

Create `src/content/blog/<slug>.md`. The file name becomes the URL: `/blog/<slug>/`.

```md
---
title: "How to Fix Windows Installer Error 2503"
description: "One sentence. Shown in lists, search results and social cards."
date: 2026-11-03
updated: 2026-11-10          # optional; shown on the post and sent to Google as dateModified
category: "Windows"           # one per post; gets its own indexable page
tags: ["Windows", "troubleshooting"]
image: ./images/error-2503.jpg   # optional 16:9 cover
imageAlt: "Windows installer error dialog"
draft: false                  # true keeps it out of the build
---

Start with the first paragraph. Don't repeat the title as a `#` heading; the page already shows it.

Posts with three or more `##` sections automatically get an "On this page" table of contents (top-level sections only; collapsed by default when there are more than 6), and every `##`/`###` heading gets a `#` link readers can copy. The author box at the end of each post comes from `src/data/author.ts`; edit your bio there once.

## Use h2 for sections
```

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Keep it under about 60 characters for search results. |
| `description` | yes | About 140–160 characters. |
| `date` | yes | `YYYY-MM-DD`. Posts sort newest first. When two posts share a day, add the time (`2026-11-20T14:30:00+05:30`) so the newer one is listed first; with date only, same-day posts have no fixed order. |
| `updated` | no | Set it when you meaningfully change a post. |
| `category` | yes | One of `AI`, `Guides`, `Windows`, `Web`, `Domains`, `News`. Anything else fails the build. To add a category, add it to the list in `src/content.config.ts`. Each category gets an indexable page at `/blog/category/<slug>/`. |
| `tags` | no | Free-form. Tag pages are `noindex` so they don't compete with categories. |
| `image` | no | Path relative to the post. Use 16:9, at least 1200×675. |
| `imageAlt` | with image | Describe the image for screen readers. |
| `draft` | no | `true` keeps the post off the live site, sitemap and RSS. Drafts still show in `npm run dev` for previewing. |
| `comments` | no | `false` hides the comments section on that post. Default `true`. |
| `popular` | no | `true` lists the post under "popular" in the blog index sidebar. No analytics here, so you pick them. Default `false`; the list is hidden when none are set. |
| `series` | no | Name of a multi-part series. See below. |
| `repo` | no | GitHub repo the post is about, as `owner/name` (e.g. `harindujayakody/2fa-tools`). Shows a "Star on GitHub" card after the article. |
| `seriesOrder` | no | Part number (1, 2, 3…). Set it on every part or on none. |

### Comments

Every post has a comments section (giscus). Readers sign in with GitHub, and each post gets its own thread in the repo's **Discussions → Announcements** category, created when the first comment is posted. Moderate there: edit, hide or delete comments, or lock a thread. Set `comments: false` to turn comments off for one post.

### Newsletter

A `$ subscribe --email` form appears after every post and under the post lists on the blog pages. It posts straight to Buttondown (username `harindu`, set in `src/data/author.ts`). Subscribers, confirmation emails (double opt-in) and sending live in the Buttondown dashboard; nothing about the newsletter is stored in this repo.

### Series

Give each part the same `series` name, spelled exactly the same:

```md
series: "Build an AI agent"
seriesOrder: 2      # optional
```

- Parts read oldest first. To choose the order yourself, set `seriesOrder` on **every** part; if only some parts have it, it's ignored and the build warns.
- Each part gets a "part N of M" box under the header listing all parts, plus "← previous part / next part →" links at the end.
- The series gets its own page at `/blog/series/<slug>/` (in the sitemap), and each post's structured data says which series it belongs to.
- A series needs **2 or more published parts**. With only one (often a typo in the name), the post shows as a normal post and the build prints a `[series]` warning. Drafts don't count on the live site, so publishing part 1 before part 2 is fine: the series appears when part 2 goes live.

### Images

- Put files in `src/content/blog/images/`.
- Cover: `image: ./images/name.jpg` in front matter.
- Inline: `![Alt text](./images/name.jpg)`. Shown in a 16:9 frame and cropped to fill it.
- Every post automatically gets a 1200×630 social card (title, category, date, your name and avatar) at `/og/<slug>.png`. Set a JPG, PNG or WebP `image:` cover to use that instead. SVG covers show on the page but the generated card is used for sharing, since social networks reject SVG.
- Astro converts them to WebP and generates sizes. Don't put post images in `public/`, because they'd skip optimization.

### Embedding an X post

Copy the embed code from X (… menu → Embed post). Paste the `<blockquote class="twitter-tweet">…</blockquote>` part.
Leave out the `<script>` line. At build time the site fetches the post and draws it as its own card (author, verified badge, text, photo or video preview, likes), matching the site theme with no X script. Long posts end with "Show more on X".
Replace blank lines inside the blockquote with `<br><br>`, because a blank line ends an HTML block in Markdown.

### Code

Use fenced blocks with a language: ```` ```powershell ````. Highlighting uses the Shiki `github-dark-default` theme (the same colours as GitHub dark mode).

## Home page X posts

`src/data/x-posts.ts`: a list of post URLs, newest first. Each is fetched at build time and drawn as a site-themed card. If X stops serving a post, it's skipped and the build still succeeds.

## Free tools

Tool pages live in `src/pages/free-tools/<name>.astro` (or a folder for multi-page tools) and are listed from `src/data/free-tools.ts` (slug, name, href, description, tags, `updated` date, optional source repo and blog post). The `slug` also names the share card (`/og/free-tools/<slug>.png`); bump `updated` when the tool changes, since the sitemap uses it as `lastmod`. HTTP status code texts are in `src/data/http-status-codes.ts`. To embed the NIC decoder in a post, put `<div data-nic-decoder></div>` on its own line in the Markdown; the post page loads the widget script only when it finds that. Pages that handle anything sensitive should pass a strict `csp` to `Layout` (see `2fa-online.astro`) and keep user input in memory only.

## Imagine (`/imagine/`)

A gallery of 2:3 portrait images that visitors open and download. Each item is a Markdown file in `src/content/imagine/<slug>.md` with its image in `src/content/imagine/images/`, and gets a page at `/imagine/<slug>/` (the link to share in a post or on Pinterest). Copy `sample-mint-nebula.md` (a draft, so it only shows in `npm run dev`) to start.

| Field | Required | Notes |
|---|---|---|
| `title`, `description`, `date` | yes | As for posts |
| `image` | yes | Portrait 2:3, e.g. 1024×1536, `./images/<file>`. The download button gives the full-size file |
| `imageAlt` | yes | What the image shows, for screen readers |
| `tags` | no | Shown on the page |
| `prompt` | no | Shown with a copy button, e.g. the prompt that made the image |
| `download` | no | A URL to download instead of the image (zip, PDF, a file on R2 or Drive). The image stays available as "Image only" |
| `downloadLabel` | no | Text for that button, default "Download" |
| `draft` | no | `true` = dev only |

The `imagine` link appears in the header (640px and wider) once there is a published item; `g i` jumps there. Large files belong on R2 or similar, linked with `download`, rather than in the repo.

## Projects & Tools

`src/data/projects.ts`. Each item:

```ts
{ name: "2fa-tools", kind: "tool", href: "https://…", repo: "https://github.com/…", tags: ["PWA"], featured: true, desc: "One sentence." }
```

- `kind`: `tool` (something people use in a browser) or `project`.
- `href`: where the card links. Can be any site, not only GitHub.
- `repo`: optional; adds a "source ↗" link.
- `featured: true`: also shown on the home page (keep it to 6).

The "Repositories" list on `/projects/` and the `/timeline/` page come from the GitHub API automatically.
