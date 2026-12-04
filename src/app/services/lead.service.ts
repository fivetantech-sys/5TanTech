import { Injectable, signal } from '@angular/core';
import { SERVICE_GROUPS, ServiceGroupId } from '../content/site';

const emptyDraft = () => ({ name: '', email: '', budget: '', brief: '' });

/** Carries what a visitor clicked on or typed from one part of the site to another. */
@Injectable({ providedIn: 'root' })
export class LeadService {
  /** Preselected in the contact form. */
  readonly service = signal('');
  /** The service category that is open on the home page. */
  readonly serviceGroup = signal<ServiceGroupId>(SERVICE_GROUPS[0].id);
  /** The latest opening line put into the message by a link on the page. */
  readonly suggestion = signal('');

  /**
   * What is in the contact form. It is held here, in memory only, so that reading
   * another page does not wipe it.
   */
  draft = emptyDraft();

  /**
   * Starts the message, or replaces an earlier suggestion. Text the visitor wrote
   * or edited is left alone. An empty line withdraws an untouched suggestion.
   */
  suggest(line: string): void {
    const written = this.draft.brief.trim();
    if (written && written !== this.suggestion()) return;
    this.draft.brief = line;
    this.suggestion.set(line);
  }

  clear(): void {
    this.draft = emptyDraft();
    this.service.set('');
    this.suggestion.set('');
  }
}
