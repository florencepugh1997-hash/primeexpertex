import { Button } from '@/components/ui/button';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { offices } from '@/lib/data';
import { Zap, Users, Globe, Award, Phone, MapPin } from 'lucide-react';

const timeline = [
  {
    year: '2010',
    title: 'Company Founded',
    description: 'PrimeExpertex was founded with a mission to revolutionize the delivery industry.',
  },
  {
    year: '2014',
    title: 'National Expansion',
    description: 'Expanded to cover all 50 states with a network of distribution centers.',
  },
  {
    year: '2018',
    title: 'International Launch',
    description: 'Began serving international customers in 100+ countries worldwide.',
  },
  {
    year: '2022',
    title: 'Tech Innovation',
    description: 'Launched advanced AI-powered tracking and route optimization system.',
  },
  {
    year: '2024',
    title: 'Carbon Neutral',
    description: 'Achieved carbon-neutral operations through renewable energy adoption.',
  },
  {
    year: '2026',
    title: 'Global Leader',
    description: 'Recognized as one of the top delivery companies serving 200+ countries.',
  },
];

const values = [
  {
    icon: <Zap className="text-primary" size={32} />,
    title: 'Speed',
    description: 'We believe in getting packages where they need to go, fast.',
  },
  {
    icon: <Users className="text-primary" size={32} />,
    title: 'Customer Focus',
    description: 'Your satisfaction is our top priority in everything we do.',
  },
  {
    icon: <Globe className="text-primary" size={32} />,
    title: 'Sustainability',
    description: 'We commit to environmentally responsible shipping practices.',
  },
  {
    icon: <Award className="text-primary" size={32} />,
    title: 'Excellence',
    description: 'We strive for the highest standards in all our operations.',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navigation />

      {/* Header */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            About PrimeExpertex
          </h1>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Leading the way in fast, reliable, and sustainable delivery solutions since 2010.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            At PrimeExpertex, we're dedicated to transforming the delivery industry through innovation, reliability, and customer-centric solutions. We believe that fast shipping shouldn't come at the expense of environmental responsibility or customer service excellence.
          </p>
          <div className="bg-card border border-border rounded-lg p-8">
            <p className="text-xl text-foreground italic">
              "To deliver not just packages, but peace of mind—connecting people and businesses with the speed and reliability they deserve."
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, idx) => (
              <div key={idx} className="bg-background rounded-lg p-8 border border-border">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Journey</h2>
          <div className="space-y-8">
            {timeline.map((item, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold flex-shrink-0">
                    {idx + 1}
                  </div>
                  {idx !== timeline.length - 1 && <div className="w-1 h-20 bg-border mt-2" />}
                </div>
                <div className="pb-8">
                  <p className="text-sm font-bold text-primary mb-1">{item.year}</p>
                  <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-4 text-center">Our Offices</h2>
          <p className="text-lg text-muted-foreground text-center mb-12 text-balance">
            With offices across the country, we're here to serve you locally while thinking globally.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {offices.map((office, idx) => (
              <div key={idx} className="bg-background rounded-lg p-6 border border-border">
                <h3 className="text-lg font-bold text-foreground mb-4">
                  {office.city}, {office.state}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">{office.address}</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">{office.phone}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">16</p>
              <p className="text-muted-foreground">Years of Service</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">50K+</p>
              <p className="text-muted-foreground">Team Members</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">200+</p>
              <p className="text-muted-foreground">Countries Served</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">98%</p>
              <p className="text-muted-foreground">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-accent/10 border-t border-b border-border">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Join the PrimeExpertex Family</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Become part of a company that's revolutionizing how the world ships.
          </p>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-base h-12 px-8">
            Explore Careers
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
