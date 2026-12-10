import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withHashLocation } from '@angular/router';
import { App } from './app';
import { routes } from './routes';

bootstrapApplication(App, { providers: [provideRouter(routes, withHashLocation())] }).catch((e) => console.error(e));
