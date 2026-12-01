import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PartidosService } from '../services/partidos.service';
import { Partido } from '../models/futbol.models';

@Component({
  selector: 'app-partidos',
  templateUrl: './partidos.page.html',
  styleUrls: ['./partidos.page.scss'],
  standalone: false,
})
export class PartidosPage implements OnInit {
  private readonly colores = ['#3880ff', '#3dc2ff', '#5260ff', '#2dd36f', '#ffc409', '#eb445a', '#92949c'];

  partidos: Partido[] = [];
  cargando = true;
  error: string | null = null;
  filtroEstado = 'todos';
  busqueda = '';

  constructor(
    private readonly partidosService: PartidosService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.recargarPartidos();
  }

  recargarPartidos(event?: any): void {
    this.cargando = true;
    this.error = null;

    this.partidosService.getPartidos().subscribe({
      next: (data) => {
        this.partidos = data;
        this.cargando = false;
        this.cdr.detectChanges();
        if (event) {
          event.target.complete();
        }
      },
      error: () => {
        this.error =
          'No se pudieron cargar los partidos. Verificá tu conexión e intentá de nuevo.';
        this.cargando = false;
        this.cdr.detectChanges();
        if (event) {
          event.target.complete();
        }
      }
    });
  }

  filtrarPorEstado(event: any): void {
    this.filtroEstado = event.detail.value;
  }

  filtrarPorTexto(event: any): void {
    this.busqueda = event.detail.value ?? '';
  }

  get partidosFiltrados(): Partido[] {
    const texto = this.busqueda.trim().toLowerCase();
    return this.partidos.filter((partido) => {
      const coincideEstado =
        this.filtroEstado === 'todos' || partido.estado === this.filtroEstado;
      const coincideTexto =
        !texto ||
        partido.local.toLowerCase().includes(texto) ||
        partido.visitante.toLowerCase().includes(texto);
      return coincideEstado && coincideTexto;
    });
  }

  textoEstado(partido: Partido): string {
    switch (partido.estado) {
      case 'en_vivo':
        return `EN VIVO · ${partido.minuto}`;
      case 'finalizado':
        return 'FINALIZADO';
      default:
        return `PRÓXIMO · ${partido.fecha}`;
    }
  }

  colorEstado(estado: string): string {
    switch (estado) {
      case 'en_vivo':
        return 'danger';
      case 'finalizado':
        return 'medium';
      default:
        return 'primary';
    }
  }

  iniciales(nombre: string): string {
    return nombre
      .split(' ')
      .slice(0, 2)
      .map((palabra) => palabra.charAt(0))
      .join('')
      .toUpperCase();
  }

  quitarEscudo(partido: Partido, lado: 'local' | 'visitante'): void {
    if (lado === 'local') {
      partido.escudo_local = undefined;
    } else {
      partido.escudo_visitante = undefined;
    }
  }

  colorEquipo(nombre: string): string {
    let suma = 0;
    for (let i = 0; i < nombre.length; i++) {
      suma += nombre.charCodeAt(i);
    }
    return this.colores[suma % this.colores.length];
  }
}
