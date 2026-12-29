/* ==========================================================================
   Geeta Communication & Mobile Repairing Center — Centralized Data Store
   Edit SHOP_CONFIG or any catalog array below to update the entire site.
   ========================================================================== */

const SHOP_CONFIG = {
  name: 'Geeta Communication & Mobile Repairing Center',
  shortName: 'Geeta Communication',
  tagline: 'Sahi Seva... Sahi Daam',
  taglineSecondary: 'Aapka Vishwas Hi Hamari Pehchan Hai',
  city: 'Bakshi Ka Talab, Lucknow',
  address: 'Near V-Mart & Bank of India, Chandrika Devi Marg, Bakshi Ka Talab (BKT), Lucknow, Uttar Pradesh',
  phonePrimary: '+91 7521072675',
  phonePrimaryRaw: '7521072675',
  phoneSecondary: '+91 8429603157',
  phoneSecondaryRaw: '8429603157',
  whatsappNumber: '917521072675',
  timings: 'Open All Days: 10:00 AM – 9:00 PM',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=V-Mart+Bakshi+Ka+Talab+Chandrika+Devi+Marg+Lucknow',
  mapsEmbed: 'https://maps.google.com/maps?q=Bakshi%20Ka%20Talab%20Lucknow&t=&z=14&ie=UTF8&iwloc=&output=embed',
  serviceMode: 'Walk-In Store Only • Cash & UPI Accepted'
};

const BRANDS = [
  'Apple', 'Samsung', 'Vivo', 'Oppo', 'Xiaomi (Mi)',
  'Realme', 'OnePlus', 'Motorola', 'Poco', 'Nokia', 'Nothing'
];

const REPAIR_SERVICES = [
  { id: 'r1', name: 'Screen / Display Folder Replacement', category: 'Display', priceFrom: 600, time: '45–90 mins', warranty: '3 Months Warranty', desc: 'Complete LCD/AMOLED folder replacement for cracked, blank, or touch-dead screens.' },
  { id: 'r2', name: 'Outer Glass (OCA) Replacement', category: 'Display', priceFrom: 499, time: '60–120 mins', warranty: '1 Month Warranty', desc: 'Keep your original display intact when only the top glass is cracked.' },
  { id: 'r3', name: 'Battery Replacement', category: 'Power', priceFrom: 599, time: '30–45 mins', warranty: '6 Months Warranty', desc: 'Fix fast draining, swollen, or suddenly shutting-down batteries.' },
  { id: 'r4', name: 'Charging Port / Jack Repair', category: 'Power', priceFrom: 299, time: '30–45 mins', warranty: '1 Month Warranty', desc: 'Solve loose charging cables, slow charging, or dead Type-C/Micro-USB ports.' },
  { id: 'r5', name: 'Software Update & Flashing', category: 'Software', priceFrom: 249, time: '30–60 mins', warranty: 'Check & Verify', desc: 'Fix boot-loop, hanging, virus issues, and official OS updates.' },
  { id: 'r6', name: 'Water Damage Recovery', category: 'Motherboard', priceFrom: 499, time: '2–24 hrs', warranty: 'Depends on Damage', desc: 'Ultrasonic motherboard cleaning and short-circuit repair for liquid-damaged phones.' },
  { id: 'r7', name: 'Speaker, Ear-Piece & Mic Fix', category: 'Audio', priceFrom: 249, time: '30–45 mins', warranty: '1 Month Warranty', desc: 'Clear voice calling and loud media audio restoration.' },
  { id: 'r8', name: 'Back Glass / Body Panel Change', category: 'Body', priceFrom: 499, time: '45–60 mins', warranty: 'Fitment Check', desc: 'Replace broken back glass or bent side frames cleanly.' },
  { id: 'r9', name: 'Camera Lens & Module Repair', category: 'Camera', priceFrom: 299, time: '30–60 mins', warranty: '1 Month Warranty', desc: 'Fix blurry photos, cracked camera glass, or focus failure.' }
];

