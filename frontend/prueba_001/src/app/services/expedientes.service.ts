import { Injectable, signal } from '@angular/core';
import {
  Expediente,
  MovimientoPrestamo,
  SolicitudMedico
} from '../models/expediente.model';

@Injectable({ providedIn: 'root' })
export class ExpedientesService {
  readonly medicosPorNucleo: Record<string, string> = {
    '1': 'DRA. GLADYS GALLEGOS TONCHEZ',
    '2': 'DR. PEDRO SERGIO HERNANDEZ VASQUEZ',
    '3': 'DR. REGINO CORTAZAR SANCHEZ',
    '4': 'DRA. KARLA VALDIVIESO ARTEAGA',
    '5': 'DRA. TANIA ARVEA BARRIOS',
    'FORANEO': 'DR. ALEJANDRO MENDOZA RUIZ'
  };

  readonly listaMedicos = [
    'DRA. GLADYS GALLEGOS TONCHEZ',
    'DR. PEDRO SERGIO HERNANDEZ VASQUEZ',
    'DR. REGINO CORTAZAR SANCHEZ',
    'DRA. KARLA VALDIVIESO ARTEAGA',
    'DRA. TANIA ARVEA BARRIOS',
    'DR. ALEJANDRO MENDOZA RUIZ'
  ];

