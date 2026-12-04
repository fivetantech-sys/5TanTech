import { ApplicationConfig, inject, provideAppInitializer, provideZoneChangeDetection, DOCUMENT } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideClientHydration } from '@angular/platform-browser';
import {
  provideRouter,
  Router,
  withComponentInputBinding,
  withInMemoryScrolling,
  withNavigationErrorHandler,
  withRouterConfig,
} from '@angular/router';
import { routes } from './app.routes';

/** Height of the fixed header, so anchored sections are not hidden under it. */
const HEADER_OFFSET = 72;

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      // Lets a second click on the same section link scroll there again.
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
      // A page's script can fail to load: the connection dropped, or a new release
      // replaced the files while this tab was open. Ask the server for the page instead.
      withNavigationErrorHandler((error) => {
        // Not on the first page, which is already on screen and would reload for ever.
        if (inject(Router).navigated) inject(DOCUMENT).defaultView?.location.assign(error.url);
      })
    ),
    provideAppInitializer(() => {
      inject(ViewportScroller).setOffset([0, HEADER_OFFSET]);
    }),
    provideHttpClient(withFetch()),
    provideClientHydration(),
  ],
};
