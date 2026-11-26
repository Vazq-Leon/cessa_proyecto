export type RolUsuario = 'archivo' | 'medico';

export interface Integrante {
  id: number;
  nombre: string;
  curp: string;
  nss: string;
}

export interface NotaExpediente {
  id: number;
  fecha: string;
  autor: string;
  texto: string;
}

export interface MovimientoPrestamo {
  id: number;
  medicoNombre: string;
  nucleoMedico: string;
  integranteMotivo: string;
  fechaSalida: string;
  fechaRegreso?: string;
}

export interface SolicitudMedico {
  id: number;
  fechaSolicitud: string;
  medicoUsuario: string;
  medicoNombre: string;
  nucleoMedico: string;
  expedienteId: number;
  numeroExpediente: string;
  familia: string;
  integranteSolicitado: string;
  criterioBusqueda: string;
  atendida: boolean;
}

export interface Expediente {
  id: number;
  numeroExpediente: string;
  esForaneo: boolean;
  nucleo: string; // '1'..'5' o 'FORANEO'
  medicoAsignado: string;
  ageb?: string;
  manzana?: string;
  casa?: string;
  localidad?: string;
  familia: string;
  integrantes: Integrante[];
  notas: NotaExpediente[];
  enArchivo: boolean;
  prestamoActual?: MovimientoPrestamo;
  historialMovimientos: MovimientoPrestamo[];
}
