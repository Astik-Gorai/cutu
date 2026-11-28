import { Routes } from '@angular/router';

export const routes: Routes = [
    {
    path: '',
    loadComponent: () =>
      import('./birthday/birthday.component')
        .then(m => m.Birthday)
  }
];
