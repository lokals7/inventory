import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { InventoryService } from '../../services/inventory.service';
import { ItemDialogComponent } from '../../components/item-dialog/item-dialog.component';
import { StatsCardsComponent } from '../../components/stats-cards/stats-cards.component';
import { ItemListComponent } from '../../components/item-list/item-list.component';
import { ImageUploadDialogData, InventoryItem, ItemDialogData } from '../../models/inventory-item.model';
import { ImageUploadDialogComponent } from '../../components/image-upload-dialog/image-upload-dialog.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [StatsCardsComponent, ItemListComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  private readonly inventoryService = inject(InventoryService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly items = this.inventoryService.items;
  readonly stats = this.inventoryService.stats;

  openAddDialog(): void {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      width: '560px',
      maxWidth: '95vw',
      data: { mode: 'add' } satisfies ItemDialogData,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.inventoryService.addItem(result);
        this.snackBar.open('Item added successfully!', 'Close', {
          duration: 3000,
          panelClass: 'snack-success',
        });
      }
    });
  }

  onEditItem(item: InventoryItem): void {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      width: '560px',
      maxWidth: '95vw',
      data: { mode: 'edit', item } satisfies ItemDialogData,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.inventoryService.updateItem(item.id, result);
        this.snackBar.open('Item updated!', 'Close', {
          duration: 3000,
          panelClass: 'snack-success',
        });
      }
    });
  }

  onUploadPhoto(item: InventoryItem): void {
    const dialogRef = this.dialog.open(ImageUploadDialogComponent, {
      width: '560px',
      maxWidth: '95vw',
      data: { item } satisfies ImageUploadDialogData,
    });

    dialogRef.afterClosed().subscribe((result: string | null | undefined) => {
      if (result !== undefined) {
        this.inventoryService.updateItemImage(item.id, result);
        this.snackBar.open(
          result ? 'Location photo saved!' : 'Photo removed.',
          'Close',
          { duration: 3000 }
        );
      }
    });
  }

  onDeleteItem(item: InventoryItem): void {
    this.inventoryService.deleteItem(item.id);
    const snackRef = this.snackBar.open(
      `"${item.name}" deleted.`,
      'Undo',
      { duration: 5000 }
    );
    snackRef.onAction().subscribe(() => {
      this.inventoryService.restoreItem(item);
    });
  }
}
