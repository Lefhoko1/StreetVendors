import { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { PhotoUpload } from './PhotoUpload';
import { QuantityEditor } from './QuantityEditor';

interface AddProductProps {
  onBack: () => void;
  onAddProduct: (data: any) => void;
}

export function AddProduct({ onBack, onAddProduct }: AddProductProps) {
  const [formData, setFormData] = useState({
    name: '',
    price: 0,
    quantity: 0,
    category: '',
    photo: '',
  });

  const categories = [
    { id: 'drinks', label: 'Drinks', icon: '🥤' },
    { id: 'food', label: 'Food', icon: '🍲' },
    { id: 'snacks', label: 'Snacks', icon: '🍪' },
    { id: 'groceries', label: 'Groceries', icon: '🛒' },
    { id: 'other', label: 'Other', icon: '📦' },
  ];

  const canSave = formData.name && formData.price > 0 && formData.category && formData.photo;

  const handleSave = () => {
    if (canSave) {
      onAddProduct(formData);
    }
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
            <h1 className="text-xl font-semibold">Add New Product</h1>
          </div>
          <button
            onClick={handleSave}
            disabled={!canSave}
            className="px-4 py-2 bg-[#FFC145] text-gray-900 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#ffb31a] transition-colors"
          >
            <Check className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Product Photo */}
        <div>
          <Label className="text-gray-700 mb-2 block">Product Photo *</Label>
          <PhotoUpload
            onPhotoSelect={(url) => setFormData({ ...formData, photo: url })}
            currentPhoto={formData.photo}
          />
        </div>

        {/* Product Name */}
        <div>
          <Label htmlFor="name" className="text-gray-700 mb-2 block">
            Product Name *
          </Label>
          <Input
            id="name"
            placeholder="e.g., Coca Cola 500ml"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="h-12 text-base"
          />
        </div>

        {/* Category */}
        <div>
          <Label className="text-gray-700 mb-3 block">Category *</Label>
          <div className="grid grid-cols-3 gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFormData({ ...formData, category: category.id })}
                className={`p-3 rounded-lg border-2 text-center transition-all ${
                  formData.category === category.id
                    ? 'border-[#2E8B57] bg-green-50'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="text-2xl mb-1">{category.icon}</div>
                <div className="text-xs font-medium">{category.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Price */}
        <div>
          <Label htmlFor="price" className="text-gray-700 mb-2 block">
            Price (RWF) *
          </Label>
          <Input
            id="price"
            type="number"
            placeholder="500"
            value={formData.price || ''}
            onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
            className="h-12 text-base"
          />
        </div>

        {/* Initial Stock */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <Label className="text-gray-700 mb-4 block text-center">
            Initial Stock Quantity
          </Label>
          <div className="flex justify-center">
            <QuantityEditor
              quantity={formData.quantity}
              onChange={(qty) => setFormData({ ...formData, quantity: qty })}
            />
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={!canSave}
          className="w-full py-4 bg-[#2E8B57] text-white rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#256e47] transition-colors"
        >
          Add Product to Inventory
        </button>

        {!canSave && (
          <p className="text-sm text-gray-500 text-center">
            Please fill in all required fields (*)
          </p>
        )}
      </div>
    </div>
  );
}