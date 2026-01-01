// import React, { useState, useCallback, useEffect, useRef } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Upload, Send } from 'lucide-react';
// import { toast } from 'react-toastify';
// import { gsap } from 'gsap';
// import NeonDropzone from '../neon/NeonDropzone';
// import NeonImagePreview from '../neon/NeonImagePreview';
// import NeonProgressBar from '../neon/NeonProgressBar';
// import NeonCostForm from '../neon/NeonCostForm';
// import NeonButton from '../neon/NeonButton';
// import NeonCard from '../neon/NeonCard';
// import { usePredictions } from '../../hooks/usePredictions';
// import type { UploadPredictionRequest, UploadPredictionResponse } from '../../types/api.types';

// interface CostData {
//   total: number;
//   costPrice: number;
//   shipping: number;
//   delivery: number;
// }

// interface CostFormData {
//   costPrice: number;
//   shipping: number;
//   delivery: number;
// }

// interface UploadZoneProps {
//   onUploadSuccess?: () => void;
// }

// const UploadZone: React.FC<UploadZoneProps> = ({ onUploadSuccess }) => {
//   const [selectedFile, setSelectedFile] = useState<File | null>(null);
//   const [preview, setPreview] = useState<string | null>(null);
//   const [costData, setCostData] = useState<CostData | null>(null);
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [isUploading, setIsUploading] = useState(false);

//   const progressCardRef = useRef<HTMLDivElement>(null);
//   const progressTextRef = useRef<HTMLHeadingElement>(null);
//   const progressDescRef = useRef<HTMLParagraphElement>(null);

//   const { uploadPrediction, isUploading: hookUploading } = usePredictions();

//   useEffect(() => {
//     if (isUploading && progressCardRef.current && progressTextRef.current && progressDescRef.current) {
//       const tl = gsap.timeline();

//       tl.fromTo(progressCardRef.current,
//         { scale: 0.8, opacity: 0 },
//         { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
//       )
//       .fromTo(progressTextRef.current,
//         { y: 20, opacity: 0 },
//         { y: 0, opacity: 1, duration: 0.3 },
//         '-=0.2'
//       )
//       .fromTo(progressDescRef.current,
//         { y: 20, opacity: 0 },
//         { y: 0, opacity: 1, duration: 0.3 },
//         '-=0.1'
//       );
//     }
//   }, [isUploading]);

//   const handleFileSelect = useCallback((file: File) => {
//     setSelectedFile(file);
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       setPreview(e.target?.result as string);
//     };
//     reader.readAsDataURL(file);
//   }, []);

//   const handleFileRemove = useCallback(() => {
//     setSelectedFile(null);
//     setPreview(null);
//   }, []);

//   const handleCostChange = useCallback((total: number, data: CostFormData) => {
//     setCostData({ total, ...data });
//   }, []);

//   const handleUpload = async () => {
//     if (!selectedFile) {
//       toast.error('Please select a file first');
//       return;
//     }

//     if (!costData || costData.total <= 0) {
//       toast.error('Please enter cost information');
//       return;
//     }

//     setIsUploading(true);
//     setUploadProgress(0);

//     try {
//       // Simulate progress
//       const progressInterval = setInterval(() => {
//         setUploadProgress(prev => {
//           if (prev >= 90) {
//             clearInterval(progressInterval);
//             return 90;
//           }
//           return prev + 10;
//         });
//       }, 200);

//       const uploadData: UploadPredictionRequest = {
//         file: selectedFile,
//         category: 'product', // Default category
//         description: `Product with cost: $${costData.total}`,
//       };

//       const result = await uploadPrediction(uploadData);

//       clearInterval(progressInterval);
//       setUploadProgress(100);

//       // Small delay for completion animation
//       setTimeout(() => {
//         setIsUploading(false);
//         setUploadProgress(0);
//         toast.success('Upload successful!');
//         onUploadSuccess?.();
//       }, 1000);

//     } catch (error) {
//       setIsUploading(false);
//       setUploadProgress(0);
//       const errorMessage = error instanceof Error ? error.message : 'Upload failed';
//       toast.error(errorMessage);
//     }
//   };

//   const canUpload = selectedFile && costData && costData.total > 0 && !isUploading && !hookUploading;

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6 }}
//       className="space-y-6"
//     >
//       <NeonCard borderColor="yellow" particleEffect>
//         <div className="space-y-6">
//           {/* Header */}
//           <div className="text-center">
//             <motion.div
//               initial={{ scale: 0 }}
//               animate={{ scale: 1 }}
//               transition={{ duration: 0.5, delay: 0.2 }}
//             >
//               <Upload size={48} className="text-neon-blue mx-auto mb-4" />
//             </motion.div>
//             <h3 className="text-2xl font-bold text-white mb-2">Upload Product Image</h3>
//             <p className="text-gray-400">
//               Upload your product image and enter cost details for price prediction
//             </p>
//           </div>

