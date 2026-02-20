import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ItemDialogComponent } from './components/item-dialog/item-dialog.component';
import { InventoryService } from './services/inventory.service';
import { ItemDialogData } from './models/inventory-item.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly inventoryService = inject(InventoryService);

  openAddDialog(): void {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      width: '560px',
      maxWidth: '95vw',
      data: { mode: 'add' } satisfies ItemDialogData,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.inventoryService.addItem(result);
        this.snackBar.open('Item added!', 'Close', {
          duration: 3000,
          panelClass: 'snack-success',
        });
      }
    });
  }
}
