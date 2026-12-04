import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { LucideAngularModule, MessageCircle } from 'lucide-angular';
import { ChatService } from '../../services/chat.service';
import { SITE } from '../../content/site';

/**
 * Our own chat button, with a WhatsApp button above it. It appears after the first screen so it never covers the headline,
 * and on phones it steps aside for anything marked data-keep-clear.
 */
@Component({
  selector: 'app-chat-launcher',
  standalone: true,
  imports: [LucideAngularModule],
  template: `
    @if (scrolled() && chat.state() !== 'ready') {
      <a class="whatsapp" [class.covering]="covering()" [href]="whatsappLink" target="_blank" rel="noopener"
        aria-label="Message us on WhatsApp" title="Message us on WhatsApp">
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="currentColor">
          <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.03c0-5.2 4.24-9.44 9.45-9.44a9.38 9.38 0 0 1 6.68 2.77 9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.45-9.45 9.45zm8.04-17.49A11.3 11.3 0 0 0 12.04.67C5.77.67.67 5.77.67 12.03c0 2 .52 3.96 1.52 5.68L.57 23.33l5.75-1.5a11.33 11.33 0 0 0 5.71 1.46h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.04-1.18-5.89-3.32-8.04z"/>
        </svg>
      </a>
      <button type="button" class="launcher" [class.covering]="covering()" (click)="chat.open()" [disabled]="chat.state() === 'loading'">
        <lucide-icon [img]="ChatIcon" class="w-5 h-5" aria-hidden="true" />
        <span aria-live="polite">{{ label() }}</span>
      </button>
    }
  `,
  styles: `
    .whatsapp {
      position: fixed;
      right: 1rem;
      bottom: 4.75rem;
      z-index: 40;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 3rem;
      height: 3rem;
      border-radius: 999px;
      color: #fff;
      background-color: #1fa855;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.25);
    }

    .whatsapp:hover {
      background-color: #178a45;
    }

    .whatsapp:focus-visible {
      outline: 3px solid #4f46e5;
      outline-offset: 3px;
    }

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
      .launcher.covering,
      .whatsapp.covering {
        visibility: hidden;
      }
    }
  `,
})
export class ChatLauncherComponent {
  readonly chat = inject(ChatService);
  readonly ChatIcon = MessageCircle;
  readonly whatsappLink = SITE.whatsappLink;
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

  /** True when a marked element is in the strip of the screen the buttons sit in. */
  private overKeepClear(): boolean {
    const stripTop = window.innerHeight - 130;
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
