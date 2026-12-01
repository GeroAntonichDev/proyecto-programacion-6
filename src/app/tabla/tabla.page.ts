import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TablaService } from '../services/tabla.service';
import { FilaTabla } from '../models/futbol.models';

@Component({
  selector: 'app-tabla',
  templateUrl: './tabla.page.html',
  styleUrls: ['./tabla.page.scss'],
  standalone: false,
})
export class TablaPage implements OnInit {
  private readonly colores = ['#3880ff', '#3dc2ff', '#5260ff', '#2dd36f', '#ffc409', '#eb445a', '#92949c'];

  posiciones: FilaTabla[] = [];
  cargando = true;
  error: string | null = null;
  busqueda = '';

  constructor(
    private readonly tablaService: TablaService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.recargarTabla();
  }

  recargarTabla(event?: any): void {
    this.cargando = true;
    this.error = null;

    this.tablaService.getTabla().subscribe({
      next: (data) => {
        this.posiciones = data;
        this.cargando = false;
        this.cdr.detectChanges();
        if (event) {
          event.target.complete();
        }
      },
      error: () => {
        this.error =
          'No se pudo cargar la tabla de posiciones. Verificá tu conexión e intentá de nuevo.';
        this.cargando = false;
        this.cdr.detectChanges();
        if (event) {
          event.target.complete();
        }
      }
    });
  }

  filtrarPorTexto(event: any): void {
    this.busqueda = event.detail.value ?? '';
  }

  get tablaFiltrada(): FilaTabla[] {
    const texto = this.busqueda.trim().toLowerCase();
    if (!texto) {
      return this.posiciones;
    }
    return this.posiciones.filter((fila) => fila.equipo.toLowerCase().includes(texto));
  }

  iniciales(nombre: string): string {
    return nombre
      .split(' ')
      .slice(0, 2)
      .map((palabra) => palabra.charAt(0))
      .join('')
      .toUpperCase();
  }

  quitarEscudo(fila: FilaTabla): void {
    fila.escudo = undefined;
  }

  colorEquipo(nombre: string): string {
    let suma = 0;
    for (let i = 0; i < nombre.length; i++) {
      suma += nombre.charCodeAt(i);
    }
    return this.colores[suma % this.colores.length];
  }

  colorPuesto(posicion: number): string {
    if (posicion <= 4) {
      return 'success';
    }
    if (posicion <= 6) {
      return 'warning';
    }
    return 'medium';
  }
}
