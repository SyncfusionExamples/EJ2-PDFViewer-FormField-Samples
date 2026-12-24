import { bootstrapApplication } from '@angular/platform-browser';
import { registerLicense } from '@syncfusion/ej2-base';
import { appConfig } from './app/app.config';
import { App } from './app/app';

registerLicense('YOUR_SYNCFUSION_LICENSE_KEY');

window.__sampleState = {
  loaded: false,
  pageCount: 0,
  renderedPages: [] as number[],
  loadError: null,
  lastError: null,
  stages: {}
};

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
