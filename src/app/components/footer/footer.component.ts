import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Mail, MapPin, Clock, MessageCircle } from 'lucide-angular';
import { SITE, ServiceName } from '../../content/site';
import { servicePagePath } from '../../content/service-pages';

interface SocialLink {
  label: string;
  href: string;
  svg: SafeHtml;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly MailIcon = Mail;
  readonly WhatsAppIcon = MessageCircle;
  readonly MapPinIcon = MapPin;
  readonly ClockIcon = Clock;

  readonly email = SITE.email;
  readonly whatsapp = SITE.whatsapp;
  readonly whatsappLink = SITE.whatsappLink;
  readonly pagePath = servicePagePath;
  /** The footer lists the main offers; the rest are one click away. */
  readonly featuredServices: ServiceName[] = [
    'AI Chatbots & AI Agents',
    'AI Integration',
    'Custom Software Development',
    'Mobile App Development',
    'Website & E-commerce Development',
  ];
  readonly currentYear = new Date().getFullYear();

  socials: SocialLink[] = [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/5tansolutions/',
      svg: this.sanitizer.bypassSecurityTrustHtml(`<svg width="18" height="18" viewBox="0 0 24 24" fill="#0077B5" xmlns="http://www.w3.org/2000/svg"><path d="M22.225 0H1.771C.792 0 0 .771 0 1.725v20.549C0 23.229.792 24 1.771 24h20.451C23.208 24 24 23.229 24 22.274V1.725C24 .771 23.208 0 22.225 0zM7.082 20.452H3.542V9h3.54v11.452zM5.312 7.433a2.05 2.05 0 1 1 .001-4.101A2.05 2.05 0 0 1 5.312 7.433zm15.14 12.019h-3.54v-5.569c0-1.327-.026-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667h-3.54V9h3.4v1.561h.049c.474-.898 1.632-1.847 3.36-1.847 3.594 0 4.256 2.365 4.256 5.441v6.297z"/></svg>`),
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/5tantech',
      svg: this.sanitizer.bypassSecurityTrustHtml(`<svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2" xmlns="http://www.w3.org/2000/svg"><path d="M24 12.073C24 5.404 18.627 0 12 0S0 5.404 0 12.073c0 6.019 4.388 11.009 10.125 11.927v-8.437H7.078v-3.49h3.047V9.41c0-3.017 1.792-4.683 4.533-4.683 1.313 0 2.686.235 2.686.235v2.962h-1.514c-1.491 0-1.956.931-1.956 1.887v2.262h3.328l-.532 3.49h-2.796V24C19.612 23.082 24 18.092 24 12.073z"/></svg>`),
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/5tansolutions/',
      svg: this.sanitizer.bypassSecurityTrustHtml(`<svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#FEDA75"/><stop offset="35%" stop-color="#FA7E1E"/><stop offset="65%" stop-color="#D62976"/><stop offset="100%" stop-color="#4F5BD5"/></linearGradient></defs><path fill="url(#instagram-gradient)" d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm8.88 1.12a1.13 1.13 0 1 1 0 2.26 1.13 1.13 0 0 1 0-2.26zM12 6.5A5.5 5.5 0 1 1 6.5 12 5.5 5.5 0 0 1 12 6.5zm0 1.5A4 4 0 1 0 16 12a4 4 0 0 0-4-4z"/></svg>`),
    },
    {
      label: 'X / Twitter',
      href: 'https://x.com/5tanTech3364',
      svg: this.sanitizer.bypassSecurityTrustHtml(`<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>`),
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/@5tansolutions',
      svg: this.sanitizer.bypassSecurityTrustHtml(`<svg width="20" height="20" viewBox="0 0 24 24" fill="#FF0000" xmlns="http://www.w3.org/2000/svg"><path d="M23.498 6.186a2.997 2.997 0 0 0-2.11-2.12C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.388.566a2.997 2.997 0 0 0-2.11 2.12A31.24 31.24 0 0 0 0 12a31.24 31.24 0 0 0 .502 5.814 2.997 2.997 0 0 0 2.11 2.12C4.495 20.5 12 20.5 12 20.5s7.505 0 9.388-.566a2.997 2.997 0 0 0 2.11-2.12A31.24 31.24 0 0 0 24 12a31.24 31.24 0 0 0-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`),
    },
  ];

}
