import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { PolicyService } from '../../core/services/policy.service';
import { ClientService } from '../../core/services/client.service';

@Component({
  selector: 'app-policy-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatButtonModule, MatInputModule, MatFormFieldModule, MatSelectModule, MatSnackBarModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Editar' : 'Nueva' }} Póliza</h2>
    <mat-dialog-content>
      <form [formGroup]="form">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Cliente</mat-label>
          <mat-select formControlName="cliente">
            @for (c of clients; track c._id) {
              <mat-option [value]="c._id">{{ c.nombre }}</mat-option>
            }
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Tipo de seguro</mat-label>
          <mat-select formControlName="tipoSeguro">
            <mat-option value="vida">Vida</mat-option>
            <mat-option value="auto">Auto</mat-option>
            <mat-option value="salud">Salud</mat-option>
            <mat-option value="hogar">Hogar</mat-option>
            <mat-option value="viaje">Viaje</mat-option>
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Cobertura</mat-label>
          <textarea matInput formControlName="cobertura" rows="2"></textarea>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Prima ($)</mat-label>
          <input matInput formControlName="prima" type="number">
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Fecha inicio</mat-label>
          <input matInput formControlName="fechaInicio" type="date">
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Fecha fin</mat-label>
          <input matInput formControlName="fechaFin" type="date">
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Estado</mat-label>
          <mat-select formControlName="estado">
            <mat-option value="activa">Activa</mat-option>
            <mat-option value="vencida">Vencida</mat-option>
            <mat-option value="cancelada">Cancelada</mat-option>
          </mat-select>
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancelar</button>
      <button mat-raised-button color="primary" (click)="save()" [disabled]="form.invalid || loading">
        {{ loading ? 'Guardando...' : 'Guardar' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`.full-width { width: 100%; display: block; margin-bottom: 8px; }`]
})
export class PolicyDialogComponent implements OnInit {
  loading = false;
  clients: any[] = [];
  form: any;

  constructor(
    private fb: FormBuilder, private policyService: PolicyService,
    private clientService: ClientService, private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<PolicyDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      cliente:     ['', Validators.required],
      tipoSeguro:  ['', Validators.required],
      cobertura:   ['', Validators.required],
      prima:       [0, [Validators.required, Validators.min(0)]],
      fechaInicio: ['', Validators.required],
      fechaFin:    ['', Validators.required],
      estado:      ['activa']
    });
  }

  ngOnInit(): void {
    this.clientService.getAll().subscribe(data => this.clients = data);
    if (this.data) {
      const patch = {
        ...this.data,
        cliente: this.data.cliente?._id || this.data.cliente,
        fechaInicio: this.data.fechaInicio?.substring(0, 10),
        fechaFin: this.data.fechaFin?.substring(0, 10)
      };
      this.form.patchValue(patch);
    }
  }

  save(): void {
    if (this.form.invalid) return;
    this.loading = true;
    const action = this.data
      ? this.policyService.update(this.data._id, this.form.value)
      : this.policyService.create(this.form.value);
    action.subscribe({
      next: () => { this.snackBar.open('Póliza guardada', 'Cerrar', { duration: 3000 }); this.dialogRef.close(true); },
      error: (err) => { this.loading = false; this.snackBar.open(err.error?.message || 'Error', 'Cerrar', { duration: 3000 }); }
    });
  }
}