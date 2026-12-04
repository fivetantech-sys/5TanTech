import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { LucideAngularModule, MessageCircle } from 'lucide-angular';
import { ChatService } from '../../services/chat.service';

/**
 * Our own chat button. It appears after the first screen so it never covers the headline,
 * and on phones it steps aside for anything marked data-keep-clear.
 */
@Component({
  selector: 'app-chat-launcher',
  standalone: true,
  imports: [LucideAngularModule],
  template: `
    @if (scrolled() && chat.state() !== 'ready') {
      <button type="button" class="launcher" [class.covering]="covering()" (click)="chat.open()" [disabled]="chat.state() === 'loading'">
        <lucide-icon [img]="ChatIcon" class="w-5 h-5" aria-hidden="true" />
        <span aria-live="polite">{{ label() }}</span>
      </button>
    }
  `,
  styles: `
    .launcher {
      position: fixed;
      right: 1rem;
      bottom: 1rem;
      z-index: 40;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      min-height: 3rem;
      padding: 0 1.1rem;
      border-radius: 999px;
      font-size: 0.875rem;
      font-weight: 600;
      color: #fff;
      background-color: #4f46e5;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.25);
    }

    .launcher:hover {
      background-color: #4338ca;
    }

    @media (max-width: 767px) {
      .launcher.covering {
        visibility: hidden;
      }
    }
  `,
})
export class ChatLauncherComponent {
  readonly chat = inject(ChatService);
  readonly ChatIcon = MessageCircle;
  readonly scrolled = signal(false);
  readonly covering = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const update = () => {
        this.scrolled.set(window.scrollY > window.innerHeight * 0.6);
        this.covering.set(this.overKeepClear());
      };
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update, { passive: true });
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
      });
      update();
    });
  }

  /** True when a marked element is in the strip of the screen the button sits in. */
  private overKeepClear(): boolean {
    const stripTop = window.innerHeight - 80;
    return Array.from(document.querySelectorAll('[data-keep-clear]')).some((element) => {
      const box = element.getBoundingClientRect();
      return box.height > 0 && box.bottom > stripTop && box.top < window.innerHeight;
    });
  }

  label(): string {
    switch (this.chat.state()) {
      case 'loading':
        return 'Opening chat…';
      case 'failed':
        return 'Chat unavailable. Try again';
      default:
        return 'Chat with us';
    }
  }
}
