import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NotificationService } from '../../core/services/notification.service';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-notification-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatButtonModule, MatInputModule, MatFormFieldModule, MatSelectModule, MatSnackBarModule],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Editar' : 'Nueva' }} Notificación</h2>
    <mat-dialog-content>
      <form [formGroup]="form">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Mensaje</mat-label>
          <textarea matInput formControlName="mensaje" rows="3"></textarea>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Usuario destinatario</mat-label>
          <mat-select formControlName="usuario">
            @for (u of users; track u._id) { <mat-option [value]="u._id">{{ u.nombre }}</mat-option> }
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Leída</mat-label>
          <mat-select formControlName="leida">
            <mat-option [value]="false">No</mat-option>
            <mat-option [value]="true">Sí</mat-option>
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
export class NotificationDialogComponent implements OnInit {
  loading = false;
  users: any[] = [];
  form: any;

  constructor(
    private fb: FormBuilder, private notifService: NotificationService,
    private userService: UserService, private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<NotificationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      mensaje: ['', Validators.required],
      usuario: ['', Validators.required],
      leida:   [false]
    });
  }

  ngOnInit(): void {
    this.userService.getAll().subscribe(d => this.users = d);
    if (this.data) {
      this.form.patchValue({
        ...this.data,
        usuario: this.data.usuario?._id || this.data.usuario
      });
    }
  }

  save(): void {
    if (this.form.invalid) return;
    this.loading = true;
    const action = this.data ? this.notifService.update(this.data._id, this.form.value) : this.notifService.create(this.form.value);
    action.subscribe({
      next: () => { this.snackBar.open('Notificación guardada', 'Cerrar', { duration: 3000 }); this.dialogRef.close(true); },
      error: (err) => { this.loading = false; this.snackBar.open(err.error?.message || 'Error', 'Cerrar', { duration: 3000 }); }
    });
  }
}