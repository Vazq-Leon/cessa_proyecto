import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ExpedientesService } from '../../services/expedientes.service';
import { Expediente, Integrante } from '../../models/expediente.model';

@Component({
  selector: 'app-archivo',
  imports: [FormsModule],
  templateUrl: './archivo.html',
  styleUrl: './archivo.css'
})
export class Archivo {
  busqueda = signal('');
  filtroNucleo = signal('TODOS');

  seleccionadoId = signal<number | null>(1);
  nuevaNotaTexto = signal('');

  modoFormulario = signal<'cerrado' | 'crear' | 'editar'>('cerrado');
  editandoId = signal<number | null>(null);

  formEsForaneo = signal(false);
  formNucleo = signal('1');
  formMedicoAsignado = signal('DRA. GLADYS GALLEGOS TONCHEZ');
  formAgeb = signal('');
  formManzana = signal('');
  formCasa = signal('');
  formFolioForaneo = signal('');
  formLocalidad = signal('');
  formFamilia = signal('');

  numeroManualEditado = signal(false);
  formNumeroExpediente = signal('01');

  formIntegrantes = signal<Integrante[]>([
    { id: 1, nombre: '', curp: '', nss: '' }
  ]);

  salidaExpediente = signal<Expediente | null>(null);
  salidaIntegrante = signal('');

  expedienteSeleccionado = computed(() => {
    const id = this.seleccionadoId();
    return this.expService.expedientes().find(e => e.id === id) || null;
  });

  solicitudesPendientes = computed(() =>
    this.expService.solicitudes().filter(s => !s.atendida)
  );

  expedientesFiltrados = computed(() => {
    const q = this.busqueda().toLowerCase().trim();
    const nuc = this.filtroNucleo();

    return this.expService.expedientes().filter(exp => {
      const okNucleo =
        nuc === 'TODOS' ||
        (nuc === 'FORANEO' && exp.esForaneo) ||
        (!exp.esForaneo && exp.nucleo === nuc);

      const okTexto =
        !q ||
        exp.numeroExpediente.toLowerCase().includes(q) ||
        exp.familia.toLowerCase().includes(q) ||
        exp.integrantes.some(
          i =>
            i.nombre.toLowerCase().includes(q) ||
            i.curp.toLowerCase().includes(q) ||
            i.nss.toLowerCase().includes(q)
        );

      return okNucleo && okTexto;
    });
  });

  estadoNumeroActual = computed(() => {
    return this.expService.asegurarUnicidad(
      this.formNumeroExpediente(),
      this.editandoId() ?? undefined
    );
  });

  constructor(
    public auth: AuthService,
    public expService: ExpedientesService
  ) {}

  refrescarNumeroAutomatico(): void {
    if (this.numeroManualEditado()) return;
    const base = this.expService.calcularNumeroBase({
      esForaneo: this.formEsForaneo(),
      nucleo: this.formNucleo(),
      ageb: this.formAgeb(),
      manzana: this.formManzana(),
      casa: this.formCasa(),
      folioForaneo: this.formFolioForaneo()
    });
    const { final } = this.expService.asegurarUnicidad(base, this.editandoId() ?? undefined);
    this.formNumeroExpediente.set(final);
  }

  onCambioTipoForaneo(esForaneo: boolean): void {
    this.formEsForaneo.set(esForaneo);
    const clave = esForaneo ? 'FORANEO' : this.formNucleo();
    this.formMedicoAsignado.set(
      this.expService.medicosPorNucleo[clave] || this.expService.listaMedicos[0]
    );
    this.refrescarNumeroAutomatico();
  }

  onCambioNucleo(nucleo: string): void {
    this.formNucleo.set(nucleo);
    const clave = this.formEsForaneo() ? 'FORANEO' : nucleo;
    this.formMedicoAsignado.set(
      this.expService.medicosPorNucleo[clave] || this.expService.listaMedicos[0]
    );
    this.refrescarNumeroAutomatico();
  }

  onCambioCampoUbicacion(campo: 'ageb' | 'manzana' | 'casa' | 'folio', valor: string): void {
    if (campo === 'ageb') this.formAgeb.set(valor);
    if (campo === 'manzana') this.formManzana.set(valor);
    if (campo === 'casa') this.formCasa.set(valor);
    if (campo === 'folio') this.formFolioForaneo.set(valor);
    this.refrescarNumeroAutomatico();
  }

  onEditarNumeroManual(valor: string): void {
    this.numeroManualEditado.set(true);
    this.formNumeroExpediente.set(valor.toUpperCase());
  }

  restaurarAutogenerado(): void {
    this.numeroManualEditado.set(false);
    this.refrescarNumeroAutomatico();
  }

  abrirCrear(): void {
    this.modoFormulario.set('crear');
    this.editandoId.set(null);
    this.numeroManualEditado.set(false);
    this.formEsForaneo.set(false);
    this.formNucleo.set('1');
    this.formMedicoAsignado.set(this.expService.medicosPorNucleo['1']);
    this.formAgeb.set('');
    this.formManzana.set('');
    this.formCasa.set('');
    this.formFolioForaneo.set('');
    this.formLocalidad.set('');
    this.formFamilia.set('');
    this.formIntegrantes.set([{ id: 1, nombre: '', curp: '', nss: '' }]);
    this.refrescarNumeroAutomatico();
  }

