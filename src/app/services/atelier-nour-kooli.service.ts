import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AtelierNourKooli } from '../models/atelier-nour-kooli';

@Injectable({
  providedIn: 'root'
})
export class AtelierNourKooliService {

  private apiUrl = 'http://localhost:3000/ateliers'; 

  constructor(private http: HttpClient) {}

  // GET all
  getAllAteliers(): Observable<AtelierNourKooli[]> {
    return this.http.get<AtelierNourKooli[]>(this.apiUrl);
  }

  // GET by id
  getAtelierById(id: number): Observable<AtelierNourKooli> {
    return this.http.get<AtelierNourKooli>(`${this.apiUrl}/${id}`);
  }

  // POST
  createAtelier(atelier: AtelierNourKooli): Observable<AtelierNourKooli> {
    return this.http.post<AtelierNourKooli>(this.apiUrl, atelier);
  }

  // PUT
  updateAtelier(id: number, atelier: AtelierNourKooli): Observable<AtelierNourKooli> {
    return this.http.put<AtelierNourKooli>(`${this.apiUrl}/${id}`, atelier);
  }

  // DELETE
  deleteAtelier(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
