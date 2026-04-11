import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { UserService } from '../../core/services/user.service';
import { UserDialogComponent } from './user-dialog.component';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatTableModule, MatButtonModule,
    MatIconModule, MatInputModule, MatFormFieldModule, MatCardModule,
    MatSnackBarModule, MatDialogModule, MatTooltipModule
  ],
  template: `
    <div class="module-container">
      <div class="module-header">
        <h2><mat-icon>manage_accounts</mat-icon> Usuarios</h2>
        <button mat-raised-button color="primary" (click)="openForm()">
          <mat-icon>add</mat-icon> Nuevo usuario
        </button>
      </div>
      <mat-card>
        <mat-card-content>
          <div class="search-bar">
            <mat-form-field appearance="outline">
              <mat-label>Buscar por nombre o email</mat-label>
              <input matInput [(ngModel)]="searchValue" (input)="loadUsers()">
              <mat-icon matSuffix>search</mat-icon>
            </mat-form-field>
          </div>
          <table mat-table [dataSource]="users" class="full-width">
            <ng-container matColumnDef="nombre">
              <th mat-header-cell *matHeaderCellDef>Nombre</th>
              <td mat-cell *matCellDef="let u">{{ u.nombre }}</td>
            </ng-container>
            <ng-container matColumnDef="email">
              <th mat-header-cell *matHeaderCellDef>Email</th>
              <td mat-cell *matCellDef="let u">{{ u.email }}</td>
            </ng-container>
            <ng-container matColumnDef="rol">
              <th mat-header-cell *matHeaderCellDef>Rol</th>
              <td mat-cell *matCellDef="let u"><span class="badge-rol">{{ u.rol }}</span></td>
            </ng-container>
            <ng-container matColumnDef="estado">
              <th mat-header-cell *matHeaderCellDef>Estado</th>
              <td mat-cell *matCellDef="let u">
                <span [class]="u.estado ? 'badge-active' : 'badge-inactive'">
                  {{ u.estado ? 'Activo' : 'Inactivo' }}
                </span>
              </td>
            </ng-container>
            <ng-container matColumnDef="acciones">
              <th mat-header-cell *matHeaderCellDef>Acciones</th>
              <td mat-cell *matCellDef="let u">
                <button mat-icon-button color="primary" (click)="openForm(u)" matTooltip="Editar"><mat-icon>edit</mat-icon></button>
                <button mat-icon-button color="warn" (click)="delete(u._id)" matTooltip="Eliminar"><mat-icon>delete</mat-icon></button>
              </td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .module-container { max-width: 1100px; }
    .module-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
    .module-header h2 { display: flex; align-items: center; gap: 8px; margin: 0; font-size: 22px; color: #1a237e; }
    .search-bar { margin-bottom: 16px; }
    .search-bar mat-form-field { width: 100%; max-width: 400px; }
    .full-width { width: 100%; }
    .badge-active { background: #e8f5e9; color: #2e7d32; padding: 4px 10px; border-radius: 12px; font-size: 12px; }
    .badge-inactive { background: #fce4ec; color: #c62828; padding: 4px 10px; border-radius: 12px; font-size: 12px; }
    .badge-rol { background: #e3f2fd; color: #1565c0; padding: 4px 10px; border-radius: 12px; font-size: 12px; text-transform: uppercase; }
  `]
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  displayedColumns = ['nombre', 'email', 'rol', 'estado', 'acciones'];
  searchValue = '';

  constructor(private userService: UserService, private dialog: MatDialog, private snackBar: MatSnackBar) {}
  ngOnInit(): void { this.loadUsers(); }

  loadUsers(): void {
    this.userService.getAll(this.searchValue).subscribe({
      next: (data) => this.users = data,
      error: () => this.snackBar.open('Error al cargar usuarios', 'Cerrar', { duration: 3000 })
    });
  }

  openForm(user?: any): void {
    const ref = this.dialog.open(UserDialogComponent, { width: '480px', data: user || null });
    ref.afterClosed().subscribe(result => { if (result) this.loadUsers(); });
  }

  delete(id: string): void {
    if (!confirm('¿Eliminar este usuario?')) return;
    this.userService.remove(id).subscribe({
      next: () => { this.snackBar.open('Usuario eliminado', 'Cerrar', { duration: 3000 }); this.loadUsers(); },
      error: (err) => this.snackBar.open(err.error?.message || 'Error al eliminar', 'Cerrar', { duration: 3000 })
    });
  }
}