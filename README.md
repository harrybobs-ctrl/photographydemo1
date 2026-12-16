# Photography & Films — multi-customer demo site

A static, mobile-first website for Indian wedding photography and film studios.
It is built with HTML5, CSS3 and vanilla JavaScript, and it runs on GitHub Pages as it is, with no build step.

One copy of the site serves every customer. Each customer gets their own demo link, and the site fills in their business name, city, phone, WhatsApp, email, address, social links and service areas from **one central file**.

## 1. Publish on GitHub Pages

1. Create a GitHub repository, for example `photo-demo`, and upload everything in this folder (keep `.nojekyll`).
2. In the repository, open **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, then pick `main` and `/ (root)`.
3. After a minute the site is live at `https://USERNAME.github.io/REPOSITORY-NAME/`.
4. Replace `USERNAME` and `REPOSITORY-NAME` in these three places:
   - `assets/js/site-config.js` → `siteUrl`
   - `sitemap.xml`
   - `robots.txt`

   The canonical links in the HTML pages also use these placeholders. Once `siteUrl` is set, the site corrects them automatically in the browser.

## 2. Add a customer

Open `assets/js/site-config.js`, copy one block inside `clients`, and give it a new key (the *slug*):

```js
"sri-murugan-studio": {
  businessName: "Sri Murugan Studio",
  tagline: "Framing your forever",
  photographerName: "Senthil Kumar",
  phone: "+91 98400 00000",
  whatsapp: "+91 98400 00000",
  email: "hello@srimurugan.in",
  address: "10, Gandhi Road, Tiruchirappalli, Tamil Nadu 620001",
  city: "Tiruchirappalli",
  state: "Tamil Nadu",
  areasServed: ["Tiruchirappalli", "Thanjavur", "Karur", "Pudukkottai"],
  googleMapsUrl: "https://maps.google.com/?q=...",
  facebook: "https://facebook.com/...",
  instagram: "https://instagram.com/...",
  youtube: "",            // leave "" to hide the icon
  pinterest: "",
  foundedYear: 2015,
  weddingsShot: "500+",
  socialImage: ""         // optional picture for link previews
}
```

The customer's demo link is then:

```
https://USERNAME.github.io/REPOSITORY-NAME/?client=sri-murugan-studio
```

Every link inside the site keeps `?client=...`, so the customer sees their own details on every page. A link with no slug, or with an unknown one, shows `defaultClient`.

## 3. How the customer details reach the pages

The HTML pages contain placeholders such as `{{businessName}}`, `{{city}}` and `{{phoneHref}}`.
`assets/js/main.js` replaces them with the selected customer's details. It also:

- writes the LocalBusiness / ProfessionalService, Breadcrumb and FAQ (FAQ page only) structured data
- fills the service-area lists and the Google Map
- hides social icons that are left blank
- sends the enquiry form to the customer's WhatsApp, so no server is needed

| Placeholder | Value |
|---|---|
| `{{businessName}}` `{{tagline}}` `{{photographerName}}` | text from config |
| `{{phone}}` / `{{phoneHref}}` | display number / `tel:` link |
| `{{whatsapp}}` / `{{whatsappHref}}` | display number / `wa.me` link |
| `{{email}}` / `{{emailHref}}` | address / `mailto:` link |
| `{{address}}` `{{city}}` `{{state}}` `{{areas}}` | location text |
| `{{years}}` `{{weddingsShot}}` `{{foundedYear}}` `{{year}}` | numbers |

## 4. Folder structure

```
index.html                 Home
about/ services/ portfolio/ process/ testimonials/ faq/ contact/
privacy-policy/ terms-and-conditions/
assets/css/styles.css      Shared theme
assets/css/responsive.css  Breakpoints (320 → 1920)
assets/js/site-config.js   ← customers live here
assets/js/main.js          Fills in customer details, SEO data, form
assets/js/navigation.js    Sticky header, mobile menu, keeps ?client=
assets/js/gallery.js       Portfolio filters, lightbox, review slider
data/services.json         Service list (reference data)
data/image-manifest.json   Which photo is used for which service
404.html  robots.txt  sitemap.xml  .nojekyll
```

## 5. Images

Every photo is a free [Unsplash](https://unsplash.com/license) image, loaded in HD with responsive `srcset` (640–2400px wide).
`data/image-manifest.json` lists each photo, its service and alt text, and notes where only a close match was available.
To use a studio's own photos, put them in `assets/images/` and change the `src`/`srcset` of the matching `<img>`.

## 6. Notes

- The testimonials are sample text and say so on the page. Replace them with real reviews before a customer goes live.
- Fonts come from Google Fonts (Cormorant Garamond and Jost), which are free.
