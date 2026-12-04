import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { MarqueeComponent } from '../marquee/marquee.component';
import { ServicesComponent } from '../services/services.component';
import { PortfolioComponent } from '../portfolio/portfolio.component';
import { ProcessComponent } from '../process/process.component';
import { EngagementComponent } from '../engagement/engagement.component';
import { FaqComponent } from '../faq/faq.component';
import { ContactComponent } from '../contact/contact.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    MarqueeComponent,
    ServicesComponent,
    PortfolioComponent,
    ProcessComponent,
    EngagementComponent,
    FaqComponent,
    ContactComponent,
  ],
  template: `
    <app-hero />
    <app-marquee />
    <app-services />
    <app-portfolio />
    <app-process />
    <app-engagement />
    <app-faq />
    <app-contact />
  `,
})
export class HomeComponent {}
