import {
  Component, DestroyRef, ElementRef, HostListener, afterNextRender, inject, signal, viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { LucideAngularModule, Menu, X, Sun, Moon } from 'lucide-angular';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  readonly theme = inject(ThemeService);
  readonly MenuIcon = Menu;
  readonly XIcon = X;
  readonly SunIcon = Sun;
  readonly MoonIcon = Moon;

  /** In the same order as the sections appear on the home page. */
  readonly links = [
    { label: 'Services', fragment: 'services' },
    { label: 'Work', fragment: 'work' },
    { label: 'Process', fragment: 'process' },
    { label: 'FAQ', fragment: 'faq' },
  ];

  readonly menuOpen = signal(false);
  /** The section being read, which is highlighted in the menu. */
  readonly activeSection = signal('');
  private readonly menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');

  constructor() {
    const destroyRef = inject(DestroyRef);

    // The menu must not stay open over a new page, for example after the Back button.
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationStart),
        takeUntilDestroyed()
      )
      .subscribe(() => this.closeMenu());

    afterNextRender(() => {
      const update = () => this.activeSection.set(this.sectionInView());
      window.addEventListener('scroll', update, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', update));
      update();
    });
  }

  /** The linked section that crosses a line a third of the way down the screen, if any. */
  private sectionInView(): string {
    const line = window.innerHeight / 3;
    const current = this.links.find((link) => {
      const box = document.getElementById(link.fragment)?.getBoundingClientRect();
      return !!box && box.top <= line && box.bottom > line;
    });
    return current?.fragment ?? '';
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (!this.menuOpen()) return;
    this.closeMenu();
    this.menuButton().nativeElement.focus();
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