//           {/* Dropzone */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.3 }}
//           >
//             <NeonDropzone
//               glowColor="yellow"
//               particleAttraction
//               previewGlow
//               onFileSelect={handleFileSelect}
//               onFileRemove={handleFileRemove}
//             />
//           </motion.div>

//           {/* Preview and Cost Form Row */}
//           <AnimatePresence>
//             {selectedFile && preview && (
//               <motion.div
//                 className="grid grid-cols-1 lg:grid-cols-2 gap-6"
//                 initial={{ opacity: 0, height: 0 }}
//                 animate={{ opacity: 1, height: 'auto' }}
//                 exit={{ opacity: 0, height: 0 }}
//                 transition={{ duration: 0.5 }}
//               >
//                 {/* Image Preview */}
//                 <motion.div
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ duration: 0.5, delay: 0.2 }}
//                 >
//                   <NeonCard borderColor="yellow" innerGlow>
//                     <div className="text-center">
//                       <h4 className="text-lg font-semibold text-white mb-4">Image Preview</h4>
//                       <NeonImagePreview
//                         image={preview}
//                         overlayColor="yellow"
//                         borderGlow
//                         scanLines
//                         width={250}
//                         height={250}
//                       />
//                     </div>
//                   </NeonCard>
//                 </motion.div>

//                 {/* Cost Form */}
//                 <motion.div
//                   initial={{ opacity: 0, x: 20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ duration: 0.5, delay: 0.3 }}
//                 >
//                   <NeonCard borderColor="yellow" innerGlow>
//                     <div className="text-center mb-4">
//                       <h4 className="text-lg font-semibold text-white">Cost Information</h4>
//                       <p className="text-gray-400 text-sm">Enter your product costs</p>
//                     </div>
//                     <NeonCostForm onCostChange={handleCostChange} />
//                   </NeonCard>
//                 </motion.div>
//               </motion.div>
//             )}
//           </AnimatePresence>

//           {/* Progress Bar */}
//           <AnimatePresence>
//             {isUploading && (
//               <motion.div
//                 ref={progressCardRef}
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0, scale: 0.9 }}
//                 transition={{ duration: 0.3 }}
//               >
//                 <NeonCard borderColor="yellow" particleEffect>
//                   <div className="text-center space-y-4">
//                     <h4 ref={progressTextRef} className="text-lg font-semibold text-white">Uploading...</h4>
//                     <NeonProgressBar
//                       progress={uploadProgress}
//                       gradient
//                       showParticles
//                       pulseOnComplete={false}
//                       glowColor="yellow"
//                       height={12}
//                     />
//                     <p ref={progressDescRef} className="text-gray-400 text-sm">
//                       {uploadProgress < 100 ? 'Processing your image...' : 'Upload complete!'}
//                     </p>
//                   </div>
//                 </NeonCard>
//               </motion.div>
//             )}
//           </AnimatePresence>

//           {/* Upload Button */}
//           <AnimatePresence>
//             {selectedFile && !isUploading && (
//               <motion.div
//                 className="text-center"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -20 }}
//                 transition={{ duration: 0.5, delay: 0.4 }}
//               >
//                 <NeonButton
//                   glowColor="yellow"
//                   pulseSpeed={canUpload ? 2 : 0}
//                   size="sm"
//                   onClick={handleUpload}
//                   disabled={!canUpload}
//                 >
//                   <Send size={20} className="m-2 pr-5" />
//                   {canUpload ? 'Upload & Predict' : 'Complete Form to Upload'}
//                 </NeonButton>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </NeonCard>
//     </motion.div>
//   );
// };

// export default UploadZone;


import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Send, X, Image as ImageIcon } from 'lucide-react';
import { toast } from 'react-toastify';
import { usePredictions } from '../../hooks/usePredictions';
import type { UploadPredictionRequest, UploadPredictionResponse } from '../../types/api.types';

interface CostFormData {
  costPrice: number;
  shippingFee: number;
  deliveryCharge: number;
}

interface UploadZoneProps {
  onUploadSuccess?: (result: UploadPredictionResponse) => void;
}

