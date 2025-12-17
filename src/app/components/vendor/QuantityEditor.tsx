import { Plus, Minus } from 'lucide-react';

interface QuantityEditorProps {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
}

export function QuantityEditor({ quantity, onChange, min = 0, max = 9999 }: QuantityEditorProps) {
  const handleIncrement = () => {
    if (quantity < max) {
      onChange(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > min) {
      onChange(quantity - 1);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0;
    if (value >= min && value <= max) {
      onChange(value);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleDecrement}
        disabled={quantity <= min}
        className="w-12 h-12 flex items-center justify-center bg-[#FFC145] rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#ffb31a] transition-colors"
      >
        <Minus className="w-6 h-6 text-gray-900" />
      </button>
      
      <input
        type="number"
        value={quantity}
        onChange={handleChange}
        className="w-24 h-12 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#2E8B57]"
      />
      
      <button
        onClick={handleIncrement}
        disabled={quantity >= max}
        className="w-12 h-12 flex items-center justify-center bg-[#2E8B57] rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#256e47] transition-colors"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
