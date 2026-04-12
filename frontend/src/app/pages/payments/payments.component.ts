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
import { PaymentService } from '../../core/services/payment.service';
import { PaymentDialogComponent } from './payment-dialog.component';

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [CommonModule, FormsModule, MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatCardModule, MatSnackBarModule, MatDialogModule, MatTooltipModule],
  template: `
    <div class="module-container">
      <div class="module-header">
        <h2><mat-icon>payments</mat-icon> Pagos</h2>
        <button mat-raised-button color="primary" (click)="openForm()"><mat-icon>add</mat-icon> Registrar pago</button>
      </div>

      <div class="search-bar">
        <mat-form-field appearance="outline">
          <mat-label>Buscar por estado</mat-label>
          <input matInput [(ngModel)]="searchValue" (input)="loadPayments()">
          <mat-icon matSuffix>search</mat-icon>
        </mat-form-field>
      </div>

      <mat-card>
        <mat-card-content>
          <table mat-table [dataSource]="payments" class="full-width">
            <ng-container matColumnDef="cliente">
              <th mat-header-cell *matHeaderCellDef>Cliente</th>
              <td mat-cell *matCellDef="let p">{{ p.cliente?.nombre }}</td>
            </ng-container>

            <ng-container matColumnDef="poliza">
              <th mat-header-cell *matHeaderCellDef>Póliza</th>
              <td mat-cell *matCellDef="let p">{{ p.poliza?.tipoSeguro | titlecase }}</td>
            </ng-container>

            <ng-container matColumnDef="monto">
              <th mat-header-cell *matHeaderCellDef>Monto</th>
              <td mat-cell *matCellDef="let p">\${{ p.monto | number:'1.2-2' }}</td>
            </ng-container>

            <ng-container matColumnDef="estado">
              <th mat-header-cell *matHeaderCellDef>Estado</th>
              <td mat-cell *matCellDef="let p">{{ p.estado }}</td>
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
  `]
})
export class PaymentsComponent implements OnInit {
  payments: any[] = [];
  displayedColumns = ['cliente', 'poliza', 'monto', 'estado', 'acciones'];
  searchValue = '';

  constructor(private paymentService: PaymentService, private dialog: MatDialog, private snackBar: MatSnackBar) {}

  ngOnInit(): void { this.loadPayments(); }

  loadPayments(): void {
    this.paymentService.getAll().subscribe({
      next: (data) => {
        this.payments = this.searchValue
          ? data.filter(p =>
              p.estado?.toLowerCase().includes(this.searchValue.toLowerCase()) ||
              p.cliente?.nombre?.toLowerCase().includes(this.searchValue.toLowerCase())
            )
          : data;
      },
      error: () => this.snackBar.open('Error al cargar pagos', 'Cerrar', { duration: 3000 })
    });
  }

  openForm(payment?: any): void {
    const ref = this.dialog.open(PaymentDialogComponent, { width: '480px', data: payment || null });
    ref.afterClosed().subscribe(result => { if (result) this.loadPayments(); });
  }

  delete(id: string): void {
    if (!confirm('¿Eliminar este pago?')) return;
    this.paymentService.remove(id).subscribe({
      next: () => { this.snackBar.open('Pago eliminado', 'Cerrar', { duration: 3000 }); this.loadPayments(); },
      error: (err) => this.snackBar.open(err.error?.message || 'Error', 'Cerrar', { duration: 3000 })
    });
  }
}