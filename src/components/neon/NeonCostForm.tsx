import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import NeonInput from './NeonInput';

const costFormSchema = z.object({
  costPrice: z.number().min(0, 'Cost price must be positive'),
  shipping: z.number().min(0, 'Shipping cost must be positive'),
  delivery: z.number().min(0, 'Delivery cost must be positive'),
});

type CostFormData = z.infer<typeof costFormSchema>;

interface NeonCostFormProps {
  onCostChange?: (total: number, data: CostFormData) => void;
  initialData?: Partial<CostFormData>;
}

const NeonCostForm: React.FC<NeonCostFormProps> = ({
  onCostChange,
  initialData,
}) => {
  const {
    register,
    watch,
    formState: { errors },
  } = useForm<CostFormData>({
    resolver: zodResolver(costFormSchema),
    defaultValues: {
      costPrice: initialData?.costPrice || 0,
      shipping: initialData?.shipping || 0,
      delivery: initialData?.delivery || 0,
    },
  });

  const watchedValues = watch();

  const costPrice = watchedValues.costPrice || 0;
  const shipping = watchedValues.shipping || 0;
  const delivery = watchedValues.delivery || 0;
  const total = costPrice + shipping + delivery;

  useEffect(() => {
    if (onCostChange) {
      onCostChange(total, watchedValues);
    }
  }, [total, watchedValues, onCostChange]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <NeonInput
            label="Cost Price"
            type="number"
            step="0.01"
            currencyPrefix="$"
            neonColor="yellow"
            placeholder="0.00"
            {...register('costPrice', { valueAsNumber: true })}
          />
          {errors.costPrice && (
            <p className="text-red-400 text-sm mt-1">{errors.costPrice.message}</p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <NeonInput
            label="Shipping Cost"
            type="number"
            step="0.01"
            currencyPrefix="$"
            neonColor="yellow"
            placeholder="0.00"
            {...register('shipping', { valueAsNumber: true })}
          />
          {errors.shipping && (
            <p className="text-red-400 text-sm mt-1">{errors.shipping.message}</p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <NeonInput
            label="Delivery Cost"
            type="number"
            step="0.01"
            currencyPrefix="$"
            neonColor="yellow"
            placeholder="0.00"
            {...register('delivery', { valueAsNumber: true })}
          />
          {errors.delivery && (
            <p className="text-red-400 text-sm mt-1">{errors.delivery.message}</p>
          )}
        </motion.div>
      </div>

      {/* Total Display */}
      <motion.div
        className="text-center p-6 rounded-lg border-2 transition-all duration-300 hover-lift"
        style={{
          borderColor: '#FFD700',
          boxShadow: `0 0 2px 0px #FFD700, 0 0 4px 1px #FFD700, 0 0 5px 0px #FFD700`,
          background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, rgba(255, 215, 0, 0.05) 100%)',
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        whileHover={{
          scale: 1.02,
          boxShadow: `0 0 4px 1px #FFD700, 0 0 8px 2px #FFD700, 0 0 12px 1px #FFD700`,
          y: -2
        }}
      >
        <motion.div
          key={total}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-gray-400 text-sm mb-2">Total Cost</p>
          <motion.p
            className="text-2xl md:text-3xl font-bold"
            style={{
              color: '#FFD700',
              textShadow: `0 0 2px #FFD700, 0 0 4px #FFD700`,
            }}
            animate={{
              textShadow: [
                `0 0 2px #FFD700, 0 0 4px #FFD700`,
                `0 0 3px #FFD700, 0 0 5px #FFD700`,
                `0 0 2px #FFD700, 0 0 4px #FFD700`,
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            ${total.toFixed(2)}
          </motion.p>
        </motion.div>

        {/* Breakdown */}
        <AnimatePresence>
          {total > 0 && (
            <motion.div
              className="mt-4 text-sm text-gray-400"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="flex justify-center space-x-4">
                <span>Cost: ${costPrice.toFixed(2)}</span>
                <span>Shipping: ${shipping.toFixed(2)}</span>
                <span>Delivery: ${delivery.toFixed(2)}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default NeonCostForm;