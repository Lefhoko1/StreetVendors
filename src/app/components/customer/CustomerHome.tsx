import { useState } from 'react';
import { Search, MapPin, Utensils, Coffee, Banknote, Smartphone, ShoppingBag, Store, Heart, User } from 'lucide-react';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';

interface CustomerHomeProps {
  onSearch: (query: string) => void;
  onCategorySelect: (category: string) => void;
}

export function CustomerHome({ onSearch, onCategorySelect }: CustomerHomeProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'nzamele', label: 'Nzamele', icon: Coffee, color: 'bg-orange-100 text-orange-700' },
    { id: 'orange-money', label: 'Orange Money', icon: Banknote, color: 'bg-orange-100 text-orange-700' },
    { id: 'airtel-money', label: 'Airtel Money', icon: Smartphone, color: 'bg-red-100 text-red-700' },
    { id: 'food', label: 'Fast Food', icon: Utensils, color: 'bg-green-100 text-green-700' },
    { id: 'groceries', label: 'Groceries', icon: ShoppingBag, color: 'bg-blue-100 text-blue-700' },
    { id: 'all', label: 'All Vendors', icon: Store, color: 'bg-purple-100 text-purple-700' },
  ];

  const recentVendors = [
    {
      id: '1',
      name: "Mama Jane's Stall",
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400',
      distance: '0.3 km',
    },
    {
      id: '2',
      name: 'Quick Nzamele',
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
      distance: '0.5 km',
    },
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#2563EB] to-[#1d4ed8] text-white p-6 pb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold mb-1">SokoNear</h1>
            <p className="text-sm text-white/80">Find vendors near you</p>
          </div>
          <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <User className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="What are you looking for?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="pl-12 h-14 bg-white border-0 shadow-lg text-base"
          />
        </div>

        {/* Near Me Button */}
        <button
          onClick={() => onCategorySelect('nearby')}
          className="w-full mt-3 py-3 bg-white/20 backdrop-blur-sm text-white rounded-lg flex items-center justify-center gap-2 hover:bg-white/30 transition-colors"
        >
          <MapPin className="w-5 h-5" />
          <span className="font-medium">Near Me Now</span>
        </button>
      </div>

      <div className="px-4 -mt-4">
        {/* Categories Grid */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-6">
          <h2 className="font-semibold text-gray-900 mb-3">Quick Search</h2>
          <div className="grid grid-cols-3 gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => onCategorySelect(category.id)}
                  className={`${category.color} p-3 rounded-lg flex flex-col items-center gap-2 hover:opacity-80 transition-opacity`}
                >
                  <Icon className="w-6 h-6" />
                  <span className="text-xs font-medium text-center leading-tight">
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Popular Services */}
        <div className="mb-6">
          <h2 className="font-semibold text-gray-900 mb-3">Popular Right Now</h2>
          <div className="flex gap-2 overflow-x-auto pb-2">
            <Badge className="bg-[#10B981] hover:bg-[#059669] whitespace-nowrap cursor-pointer">
              🥤 Nzamele Available
            </Badge>
            <Badge className="bg-[#F59E0B] hover:bg-[#d97706] whitespace-nowrap cursor-pointer">
              💰 Orange Money
            </Badge>
            <Badge className="bg-[#2563EB] hover:bg-[#1d4ed8] whitespace-nowrap cursor-pointer">
              🍔 Fresh Food
            </Badge>
          </div>
        </div>

        {/* Recently Viewed */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-gray-900">Recently Viewed</h2>
            <button className="text-sm text-[#2563EB]">See All</button>
          </div>
          <div className="space-y-3">
            {recentVendors.map((vendor) => (
              <div
                key={vendor.id}
                onClick={() => onSearch(vendor.name)}
                className="bg-white rounded-lg p-3 flex gap-3 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
              >
                <img
                  src={vendor.image}
                  alt={vendor.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">{vendor.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{vendor.distance}</span>
                  </div>
                </div>
                <button className="self-center">
                  <Heart className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3">
        <div className="flex justify-around max-w-md mx-auto">
          <button className="flex flex-col items-center gap-1 text-[#2563EB]">
            <Store className="w-6 h-6" />
            <span className="text-xs font-medium">Home</span>
          </button>
          <button 
            onClick={() => onSearch('')}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Search className="w-6 h-6" />
            <span className="text-xs">Search</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <Heart className="w-6 h-6" />
            <span className="text-xs">Favorites</span>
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
