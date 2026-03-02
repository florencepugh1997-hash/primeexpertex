export const services = [
  {
    id: 1,
    title: 'Standard Delivery',
    description: 'Reliable delivery within 5-7 business days. Perfect for non-urgent shipments across the country.',
    icon: 'Package',
  },
  {
    id: 2,
    title: 'Express Delivery',
    description: 'Fast overnight and next-day delivery options. Get your packages there when time matters.',
    icon: 'Zap',
  },
  {
    id: 3,
    title: 'International Shipping',
    description: 'Global reach with customs handling. We deliver to over 200 countries worldwide.',
    icon: 'Globe',
  },
  {
    id: 4,
    title: 'Logistics Solutions',
    description: 'Enterprise-level shipping solutions for businesses. Custom rates and dedicated support.',
    icon: 'Truck',
  },
  {
    id: 5,
    title: 'Real-time Tracking',
    description: 'Track your shipment every step of the way with our advanced GPS tracking system.',
    icon: 'Navigation',
  },
  {
    id: 6,
    title: 'Customer Support',
    description: '24/7 multilingual customer support. We\'re here to help whenever you need us.',
    icon: 'Headphones',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Operations Manager',
    company: 'TechCorp Inc.',
    content: 'PrimeExpertex has transformed our shipping operations. Their reliability and speed are unmatched. Highly recommended!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'E-commerce Director',
    company: 'OnlineRetail Co.',
    content: 'We switched to PrimeExpertex last year and have never looked back. Customer satisfaction has increased significantly.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Supply Chain Lead',
    company: 'GlobalTrade Ltd.',
    content: 'The real-time tracking and customer service are exceptional. PrimeExpertex is our trusted partner for all shipments.',
    rating: 5,
  },
];

export const whyChooseUs = [
  {
    title: 'Lightning Fast',
    description: 'Industry-leading delivery times. Express options available for urgent shipments.',
    icon: 'Zap',
  },
  {
    title: 'Reliable Tracking',
    description: 'Know exactly where your package is with real-time GPS tracking updates.',
    icon: 'MapPin',
  },
  {
    title: 'Competitive Pricing',
    description: 'Transparent rates with no hidden fees. Special discounts for bulk shipments.',
    icon: 'DollarSign',
  },
  {
    title: 'Expert Support',
    description: '24/7 dedicated customer support ready to help with any questions or issues.',
    icon: 'Users',
  },
];

export const offices = [
  {
    city: 'New York',
    state: 'NY',
    address: '123 Logistics Ave, New York, NY 10001',
    phone: '+1 (555) 123-4567',
  },
  {
    city: 'Los Angeles',
    state: 'CA',
    address: '456 Shipping Blvd, Los Angeles, CA 90001',
    phone: '+1 (555) 234-5678',
  },
  {
    city: 'Chicago',
    state: 'IL',
    address: '789 Transport St, Chicago, IL 60601',
    phone: '+1 (555) 345-6789',
  },
  {
    city: 'Houston',
    state: 'TX',
    address: '321 Delivery Dr, Houston, TX 77001',
    phone: '+1 (555) 456-7890',
  },
];

export const trackingData = {
  trackingNumber: 'PX-2026-001234',
  status: 'In Transit',
  sender: 'John Doe, 123 Main St, New York, NY',
  recipient: 'Jane Smith, 456 Oak Ave, Los Angeles, CA',
  createdAt: '2026-02-28',
  estimatedDelivery: '2026-03-02',
  events: [
    {
      status: 'Package Picked Up',
      location: 'New York Distribution Center',
      timestamp: '2026-02-28 08:30 AM',
      completed: true,
    },
    {
      status: 'In Transit',
      location: 'Chicago Hub',
      timestamp: '2026-02-28 04:15 PM',
      completed: true,
    },
    {
      status: 'Out for Delivery',
      location: 'Los Angeles Distribution',
      timestamp: '2026-03-01 10:00 AM',
      completed: false,
    },
    {
      status: 'Delivered',
      location: 'Recipient Address',
      timestamp: 'Estimated 2026-03-02 05:00 PM',
      completed: false,
    },
  ],
};
