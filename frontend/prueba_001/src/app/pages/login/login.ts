import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { RolUsuario } from '../../models/expediente.model';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  pantallaLogin = signal<RolUsuario | null>(null);

  usuario = signal('');
  password = signal('');
  error = signal<string | null>(null);

  constructor(private auth: AuthService) {}

  abrirAcceso(rol: RolUsuario): void {
    this.pantallaLogin.set(rol);
    this.usuario.set('');
    this.password.set('');
    this.error.set(null);
  }

  volverInicio(): void {
    this.pantallaLogin.set(null);
    this.error.set(null);
  }

  ingresar(): void {
    const rol = this.pantallaLogin();
    if (!rol) return;
    const err = this.auth.login(this.usuario(), this.password(), rol);
    this.error.set(err);
  }
}