const SCREEN_FOLDER_PRICES = [
  { brand: 'Apple', model: 'iPhone 11 / XR', standard: '₹2,199 – ₹2,699', original: '₹3,999 – ₹4,999', time: '60 mins' },
  { brand: 'Apple', model: 'iPhone 12 / 13 Series', standard: '₹3,499 – ₹4,999', original: '₹6,999 – ₹9,500', time: '60–90 mins' },
  { brand: 'Samsung', model: 'Galaxy A12 / A13 / A14 / M12', standard: '₹1,199 – ₹1,599', original: '₹2,199 – ₹2,799', time: '45–60 mins' },
  { brand: 'Samsung', model: 'Galaxy A52 / A53 / A54 (AMOLED)', standard: '₹2,499 – ₹3,299', original: '₹4,999 – ₹6,499', time: '60–90 mins' },
  { brand: 'Vivo', model: 'Y12 / Y15 / Y17 / Y20 / Y21', standard: '₹600 – ₹1,199', original: '₹1,699 – ₹2,199', time: '45 mins' },
  { brand: 'Vivo', model: 'V23 / V25 / V27 (AMOLED)', standard: '₹2,699 – ₹3,499', original: '₹4,899 – ₹6,200', time: '60–90 mins' },
  { brand: 'Oppo', model: 'A15 / A16 / A53 / A54', standard: '₹600 – ₹1,299', original: '₹1,799 – ₹2,299', time: '45 mins' },
  { brand: 'Oppo', model: 'F19 / F21 Pro / Reno Series', standard: '₹2,599 – ₹3,499', original: '₹4,799 – ₹5,999', time: '60–90 mins' },
  { brand: 'Xiaomi/Redmi', model: 'Redmi 9 / 9A / 10 / 12', standard: '₹600 – ₹1,199', original: '₹1,599 – ₹2,099', time: '45 mins' },
  { brand: 'Xiaomi/Redmi', model: 'Redmi Note 10 / 11 / 12 Pro', standard: '₹2,299 – ₹2,999', original: '₹3,999 – ₹4,999', time: '60 mins' },
  { brand: 'Realme', model: 'Realme C11 / C21 / C35 / 9i', standard: '₹600 – ₹1,299', original: '₹1,699 – ₹2,199', time: '45 mins' },
  { brand: 'OnePlus', model: 'Nord CE 2 / CE 3 / 9R', standard: '₹2,699 – ₹3,499', original: '₹4,999 – ₹6,499', time: '60–90 mins' }
];

const TEMPERED_PRICE_TABLE = [
  { type: 'Normal 2D Tempered Glass', price: '₹40', bestFor: 'Everyday basic scratch protection' },
  { type: '11D / Super D Edge-to-Edge', price: '₹80', bestFor: 'Full screen coverage & smooth touch' },
  { type: 'Matte Gaming Anti-Glare Glass', price: '₹149', bestFor: 'Smudge-free smooth gaming & outdoor use' },
  { type: 'Anti-Spy Privacy Glass', price: '₹199', bestFor: 'Hides screen from side angles' },
  { type: 'UV Curved Tempered Glass', price: '₹299', bestFor: 'Curved AMOLED display phones' }
];

const COVER_PRICE_TABLE = [
  { type: 'Clear Silicone Back Cover', price: '₹80', bestFor: 'Slim & lightweight daily protection' },
  { type: 'Matte / Smoke Translucent Cover', price: '₹129', bestFor: 'Anti-fingerprint sleek finish' },
  { type: 'Camera-Protect / MagSafe Cover', price: '₹249', bestFor: 'Raised lens guard & magnetic ring' },
  { type: 'Heavy Duty Armor Back Cover', price: '₹299', bestFor: 'Rugged drop & corner shock protection' },
  { type: 'Custom Textured Mobile Skin', price: '₹149 – ₹249', bestFor: 'Scratch protection + stylish look without bulk' }
];

