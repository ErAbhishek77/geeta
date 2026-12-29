Build a complete, responsive, **multi-page website** for **Geeta Communication & Mobile Repairing Center** (Bakshi Ka Talab, Lucknow, UP) using pure **HTML5, CSS3, and vanilla JavaScript** (no frameworks or build tools).

### 1. Exact Design & Visual Style (ShatterFix Blueprint)
Replicate the **exact visual identity, layout structure, and component feel of ShatterFix.com**, while keeping typography and icons clean and consistent across every page (including the blog):
- **Color Palette (CSS Variables in `:root`):**
  - Primary Accent: `#66a400` (olive/lime green) — used for primary CTAs, active nav states, section title underlines (`50px × 3px` centered bar), category count badges, and logo accent. Hover state: `#528500`.
  - Main Canvas: `#ffffff` (pure white) — page backgrounds, sticky header, cards, 5-column footer.
  - Alternating Section Background: `#f6f7f8` (very light gray) — behind "Why Geeta Communication", pricing tables, and form cards.
  - Dark Contrast Panels: `#282828` (charcoal) — used for the overlapping/paired `Reach Us` card on the homepage, circular step-icon badges on `How It Works`, and the bottom copyright bar.
  - Text Colors: Headings `#323232` / `#000000`, Body `#4e4e4e`, Muted utility text `#777777`, Button text `#ffffff` on `#66a400` or `#66a400` on white outlined buttons.
  - Borders: Crisp `1px solid #e5e5e5` on cards and grids (flat, utility-first e-commerce aesthetic).
- **Typography:**
  - Load **Montserrat** from Google Fonts and use it across the entire site (body `14px` weight `400` line-height `22px`; hero `<h1>` `30px–38px` weight `600`; section `<h2>` `25px` weight `600` with `1px` letter-spacing and green underline; buttons `13px` weight `600` uppercase with `1px` letter-spacing).
- **Brand Logo (Inline SVG):**
  - Bold gray-and-green `"GC"` monogram with horizontal speed lines next to green `"Geeta Communication"` wordmark and gray subtitle `"Sahi Seva... Sahi Daam • Bakshi Ka Talab"`.
- **Clean SVG Icons & Real Shop Context:**
  - Use sharp inline SVG icons everywhere (no blank/missing circular badges, no overlapping text).
  - Include placeholders/slots where the shop owner can drop their real shopfront and standee photos (`assets/shop-front.jpg`, `assets/shop-board.jpg`) with clean CSS fallbacks.

### 2. Business Details (Extracted from Shop Signage)
Centralize all details in `SHOP_CONFIG` inside `js/data.js` so everything is easy to edit:
- **Name:** Geeta Communication & Mobile Repairing Center
- **Taglines:** *"Sahi Seva... Sahi Daam"* | *"Aapka Vishwas Hi Hamari Pehchan Hai"*
- **Location:** Near V-Mart & Bank of India, Chandrika Devi Marg, Bakshi Ka Talab (BKT), Lucknow, Uttar Pradesh
- **Phone / WhatsApp Numbers:** `+91 7521072675` (Primary / WhatsApp: `917521072675`), `+91 8429603157` (Secondary)
- **Service Mode:** **Walk-in local shop only** — explicitly NO online checkout, NO doorstep pickup/delivery, NO pincode checker, NO login/signup. Every CTA routes to **Call Now**, **WhatsApp Enquiry** (with pre-filled message), or **Get Directions (Google Maps)**.
- **Full Scope of Services:**
  1. Mobile Repairing (Screen/Display Folder, Outer Glass, Battery, Charging Port, Software Update, Water Damage, Speaker/Mic, Camera) — fast, reliable, with warranty
  2. Accessories (Tempered Glass, Back Covers, Mobile Skins, Chargers, Cables, Headphones, Neckbands, TWS Earbuds, Bluetooth Speakers/Sound)
  3. **Watches** (Smartwatches, Calling Watches, Watch Straps/Chargers & Classic Wristwatches)
  4. **Old Phones Buy, Sell & Exchange** (*"Purane Mobile Kharide, Beche Evam Badle Jate Hain"*) + New Mobile Sales
  5. SIM Card & Mobile Recharge Facility
