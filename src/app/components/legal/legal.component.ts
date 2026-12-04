import { Component, Input } from '@angular/core';
import { SITE } from '../../content/site';

@Component({
  selector: 'app-legal',
  standalone: true,
  templateUrl: './legal.component.html',
  styleUrl: './legal.component.css',
})
export class LegalComponent {
  @Input() page: 'privacy' | 'terms' = 'privacy';

  readonly lastUpdated = '27 November 2026';
  readonly contactEmail = SITE.email;
}
