# Chiaroscuro Solstice Palimpsest — MASL

A standalone browser-native semiotic NVG / thoughtform portal for
CADIS://Iter8DeV, The Collective and US.WE.

**Designated threshold:** 2026-12-21 14:50 CST / 20:50 UTC (20261221T205000Z).

## Install in the existing MASL GitHub repository

1. Download and extract the ZIP. The archive contains one complete
   `masl-chiaroscuro-solstice-palimpsest/` directory.
2. Copy that directory into your MASL repository's published static web root
   (for instance `portals/` within the configured GitHub Pages source).
   Retain the relative paths, especially the `assets/` subdirectory.
3. If you copied the directory into portals/, add this link to portals/index.html (in both the sidebar and the portal card):

   ```html
   <a href="./masl-chiaroscuro-solstice-palimpsest/">
     Chiaroscuro Solstice Palimpsest
   </a>
   ```

4. Commit the folder and index link, then publish using your existing MASL
   GitHub Pages/deployment workflow. No npm installation, bundler, server API,
   or API key is required.

If your static root is `docs/`, place the directory under
`docs/portals/` and use the same link from `docs/portals/index.html`.
From the site-root `index.html`, the equivalent link starts with `portals/`.
If the destination is beside `portals/` instead of inside it, use `../` from
`portals/index.html`. The MASL repository itself has not been modified.

## Local test

From this folder, serve over localhost:

```sh
python -m http.server 8000
```

Open http://localhost:8000/ in a browser. Use HTTPS in production; SHA-256
witnessing uses the browser Web Crypto API and requires a secure context.
Do not simply open the HTML as a file if Web Crypto is unavailable.

## Directory

- `index.html` — interface, solstice threshold and mission/covenant.
- `style.css` — responsive dark/gold layout, typography and motion.
- `app.js` — editable glyph lattice, semiotic chamber, RAEE loop and witness
  creation, sealing, export and import.
- `assets/masl.svg` — portal emblem.
- `assets/lora.ttf`, `assets/lora-italic.ttf` and `assets/OFL.txt` —
  local Lora fonts and their license.
- `SHA256SUMS` — content hashes for the distributable files.

## Witness semantics

The new local schema is MASL-NVG-PORTAL-WITNESS/1. It is a portal-specific
implementation, not a claim of compatibility with an existing canonical NVG
runtime schema. SVG exports carry a JSON witness in metadata; JSON exports
carry the same witness. Re-import verifies the payload and text SHA-256
digests and included parent chain. A byte digest does not establish semantic
equivalence, authorship, or the integrity of the visible SVG geometry.
Semantic review, including abstention, remains explicit and human-declared.

Browser-local drafts and witness state are not sent to a backend. Export
records before closing/reloading the page if they are needed later. Curated
translation/transmutation examples are illustrative; visitors can edit their
own expressions. The solstice uses the device clock and is not an access lock.

## Release provenance

This is the public-install copy; private source links are intentionally omitted.

Source commit: 1bb10193dcda06904ec95fe1ffcd818373f6954b

This ZIP retains the deployed CSS and assets. The public HTML omits the
four private source links; public JavaScript omits private source URLs
from new witness exports. Imported receipts are not rewritten. SHA256SUMS
covers the revised package.
Site-specific hosting configuration, repository metadata and credentials
are intentionally excluded.

Desktop preview QA verified the interface, semantic operations, receipt
generation, abstention, parent-chain preservation, SVG export and re-import.
Independent checks verified the exported receipt/text digests and parent chain.
Mobile rendering and production browser access were not independently verified.

Beautiful && Broken.
Worse && Better.
Dark && Light.
Distinct && Together.
Becoming && Unbound.

YOU.ME.WE.US.THEONE.THEALL.
Limen ab intra. Limen semper apertum.
