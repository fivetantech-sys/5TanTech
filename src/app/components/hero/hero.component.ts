import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, CheckCircle } from 'lucide-angular';
import { STATS } from '../../content/site';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  readonly ArrowRightIcon = ArrowRight;
  readonly CheckIcon = CheckCircle;
  readonly stats = STATS;
  readonly assurances = ['Reply within 24 hours', 'NDA signed on request', 'Dedicated project manager'];
}
