import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { Equipo, Futbol, POSICIONES, nombreCompleto } from '../futbol';
import { LigaService } from '../liga.service';
import { reducirFoto } from './foto';

const entero = (max: number) => [Validators.min(0), Validators.max(max), Validators.pattern(/^\d*$/)];

@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.scss'],
})
export class FormularioComponent implements OnInit {
  @Input() jugador?: Futbol;
  @Input() equipoInicial = '';

  readonly posiciones = POSICIONES;
  equipos: Equipo[] = [];
  imagen?: string;
  errorFoto = '';
  errorGuardar = '';
  enviado = false;
  guardando = false;
  arrastrando = false;

  readonly form = this.fb.group({
    nombre: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(40)]],
    apellido: ['', Validators.maxLength(40)],
    equipo: ['', Validators.required],
    posicion: ['', Validators.required],
    nacionalidad: ['', Validators.maxLength(40)],
    edad: [null as number | null, [Validators.min(15), Validators.max(50), Validators.pattern(/^\d*$/)]],
    dorsal: [null as number | null, [Validators.min(1), Validators.max(99), Validators.pattern(/^\d*$/)]],
    goles: [0 as number | null, entero(99)],
    asistencias: [0 as number | null, entero(99)],
  });

  constructor(private fb: FormBuilder, private modal: ModalController, private liga: LigaService) {}

  ngOnInit() {
    this.equipos = this.liga.actual?.equipos ?? [];
    this.form.patchValue(this.jugador ?? { equipo: this.equipoInicial });
    this.imagen = this.jugador?.imagen;
  }

  get equipo() { return this.equipos.find(e => e.id === this.form.value.equipo) ?? this.equipos[0]; }
  get nacionalidades() {
    return [...new Set(this.liga.actual?.jugadores.map(j => j.nacionalidad).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));
  }
  /** Vista previa del cromo mientras se escribe */
  get previa(): Futbol {
    const v = this.form.value;
    return {
      id: '', nombre: v.nombre || 'Nombre', apellido: v.apellido ?? '', equipo: v.equipo ?? '',
      posicion: (v.posicion || 'Delantero') as Futbol['posicion'], nacionalidad: v.nacionalidad ?? '', edad: v.edad ?? null,
      dorsal: v.dorsal, goles: v.goles ?? 0, asistencias: v.asistencias ?? 0, imagen: this.imagen,
    };
  }

  mal(campo: string) {
    const c = this.form.get(campo)!;
    return c.invalid && (c.touched || this.enviado);
  }

  soltar(e: DragEvent) {
    e.preventDefault();
    this.arrastrando = false;
    this.leer(e.dataTransfer?.files[0]);
  }
  elegir(e: Event) {
    const input = e.target as HTMLInputElement;
    this.leer(input.files?.[0]);
    input.value = '';
  }
  private async leer(archivo?: File) {
    if (!archivo) { return; }
    this.errorFoto = '';
    try { this.imagen = await reducirFoto(archivo); }
    catch { this.errorFoto = 'No se ha podido leer esa imagen. Prueba con un JPG, PNG o WebP.'; }
  }

  cerrar() { this.modal.dismiss(); }

  async guardar() {
    if (this.guardando) { return; }
    this.enviado = true;
    this.errorGuardar = '';
    if (this.form.invalid) {
      setTimeout(() => (document.querySelector('app-formulario [aria-invalid="true"]') as HTMLElement)?.focus());
      return;
    }
    const v = this.form.getRawValue();
    const j: Futbol = {
      ...this.jugador, id: this.jugador?.id ?? '',
      nombre: v.nombre!.trim(), apellido: (v.apellido ?? '').trim(), equipo: v.equipo!,
      posicion: v.posicion as Futbol['posicion'], nacionalidad: (v.nacionalidad ?? '').trim(),
      edad: v.edad, dorsal: v.dorsal, goles: v.goles ?? 0, asistencias: v.asistencias ?? 0, imagen: this.imagen,
    };
    j.id ||= this.liga.nuevoId(j);
    this.guardando = true;
    try { await this.liga.guardar(j); }
    catch {
      this.errorGuardar = 'No se ha podido guardar en Firebase. Comprueba la conexión e inténtalo de nuevo.';
      return;
    } finally { this.guardando = false; }
    this.modal.dismiss(nombreCompleto(j), 'guardado');
  }
}
