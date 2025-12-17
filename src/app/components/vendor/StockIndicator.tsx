import { AlertCircle, Package } from 'lucide-react';

interface StockIndicatorProps {
  stock: number;
  lowThreshold?: number;
}

export function StockIndicator({ stock, lowThreshold = 5 }: StockIndicatorProps) {
  const isLow = stock < lowThreshold;
  const isOut = stock === 0;
  
  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
      isOut ? 'bg-red-50 text-red-700' : 
      isLow ? 'bg-orange-50 text-orange-700' : 
      'bg-green-50 text-green-700'
    }`}>
      {isOut ? (
        <AlertCircle className="w-4 h-4" />
      ) : (
        <Package className="w-4 h-4" />
      )}
      <span className="text-sm font-medium">
        {isOut ? 'Out of Stock' : isLow ? `Low Stock: ${stock}` : `In Stock: ${stock}`}
      </span>
    </div>
  );
}
