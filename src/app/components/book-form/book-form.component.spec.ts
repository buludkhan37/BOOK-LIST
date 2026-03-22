import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { BookFormComponent } from './book-form.component';
import { Author } from '../../models/author.model';

describe('BookFormComponent', () => {
  let component: BookFormComponent;
  let fixture: ComponentFixture<BookFormComponent>;
  let httpMock: HttpTestingController;

  const mockAuthors: Author[] = [
    { id: 1, name: 'Лев Толстой' },
    { id: 2, name: 'Фёдор Достоевский' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookFormComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([{ path: 'books', component: BookFormComponent }]),
      ],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(BookFormComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => httpMock.verify());

  it('should create', () => {
    fixture.detectChanges();
    httpMock.expectOne('/authors').flush(mockAuthors);
    expect(component).toBeTruthy();
  });

  it('should show "Новая книга" header in create mode', async () => {
    fixture.detectChanges();
    httpMock.expectOne('/authors').flush(mockAuthors);
    await fixture.whenStable();
    fixture.detectChanges();
    expect(component.isNew()).toBe(true);
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Новая книга');
  });

  it('should have invalid form when fields are empty', () => {
    fixture.detectChanges();
    httpMock.expectOne('/authors').flush(mockAuthors);
    expect(component.form.invalid).toBe(true);
  });

  it('should have valid form when all required fields are filled', () => {
    fixture.detectChanges();
    httpMock.expectOne('/authors').flush(mockAuthors);
    component.form.patchValue({
      title: 'Тестовая книга',
      authorId: 1,
      pages: 100,
      language: 'Русский',
      genre: 'Роман',
    });
    expect(component.form.valid).toBe(true);
  });

  it('should send POST request on create', async () => {
    fixture.detectChanges();
    httpMock.expectOne('/authors').flush(mockAuthors);
    await fixture.whenStable();
    fixture.detectChanges();

    component.form.patchValue({
      title: 'Тестовая книга',
      authorId: 1,
      description: '',
      pages: 100,
      language: 'Русский',
      genre: 'Роман',
    });
    component.onSubmit();

    const req = httpMock.expectOne('/books');
    expect(req.request.method).toBe('POST');
    expect(req.request.body.title).toBe('Тестовая книга');
    expect(req.request.body.authorName).toBe('Лев Толстой');
    req.flush({ id: 1, ...req.request.body });
  });
});
