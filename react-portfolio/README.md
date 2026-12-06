# Aman Verma portfolio (React source)

Requires Node.js 22.12+.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The build prerenders the homepage for readers without JavaScript, then React
hydrates it to enable the example workflow controls. Keep portfolio text and
workflow examples in `content.json`. Examples are illustrative; no private
data or live model API calls are used.

GitHub Pages serves the repository's root `index.html` and its local assets.
A release copies the built HTML and generated files from `dist/assets/` into
the corresponding paths at the root, preserving relative URLs. Review the
code and built output together. Do not commit `node_modules/` or `dist/` here.
