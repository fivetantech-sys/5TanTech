import { AfterViewInit, Directive, ElementRef, OnDestroy, inject } from '@angular/core';

/**
 * Fades an element in when it first scrolls into view.
 * The classes are removed afterwards so hover transforms keep working.
 * Styles live in styles.css and are disabled for reduced-motion users.
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective implements AfterViewInit, OnDestroy {
  private readonly el: HTMLElement = inject(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') return;
    // Already on screen (pre-rendered content): hiding it now would cause a flash.
    const box = this.el.getBoundingClientRect();
    if (box.height > 0 && box.top < window.innerHeight) return;

    this.el.classList.add('reveal');
    this.el.addEventListener('animationend', this.done);
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        this.el.classList.add('reveal-in');
        this.observer?.disconnect();
      },
      { rootMargin: '0px 0px 80px 0px' }
    );
    this.observer.observe(this.el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.el.removeEventListener('animationend', this.done);
  }

  private readonly done = (event: AnimationEvent): void => {
    if (event.target === this.el) {
      this.el.classList.remove('reveal', 'reveal-in');
    }
  };
}
