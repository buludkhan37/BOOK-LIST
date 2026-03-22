import { Component, inject, signal, computed, DestroyRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { httpResource } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';
import { Author } from '../../models/author.model';
import { AuthorService } from '../../services/author.service';

type DialogState = {
  visible: boolean;
  name: string;
  author: Author | null;
};

const DIALOG_CLOSED: DialogState = { visible: false, name: '', author: null };

@Component({
  selector: 'app-author-list',
  imports: [
    FormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    ConfirmDialogModule,
  ],
  providers: [ConfirmationService],
  templateUrl: './author-list.component.html',
  styleUrl: './author-list.component.scss',
})
export class AuthorListComponent {
  private authorService = inject(AuthorService);
  private confirmationService = inject(ConfirmationService);
  private destroyRef = inject(DestroyRef);

  authorsResource = httpResource<Author[]>(() => '/authors', { defaultValue: [] });
  authors = computed(() => this.authorsResource.value());
  loading = computed(() => this.authorsResource.isLoading());

  dialog = signal<DialogState>(DIALOG_CLOSED);
  dialogTitle = computed(() => (this.dialog().author ? 'Редактировать автора' : 'Новый автор'));
  canSave = computed(() => this.dialog().name.trim().length > 0);
  saving = signal(false);

  openDialog(): void {
    this.dialog.set({ visible: true, name: '', author: null });
  }

  editAuthor(author: Author): void {
    this.dialog.set({ visible: true, name: author.name, author });
  }

  closeDialog(): void {
    this.dialog.set(DIALOG_CLOSED);
  }

  updateName(name: string): void {
    this.dialog.update((d) => ({ ...d, name }));
  }

  saveAuthor(): void {
    const { name: rawName, author } = this.dialog();
    const name = rawName.trim();
    if (!name) return;

    this.saving.set(true);

    const req$ = author
      ? this.authorService.update({ ...author, name })
      : this.authorService.create(name);

    req$
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.saving.set(false)),
      )
      .subscribe({
        next: () => {
          this.closeDialog();
          this.authorsResource.reload();
        },
        error: (err) => console.error('Failed to save author:', err),
      });
  }

  deleteAuthor(author: Author): void {
    this.confirmationService.confirm({
      message: `Удалить автора "${author.name}"?`,
      header: 'Подтверждение',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Да',
      rejectLabel: 'Нет',
      accept: () => {
        this.authorService
          .delete(author.id!)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: () => this.authorsResource.reload(),
            error: (err) => console.error('Failed to delete author:', err),
          });
      },
    });
  }
}
