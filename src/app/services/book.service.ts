import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book } from '../models/book.model';

@Injectable({ providedIn: 'root' })
export class BookService {
  private http = inject(HttpClient);

  create(book: Omit<Book, 'id'>): Observable<Book> {
    return this.http.post<Book>('/books', book);
  }

  update(id: number, book: Book): Observable<Book> {
    return this.http.put<Book>(`/books/${id}`, book);
  }
}
