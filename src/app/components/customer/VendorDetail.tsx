import { useState } from 'react';
import { ArrowLeft, Phone, Navigation, Heart, Star, MapPin, Clock, Share, RefreshCw } from 'lucide-react';
import { Badge } from '../ui/badge';
import { StockIndicator } from '../vendor/StockIndicator';

interface VendorDetailProps {
  vendorId: string;
  onBack: () => void;
}

export function VendorDetail({ vendorId, onBack }: VendorDetailProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  // Mock vendor data
  const vendor = {
    id: vendorId,
    name: "Mama Jane's Food Stall",
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',
    rating: 4.8,
    reviews: 127,
    distance: '0.3 km',
    isOpen: true,
    openHours: '6:00 AM - 9:00 PM',
    phone: '+250 788 123 456',
    services: ['Nzamele', 'Orange Money', 'Food & Drinks'],
  };

  const products = [
    {
      id: '1',
      name: 'Coca Cola 500ml',
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400',
      price: 500,
      stock: 24,
      inStock: true,
    },
    {
      id: '2',
      name: 'Fanta Orange 500ml',
      image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=400',
      price: 500,
      stock: 3,
      inStock: true,
    },
    {
      id: '3',
      name: 'Nzamele - Passion Fruit',
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
      price: 300,
      stock: 15,
      inStock: true,
    },
    {
      id: '4',
      name: 'Chapati',
      image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
      price: 200,
      stock: 0,
      inStock: false,
    },
  ];

  const availability = [
    { item: 'Nzamele', status: 'available', color: 'text-green-700 bg-green-50' },
    { item: 'Orange Money', status: 'available', color: 'text-green-700 bg-green-50' },
    { item: 'Fanta 500ml', status: 'low', stock: 3, color: 'text-orange-700 bg-orange-50' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Image */}
      <div className="relative h-56">
        <img
          src={vendor.image}
          alt={vendor.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Header Actions */}
        <button
          onClick={onBack}
          className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-gray-900" />
        </button>
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-900'
            }`}
          />
        </button>

        {/* Status Badge */}
        <Badge
          className={`absolute bottom-4 left-4 ${
            vendor.isOpen ? 'bg-[#10B981]' : 'bg-gray-500'
          }`}
        >
          {vendor.isOpen ? 'Open Now' : 'Closed'}
        </Badge>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* Vendor Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{vendor.name}</h1>
          
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{vendor.rating}</span>
              <span className="text-gray-400">({vendor.reviews})</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{vendor.distance}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <Clock className="w-4 h-4" />
            <span>{vendor.openHours}</span>
          </div>

          {/* Service Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {vendor.services.map((service) => (
              <Badge key={service} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                {service}
              </Badge>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#2563EB] text-white rounded-lg hover:bg-[#1d4ed8] transition-colors">
              <Phone className="w-5 h-5" />
              <span className="font-medium">Call Now</span>
            </button>
            <button className="flex items-center justify-center px-4 py-3 border-2 border-[#2563EB] text-[#2563EB] rounded-lg hover:bg-blue-50 transition-colors">
              <Navigation className="w-5 h-5" />
            </button>
            <button className="flex items-center justify-center px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Share className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Real-Time Availability */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-gray-900">Real-Time Availability</h2>
            <button className="flex items-center gap-1 text-sm text-[#2563EB]">
              <RefreshCw className="w-4 h-4" />
              <span>Refresh</span>
            </button>
          </div>

          <div className="space-y-2">
            {availability.map((item) => (
              <div
                key={item.item}
                className={`flex items-center justify-between p-3 rounded-lg ${item.color}`}
              >
                <span className="font-medium">{item.item}</span>
                <div className="flex items-center gap-2">
                  {item.status === 'available' && <span className="text-sm">✅ Available</span>}
                  {item.status === 'low' && (
                    <span className="text-sm">⚠️ Low Stock ({item.stock} left)</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-500 mt-2">Last updated: 5 minutes ago</p>
        </div>

        {/* Products */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-900 mb-3">Available Products</h2>
          
          <div className="space-y-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-[#2E8B57] font-bold mb-1">
                    {product.price.toLocaleString()} RWF
                  </p>
                  <div className="flex items-center gap-2">
                    {product.inStock ? (
                      product.stock < 5 ? (
                        <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 text-xs">
                          Low Stock
                        </Badge>
                      ) : (
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-xs">
                          In Stock
                        </Badge>
                      )
                    ) : (
                      <Badge className="bg-red-100 text-red-700 hover:bg-red-100 text-xs">
                        Out of Stock
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
