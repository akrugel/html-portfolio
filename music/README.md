# Your Music Website: Quick Guide

## 1. Add your info (5 minutes)
Open **`music/config.js`** and change the text between the quotes:
- Your artist name, tagline, bio, genre and city
- Your links (YouTube, Spotify, TikTok, Instagram and the rest). Leave a link as `""` to hide it.
- Your songs. For each YouTube video, copy the ID after `v=` in the link.
  `https://www.youtube.com/watch?v=AbC123xYz` → `youtubeId: "AbC123xYz"`
- Your photo: put it in `music/images/` and set `photo: "images/yourphoto.jpg"`

Thumbnails, the player, search, filters and sharing all set themselves up from that file.

## 2. Put it online for free (GitHub Pages)
1. On GitHub, open this repository → **Settings** → **Pages**
2. Under "Source", pick **Deploy from a branch**, choose `main` and `/ (root)`, then **Save**
3. After a minute your site is live at `https://YOUR-USERNAME.github.io/html-portfolio/music/`
4. Paste that address into `siteUrl` in `config.js`

Want a short address like `yourname.com`? Buy a domain (about $10–15/year) and add it under Settings → Pages → Custom domain.

## 3. Start earning from it
Fill these in under `support` in `config.js`. Each one adds a "Support" card to the site:
| Setting | What it is | Free option |
|---|---|---|
| `tipLink` | Fans tip you directly | buymeacoffee.com, ko-fi.com, paypal.me, cash.app |
| `bandcamp` | Sell downloads (pays far more than streams) | bandcamp.com |
| `merchLink` | T-shirts and hoodies, printed on demand | Fourthwall, Spring, Shopify |
| `patreon` | Monthly fan membership | patreon.com |

**Mailing list:** create a free form at formspree.io and paste its URL into `newsletterFormUrl`.
Owning your fans' emails is the best long-term way to sell music, merch and shows.

## 4. Get more listeners
- Put the site link in your YouTube channel "Links", every video description, and your Instagram/TikTok bio.
- Each song has a **Share** button. Shared links jump straight to that song (`.../music/#song-title`).
- The **Subscribe** button opens YouTube's subscribe pop-up directly.
- The site tells Google it is a musician's page, which helps you show up in search results.
- Get your songs onto Spotify, Apple Music and TikTok with a distributor such as DistroKid, TuneCore or Amuse, then add those links here.
