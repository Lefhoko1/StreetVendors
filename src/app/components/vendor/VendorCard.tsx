import { MapPin, Star, Phone, Navigation } from 'lucide-react';
import { Badge } from '../ui/badge';

interface VendorCardProps {
  vendor: {
    id: string;
    name: string;
    image: string;
    rating: number;
    distance: string;
    isOpen: boolean;
    services: string[];
    hasNzamele?: boolean;
    hasOrangeMoney?: boolean;
  };
  onClick?: () => void;
}

export function VendorCard({ vendor, onClick }: VendorCardProps) {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="relative h-32">
        <img 
          src={vendor.image} 
          alt={vendor.name}
          className="w-full h-full object-cover"
        />
        <Badge 
          className={`absolute top-2 right-2 ${vendor.isOpen ? 'bg-[#10B981]' : 'bg-gray-500'}`}
        >
          {vendor.isOpen ? 'Open' : 'Closed'}
        </Badge>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1">{vendor.name}</h3>
        
        <div className="flex items-center gap-3 text-sm text-gray-600 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span>{vendor.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{vendor.distance}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {vendor.hasNzamele && (
            <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
              ✅ Nzamele
            </Badge>
          )}
          {vendor.hasOrangeMoney && (
            <Badge variant="outline" className="text-xs bg-orange-50 text-orange-700 border-orange-200">
              🟧 Orange Money
            </Badge>
          )}
        </div>

        <div className="flex gap-2">
          <button 
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#2563EB] text-white rounded-lg hover:bg-[#1d4ed8] transition-colors"
            onClick={(e) => { e.stopPropagation(); }}
          >
            <Phone className="w-4 h-4" />
            <span>Call</span>
          </button>
          <button 
            className="flex items-center justify-center px-4 py-2 border border-[#2563EB] text-[#2563EB] rounded-lg hover:bg-blue-50 transition-colors"
            onClick={(e) => { e.stopPropagation(); }}
          >
            <Navigation className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