const ACCESSORIES_CATALOG = [
  { id: 'a1', category: 'Tempered Glass', name: '11D Full Glue Tempered Glass', price: '₹99', specs: 'Edge-to-edge fit, free in-store application' },
  { id: 'a2', category: 'Tempered Glass', name: 'UV Curved Tempered Glass', price: '₹299', specs: 'Ideal for Vivo/OnePlus/Samsung curved screens' },
  { id: 'a3', category: 'Covers & Mobile Skins', name: 'Custom Textured Mobile Skin', price: '₹149 – ₹249', specs: 'Matte, leather, carbon & anime designs fitted cleanly' },
  { id: 'a4', category: 'Covers & Mobile Skins', name: 'MagSafe Camera-Protect Case', price: '₹249', specs: 'Shockproof TPU bumper with lens protection' },
  { id: 'a5', category: 'Chargers & Cables', name: '25W / 33W Fast Wall Charger', price: '₹349 – ₹699', specs: 'Safe IC protection, Type-C fast charging support' },
  { id: 'a6', category: 'Chargers & Cables', name: 'Braided Type-C / Lightning Cable', price: '₹149 – ₹249', specs: 'Fast data sync & tangle-free durable cable' },
  { id: 'a7', category: 'Headphones & Audio', name: 'Wired Earphones (3.5mm / Type-C)', price: '₹149 – ₹349', specs: 'Deep bass with built-in calling mic' },
  { id: 'a8', category: 'Headphones & Audio', name: 'Bluetooth Neckband (20–30 hr)', price: '₹499 – ₹899', specs: 'Magnetic earbuds, fast charge, clear calls' },
  { id: 'a9', category: 'Headphones & Audio', name: 'TWS Wireless Earbuds', price: '₹699 – ₹1,499', specs: 'Low latency, charging case, touch controls' },
  { id: 'a10', category: 'Speakers', name: 'Portable Bluetooth Speaker', price: '₹499 – ₹1,299', specs: 'Loud stereo sound, USB/AUX/TF card support' },
  { id: 'a11', category: 'SIM & Recharge', name: 'New SIM Card & MNP Porting', price: 'In-Store', specs: 'Jio, Airtel, Vi new connections & number porting' },
  { id: 'a12', category: 'SIM & Recharge', name: 'Instant Mobile & DTH Recharge', price: 'All Plans', specs: 'Cash & UPI accepted for all telecom operators' }
];

const WATCHES_CATALOG = [
  { id: 'w0', category: 'Bluetooth Calling Smartwatches', name: 'Smart Fit Daily Calling Watch', price: '₹449', specs: '1.83" HD display • BT Calling • Sports modes • Lightweight' },
  { id: 'w1', category: 'Bluetooth Calling Smartwatches', name: 'Ultra Pro Max Calling Smartwatch', price: '₹999', specs: '2.0" HD display • BT Calling • 7-day battery • IP67' },
  { id: 'w2', category: 'Bluetooth Calling Smartwatches', name: 'Active Fit BT Calling Watch', price: '₹1,299', specs: '1.85" display • 100+ sports modes • Heart rate & SpO2' },
  { id: 'w3', category: 'AMOLED Smartwatches', name: 'Curve AMOLED Premium Watch', price: '₹2,199', specs: '1.96" AMOLED • Always-on display • Metal dial' },
  { id: 'w4', category: 'AMOLED Smartwatches', name: 'Titan-Style Round AMOLED', price: '₹2,699', specs: '1.43" Round AMOLED • Rotating crown • BT Calling' },
  { id: 'w5', category: 'Analog & Classic Watches', name: 'Classic Steel Strap Wristwatch', price: '₹699', specs: 'Quartz movement • Water resistant • Daily formal look' },
  { id: 'w6', category: 'Analog & Classic Watches', name: 'Executive Leather Dial Watch', price: '₹849', specs: 'Soft leather strap • Scratch-resistant glass' },
  { id: 'w7', category: 'Watch Straps & Chargers', name: 'Silicone / Ocean Loop Watch Strap', price: '₹149 – ₹249', specs: 'Multiple colors • Free fitting at BKT shop' },
  { id: 'w8', category: 'Watch Straps & Chargers', name: 'Metal Chain / Milanese Strap', price: '₹299 – ₹399', specs: 'Magnetic clasp • Fits 42/44/45/49mm dials' },
  { id: 'w9', category: 'Watch Straps & Chargers', name: 'Magnetic Smartwatch Charging Cable', price: '₹199', specs: 'Compatible with most 2-pin & wireless smartwatches' }
];

const USED_PHONES_INVENTORY = [
  { id: 'u1', brand: 'Apple', name: 'iPhone 12 (128GB)', condition: 'Mint', battery: '88% Health', price: '₹24,999', note: 'Original display, checked in-store' },
  { id: 'u2', brand: 'OnePlus', name: 'OnePlus Nord CE 3 (8/128GB)', condition: 'Mint', battery: 'Verified OK', price: '₹14,999', note: 'Box & fast charger available' },
  { id: 'u3', brand: 'Samsung', name: 'Samsung Galaxy A54 5G (8/128GB)', condition: 'Good', battery: 'Verified OK', price: '₹16,499', note: 'AMOLED display, smooth 120Hz' },
  { id: 'u4', brand: 'Vivo', name: 'Vivo V25 5G (8/128GB)', condition: 'Mint', battery: 'Verified OK', price: '₹13,999', note: 'Color-changing back, great camera' },
  { id: 'u5', brand: 'Redmi', name: 'Redmi Note 12 5G (6/128GB)', condition: 'Good', battery: 'Verified OK', price: '₹9,999', note: 'Clean condition, ready to use' },
  { id: 'u6', brand: 'Oppo', name: 'Oppo F21 Pro (8/128GB)', condition: 'Good', battery: 'Verified OK', price: '₹10,499', note: 'With bill & shop check warranty' }
];

