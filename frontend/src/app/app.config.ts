import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { authInterceptor } from './core/auth.interceptor';
import { routes } from './app.routes';

// French month and day names for the date pipe (English is built in).
registerLocaleData(localeFr);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // withComponentInputBinding: a route parameter like :id is passed to the component's "id" input.
    provideRouter(routes, withComponentInputBinding()),
    // Every HttpClient request goes through authInterceptor (adds the JWT, handles 401).
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
};
