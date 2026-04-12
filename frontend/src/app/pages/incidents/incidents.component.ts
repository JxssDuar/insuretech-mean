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
import { IncidentService } from '../../core/services/incident.service';
import { IncidentDialogComponent } from './incident-dialog.component';

@Component({
  selector: 'app-incidents',
  standalone: true,
  imports: [CommonModule, FormsModule, MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatCardModule, MatSnackBarModule, MatDialogModule, MatTooltipModule],
  template: `
    <div class="module-container">
      <div class="module-header">
        <h2><mat-icon>emergency</mat-icon> Siniestros</h2>
        <button mat-raised-button color="primary" (click)="openForm()"><mat-icon>add</mat-icon> Nuevo siniestro</button>
      </div>

      <div class="search-bar">
        <mat-form-field appearance="outline">
          <mat-label>Buscar por estado</mat-label>
          <input matInput [(ngModel)]="searchValue" (input)="loadIncidents()">
          <mat-icon matSuffix>search</mat-icon>
        </mat-form-field>
      </div>

      <mat-card>
        <mat-card-content>
          <table mat-table [dataSource]="incidents" class="full-width">
            <ng-container matColumnDef="poliza">
              <th mat-header-cell *matHeaderCellDef>Póliza</th>
              <td mat-cell *matCellDef="let i">{{ i.poliza?.tipoSeguro | titlecase }}</td>
            </ng-container>

            <ng-container matColumnDef="descripcion">
              <th mat-header-cell *matHeaderCellDef>Descripción</th>
              <td mat-cell *matCellDef="let i">{{ i.descripcion }}</td>
            </ng-container>

            <ng-container matColumnDef="estado">
              <th mat-header-cell *matHeaderCellDef>Estado</th>
              <td mat-cell *matCellDef="let i">{{ i.estado }}</td>
            </ng-container>

            <ng-container matColumnDef="fecha">
              <th mat-header-cell *matHeaderCellDef>Fecha</th>
              <td mat-cell *matCellDef="let i">{{ i.fecha | date:'dd/MM/yyyy' }}</td>
            </ng-container>

            <ng-container matColumnDef="acciones">
              <th mat-header-cell *matHeaderCellDef>Acciones</th>
              <td mat-cell *matCellDef="let i">
                <button mat-icon-button color="primary" (click)="openForm(i)" matTooltip="Editar"><mat-icon>edit</mat-icon></button>
                <button mat-icon-button color="warn" (click)="delete(i._id)" matTooltip="Eliminar"><mat-icon>delete</mat-icon></button>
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
export class IncidentsComponent implements OnInit {
  incidents: any[] = [];
  displayedColumns = ['poliza', 'descripcion', 'estado', 'fecha', 'acciones'];
  searchValue = '';

  constructor(private incidentService: IncidentService, private dialog: MatDialog, private snackBar: MatSnackBar) {}

  ngOnInit(): void { this.loadIncidents(); }

  loadIncidents(): void {
    this.incidentService.getAll().subscribe({
      next: (data) => {
        this.incidents = this.searchValue
          ? data.filter(i =>
              i.estado?.toLowerCase().includes(this.searchValue.toLowerCase()) ||
              i.descripcion?.toLowerCase().includes(this.searchValue.toLowerCase())
            )
          : data;
      },
      error: () => this.snackBar.open('Error al cargar siniestros', 'Cerrar', { duration: 3000 })
    });
  }

  openForm(incident?: any): void {
    const ref = this.dialog.open(IncidentDialogComponent, { width: '480px', data: incident || null });
    ref.afterClosed().subscribe(result => { if (result) this.loadIncidents(); });
  }

  delete(id: string): void {
    if (!confirm('¿Eliminar este siniestro?')) return;
    this.incidentService.remove(id).subscribe({
      next: () => { this.snackBar.open('Siniestro eliminado', 'Cerrar', { duration: 3000 }); this.loadIncidents(); },
      error: (err) => this.snackBar.open(err.error?.message || 'Error', 'Cerrar', { duration: 3000 })
    });
  }
}