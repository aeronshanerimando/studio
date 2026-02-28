"use client"

import { useInventory } from "@/hooks/use-inventory";
import { StatsCard } from "@/components/inventory/stats-card";
import { AddItemDialog } from "@/components/inventory/add-item-dialog";
import { InventoryTable } from "@/components/inventory/inventory-table";
import { Input } from "@/components/ui/input";
import { 
  Package, 
  Search, 
  DollarSign, 
  AlertTriangle, 
  ShoppingBag, 
  RefreshCcw,
  BarChart3,
  Box
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StockFlowDashboard() {
  const { 
    items, 
    isLoading, 
    searchTerm, 
    setSearchTerm, 
    stats, 
    addItem, 
    updateQuantity, 
    deleteItem,
    refresh
  } = useInventory();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 w-full border-b bg-card/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg shadow-sm">
              <Box className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-primary">StockFlow</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative w-64 hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                className="pl-9 bg-secondary/50 border-none focus-visible:ring-1" 
                placeholder="Search inventory..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="ghost" size="icon" onClick={() => refresh()} title="Refresh Data">
              <RefreshCcw className="h-4 w-4" />
            </Button>
            <div className="h-8 w-8 rounded-full bg-secondary border flex items-center justify-center text-xs font-bold text-primary">
              SF
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8 space-y-8 animate-fade-in-up">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Inventory Dashboard</h2>
            <p className="text-muted-foreground">Manage your stock levels and product details efficiently.</p>
          </div>
          <div className="flex items-center gap-3">
            <AddItemDialog onAdd={addItem} />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard 
            title="Total Items" 
            value={stats.totalItems} 
            icon={Package} 
            description="Unique product listings"
          />
          <StatsCard 
            title="Total Value" 
            value={`$${stats.totalValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} 
            icon={DollarSign} 
            iconColor="bg-green-100 text-green-600"
            description="Current stock valuation"
          />
          <StatsCard 
            title="Low Stock" 
            value={stats.lowStockCount} 
            icon={AlertTriangle} 
            iconColor="bg-orange-100 text-orange-600"
            description="Items below reorder point"
          />
          <StatsCard 
            title="Out of Stock" 
            value={stats.outOfStockCount} 
            icon={ShoppingBag} 
            iconColor="bg-red-100 text-red-600"
            description="Needs immediate attention"
          />
        </div>

        {/* Inventory Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-accent" />
              <h3 className="text-lg font-semibold">Stock Details</h3>
            </div>
            <div className="flex md:hidden w-full max-w-[200px]">
               <Input 
                className="bg-secondary/50 border-none" 
                placeholder="Search..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <InventoryTable 
            items={items} 
            onUpdateQuantity={updateQuantity} 
            onDelete={deleteItem} 
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t mt-auto">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground gap-4">
          <div className="flex items-center gap-1">
            © {new Date().getFullYear()} StockFlow Systems Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Help Center</a>
          </div>
        </div>
      </footer>
    </div>
  );
}