import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { BookService } from './book.service';

describe('BookService', () => {
  let service: BookService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(BookService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should send POST to /books on create', () => {
    const newBook = {
      title: 'Тестовая книга',
      authorId: 1,
      authorName: 'Лев Толстой',
      description: 'Описание',
      pages: 200,
      language: 'Русский',
      genre: 'Роман',
    };

    service.create(newBook).subscribe((result) => {
      expect(result.id).toBe(10);
      expect(result.title).toBe('Тестовая книга');
    });

    const req = httpMock.expectOne('/books');
    expect(req.request.method).toBe('POST');
    expect(req.request.body.title).toBe('Тестовая книга');
    expect(req.request.body.authorId).toBe(1);
    req.flush({ id: 10, ...newBook });
  });

  it('should send PUT to /books/:id on update', () => {
    const book = {
      id: 5,
      title: 'Обновлённая книга',
      authorId: 2,
      authorName: 'Фёдор Достоевский',
      description: '',
      pages: 300,
      language: 'Русский',
      genre: 'Детектив',
    };

    service.update(5, book).subscribe((result) => {
      expect(result.title).toBe('Обновлённая книга');
    });

    const req = httpMock.expectOne('/books/5');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body.id).toBe(5);
    req.flush(book);
  });
});
