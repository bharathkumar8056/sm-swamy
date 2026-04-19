import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WhatsAppWidget } from '@/components/whatsapp-widget'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Contact Us
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl">
              Get in touch with us for product inquiries, bulk orders, or distribution partnerships.
            </p>
          </div>
        </section>

        {/* Contact Info Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {/* Phone */}
              <div className="bg-card border border-border rounded-xl p-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full">
                  <Phone className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Call Us</h3>
                <div className="space-y-2">
                  <a
                    href="tel:7639712589"
                    className="block text-lg font-semibold text-primary hover:underline"
                  >
                    7639712589
                  </a>
                  <a
                    href="tel:9524481833"
                    className="block text-lg font-semibold text-primary hover:underline"
                  >
                    9524481833
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="bg-card border border-border rounded-xl p-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full">
                  <Mail className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Email</h3>
                <a
                  href="mailto:smswamysofficial@gmail.com"
                  className="block text-lg font-semibold text-primary hover:underline break-all"
                >
                  smswamysofficial@gmail.com
                </a>
              </div>

              {/* Location */}
              <div className="bg-card border border-border rounded-xl p-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full">
                  <MapPin className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Address</h3>
                <p className="text-foreground/80">
                  No.190, Varatharaja Weavers nagar
                  <br />
                  Muthiyalpet
                  <br />
                  Chinna Kanchipuram - 631601
                </p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-xl p-8 text-center space-y-4">
              <div className="flex items-center justify-center gap-3">
                <MessageCircle size={28} />
                <h3 className="text-2xl font-semibold">Chat on WhatsApp</h3>
              </div>
              <p className="text-primary-foreground/90 mb-6">
                Quick response for product inquiries and bulk orders
              </p>
              <a
                href="https://wa.me/7639712589?text=Hello%20S.M.SWAMYS%2C%20I%20would%20like%20to%20inquire%20about%20your%20products%20and%20bulk%20orders."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary-foreground transition-colors"
              >
                <MessageCircle size={20} />
                Start Chat Now
              </a>
            </div>
          </div>
        </section>

        {/* Company Details */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              Company Details
            </h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-card rounded-xl p-8 border border-border space-y-4">
                <h3 className="font-semibold text-xl text-foreground mb-6">Business Information</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-foreground/70 font-medium">Company Name</p>
                    <p className="text-foreground font-semibold">S.M.SWAMYS</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/70 font-medium">Location</p>
                    <p className="text-foreground">No.190, Varatharaja Weavers nagar, Muthiyalpet, Chinna Kanchipuram - 631601.</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/70 font-medium">Establishment Year</p>
                    <p className="text-foreground font-semibold">1940</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/70 font-medium">Business Focus</p>
                    <p className="text-foreground">Premium Siddha Medicines & AYUSH Products</p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl p-8 border border-border space-y-4">
                <h3 className="font-semibold text-xl text-foreground mb-6">Certifications</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-foreground/70 font-medium">FASSAI License Number</p>
                    <p className="text-foreground font-semibold">22422080000275</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/70 font-medium">MSME UDYAM Number</p>
                    <p className="text-foreground font-semibold">UDYAM-TN-08-0046681</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/70 font-medium">Established Standards</p>
                    <p className="text-foreground">100% Herbal, Doctor-Supervised</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Order Information */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              Order & Delivery Details
            </h2>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-primary text-primary-foreground rounded-xl p-6 space-y-2">
                <h3 className="font-semibold text-lg">Minimum Order</h3>
                <p className="text-2xl font-bold">200 Boxes</p>
                <p className="text-sm text-primary-foreground/80">Per product per order</p>
              </div>
              <div className="bg-primary text-primary-foreground rounded-xl p-6 space-y-2">
                <h3 className="font-semibold text-lg">Delivery Time</h3>
                <p className="text-2xl font-bold">7 Days</p>
                <p className="text-sm text-primary-foreground/80">Domestic orders from confirmation</p>
              </div>
              <div className="bg-primary text-primary-foreground rounded-xl p-6 space-y-2">
                <h3 className="font-semibold text-lg">Payment Options</h3>
                <p className="text-base font-bold">100% Advance</p>
                <p className="text-sm text-primary-foreground/80">Or 50% with ECGC terms</p>
              </div>
            </div>

            <div className="max-w-3xl mx-auto bg-muted/50 rounded-xl p-8 border border-border space-y-6">
              <h3 className="font-semibold text-2xl text-foreground">Shipping Information</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-lg text-foreground mb-3">Domestic Shipping</h4>
                  <ul className="space-y-2 text-foreground/80">
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Sea ways or Air ways based on requirement</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>7 days delivery time</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Direct to your location</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-foreground mb-3">International Shipping</h4>
                  <ul className="space-y-2 text-foreground/80">
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>European Countries: 14-20 days (Sea ways)</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Asian Countries: 7-14 days (Sea ways)</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Air ways available as per requirement</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Alternative */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-8 text-center">
              Send Us a Message
            </h2>

            <div className="bg-card rounded-xl border border-border p-8 space-y-6">
              <p className="text-foreground/80 text-center mb-6">
                You can reach us through any of the following methods:
              </p>

              <div className="space-y-4">
                <a
                  href="mailto:smswamysofficial@gmail.com?subject=Inquiry%20about%20S.M.SWAMYS%20Products"
                  className="block w-full bg-primary text-primary-foreground px-6 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors text-center"
                >
                  Email Us
                </a>
                <a
                  href="tel:7639712589"
                  className="block w-full border-2 border-primary text-primary px-6 py-4 rounded-lg font-semibold hover:bg-primary/5 transition-colors text-center"
                >
                  Call Us: 7639712589
                </a>
                <a
                  href="https://wa.me/7639712589?text=Hello%20S.M.SWAMYS%2C%20I%20would%20like%20to%20inquire%20about%20your%20products."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-green-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors text-center"
                >
                  WhatsApp Us
                </a>
              </div>

              <div className="border-t border-border pt-6">
                <h3 className="font-semibold text-foreground mb-3">Business Hours</h3>
                <p className="text-foreground/80">
                  We are available for inquiries throughout the week. For urgent matters, please contact us via WhatsApp or phone.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppWidget />
    </>
  )
}
