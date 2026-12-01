import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { GoleadoresService } from '../services/goleadores.service';
import { Goleador } from '../models/futbol.models';

@Component({
  selector: 'app-goleadores',
  templateUrl: './goleadores.page.html',
  styleUrls: ['./goleadores.page.scss'],
  standalone: false,
})
export class GoleadoresPage implements OnInit {
  private readonly colores = ['#3880ff', '#3dc2ff', '#5260ff', '#2dd36f', '#ffc409', '#eb445a', '#92949c'];

  goleadores: Goleador[] = [];
  cargando = true;
  error: string | null = null;
  criterio: 'goles' | 'asistencias' = 'goles';
  toastOpen = false;
  toastMessage = '';

  constructor(
    private readonly goleadoresService: GoleadoresService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.recargarGoleadores();
  }

  recargarGoleadores(event?: any): void {
    this.cargando = true;
    this.error = null;

    this.goleadoresService.getGoleadores().subscribe({
      next: (data) => {
        this.goleadores = data;
        this.cargando = false;
        this.cdr.detectChanges();
        if (event) {
          event.target.complete();
        }
      },
      error: () => {
        this.error =
          'No se pudo cargar la tabla de goleadores. Verificá tu conexión e intentá de nuevo.';
        this.cargando = false;
        this.cdr.detectChanges();
        if (event) {
          event.target.complete();
        }
      }
    });
  }

  cambiarCriterio(event: any): void {
    this.criterio = event.detail.value;
  }

  get goleadoresOrdenados(): Goleador[] {
    return [...this.goleadores].sort((a, b) =>
      this.criterio === 'goles' ? b.goles - a.goles : b.asistencias - a.asistencias
    );
  }

  votar(jugador: Goleador): void {
    this.toastMessage = `¡Votaste por ${jugador.nombre} como jugador de la fecha!`;
    this.toastOpen = true;
  }

  iniciales(nombre: string): string {
    return nombre
      .split(' ')
      .slice(0, 2)
      .map((palabra) => palabra.charAt(0))
      .join('')
      .toUpperCase();
  }

  colorEquipo(nombre: string): string {
    let suma = 0;
    for (let i = 0; i < nombre.length; i++) {
      suma += nombre.charCodeAt(i);
    }
    return this.colores[suma % this.colores.length];
  }
}
