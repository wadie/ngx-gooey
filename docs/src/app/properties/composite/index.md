# {{ NgDocPage.title }}

By default (`false`), the gooey filter is applied to the whole element, which slightly rounds off details inside shapes. Set `composite` to `true` to draw the original graphic back on top of the effect, so inner details (text, sharp corners, icons) stay intact while the edges still blob.

```html
<ngx-gooey [composite]="true"> … </ngx-gooey>
```
