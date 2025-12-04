/*
    tecnico.service.ts
    Serviço responsável por operações CRUD do recurso 'Tecnico'.
    - Encapsula chamadas HTTP ao backend para facilitar uso nos componentes.
*/
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { Tecnico } from '../models/tecnico';

@Injectable({
    providedIn: 'root'
})
export class TecnicoService {

    constructor(private http: HttpClient) { }

    // Obtém um técnico pelo ID
    findById(id: any): Observable<Tecnico> {
        return this.http.get<Tecnico>(`${API_CONFIG.baseUrl}/tecnicos/${id}`);
    }

    // Lista todos os técnicos
    findAll(): Observable<Tecnico[]> {
        return this.http.get<Tecnico[]>(`${API_CONFIG.baseUrl}/tecnicos`);
    }

    // Cria um novo técnico
    create(tecnico: Tecnico): Observable<Tecnico> {
        return this.http.post<Tecnico>(`${API_CONFIG.baseUrl}/tecnicos`, tecnico);
    }

    // Atualiza um técnico existente
    update(tecnico: Tecnico): Observable<Tecnico> {
        return this.http.put<Tecnico>(`${API_CONFIG.baseUrl}/tecnicos/${tecnico.id}`, tecnico);
    }

    // Remove um técnico pelo ID
    delete(id: any): Observable<Tecnico> {
        return this.http.delete<Tecnico>(`${API_CONFIG.baseUrl}/tecnicos/${id}`);
    }
}