  expedientes = signal<Expediente[]>([
    {
      id: 1,
      numeroExpediente: '01150102A',
      esForaneo: false,
      nucleo: '1',
      medicoAsignado: 'DRA. GLADYS GALLEGOS TONCHEZ',
      ageb: '15',
      manzana: '1',
      casa: '2A',
      familia: 'GARCIA HERNANDEZ',
      integrantes: [
        { id: 101, nombre: 'HERNANDEZ OFELIA', curp: 'HEOF750412MOCRR01', nss: '11987504121' },
        { id: 102, nombre: 'GARCIA HERNANDEZ LETICIA', curp: 'GAHL980920MOCRRL02', nss: '11987504122' },
        { id: 103, nombre: 'GARCIA HERNANDEZ MAINOR OBALDO', curp: 'GAHM010315HOCRRM03', nss: '11987504123' },
        { id: 104, nombre: 'GARCIA HERNANDEZ FAUSTINO', curp: 'GAHF721108HOCRRF04', nss: '11987504124' },
        { id: 105, nombre: 'GARCIA HERNANDEZ EDUARDO', curp: 'GAHE040622HOCRRE05', nss: '11987504125' }
      ],
      notas: [
        { id: 1, fecha: '2025-01-10 09:00', autor: 'ARCHIVO', texto: '5 EXP. INDIVIDUALES EN CARPETA FAMILIAR' }
      ],
      enArchivo: true,
      historialMovimientos: []
    },
    {
      id: 2,
      numeroExpediente: '01150102B',
      esForaneo: false,
      nucleo: '1',
      medicoAsignado: 'DRA. GLADYS GALLEGOS TONCHEZ',
      ageb: '15',
      manzana: '1',
      casa: '2B',
      familia: 'GARCIA HERNANDEZ',
      integrantes: [
        { id: 201, nombre: 'GARCIA HERNANDEZ ROBERTO', curp: 'GAHR800110HOCRRF01', nss: '11988001101' },
        { id: 202, nombre: 'LOPEZ PEREZ CARMEN', curp: 'LOPC820514MOCRRC02', nss: '11988001102' }
      ],
      notas: [
        { id: 2, fecha: '2025-01-11 10:15', autor: 'ARCHIVO', texto: '3 EXP. INDIVIDUALES' }
      ],
      enArchivo: false,
      prestamoActual: {
        id: 1,
        medicoNombre: 'DRA. GLADYS GALLEGOS TONCHEZ',
        nucleoMedico: '1',
        integranteMotivo: 'LOPEZ PEREZ CARMEN',
        fechaSalida: '2026-11-26 08:40'
      },
      historialMovimientos: [
        {
          id: 1,
          medicoNombre: 'DRA. GLADYS GALLEGOS TONCHEZ',
          nucleoMedico: '1',
          integranteMotivo: 'LOPEZ PEREZ CARMEN',
          fechaSalida: '2026-11-26 08:40'
        }
      ]
    },
    {
      id: 3,
      numeroExpediente: '02LI01',
      esForaneo: false,
      nucleo: '2',
      medicoAsignado: 'DR. PEDRO SERGIO HERNANDEZ VASQUEZ',
      ageb: 'LI',
      manzana: '1',
      casa: 'S/N',
      familia: 'RAMIREZ RAMIREZ',
      integrantes: [
        { id: 301, nombre: 'RAMIREZ RAMIREZ INOCENCIA', curp: 'RARI680214MOCRRN01', nss: '22906802141' }
      ],
      notas: [
        { id: 3, fecha: '2025-01-12 11:30', autor: 'ARCHIVO', texto: 'NO SE ENCONTRO EN ESTANTE BARRIO LA LIMA' }
      ],
      enArchivo: true,
      historialMovimientos: []
    },
    {
      id: 4,
      numeroExpediente: '3170130',
      esForaneo: false,
      nucleo: '3',
      medicoAsignado: 'DR. REGINO CORTAZAR SANCHEZ',
      ageb: '317',
      manzana: '1',
      casa: '30',
      familia: 'MARTINEZ RODRIGUEZ',
      integrantes: [
        { id: 401, nombre: 'MARTINEZ RODRIGUEZ CECILIA', curp: 'MARC850719MOCRRC01', nss: '33058507191' },
        { id: 402, nombre: 'HERNANDEZ MARTINEZ YULI YARELI', curp: 'HEMY081203MOCRRY02', nss: '33058507192' }
      ],
      notas: [
        { id: 4, fecha: '2025-01-15 08:20', autor: 'ARCHIVO', texto: '2 EXP. INDIVIDUALES' }
      ],
      enArchivo: false,
      prestamoActual: {
        id: 2,
        medicoNombre: 'DR. REGINO CORTAZAR SANCHEZ',
        nucleoMedico: '3',
        integranteMotivo: 'MARTINEZ RODRIGUEZ CECILIA',
        fechaSalida: '2026-11-26 09:15'
      },
      historialMovimientos: [
        {
          id: 2,
          medicoNombre: 'DR. REGINO CORTAZAR SANCHEZ',
          nucleoMedico: '3',
          integranteMotivo: 'MARTINEZ RODRIGUEZ CECILIA',
          fechaSalida: '2026-11-26 09:15'
        }
      ]
    },
    {
      id: 5,
      numeroExpediente: '4170107-02',
      esForaneo: false,
      nucleo: '4',
      medicoAsignado: 'DRA. KARLA VALDIVIESO ARTEAGA',
      ageb: '17',
      manzana: '1',
      casa: '07-2',
      familia: 'CRUZ CHOMPA',
      integrantes: [
        { id: 501, nombre: 'CRUZ CHOMPA EMMANUEL', curp: 'CUCE950510HOCRRE01', nss: '44129505101' },
        { id: 502, nombre: 'CHOMPA ZARATE ANA', curp: 'COZA700825MOCRRA02', nss: '44129505102' },
        { id: 503, nombre: 'CRUZ CHOMPA LUIS EDUARDO', curp: 'CUCL991014HOCRRL03', nss: '44129505103' }
      ],
      notas: [
        { id: 5, fecha: '2025-01-18 10:00', autor: 'ARCHIVO', texto: '3 EXP. INDIVIDUALES' }
      ],
      enArchivo: true,
      historialMovimientos: []
    },
    {
      id: 6,
      numeroExpediente: 'ME05160103',
      esForaneo: false,
      nucleo: '5',
      medicoAsignado: 'DRA. TANIA ARVEA BARRIOS',
      ageb: 'ME516',
      manzana: '1',
      casa: '3',
      familia: 'ARAGON SANTIAGO',
      integrantes: [
        { id: 601, nombre: 'ARAGON SANTIAGO GERSON GEOVANI', curp: 'AASG920130HOCRRG01', nss: '55149201301' },
        { id: 602, nombre: 'SANTIAGO RAMIREZ OLIVIA', curp: 'SARO710402MOCRRO02', nss: '55149201302' }
      ],
      notas: [
        { id: 6, fecha: '2025-01-20 12:10', autor: 'ARCHIVO', texto: 'MENDILLO - 6 EXP. INDIVIDUALES EN ORIGINAL' }
      ],
      enArchivo: true,
      historialMovimientos: []
    },
    {
      id: 7,
      numeroExpediente: '2285-F2',
      esForaneo: true,
      nucleo: 'FORANEO',
      medicoAsignado: 'DR. ALEJANDRO MENDOZA RUIZ',
      localidad: 'BARRIO LAS ANONAS, LOC. LOS REYES',
      familia: 'ESTEBAN VELASQUEZ',
      integrantes: [
        { id: 701, nombre: 'ESTEBAN VELASQUEZ BELGICA', curp: 'EEVB891112MOCRRB01', nss: '66098911121' }
      ],
      notas: [
        { id: 7, fecha: '2025-02-01 13:00', autor: 'ARCHIVO', texto: 'EXPEDIENTE FORANEO ASIGNADO A CONSULTORIO FORANEOS' }
      ],
      enArchivo: true,
      historialMovimientos: []
    }
  ]);

  solicitudes = signal<SolicitudMedico[]>([
    {
      id: 1,
      fechaSolicitud: '2026-11-26 11:30',
      medicoUsuario: 'gladys',
      medicoNombre: 'DRA. GLADYS GALLEGOS TONCHEZ',
      nucleoMedico: '1',
      expedienteId: 1,
      numeroExpediente: '01150102A',
      familia: 'GARCIA HERNANDEZ',
      integranteSolicitado: 'HERNANDEZ OFELIA',
      criterioBusqueda: 'HEOF750412MOCRR01',
      atendida: false
    }
  ]);

