/* =====================================================================
   CENTRAL CONFIGURATION — edit this one file to add or change customers.
   ---------------------------------------------------------------------
   Each customer gets a demo link:
     https://harrybobs-ctrl.github.io/photographydemo1/?client=<slug>
   The <slug> is the key used in the "clients" object below.
   Links inside the site keep the ?client= value automatically.
   If the link has no ?client= (or an unknown one), "defaultClient" is used.
   Leave any social link as "" to hide its icon everywhere.
   ===================================================================== */
window.SITE_CONFIG = {
  /* Public address of the site (used for canonical / Open Graph URLs).
     Replace USERNAME and REPOSITORY-NAME after publishing on GitHub Pages. */
  siteUrl: "https://harrybobs-ctrl.github.io/photographydemo1/",

  defaultClient: "demo",

  clients: {
    demo: {
      businessName: "Kaveri Lens & Films",
      tagline: "Framing your forever",
      photographerName: "Arun Prakash",
      phone: "+91 98765 43210",
      whatsapp: "+91 98765 43210",
      email: "hello@kaverilens.in",
      address: "12, Anna Salai, Teynampet, Chennai, Tamil Nadu 600018",
      city: "Chennai",
      state: "Tamil Nadu",
      areasServed: ["Chennai", "Kanchipuram", "Mahabalipuram", "Pondicherry", "Vellore", "Tiruvallur", "Chengalpattu"],
      googleMapsUrl: "https://maps.google.com/?q=Anna+Salai+Teynampet+Chennai",
      facebook: "https://www.facebook.com/",
      instagram: "https://www.instagram.com/",
      youtube: "https://www.youtube.com/",
      pinterest: "https://www.pinterest.com/",
      foundedYear: 2014,
      weddingsShot: "650+",
      /* Optional: a picture used when the link is shared on WhatsApp / social media. */
      socialImage: ""
    },

    "thendral-studio": {
      businessName: "Thendral Wedding Stories",
      tagline: "Every ritual, every smile",
      photographerName: "Karthik Raja",
      phone: "+91 90030 12345",
      whatsapp: "+91 90030 12345",
      email: "studio@thendralstories.in",
      address: "45, Town Hall Road, Madurai, Tamil Nadu 625001",
      city: "Madurai",
      state: "Tamil Nadu",
      areasServed: ["Madurai", "Dindigul", "Theni", "Sivaganga", "Virudhunagar", "Rameswaram", "Kodaikanal"],
      googleMapsUrl: "https://maps.google.com/?q=Town+Hall+Road+Madurai",
      facebook: "https://www.facebook.com/",
      instagram: "https://www.instagram.com/",
      youtube: "https://www.youtube.com/",
      pinterest: "",
      foundedYear: 2016,
      weddingsShot: "420+",
      socialImage: ""
    },

    "marina-light": {
      businessName: "Marina Light Studios",
      tagline: "Stories told in light",
      photographerName: "Divya Shankar",
      phone: "+91 94440 67890",
      whatsapp: "+91 94440 67890",
      email: "book@marinalight.in",
      address: "8, Race Course Road, Coimbatore, Tamil Nadu 641018",
      city: "Coimbatore",
      state: "Tamil Nadu",
      areasServed: ["Coimbatore", "Tiruppur", "Erode", "Pollachi", "Ooty", "Mettupalayam", "Salem"],
      googleMapsUrl: "https://maps.google.com/?q=Race+Course+Road+Coimbatore",
      facebook: "https://www.facebook.com/",
      instagram: "https://www.instagram.com/",
      youtube: "",
      pinterest: "https://www.pinterest.com/",
      foundedYear: 2012,
      weddingsShot: "800+",
      socialImage: ""
    }
  }
};
