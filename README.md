# TAFRA Agency Website

> **We Solve. You Profit.** — Premium creative & AI agency website.

---

## 🔥 What's Included

| # | Feature | Details |
|---|---------|---------|
| 1 | **Preloader** | AI → DESIGN → VIDEO → MONEY → CRAZY → TAFRA |
| 2 | **Custom Cursor** | Red dot + white circle with hover effects |
| 3 | **Navbar** | Fixed, blur on scroll, progress bar, mobile drawer |
| 4 | **Hero** | Perspective grid, radial glow, animated title, badges |
| 5 | **Marquee** | Red scrolling services strip |
| 6 | **About** | Animated stats with counters and progress bars |
| 7 | **Services** | 4 cards (AI, Design, Video, Marketing) — flip red on hover |
| 8 | **Portfolio** | Filterable grid from `works/works.js` |
| 9 | **Packages** | 3 tiers in USD ($499 / $1,499 / $3,999) |
| 10 | **Process** | 4 steps (Discovery → Strategy → Execution → Results) |
| 11 | **Contact** | Formspree (real emails) + mailto fallback + social links |
| 12 | **Footer** | Giant TAFRA + back-to-top |

### Tech Stack
- Vanilla HTML5 / CSS3 / JavaScript
- AOS Animations
- Google Fonts (Anton + Inter + Cairo)
- Formspree (form backend)
- No frameworks — **lightweight & fast**

---

## 🚀 Quick Start

```bash
# Open directly
open index.html

# Or serve locally
npx serve .
# Then visit http://localhost:3000
```

---

## 🖼️ Adding Your Portfolio Work

Open **`works/works.js`** and add an object:

```js
{
  title: "My Project Name",
  category: "design",   // design | video | ai | branding
  description: "Short description of the project",
  image: "https://your-image-url.com/image.jpg",  // or "images/project.jpg"
  link: "https://behance.net/yourproject"
}
```

**Save → Refresh** — it appears automatically with filters.

---

## 📧 Contact Form (Backend)

The form uses **Formspree** — messages go directly to your email.

**To set it up:**
1. Go to [formspree.io](https://formspree.io)
2. Create a free account
3. Create a new form
4. Copy your form endpoint
5. Replace `https://formspree.io/f/xwpkgvdw` in `index.html` (line ~250)

The current endpoint (`f/xwpkgvdw`) is a **placeholder**. Replace it with your real Formspree ID.

**Without setup:** The form uses `mailto:youssef.y3e@gmail.com` as fallback — it opens the user's email app.

---

## 📱 Contact Info (Already Set)

| | |
|---|---|
| **Email** | yousef.y3e@gmail.com |
| **WhatsApp** | +20 106 069 0384 |
| **Location** | Cairo, Egypt |

To change: Search `youssef.y3e@gmail.com` and `201060690384` in `index.html`.

---

## 🌐 Free Hosting (Recommended)

### 🥇 Cloudflare Pages — **Best Overall**
- Unlimited bandwidth
- Fastest CDN globally
- Free HTTPS + custom domain
- **URL:** `tafra.pages.dev`
- **Steps:** Dashboard → Pages → Create Project → Direct Upload → Drag your folder → Done!

### 🥈 Netlify Drop — **Easiest**
- Drag & drop — live in 10 seconds
- 100GB/month bandwidth
- **URL:** `tafra.netlify.app`
- **Steps:** Go to [app.netlify.com/drop](https://app.netlify.com/drop) → Drag folder → Done!

### 🥉 Vercel — **Fastest Deploys**
- Push to GitHub = auto-deploy
- Edge network worldwide
- **URL:** `tafra.vercel.app`

### 4️⃣ GitHub Pages
- Free forever with any GitHub account
- Push `main` branch → `username.github.io/repo-name`

### 5️⃣ Surge.sh
- One terminal command: `npx surge`
- Fastest CLI deployment

---

## ⚙️ Customization

### Colors
Edit in `css/style.css` → `:root`:
```css
--red: #FF0000;      /* Primary accent */
--black: #050505;    /* Background */
--white: #F0F0F0;    /* Text */
```

### Fonts
Already loaded: Anton (display), Inter (body), Cairo (Arabic)

### Packages Pricing (USD)
Edit in `index.html` — search for `package-price`:
```html
<span class="amount">499</span>   ← Starter
<span class="amount">1,499</span>  ← Growth
<span class="amount">3,999</span>  ← Scale
```

### Logo
Edit the `nav-logo` and `footer-logo` in `index.html`.

### Social Links
Search for the social platform URLs in `index.html`:
- Behance: `href="https://behance.net/"`
- LinkedIn: `href="https://linkedin.com/"`
- Facebook: `href="https://facebook.com/"`
- Instagram: `href="https://instagram.com/"`

---

## 📊 Analytics (Optional)

Add **Cloudflare Web Analytics** (privacy-friendly, free):
```html
<!-- Before </head> in index.html -->
<script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "YOUR_TOKEN"}'></script>
```

Or **Google Analytics 4** (get tracking ID from analytics.google.com).

---

## 📦 Project Structure

```
tafra/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles
├── js/
│   └── main.js         # Interactive logic
├── works/
│   └── works.js        # Portfolio items (edit this to add work)
└── images/             # Your local images (optional)
```

---

## 🔧 Formspree Setup (5 minutes)

1. Visit [formspree.io](https://formspree.io)
2. Click "Start a new form"
3. Enter `youssef.y3e@gmail.com` as recipient
4. Copy the form endpoint (e.g. `https://formspree.io/f/xyzabcde`)
5. Replace in `index.html`:
   ```html
   <form action="https://formspree.io/f/YOUR_ID_HERE" method="POST">
   ```
6. Free tier: **50 submissions/month**. Upgrade for more.

---

## ⚡ Performance Tips

1. **Images**: Use [Squoosh.app](https://squoosh.app) to convert to WebP
2. **Hosting**: Cloudflare Pages gives best speed + unlimited bandwidth
3. **Forms**: Formspree free tier = 50 msgs/month
4. **Analytics**: Cloudflare Analytics (no cookies, privacy-first)

---

**Built with 🔥 by TAFRA — 2026**
