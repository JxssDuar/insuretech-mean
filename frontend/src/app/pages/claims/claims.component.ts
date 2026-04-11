import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ClaimService } from '../../core/services/claim.service';
import { ClaimDialogComponent } from './claim-dialog.component';

@Component({
  selector: 'app-claims',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatCardModule, MatSnackBarModule, MatDialogModule, MatTooltipModule],
  template: `
    <div class="module-container">
      <div class="module-header">
        <h2><mat-icon>report_problem</mat-icon> Reclamaciones</h2>
        <button mat-raised-button color="primary" (click)="openForm()"><mat-icon>add</mat-icon> Nueva reclamación</button>
      </div>
      <mat-card>
        <mat-card-content>
          <table mat-table [dataSource]="claims" class="full-width">
            <ng-container matColumnDef="cliente">
              <th mat-header-cell *matHeaderCellDef>Cliente</th>
              <td mat-cell *matCellDef="let c">{{ c.cliente?.nombre }}</td>
            </ng-container>
            <ng-container matColumnDef="poliza">
              <th mat-header-cell *matHeaderCellDef>Póliza</th>
              <td mat-cell *matCellDef="let c">{{ c.poliza?.tipoSeguro | titlecase }}</td>
            </ng-container>
            <ng-container matColumnDef="monto">
              <th mat-header-cell *matHeaderCellDef>Monto</th>
              <td mat-cell *matCellDef="let c">\${{ c.monto | number:'1.2-2' }}</td>
            </ng-container>
            <ng-container matColumnDef="estado">
              <th mat-header-cell *matHeaderCellDef>Estado</th>
              <td mat-cell *matCellDef="let c">{{ c.estado }}</td>
            </ng-container>
            <ng-container matColumnDef="acciones">
              <th mat-header-cell *matHeaderCellDef>Acciones</th>
              <td mat-cell *matCellDef="let c">
                <button mat-icon-button color="primary" (click)="openForm(c)" matTooltip="Editar"><mat-icon>edit</mat-icon></button>
                <button mat-icon-button color="warn" (click)="delete(c._id)" matTooltip="Eliminar"><mat-icon>delete</mat-icon></button>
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
export class ClaimsComponent implements OnInit {
  claims: any[] = [];
  displayedColumns = ['cliente', 'poliza', 'monto', 'estado', 'acciones'];

  constructor(private claimService: ClaimService, private dialog: MatDialog, private snackBar: MatSnackBar) {}
  ngOnInit(): void { this.loadClaims(); }

  loadClaims(): void {
    this.claimService.getAll().subscribe({
      next: (data) => this.claims = data,
      error: () => this.snackBar.open('Error al cargar reclamaciones', 'Cerrar', { duration: 3000 })
    });
  }

  openForm(claim?: any): void {
    const ref = this.dialog.open(ClaimDialogComponent, { width: '520px', data: claim || null });
    ref.afterClosed().subscribe(result => { if (result) this.loadClaims(); });
  }

  delete(id: string): void {
    if (!confirm('¿Eliminar esta reclamación?')) return;
    this.claimService.remove(id).subscribe({
      next: () => { this.snackBar.open('Reclamación eliminada', 'Cerrar', { duration: 3000 }); this.loadClaims(); },
      error: (err) => this.snackBar.open(err.error?.message || 'Error', 'Cerrar', { duration: 3000 })
    });
  }
}