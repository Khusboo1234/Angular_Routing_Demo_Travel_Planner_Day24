import { platformBrowser,bootstrapApplication } from '@angular/platform-browser';
import { AppModule } from './app/app-module';
import { routes } from './app/app-routing-module';
//import { Routes } from '@angular/router';
import{App} from './app/app';
import {provideRouter} from '@angular/router';
platformBrowser().bootstrapModule(AppModule, {
  ngZoneEventCoalescing: true,
})
  .catch(err => console.error(err));
//bootstrapApplication(APPCOMP)
bootstrapApplication(App,
  {providers:[provideRouter(routes)]}
)
