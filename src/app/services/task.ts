import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../models/task';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos';

  constructor (private http: HttpClient){}

  //GET - Obtener todas
  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

  // GET - Obtener por ID
  getTaskById(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.apiUrl}/${id}`);
  }
  
  //POST - Crear nueva
  createTask(task:Task): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task);
  }

  //PUT - Actualizar
  updateTask(id: number, task: Task ): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/${id}`, task);
  }

  //DELETE - Eliminar
  deleteTask(id: number):Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
/*
Patrón CRUD para memorizar:
GET    → http.get<T>(url)           → Leer
POST   → http.post<T>(url, data)    → Crear
PUT    → http.put<T>(url, data)     → Actualizar
DELETE → http.delete<void>(url)     → Eliminar
*/
