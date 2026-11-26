import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ExpedientesService } from '../../services/expedientes.service';
import { Expediente, Integrante } from '../../models/expediente.model';

interface ResultadoPaciente {
  expediente: Expediente;
  integrante: Integrante;
}

@Component({
  selector: 'app-medico',
  imports: [FormsModule],
  templateUrl: './medico.html',
  styleUrl: './medico.css'
})
export class Medico {
  criterio = signal('');
  mensajeConfirmacion = signal<string | null>(null);

  // Carpetas permitidas: SOLO las de su núcleo (1-5 o FORANEO)
  misExpedientesPermitidos = computed(() => {
    const sesion = this.auth.sesionActual();
    if (!sesion) return [];
    return this.expService.expedientes().filter(exp => exp.nucleo === sesion.nucleo);
  });

  // Expedientes físicos que el médico tiene actualmente en su consultorio (barra lateral derecha)
  expedientesEnMiConsultorio = computed(() => {
    const sesion = this.auth.sesionActual();
    if (!sesion) return [];
    return this.misExpedientesPermitidos().filter(
      exp => !exp.enArchivo && exp.prestamoActual?.medicoNombre === sesion.nombre
    );
  });

  // Búsqueda por NOMBRE, CURP o NSS exclusivamente dentro de su núcleo
  resultadosPacientes = computed<ResultadoPaciente[]>(() => {
    const q = this.criterio().toLowerCase().trim();
    const salida: ResultadoPaciente[] = [];

    for (const exp of this.misExpedientesPermitidos()) {
      for (const intg of exp.integrantes) {
        const coincide =
          !q ||
          intg.nombre.toLowerCase().includes(q) ||
          intg.curp.toLowerCase().includes(q) ||
          intg.nss.toLowerCase().includes(q) ||
          exp.numeroExpediente.toLowerCase().includes(q) ||
          exp.familia.toLowerCase().includes(q);

        if (coincide) {
          salida.push({ expediente: exp, integrante: intg });
        }
      }
    }

    return salida;
  });

  misSolicitudes = computed(() => {
    const usuario = this.auth.sesionActual()?.usuario;
    return this.expService.solicitudes().filter(s => s.medicoUsuario === usuario);
  });

  constructor(
    public auth: AuthService,
    public expService: ExpedientesService
  ) {}

  solicitar(item: ResultadoPaciente): void {
    const sesion = this.auth.sesionActual();
    if (!sesion) return;

    this.expService.apilarSolicitud({
      medicoUsuario: sesion.usuario,
      medicoNombre: sesion.nombre,
      nucleoMedico: sesion.nucleo || 'CONSULTORIO',
      expedienteId: item.expediente.id,
      numeroExpediente: item.expediente.numeroExpediente,
      familia: item.expediente.familia,
      integranteSolicitado: item.integrante.nombre,
      criterioBusqueda: this.criterio().trim() || item.integrante.curp || item.integrante.nombre
    });

    this.mensajeConfirmacion.set(
      `SOLICITUD ENVIADA: CARPETA ${item.expediente.numeroExpediente} (${item.expediente.integrantes.length} EXP. FAMILIARES) PARA ${item.integrante.nombre}.`
    );
  }
}
