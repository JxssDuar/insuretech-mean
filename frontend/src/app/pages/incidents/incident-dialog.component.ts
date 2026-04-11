import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { IncidentService } from '../../core/services/incident.service';
import { PolicyService } from '../../core/services/policy.service';

@Component({
  selector: 'app-incident-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatButtonModule, MatInputModule, MatFormFieldModule, MatSelectModule, MatSnackBarModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Editar' : 'Nuevo' }} Siniestro</h2>
    <mat-dialog-content>
      <form [formGroup]="form">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Póliza</mat-label>
          <mat-select formControlName="poliza">
            @for (p of policies; track p._id) { <mat-option [value]="p._id">{{ p.tipoSeguro | titlecase }} - {{ p.cliente?.nombre }}</mat-option> }
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Descripción</mat-label>
          <textarea matInput formControlName="descripcion" rows="3"></textarea>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Evidencia (URL o referencia)</mat-label>
          <input matInput formControlName="evidencia">
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Estado</mat-label>
          <mat-select formControlName="estado">
            <mat-option value="reportado">Reportado</mat-option>
            <mat-option value="en investigación">En investigación</mat-option>
            <mat-option value="cerrado">Cerrado</mat-option>
          </mat-select>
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
export class IncidentDialogComponent implements OnInit {
  loading = false;
  policies: any[] = [];
  form: any;

  constructor(
    private fb: FormBuilder, private incidentService: IncidentService,
    private policyService: PolicyService, private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<IncidentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      poliza:      ['', Validators.required],
      descripcion: ['', Validators.required],
      evidencia:   [''],
      estado:      ['reportado']
    });
  }

  ngOnInit(): void {
    this.policyService.getAll().subscribe(d => this.policies = d);
    if (this.data) {
      this.form.patchValue({
        ...this.data,
        poliza: this.data.poliza?._id || this.data.poliza
      });
    }
  }

  save(): void {
    if (this.form.invalid) return;
    this.loading = true;
    const action = this.data ? this.incidentService.update(this.data._id, this.form.value) : this.incidentService.create(this.form.value);
    action.subscribe({
      next: () => { this.snackBar.open('Siniestro guardado', 'Cerrar', { duration: 3000 }); this.dialogRef.close(true); },
      error: (err) => { this.loading = false; this.snackBar.open(err.error?.message || 'Error', 'Cerrar', { duration: 3000 }); }
    });
  }
}