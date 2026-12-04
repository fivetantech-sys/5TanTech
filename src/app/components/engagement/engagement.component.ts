import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight } from 'lucide-angular';
import { RevealDirective } from '../../directives/reveal.directive';
import { LeadService } from '../../services/lead.service';
import { ServiceName } from '../../content/site';

interface Engagement {
  title: string;
  when: string;
  description: string;
  action: string;
  /** Preselected in the contact form. */
  service?: ServiceName;
  /** Starts the contact form message. */
  brief?: string;
}

/** Descriptions only restate offers published elsewhere on the site. */
@Component({
  selector: 'app-engagement',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, RevealDirective],
  templateUrl: './engagement.component.html',
})
export class EngagementComponent {
  private readonly lead = inject(LeadService);
  readonly ArrowRightIcon = ArrowRight;

  readonly options: Engagement[] = [
    {
      title: 'Discovery package',
      when: 'You have an idea and need a plan',
      description:
        'Seven days at a fixed price. You get the architecture, wireframes, an effort estimate and a delivery timeline.',
      action: 'Ask about discovery',
      brief: 'I am interested in the 7-day discovery package.',
    },
    {
      title: 'Project delivery',
      when: 'You are ready to build',
      description:
        'We build in two-week sprints with a project manager, a working build each cycle and 30 days of support after launch.',
      action: 'Discuss a project',
    },
    {
      title: 'Dedicated team',
      when: 'You need more hands',
      description:
        'Developers, testers or a project manager join you, working in your tools and your sprints.',
      action: 'Ask about a team',
      service: 'Dedicated Development Teams',
    },
    {
      title: 'Maintenance & support',
      when: 'Your software is already live',
      description:
        'Bug fixes, updates and small improvements, including for systems that someone else built.',
      action: 'Ask about support',
      service: 'Maintenance & Support',
    },
  ];

  choose(option: Engagement): void {
    this.lead.service.set(option.service ?? '');
    this.lead.suggest(option.brief ?? '');
  }
}
