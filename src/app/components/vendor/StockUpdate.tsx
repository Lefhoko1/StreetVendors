import { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { QuantityEditor } from './QuantityEditor';
import { StockIndicator } from './StockIndicator';
import { Switch } from '../ui/switch';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

interface StockUpdateProps {
  productId: string;
  onBack: () => void;
  onSave: (data: any) => void;
}

export function StockUpdate({ productId, onBack, onSave }: StockUpdateProps) {
  const [quantity, setQuantity] = useState(24);
  const [price, setPrice] = useState(500);
  const [inStock, setInStock] = useState(true);

  // Mock product data
  const product = {
    id: productId,
    name: 'Coca Cola 500ml',
    image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400',
  };

  const handleSave = () => {
    onSave({
      productId,
      quantity,
      price,
      inStock,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#2E8B57] text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-semibold">Update Stock</h1>
          </div>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-[#FFC145] text-gray-900 rounded-lg font-medium hover:bg-[#ffb31a] transition-colors"
          >
            <Check className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Product Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex gap-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-20 h-20 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h2 className="font-semibold text-gray-900 mb-2">{product.name}</h2>
              <StockIndicator stock={quantity} />
            </div>
          </div>
        </div>

        {/* Stock Quantity */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <Label className="text-gray-700 mb-4 block text-center">
            Current Stock Quantity
          </Label>
          <div className="flex justify-center">
            <QuantityEditor
              quantity={quantity}
              onChange={setQuantity}
            />
          </div>
        </div>

        {/* Price Update */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <Label htmlFor="price" className="text-gray-700 mb-2 block">
            Price (RWF)
          </Label>
          <Input
            id="price"
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="h-12 text-lg font-semibold"
          />
        </div>

        {/* In Stock Toggle */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-gray-900 font-medium">Available for Sale</Label>
              <p className="text-sm text-gray-600 mt-1">
                Toggle off to mark as out of stock
              </p>
            </div>
            <Switch
              checked={inStock}
              onCheckedChange={setInStock}
              className="data-[state=checked]:bg-[#2E8B57]"
            />
          </div>
        </div>

        {/* Quick Update Buttons */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <Label className="text-blue-900 font-medium mb-3 block">
            Quick Stock Adjustments
          </Label>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setQuantity(Math.max(0, quantity - 1))}
              className="py-2 bg-white border border-blue-200 rounded-lg text-sm font-medium text-blue-900 hover:bg-blue-100 transition-colors"
            >
              -1 Sold
            </button>
            <button
              onClick={() => setQuantity(Math.max(0, quantity - 5))}
              className="py-2 bg-white border border-blue-200 rounded-lg text-sm font-medium text-blue-900 hover:bg-blue-100 transition-colors"
            >
              -5 Sold
            </button>
            <button
              onClick={() => setQuantity(quantity + 10)}
              className="py-2 bg-white border border-blue-200 rounded-lg text-sm font-medium text-blue-900 hover:bg-blue-100 transition-colors"
            >
              +10 Stock
            </button>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full py-4 bg-[#2E8B57] text-white rounded-xl font-semibold hover:bg-[#256e47] transition-colors"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
