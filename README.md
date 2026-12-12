# LIVNEST - The Kitchen Experience (website)

Open `index.html` in any browser. No build step.

## Folder map
```
LIVNEST/
  index.html                  page structure, 5 sections in order
  css/
    01-tokens.css             the 3 brand colours + fonts
    02-base.css               reset, canvases, buttons, glass cards
    03-nav-hero.css           nav bar + first frame (logo + about)
    04-brands.css             moving brand strip
    05-categories.css         sticky category showcase
    06-products.css           search, filters, product grid
    07-quote.css              quotation form + footer
  js/
    config.js                 PHONE / EMAIL / email service  <- edit contact details here
    data/
      products.js             categories, 36 products, brand per product  <- edit products here
      brands.js               brand names and logo file names
      illustrations.js        product drawings
    background/
      ocean.js                water physics + 3D particles + ripples (three blues only)
    sections/
      nav.js  brands.js  categories.js  products.js  quote.js
  assets/
    logo/livnest-logo.png     the LIVNEST logo (shown unchanged)
    brands/                   PUT OFFICIAL BRAND LOGOS HERE
```

## Page order
1. First frame: logo + about (water rises as you scroll)
2. Brands: logos moving right to left
3. Categories: sticky showcase
4. Products: search + category filter + brand filter
5. Quotation: selected items + name, phone, optional email, message

## Brand logos
Save each official logo in `assets/brands/` as `butterfly.png`, `prestige.png`, `premier.png`, `sunflame.png`, `faber.png`,
`milton.png`, `treo.png`, `ultra.png`, `vg.png` (`.svg` or `.webp` also work). Until a file exists the brand name is shown as text.

## Quotation sending
Press "Send quotation request":
- Email to `livnestsrgm@gmail.com` is sent automatically through FormSubmit (free service). The FIRST time, FormSubmit emails
  livnestsrgm@gmail.com an activation link. Click it once, then every request arrives by email.
- WhatsApp opens to 99441 99970 with the same message ready. The customer taps send there.
  (A website cannot send SMS or WhatsApp silently without a paid messaging service.)
- If email cannot be sent (offline), the page shows WhatsApp and email links with the message already filled in.
Customer name, phone and message pass through FormSubmit to reach the email. Change contact details in `js/config.js`.

## Brand per product
`js/data/products.js` lists the brands for each product. These are a best guess from common product lines. Edit to match your stock.
