import { useState } from 'react';
import { ArrowLeft, Camera, Store, Phone, MapPin } from 'lucide-react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { PhotoUpload } from './PhotoUpload';

interface VendorRegistrationProps {
  onComplete: (data: any) => void;
  onBack: () => void;
}

export function VendorRegistration({ onComplete, onBack }: VendorRegistrationProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    businessName: '',
    vendorType: '',
    phone: '',
    password: '',
    photo: '',
  });

  const vendorTypes = [
    { id: 'food', label: 'Food Stall', icon: '🍲' },
    { id: 'mobile-money', label: 'Mobile Money', icon: '💰' },
    { id: 'nzamele', label: 'Nzamele', icon: '🥤' },
    { id: 'goods', label: 'Goods', icon: '🛍️' },
    { id: 'services', label: 'Services', icon: '🔧' },
  ];

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete(formData);
    }
  };

  const canProceed = () => {
    if (step === 1) return formData.businessName && formData.vendorType;
    if (step === 2) return formData.phone && formData.password;
    if (step === 3) return formData.photo;
    return false;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#2E8B57] text-white p-4">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">Vendor Registration</h1>
        </div>
        
        {/* Progress bar */}
        <div className="flex gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`flex-1 h-1 rounded-full ${
                s <= step ? 'bg-white' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-6">
        {/* Step 1: Business Info */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <Label htmlFor="businessName" className="text-gray-700 mb-2 block">
                Business Name *
              </Label>
              <Input
                id="businessName"
                placeholder="e.g., Mama Jane's Food Stall"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                className="h-12 text-base"
              />
            </div>

            <div>
              <Label className="text-gray-700 mb-3 block">Vendor Type *</Label>
              <div className="grid grid-cols-2 gap-3">
                {vendorTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setFormData({ ...formData, vendorType: type.id })}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      formData.vendorType === type.id
                        ? 'border-[#2E8B57] bg-green-50'
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div className="text-2xl mb-1">{type.icon}</div>
                    <div className="text-sm font-medium">{type.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Contact & Security */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <Label htmlFor="phone" className="text-gray-700 mb-2 block">
                Phone Number *
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+250 7XX XXX XXX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="h-12 text-base"
              />
              <p className="text-sm text-gray-500 mt-1">
                This will be your primary login
              </p>
            </div>

            <div>
              <Label htmlFor="password" className="text-gray-700 mb-2 block">
                Create Password *
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Minimum 6 characters"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="h-12 text-base"
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-900 mb-1">
                    Location Permission Needed
                  </p>
                  <p className="text-xs text-blue-700">
                    We'll ask for your location in the next step to help customers find you
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Profile Photo */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center mb-4">
              <Store className="w-12 h-12 text-[#2E8B57] mx-auto mb-3" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Add Your Business Photo
              </h2>
              <p className="text-gray-600">
                Help customers recognize your stall
              </p>
            </div>

            <PhotoUpload
              onPhotoSelect={(url) => setFormData({ ...formData, photo: url })}
              currentPhoto={formData.photo}
            />
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8">
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className="w-full py-4 bg-[#2E8B57] text-white rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#256e47] transition-colors"
          >
            {step === 3 ? 'Complete Registration' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
}
