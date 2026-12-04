import { TestBed } from '@angular/core/testing';
import { MarqueeComponent } from './marquee.component';

describe('MarqueeComponent', () => {
  it('pauses and resumes the logos with a button', () => {
    const fixture = TestBed.createComponent(MarqueeComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const button = el.querySelector<HTMLButtonElement>('button.marquee-toggle')!;
    const track = el.querySelector('.marquee-track')!;

    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(track.classList).not.toContain('is-paused');

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(button.textContent).toContain('Play');
    expect(track.classList).toContain('is-paused');

    button.click();
    fixture.detectChanges();
    expect(track.classList).not.toContain('is-paused');
  });
});
