# R&M Foundation Engineering Pvt. Ltd. — Website (v3, complete rework)

A professional, interactive corporate website for **R&M Foundation Engineering Pvt. Ltd.**
(piling · ground improvement · equipment rental), illustrated exclusively with the
company's own site photographs.

## ▶ Open / run it

No build step, no dependencies to install:

- **Just open `index.html`** in any browser, or
- serve it locally (recommended):

```powershell
cd rm-foundation-website
python -m http.server 8000
# then visit http://localhost:8000
```

## 🚀 Deploy (free, ~2 minutes)

Upload the whole `rm-foundation-website` folder to any static host — drag-and-drop works on:

- **Netlify Drop** (app.netlify.com/drop), **Vercel**, or **GitHub Pages**
- Any shared cPanel hosting: upload contents to `public_html`

No server, database or monthly cost is required.

## ✨ What's in v3

A from-scratch redesign (previous version backed up in `rm-foundation-website-v2-backup`):

- **New visual system** — deep ink navy + safety amber on warm concrete paper, blueprint dot-grid
  texture, Archivo display type with IBM Plex Mono specification labels
- **Editorial hero** — headline copy beside a framed collage of your real site photos (natural aspect, nothing cropped)
- **Animated stats** — counters where number and suffix are deliberately the same font size
- **Sectors marquee** — power, cement, steel & refinery, metro/infrastructure, buildings & bridges
- **Services** — numbered division tabs (01–04) with scope, checklist, spec chips and a framed photo
- **Process stepper** — 6 stages from setting out to fabrication/QA, with progress bar
- **Filterable equipment fleet** — *Enquire now* pre-fills the enquiry form
- **Gallery** — natural-aspect masonry of all 14 photos (filters + full-screen lightbox, keyboard supported)
- **Projects** — live search plus location filter over the project list
- **FAQ accordion**, amber CTA band, and a **working enquiry form** that opens WhatsApp to
  +91 88987 94786 pre-filled (with validation and an email fallback)
- Mobile drawer nav, active-section highlighting, scroll progress, back-to-top, floating Call/WhatsApp

### Image rule (client feedback)
**Photos are always shown complete** — `object-fit: contain` / natural aspect ratio everywhere
(services, process, equipment, gallery, hero collage). Nothing is cropped, stretched or
blurred-filled. Portrait photos are height-capped (440px) in a framed matte card so panels
never balloon vertically.

All original facts are preserved: phone, Mumbai office address, ISO 9021:2006 certification,
fleet specifications, sectors served, and all 7 projects/clients. SEO meta + LocalBusiness
schema included.

## 🧱 Tech stack

**Built with: HTML + CSS + vanilla JavaScript** — no framework, no build step, deployable anywhere for free.

Recommended future direction: **Astro + Tailwind CSS** if the site grows into more pages
(static, fast, cheap to host, automatic image optimisation). **Next.js** only if login
portals/dashboards are ever needed; **WordPress** only if staff must self-edit content.

## 📁 Structure

```
rm-foundation-website/
├── index.html                  ← page (all sections)
├── assets/
│   ├── css/style.css           ← v3 design system + responsive layout
│   ├── js/main.js              ← tabs, process stepper, filters, gallery/lightbox,
│   │                             project search/filter, FAQ, counters, WhatsApp form
│   └── images/                 ← 14 real site photos (descriptive filenames, alt text)
└── README.md
```

## 📞 Contact details (unchanged)

- **MD Merchant:** +91 88987 94786 (tap-to-call + WhatsApp throughout)
- **Office:** RMZ Bldg, 2nd Floor, R.N. 30, Sandhush Road, Char Null, Mumbai – 400008
- **Certification:** ISO 9021:2006 Certified
