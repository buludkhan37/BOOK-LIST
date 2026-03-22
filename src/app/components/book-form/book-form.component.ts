import { Component, inject, signal, effect, input, computed, DestroyRef } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { httpResource } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { InputNumberModule } from 'primeng/inputnumber';
import { SelectModule } from 'primeng/select';
import { CardModule } from 'primeng/card';
import { Book } from '../../models/book.model';
import { Author } from '../../models/author.model';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-form',
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    TextareaModule,
    InputNumberModule,
    SelectModule,
    CardModule,
  ],
  templateUrl: './book-form.component.html',
  styleUrl: './book-form.component.scss',
})
export class BookFormComponent {
  private fb = inject(FormBuilder);
  private bookService = inject(BookService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  id = input<string>();
  isNew = computed(() => !this.id());
  saving = signal(false);

  authorsResource = httpResource<Author[]>(() => '/authors', { defaultValue: [] });
  authors = computed(() => this.authorsResource.value());

  bookResource = httpResource<Book>(() => {
    const bookId = this.id();
    return bookId ? `/books/${bookId}` : undefined;
  });

  languageOptions = [
    { label: 'Русский', value: 'Русский' },
    { label: 'English', value: 'English' },
    { label: 'Deutsch', value: 'Deutsch' },
    { label: 'Français', value: 'Français' },
    { label: 'Español', value: 'Español' },
  ];

  form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    authorId: [null as number | null, Validators.required],
    description: [''],
    pages: [null as number | null, [Validators.required, Validators.min(1)]],
    language: ['', Validators.required],
    genre: ['', Validators.required],
  });

  constructor() {
    effect(() => {
      const book = this.bookResource.value();
      if (book) {
        this.form.patchValue({
          title: book.title,
          authorId: book.authorId,
          description: book.description,
          pages: book.pages,
          language: book.language,
          genre: book.genre,
        });
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    const author = this.authors().find((a) => a.id === v.authorId);
    const book: Book = {
      title: v.title,
      authorId: v.authorId!,
      authorName: author?.name ?? '',
      description: v.description,
      pages: v.pages!,
      language: v.language,
      genre: v.genre,
    };

    this.saving.set(true);

    const bookId = this.id();
    const req$ = bookId
      ? this.bookService.update(Number(bookId), { ...book, id: Number(bookId) })
      : this.bookService.create(book);

    req$
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.saving.set(false)),
      )
      .subscribe({
        next: () => this.router.navigate(['/books']),
        error: (err) => console.error('Failed to save book:', err),
      });
  }

  goBack(): void {
    this.router.navigate(['/books']);
  }
}
