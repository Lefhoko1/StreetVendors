import { useState } from 'react';
import { Store, Users } from 'lucide-react';

// Vendor Components
import { VendorWelcome } from './components/vendor/VendorWelcome';
import { VendorRegistration } from './components/vendor/VendorRegistration';
import { VendorDashboard } from './components/vendor/VendorDashboard';
import { InventoryManagement } from './components/vendor/InventoryManagement';
import { StockUpdate } from './components/vendor/StockUpdate';
import { VendorAnalytics } from './components/vendor/VendorAnalytics';
import { AddProduct } from './components/vendor/AddProduct';

// Customer Components
import { CustomerHome } from './components/customer/CustomerHome';
import { SearchResults } from './components/customer/SearchResults';
import { VendorDetail } from './components/customer/VendorDetail';

type AppMode = 'selection' | 'vendor' | 'customer';
type VendorScreen = 'welcome' | 'registration' | 'dashboard' | 'inventory' | 'stock-update' | 'analytics' | 'add-product';
type CustomerScreen = 'home' | 'search' | 'vendor-detail';

export default function App() {
  const [appMode, setAppMode] = useState<AppMode>('selection');
  const [vendorScreen, setVendorScreen] = useState<VendorScreen>('welcome');
  const [customerScreen, setCustomerScreen] = useState<CustomerScreen>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [selectedVendorId, setSelectedVendorId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Vendor handlers
  const handleVendorRegistration = (data: any) => {
    console.log('Vendor registered:', data);
    setVendorScreen('dashboard');
  };

  const handleVendorNavigate = (screen: string) => {
    if (screen === 'inventory') {
      setVendorScreen('inventory');
    } else if (screen === 'analytics') {
      setVendorScreen('analytics');
    } else if (screen === 'add-product') {
      setVendorScreen('add-product');
    }
  };

  const handleEditProduct = (productId: string) => {
    setSelectedProductId(productId);
    setVendorScreen('stock-update');
  };

  const handleSaveStock = (data: any) => {
    console.log('Stock updated:', data);
    setVendorScreen('inventory');
  };

  const handleAddProduct = (data: any) => {
    console.log('Product added:', data);
    setVendorScreen('inventory');
  };

  // Customer handlers
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCustomerScreen('search');
  };

  const handleCategorySelect = (category: string) => {
    setSearchQuery(category);
    setCustomerScreen('search');
  };

  const handleVendorSelect = (vendorId: string) => {
    setSelectedVendorId(vendorId);
    setCustomerScreen('vendor-detail');
  };

  // Role Selection Screen
  if (appMode === 'selection') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#2E8B57] via-[#2563EB] to-[#8B4513] flex flex-col items-center justify-center p-6">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-3">SokoConnect</h1>
          <p className="text-xl text-white/90">Street Vendor Marketplace</p>
          <p className="text-sm text-white/70 mt-2">Rwanda • Tanzania • Kenya</p>
        </div>

        <div className="w-full max-w-md space-y-4">
          <button
            onClick={() => {
              setAppMode('vendor');
              setVendorScreen('welcome');
            }}
            className="w-full p-6 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#2E8B57] rounded-xl flex items-center justify-center">
                <Store className="w-8 h-8 text-white" />
              </div>
              <div className="text-left flex-1">
                <h2 className="text-xl font-bold text-gray-900 mb-1">
                  I'm a Vendor
                </h2>
                <p className="text-sm text-gray-600">
                  Manage my street business
                </p>
              </div>
            </div>
          </button>

          <button
            onClick={() => {
              setAppMode('customer');
              setCustomerScreen('home');
            }}
            className="w-full p-6 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#2563EB] rounded-xl flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-left flex-1">
                <h2 className="text-xl font-bold text-gray-900 mb-1">
                  I'm a Customer
                </h2>
                <p className="text-sm text-gray-600">
                  Find vendors near me
                </p>
              </div>
            </div>
          </button>
        </div>

        <div className="mt-12 text-white/80 text-sm text-center">
          <p>🌍 Empowering African Street Vendors</p>
          <p className="mt-2">📱 Mobile-First • 🌐 Works Offline • 💾 Low Data Usage</p>
        </div>
      </div>
    );
  }

  // Vendor App Flow
  if (appMode === 'vendor') {
    if (vendorScreen === 'welcome') {
      return (
        <VendorWelcome
          onRegister={() => setVendorScreen('registration')}
          onSwitchToCustomer={() => {
            setAppMode('customer');
            setCustomerScreen('home');
          }}
        />
      );
    }

    if (vendorScreen === 'registration') {
      return (
        <VendorRegistration
          onComplete={handleVendorRegistration}
          onBack={() => setVendorScreen('welcome')}
        />
      );
    }

    if (vendorScreen === 'dashboard') {
      return <VendorDashboard onNavigate={handleVendorNavigate} />;
    }

    if (vendorScreen === 'inventory') {
      return (
        <InventoryManagement
          onBack={() => setVendorScreen('dashboard')}
          onEditProduct={handleEditProduct}
          onAddProduct={() => setVendorScreen('add-product')}
        />
      );
    }

    if (vendorScreen === 'stock-update') {
      return (
        <StockUpdate
          productId={selectedProductId}
          onBack={() => setVendorScreen('inventory')}
          onSave={handleSaveStock}
        />
      );
    }

    // Placeholder screens
    if (vendorScreen === 'analytics') {
      return (
        <VendorAnalytics
          onBack={() => setVendorScreen('dashboard')}
        />
      );
    }

    if (vendorScreen === 'add-product') {
      return (
        <AddProduct
          onBack={() => setVendorScreen('dashboard')}
          onAddProduct={handleAddProduct}
        />
      );
    }
  }

  // Customer App Flow
  if (appMode === 'customer') {
    if (customerScreen === 'home') {
      return (
        <CustomerHome
          onSearch={handleSearch}
          onCategorySelect={handleCategorySelect}
        />
      );
    }

    if (customerScreen === 'search') {
      return (
        <SearchResults
          onBack={() => setCustomerScreen('home')}
          onVendorSelect={handleVendorSelect}
          searchQuery={searchQuery}
        />
      );
    }

    if (customerScreen === 'vendor-detail') {
      return (
        <VendorDetail
          vendorId={selectedVendorId}
          onBack={() => setCustomerScreen('search')}
        />
      );
    }
  }

  return null;
}