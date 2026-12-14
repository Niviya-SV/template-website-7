# Image setup

The original ZIP contained an empty `public/images/` directory. The React app therefore requested local image files that did not exist.

## Download the image assets

From this project directory, run:

```bash
npm install
npm run images
```

The script downloads:
- Book covers using the ISBNs in `src/data/books.js` (Open Library first, Google Books as a fallback).
- Four bookstore photographs into `public/images/bookstore/`.

It validates HTTP responses and image content before saving files. If a particular ISBN has no cover in either source, it reports that title instead of silently saving an HTML error page.

## Verify

After the script finishes, check that these folders contain image files:

```text
public/images/covers/
public/images/bookstore/
```

Then restart Vite:

```bash
npm run dev
```

The app also has browser-side fallback handling: it tries local cover files, then Open Library, then Google Books, and finally a designed local SVG cover rather than showing a broken-image icon. Bookstore photos try local files first and then their Unsplash image source.

For a GitHub Pages deployment, commit the downloaded `public/images/` files so the deployed site does not need to download them at runtime.