  abrirEditar(exp: Expediente): void {
    this.modoFormulario.set('editar');
    this.editandoId.set(exp.id);
    this.numeroManualEditado.set(true);
    this.formEsForaneo.set(exp.esForaneo);
    this.formNucleo.set(exp.esForaneo ? '1' : exp.nucleo);
    this.formMedicoAsignado.set(
      exp.esForaneo
        ? this.expService.medicosPorNucleo['FORANEO']
        : (this.expService.medicosPorNucleo[exp.nucleo] || exp.medicoAsignado)
    );
    this.formAgeb.set(exp.ageb || '');
    this.formManzana.set(exp.manzana || '');
    this.formCasa.set(exp.casa || '');
    this.formFolioForaneo.set(exp.esForaneo ? exp.numeroExpediente : '');
    this.formLocalidad.set(exp.localidad || '');
    this.formFamilia.set(exp.familia);
    this.formNumeroExpediente.set(exp.numeroExpediente);
    this.formIntegrantes.set(
      exp.integrantes.length
        ? exp.integrantes.map(i => ({ ...i }))
        : [{ id: 1, nombre: '', curp: '', nss: '' }]
    );
  }

  agregarFilaIntegrante(): void {
    const lista = this.formIntegrantes();
    const nextId = lista.length ? Math.max(...lista.map(i => i.id)) + 1 : 1;
    this.formIntegrantes.update(items => [...items, { id: nextId, nombre: '', curp: '', nss: '' }]);
  }

  quitarFilaIntegrante(id: number): void {
    if (this.formIntegrantes().length <= 1) return;
    this.formIntegrantes.update(items => items.filter(i => i.id !== id));
  }

  guardarFormulario(): void {
    if (!this.formFamilia().trim() || !this.formNumeroExpediente().trim()) return;

    const integrantesLimpios = this.formIntegrantes()
      .filter(i => i.nombre.trim() || i.curp.trim() || i.nss.trim())
      .map(i => ({
        ...i,
        nombre: i.nombre.trim().toUpperCase(),
        curp: i.curp.trim().toUpperCase(),
        nss: i.nss.trim()
      }));

    const claveMedico = this.formEsForaneo() ? 'FORANEO' : this.formNucleo();
    const medicoFinal = this.expService.medicosPorNucleo[claveMedico] || this.formMedicoAsignado();

    if (this.modoFormulario() === 'crear') {
      const creado = this.expService.crearExpediente({
        numeroExpediente: this.formNumeroExpediente().trim().toUpperCase(),
        esForaneo: this.formEsForaneo(),
        nucleo: claveMedico,
        medicoAsignado: medicoFinal,
        ageb: this.formEsForaneo() ? undefined : this.formAgeb().trim().toUpperCase(),
        manzana: this.formEsForaneo() ? undefined : this.formManzana().trim(),
        casa: this.formEsForaneo() ? undefined : this.formCasa().trim().toUpperCase(),
        localidad: this.formEsForaneo() ? this.formLocalidad().trim().toUpperCase() : undefined,
        familia: this.formFamilia().trim().toUpperCase(),
        integrantes: integrantesLimpios.length
          ? integrantesLimpios
          : [{ id: 1, nombre: this.formFamilia().trim().toUpperCase(), curp: '', nss: '' }],
        notas: [
          {
            id: 1,
            fecha: this.expService.ahoraTexto(),
            autor: this.auth.sesionActual()?.nombre || 'ARCHIVO',
            texto: `ALTA DE CARPETA (${integrantesLimpios.length || 1} EXP. INDIVIDUALES)`
          }
        ]
      });
      this.seleccionadoId.set(creado.id);
    } else if (this.modoFormulario() === 'editar' && this.editandoId() !== null) {
      const previo = this.expService.expedientes().find(e => e.id === this.editandoId());
      if (previo) {
        this.expService.actualizarExpediente({
          ...previo,
          numeroExpediente: this.formNumeroExpediente().trim().toUpperCase(),
          esForaneo: this.formEsForaneo(),
          nucleo: claveMedico,
          medicoAsignado: medicoFinal,
          ageb: this.formEsForaneo() ? undefined : this.formAgeb().trim().toUpperCase(),
          manzana: this.formEsForaneo() ? undefined : this.formManzana().trim(),
          casa: this.formEsForaneo() ? undefined : this.formCasa().trim().toUpperCase(),
          localidad: this.formEsForaneo() ? this.formLocalidad().trim().toUpperCase() : undefined,
          familia: this.formFamilia().trim().toUpperCase(),
          integrantes: integrantesLimpios
        });
      }
    }

    this.modoFormulario.set('cerrado');
  }

  guardarNuevaNota(): void {
    const exp = this.expedienteSeleccionado();
    if (!exp || !this.nuevaNotaTexto().trim()) return;
    this.expService.agregarNota(
      exp.id,
      this.auth.sesionActual()?.nombre || 'ARCHIVO',
      this.nuevaNotaTexto()
    );
    this.nuevaNotaTexto.set('');
  }

  abrirSalidaManual(exp: Expediente): void {
    this.salidaExpediente.set(exp);
    this.salidaIntegrante.set(exp.integrantes[0]?.nombre || exp.familia);
  }

  confirmarSalidaManual(): void {
    const exp = this.salidaExpediente();
    if (!exp) return;
    this.expService.registrarSalida(
      exp.id,
      exp.medicoAsignado,
      exp.nucleo,
      this.salidaIntegrante()
    );
    this.salidaExpediente.set(null);
  }
}
