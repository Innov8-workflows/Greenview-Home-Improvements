# Greenview Home Improvements

Single file demo site. Everything (images, logo, favicon) is base64 embedded in `index.html`,
so it runs standalone with no external requests other than the Google Fonts stylesheet.

## Rebuilding

```
node _src/build.js
```

That reads `_src/template.html`, injects the base64 data URIs listed in the `MAP` object at
the top of `_src/build.js`, and writes `index.html` at the repo root.

Edit `_src/template.html`, never `index.html` directly.

## Assets

`_src/assets/` holds the compressed webp derivatives used by the build. Raw source photos are
kept locally and are not committed.

To add a new photo:

```
ffmpeg -y -i source.png -vf "scale=1400:-2" -c:v libwebp -q:v 62 _src/assets/lg-name.webp
ffmpeg -y -i source.png -vf "scale=720:-2"  -c:v libwebp -q:v 64 _src/assets/sm-name.webp
```

Then add a `{{TOKEN}}` in the template and the matching entry in `MAP`.

## Video swap points

- Hero: the `HERO VIDEO SWAP POINT` comment block in `_src/template.html`. Delete the
  `.hero-slides` div and drop a `<video class="hero-video">` in its place.
- Transformations: each entry has a `VIDEO SLOT n` comment above its `<img>`.

Embed videos as base64 the same way as the images so the single file stays self-contained.

## Outstanding placeholders

Email, Facebook, Instagram, owner name and photo, real reviews, accreditation logos, hero video
and before/after transformation videos.

Areas covered are live: Swansea and 17 surrounding areas, listed in the `#areas` section.
