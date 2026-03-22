import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { BookListComponent } from './book-list.component';
import { Book } from '../../models/book.model';
import { Author } from '../../models/author.model';

describe('BookListComponent', () => {
  let component: BookListComponent;
  let fixture: ComponentFixture<BookListComponent>;
  let httpMock: HttpTestingController;

  const mockAuthors: Author[] = [
    { id: 1, name: 'Лев Толстой' },
    { id: 2, name: 'Фёдор Достоевский' },
  ];

  const mockBooks: Book[] = [
    {
      id: 1,
      title: 'Война и мир',
      authorId: 1,
      authorName: 'Лев Толстой',
      description: 'Роман-эпопея',
      pages: 1225,
      language: 'Русский',
      genre: 'Роман',
    },
    {
      id: 2,
      title: 'Преступление и наказание',
      authorId: 2,
      authorName: 'Фёдор Достоевский',
      description: 'Психологический роман',
      pages: 671,
      language: 'Русский',
      genre: 'Роман',
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookListComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(BookListComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => httpMock.verify());

  function flushInit(): void {
    httpMock.expectOne('/authors').flush(mockAuthors);
    httpMock.expectOne('/books').flush(mockBooks);
  }

  it('should create', () => {
    fixture.detectChanges();
    flushInit();
    expect(component).toBeTruthy();
  });

  it('should load books and authors via httpResource', async () => {
    fixture.detectChanges();
    flushInit();
    await fixture.whenStable();
    expect(component.books().length).toBe(2);
    expect(component.authors().length).toBe(2);
  });

  it('should render books in the table', async () => {
    fixture.detectChanges();
    flushInit();
    await fixture.whenStable();
    fixture.detectChanges();
    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain('Война и мир');
  });

  it('should refetch books when filter signal changes', async () => {
    fixture.detectChanges();
    flushInit();
    await fixture.whenStable();

    component.selectedGenre.set('Роман');
    fixture.detectChanges();

    const req = httpMock.expectOne((r) => r.url === '/books' && r.params.get('genre') === 'Роман');
    expect(req.request.method).toBe('GET');
    req.flush(mockBooks);
  });
});
