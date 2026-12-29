# Geeta Communication & Mobile Repairing Center — Version Log

## v1.0.0 (2026-12-28) — Initial Multi-Page Website Release

Built from scratch using pure **HTML5, CSS3, and vanilla JavaScript** (no frameworks or build tools), replicating the ShatterFix.com clean utility-first visual identity (`#66a400` olive/lime accent, `#ffffff` canvas, `#f6f7f8` alternating sections, `#282828` dark contrast panels, and **Montserrat** typography).

### Business Scope Included
- **Shop:** Geeta Communication & Mobile Repairing Center
- **Taglines:** *"Sahi Seva... Sahi Daam"* | *"Aapka Vishwas Hi Hamari Pehchan Hai"*
- **Location:** Near V-Mart & Bank of India, Chandrika Devi Marg, Bakshi Ka Talab (BKT), Lucknow, UP
- **Contacts:** `+91 7521072675` (Primary / WhatsApp), `+91 8429603157` (Secondary)
- **Mode:** Walk-in local shop only (no online checkout, no pickup/delivery, no login/signup); all CTAs route to **Call**, **WhatsApp Enquiry**, or **Google Maps Directions**.

### Files Created
| File | Purpose |
| --- | --- |
| `css/styles.css` | Complete design system (`:root` variables), sticky two-row header, hero carousel, comparison slider, marquee, tables, modal reader, FAQ accordion, floating WhatsApp/back-to-top controls, responsive rules (`1440px`, `768px`, `375px`), and `prefers-reduced-motion` support. |
| `js/data.js` | Centralized `SHOP_CONFIG`, `BRANDS`, `REPAIR_SERVICES`, `SCREEN_FOLDER_PRICES`, `TEMPERED_PRICE_TABLE`, `COVER_PRICE_TABLE`, `ACCESSORIES_CATALOG`, `WATCHES_CATALOG`, `USED_PHONES_INVENTORY`, `TESTIMONIALS`, `FAQS`, and 6 full SEO `BLOG_POSTS`. |
| `js/main.js` | Shared header & 5-column footer renderer, active nav highlighting, hero slider with progress bar, draggable cracked-vs-repaired slider, scroll reveals & underline animations, count-up stats, FAQ accordions, toast notifications, and WhatsApp enquiry form builder. |
| `index.html` | Homepage with 3-slide hero carousel, 4-step How It Works grid, Quick Price Highlights, Trust Counter Strip, Why Geeta Communication split, Cracked vs. Repaired comparison slider, infinite brand marquee, testimonials, and Question/Reach Us split. Includes `LocalBusiness` JSON-LD schema. |
| `repairs.html` | 3-step repair selector, brand/model inputs, repair service cards, sticky `Repair Estimate List` sidebar with WhatsApp quote builder, and brand-filterable Screen Folder Price List table. |
| `accessories.html` | Tempered glass & cover/skin quick price tables, category filter tabs, live search, and 3-column accessories catalog grid with WhatsApp stock enquiry buttons. |
| `watches.html` | Dedicated watches page with filter tabs (BT Calling, AMOLED, Analog, Straps & Chargers), in-store demo highlight, and WhatsApp stock check CTAs. |
| `buy-sell-phones.html` | Interactive sell/exchange valuation form with live animated condition meter (`Mint`, `Good`, `Average`, `Cracked`), 3-step walk-in process card, and filterable pre-owned smartphone inventory. |
| `blog.html` | SEO blog hub using the exact same ShatterFix theme, category filter with `#66a400` count badges, live search, and full-article modal reader with sticky reading-progress bar. |
| `about.html` | Shop story, walk-in promise checklist, photo slots (`assets/shop-front.jpg`, `assets/shop-board.jpg`) with graceful CSS fallbacks, and interactive FAQ accordion. |
| `contact.html` | 4-column info strip, embedded Google Map centered on Bakshi Ka Talab, Lucknow, and validated WhatsApp enquiry form. |

### Key Animations & Micro-Experiences
- Scroll-triggered fade-up reveals and `#66a400` heading underline `scaleX` animations via `IntersectionObserver`.
- Hero carousel slow zoom, staggered text entrance, and animated bottom progress bar.
- Draggable mouse/touch **Cracked vs. Repaired** screen comparison slider.
- `requestAnimationFrame` count-up trust counters and pause-on-hover brand marquee.
- Animated count bump on `Repair Estimate List` badge, bottom `#282828` toast notification, live condition meter bar, smooth `grid-template-rows` FAQ accordions, sonar pulse on floating WhatsApp button, and SVG scroll-progress Back to Top button.

### Known Notes / Next Possible Versions
- Replace the placeholder photo slots in `about.html` by adding real photos at `assets/shop-front.jpg` and `assets/shop-board.jpg`.
- Update indicative prices or add exact model-wise stock directly inside `js/data.js`.


---

## v1.1.0 (2026-12-29) — Interactive Issue Checker, Customer Reviews, Updated Pricing & Mobile Polish

### Changes Made
- **Replaced Cracked vs. Repaired Screen Slider (`index.html`, `css/styles.css`):** Replaced with an interactive **Quick Phone Issue Checker** where visitors tap an issue (*Cracked Screen, Battery Drain, Charging Issue, Water Damage, Speaker / Mic, Hang / Software*) to see estimated starting price, repair time, warranty, and a pre-filled WhatsApp Quote button.
- **Added Customer Reviews (`js/data.js`, `index.html`):** Expanded `TESTIMONIALS` to 6 local reviews including **Abhishek Gupta**, **Joya Khan**, **Shivansh Singh**, **Mukul Verma**, **Soni Pal**, and **Rahul Verma**, each showing their **phone model**, star rating, service, location, and comment.
- **Updated Starting Prices (`js/data.js`, `index.html`, `accessories.html`):**
  - Tempered Glass: **₹40 onwards** (was ₹49)
  - Mobile Covers: **₹80 onwards** (was ₹99)
  - Screen Folders: **₹600 onwards** (was ₹999)
  - Smartwatches: **₹449 onwards** (added budget calling smartwatch entry)
- **Enhanced Mobile Responsiveness (`css/styles.css`):** Improved spacing, centered top utility bar, full-width stacked hero buttons, 2-column issue checker tabs, single-column stat cards, compact modal padding, and repositioned floating WhatsApp/back-to-top buttons for `<= 768px` and `<= 480px` viewports.
