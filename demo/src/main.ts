import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Gooey } from 'ngx-gooey';

@Component({
  selector: 'app-root',
  imports: [Gooey],
  template: `
    <h1>ngx-gooey demo</h1>

    <fieldset>
      <legend>Intensity</legend>
      @for (level of levels; track level) {
        <label>
          <input type="radio" name="intensity" [value]="level"
                 [checked]="intensity === level" (change)="intensity = level" />
          {{ level }}
        </label>
      }
    </fieldset>

    <ngx-gooey [intensity]="intensity">
      <svg width="256" height="256" role="img" aria-label="Rotating gooey loader">
        <g class="spin">
          <circle cx="50%" cy="30%" r="24" fill="blueviolet" />
          <circle cx="70%" cy="50%" r="24" fill="darkorchid" />
          <circle cx="50%" cy="70%" r="24" fill="darkmagenta" />
          <circle cx="30%" cy="50%" r="24" fill="rebeccapurple" />
          <circle class="spin-fast" cx="50%" cy="30%" r="24" fill="hotpink" />
          <circle class="spin-fast" cx="50%" cy="70%" r="24" fill="hotpink" />
        </g>
      </svg>
    </ngx-gooey>

    <p>More examples: <a href="https://ngx-gooey.netlify.app/" target="_blank">ngx-gooey.netlify.app</a></p>
  `,
  styles: [`
    svg * { transform-origin: 50%; }
    .spin { animation: rotate 5s linear infinite; }
    .spin-fast { animation: rotate 2.5s linear infinite; }
    @keyframes rotate { to { transform: rotate(360deg); } }
    fieldset { display: inline-flex; gap: 1rem; border-radius: 8px; }
  `],
})
export class App {
  levels = ['weak', 'medium', 'strong'] as const;
  intensity: 'weak' | 'medium' | 'strong' = 'strong';
}

bootstrapApplication(App);
