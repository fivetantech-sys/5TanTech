import { Injectable, inject, signal, DOCUMENT } from '@angular/core';

const STORAGE_KEY = '5tan-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);

  readonly isDark = signal(
    typeof this.doc.defaultView !== 'undefined' &&
      this.doc.documentElement.classList.contains('dark')
  );

  toggle(): void {
    this.setDark(!this.isDark());
  }

  setDark(dark: boolean): void {
    this.isDark.set(dark);
    this.doc.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
    } catch {
    }
  }
}
