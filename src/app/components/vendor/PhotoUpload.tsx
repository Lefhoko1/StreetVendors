import { Camera, Image, Upload } from 'lucide-react';
import { useState } from 'react';

interface PhotoUploadProps {
  onPhotoSelect: (url: string) => void;
  currentPhoto?: string;
}

export function PhotoUpload({ onPhotoSelect, currentPhoto }: PhotoUploadProps) {
  const [preview, setPreview] = useState(currentPhoto || '');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreview(result);
        onPhotoSelect(result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full">
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        id="photo-upload"
      />
      
      {preview ? (
        <div className="relative w-full aspect-square rounded-lg overflow-hidden border-2 border-dashed border-gray-300">
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
          <label
            htmlFor="photo-upload"
            className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer"
          >
            <div className="text-white text-center">
              <Camera className="w-8 h-8 mx-auto mb-2" />
              <span className="text-sm">Change Photo</span>
            </div>
          </label>
        </div>
      ) : (
        <label
          htmlFor="photo-upload"
          className="w-full aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-[#2E8B57] hover:bg-green-50 transition-all"
        >
          <Camera className="w-12 h-12 text-gray-400 mb-3" />
          <span className="text-gray-600 mb-1">Take Photo</span>
          <span className="text-sm text-gray-400">or</span>
          <div className="flex items-center gap-2 text-[#2E8B57] mt-1">
            <Image className="w-5 h-5" />
            <span>Choose from Gallery</span>
          </div>
        </label>
      )}
    </div>
  );
}
