import { Component, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { httpResource } from '@angular/common/http';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { debounceTime } from 'rxjs';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputGroup } from 'primeng/inputgroup';
import { InputGroupAddon } from 'primeng/inputgroupaddon';
import { Book } from '../../models/book.model';
import { Author } from '../../models/author.model';
import { BookFilter } from '../../models/book.model';

@Component({
  selector: 'app-book-list',
  imports: [
    FormsModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    MultiSelectModule,
    SelectModule,
    InputNumberModule,
    InputGroup,
    InputGroupAddon,
  ],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss',
})
export class BookListComponent {
  private router = inject(Router);

  search = signal('');
  selectedAuthorIds = signal<number[]>([]);
  selectedLanguages = signal<string[]>([]);
  pagesFrom = signal<number | undefined>(undefined);
  pagesTo = signal<number | undefined>(undefined);
  selectedGenre = signal<string | undefined>(undefined);

  private debouncedSearch = toSignal(toObservable(this.search).pipe(debounceTime(300)), {
    initialValue: '',
  });

  languageOptions = [
    { label: 'Русский', value: 'Русский' },
    { label: 'English', value: 'English' },
    { label: 'Deutsch', value: 'Deutsch' },
    { label: 'Français', value: 'Français' },
    { label: 'Español', value: 'Español' },
  ];

  genreOptions = [
    { label: 'Роман', value: 'Роман' },
    { label: 'Фантастика', value: 'Фантастика' },
    { label: 'Детектив', value: 'Детектив' },
    { label: 'Научная литература', value: 'Научная литература' },
    { label: 'Поэзия', value: 'Поэзия' },
    { label: 'Биография', value: 'Биография' },
    { label: 'История', value: 'История' },
  ];

  authorsResource = httpResource<Author[]>(() => '/authors', { defaultValue: [] });

  booksResource = httpResource<Book[]>(
    () => {
      const params: Record<string, string | string[]> = {};

      const q = this.debouncedSearch();
      if (q) params['q'] = q;

      const authorIds = this.selectedAuthorIds();
      if (authorIds.length) params['authorId'] = authorIds.map(String);

      const languages = this.selectedLanguages();
      if (languages.length) params['language'] = languages;

      const from = this.pagesFrom();
      if (from != null) params['pages_gte'] = String(from);

      const to = this.pagesTo();
      if (to != null) params['pages_lte'] = String(to);

      const genre = this.selectedGenre();
      if (genre) params['genre'] = genre;

      return { url: '/books', params };
    },
    { defaultValue: [] },
  );

  books = computed(() => this.booksResource.value());
  authors = computed(() => this.authorsResource.value());
  loading = computed(() => this.booksResource.isLoading());

  onRowSelect(event: { data?: Book | Book[] }): void {
    const book = Array.isArray(event.data) ? event.data[0] : event.data;
    if (book?.id) {
      this.router.navigate(['/books', book.id]);
    }
  }

  createBook(): void {
    this.router.navigate(['/books/new']);
  }
}
