import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 pt-24 pb-16">
      <p class="text-sm font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-300">404</p>
      <h1 class="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight">Page not found</h1>
      <p class="mt-4 max-w-md text-slate-600 dark:text-slate-400">The link may be old or mistyped.</p>
      <a routerLink="/" class="mt-8 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold">
        Back to home
      </a>
    </section>
  `,
})
export class NotFoundComponent {}
