import { Component, ElementRef, Inject, ViewChild } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ImageUploadDialogData } from '../../models/inventory-item.model';

const MAX_FILE_SIZE_MB = 5;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

@Component({
  selector: 'app-image-upload-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  templateUrl: './image-upload-dialog.component.html',
  styleUrl: './image-upload-dialog.component.css',
})
export class ImageUploadDialogComponent {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  previewUrl: string | null;
  isDragging = false;
  errorMessage: string | null = null;

  private readonly originalUrl: string | null;

  constructor(
    public readonly dialogRef: MatDialogRef<ImageUploadDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public readonly data: ImageUploadDialogData
  ) {
    this.originalUrl = data.item.imageUrl ?? null;
    this.previewUrl = this.originalUrl;
  }

  get hasChanges(): boolean {
    return this.previewUrl !== this.originalUrl;
  }

  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      this.processFile(file);
    }
    // Reset so the same file can be re-selected
    input.value = '';
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
    const file = event.dataTransfer?.files[0];
    if (file) {
      this.processFile(file);
    }
  }

  private processFile(file: File): void {
    this.errorMessage = null;

    if (!file.type.startsWith('image/')) {
      this.errorMessage = 'Only image files are accepted (PNG, JPG, WEBP, etc.)';
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      this.errorMessage = `File is too large. Maximum size is ${MAX_FILE_SIZE_MB}MB.`;
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      this.previewUrl = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  }

  removeImage(): void {
    this.previewUrl = null;
    this.errorMessage = null;
  }

  save(): void {
    // Returns string (image) | null (removed) — undefined means cancelled
    this.dialogRef.close(this.previewUrl);
  }

  cancel(): void {
    this.dialogRef.close(undefined);
  }
}