- **Major Brands Highlighted:** Apple, Samsung, Vivo, Oppo, Xiaomi (Mi), Realme, OnePlus, Motorola, Poco, Nokia, Nothing.

### 3. Multipage Architecture & File Structure
Create these pages and shared assets:
- `index.html` — Homepage
- `repairs.html` — Mobile Repair & Screen Folder Price List + Interactive Repair Selector
- `accessories.html` — Accessories & Price List (Tempered Glass, Covers, Skins, Chargers, Headphones, Speakers)
- `watches.html` — Dedicated Watches Page (Smartwatches, Analog/Digital Watches, Watch Accessories & Prices)
- `buy-sell-phones.html` — Buy, Sell & Exchange Old Phones (Used Phone Stock + Instant Sell/Exchange Quote Form)
- `blog.html` — SEO Blog Hub (with full readable articles via modal or dedicated `blog-post.html?slug=...`)
- `about.html` — About Us, Walk-In Process & FAQ Accordion
- `contact.html` — Bakshi Ka Talab Location, Google Maps Embed, Shop Timings & Contact Form
- `css/styles.css` — Complete ShatterFix-style stylesheet & responsive rules
- `js/data.js` — `SHOP_CONFIG`, screen folder price tables, tempered/cover/accessory prices, watches catalog, used phones inventory, 6 full SEO blog articles, testimonials, and FAQs
- `js/main.js` — Shared sticky header & 5-column footer renderer, active nav highlighting, hero slider, brand/repair selector + sticky WhatsApp enquiry sidebar, category filters & search, sell-phone valuation WhatsApp builder, blog post viewer, and FAQ accordions

### 4. Shared Header & Footer (ShatterFix Layout)
- **Sticky Two-Row White Header:**
  - **Top Utility Row:** `Bakshi Ka Talab, Lucknow` | `+91 7521072675 / 8429603157` | Outlined `#66a400` `CALL NOW` button | Solid `#66a400` `WHATSAPP` button.
  - **Main Nav Row:** Logo on left; navigation links: `HOME`, `REPAIRS & PRICES`, `ACCESSORIES`, `WATCHES`, `BUY/SELL PHONES`, `BLOG`, `ABOUT & FAQ`, `CONTACT`. Responsive hamburger menu on mobile.
- **5-Column White Footer + `#282828` Copyright Bar:**
  - Col 1: Brand summary, *"Sahi Seva... Sahi Daam"*, social icons.
  - Col 2 (**Quick Links**): Home, Repairs & Prices, Accessories, Watches, Buy/Sell Old Phones, Blog, About & FAQ, Contact.
  - Col 3 (**Popular Services**): Screen Folder Replacement, Battery Replacement, Water Damage Repair, Software Update, Old Phone Exchange, SIM & Recharge.
  - Col 4 (**Accessories & More**): Tempered Glass, Mobile Covers & Skins, Fast Chargers, Headphones & Speakers, Smartwatches.
  - Col 5 (**Connect With Us**): Near V-Mart & Bank of India, Chandrika Devi Marg, Bakshi Ka Talab, Lucknow | `+91 7521072675`, `+91 8429603157`.
  - **Bottom Dark Bar (`#282828`):** `copyright © 2026 Geeta Communication, Bakshi Ka Talab. All Rights Reserved.` + `"Walk-In Store Only • Cash & UPI Accepted"`.

### 5. Detailed Page-by-Page Requirements

#### A. Homepage (`index.html`) — Exact ShatterFix Section Flow
1. **Full-Width 3-Slide Hero Carousel** (arrows, dots, auto-play):
   - Slide 1: *MOBILE REPAIRING CENTER IN BAKSHI KA TALAB* — *"Sahi Seva... Sahi Daam! Fast In-Store Repair With Warranty."* (CTA: `CHECK REPAIR PRICES` → `repairs.html`)
   - Slide 2: *BUY, SELL & EXCHANGE OLD PHONES* — *"Best Value for Used Smartphones & New Mobiles in BKT."* (CTA: `BUY / SELL PHONES` → `buy-sell-phones.html`)
   - Slide 3: *ACCESSORIES & WATCHES UNDER ONE ROOF* — *"Tempered Glass, Covers, Skins, Chargers, Audio & Smartwatches."* (CTA: `VIEW PRICES` → `accessories.html`)
