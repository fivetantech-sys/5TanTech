import { Component, DestroyRef, ElementRef, inject, DOCUMENT } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  Smartphone, Palette, ArrowRight,
  Bot, Sparkles, Workflow, Code, ShoppingCart, BarChart3, Megaphone, Cloud, Briefcase,
  GitBranch, ShieldCheck, ListChecks, Wrench, Users,
} from 'lucide-angular';
import { RevealDirective } from '../../directives/reveal.directive';
import { LeadService } from '../../services/lead.service';
import { servicePagePath } from '../../content/service-pages';
import { addStructuredData } from '../../content/structured-data';
import { SERVICE_GROUPS, SITE, ServiceGroupId, ServiceName } from '../../content/site';

interface ServiceDetails {
  icon: typeof Bot;
  description: string;
  tags: string[];
}

/** One entry per service name, so a new service cannot be listed without its text. */
const DETAILS: Record<ServiceName, ServiceDetails> = {
  'AI Chatbots & AI Agents': {
    icon: Bot,
    description:
      'Assistants that answer customer questions around the clock, search your documents and hand off to your team when needed.',
    tags: ['GPT', 'Claude', 'RAG', 'LangChain'],
  },
  'AI Integration': {
    icon: Sparkles,
    description:
      'Add search, summaries, drafting or classification to the software you already use, with access and usage limits you control.',
    tags: ['OpenAI', 'Claude', 'Embeddings'],
  },
  'AI Business Automation': {
    icon: Workflow,
    description:
      'Replace repetitive manual work such as data entry, document processing and approvals with reliable, auditable workflows.',
    tags: ['OCR', 'NLP', 'Zapier / Make', 'BPM'],
  },
  'Power BI & Business Intelligence': {
    icon: BarChart3,
    description:
      'Dashboards and reports that pull your data into one place so decisions rest on current numbers.',
    tags: ['Power BI', 'SQL', 'DAX', 'ETL'],
  },
  'Custom Software Development': {
    icon: Code,
    description:
      'Internal tools, SaaS platforms and business systems built around how your organisation actually works.',
    tags: ['.NET', 'Java', 'Node.js', 'Laravel'],
  },
  'Mobile App Development': {
    icon: Smartphone,
    description:
      'iOS and Android apps, native or cross-platform, connected to your existing systems.',
    tags: ['Flutter', 'React Native', 'Swift', 'Kotlin'],
  },
  'Website & E-commerce Development': {
    icon: ShoppingCart,
    description:
      'Fast, search-friendly company websites and online stores with payments and inventory connected.',
    tags: ['Shopify', 'WooCommerce', 'Next.js', 'Angular'],
  },
  'UI/UX Design': {
    icon: Palette,
    description:
      'User research, prototypes and design systems that make products easy to learn and pleasant to use.',
    tags: ['Figma', 'Prototyping', 'Design Systems'],
  },
  'Cloud & API Integration': {
    icon: Cloud,
    description:
      'Connect your systems with APIs, and move or modernise workloads on AWS, Azure or Google Cloud.',
    tags: ['AWS', 'Azure', 'REST', 'GraphQL'],
  },
  'DevOps & CI/CD': {
    icon: GitBranch,
    description:
      'Automated builds, tests and releases, with monitoring and backups, so that shipping an update becomes routine.',
    tags: ['Docker', 'CI/CD', 'GitHub Actions', 'Monitoring'],
  },
  'Application Security': {
    icon: ShieldCheck,
    description:
      'Security reviews of web and mobile applications, fixes for common vulnerabilities and tighter access control.',
    tags: ['OWASP Top 10', 'Code Review', 'Access Control'],
  },
  'QA & Software Testing': {
    icon: ListChecks,
    description:
      'Manual and automated testing that catches broken features and slow pages before your users do.',
    tags: ['Test Plans', 'Automation', 'API Testing', 'Performance'],
  },
  'Maintenance & Support': {
    icon: Wrench,
    description:
      'Bug fixes, updates and small improvements that keep existing software healthy, including systems built by others.',
    tags: ['Bug Fixes', 'Upgrades', 'Monitoring'],
  },
  'Dedicated Development Teams': {
    icon: Users,
    description:
      'Add developers, testers or a project manager to your team, working in your tools and your sprints.',
    tags: ['Developers', 'QA', 'Project Management'],
  },
  'Digital Marketing & AI Ads': {
    icon: Megaphone,
    description:
      'SEO, content and paid campaigns on Google and Meta, tracked back to real enquiries and sales.',
    tags: ['Google Ads', 'Meta Ads', 'SEO'],
  },
  'IT & Digital Transformation Consulting': {
    icon: Briefcase,
    description:
      'Technology strategy, roadmaps and change planning tied to outcomes you can measure.',
    tags: ['Strategy', 'Roadmapping', 'Cloud Adoption'],
  },
};

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, RevealDirective],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
})
export class ServicesComponent {
  readonly lead = inject(LeadService);
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  readonly ArrowRightIcon = ArrowRight;
  readonly pagePath = servicePagePath;

  readonly groups = SERVICE_GROUPS.map((group) => ({
    id: group.id,
    label: group.label,
    services: group.services.map((title: ServiceName) => ({ title, ...DETAILS[title] })),
  }));

  readonly services = this.groups.flatMap((group) => group.services);

  constructor() {
    this.describeServices(inject(DOCUMENT), inject(DestroyRef));
  }

  /** Arrow, Home and End keys move between the category tabs. */
  onTabKey(event: KeyboardEvent, index: number): void {
    const last = this.groups.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;

    event.preventDefault();
    const id: ServiceGroupId = this.groups[next].id;
    this.lead.serviceGroup.set(id);
    this.host.querySelector<HTMLElement>(`#tab-${id}`)?.focus();
  }

  /** Tells search engines about the services listed on this page. */
  private describeServices(document: Document, destroyRef: DestroyRef): void {
    addStructuredData(document, destroyRef, 'services-schema', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Services',
      itemListElement: this.services.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          name: service.title,
          description: service.description,
          url: `${SITE.url}${servicePagePath(service.title)}`,
          provider: { '@id': `${SITE.url}/#organization` },
        },
      })),
    });
  }
}
