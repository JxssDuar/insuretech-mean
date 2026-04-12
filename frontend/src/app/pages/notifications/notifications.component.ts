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
import { NotificationService } from '../../core/services/notification.service';
import { NotificationDialogComponent } from './notification-dialog.component';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, FormsModule, MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatCardModule, MatSnackBarModule, MatDialogModule, MatTooltipModule],
  template: `
    <div class="module-container">
      <div class="module-header">
        <h2><mat-icon>notifications</mat-icon> Notificaciones</h2>
        <button mat-raised-button color="primary" (click)="openForm()"><mat-icon>add</mat-icon> Nueva notificación</button>
      </div>

      <div class="search-bar">
        <mat-form-field appearance="outline">
          <mat-label>Buscar por mensaje</mat-label>
          <input matInput [(ngModel)]="searchValue" (input)="loadNotifications()">
          <mat-icon matSuffix>search</mat-icon>
        </mat-form-field>
      </div>

      <mat-card>
        <mat-card-content>
          <table mat-table [dataSource]="notifications" class="full-width">
            <ng-container matColumnDef="mensaje">
              <th mat-header-cell *matHeaderCellDef>Mensaje</th>
              <td mat-cell *matCellDef="let n">{{ n.mensaje }}</td>
            </ng-container>

            <ng-container matColumnDef="usuario">
              <th mat-header-cell *matHeaderCellDef>Usuario</th>
              <td mat-cell *matCellDef="let n">{{ n.usuario?.nombre }}</td>
            </ng-container>

            <ng-container matColumnDef="leida">
              <th mat-header-cell *matHeaderCellDef>Leída</th>
              <td mat-cell *matCellDef="let n">{{ n.leida ? 'Sí' : 'No' }}</td>
            </ng-container>

            <ng-container matColumnDef="fecha">
              <th mat-header-cell *matHeaderCellDef>Fecha</th>
              <td mat-cell *matCellDef="let n">{{ n.fecha | date:'dd/MM/yyyy HH:mm' }}</td>
            </ng-container>

            <ng-container matColumnDef="acciones">
              <th mat-header-cell *matHeaderCellDef>Acciones</th>
              <td mat-cell *matCellDef="let n">
                <button mat-icon-button color="primary" (click)="openForm(n)" matTooltip="Editar"><mat-icon>edit</mat-icon></button>
                <button mat-icon-button color="warn" (click)="delete(n._id)" matTooltip="Eliminar"><mat-icon>delete</mat-icon></button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`.module-container { max-width: 1100px; } .module-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; } .module-header h2 { display: flex; align-items: center; gap: 8px; margin: 0; font-size: 22px; color: #1a237e; } .full-width { width: 100%; }`]
})
export class NotificationsComponent implements OnInit {
  notifications: any[] = [];
  displayedColumns = ['mensaje', 'usuario', 'leida', 'fecha', 'acciones'];
  searchValue = '';

  constructor(private notifService: NotificationService, private dialog: MatDialog, private snackBar: MatSnackBar) {}

  ngOnInit(): void { this.loadNotifications(); }

  loadNotifications(): void {
    this.notifService.getAll().subscribe({
      next: (data) => {
        this.notifications = this.searchValue
          ? data.filter(n =>
              n.mensaje?.toLowerCase().includes(this.searchValue.toLowerCase())
            )
          : data;
      },
      error: () => this.snackBar.open('Error al cargar notificaciones', 'Cerrar', { duration: 3000 })
    });
  }

  openForm(notif?: any): void {
    const ref = this.dialog.open(NotificationDialogComponent, { width: '480px', data: notif || null });
    ref.afterClosed().subscribe(result => { if (result) this.loadNotifications(); });
  }

  delete(id: string): void {
    if (!confirm('¿Eliminar esta notificación?')) return;
    this.notifService.remove(id).subscribe({
      next: () => { this.snackBar.open('Notificación eliminada', 'Cerrar', { duration: 3000 }); this.loadNotifications(); },
      error: (err) => this.snackBar.open(err.error?.message || 'Error', 'Cerrar', { duration: 3000 })
    });
  }
}