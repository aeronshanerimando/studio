import { InventoryItem, InventoryRepository, CreateInventoryItemInput } from './types';

const STORAGE_KEY = 'stockflow_inventory_v1';

export class BrowserInventoryRepository implements InventoryRepository {
  private async getItems(): Promise<InventoryItem[]> {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private async saveItems(items: InventoryItem[]): Promise<void> {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  async getAll(): Promise<InventoryItem[]> {
    return this.getItems();
  }

  async getById(id: string): Promise<InventoryItem | null> {
    const items = await this.getItems();
    return items.find((i) => i.id === id) || null;
  }

  async create(input: CreateInventoryItemInput): Promise<InventoryItem> {
    const items = await this.getItems();
    const newItem: InventoryItem = {
      ...input,
      id: Math.random().toString(36).substring(2, 11),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    items.push(newItem);
    await this.saveItems(items);
    return newItem;
  }

  async update(id: string, updates: Partial<InventoryItem>): Promise<InventoryItem> {
    const items = await this.getItems();
    const index = items.findIndex((i) => i.id === id);
    if (index === -1) throw new Error('Item not found');

    const updatedItem = {
      ...items[index],
      ...updates,
      updatedAt: Date.now(),
    };
    items[index] = updatedItem;
    await this.saveItems(items);
    return updatedItem;
  }

  async delete(id: string): Promise<void> {
    const items = await this.getItems();
    const filtered = items.filter((i) => i.id !== id);
    await this.saveItems(filtered);
  }
}