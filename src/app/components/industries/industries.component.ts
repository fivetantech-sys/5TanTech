import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, ExternalLink } from 'lucide-angular';
import { RevealDirective } from '../../directives/reveal.directive';
import { LeadService } from '../../services/lead.service';

interface Industry {
  name: string;
  problem: string;
  builds: string[];
  /** A real project that shows this work. */
  proof: { label: string; href?: string };
  /** Starts the contact form message. */
  brief: string;
}

/** Every proof point is a project listed under Our Work. */
@Component({
  selector: 'app-industries',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, RevealDirective],
  templateUrl: './industries.component.html',
})
export class IndustriesComponent {
  private readonly lead = inject(LeadService);
  readonly ArrowRightIcon = ArrowRight;
  readonly ExternalLinkIcon = ExternalLink;

  readonly industries: Industry[] = [
    {
      name: 'Restaurants & food businesses',
      problem: 'Orders arrive by phone and chat, and some get lost on busy nights.',
      builds: [
        'Your own ordering app with menu, sizes, pickup or delivery',
        'Live order tracking and one-tap re-order for customers',
        'Staff app for the kitchen queue, bills, stock and daily sales',
      ],
      proof: {
        label: 'Al Raheem ordering app on Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.alrahimzaikahouse',
      },
      brief: 'I run a food business and want our own ordering app.',
    },
    {
      name: 'Schools, libraries & education',
      problem: 'Records live in registers and spreadsheets that only one person understands.',
      builds: [
        'Library catalogue, loans, returns and memberships',
        'Attendance, exams, fees and class communication',
        'Web, Android and Windows apps for staff',
      ],
      proof: { label: 'PLAMS library system, live', href: 'https://plams.5tansolution.com' },
      brief: 'I would like to know more about software for our school or library.',
    },
    {
      name: 'Non-profits & foundations',
      problem: 'Supporters want to give, buy or volunteer online without calling the office.',
      builds: [
        'Websites with online donations',
        'A shop for products that fund your work',
        'Volunteer sign-up and reports for donors',
      ],
      proof: { label: 'Falah Foundation website', href: 'https://www.falahfoundation.org.pk/' },
      brief: 'We are a non-profit and need help with our website or app.',
    },
    {
      name: 'Artists, makers & small shops',
      problem: 'Your work sells through Instagram messages, with no place to browse it all.',
      builds: [
        'An online gallery or shop that you update yourself',
        'Orders straight to your WhatsApp',
        'Search-friendly pages so new buyers can find you',
      ],
      proof: { label: "Zehra's Canvas gallery and shop", href: 'https://zehrascanvas.5tansolution.com' },
      brief: 'I sell my work online and want my own website or shop.',
    },
    {
      name: 'Clinics & healthcare',
      problem: 'Appointments, patient files and lab results sit in separate places.',
      builds: [
        'Appointment scheduling for staff and doctors',
        'Patient records and lab workflows in one system',
        'AI assistants that answer common patient questions',
      ],
      proof: { label: 'Healthcare Management System, walkthrough on request' },
      brief: 'I would like a walkthrough of the Healthcare Management System.',
    },
    {
      name: 'Growing companies',
      problem: 'Finance, HR and operations each run on a different tool or spreadsheet.',
      builds: [
        'An ERP for finance, HR, procurement and operations',
        'Power BI dashboards with current numbers',
        'Automation for data entry, documents and approvals',
      ],
      proof: { label: '5Tan ERP Suite, walkthrough on request' },
      brief: 'I would like a walkthrough of the 5Tan ERP Suite.',
    },
  ];

  choose(industry: Industry): void {
    this.lead.service.set('');
    this.lead.suggest(industry.brief);
  }
}
