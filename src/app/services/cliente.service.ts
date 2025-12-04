/*
  cliente.service.ts
  Serviço que encapsula operações CRUD para o recurso 'Cliente'.
  Documentação e comentários em pt-BR para auxiliar manutenção.
*/
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { Cliente } from '../models/cliente';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  private baseUrl: string = API_CONFIG.baseUrl + '/clientes'; 

  constructor(private http: HttpClient) { }

  /**
   * Busca um cliente por ID.
   * @param id ID do cliente.
   * @returns Observable<Cliente>
   */
  findById(id: any): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.baseUrl}/${id}`);
  }

  /**
   * Método para cadastrar um novo cliente.
   */
  create(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.baseUrl, cliente);
  }

  /**
   * Método para atualizar um cliente existente.
   * Usará o método PUT do HTTP.
   * @param cliente Objeto Cliente com os dados atualizados.
   * @returns Observable<Cliente>
   */
  update(cliente: Cliente): Observable<Cliente> {
    return this.http.put<Cliente>(`${this.baseUrl}/${cliente.id}`, cliente);
  }

  /**
   * Método para buscar todos os clientes.
   */
  findAll(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.baseUrl);
  }
  
  /**
   * Método para excluir um cliente pelo ID.
   * Usará o método DELETE do HTTP.
   * @param id ID do cliente a ser excluído.
   * @returns Observable<void>
   */
  delete(id: any): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}