  ahoraTexto(): string {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  calcularNumeroBase(params: {
    esForaneo: boolean;
    nucleo: string;
    ageb: string;
    manzana: string;
    casa: string;
    folioForaneo: string;
  }): string {
    if (params.esForaneo) {
      const f = params.folioForaneo.trim().toUpperCase();
      if (!f) return '0000-F';
      return f.endsWith('-F') ? f : `${f}-F`;
    }
    const n = params.nucleo.trim().padStart(2, '0');
    const a = params.ageb.trim().toUpperCase();
    const m = params.manzana.trim() ? params.manzana.trim().padStart(2, '0') : '';
    const c = params.casa.trim().toUpperCase();
    return `${n}${a}${m}${c}`;
  }

  asegurarUnicidad(numeroPropuesto: string, excluirId?: number): {
    final: string;
    huboDuplicado: boolean;
  } {
    const base = numeroPropuesto.trim().toUpperCase();
    const existentes = new Set(
      this.expedientes()
        .filter(e => e.id !== excluirId)
        .map(e => e.numeroExpediente.toUpperCase())
    );

    if (!base || !existentes.has(base)) {
      return { final: base, huboDuplicado: false };
    }

    const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let i = 0; i < letras.length; i++) {
      const candidato = `${base}-${letras[i]}`;
      if (!existentes.has(candidato)) {
        return { final: candidato, huboDuplicado: true };
      }
    }

    return { final: `${base}-${Date.now()}`, huboDuplicado: true };
  }

  crearExpediente(nuevo: Omit<Expediente, 'id' | 'enArchivo' | 'historialMovimientos'>): Expediente {
    const { final } = this.asegurarUnicidad(nuevo.numeroExpediente);
    const lista = this.expedientes();
    const nextId = lista.length ? Math.max(...lista.map(e => e.id)) + 1 : 1;

    const creado: Expediente = {
      ...nuevo,
      id: nextId,
      numeroExpediente: final,
      enArchivo: true,
      historialMovimientos: []
    };

    this.expedientes.update(items => [creado, ...items]);
    return creado;
  }

  actualizarExpediente(actualizado: Expediente): Expediente {
    const { final } = this.asegurarUnicidad(actualizado.numeroExpediente, actualizado.id);
    const conNumeroUnico: Expediente = { ...actualizado, numeroExpediente: final };

    this.expedientes.update(items =>
      items.map(e => (e.id === conNumeroUnico.id ? conNumeroUnico : e))
    );
    return conNumeroUnico;
  }

  agregarNota(expedienteId: number, autor: string, texto: string): void {
    const limpio = texto.trim();
    if (!limpio) return;

    this.expedientes.update(items =>
      items.map(exp => {
        if (exp.id !== expedienteId) return exp;
        const nextNotaId = exp.notas.length ? Math.max(...exp.notas.map(n => n.id)) + 1 : 1;
        return {
          ...exp,
          notas: [
            { id: nextNotaId, fecha: this.ahoraTexto(), autor, texto: limpio },
            ...exp.notas
          ]
        };
      })
    );
  }

  apilarSolicitud(params: {
    medicoUsuario: string;
    medicoNombre: string;
    nucleoMedico: string;
    expedienteId: number;
    numeroExpediente: string;
    familia: string;
    integranteSolicitado: string;
    criterioBusqueda: string;
  }): void {
    const lista = this.solicitudes();
    const nextId = lista.length ? Math.max(...lista.map(s => s.id)) + 1 : 1;
    const nueva: SolicitudMedico = {
      ...params,
      id: nextId,
      fechaSolicitud: this.ahoraTexto(),
      atendida: false
    };
    this.solicitudes.update(items => [nueva, ...items]);
  }

  registrarSalida(
    expedienteId: number,
    medicoNombre: string,
    nucleoMedico: string,
    integranteMotivo: string,
    solicitudId?: number
  ): void {
    const fechaSalida = this.ahoraTexto();

    this.expedientes.update(items =>
      items.map(exp => {
        if (exp.id !== expedienteId) return exp;
        const nextMovId = exp.historialMovimientos.length
          ? Math.max(...exp.historialMovimientos.map(m => m.id)) + 1
          : 1;
        const mov: MovimientoPrestamo = {
          id: nextMovId,
          medicoNombre,
          nucleoMedico,
          integranteMotivo,
          fechaSalida
        };
        return {
          ...exp,
          enArchivo: false,
          prestamoActual: mov,
          historialMovimientos: [mov, ...exp.historialMovimientos]
        };
      })
    );

    if (solicitudId !== undefined) {
      this.solicitudes.update(items =>
        items.map(s => (s.id === solicitudId ? { ...s, atendida: true } : s))
      );
    }
  }

  registrarRegreso(expedienteId: number): void {
    const fechaRegreso = this.ahoraTexto();

    this.expedientes.update(items =>
      items.map(exp => {
        if (exp.id !== expedienteId || !exp.prestamoActual) return exp;
        const movCerrado: MovimientoPrestamo = {
          ...exp.prestamoActual,
          fechaRegreso
        };
        return {
          ...exp,
          enArchivo: true,
          prestamoActual: undefined,
          historialMovimientos: exp.historialMovimientos.map(m =>
            m.id === movCerrado.id ? movCerrado : m
          )
        };
      })
    );
  }
}
