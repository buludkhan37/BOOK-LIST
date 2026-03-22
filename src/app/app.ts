import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { Menubar } from 'primeng/menubar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menubar],
  template: `
    <p-menubar [model]="menuItems">
      <ng-template #start>
        <span class="app-logo">Список книг</span>
      </ng-template>
    </p-menubar>
    <div class="container">
      <router-outlet />
    </div>
  `,
  styles: `
    .app-logo {
      font-size: 1.25rem;
      font-weight: 700;
      margin-right: 1.5rem;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1.5rem;
    }
  `,
})
export class App {
  menuItems: MenuItem[] = [
    { label: 'Книги', icon: 'pi pi-book', routerLink: '/books' },
    { label: 'Авторы', icon: 'pi pi-users', routerLink: '/authors' },
  ];
}
