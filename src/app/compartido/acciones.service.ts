import { Injectable } from '@angular/core';
import { AlertController, ModalController, ToastController } from '@ionic/angular';
import { Futbol, nombreCompleto } from '../futbol';
import { LigaService } from '../liga.service';
import { FormularioComponent } from './formulario.component';

const SIN_GUARDAR = 'No se ha podido guardar en Firebase. Inténtalo de nuevo.';

/** Añadir, editar, borrar y restablecer, con sus avisos. */
@Injectable({ providedIn: 'root' })
export class AccionesService {
  private ultimo?: HTMLIonToastElement;

  constructor(private modal: ModalController, private toast: ToastController,
              private alerta: AlertController, private liga: LigaService) {}

  async formulario(jugador?: Futbol, equipoInicial = '') {
    const m = await this.modal.create({
      component: FormularioComponent, componentProps: { jugador, equipoInicial }, cssClass: 'modal-formulario',
    });
    await m.present();
    const { data, role } = await m.onDidDismiss();
    if (role === 'guardado') { this.avisar(jugador ? `Cambios de ${data} guardados en Firebase` : `${data} guardado en Firebase`); }
  }

  async borrar(j: Futbol): Promise<boolean> {
    const ok = await this.confirmar(`¿Borrar a ${nombreCompleto(j)}?`, 'Podrás deshacerlo justo después.', 'Borrar');
    if (!ok) { return false; }
    try {
      const deshacer = await this.liga.borrar(j.id);
      this.avisar(`Has borrado a ${nombreCompleto(j)}`, {
        text: 'Deshacer',
        handler: () => { deshacer().catch(() => this.avisar(SIN_GUARDAR)); },
      });
      return true;
    } catch {
      this.avisar(SIN_GUARDAR);
      return false;
    }
  }

  async restablecer() {
    if (await this.confirmar('¿Restablecer el álbum?', 'Se perderán los futbolistas, fotos y cambios que has guardado.', 'Restablecer')) {
      try {
        await this.liga.restablecer();
        this.avisar('Álbum restablecido');
      } catch { this.avisar(SIN_GUARDAR); }
    }
  }

  private async confirmar(header: string, message: string, text: string) {
    const a = await this.alerta.create({
      header, message, buttons: [{ text: 'Cancelar', role: 'cancel' }, { text, role: 'confirm' }],
    });
    await a.present();
    return (await a.onDidDismiss()).role === 'confirm';
  }

  private async avisar(message: string, boton?: { text: string; handler: () => void }) {
    await this.ultimo?.dismiss();
    const t = this.ultimo = await this.toast.create({
      message, duration: boton ? 6000 : 2500, position: 'bottom', cssClass: 'aviso', buttons: boton ? [boton] : [],
    });
    await t.present();
  }
}
