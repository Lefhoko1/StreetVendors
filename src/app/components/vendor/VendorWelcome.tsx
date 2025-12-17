import { Store, ShoppingBag } from 'lucide-react';

interface VendorWelcomeProps {
  onRegister: () => void;
  onSwitchToCustomer: () => void;
}

export function VendorWelcome({ onRegister, onSwitchToCustomer }: VendorWelcomeProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFC145] to-[#2E8B57] flex flex-col items-center justify-center p-6">
      <div className="text-center mb-12">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
          <Store className="w-12 h-12 text-[#2E8B57]" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">Mtaani Vendor</h1>
        <p className="text-xl text-white/90">Grow Your Street Business</p>
      </div>

      <div className="w-full max-w-md space-y-4">
        <button
          onClick={onRegister}
          className="w-full py-4 bg-white text-[#2E8B57] rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow"
        >
          Register as Vendor
        </button>
        
        <button
          onClick={onSwitchToCustomer}
          className="w-full py-4 bg-white/20 text-white border-2 border-white rounded-xl font-semibold backdrop-blur-sm hover:bg-white/30 transition-colors"
        >
          Find Vendors
        </button>
      </div>

      <div className="mt-12 text-white/80 text-sm text-center">
        <p>Manage your inventory • Track sales • Grow your business</p>
      </div>
    </div>
  );
}
