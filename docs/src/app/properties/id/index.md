# {{ NgDocPage.title }}

The component renders an SVG filter that is referenced by its `id`, which defaults to `'gooey-angular'`.

When you have more than one `<ngx-gooey>` on a page with **different** settings (e.g. one `weak` and one `strong`), give each a unique `id`, otherwise they will all share the filter that the browser finds first.

```html
<ngx-gooey id="gooey-menu" intensity="weak"> … </ngx-gooey>
<ngx-gooey id="gooey-loader" intensity="strong"> … </ngx-gooey>
```
