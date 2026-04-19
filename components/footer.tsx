'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin, Instagram } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">S.M.SWAMYS</h3>
            <p className="text-primary-foreground/90 mb-4">
              Premium Quality 100% Herbal Products Only
            </p>
            <p className="text-sm text-primary-foreground/80">
              Since 1940 - 5 Generations of Excellence
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:underline text-primary-foreground/90 hover:text-primary-foreground transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:underline text-primary-foreground/90 hover:text-primary-foreground transition">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="hover:underline text-primary-foreground/90 hover:text-primary-foreground transition">
                  Doctors
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline text-primary-foreground/90 hover:text-primary-foreground transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Policies</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="hover:underline text-primary-foreground/90 hover:text-primary-foreground transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:underline text-primary-foreground/90 hover:text-primary-foreground transition">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-1 flex-shrink-0" />
                <span>7639712589</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-1 flex-shrink-0" />
                <a href="mailto:smswamysofficial@gmail.com" className="hover:underline">
                  smswamysofficial@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>No.190, Varatharaja Weavers nagar, Muthiyalpet, Chinna Kanchipuram - 631601</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-primary-foreground/80 mb-6">
            <div>
              <p className="font-semibold text-primary-foreground mb-1">Minimum Order Quantity</p>
              <p>200 Boxes</p>
            </div>
            <div>
              <p className="font-semibold text-primary-foreground mb-1">Shipment Timeline</p>
              <p>7 Days from order date (Domestic)</p>
            </div>
            <div>
              <p className="font-semibold text-primary-foreground mb-1">FASSAI & MSME</p>
              <p>FASSAI: 22422080000275 | UDYAM: TN-08-0046681</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-4 border-t border-primary-foreground/20">
            <div className="text-center md:text-left">
              <p>&copy; 2026 S.M.SWAMYS. All rights reserved.</p>
              <p className="text-medium text-primary-foreground/70 mt-2">
                Developed by <a href="https://www.instagram.com/bkb_incorporation/" target="_blank" rel="noopener noreferrer" className="hover:underline">BKB Incorporation</a> in Association with <a href="https://www.instagram.com/brandsparksm/" target="_blank" rel="noopener noreferrer" className="hover:underline">Brandspark</a>
              </p>
            </div>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="https://www.instagram.com/bkb_incorporation/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">
                <Instagram size={20} />
              </a>
              <a href="https://www.instagram.com/brandsparksm/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
