import { Edit3, Trash2 } from 'lucide-react';
import { Badge } from '../ui/badge';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    image: string;
    price: number;
    stock: number;
    inStock: boolean;
  };
  onEdit?: () => void;
  onDelete?: () => void;
  onClick?: () => void;
}

export function ProductCard({ product, onEdit, onDelete, onClick }: ProductCardProps) {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="relative h-32">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge className="bg-red-500">Out of Stock</Badge>
          </div>
        )}
        {product.inStock && product.stock < 5 && (
          <Badge className="absolute top-2 right-2 bg-[#F59E0B]">
            Low Stock
          </Badge>
        )}
      </div>
      
      <div className="p-3">
        <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[#2E8B57] font-bold">
            {product.price.toLocaleString()} RWF
          </span>
          <span className="text-sm text-gray-600">
            Stock: {product.stock}
          </span>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={(e) => { e.stopPropagation(); onEdit?.(); }}
            className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-[#FFC145] text-gray-900 rounded-lg hover:bg-[#ffb31a] transition-colors"
          >
            <Edit3 className="w-4 h-4" />
            <span className="text-sm">Edit</span>
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onDelete?.(); }}
            className="flex items-center justify-center px-3 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-50 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