2. **How It Works (4-Column Bordered Card Grid with Dark `#282828` Overlapping Circular Icons):**
   - `Visit Our BKT Shop` → `Free Quick Diagnosis` → `Fast In-Store Repair` → `Test & Pay (Cash/UPI)`
3. **Quick Price Highlights Strip:** Compact 4-card overview showing starting in-store prices for **Tempered Glass (from ₹49)**, **Mobile Covers & Skins (from ₹99)**, **Screen Folders (from ₹999)**, and **Smartwatches (from ₹699)** linking to their respective pages.
4. **Why Geeta Communication (2-Column Split):** Left side bulleted overview (all-brand repair, transparent prices, old phone buy/sell/exchange, accessories, SIM & recharge, walk-in BKT service); right side 4 hexagonal green/gray badges (`QUALITY PARTS`, `WARRANTY INCLUDED`, `FAST WALK-IN REPAIR`, `BEST LOCAL PRICES`).
5. **Brands We Repair & Deal In:** Clean strip for Apple, Samsung, Vivo, Oppo, Xiaomi (Mi), Realme, OnePlus, Motorola, Poco.
6. **HEAR IT FROM OUR CUSTOMERS (3-Card Testimonial Carousel):** Local Bakshi Ka Talab / Lucknow customer reviews covering screen folder repair, buying a used phone, tempered glass/skins, and smartwatches.
7. **Question, Comments? + Dark `#282828` Reach Us Card (ShatterFix Signature Split):** Left enquiry form + right dark charcoal card with BKT address, both phone numbers, and `Get Directions` button.

#### B. Repairs & Screen Folder Prices (`repairs.html`)
- Replicate ShatterFix's `/repair` layout: 3-step bar (`Select Brand` → `Select Repair / Folder` → `Ask Quote on WhatsApp`), Brand dropdown + Model search input, 3-column repair cards grid, and **sticky right-side `Repair Estimate List` sidebar** (replaces Checkout with `Send Estimate on WhatsApp` & `Call 7521072675`).
- **Dedicated Screen Folder Price List Table** (filterable by Brand: Apple, Samsung, Vivo, Oppo, Xiaomi/Redmi, Realme, OnePlus) clearly showing:
  - Model / Series
  - Standard / Compatible Folder (Indicative ₹)
  - Original / Service-Grade Folder (Indicative ₹)
  - Typical Walk-In Time (e.g., 45–90 mins)
  - Note: *"Prices are indicative in-store rates and may vary by exact model & stock."*

#### C. Accessories & Price List (`accessories.html`)
- Category tabs (`All`, `Tempered Glass`, `Covers & Mobile Skins`, `Chargers & Cables`, `Headphones & Audio`, `Speakers`, `SIM & Recharge`) + live search.
- Include a clear **Quick Price List Table** at the top for **Tempered Glass Prices** (Normal 2D ₹49, 11D/Super D ₹99, Matte Gaming ₹149, Anti-Spy Privacy ₹199, UV Curved Glass ₹299) and **Cover & Skin Prices** (Clear Silicone ₹99, Matte/Smoke ₹149, Camera-Protect/MagSafe ₹249, Heavy Armor ₹299, Custom Textured Mobile Skin ₹149–₹249).
- Below that, a 3-column ShatterFix-style card grid of accessories (chargers, Type-C/Lightning cables, wired earphones, neckbands, TWS earbuds, Bluetooth speakers) with indicative ₹ prices, `"Available In-Store"` badge, and `Ask on WhatsApp` button.

