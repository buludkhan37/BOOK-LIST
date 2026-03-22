import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { AuthorService } from './author.service';

describe('AuthorService', () => {
  let service: AuthorService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AuthorService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should send POST to /authors on create', () => {
    service.create('Новый автор').subscribe((result) => {
      expect(result.id).toBe(10);
      expect(result.name).toBe('Новый автор');
    });

    const req = httpMock.expectOne('/authors');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ name: 'Новый автор' });
    req.flush({ id: 10, name: 'Новый автор' });
  });

  it('should send PUT to /authors/:id on update', () => {
    const author = { id: 3, name: 'Обновлённый автор' };

    service.update(author).subscribe((result) => {
      expect(result.name).toBe('Обновлённый автор');
    });

    const req = httpMock.expectOne('/authors/3');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(author);
    req.flush(author);
  });

  it('should send DELETE to /authors/:id on delete', () => {
    service.delete(7).subscribe();

    const req = httpMock.expectOne('/authors/7');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
