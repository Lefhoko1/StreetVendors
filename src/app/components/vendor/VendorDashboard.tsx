import { useState } from 'react';
import { Store, Package, Plus, TrendingUp, Menu, User } from 'lucide-react';
import { Switch } from '../ui/switch';
import { Badge } from '../ui/badge';

interface VendorDashboardProps {
  onNavigate: (screen: string) => void;
}

export function VendorDashboard({ onNavigate }: VendorDashboardProps) {
  const [isOpen, setIsOpen] = useState(true);

  const stats = {
    totalProducts: 12,
    activeProducts: 10,
    lowStock: 3,
    todayEarnings: 45000,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#2E8B57] text-white p-4 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Store className="w-8 h-8" />
            <div>
              <h1 className="font-semibold">Mama Jane's Stall</h1>
              <p className="text-sm text-white/80">Food & Drinks</p>
            </div>
          </div>
          <button className="p-2 hover:bg-white/10 rounded-lg">
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Business Status */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white/80 mb-1">Business Status</p>
              <p className="font-semibold text-lg">{isOpen ? 'Open' : 'Closed'}</p>
            </div>
            <Switch
              checked={isOpen}
              onCheckedChange={setIsOpen}
              className="data-[state=checked]:bg-[#FFC145]"
            />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="p-4 -mt-4">
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <Package className="w-5 h-5 text-[#2E8B57]" />
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                {stats.activeProducts}
              </Badge>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.totalProducts}</p>
            <p className="text-xs text-gray-600">Total Products</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-5 h-5 text-[#FFC145]" />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {stats.todayEarnings.toLocaleString()}
            </p>
            <p className="text-xs text-gray-600">Today's Earnings (RWF)</p>
          </div>
        </div>

        {/* Low Stock Alert */}
        {stats.lowStock > 0 && (
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6">
            <p className="text-sm font-medium text-orange-900 mb-1">
              ⚠️ {stats.lowStock} products are running low
            </p>
            <button 
              onClick={() => onNavigate('inventory')}
              className="text-sm text-orange-700 underline"
            >
              Update inventory
            </button>
          </div>
        )}

        {/* Quick Actions */}
        <div className="mb-6">
          <h2 className="font-semibold text-gray-900 mb-3">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onNavigate('add-product')}
              className="bg-[#2E8B57] text-white p-4 rounded-xl flex flex-col items-center gap-2 hover:bg-[#256e47] transition-colors"
            >
              <Plus className="w-6 h-6" />
              <span className="text-sm font-medium">Add Product</span>
            </button>
            
            <button
              onClick={() => onNavigate('inventory')}
              className="bg-[#FFC145] text-gray-900 p-4 rounded-xl flex flex-col items-center gap-2 hover:bg-[#ffb31a] transition-colors"
            >
              <Package className="w-6 h-6" />
              <span className="text-sm font-medium">Update Stock</span>
            </button>
          </div>
        </div>

        {/* Today's Summary */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-3">Today's Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Products Sold</span>
              <span className="font-medium">24</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Customer Visits</span>
              <span className="font-medium">18</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Stock Updates</span>
              <span className="font-medium">5</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3">
        <div className="flex justify-around max-w-md mx-auto">
          <button className="flex flex-col items-center gap-1 text-[#2E8B57]">
            <Store className="w-6 h-6" />
            <span className="text-xs font-medium">Home</span>
          </button>
          <button 
            onClick={() => onNavigate('inventory')}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Package className="w-6 h-6" />
            <span className="text-xs">Inventory</span>
          </button>
          <button 
            onClick={() => onNavigate('analytics')}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <TrendingUp className="w-6 h-6" />
            <span className="text-xs">Analytics</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <User className="w-6 h-6" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
