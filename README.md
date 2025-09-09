# Bootstrap obfuscator

A base project that transforms a Bootstrap site's HTML/CSS into obfuscated/uglified production output — class names are replaced with short, non-meaningful identifiers while preserving the visual result; implemented with small Node scripts.

## Installation

```bash
npm install
```

## Typical workflow

```bash
# develop
npm run dev

# build production + obfuscation
npm run export

# preview the production output
npm run preview
```

---

Note : `postbuild` is an npm lifecycle script and will run automatically after `npm run build`
