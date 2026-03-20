'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { TrackingTimeline } from '@/components/tracking-timeline';

import { Search, MapPin, User, Package as PackageIcon } from 'lucide-react';

export default function TrackingPage() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [trackingData, setTrackingData] = useState<any>(null);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (trackingNumber.trim()) {
      setIsSearching(true);
      setError('');
      try {
        const res = await fetch(`/api/tracking/${trackingNumber.trim()}`);
        const data = await res.json();

        if (res.ok) {
          setTrackingData(data);
          setShowResults(true);
        } else {
          setTrackingData(null);
          setShowResults(false);
          setError('We are currently processing your shipment details. Your tracking info will be available here soon. Please check back later!');
        }
      } catch (err) {
        setTrackingData(null);
        setShowResults(false);
        setError('Failed to fetch tracking data');
      } finally {
        setIsSearching(false);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Navigation />

      {/* Header */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Track Your Shipment
          </h1>
          <p className="text-lg text-muted-foreground text-balance">
            Enter your tracking number to see real-time updates on your delivery
          </p>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex gap-2 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none" size={20} />
              <input
                type="text"
                placeholder="Enter tracking number (e.g., PX-2026-001234)"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <Button
              onClick={handleSearch}
              disabled={isSearching}
              className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-6"
            >
              {isSearching ? 'Searching...' : 'Search'}
            </Button>
          </div>

          {/* Error / Waiting Message */}
          {error && (
            <div className="mb-8 p-6 bg-primary/10 text-primary rounded-lg text-center border border-primary/20 animate-fadeIn">
              <PackageIcon className="mx-auto mb-3 h-8 w-8 opacity-80" />
              <p className="font-medium text-lg">{error}</p>
            </div>
          )}

          {/* Results */}
          {showResults && trackingData && (
            <div className="space-y-8 animate-fadeIn">
              {/* Status Overview */}
              <div className="bg-card border border-border rounded-lg p-8">
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground mb-1">Tracking Number</p>
                  <p className="text-2xl font-bold text-foreground mb-4">{trackingData.trackingNumber}</p>

                  <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
                    <PackageIcon size={16} />
                    <span className="font-semibold">{trackingData.status}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Sender Info */}
                  <div className="bg-background rounded-lg p-4 border border-border">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <User size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">From</p>
                        <p className="text-sm text-foreground font-medium">{trackingData.sender}</p>
                      </div>
                    </div>
                  </div>

                  {/* Recipient Info */}
                  <div className="bg-background rounded-lg p-4 border border-border">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <MapPin size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">To</p>
                        <p className="text-sm text-foreground font-medium">
                          {trackingData.recipient}
                          {trackingData.destinationCountry && <>, {trackingData.destinationCountry}</>}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Package Info */}
                  {trackingData.packageName && (
                    <div className="bg-background rounded-lg p-4 border border-border">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <PackageIcon size={20} className="text-primary" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Package</p>
                          <p className="text-sm text-foreground font-medium">{trackingData.packageName}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Dates */}
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Shipped</p>
                      <p className="text-foreground font-medium">{trackingData.createdAt}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Estimated Delivery</p>
                      <p className="text-foreground font-medium">{trackingData.estimatedDelivery}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="text-2xl font-bold text-foreground mb-8">Shipment Journey</h2>
                <TrackingTimeline events={trackingData.events} />
              </div>
            </div>
          )}

          {/* Empty State */}
          {!showResults && !trackingNumber && (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Search size={32} className="text-primary" />
              </div>
              <p className="text-muted-foreground">Enter a tracking number to get started</p>
            </div>
          )}
        </div>
      </section>

      {/* Help Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Tracking Help</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-background rounded-lg p-6 border border-border">
              <h3 className="font-bold text-foreground mb-2">Where's My Tracking Number?</h3>
              <p className="text-sm text-muted-foreground">
                Check your confirmation email for the tracking number, or find it in your account dashboard.
              </p>
            </div>
            <div className="bg-background rounded-lg p-6 border border-border">
              <h3 className="font-bold text-foreground mb-2">How Often Updates?</h3>
              <p className="text-sm text-muted-foreground">
                Tracking updates typically occur every 4-6 hours as your package moves through our network.
              </p>
            </div>
            <div className="bg-background rounded-lg p-6 border border-border">
              <h3 className="font-bold text-foreground mb-2">Still Need Help?</h3>
              <p className="text-sm text-muted-foreground">
                Contact our support team at support@primeexpertex.com or call +1 (555) 123-4567.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </main>
  );
}
