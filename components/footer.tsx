import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12">
                <Image
                  src="/logo.png"
                  alt="PrimeExpertex Logo"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div className="font-poppins font-bold text-xl tracking-tight leading-none flex items-baseline">
                <span className="text-[#FF0000] flex">
                  Pr
                  <span className="relative inline-flex items-baseline">
                    i
                    <span className="absolute top-[12%] left-1/2 -translate-x-[45%] w-[0.25em] h-[0.25em] bg-[#FFD700] rounded-full"></span>
                  </span>
                  me
                </span>
                <span className="text-[#FFD700]">Expertex</span>
              </div>
            </div>
            <p className="text-sm text-sidebar-foreground/70 font-inter">
              Fast, reliable, and affordable delivery solutions for your business.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold font-poppins mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/tracking" className="hover:text-primary transition-colors">
                  Track Shipment
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-primary transition-colors border-t border-sidebar-border pt-2 mt-2 block w-max">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-primary transition-colors">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services#standard" className="hover:text-primary transition-colors">
                  Standard Delivery
                </Link>
              </li>
              <li>
                <Link href="/services#express" className="hover:text-primary transition-colors">
                  Express Delivery
                </Link>
              </li>
              <li>
                <Link href="/services#international" className="hover:text-primary transition-colors">
                  International
                </Link>
              </li>
              <li>
                <Link href="/services#logistics" className="hover:text-primary transition-colors">
                  Logistics Solution
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-4">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <Phone size={16} className="mt-1" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail size={16} className="mt-1" />
                <span>support@primeexpertex.com</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-1" />
                <span>123 Logistics Ave, City, ST 12345</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-sidebar-border pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-sidebar-foreground/70">
            © 2026 PrimeExpertex. <Link href="/admin" className="hover:text-sidebar-foreground transition-colors">All rights reserved.</Link>
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="text-sidebar-foreground hover:text-primary transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-sidebar-foreground hover:text-primary transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-sidebar-foreground hover:text-primary transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
