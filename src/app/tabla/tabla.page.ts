import { Component, OnInit } from '@angular/core';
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
  isLoading = true;
  errorMessage: string | null = null;
  busqueda = '';

  constructor(private readonly tablaService: TablaService) {}

  ngOnInit(): void {
    this.cargarPosiciones();
  }

  cargarPosiciones(event?: any): void {
    this.isLoading = true;
    this.errorMessage = null;

    this.tablaService.getTabla().subscribe({
      next: (data) => {
        this.posiciones = data;
        this.isLoading = false;
        if (event) {
          event.target.complete();
        }
      },
      error: () => {
        this.errorMessage =
          'No se pudo cargar la tabla de posiciones. Verificá tu conexión e intentá de nuevo.';
        this.isLoading = false;
        if (event) {
          event.target.complete();
        }
      }
    });
  }

  onBusqueda(event: any): void {
    this.busqueda = event.detail.value ?? '';
  }

  get posicionesFiltradas(): FilaTabla[] {
    const texto = this.busqueda.trim().toLowerCase();
    if (!texto) {
      return this.posiciones;
    }
    return this.posiciones.filter((fila) => fila.equipo.toLowerCase().includes(texto));
  }

  getInitials(nombre: string): string {
    return nombre
      .split(' ')
      .slice(0, 2)
      .map((palabra) => palabra.charAt(0))
      .join('')
      .toUpperCase();
  }

  getColor(nombre: string): string {
    let suma = 0;
    for (let i = 0; i < nombre.length; i++) {
      suma += nombre.charCodeAt(i);
    }
    return this.colores[suma % this.colores.length];
  }

  colorPosicion(posicion: number): string {
    if (posicion <= 4) {
      return 'success';
    }
    if (posicion <= 6) {
      return 'warning';
    }
    return 'medium';
  }
}