#### D. Dedicated Watches Page (`watches.html`)
- Full-width banner header matching ShatterFix's inner-page style.
- Filter tabs: `All Watches`, `Bluetooth Calling Smartwatches`, `AMOLED Smartwatches`, `Analog & Classic Watches`, `Watch Straps & Chargers`.
- 3-column product card grid with realistic models, key specs (display, battery, calling/sports modes, water resistance), indicative ₹ prices (e.g., ₹699 – ₹2,999), `"In-Store Demo Available"` badge, and `Check Stock on WhatsApp` CTA.
- Highlight box noting that customers can try watches in person at the Bakshi Ka Talab shop and also get watch straps/chargers fitted on the spot.

#### E. Buy, Sell & Exchange Old Phones (`buy-sell-phones.html`)
- Hero banner highlighting *"Purane Mobile Kharide, Beche Evam Badle Jate Hain — Instant Cash & Best Exchange Value in Bakshi Ka Talab"*.
- **Two-Tab / Two-Section Layout:**
  1. **Sell or Exchange Your Old Phone:** Interactive form (Brand, Model, RAM/Storage, Physical Condition, Screen/Battery Status, Original Box & Bill checkbox, Want Cash or Exchange?) → builds a structured summary and sends directly to WhatsApp (`7521072675`) for an instant shop quote. Include a 3-step note: *Bring Phone + Valid ID & Bill (if available) → 10-Minute Check at Shop → Instant Cash / UPI or Exchange*.
  2. **Pre-Owned Phones Available In-Store:** Filterable 3-column card grid of verified second-hand smartphones (e.g., iPhone, Samsung, OnePlus, Vivo, Oppo, Redmi) showing storage, condition grade (`Mint` / `Good`), battery health/check badge, indicative ₹ price, and `Reserve / Visit Shop` WhatsApp button.

