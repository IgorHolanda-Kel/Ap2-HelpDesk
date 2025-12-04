/*
    chamado.service.ts
    Serviço responsável por operações CRUD do recurso 'Chamado'.
    - Encapsula requisições HTTP ao backend para chamadas relacionadas a chamados.
*/
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { Chamado } from '../models/chamado';

@Injectable({
    providedIn: 'root'
})
export class ChamadoService {

    constructor(private http: HttpClient) { }

    // Obtém um chamado pelo ID
    findById(id: any): Observable<Chamado> {
        return this.http.get<Chamado>(`${API_CONFIG.baseUrl}/chamados/${id}`);
    }

    // Lista todos os chamados
    findAll(): Observable<Chamado[]> {
        return this.http.get<Chamado[]>(`${API_CONFIG.baseUrl}/chamados`);
    }

    // Cria um novo chamado
    create(chamado: Chamado): Observable<Chamado> {
        return this.http.post<Chamado>(`${API_CONFIG.baseUrl}/chamados`, chamado);
    }

    // Atualiza um chamado existente
    update(chamado: Chamado): Observable<Chamado> {
        return this.http.put<Chamado>(`${API_CONFIG.baseUrl}/chamados/${chamado.id}`, chamado);
    }

    // Remove um chamado pelo ID
    delete(id: any): Observable<void> {
        return this.http.delete<void>(`${API_CONFIG.baseUrl}/chamados/${id}`);
    }
}