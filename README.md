# My Trip — Family Story Website

An interactive website to share your travel story with family. Click places on a map (or in the sidebar) to read your story and browse photos from each stop.

## Quick start

Open `index.html` in a browser, or run a local server:

```bash
python3 -m http.server 8080
```

Then visit [http://localhost:8080](http://localhost:8080).

## Customize your trip

All content lives in **`js/data.js`**. Edit:

- **Title, dates, intro** — top-level fields (`title`, `subtitle`, `intro`, etc.)
- **Places** — each entry in the `places` array:
  - `name`, `country`, `date`
  - `lat` / `lng` — map coordinates ([latlong.net](https://www.latlong.net/) can help)
  - `story` — array of paragraphs
  - `images` — array of `{ src, caption }`

### Using your own photos

1. Create an `images/` folder and add your photos (e.g. `images/paris-1.jpg`).
2. In `data.js`, point `src` to your files:

```js
images: [
  { src: "images/paris-1.jpg", caption: "Morning at the café" },
]
```

## Share with family

Upload the folder to any static host (GitHub Pages, Netlify, etc.) and send them the link.
