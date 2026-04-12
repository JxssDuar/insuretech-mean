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
import { PolicyService } from '../../core/services/policy.service';
import { PolicyDialogComponent } from './policy-dialog.component';

@Component({
  selector: 'app-policies',
  standalone: true,
  imports: [CommonModule, FormsModule, MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatCardModule, MatSnackBarModule, MatDialogModule, MatTooltipModule],
  template: `
    <div class="module-container">
      <div class="module-header">
        <h2><mat-icon>article</mat-icon> Pólizas</h2>
        <button mat-raised-button color="primary" (click)="openForm()"><mat-icon>add</mat-icon> Nueva póliza</button>
      </div>

      <div class="search-bar">
        <mat-form-field appearance="outline">
          <mat-label>Buscar por tipo de seguro</mat-label>
          <input matInput [(ngModel)]="searchValue" (input)="loadPolicies()">
          <mat-icon matSuffix>search</mat-icon>
        </mat-form-field>
      </div>

      <mat-card>
        <mat-card-content>
          <table mat-table [dataSource]="policies" class="full-width">
            <ng-container matColumnDef="tipoSeguro">
              <th mat-header-cell *matHeaderCellDef>Tipo</th>
              <td mat-cell *matCellDef="let p">{{ p.tipoSeguro | titlecase }}</td>
            </ng-container>

            <ng-container matColumnDef="cliente">
              <th mat-header-cell *matHeaderCellDef>Cliente</th>
              <td mat-cell *matCellDef="let p">{{ p.cliente?.nombre }}</td>
            </ng-container>

            <ng-container matColumnDef="prima">
              <th mat-header-cell *matHeaderCellDef>Prima</th>
              <td mat-cell *matCellDef="let p">\${{ p.prima | number:'1.2-2' }}</td>
            </ng-container>

            <ng-container matColumnDef="estado">
              <th mat-header-cell *matHeaderCellDef>Estado</th>
              <td mat-cell *matCellDef="let p"><span [class]="'badge-' + p.estado">{{ p.estado }}</span></td>
            </ng-container>

            <ng-container matColumnDef="acciones">
              <th mat-header-cell *matHeaderCellDef>Acciones</th>
              <td mat-cell *matCellDef="let p">
                <button mat-icon-button color="primary" (click)="openForm(p)" matTooltip="Editar"><mat-icon>edit</mat-icon></button>
                <button mat-icon-button color="warn" (click)="delete(p._id)" matTooltip="Eliminar"><mat-icon>delete</mat-icon></button>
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
    .full-width { width: 100%; }
    .badge-activa { background: #e8f5e9; color: #2e7d32; padding: 4px 10px; border-radius: 12px; font-size: 12px; }
    .badge-vencida { background: #fff3e0; color: #e65100; padding: 4px 10px; border-radius: 12px; font-size: 12px; }
    .badge-cancelada { background: #fce4ec; color: #c62828; padding: 4px 10px; border-radius: 12px; font-size: 12px; }
  `]
})
export class PoliciesComponent implements OnInit {
  policies: any[] = [];
  displayedColumns = ['tipoSeguro', 'cliente', 'prima', 'estado', 'acciones'];
  searchValue = '';

  constructor(private policyService: PolicyService, private dialog: MatDialog, private snackBar: MatSnackBar) {}

  ngOnInit(): void { this.loadPolicies(); }

  loadPolicies(): void {
    this.policyService.getAll().subscribe({
      next: (data) => {
        this.policies = this.searchValue
          ? data.filter(p =>
              p.tipoSeguro?.toLowerCase().includes(this.searchValue.toLowerCase()) ||
              p.estado?.toLowerCase().includes(this.searchValue.toLowerCase())
            )
          : data;
      },
      error: () => this.snackBar.open('Error al cargar pólizas', 'Cerrar', { duration: 3000 })
    });
  }

  openForm(policy?: any): void {
    const ref = this.dialog.open(PolicyDialogComponent, { width: '560px', data: policy || null });
    ref.afterClosed().subscribe(result => { if (result) this.loadPolicies(); });
  }

  delete(id: string): void {
    if (!confirm('¿Eliminar esta póliza?')) return;
    this.policyService.remove(id).subscribe({
      next: () => { this.snackBar.open('Póliza eliminada', 'Cerrar', { duration: 3000 }); this.loadPolicies(); },
      error: (err) => this.snackBar.open(err.error?.message || 'Error', 'Cerrar', { duration: 3000 })
    });
  }
}