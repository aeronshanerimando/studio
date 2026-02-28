export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  description: string;
  quantity: number;
  price: number;
  category?: string;
  createdAt: number;
  updatedAt: number;
}

export type CreateInventoryItemInput = Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>;

export interface InventoryStats {
  totalItems: number;
  totalValue: number;
  lowStockCount: number;
  outOfStockCount: number;
}

export interface InventoryRepository {
  getAll(): Promise<InventoryItem[]>;
  getById(id: string): Promise<InventoryItem | null>;
  create(item: CreateInventoryItemInput): Promise<InventoryItem>;
  update(id: string, updates: Partial<InventoryItem>): Promise<InventoryItem>;
  delete(id: string): Promise<void>;
}