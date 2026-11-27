# LE Sportswear

LE Sportswear is a static sportswear catalog in development for custom team uniforms and bulk inquiries. HP-01 established the design system and homepage hero. HP-02 adds the global sticky header, temporary wordmark, Sports dropdown, and responsive navigation.

## Technology and external assets

- HTML5 and CSS3, with Bootstrap 5.3.9 CSS and the matching JavaScript bundle pinned to the official jsDelivr URLs documented by Bootstrap and verified with Subresource Integrity. The bundle powers the header dropdown and collapse.
- Archivo, Archivo Black and Newsreader are served by Google Fonts with `display=swap`. Local system fallbacks are configured.
- Vanilla JavaScript coordinates Escape handling and focus restoration in the header. The hero uses CSS for its layout and checkmarks.

## Directory structure

```text
lesportswear.com/
├── index.html
├── AGENTS.md
├── README.md
└── assets/
    ├── css/
    │   ├── style.css
    │   └── homepage.css
    ├── js/
    │   └── main.js
    └── images/
```

## Open locally

Open `index.html` in your browser. No install or build is required. The external assets require an internet connection. The hero has a dark fallback and the text uses system fonts if the remote resources are unavailable.

## Placeholder image policy

During static development, use only exact placehold.co URLs supplied by the technical lead. Reference them directly. Keep image proportions consistent and replacement points easy to find. The 1920 × 640 hero source is defined by `--le-hero-image` in `assets/css/homepage.css`. The assets/images directory is reserved for authorized local assets after the static phase.

## Deferred functionality

The wordmark links to the homepage. The mobile navigation and Sports menu open and close normally. Sports destinations, How It Works, About, Promos, Contact, and the header and hero calls to action are displayed as disabled controls until their pages or workflows exist. The official logo, quote forms, footer, remaining homepage sections, and internal pages are deferred. A custom WordPress theme and WooCommerce in catalog-only mode follow approval of the static phase.
