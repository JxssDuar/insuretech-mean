import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ClaimService } from '../../core/services/claim.service';
import { ClientService } from '../../core/services/client.service';
import { PolicyService } from '../../core/services/policy.service';

@Component({
  selector: 'app-claim-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatButtonModule, MatInputModule, MatFormFieldModule, MatSelectModule, MatSnackBarModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Editar' : 'Nueva' }} Reclamación</h2>
    <mat-dialog-content>
      <form [formGroup]="form">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Cliente</mat-label>
          <mat-select formControlName="cliente">
            @for (c of clients; track c._id) { <mat-option [value]="c._id">{{ c.nombre }}</mat-option> }
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Póliza</mat-label>
          <mat-select formControlName="poliza">
            @for (p of policies; track p._id) { <mat-option [value]="p._id">{{ p.tipoSeguro }} - {{ p.cliente?.nombre }}</mat-option> }
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Monto reclamado ($)</mat-label>
          <input matInput formControlName="monto" type="number">
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Estado</mat-label>
          <mat-select formControlName="estado">
            <mat-option value="pendiente">Pendiente</mat-option>
            <mat-option value="en proceso">En proceso</mat-option>
            <mat-option value="aprobada">Aprobada</mat-option>
            <mat-option value="rechazada">Rechazada</mat-option>
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Descripción</mat-label>
          <textarea matInput formControlName="descripcion" rows="3"></textarea>
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancelar</button>
      <button mat-raised-button color="primary" (click)="save()" [disabled]="form.invalid || loading">{{ loading ? 'Guardando...' : 'Guardar' }}</button>
    </mat-dialog-actions>
  `,
  styles: [`.full-width { width: 100%; display: block; margin-bottom: 8px; }`]
})
export class ClaimDialogComponent implements OnInit {
  loading = false;
  clients: any[] = [];
  policies: any[] = [];
  form: any;

  constructor(
    private fb: FormBuilder, private claimService: ClaimService,
    private clientService: ClientService, private policyService: PolicyService,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<ClaimDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      cliente:     ['', Validators.required],
      poliza:      ['', Validators.required],
      monto:       [0, [Validators.required, Validators.min(0)]],
      estado:      ['pendiente'],
      descripcion: ['']
    });
  }

  ngOnInit(): void {
    this.clientService.getAll().subscribe(d => this.clients = d);
    this.policyService.getAll().subscribe(d => this.policies = d);
    if (this.data) {
      this.form.patchValue({
        ...this.data,
        cliente: this.data.cliente?._id || this.data.cliente,
        poliza: this.data.poliza?._id || this.data.poliza
      });
    }
  }

  save(): void {
    if (this.form.invalid) return;
    this.loading = true;
    const action = this.data ? this.claimService.update(this.data._id, this.form.value) : this.claimService.create(this.form.value);
    action.subscribe({
      next: () => { this.snackBar.open('Reclamación guardada', 'Cerrar', { duration: 3000 }); this.dialogRef.close(true); },
      error: (err) => { this.loading = false; this.snackBar.open(err.error?.message || 'Error', 'Cerrar', { duration: 3000 }); }
    });
  }
}