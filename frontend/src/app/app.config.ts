// App-wide settings: which features Angular should turn on when the app starts.
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),                                    // turns on page navigation using our routes
    provideHttpClient(withInterceptors([authInterceptor]))    // lets us call the API, and adds the login token to every request
  ]
};