const UploadZone: React.FC<UploadZoneProps> = ({ onUploadSuccess }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [costData, setCostData] = useState<CostFormData>({
    costPrice: 0,
    shippingFee: 0,
    deliveryCharge: 0,
  });
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const { uploadPrediction } = usePredictions();

  // Handle drag events
  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileSelect = useCallback((file: File) => {
    if (!file.type.match('image.*')) {
      toast.error('Please select an image file (JPEG, PNG, etc.)');
      return;
    }
    
    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      toast.error('File size must be less than 10MB');
      return;
    }
    
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleFileRemove = useCallback(() => {
    setSelectedFile(null);
    setPreview(null);
  }, []);

  const handleCostChange = useCallback((field: keyof CostFormData, value: string) => {
    const numValue = value === '' ? 0 : parseFloat(value);
    setCostData(prev => ({
      ...prev,
      [field]: numValue
    }));
  }, []);

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error('Please select a product image');
      return;
    }

    // Validate cost data
    if (costData.costPrice <= 0) {
      toast.error('Please enter a valid cost price');
      return;
    }

    setIsUploading(true);

    try {
      const uploadData: UploadPredictionRequest = {
        file: selectedFile,
        cost_price: costData.costPrice,
        shipping_fee: costData.shippingFee,
        delivery_charge: costData.deliveryCharge,
      };

      const result = await uploadPrediction(uploadData);
      
      toast.success('Price prediction completed successfully!');
      
      // Reset form
      setSelectedFile(null);
      setPreview(null);
      setCostData({
        costPrice: 0,
        shippingFee: 0,
        deliveryCharge: 0,
      });
      
      // Pass result to parent
      onUploadSuccess?.(result);

    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message || 'Upload failed';
      toast.error(`Upload failed: ${errorMessage}`);
    } finally {
      setIsUploading(false);
    }
  };

  const totalCost = costData.costPrice + costData.shippingFee + costData.deliveryCharge;
  const canUpload = selectedFile && costData.costPrice > 0 && !isUploading;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
        <div className="space-y-6">
          {/* Header */}
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block p-3 bg-yellow-500/10 rounded-full mb-4"
            >
              <Upload size={32} className="text-yellow-500" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-2">Upload Product Image</h3>
            <p className="text-gray-400">
              Upload your product image and enter cost details for intelligent price prediction
            </p>
          </div>

          {/* Dropzone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div
              ref={dropZoneRef}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-300 ${
                dragActive 
                  ? 'border-yellow-500 bg-yellow-500/10' 
                  : 'border-gray-600 hover:border-yellow-400 hover:bg-gray-700/50'
              }`}
              onClick={() => fileInputRef.current?.click()}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
              />
              
              {!selectedFile ? (
                <>
                  <ImageIcon size={48} className="text-gray-400 mx-auto mb-4" />
                  <p className="text-white font-medium mb-2">
                    Drag & drop your product image here
                  </p>
                  <p className="text-gray-400 text-sm mb-4">
                    or click to browse files
                  </p>
                  <p className="text-gray-500 text-xs">
                    Supports: JPG, PNG, JPEG • Max 10MB
                  </p>
                </>
              ) : (
                <div className="relative">
                  <img
                    src={preview || ''}
                    alt="Preview"
                    className="max-h-48 mx-auto rounded-lg mb-4"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleFileRemove();
                    }}
                    className="absolute top-2 right-2 p-2 bg-red-500/80 hover:bg-red-500 rounded-full transition-colors"
                  >
                    <X size={20} className="text-white" />
                  </button>
                  <p className="text-white font-medium">{selectedFile.name}</p>
                  <p className="text-gray-400 text-sm">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Cost Information Form */}
          <AnimatePresence>
            {selectedFile && (
              <motion.div
                className="bg-gray-700/30 rounded-lg p-6"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center mb-6">
                  <h4 className="text-lg font-semibold text-white">Cost Information</h4>
                  <p className="text-gray-400 text-sm">Enter your product costs for accurate price prediction</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Product Cost Price ($)
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={costData.costPrice || ''}
                      onChange={(e) => handleCostChange('costPrice', e.target.value)}
                      className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors"
                      placeholder="Enter product cost"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">
                        Shipping Fee ($)
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={costData.shippingFee || ''}
                        onChange={(e) => handleCostChange('shippingFee', e.target.value)}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors"
                        placeholder="Shipping cost"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">
                        Delivery Charge ($)
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={costData.deliveryCharge || ''}
                        onChange={(e) => handleCostChange('deliveryCharge', e.target.value)}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors"
                        placeholder="Delivery cost"
                      />
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-600">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 font-medium">Total Cost:</span>
                      <span className="text-2xl font-bold text-yellow-500">
                        ${totalCost.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Upload Button */}
          <AnimatePresence>
            {selectedFile && (
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <button
                  onClick={handleUpload}
                  disabled={!canUpload || isUploading}
                  className={`px-8 py-3 rounded-lg font-semibold text-white transition-all duration-300 flex items-center justify-center mx-auto space-x-2 ${
                    canUpload
                      ? 'bg-yellow-500 hover:bg-yellow-600 shadow-lg hover:shadow-xl'
                      : 'bg-gray-700 cursor-not-allowed opacity-50'
                  } ${isUploading ? 'opacity-75' : ''}`}
                >
                  {isUploading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Upload & Predict Price</span>
                    </>
                  )}
                </button>
                
                {!canUpload && !isUploading && costData.costPrice <= 0 && (
                  <p className="text-gray-400 text-sm mt-2">
                    Please enter a valid cost price to continue
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default UploadZone;