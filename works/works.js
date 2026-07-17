/* ═══════════════════════════════════════════════════════════════
   TAFRA — Works/Portfolio Data
   ═══════════════════════════════════════════════════════════════
   
   HOW TO ADD YOUR WORK:
   
   Add a new object below with:
   - title: Project name
   - category: "design" | "video" | "ai" | "branding"
   - description: Short description
   - image: URL or "images/your-image.jpg"
   - link: "https://behance.net/..." or "#"
   
   Save and refresh — it appears automatically with filters!
   
   ═══════════════════════════════════════════════════════════════ */

const worksData = [

  /* ─── DESIGN ───────────────────────────────────────────────── */
  {
    title: "Nexus Brand Identity",
    category: "design",
    description: "Complete brand identity for a tech startup — logo, colors, typography, and guidelines.",
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&q=80",
    link: "https://behance.net/"
  },
  {
    title: "Velvet Fashion",
    category: "design",
    description: "Luxury fashion brand identity with editorial design system and packaging.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    link: "https://behance.net/"
  },
  {
    title: "Café Noir",
    category: "design",
    description: "Minimalist brand identity for an artisan coffee roastery.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    link: "https://behance.net/"
  },

  /* ─── VIDEO ─────────────────────────────────────────────────── */
  {
    title: "Pulse — Product Launch",
    category: "video",
    description: "Cinematic product launch video with motion graphics and color grading.",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80",
    link: "https://behance.net/"
  },
  {
    title: "Urban Reels Pack",
    category: "video",
    description: "30 social media reels with kinetic typography and transitions.",
    image: "https://images.unsplash.com/photo-1536240478700-b869ad10e128?w=800&q=80",
    link: "https://behance.net/"
  },
  {
    title: "Skyline Architecture",
    category: "video",
    description: "Architectural walkthrough video with drone footage and VFX.",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    link: "https://behance.net/"
  },

  /* ─── AI ────────────────────────────────────────────────────── */
  {
    title: "SupportBot AI",
    category: "ai",
    description: "Custom GPT-powered customer support chatbot with 95% resolution rate.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    link: "https://behance.net/"
  },
  {
    title: "DataMind Analytics",
    category: "ai",
    description: "AI-powered business intelligence dashboard with predictive analytics.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    link: "https://behance.net/"
  },

  /* ─── BRANDING ──────────────────────────────────────────────── */
  {
    title: "Orbit SaaS",
    category: "branding",
    description: "Full branding suite for B2B SaaS platform — logo, UI kit, pitch deck.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    link: "https://behance.net/"
  },
  {
    title: "Bloom Cosmetics",
    category: "branding",
    description: "Premium beauty brand identity with packaging design and social templates.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
    link: "https://behance.net/"
  },

  {
    title: "Studio Noir",
    category: "design",
    description: "Creative studio brand identity with bold typography and editorial design.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    link: "https://behance.net/"
  },

  {
    title: "AutoFlow Campaign",
    category: "video",
    description: "High-energy product video campaign for automotive brand.",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
    link: "https://behance.net/"
  }

];

/* ─── RENDER WORKS ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('worksGrid');
  if (!grid) return;

  grid.innerHTML = worksData.map(work => `
    <a href="${work.link}" target="_blank" rel="noopener" 
       class="work-card" data-category="${work.category}"
       data-aos="fade-up">
      <img src="${work.image}" alt="${work.title}" loading="lazy"
           onerror="this.parentElement.classList.add('work-placeholder'); this.style.display='none'; this.parentElement.innerHTML='<svg width=\\'40\\' height=\\'40\\' fill=\\'none\\' stroke=\\'currentColor\\' stroke-width=\\'1.5\\' viewBox=\\'0 0 24 24\\'><rect x=\\'3\\' y=\\'3\\' width=\\'18\\' height=\\'18\\' rx=\\'2\\'/><circle cx=\\'8.5\\' cy=\\'8.5\\' r=\\'1.5\\'/><path d=\\'m21 15-5-5L5 21\\'/></svg><span>${work.title}</span>' + this.parentElement.querySelector('.work-overlay').outerHTML; this.parentElement.querySelector('.work-overlay').remove();">
      <div class="work-overlay">
        <div class="work-category">${work.category}</div>
        <div class="work-title">${work.title}</div>
        <div class="work-desc">${work.description}</div>
      </div>
      <div class="work-link-icon">↗</div>
    </a>
  `).join('');

  // Re-init AOS for dynamically added elements
  if (typeof AOS !== 'undefined') {
    AOS.refresh();
  }
});
