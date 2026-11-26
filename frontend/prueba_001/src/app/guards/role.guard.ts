import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { RolUsuario } from '../models/expediente.model';

export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const sesion = auth.sesionActual();
  const rolRequerido = route.data?.['role'] as RolUsuario | undefined;

  if (!sesion) {
    return router.createUrlTree(['/login']);
  }

  if (rolRequerido && sesion.rol !== rolRequerido) {
    return router.createUrlTree([sesion.rol === 'archivo' ? '/archivo' : '/medico']);
  }

  return true;
};
