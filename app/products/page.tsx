import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WhatsAppWidget } from '@/components/whatsapp-widget'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Leaf } from 'lucide-react'

export default function ProductsPage() {
  const products = [
    {
      name: 'Chooranam',
      slug: 'chooranam',
      image: '/images/products/chooranam.jpg',
      description: 'Herbal powder formulation for holistic wellness. Prepared from carefully selected herbs and ingredients.',
      benefits: ['Energy & Vitality', 'Immune Support', 'Digestive Health', 'Natural Wellness'],
    },
    {
      name: 'Ilagam',
      slug: 'ilagam',
      image: '/images/products/ilagam.jpg',
      description: 'Traditional liquid medicine preparation. A potent formulation using time-tested ingredients.',
      benefits: ['Respiratory Health', 'Body Balance', 'Traditional Care', 'Fast Acting'],
    },
    {
      name: 'Thylam',
      slug: 'thylam',
      image: '/images/products/thylam.jpg',
      description: 'Therapeutic oil for external application. Ideal for massage and targeted relief.',
      benefits: ['Muscle Relief', 'Joint Care', 'Skin Health', 'Traditional Oil'],
    },
    {
      name: 'Manapaagu',
      slug: 'manapaagu',
      image: '/images/products/manapaagu.jpg',
      description: 'Nutritive paste for recovery and rejuvenation. A specialized formulation for wellness.',
      benefits: ['Recovery Support', 'Nutritive', 'Rejuvenation', 'Complete Care'],
    },
  ]

  return (
    <>
      <Navigation />
      <main>
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Our Premium Products
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl">
              Carefully crafted Siddha medicines prepared by qualified doctors using traditional formulations.
            </p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {products.map((product) => (
                <div
                  key={product.slug}
                  className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:border-primary"
                >
                  {/* Product Image Area */}
                  <div className="relative h-64 bg-gradient-to-br from-primary/10 to-accent/10 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <h3 className="font-serif text-3xl font-bold text-foreground mb-3">
                      {product.name}
                    </h3>
                    <p className="text-foreground/70 mb-6 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Benefits */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-3">Key Benefits:</h4>
                      <div className="flex flex-wrap gap-2">
                        {product.benefits.map((benefit) => (
                          <span
                            key={benefit}
                            className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full"
                          >
                            {benefit}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex gap-3 flex-col sm:flex-row">
                      <Link
                        href={`/products/${product.slug}`}
                        className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all"
                      >
                        View Details <ArrowRight size={16} />
                      </Link>
                      <a
                        href={`https://wa.me/7639712589?text=Hi%2C%20I%20would%20like%20to%20get%20a%20quote%20for%20${product.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary/5 transition-colors"
                      >
                        Get Quote
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Information Section */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              Quality & Delivery Information
            </h2>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white rounded-xl p-8 border border-border">
                <h3 className="font-semibold text-lg text-foreground mb-2">Minimum Order</h3>
                <p className="text-3xl font-bold text-primary mb-2">200 Boxes</p>
                <p className="text-foreground/70">Per product type per order</p>
              </div>
              <div className="bg-white rounded-xl p-8 border border-border">
                <h3 className="font-semibold text-lg text-foreground mb-2">Delivery Timeline</h3>
                <p className="text-3xl font-bold text-primary mb-2">7 Days</p>
                <p className="text-foreground/70">From order confirmation (Domestic)</p>
              </div>
              <div className="bg-white rounded-xl p-8 border border-border">
                <h3 className="font-semibold text-lg text-foreground mb-2">Payment Options</h3>
                <p className="text-sm text-foreground/70 mb-2">100% advance or 50% advance with ECGC terms</p>
                <p className="font-semibold text-primary">Flexible Options</p>
              </div>
            </div>

            <div className="bg-primary text-primary-foreground rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-4">Shipping Available Worldwide</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">European Countries</h4>
                  <p>14-20 days via Sea ways</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Asian Countries</h4>
                  <p>7-14 days via Sea ways</p>
                </div>
              </div>
              <p className="text-sm text-primary-foreground/80 mt-4">
                Air ways available based on requirements
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppWidget />
    </>
  )
}
