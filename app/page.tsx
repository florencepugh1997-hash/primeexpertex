"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { ServiceCard } from '@/components/service-card';
import { TestimonialCard } from '@/components/testimonial-card';
import { services, testimonials, whyChooseUs } from '@/lib/data';
import {
  Package,
  Zap,
  Globe,
  Truck,
  Navigation as NavigationIcon,
  Headphones,
  MapPin,
  DollarSign,
  Users,
  ArrowRight,
} from 'lucide-react';

const iconMap: { [key: string]: React.ReactNode } = {
  Package: <Package className="text-primary" size={24} />,
  Zap: <Zap className="text-primary" size={24} />,
  Globe: <Globe className="text-primary" size={24} />,
  Truck: <Truck className="text-primary" size={24} />,
  Navigation: <NavigationIcon className="text-primary" size={24} />,
  Headphones: <Headphones className="text-primary" size={24} />,
  MapPin: <MapPin className="text-primary" size={24} />,
  DollarSign: <DollarSign className="text-primary" size={24} />,
  Users: <Users className="text-primary" size={24} />,
};

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background to-background/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                Ship Faster, Ship Better
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed text-balance">
                PrimeExpertex delivers your packages with speed and reliability. Track in real-time and never worry about
                your shipments again.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/tracking">
                  <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground text-base h-12 px-8 transition-transform hover:scale-105">
                    Track Now
                  </Button>
                </Link>
                <Link href="/services">
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto border-primary text-primary hover:bg-primary/5 text-base h-12 px-8 transition-transform hover:scale-105"
                  >
                    Explore Services
                  </Button>
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-96 rounded-2xl overflow-hidden border border-primary/20 shadow-2xl"
            >
              <img
                src="/prime1.jpeg"
                alt="PrimeExpertex Delivery"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center">
                <p className="text-white font-bold text-2xl drop-shadow-lg">Fast & Reliable Delivery</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modern Logistics Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="py-24 px-4 sm:px-6 lg:px-8 border-t border-border"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-primary/10">
              <img
                src="/prime2.jpeg"
                alt="Modern Logistics Hub"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Globe size={16} />
                Global Infrastructure
              </div>
              <h2 className="text-4xl font-bold text-foreground mb-6 leading-tight">
                Modern Logistics for a Moving World
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our state-of-the-art logistics hubs are strategically located to minimize transit times. With PrimeExpertex, your cargo flows through a seamless network optimized by AI and managed by industry experts.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-foreground mb-2">Smart Routing</h4>
                  <p className="text-sm text-muted-foreground">Dynamic path optimization for every single parcel.</p>
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-2">Global Reach</h4>
                  <p className="text-sm text-muted-foreground">Connecting continents with localized expertise.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="lg:order-2">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-primary/10">
                <img
                  src="/prime4.jpeg"
                  alt="Secure Package Handling"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
            <div className="lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Package size={16} />
                Safety First
              </div>
              <h2 className="text-4xl font-bold text-foreground mb-6 leading-tight">
                Your Shipments, Secured by PX Technology
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Security is at the heart of everything we do. From military-grade tracking systems to specialized handling for fragile items, PrimeExpertex ensures your products arrive exactly as they left.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-foreground font-medium">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">✓</div>
                  End-to-end encryption for tracking data
                </li>
                <li className="flex items-center gap-3 text-foreground font-medium">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">✓</div>
                  Temperature-controlled transport options
                </li>
                <li className="flex items-center gap-3 text-foreground font-medium">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">✓</div>
                  A+ rated insurance coverage
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Fleet Excellence & Final Mile */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Precision in Motion</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our fleet is the backbone of our promise: Fast, Reliable, and Professional.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative overflow-hidden rounded-3xl h-[400px] shadow-xl">
              <img
                src="/prime3.jpeg"
                alt="Fleet Detail"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <h3 className="text-2xl font-bold text-white mb-2">Fleet Excellence</h3>
                <p className="text-white/80">Regularly maintained, eco-friendly vehicles equipped with real-time GPS.</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-3xl h-[400px] shadow-xl">
              <img
                src="/prime5.jpeg"
                alt="Final Mile Delivery"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <h3 className="text-2xl font-bold text-white mb-2">Final Mile Precision</h3>
                <p className="text-white/80">The most critical part of the journey, handled with personal care and speed.</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Stats */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="py-12 px-4 sm:px-6 lg:px-8 bg-sidebar text-sidebar-foreground"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">50M+</p>
              <p className="text-sidebar-foreground/70">Packages Delivered</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">200+</p>
              <p className="text-sidebar-foreground/70">Countries Served</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">98%</p>
              <p className="text-sidebar-foreground/70">Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Our Services</h2>
            <p className="text-xl text-muted-foreground text-balance">
              Comprehensive delivery solutions tailored to your needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                icon={iconMap[service.icon]}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Why Choose Us */}
      <motion.section
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-card"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Why Choose PrimeExpertex?</h2>
            <p className="text-xl text-muted-foreground text-balance">
              We're committed to delivering excellence every single time
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    {iconMap[item.icon]}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              What Our Customers Say
            </h2>
            <p className="text-xl text-muted-foreground text-balance">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                name={testimonial.name}
                role={testimonial.role}
                company={testimonial.company}
                content={testimonial.content}
                rating={testimonial.rating}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-accent/10 border-t border-b border-border"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Ready to Experience Faster Delivery?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 text-balance">
            Join thousands of businesses that trust PrimeExpertex for their shipping needs.
          </p>
          <Link href="/contact">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-base h-12 px-8 inline-flex items-center gap-2">
              Get Started Today
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </motion.section>

      <Footer />
    </main>
  );
}
