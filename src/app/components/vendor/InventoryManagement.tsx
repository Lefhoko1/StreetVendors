import { useState } from 'react';
import { ArrowLeft, Search, Plus } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { Input } from '../ui/input';

interface InventoryManagementProps {
  onBack: () => void;
  onEditProduct: (productId: string) => void;
  onAddProduct: () => void;
}

export function InventoryManagement({ onBack, onEditProduct, onAddProduct }: InventoryManagementProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  const products = [
    {
      id: '1',
      name: 'Coca Cola 500ml',
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400',
      price: 500,
      stock: 24,
      inStock: true,
    },
    {
      id: '2',
      name: 'Fanta Orange 500ml',
      image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=400',
      price: 500,
      stock: 3,
      inStock: true,
    },
    {
      id: '3',
      name: 'Nzamele - Passion Fruit',
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
      price: 300,
      stock: 15,
      inStock: true,
    },
    {
      id: '4',
      name: 'Chapati',
      image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
      price: 200,
      stock: 0,
      inStock: false,
    },
    {
      id: '5',
      name: 'Samosa (3pcs)',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
      price: 600,
      stock: 12,
      inStock: true,
    },
    {
      id: '6',
      name: 'Mandazi',
      image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=400',
      price: 100,
      stock: 8,
      inStock: true,
    },
  ];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const lowStockCount = products.filter(p => p.stock > 0 && p.stock < 5).length;
  const outOfStockCount = products.filter(p => p.stock === 0).length;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-[#2E8B57] text-white p-4">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">Inventory Management</h1>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 bg-white"
          />
        </div>
      </div>

      {/* Stats Banner */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex gap-4 text-sm">
          <div className="flex-1 text-center">
            <p className="text-2xl font-bold text-gray-900">{products.length}</p>
            <p className="text-gray-600">Total</p>
          </div>
          <div className="w-px bg-gray-200" />
          <div className="flex-1 text-center">
            <p className="text-2xl font-bold text-orange-600">{lowStockCount}</p>
            <p className="text-gray-600">Low Stock</p>
          </div>
          <div className="w-px bg-gray-200" />
          <div className="flex-1 text-center">
            <p className="text-2xl font-bold text-red-600">{outOfStockCount}</p>
            <p className="text-gray-600">Out of Stock</p>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={() => onEditProduct(product.id)}
              onClick={() => onEditProduct(product.id)}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No products found</p>
          </div>
        )}
      </div>

      {/* Floating Add Button */}
      <button
        onClick={onAddProduct}
        className="fixed bottom-24 right-6 w-14 h-14 bg-[#2E8B57] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#256e47] transition-colors"
      >
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
