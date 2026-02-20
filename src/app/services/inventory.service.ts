import { Injectable, computed, signal } from '@angular/core';
import { InventoryItem, StatsData } from '../models/inventory-item.model';
import { LOW_STOCK_THRESHOLD, SAMPLE_ITEMS } from '../constants/inventory.constants';

@Injectable({ providedIn: 'root' })
export class InventoryService {
  private readonly STORAGE_KEY = 'home_inventory_items';

  private readonly _items = signal<InventoryItem[]>(this.loadFromStorage());

  readonly items = this._items.asReadonly();

  readonly stats = computed<StatsData>(() => {
    const items = this._items();
    return {
      totalItems: items.length,
      totalCategories: new Set(items.map((i) => i.category)).size,
      totalLocations: new Set(items.map((i) => i.location)).size,
      lowStockItems: items.filter((i) => i.quantity <= LOW_STOCK_THRESHOLD).length,
    };
  });

  private loadFromStorage(): InventoryItem[] {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed as InventoryItem[];
      }
    } catch {
      /* ignore parse errors */
    }
    // Pre-load sample data on first visit
    this.persistItems(SAMPLE_ITEMS);
    return SAMPLE_ITEMS;
  }

  private persistItems(items: InventoryItem[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
  }

  addItem(data: Omit<InventoryItem, 'id' | 'createdAt'>): InventoryItem {
    const newItem: InventoryItem = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    this._items.update((items) => [...items, newItem]);
    this.persistItems(this._items());
    return newItem;
  }

  updateItem(id: string, data: Omit<InventoryItem, 'id' | 'createdAt'>): void {
    this._items.update((items) =>
      items.map((item) =>
        item.id === id ? { ...item, ...data } : item
      )
    );
    this.persistItems(this._items());
  }

  deleteItem(id: string): void {
    this._items.update((items) => items.filter((i) => i.id !== id));
    this.persistItems(this._items());
  }

  restoreItem(item: InventoryItem): void {
    this._items.update((items) => [item, ...items]);
    this.persistItems(this._items());
  }

  updateItemImage(id: string, imageUrl: string | null): void {
    this._items.update((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, imageUrl: imageUrl ?? undefined }
          : item
      )
    );
    this.persistItems(this._items());
  }
}
