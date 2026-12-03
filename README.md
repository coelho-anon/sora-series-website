# Sora Series

Sora Series is a front-end entertainment catalog concept created to explore a visual direction for browsing series. It includes a home page with featured titles, a searchable catalog, genre filters, and a playback page with series information and recommendations.

![Sora Series website mockup](mockup-all-framed.png)

**Live demo:** https://sora-series-template.netlify.app/

## Features

- Home page with featured and recently added titles
- Catalog containing 24 fictional series entries
- Search field with title suggestions and Enter-key support
- Genre filters that can be combined and removed individually
- Catalog pagination and an option to show all titles
- Series details, including synopsis, age rating, episode count, and genres
- Related-title cards on the playback page
- Sample video playback and a download option
- Responsive layouts for different screen sizes

## Pages

| Page | Description |
| --- | --- |
| `index.html` | Home page with featured titles, search, and genre browsing |
| `filmes.html` | Full catalog with search, filters, and pagination |
| `watch.html` | Sample video player, series information, and recommendations |

## Technologies

- HTML5
- CSS3
- JavaScript
- jQuery
- Browser Local Storage
- Unsplash images for catalog artwork

## Project structure

```text
sora-series-website/
├── index.html
├── filmes.html
├── watch.html
├── JS/
│   ├── filmes.js
│   ├── index.js
│   ├── inicial cards.js
│   ├── all movies cards founded.js
│   ├── search.js
│   ├── category_button.js
│   ├── prev next movies.js
│   ├── watch cards.js
│   ├── watch categories.js
│   └── watch_linker.js
├── css/
│   ├── index.css
│   ├── index mobile.css
│   ├── search.css
│   ├── search mobile.css
│   ├── category_buttons.css
│   ├── prev next style.css
│   └── watch style.css
├── images/
├── movies/
│   └── nature.mp4
└── mockup-all-framed.png
```

## Run locally

1. Clone or download this repository.
2. Open the project folder in your code editor.
3. Open `index.html` in a browser, or run it with an extension such as **Live Server**.
4. Use the navigation to browse the catalog and open a title.

The project loads jQuery from its CDN, and the catalog artwork uses remote Unsplash image URLs, so an internet connection is needed for those resources.

## Demo content

The catalog entries and their descriptions are fictional and were created for demonstration purposes. The current catalog points to the same local sample video (`movies/nature.mp4`) for playback; individual episodes or trailers are not included. The poster images are illustrative and do not represent official artwork.

## Project background

The repository was created on **August 6, 2021**. Sora Series was developed as a personal study project to practice front-end development, experiment with a catalog interface, and test a different visual design from the related Kitty Movies project. It is a learning/demo project, not a production streaming service.
