import { Component, Inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ItemDialogData } from '../../models/inventory-item.model';
import {
  CATEGORIES,
  LOCATIONS,
  UNITS,
} from '../../constants/inventory.constants';

@Component({
  selector: 'app-item-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './item-dialog.component.html',
  styleUrl: './item-dialog.component.css',
})
export class ItemDialogComponent {
  form: FormGroup;

  readonly categories = CATEGORIES;
  readonly locations = LOCATIONS;
  readonly units = UNITS;

  constructor(
    private readonly fb: FormBuilder,
    public readonly dialogRef: MatDialogRef<ItemDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public readonly data: ItemDialogData
  ) {
    this.form = this.fb.group({
      name: [
        data.item?.name ?? '',
        [Validators.required, Validators.minLength(2)],
      ],
      category: [data.item?.category ?? '', Validators.required],
      location: [data.item?.location ?? '', Validators.required],
      quantity: [
        data.item?.quantity ?? 1,
        [Validators.required, Validators.min(0)],
      ],
      unit: [data.item?.unit ?? 'pcs'],
      notes: [data.item?.notes ?? ''],
    });
  }

  get isEdit(): boolean {
    return this.data.mode === 'edit';
  }

  save(): void {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
