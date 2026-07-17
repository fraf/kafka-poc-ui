import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { PersonPageComponent } from './pages/person/person-page.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: HomeComponent,
  },
  {
    path: 'personnes/generer',
    component: PersonPageComponent,
  },
  {
    path: '**',
    redirectTo: '/',
  },
];
