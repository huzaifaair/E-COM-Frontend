import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X } from 'lucide-react';

interface NeonDropzoneProps {
  glowColor?: 'yellow';
  particleAttraction?: boolean;
  previewGlow?: boolean;
  onFileSelect?: (file: File) => void;
  onFileRemove?: () => void;
  acceptedFileTypes?: string;
  maxSize?: number;
}

const NeonDropzone: React.FC<NeonDropzoneProps> = ({
  glowColor = 'yellow',
  particleAttraction = true,
  previewGlow = true,
  onFileSelect,
  onFileRemove,
  acceptedFileTypes = 'image/*',
  maxSize = 10 * 1024 * 1024, // 10MB
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);

  const colorMap = {
    yellow: '#FFD700',
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      onFileSelect?.(file);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive: dropzoneDragActive } = useDropzone({
    onDrop,
    accept: { [acceptedFileTypes]: [] },
    maxSize,
    multiple: false,
  });

  const rootProps = getRootProps();

  const handleRemove = () => {
    setSelectedFile(null);
    setPreview(null);
    onFileRemove?.();
  };

  const borderGlow = `0 0 2px 0px ${colorMap[glowColor]}, 0 0 4px 1px ${colorMap[glowColor]}, 0 0 5px 0px ${colorMap[glowColor]}`;
  const dragGlow = `0 0 3px 1px ${colorMap[glowColor]}, 0 0 5px 2px ${colorMap[glowColor]}`;

  return (
    <div className="relative">
      <div {...rootProps}>
        <motion.div
          className="relative border-2 border-dashed rounded-lg p-4 md:p-8 text-center cursor-pointer transition-all duration-300 overflow-hidden"
          style={{
            borderColor: colorMap[glowColor],
            boxShadow: dropzoneDragActive ? dragGlow : borderGlow,
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <input {...getInputProps()} />

        {/* Particle Effects */}
        {particleAttraction && (
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full"
                style={{
                  backgroundColor: colorMap[glowColor],
                  boxShadow: `0 0 3px ${colorMap[glowColor]}`,
                }}
                initial={{
                  x: Math.random() * 100 + '%',
                  y: Math.random() * 100 + '%',
                  opacity: 0,
                }}
                animate={{
                  x: dropzoneDragActive ? '50%' : Math.random() * 100 + '%',
                  y: dropzoneDragActive ? '50%' : Math.random() * 100 + '%',
                  opacity: dropzoneDragActive ? 1 : 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.02,
                }}
              />
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          {selectedFile ? (
            <motion.div
              key="file-selected"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex flex-col items-center space-y-4"
            >
              {preview && (
                <motion.div
                  className="relative"
                  style={{
                    boxShadow: previewGlow ? `0 0 2px 0px ${colorMap[glowColor]}, 0 0 4px 1px ${colorMap[glowColor]}` : undefined,
                  }}
                >
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-lg"
                  />
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemove();
                    }}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X size={14} className="text-white" />
                  </motion.button>
                </motion.div>
              )}
              <div>
                <p className="text-white font-semibold">{selectedFile.name}</p>
                <p className="text-gray-400 text-sm">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="drop-zone"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center space-y-4"
            >
              <motion.div
                animate={{
                  scale: dropzoneDragActive ? [1, 1.1, 1] : 1,
                  rotate: dropzoneDragActive ? [0, 5, -5, 0] : 0,
                }}
                transition={{ duration: 0.3 }}
              >
                <Upload size={48} style={{ color: colorMap[glowColor] }} />
              </motion.div>
              <div>
                <p className="text-white text-lg font-semibold">
                  {dropzoneDragActive ? 'Drop your image here' : 'Drag & drop an image'}
                </p>
                <p className="text-gray-400 text-sm mt-2">
                  or click to browse files
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  Max size: {(maxSize / 1024 / 1024).toFixed(0)}MB
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default NeonDropzone;