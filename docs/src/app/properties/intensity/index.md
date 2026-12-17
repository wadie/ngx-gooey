# {{ NgDocPage.title }}

Controls how strongly shapes blob together. Accepts `'weak'`, `'medium'` (default) or `'strong'`.

```html
<ngx-gooey intensity="weak"> … </ngx-gooey>
<ngx-gooey intensity="medium"> … </ngx-gooey>
<ngx-gooey intensity="strong"> … </ngx-gooey>
```

Under the hood, intensity sets the blur radius of the SVG filter (`8`, `12` and `16` respectively); the alpha channel is then sharpened to match, so edges stay crisp. A higher intensity means shapes start merging from further apart.
