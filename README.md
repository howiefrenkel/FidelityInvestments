This directory contains a demo-only clone of the Fidelity Investments Canada website’s **Investments** section.  

The goal of this demo is to provide an offline, self‑contained experience that closely resembles the look and feel of the public Fidelity.ca site while clearly signalling that it is not the real site.  

Key differences from the official site:

* A bright banner at the top of every page clearly states “FOR DEMO PURPOSES ONLY.”
* The corporate logo has been recreated to look similar to Fidelity’s style but includes a **(DEMO)** tag to prevent confusion with the real brand.
* Only informational content is included – there are no login forms or transactional capabilities.
* Fund names, data and images have been fabricated for demonstration purposes and do not reflect real investment products.

To view the demo site, open **`index.html`** in your web browser.  
Navigation links within the demo will take you to the other pages (ETFs, Mutual Funds, Solutions, Price & Performance).  

All assets (HTML, CSS, JavaScript and images) are stored locally under this folder so the site can be viewed without an internet connection.  To make the experience feel more welcoming, each page’s hero section features a high‑resolution photo of people looking happy (e.g. friends around a campfire or business colleagues crossing a street).  These images were sourced from free stock repositories (via Wikimedia Commons) and saved in the `assets/images` directory so everything works offline.  Legacy hero placeholder images (`hero_overview.png`, etc.) have been retained in the repo for reference but are no longer used.

## File structure

```
fidelity_investments_clone/
  ├─ index.html               # Investments overview page
  ├─ etfs.html                # ETF asset class categories
  ├─ mutual-funds.html        # Mutual fund categories
  ├─ solutions.html           # Portfolios and investment solutions
  ├─ performance.html         # Price & performance explorer (search/filter/watch list)
  ├─ assets/
      ├─ css/
      │   └─ style.css        # Common styles for all pages
      ├─ js/
      │   └─ performance.js   # Script for the price & performance page
      └─ images/
          ├─ hero_overview.png    # Legacy hero image (no longer used)
          ├─ hero_etfs.png        # Legacy hero image (no longer used)
          ├─ hero_mutuals.png     # Legacy hero image (no longer used)
          ├─ hero_solutions.png   # Legacy hero image (no longer used)
          ├─ hero_performance.png # Legacy hero image (no longer used)
          └─ fidelity_logo_demo.png
```

Feel free to explore the pages and use them as inspiration for building interactive prototypes, demonstrations or training materials.  
If you need to adjust wording or styling, edit the appropriate HTML/CSS/JS files.