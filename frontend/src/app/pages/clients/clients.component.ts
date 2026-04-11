import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ClientService } from '../../core/services/client.service';
import { ClientDialogComponent } from './client-dialog.component';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    MatSnackBarModule,
    MatDialogModule,
    MatTooltipModule
  ],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss'
})
export class ClientsComponent implements OnInit {
  clients: any[] = [];
  displayedColumns = ['nombre', 'identificacion', 'telefono', 'correo', 'estado', 'acciones'];
  searchValue = '';

  constructor(
    private clientService: ClientService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.clientService.getAll(this.searchValue).subscribe({
      next: (data) => this.clients = data,
      error: () => this.snackBar.open('Error al cargar clientes', 'Cerrar', { duration: 3000 })
    });
  }

  onSearch(): void {
    this.loadClients();
  }

  openForm(client?: any): void {
    const dialogRef = this.dialog.open(ClientDialogComponent, {
      width: '520px',
      data: client || null
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadClients();
    });
  }

  delete(id: string): void {
    if (!confirm('¿Estás seguro de eliminar este cliente?')) return;
    this.clientService.remove(id).subscribe({
      next: () => {
        this.snackBar.open('Cliente eliminado', 'Cerrar', { duration: 3000 });
        this.loadClients();
      },
      error: (err) => this.snackBar.open(err.error?.message || 'Error al eliminar', 'Cerrar', { duration: 3000 })
    });
  }
}