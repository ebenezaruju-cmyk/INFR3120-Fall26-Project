import { Routes } from '@angular/router';
import { HomePage } from './pages/home';
import { LoginPage } from './pages/login';
import { RegisterPage } from './pages/register';
import { IncidentFormPage } from './pages/incident-form';
import { authGuard } from './auth.guard';

// Which page shows for each address
export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'login', component: LoginPage },
  { path: 'register', component: RegisterPage },
  { path: 'incidents/new', component: IncidentFormPage, canActivate: [authGuard] },
  { path: 'incidents/:id/edit', component: IncidentFormPage, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];