import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { FilaTabla } from '../models/futbol.models';

@Injectable({
  providedIn: 'root'
})
export class TablaService {
  private readonly baseUrl = environment.apiUrl;

  constructor(private readonly http: HttpClient) {}

  getTabla(): Observable<FilaTabla[]> {
    return this.http.get<FilaTabla[]>(`${this.baseUrl}/posiciones.json`);
  }
}
