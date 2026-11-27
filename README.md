# LE Sportswear

LE Sportswear is a static sportswear catalog in development for custom team uniforms and bulk inquiries. HP-01 establishes the design system and implements the homepage hero.

## Technology and external assets

- HTML5 and CSS3, with Bootstrap 5.3.9 CSS pinned to the official jsDelivr URL documented by Bootstrap and verified with Subresource Integrity. The CDN keeps the initial prototype buildless without vendoring third-party files. The hero requires only Bootstrap CSS.
- Archivo, Archivo Black and Newsreader are served by Google Fonts with `display=swap`. Local system fallbacks are configured.
- Vanilla JavaScript is reserved for future shared functionality. HP-01 uses CSS for the hero and its checkmarks.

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

Start a design and Get a quote are disabled prototype buttons. Their destinations and workflows, quote forms, header, navigation, footer, remaining homepage sections and internal pages are deferred. A custom WordPress theme and WooCommerce in catalog-only mode follow approval of the static phase.
