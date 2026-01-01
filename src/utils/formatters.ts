import { format, formatDistanceToNow } from 'date-fns';

// export const formatDate = (date: string | Date, formatStr = 'PPP') => {
//   try {
//     return format(new Date(date), formatStr);
//   } catch {
//     return 'Invalid date';
//   }
// };

export const formatDate = (dateString: string, format: string = 'short'): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};


export const formatRelativeDate = (date: string | Date) => {
  try {
    return formatDistanceToNow(new Date(date), { addSuffix: true });
  } catch {
    return 'Invalid date';
  }
};

// export const formatCurrency = (amount: number, currency = 'USD') => {
//   return new Intl.NumberFormat('en-US', {
//     style: 'currency',
//     currency,
//   }).format(amount);
// };

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};


export const formatNumber = (num: number, decimals: number = 2): string => {
  return num.toFixed(decimals);
};

// export const formatNumber = (num: number, decimals = 2) => {
//   return num.toFixed(decimals);
// };

export const formatPercentage = (value: number): string => {
  return `${(value * 100).toFixed(1)}%`;
};

export const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