const TESTIMONIALS = [
  {
    name: 'Abhishek Gupta',
    phoneModel: 'Redmi Note 11 Pro',
    location: 'Bakshi Ka Talab, Lucknow',
    service: 'Screen Folder Replacement',
    stars: 5,
    quote: 'My Redmi Note 11 Pro display broke completely. Got a fresh folder fitted in under an hour at a very genuine price. Touch feels super smooth — true Sahi Seva, Sahi Daam!'
  },
  {
    name: 'Joya Khan',
    phoneModel: 'Vivo V25 5G',
    location: 'Chandrika Devi Marg, BKT',
    service: 'UV Glass & Back Cover',
    stars: 5,
    quote: 'Best shop near V-Mart for UV curved tempered glass and stylish covers. Dust-free fitting, polite behavior, and prices are much better than online.'
  },
  {
    name: 'Shivansh Singh',
    phoneModel: 'OnePlus Nord CE 3',
    location: 'BKT Market, Lucknow',
    service: 'Old Phone Exchange',
    stars: 5,
    quote: 'Exchanged my old phone here and got an instant fair quote via UPI in just 10 minutes. Everything is checked transparently right in front of you.'
  },
  {
    name: 'Mukul Verma',
    phoneModel: 'Samsung Galaxy A54',
    location: 'Itaunja Road, BKT',
    service: 'Battery Replacement',
    stars: 5,
    quote: 'My Samsung battery was draining fast and heating up. They replaced it quickly with warranty, and now the backup easily lasts a full day.'
  },
  {
    name: 'Soni Pal',
    phoneModel: 'iPhone 12',
    location: 'Bakshi Ka Talab, Lucknow',
    service: 'Smartwatch & Accessories',
    stars: 5,
    quote: 'Bought a Bluetooth calling smartwatch starting under ₹500 and a fast charger for my iPhone. Great variety and helpful guidance at the counter.'
  },
  {
    name: 'Rahul Verma',
    phoneModel: 'Realme 9i',
    location: 'Bakshi Ka Talab, Lucknow',
    service: 'Charging Port Repair',
    stars: 4,
    quote: 'Quick charging jack repair on the same day. Honest advice without pushing unnecessary repairs. Highly recommended local shop in BKT.'
  }
];

const FAQS = [
  {
    q: 'Do you offer doorstep pickup or online checkout?',
    a: 'No. Geeta Communication is a 100% walk-in local shop in Bakshi Ka Talab, Lucknow. You visit our shop, inspect parts or phones in person, and pay via Cash or UPI after checking.'
  },
  {
    q: 'How long does a screen folder replacement take?',
    a: 'Most Android and iPhone screen folder replacements take 45 to 90 minutes at our shop, depending on model availability and adhesive curing time.'
  },
  {
    q: 'Do you buy and exchange old mobile phones?',
    a: 'Yes! Purane mobile kharide, beche evam badle jate hain. Bring your phone along with a valid ID (and original box/bill if available) for a quick 10-minute check and instant Cash/UPI payment.'
  },
  {
    q: 'Is there any warranty on mobile repairs?',
    a: 'Yes. Standard screen folders include up to 3 months warranty (excluding physical/liquid damage) and batteries include up to 6 months warranty depending on the grade chosen.'
  },
  {
    q: 'Where is Geeta Communication located?',
    a: 'We are located near V-Mart & Bank of India, Chandrika Devi Marg, Bakshi Ka Talab (BKT), Lucknow, Uttar Pradesh.'
  }
];

