const nextConfig = {
  transpilePackages: ['framer-motion'],
  webpack: (config) => {
    if (config.optimization.splitChunks && config.optimization.splitChunks.cacheGroups) {
      config.optimization.splitChunks.cacheGroups = {
        ...config.optimization.splitChunks.cacheGroups,
        charts: {
          test: /[\\/]components[\\/]charts[\\/]/,
          name: 'charts',
          chunks: 'all',
        },
        effects: {
          test: /[\\/]components[\\/]effects[\\/]/,
          name: 'effects',
          chunks: 'all',
        },
      };
    }
    return config;
  },
};

export default nextConfig;
