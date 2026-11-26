import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { RolUsuario } from '../models/expediente.model';

export interface CuentaUsuario {
  usuario: string;
  password: string;
  nombre: string;
  rol: RolUsuario;
  nucleo?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private cuentas: CuentaUsuario[] = [
    {
      usuario: 'archivo',
      password: '123',
      nombre: 'ARCHIVO CLINICO CENTRAL',
      rol: 'archivo'
    },
    {
      usuario: 'gladys',
      password: '123',
      nombre: 'DRA. GLADYS GALLEGOS TONCHEZ',
      rol: 'medico',
      nucleo: '1'
    },
    {
      usuario: 'pedro',
      password: '123',
      nombre: 'DR. PEDRO SERGIO HERNANDEZ VASQUEZ',
      rol: 'medico',
      nucleo: '2'
    },
    {
      usuario: 'regino',
      password: '123',
      nombre: 'DR. REGINO CORTAZAR SANCHEZ',
      rol: 'medico',
      nucleo: '3'
    },
    {
      usuario: 'karla',
      password: '123',
      nombre: 'DRA. KARLA VALDIVIESO ARTEAGA',
      rol: 'medico',
      nucleo: '4'
    },
    {
      usuario: 'tania',
      password: '123',
      nombre: 'DRA. TANIA ARVEA BARRIOS',
      rol: 'medico',
      nucleo: '5'
    },
    {
      usuario: 'alejandro',
      password: '123',
      nombre: 'DR. ALEJANDRO MENDOZA RUIZ',
      rol: 'medico',
      nucleo: 'FORANEO'
    }
  ];

  sesionActual = signal<CuentaUsuario | null>(null);

  constructor(private router: Router) {}

  login(usuario: string, password: string, rolEsperado: RolUsuario): string | null {
    const u = usuario.trim().toLowerCase();
    const p = password.trim();

    const encontrada = this.cuentas.find(
      c => c.usuario === u && c.password === p && c.rol === rolEsperado
    );

    if (!encontrada) {
      return `Credenciales inválidas para ${rolEsperado.toUpperCase()}.`;
    }

    this.sesionActual.set(encontrada);
    this.router.navigate([rolEsperado === 'archivo' ? '/archivo' : '/medico']);
    return null;
  }

  logout(): void {
    this.sesionActual.set(null);
    this.router.navigate(['/login']);
  }
}
