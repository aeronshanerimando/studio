"use client"

import { useState, useEffect, useMemo, useCallback } from 'react';
import { InventoryItem, InventoryStats, CreateInventoryItemInput } from '@/lib/inventory/types';
import { BrowserInventoryRepository } from '@/lib/inventory/browser-repository';
import { useToast } from './use-toast';

const repository = new BrowserInventoryRepository();

export function useInventory() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const fetchItems = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await repository.getAll();
      setItems(data);
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to load inventory.', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const stats = useMemo<InventoryStats>(() => {
    return items.reduce((acc, item) => ({
      totalItems: acc.totalItems + 1,
      totalValue: acc.totalValue + (item.price * item.quantity),
      lowStockCount: acc.lowStockCount + (item.quantity > 0 && item.quantity < 5 ? 1 : 0),
      outOfStockCount: acc.outOfStockCount + (item.quantity === 0 ? 1 : 0),
    }), { totalItems: 0, totalValue: 0, lowStockCount: 0, outOfStockCount: 0 });
  }, [items]);

  const filteredItems = useMemo(() => {
    const lower = searchTerm.toLowerCase();
    return items.filter(item => 
      item.name.toLowerCase().includes(lower) || 
      item.sku.toLowerCase().includes(lower) ||
      item.category?.toLowerCase().includes(lower)
    ).sort((a, b) => b.updatedAt - a.updatedAt);
  }, [items, searchTerm]);

  const addItem = async (input: CreateInventoryItemInput) => {
    try {
      await repository.create(input);
      await fetchItems();
      toast({ title: 'Success', description: 'Item added to inventory.' });
    } catch (error) {
      toast({ title: 'Error', description: 'Could not add item.', variant: 'destructive' });
    }
  };

  const updateQuantity = async (id: string, delta: number) => {
    try {
      const item = items.find(i => i.id === id);
      if (!item) return;
      const newQty = Math.max(0, item.quantity + delta);
      await repository.update(id, { quantity: newQty });
      await fetchItems();
    } catch (error) {
      toast({ title: 'Error', description: 'Update failed.', variant: 'destructive' });
    }
  };

  const deleteItem = async (id: string) => {
    try {
      await repository.delete(id);
      await fetchItems();
      toast({ title: 'Deleted', description: 'Item removed from inventory.' });
    } catch (error) {
      toast({ title: 'Error', description: 'Could not delete item.', variant: 'destructive' });
    }
  };

  return {
    items: filteredItems,
    isLoading,
    searchTerm,
    setSearchTerm,
    stats,
    addItem,
    updateQuantity,
    deleteItem,
    refresh: fetchItems
  };
}