#### F. SEO Blog Hub (`blog.html`) — Same ShatterFix Design System
- Keep the **exact same header, Montserrat font, and `#66a400` palette** (do NOT break the theme like ShatterFix's WordPress blog).
- 2-column layout: Left column with blog cards (featured banner, date, category badge, excerpt, `Read More` button that opens the full formatted article cleanly in an article view/modal or `blog-post.html?slug=...`); Right sidebar with `VISIT SHOP / GET QUOTE` CTA box, Search input, and Categories with `#66a400` count badges.
- Write **6 complete, genuinely helpful, local-SEO-optimized articles** (400–600 words each) targeting **Bakshi Ka Talab / Lucknow** search intent, with proper `<title>`, `<meta name="description">`, `<h1>`/`<h2>` structure, and JSON-LD `LocalBusiness` schema on `index.html` and `Article` schema on blog posts:
  1. *"How to Choose Between Original & Compatible Mobile Screen Folders (Complete Price & Quality Guide)"*
  2. *"Dropped Your Phone in Water? 5 Things to Do Immediately Before Visiting a Repair Shop in Bakshi Ka Talab"*
  3. *"Tempered Glass Buying Guide: Normal vs. 11D vs. Matte vs. Privacy vs. UV Glass Explained"*
  4. *"6 Things to Check Before Buying or Selling a Second-Hand Smartphone in Lucknow"*
  5. *"Why Cheap Duplicate Chargers Ruin Your Phone Battery (And How to Pick a Safe Fast Charger)"*
  6. *"Budget Smartwatches Under ₹2,000: What Features Actually Matter in 2026"*

#### G. About & FAQ (`about.html`) + Contact (`contact.html`)
- `about.html`: Shop story in Bakshi Ka Talab, walk-in transparency promise, services checklist (including New Phones, Old Phones Buy/Sell/Exchange, Repairs, Accessories, Watches, SIM & Recharge), and interactive `+`/`−` FAQ accordion.
- `contact.html`: 4-column info strip (Address near V-Mart & Bank of India, Chandrika Devi Marg, BKT; Phone `7521072675` / `8429603157`; Timings; Social/WhatsApp), embedded Google Map centered on Bakshi Ka Talab, Lucknow, and validated enquiry form.

### 6. Technical & SEO Standards
- Add `LocalBusiness` JSON-LD structured data with Bakshi Ka Talab, Lucknow location and both phone numbers.
- Unique SEO `<title>` and `<meta name="description">` on every HTML page.
- Zero console errors, zero broken links/images, full keyboard/ARIA accessibility, and clean mobile responsiveness across `1440px`, `768px`, and `375px`.
### 7. Enhanced Animations, Transitions & Interactive Micro-Experiences
Keep the exact ShatterFix clean utility aesthetic (`#66a400`, `#ffffff`, `#282828`, Montserrat), while elevating the feel with smooth, GPU-accelerated animations (`transform` and `opacity` with `cubic-bezier(0.22, 1, 0.36, 1)` easing):

- **Scroll-Triggered Staggered Reveals (`IntersectionObserver`):**
  - Fade-up entrance (`translateY(24px) → 0`) with a `70ms` stagger across cards (How It Works, Repair Cards, Accessories, Watches, Used Phones, and Blog Posts).
  - Animate every centered `#66a400` section-heading underline (`scaleX(0) → scaleX(1)`) as each section enters the viewport.
- **Hero Carousel Polish:**
  - Smooth crossfade with a subtle slow zoom (`scale(1) → scale(1.05)`) on slide visuals, staggered text entrance (eyebrow → `<h1>` → subtitle → CTA), and an animated `#66a400` auto-play progress bar along the bottom edge of the hero.
- **Interactive Card & Button Micro-Interactions:**
  - Cards lift smoothly (`translateY(-5px)`) on hover with a subtle border transition to `#66a400`, soft shadow (`0 12px 26px rgba(102, 164, 0, 0.12)`), and gentle SVG icon scale/tilt.
  - Primary `#66a400` buttons feature a subtle diagonal light-sheen sweep on hover and tactile press feedback (`scale(0.97)`).
  - Sticky header transitions smoothly on scroll (compact padding + soft drop shadow).
- **Signature Mobile-Shop Interactive Experiences:**
  1. **Interactive "Cracked vs. Repaired" Screen Comparison Slider** (on `index.html` or `repairs.html`): A smooth draggable before/after handle (mouse + touch) comparing a shattered screen to a freshly replaced display.
  2. **Animated Trust Counter Strip:** Smooth `requestAnimationFrame` count-up stats triggered on scroll (e.g., `5,000+ Phones Repaired`, `45 Min Avg. Screen Fix`, `10+ Top Brands`, `100% Walk-In Transparency`).
  3. **Infinite Brand Logo Marquee:** Seamless, pause-on-hover horizontal ticker showcasing supported brands (Apple, Samsung, Vivo, Oppo, Mi, Realme, OnePlus, Motorola, Poco, Nothing).
  4. **How It Works Animated Step Flow:** Subtle dashed connector line between the 4 cards on desktop + soft hover ring pulse on the dark `#282828` circular icon badges.
  5. **Estimate & Filter Feedback (`repairs.html`, `accessories.html`, `watches.html`):** Smooth fade/scale transitions when switching category tabs, an animated count bump on the sticky `Repair Estimate List` sidebar, and a sleek `#282828` bottom toast notification (`"Added to Repair Estimate ✓"`) with a `#66a400` accent bar.
  6. **Interactive Condition Meter (`buy-sell-phones.html`):** Selecting phone condition (`Mint`, `Good`, `Average`, `Cracked`) smoothly animates a live value-tier progress bar before generating the WhatsApp quote.
  7. **Smooth Accordions, Reading Progress & Floating Controls:** Fluid `grid-template-rows` height transitions on FAQ accordions with rotating `+` → `×` icons; a `3px` `#66a400` reading-progress bar at the top of `blog.html` articles; a gentle sonar pulse on the floating WhatsApp button; and a circular SVG scroll-progress **Back to Top** button.
- **Performance & Accessibility Guardrail:**
  - Respect `@media (prefers-reduced-motion: reduce)` by disabling non-essential motion cleanly while keeping all interactive states functional.

# Reference Website : https://shatterfix.com