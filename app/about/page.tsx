import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WhatsAppWidget } from '@/components/whatsapp-widget'
import Link from 'next/link'
import { Award, Users, Leaf, Heart } from 'lucide-react'

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              About S.M.SWAMYS
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl">
              A legacy of excellence in Siddha medicine for over 80 years.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto space-y-8">
              <div>
                <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
                  Our Legacy: Since 1940
                </h2>
                <p className="text-lg text-foreground/80 leading-relaxed mb-4">
                  In 1940, S.M.SWAMYS Ayush Pharma was founded by our Guru Vaithiya SM Swamy. What began as a humble endeavor has grown into a respected institution dedicated to preserving and promoting the ancient wisdom of Siddha medicine.
                </p>
                <p className="text-lg text-foreground/80 leading-relaxed mb-4">
                  For over five generations, our family has maintained an unwavering commitment to quality, authenticity, and traditional knowledge. We are not just a business; we are custodians of an ancient healing tradition that has served millions over centuries.
                </p>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  This business is executed entirely by licensed Siddha physicians. Our business is dedicated to the production and development of AYUSH medicine, which is entirely chemical-free. Producing high-quality medications, making them available with affordable prices are its core goals.
                </p>
              </div>

              {/* Mission & Vision */}
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-primary/5 rounded-xl p-8 border border-primary/20">
                  <h3 className="font-semibold text-2xl text-foreground mb-4 flex items-center gap-2">
                    <Heart className="text-primary" size={28} />
                    Our Mission
                  </h3>
                  <p className="text-foreground/80 leading-relaxed">
                    To produce and deliver premium quality, 100% herbal Siddha medicines that enhance wellness and promote healing while maintaining the purity and authenticity of traditional formulations.
                  </p>
                </div>
                <div className="bg-primary/5 rounded-xl p-8 border border-primary/20">
                  <h3 className="font-semibold text-2xl text-foreground mb-4 flex items-center gap-2">
                    <Leaf className="text-primary" size={28} />
                    Our Vision
                  </h3>
                  <p className="text-foreground/80 leading-relaxed">
                    To become a globally recognized brand for authentic, doctor-formulated Siddha medicines while preserving traditional knowledge and making premium herbal healthcare accessible worldwide.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              Our Core Values
            </h2>

            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-card rounded-xl p-6 border border-border text-center space-y-4">
                <Award className="text-primary mx-auto" size={40} />
                <h3 className="font-semibold text-lg text-foreground">Quality First</h3>
                <p className="text-sm text-foreground/70">
                  Every product meets the highest standards of quality and purity.
                </p>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border text-center space-y-4">
                <Leaf className="text-primary mx-auto" size={40} />
                <h3 className="font-semibold text-lg text-foreground">100% Natural</h3>
                <p className="text-sm text-foreground/70">
                  Pure herbal formulations with no preservatives or additives.
                </p>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border text-center space-y-4">
                <Users className="text-primary mx-auto" size={40} />
                <h3 className="font-semibold text-lg text-foreground">Trust & Transparency</h3>
                <p className="text-sm text-foreground/70">
                  Honest dealings with all stakeholders, backed by certifications.
                </p>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border text-center space-y-4">
                <Heart className="text-primary mx-auto" size={40} />
                <h3 className="font-semibold text-lg text-foreground">Traditional Knowledge</h3>
                <p className="text-sm text-foreground/70">
                  Honoring centuries of Siddha medicine expertise and wisdom.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              Why Choose S.M.SWAMYS?
            </h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="space-y-3">
                <h3 className="font-semibold text-lg text-foreground">Doctor-Formulated</h3>
                <p className="text-foreground/80">
                  All products are prepared and supervised by qualified, certified Siddha physicians with traditional expertise.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-lg text-foreground">Heritage & Experience</h3>
                <p className="text-foreground/80">
                  Over 80 years of experience and 5 generations of expertise in Siddha medicine formulation.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-lg text-foreground">Certified & Regulated</h3>
                <p className="text-foreground/80">
                  FASSAI registered and MSME certified, ensuring compliance with all food and safety standards.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-lg text-foreground">Pure & Chemical-Free</h3>
                <p className="text-foreground/80">
                  100% herbal formulations with no synthetic ingredients, preservatives, or adulterants.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-lg text-foreground">Affordable Quality</h3>
                <p className="text-foreground/80">
                  Premium quality medicines at prices that make traditional healing accessible to all.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-lg text-foreground">Global Standards</h3>
                <p className="text-foreground/80">
                  International shipping available with consistent quality across all markets.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Business Information */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              Business Details
            </h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-card rounded-xl p-8 border border-border">
                <h3 className="font-semibold text-xl text-foreground mb-6">Company Information</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-foreground/70">Company Name</p>
                    <p className="font-semibold text-foreground">S.M.SWAMYS AYUSH PHARMA</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/70 font-medium">Location</p>
                    <p className="text-foreground">No.190, Varatharaja Weavers nagar, Muthiyalpet, Chinna Kanchipuram - 631601</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/70">Year of Establishment</p>
                    <p className="font-semibold text-foreground">1940</p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl p-8 border border-border">
                <h3 className="font-semibold text-xl text-foreground mb-6">Certifications & Registrations</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-foreground/70">FASSAI License</p>
                    <p className="font-semibold text-foreground">22422080000275</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/70">MSME UDYAM</p>
                    <p className="font-semibold text-foreground">UDYAM-TN-08-0046681</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/70">Contact</p>
                    <p className="font-semibold text-foreground">9524481833, 7639712589</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Order & Delivery Information */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              Order & Delivery Information
            </h2>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-primary text-primary-foreground rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-6">Domestic Orders</h3>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold mb-1">Minimum Order Quantity</p>
                    <p className="text-primary-foreground/90">200 Boxes</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Delivery Time</p>
                    <p className="text-primary-foreground/90">7 Days from order date</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Shipping</p>
                    <p className="text-primary-foreground/90">Sea ways or Air ways as needed</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary text-primary-foreground rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-6">International Orders</h3>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold mb-1">European Countries</p>
                    <p className="text-primary-foreground/90">14-20 days via Sea ways</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Asian Countries</p>
                    <p className="text-primary-foreground/90">7-14 days via Sea ways</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Flexible Options</p>
                    <p className="text-primary-foreground/90">Air ways based on requirement</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-3xl mx-auto bg-muted/50 rounded-xl p-8 border border-border">
              <h3 className="font-semibold text-xl text-foreground mb-4">Payment Policy</h3>
              <ul className="space-y-3 text-foreground/80">
                <li className="flex gap-3">
                  <span className="font-semibold text-primary">•</span>
                  <span>100% payment in advance</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-primary">•</span>
                  <span>50% advance in terms of ECGC (Export Credit Guarantee Corporation)</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-primary">•</span>
                  <span>Flexible payment options available for bulk orders</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppWidget />
    </>
  )
}
