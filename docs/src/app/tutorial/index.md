# {{ NgDocPage.title }}

A step-by-step walkthrough of building the dotted loader from the examples.

## 1. Import the component

```typescript name="loader.component.ts"
import { Component } from '@angular/core';
import { Gooey } from 'ngx-gooey';

@Component({
  selector: 'app-loader',
  imports: [Gooey],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.css',
})
export class LoaderComponent {}
```

## 2. Add some shapes

Wrap the elements you want to blob in `<ngx-gooey>`. An SVG gives the most consistent results across browsers (see the Browser Support page), and grouping the shapes in a `<g>` helps on iOS.

```html name="loader.component.html"
<ngx-gooey intensity="medium">
  <svg width="256" height="256" role="img" aria-label="Loading">
    <g>
      <circle class="dot" cx="25%" cy="50%" r="20" fill="darkorchid" />
      <circle class="dot dot--delayed" cx="45%" cy="50%" r="20" fill="blueviolet" />
      <circle class="dot" cx="65%" cy="50%" r="20" fill="rebeccapurple" />
    </g>
  </svg>
</ngx-gooey>
```

## 3. Animate them

The effect only shows when shapes get close to each other, so move them around. Plain CSS keyframes are enough:

```css name="loader.component.css"
.dot {
  animation: sway 0.4s ease-out infinite alternate;
}

.dot--delayed {
  animation-delay: -0.4s;
}

@keyframes sway {
  to {
    transform: translateX(10%);
  }
}
```

## 4. Tune it

- Use `intensity` to control how far apart shapes start merging.
- Use `composite` to keep inner details sharp.
- Give each instance a unique `id` if you use several with different settings on one page.
