import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Author } from '../models/author.model';

@Injectable({ providedIn: 'root' })
export class AuthorService {
  private http = inject(HttpClient);

  create(name: string): Observable<Author> {
    return this.http.post<Author>('/authors', { name });
  }

  update(author: Author): Observable<Author> {
    return this.http.put<Author>(`/authors/${author.id}`, author);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`/authors/${id}`);
  }
}
