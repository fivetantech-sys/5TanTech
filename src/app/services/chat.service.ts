import { Injectable, inject, signal, DOCUMENT } from '@angular/core';

const SCRIPT_ID = 'tawkto-script';
const SCRIPT_SRC = 'https://embed.tawk.to/69e091989191331c2d187d89/1jmajhftl';
const LOAD_TIMEOUT_MS = 20_000;

interface TawkApi {
  onLoad?: () => void;
  maximize?: () => void;
}

type TawkWindow = Window & { Tawk_API?: TawkApi; Tawk_LoadStart?: Date };

type ChatState = 'idle' | 'loading' | 'ready' | 'failed';

/**
 * Loads the Tawk.to chat widget only when the visitor asks for it, so no
 * third-party chat script or cookie is used without their action.
 */
@Injectable({ providedIn: 'root' })
export class ChatService {
  private readonly document = inject(DOCUMENT);
  readonly state = signal<ChatState>('idle');

  open(): void {
    const win = this.document.defaultView as TawkWindow | null;
    if (!win || this.state() === 'loading' || this.state() === 'ready') return;

    this.state.set('loading');
    this.document.getElementById(SCRIPT_ID)?.remove();

    // The script can arrive and the widget still never start, which would leave the button disabled.
    const giveUp = win.setTimeout(() => this.state.set('failed'), LOAD_TIMEOUT_MS);

    const api: TawkApi = (win.Tawk_API = win.Tawk_API ?? {});
    api.onLoad = () => {
      win.clearTimeout(giveUp);
      this.state.set('ready');
      win.Tawk_API?.maximize?.();
    };
    win.Tawk_LoadStart = new Date();

    const script = this.document.createElement('script');
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = SCRIPT_SRC;
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    script.onerror = () => {
      win.clearTimeout(giveUp);
      script.remove();
      this.state.set('failed');
    };
    this.document.body.appendChild(script);
  }
}
