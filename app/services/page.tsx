import { Button } from '@/components/ui/button';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { services } from '@/lib/data';
import {
  Package,
  Zap,
  Globe,
  Truck,
  Navigation as NavigationIcon,
  Headphones,
  Clock,
  Shield,
  Smartphone,
  BarChart3,
  ArrowRight,
} from 'lucide-react';

const iconMap: { [key: string]: React.ReactNode } = {
  Package: <Package size={32} />,
  Zap: <Zap size={32} />,
  Globe: <Globe size={32} />,
  Truck: <Truck size={32} />,
  Navigation: <NavigationIcon size={32} />,
  Headphones: <Headphones size={32} />,
};

const serviceDetails = [
  {
    id: 1,
    title: 'Standard Delivery',
    description: 'Our reliable standard delivery service ensures your packages reach their destination safely.',
    features: [
      'Delivery in 5-7 business days',
      'Tracking included',
      'Package insurance available',
      'Nationwide coverage',
      'Affordable pricing',
    ],
    icon: 'Package',
  },
  {
    id: 2,
    title: 'Express Delivery',
    description: 'For time-sensitive shipments, our express service guarantees fast delivery.',
    features: [
      'Next-day and overnight options',
      'Real-time GPS tracking',
      'Priority handling',
      'Guaranteed delivery times',
      'Premium packaging',
    ],
    icon: 'Zap',
  },
  {
    id: 3,
    title: 'International Shipping',
    description: 'Send packages anywhere in the world with our comprehensive international service.',
    features: [
      'Coverage to 200+ countries',
      'Customs clearance handled',
      'International insurance',
      'Multilingual support',
      'Door-to-door delivery',
    ],
    icon: 'Globe',
  },
  {
    id: 4,
    title: 'Logistics Solutions',
    description: 'Enterprise-grade shipping solutions for businesses of all sizes.',
    features: [
      'Bulk shipping discounts',
      'Dedicated account manager',
      'API integration available',
      'Custom routing options',
      'Volume-based pricing',
    ],
    icon: 'Truck',
  },
  {
    id: 5,
    title: 'Real-time Tracking',
    description: 'Never lose sight of your shipment with our advanced tracking system.',
    features: [
      'GPS tracking updates',
      'SMS notifications',
      'Email alerts',
      'Web dashboard access',
      'Mobile app included',
    ],
    icon: 'Navigation',
  },
  {
    id: 6,
    title: 'Customer Support',
    description: '24/7 support to help with any questions or concerns about your shipment.',
    features: [
      'Round-the-clock availability',
      'Multiple contact channels',
      'Multilingual support',
      'Quick resolution times',
      'Dedicated support team',
    ],
    icon: 'Headphones',
  },
];

const benefits = [
  {
    icon: <Clock size={32} />,
    title: 'Fast Delivery',
    description: 'Industry-leading delivery times with multiple speed options.',
  },
  {
    icon: <Shield size={32} />,
    title: 'Reliable & Secure',
    description: 'Your packages are safe with our advanced security measures.',
  },
  {
    icon: <Smartphone size={32} />,
    title: 'Easy Tracking',
    description: 'Track shipments anytime, anywhere with our mobile app.',
  },
  {
    icon: <BarChart3 size={32} />,
    title: 'Cost Effective',
    description: 'Transparent pricing with no hidden fees or surprises.',
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navigation />

      {/* Header */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Services
          </h1>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Comprehensive shipping solutions designed to meet every business need, from small packages to enterprise logistics.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceDetails.map((service) => (
              <div key={service.id} className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary">
                  {iconMap[service.icon]}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-foreground">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Why Our Services Stand Out</h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              Experience the difference with PrimeExpertex's commitment to excellence
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="bg-background rounded-lg p-8 border border-border">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Get a Custom Quote</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Interested in enterprise solutions? Contact our team for a personalized quote tailored to your needs.
          </p>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-base h-12 px-8 inline-flex items-center gap-2">
            Request a Quote
            <ArrowRight size={20} />
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
