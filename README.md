# Niyanta Holidays — Landing Page

*Redefining the way you travel.*

A mobile-first, single-page React (Vite) landing page for **Niyanta Holidays**, a boutique holiday-planning company. It is a lead-generation page: visitors browse destinations and the featured package, then send an enquiry that opens in their email app addressed to **inq@niyantaholidays.com**.

**Live site:** https://indocanadian416.github.io/NiyantaHolidays/

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install      # install dependencies (first time only)
npm run dev      # start a local preview at http://localhost:5173
npm run build    # create the production build in /dist
npm run preview  # preview the production build
```

## Editing the content (no coding needed)

Almost everything you'd want to change lives in **one file**: [`src/data/siteContent.js`](src/data/siteContent.js)

| What | Where in `siteContent.js` |
| --- | --- |
| Email & Instagram link | `brand` |
| Logo, favicon, social image | files in `public/brand/` (from the brand kit) |
| Hero headline, subheadline, buttons, image | `hero` |
| Trust bar statements | `trustPoints` |
| About text & stats | `about` |
| Services (title, one-liner, icon) | `services` |
| Destinations (name, description, image) | `destinations` |
| Featured package (Vietnam Discovery) | `featuredPackage` |
| Why choose us | `whyChooseUs` |
| Testimonials | `testimonials` |
| Instagram section & images | `instagramSection` |
| Trip types & budget ranges in the form | `tripTypes`, `budgetOptions` |
| Footer copyright & disclaimer | `footer` |

Save the file, commit and push to `main` — the site rebuilds and redeploys automatically in about a minute.

> **Testimonials are samples.** The three testimonials are placeholders for layout only, not real customer reviews. Replace them with genuine feedback before launch, or remove them.

### Changing images
Images are free Unsplash photos (Unsplash License). To swap one, find a photo on [unsplash.com](https://unsplash.com), copy the ID from its image URL (the part that looks like `photo-1528127269322-539801943592`) and paste it into the `img('…')` call. Each image sits on a colour gradient, so if a photo ever fails to load the card still looks finished.

## Project structure

```
index.html                 SEO title, description, Open Graph tags, favicon
public/brand/              Logo, app icon and social-share image (brand kit)
vite.config.js             Vite config (relative base so it works on GitHub Pages)
src/
  main.jsx                 App entry
  App.jsx                  Page layout & shared "plan trip" behaviour
  index.css                All styles (colours & fonts at the top)
  utils.js                 Smooth-scroll helper
  data/siteContent.js      ← all editable business content
  components/              Navbar, Hero, TrustBar, About, Services, Destinations,
                           FeaturedPackage, WhyChooseUs, Testimonials,
                           InstagramSection, Contact, Footer, SmartImage
.github/workflows/deploy.yml   Builds & deploys to GitHub Pages on every push to main
```

## Deployment (GitHub Pages)

Every push to `main` runs `.github/workflows/deploy.yml`, which installs dependencies, builds the site and publishes `dist/` to GitHub Pages.

One-time setting: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## How the enquiry form works

There is no backend. When a visitor submits a valid form, the page shows a thank-you message and opens their email app with a pre-written enquiry (all form details included) addressed to `inq@niyantaholidays.com`. Clicking **Explore** on a destination card, or **Request Itinerary & Pricing** on the package, scrolls to the form and fills in the destination.

## Brand

Colours, logo and typography follow the Niyanta Holidays brand kit:

- **Colours:** Navy `#1C2E4A`, Gold `#AE895E`, Ivory `#EAE4DB` (set at the top of `src/index.css`).
- **Logo:** the light version of the horizontal logo is used on the navy header and footer.
- **Font:** the brand font is **Nexa**, which needs a paid web licence. Until you have one, the site uses **Montserrat**, a free geometric font that looks very similar. With a Nexa web licence, add the font files and Nexa will be used automatically (it is already first in the font list).
