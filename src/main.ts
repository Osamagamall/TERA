import { bootstrapApplication } from '@angular/platform-browser';
import { inject } from '@vercel/analytics';
import { AppComponent } from './app/app.component';

// Initialize Vercel Analytics
inject({
  mode: 'production',
  debug: false
});

bootstrapApplication(AppComponent)
  .catch((err) => console.error(err));
