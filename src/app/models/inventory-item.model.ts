export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  location: string;
  quantity: number;
  unit: string;
  notes: string;
  createdAt: string;
  imageUrl?: string; // base64-encoded location proof photo
}

export interface ImageUploadDialogData {
  item: InventoryItem;
}

export interface ItemDialogData {
  mode: 'add' | 'edit';
  item?: InventoryItem;
}

export interface StatsData {
  totalItems: number;
  totalCategories: number;
  totalLocations: number;
  lowStockItems: number;
}
