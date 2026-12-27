import { Component } from '@angular/core';
import { TranslatePipe } from '../core/display.pipes';
import { Language, language, setLanguage } from '../core/i18n';

/** FR / EN buttons, on the login page and in the navigation. */
@Component({
  selector: 'app-language-switch',
  imports: [TranslatePipe],
  template: `
    <div role="group" [attr.aria-label]="'app.language' | t">
      @for (item of languages; track item.code) {
        <button type="button" [attr.lang]="item.code" [attr.aria-pressed]="language() === item.code"
                [attr.aria-label]="item.name" (click)="choose(item.code)">{{ item.code.toUpperCase() }}</button>
      }
    </div>
  `,
  styles: `
    div {
      display: inline-flex;
      border: 1px solid currentColor;
      border-radius: 6px;
      overflow: hidden;
    }
    button {
      min-width: 38px;
      min-height: 34px;
      padding: 2px 8px 0;
      border: 0;
      background: none;
      color: inherit;
      font: 700 13px Overpass, sans-serif;
      cursor: pointer;
    }
    button[aria-pressed='true'] {
      background: var(--sign);
      color: var(--ink);
    }
    button:focus-visible {
      outline-offset: -3px;
    }
  `,
})
export class LanguageSwitch {
  protected readonly language = language;
  protected readonly languages: { code: Language; name: string }[] = [
    { code: 'fr', name: 'Français' },
    { code: 'en', name: 'English' },
  ];

  choose(code: Language): void {
    setLanguage(code);
  }
}
