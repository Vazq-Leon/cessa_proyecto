import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Archivo } from './pages/archivo/archivo';
import { Medico } from './pages/medico/medico';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  {
    path: 'archivo',
    component: Archivo,
    canActivate: [roleGuard],
    data: { role: 'archivo' }
  },
  {
    path: 'medico',
    component: Medico,
    canActivate: [roleGuard],
    data: { role: 'medico' }
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];
