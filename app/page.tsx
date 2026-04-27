import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WhatsAppWidget } from '@/components/whatsapp-widget'
import Link from 'next/link'
import { ArrowRight, Leaf, Award, Users } from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  const products = [
    {
      name: 'Chooranam',
      description: 'Herbal powder formulation for holistic wellness',
      slug: 'chooranam',
      image: '/images/products/chooranam.jpg',
    },
    {
      name: 'Ilagam',
      description: 'Traditional liquid medicine preparation',
      slug: 'ilagam',
      image: '/images/products/ilagam1.jpg',
    },
    {
      name: 'Thylam',
      description: 'Therapeutic oil for external application',
      slug: 'thylam',
      image: '/images/products/thylam.jpg',
    },
    {
      name: 'Manapaagu',
      description: 'Nutritive paste for recovery and rejuvenation',
      slug: 'manapaagu',
      image: '/images/products/manapaagu.jpg',
    },
  ]

  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center py-20 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-8">
                <div>
                  <p className="text-primary font-semibold mb-4 text-sm uppercase tracking-wider">
                    Since 1940 • 5 Generations of Excellence
                  </p>
                  <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
                    Premium Siddha Medicines
                  </h1>
                  <p className="text-xl text-foreground/80 mb-2 font-semibold">
                    100% Herbal Products Only
                  </p>
                  <p className="text-lg text-foreground/70 leading-relaxed">
                    Prepared with care, drawing from decades of expertise and traditional knowledge. Each product is meticulously prepared according to established protocols, without preservatives or adulterants.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Why Choose S.M.SWAMYS?</h3>
                  <ul className="space-y-3">
                    <li className="flex gap-3">
                      <Leaf className="text-primary flex-shrink-0 mt-1" size={20} />
                      <span className="text-foreground/80">100% Pure Herbal Formulations</span>
                    </li>
                    <li className="flex gap-3">
                      <Award className="text-primary flex-shrink-0 mt-1" size={20} />
                      <span className="text-foreground/80">Doctor-Backed Preparations</span>
                    </li>
                    <li className="flex gap-3">
                      <Users className="text-primary flex-shrink-0 mt-1" size={20} />
                      <span className="text-foreground/80">Trusted by Thousands Worldwide</span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all hover:gap-3"
                  >
                    Explore Products
                    <ArrowRight size={20} />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/5 transition-colors"
                  >
                    Get in Touch
                  </Link>
                </div>
              </div>

              {/* Right Hero Banner Image */}
              <div className="relative h-96 md:h-full min-h-96 rounded-2xl overflow-hidden border border-border shadow-xl">
                <Image
                  src="/images/hero-banner.jpg"
                  alt="S.M.SWAMYS Premium Siddha Medicines"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Heritage Section */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="font-serif text-4xl font-bold text-foreground">
                A Legacy of Excellence
              </h2>
              <p className="text-lg text-foreground/80 leading-relaxed">
                In 1940, S.M.SWAMYS Ayush Pharma was founded by our Guru Vaithiya SM Swamy. This business is executed entirely by licensed Siddha physicians. Our business is dedicated to the production and development of AYUSH medicine, which is entirely chemical-free. Producing high-quality medications, making them available with affordable prices are its goals. Trust in our work and support us out.
              </p>
            </div>
          </div>
        </section>

        {/* Certified & Regulated Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 border border-border">
                <div className="bg-card rounded-lg p-8 text-center space-y-6">
                  <h3 className="font-serif text-3xl font-bold text-primary">
                    Certified & Regulated
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-foreground/70 uppercase tracking-wider">FASSAI License</p>
                      <p className="text-2xl font-bold text-primary">22422080000275</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-foreground/70 uppercase tracking-wider">MSME UDYAM</p>
                      <p className="text-2xl font-bold text-primary">TN-08-0046681</p>
                    </div>
                  </div>
                  <div className="border-t border-border pt-6">
                    <p className="text-lg text-foreground">
                      <span className="font-semibold">Manufactured Under Guidance of</span>
                      <br />
                      <span className="text-primary font-semibold">Qualified Certified Siddha Doctors</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
                Our Products
              </h2>
              <p className="text-lg text-foreground/70">
                Carefully prepared formulations for wellness and healing
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg hover:border-primary transition-all"
                >
                  <div className="relative h-48 bg-gradient-to-br from-primary/10 to-accent/10 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-foreground/70 mb-4">{product.description}</p>
                    <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                      Learn More <ArrowRight size={16} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Key Information Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center space-y-2">
                <h3 className="font-semibold text-2xl">Minimum Order</h3>
                <p className="text-xl font-bold text-primary-foreground/80">200 Boxes</p>
              </div>
              <div className="text-center space-y-2">
                <h3 className="font-semibold text-2xl">Delivery Time</h3>
                <p className="text-xl font-bold text-primary-foreground/80">7 Days Domestic</p>
              </div>
              <div className="text-center space-y-2">
                <h3 className="font-semibold text-2xl">Quality Assurance</h3>
                <p className="text-xl font-bold text-primary-foreground/80">100% Certified</p>
              </div>
            </div>

            <div className="mt-12 pt-12 border-t border-primary-foreground/20">
              <h3 className="text-2xl font-semibold mb-4">How Our Products Are Made</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Traditional Knowledge</h4>
                  <p className="text-primary-foreground/90">
                    Our formulations are based on trusted texts and authenticated sources from traditional Siddha medicine, guaranteeing quality and reliability.
                  </p>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Expert Preparation</h4>
                  <p className="text-primary-foreground/90">
                    Each product is meticulously prepared according to established protocols, without preservatives or adulterants, ensuring purity and potency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <h2 className="font-serif text-4xl font-bold text-foreground">
              Ready to Experience Premium Siddha Medicines?
            </h2>
            <p className="text-lg text-foreground/70">
              Contact us today for bulk orders, distribution partnerships, or more information about our products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all"
              >
                Contact Us
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/5 transition-colors"
              >
                View All Products
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppWidget />
    </>
  )
}
