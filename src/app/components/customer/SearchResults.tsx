import { useState } from 'react';
import { ArrowLeft, Map, List, Search } from 'lucide-react';
import { VendorCard } from '../vendor/VendorCard';
import { Badge } from '../ui/badge';

interface SearchResultsProps {
  onBack: () => void;
  onVendorSelect: (vendorId: string) => void;
  searchQuery?: string;
}

export function SearchResults({ onBack, onVendorSelect, searchQuery }: SearchResultsProps) {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [filters, setFilters] = useState({
    openNow: false,
    hasNzamele: false,
    hasOrangeMoney: false,
  });

  const vendors = [
    {
      id: '1',
      name: "Mama Jane's Food Stall",
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400',
      rating: 4.8,
      distance: '0.3 km',
      isOpen: true,
      services: ['Food', 'Drinks'],
      hasNzamele: true,
      hasOrangeMoney: false,
    },
    {
      id: '2',
      name: 'Quick Nzamele Stand',
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
      rating: 4.9,
      distance: '0.5 km',
      isOpen: true,
      services: ['Nzamele', 'Juice'],
      hasNzamele: true,
      hasOrangeMoney: true,
    },
    {
      id: '3',
      name: 'Mobile Money Corner',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400',
      rating: 4.6,
      distance: '0.7 km',
      isOpen: true,
      services: ['Mobile Money', 'Airtime'],
      hasNzamele: false,
      hasOrangeMoney: true,
    },
    {
      id: '4',
      name: 'Fresh Groceries',
      image: 'https://images.unsplash.com/photo-1543168256-418811576931?w=400',
      rating: 4.5,
      distance: '1.2 km',
      isOpen: false,
      services: ['Groceries', 'Vegetables'],
      hasNzamele: false,
      hasOrangeMoney: false,
    },
  ];

  const filteredVendors = vendors.filter(vendor => {
    if (filters.openNow && !vendor.isOpen) return false;
    if (filters.hasNzamele && !vendor.hasNzamele) return false;
    if (filters.hasOrangeMoney && !vendor.hasOrangeMoney) return false;
    return true;
  });

  const toggleFilter = (filter: keyof typeof filters) => {
    setFilters({ ...filters, [filter]: !filters[filter] });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#2563EB] text-white p-4">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-semibold">Vendors Near You</h1>
            {searchQuery && (
              <p className="text-sm text-white/80">Results for "{searchQuery}"</p>
            )}
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('list')}
            className={`flex-1 py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors ${
              viewMode === 'list'
                ? 'bg-white text-[#2563EB]'
                : 'bg-white/20 text-white'
            }`}
          >
            <List className="w-5 h-5" />
            <span>List</span>
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`flex-1 py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors ${
              viewMode === 'map'
                ? 'bg-white text-[#2563EB]'
                : 'bg-white/20 text-white'
            }`}
          >
            <Map className="w-5 h-5" />
            <span>Map</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex gap-2 overflow-x-auto pb-1">
          <Badge
            onClick={() => toggleFilter('openNow')}
            className={`cursor-pointer whitespace-nowrap ${
              filters.openNow
                ? 'bg-[#10B981] hover:bg-[#059669]'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Open Now
          </Badge>
          <Badge
            onClick={() => toggleFilter('hasNzamele')}
            className={`cursor-pointer whitespace-nowrap ${
              filters.hasNzamele
                ? 'bg-[#10B981] hover:bg-[#059669]'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Has Nzamele
          </Badge>
          <Badge
            onClick={() => toggleFilter('hasOrangeMoney')}
            className={`cursor-pointer whitespace-nowrap ${
              filters.hasOrangeMoney
                ? 'bg-[#F59E0B] hover:bg-[#d97706]'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Has Orange Money
          </Badge>
        </div>
      </div>

      {/* Results Count */}
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
        <p className="text-sm text-gray-600">
          Found <span className="font-semibold text-gray-900">{filteredVendors.length}</span> vendors
        </p>
      </div>

      {/* Vendors List */}
      {viewMode === 'list' ? (
        <div className="p-4 space-y-4">
          {filteredVendors.map((vendor) => (
            <VendorCard
              key={vendor.id}
              vendor={vendor}
              onClick={() => onVendorSelect(vendor.id)}
            />
          ))}

          {filteredVendors.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600 mb-1">No vendors found</p>
              <p className="text-sm text-gray-500">Try adjusting your filters</p>
            </div>
          )}
        </div>
      ) : (
        <div className="relative h-[calc(100vh-280px)]">
          <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
            <div className="text-center">
              <Map className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">Map View</p>
              <p className="text-sm text-gray-500 mt-1">
                {filteredVendors.length} vendors in this area
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
