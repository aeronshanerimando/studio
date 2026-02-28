"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { InventoryItem } from "@/lib/inventory/types";
import { Trash2, Plus, Minus, PackageSearch, AlertCircle } from "lucide-react";
import { format } from "date-fns";

interface InventoryTableProps {
  items: InventoryItem[];
  onUpdateQuantity: (id: string, delta: number) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function InventoryTable({ items, onUpdateQuantity, onDelete }: InventoryTableProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white/50 rounded-xl border-2 border-dashed border-muted">
        <PackageSearch className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
        <h3 className="text-lg font-medium text-muted-foreground">No inventory items found</h3>
        <p className="text-sm text-muted-foreground/60">Try adjusting your search or add a new item.</p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl shadow-sm border overflow-hidden transition-all duration-300">
      <Table>
        <TableHeader className="bg-secondary/50">
          <TableRow>
            <TableHead className="w-[120px]">SKU</TableHead>
            <TableHead>Product</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Price</TableHead>
            <TableHead className="text-center">In Stock</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => {
            const isOutOfStock = item.quantity === 0;
            const isLowStock = item.quantity > 0 && item.quantity < 5;

            return (
              <TableRow key={item.id} className="hover:bg-accent/5 transition-colors group">
                <TableCell className="font-mono text-xs text-muted-foreground">{item.sku}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-semibold text-foreground">{item.name}</span>
                    <span className="text-xs text-muted-foreground line-clamp-1 max-w-[200px]">{item.description}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-muted text-muted-foreground border-none font-normal">
                    {item.category || 'General'}
                  </Badge>
                </TableCell>
                <TableCell>
                  {isOutOfStock ? (
                    <Badge variant="destructive" className="flex items-center gap-1 w-fit">
                      <AlertCircle className="h-3 w-3" />
                      Out of Stock
                    </Badge>
                  ) : isLowStock ? (
                    <Badge variant="outline" className="border-orange-500 text-orange-600 bg-orange-50 flex items-center gap-1 w-fit">
                      <AlertCircle className="h-3 w-3" />
                      Low Stock
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="border-green-500 text-green-600 bg-green-50 w-fit">
                      Healthy
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-right font-medium">
                  ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </TableCell>
                <TableCell className="text-center">
                  <div className="flex items-center justify-center gap-3">
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="h-7 w-7 text-muted-foreground hover:text-primary transition-all active:scale-95"
                      onClick={() => onUpdateQuantity(item.id, -1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className={cn(
                      "w-8 text-sm font-bold",
                      isOutOfStock ? "text-destructive" : isLowStock ? "text-orange-600" : "text-foreground"
                    )}>
                      {item.quantity}
                    </span>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="h-7 w-7 text-muted-foreground hover:text-primary transition-all active:scale-95"
                      onClick={() => onUpdateQuantity(item.id, 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => onDelete(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}