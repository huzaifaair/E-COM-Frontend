import { Metadata } from 'next';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import HowItWorksSection from '../components/HowItWorksSection';
import StatsSection from '../components/StatsSection';
import CTASection from '../components/CTASection';

export const metadata: Metadata = {
  title: 'E-Com Price Genius - AI-Powered Price Prediction for Smart Selling',
  description: 'Revolutionize your e-commerce pricing strategy with AI-powered price predictions. Get real-time market analysis, competitor tracking, and smart recommendations.',
  keywords: 'e-commerce, price prediction, AI, market analysis, pricing strategy',
  openGraph: {
    title: 'E-Com Price Genius',
    description: 'AI-Powered Price Prediction for Smart Selling',
    type: 'website',
  },
};

export default function Home() {
  const features = [
    {
      title: 'AI Image Recognition',
      description: 'Upload product images and let our AI instantly identify and analyze your items for accurate pricing.',
      icon: '🖼️',
    },
    {
      title: 'Real-time Market Analysis',
      description: 'Get live market data and trends to understand current pricing dynamics across platforms.',
      icon: '📊',
    },
    {
      title: 'Profit Margin Calculator',
      description: 'Calculate optimal pricing to maximize profits while staying competitive in the market.',
      icon: '💰',
    },
    {
      title: 'Competitor Price Tracking',
      description: 'Monitor competitor prices in real-time and adjust your strategy accordingly.',
      icon: '👀',
    },
    {
      title: 'Smart Price Recommendations',
      description: 'Receive AI-generated price suggestions based on market data and your business',
      icon: '🤖',
    },
    {
      title: 'Secure & Private',
      description: 'Your data is encrypted and secure. We prioritize your privacy and business.',
      icon: '🔒',
    },
  ];

  const howItWorks = [
    {
      step: 1,
      title: 'Upload Your Product',
      description: 'Simply upload product images or enter details to get started with price analysis.',
    },
    {
      step: 2,
      title: 'AI Analysis',
      description: 'Our advanced AI analyzes market trends, competitor prices, and product data.',
    },
    {
      step: 3,
      title: 'Get Predictions',
      description: 'Receive detailed price predictions with confidence scores and market insights.',
    },
    {
      step: 4,
      title: 'Sell Smarter',
      description: 'Implement optimal pricing strategies to maximize profits and sales.',
    },
  ];


  return (
    <div className="min-h-screen overflow-x-hidden">
      <HeroSection />

      <FeaturesSection features={features} />

      <HowItWorksSection howItWorks={howItWorks} />

      <StatsSection />

      <CTASection />
    </div>
  );
}