const BLOG_POSTS = [
  {
    slug: 'original-vs-compatible-mobile-screen-folders',
    title: 'How to Choose Between Original & Compatible Mobile Screen Folders (Complete Price & Quality Guide)',
    category: 'Repair Guides',
    date: 'Dec 20, 2026',
    readTime: '4 min read',
    excerpt: 'Confused by different screen folder rates in Lucknow? Learn the real difference in brightness, touch response, and warranty before replacing your display.',
    content: `
      <p>When your phone display cracks or stops responding to touch, the first question you face at any repair shop is whether to choose a <strong>compatible (standard) folder</strong> or an <strong>original / service-grade folder</strong>. At Geeta Communication in Bakshi Ka Talab, we believe in explaining the difference clearly before you decide.</p>
      <h3>1. Display Brightness & Colors</h3>
      <p>Compatible LCD/TFT folders are designed to keep repair costs low (starting from ₹999). They work well for calling, WhatsApp, and everyday browsing. Original/AMOLED folders offer deeper blacks, truer colors, and much better sunlight visibility—ideal if you watch videos or use your phone heavily outdoors.</p>
      <h3>2. Touch Sensitivity & Gaming</h3>
      <p>If you type fast or play games like BGMI or Free Fire, an original or high-grade folder provides smoother multi-touch response and lower latency.</p>
      <h3>3. Power Consumption & Fitment</h3>
      <p>Original-grade panels generally consume less battery and fit flush into the frame, reducing the chance of light leakage around the edges.</p>
      <h3>Which One Should You Pick?</h3>
      <ul>
        <li><strong>Budget / Secondary Phone:</strong> Choose a standard compatible folder with proper warranty.</li>
        <li><strong>Primary Daily Phone (AMOLED):</strong> Invest in an original/service-grade folder for long-term comfort and resale value.</li>
      </ul>
      <p>Visit Geeta Communication near V-Mart &amp; Bank of India, Bakshi Ka Talab, to compare both options live before installation.</p>
    `
  },
  {
    slug: 'dropped-phone-in-water-5-things-to-do',
    title: 'Dropped Your Phone in Water? 5 Things to Do Immediately Before Visiting a Repair Shop in Bakshi Ka Talab',
    category: 'Emergency Tips',
    date: 'Dec 15, 2026',
    readTime: '4 min read',
    excerpt: 'Quick action in the first 10 minutes can save your smartphone motherboard. Avoid these common mistakes like hair dryers and charging cables.',
    content: `
      <p>Accidental water spills happen all the time. What you do in the next few minutes decides whether your phone needs a simple cleaning or a costly motherboard repair.</p>
      <h3>1. Turn It Off Immediately</h3>
      <p>Do not keep pressing buttons to check if it works. Water + electricity causes short circuits on the motherboard.</p>
      <h3>2. Never Plug In the Charger</h3>
      <p>Charging a wet phone is the fastest way to permanently burn the charging IC and battery connector.</p>
      <h3>3. Remove SIM Tray, Cover &amp; Shake Gently</h3>
      <p>Wipe the exterior with a dry microfiber cloth and gently tap excess water out of the charging port.</p>
      <h3>4. Skip the Hair Dryer &amp; Rice Myth</h3>
      <p>Hot air can melt internal adhesives and push moisture deeper. Uncooked rice leaves dust inside ports and does not remove corrosion.</p>
      <h3>5. Visit a Professional Repair Shop Quickly</h3>
      <p>Bring the phone to Geeta Communication in Bakshi Ka Talab for ultrasonic motherboard cleaning before rust spreads across the PCB.</p>
    `
  },
  {
    slug: 'tempered-glass-buying-guide-normal-11d-matte-uv',
    title: 'Tempered Glass Buying Guide: Normal vs. 11D vs. Matte vs. Privacy vs. UV Glass Explained',
    category: 'Accessories',
    date: 'Dec 10, 2026',
    readTime: '4 min read',
    excerpt: 'Not all tempered glasses are the same. Here is a quick breakdown of prices from ₹49 to ₹299 so you buy the right protection for your screen.',
    content: `
      <p>Replacing a broken screen costs ₹999 to ₹6,000+, whereas a good tempered glass costs ₹49 to ₹299. Here is how to pick the right one for your phone:</p>
      <ul>
        <li><strong>Normal 2D Glass (₹49):</strong> Basic flat protection against keys and light scratches.</li>
        <li><strong>11D / Super D Full Glue (₹99):</strong> Edge-to-edge coverage with smoother rounded edges and better dust resistance.</li>
        <li><strong>Matte Gaming Glass (₹149):</strong> Anti-glare, anti-fingerprint finish loved by gamers and outdoor users.</li>
        <li><strong>Anti-Spy Privacy Glass (₹199):</strong> Tinted layer that keeps your screen readable only when viewed straight on.</li>
        <li><strong>UV Curved Glass (₹299):</strong> Specifically engineered for curved AMOLED phones where normal flat glass peels off.</li>
      </ul>
      <p>All tempered glasses are fitted dust-free inside our Bakshi Ka Talab shop.</p>
    `
  },
  {
    slug: '6-things-check-before-buying-selling-second-hand-phone',
    title: '6 Things to Check Before Buying or Selling a Second-Hand Smartphone in Lucknow',
    category: 'Buy & Sell',
    date: 'Dec 04, 2026',
    readTime: '5 min read',
    excerpt: 'Planning to buy or exchange an old phone in BKT? Follow this 6-point checklist to verify display, battery health, IMEI, and fair pricing.',
    content: `
      <p>Second-hand smartphones offer great value when checked properly. Before you buy or sell a used phone in Lucknow, always verify these six essentials:</p>
      <ul>
        <li><strong>IMEI &amp; Bill Verification:</strong> Match the IMEI number on the phone (*#06#) with the box or bill, and carry a valid ID when selling.</li>
        <li><strong>Display &amp; Touch Test:</strong> Check for dead pixels, yellow tint, ghost touches, or uneven brightness.</li>
        <li><strong>Battery Health:</strong> Check how fast the percentage drops during 5 minutes of video/camera use.</li>
        <li><strong>Charging Port &amp; Speakers:</strong> Test a real charger, loudspeaker, ear-piece, and mic on a call.</li>
        <li><strong>Camera Focus &amp; Sensors:</strong> Verify front/rear cameras, flash, fingerprint sensor, and Face ID.</li>
        <li><strong>Network &amp; Reset Status:</strong> Insert a SIM to confirm 4G/5G signal and ensure all Google/iCloud accounts are removed.</li>
      </ul>
      <p>At Geeta Communication, every pre-owned phone is tested transparently right in front of you.</p>
    `
  },
  {
    slug: 'why-cheap-duplicate-chargers-ruin-phone-battery',
    title: 'Why Cheap Duplicate Chargers Ruin Your Phone Battery (And How to Pick a Safe Fast Charger)',
    category: 'Battery Care',
    date: 'Nov 26, 2026',
    readTime: '4 min read',
    excerpt: 'Buying a ₹80 duplicate adapter might save money today, but it often causes overheating, slow charging, and battery swelling within months.',
    content: `
      <p>Many battery replacement cases we see at our Bakshi Ka Talab shop start with the same root cause: a cheap, uncertified duplicate charger. These adapters lack proper voltage regulation and overheat the phone's charging IC.</p>
      <h3>Warning Signs of a Bad Charger</h3>
      <ul>
        <li>Adapter or phone gets unusually hot during normal charging.</li>
        <li>Touchscreen behaves erratically while plugged in.</li>
        <li>Battery percentage jumps rapidly or drops right after unplugging.</li>
      </ul>
      <h3>How to Choose a Safe Fast Charger</h3>
      <p>Match your phone's supported wattage (18W, 25W, 33W, or 45W), use a thick braided Type-C cable, and buy from a trusted local store that lets you test charging speed before you leave.</p>
    `
  },
  {
    slug: 'budget-smartwatches-under-2000-what-matters',
    title: 'Budget Smartwatches Under ₹2,000: What Features Actually Matter in 2026',
    category: 'Watches',
    date: 'Nov 18, 2026',
    readTime: '4 min read',
    excerpt: 'From Bluetooth calling to battery backup and strap comfort—here is what to test in person before buying a smartwatch in BKT.',
    content: `
      <p>Modern budget smartwatches offer features that used to cost over ₹5,000. However, spec sheets can be misleading. When buying a smartwatch under ₹2,000, focus on what matters daily:</p>
      <ul>
        <li><strong>Display Brightness:</strong> Make sure you can read notifications comfortably outdoors in sunlight.</li>
        <li><strong>Bluetooth Calling Clarity:</strong> Test the mic and speaker volume in-store before purchasing.</li>
        <li><strong>Real Battery Backup:</strong> Aim for 4–7 days on normal use (2–3 days with heavy calling).</li>
        <li><strong>Replaceable Straps &amp; Chargers:</strong> Choose popular sizes (42/44/45/49mm) so you can easily swap straps or replace the magnetic charger later.</li>
      </ul>
      <p>Drop by Geeta Communication to try Bluetooth calling and AMOLED smartwatches live on your wrist.</p>
    `
  }
];
