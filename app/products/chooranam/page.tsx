'use client'

import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WhatsAppWidget } from '@/components/whatsapp-widget'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Check, Leaf, Droplet, Zap } from 'lucide-react'

export default function ChooranamPage() {
  const product = {
    name: 'Chooranam',
    category: 'Herbal Powder Formulation',
    image: '/images/products/chooranam.jpg',
    description: 'Premium herbal powder formulation prepared for holistic wellness and energy support.',
    longDescription: 'Chooranam is a traditional Siddha herbal powder formulation prepared with carefully selected ingredients to support overall wellness. Prepared according to ancient Siddha protocols without any preservatives or additives, this formulation provides natural support for energy, vitality, and general health maintenance.',
    fullDetails: 'Our Chooranam is a masterpiece of traditional Siddha medicine preparation. Each batch is carefully formulated by our team of qualified Siddha doctors using time-tested methods and authentic ingredients sourced from trusted suppliers. The powder is meticulously ground to the perfect consistency to ensure maximum efficacy and ease of use.',
    ingredients: [
      'Carefully Selected Medicinal Herbs',
      'Natural Plant Extracts',
      'Traditional Base Materials',
      'No Preservatives',
      'No Artificial Additives',
    ],
    benefits: [
      'Boosts energy and vitality naturally',
      'Supports immune system function',
      'Aids digestive health and metabolism',
      'Natural wellness support',
      'Traditional formulation passed down through generations',
      'Chemical-free preparation process',
    ],
    usage: {
      dosage: 'As recommended by qualified Siddha physicians',
      administration: 'Can be mixed with warm water or milk',
      frequency: 'Daily for optimal results',
      duration: 'Consistent use recommended for best results',
    },
    packaging: 'Available in premium packaging - Bulk quantities starting from 200 boxes',
    specifications: {
      form: 'Powder',
      preservation: '100% Natural, No Preservatives',
      manufacturing: 'Under guidance of certified Siddha doctors',
      quality: 'Premium Grade',
      storage: 'Store in cool, dry place away from moisture',
    },
    whatsappNumber: '7639712589',
  }

  const whatsappLink = `https://wa.me/${product.whatsappNumber}?text=Hello%20S.M.SWAMYS%2C%20I%20am%20interested%20in%20${product.name}.%20Please%20provide%20details%20and%20quote.`

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      <WhatsAppWidget />

      <main className="flex-1">
        {/* Breadcrumb */}
        <section className="bg-muted/50 border-b border-border py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-sm">
              <Link href="/products" className="text-primary hover:underline flex items-center gap-1">
                <ArrowLeft size={16} />
                Back to Products
              </Link>
              <span className="text-foreground/50">/</span>
              <span className="text-foreground font-semibold">{product.name}</span>
            </div>
          </div>
        </section>

        {/* Product Details Section */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Image/Visual */}
              <div>
                <div className="sticky top-24 relative h-96 md:h-full md:min-h-96 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-border overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Details Content */}
              <div className="space-y-8">
                {/* Header */}
                <div>
                  <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-2">
                    {product.category}
                  </p>
                  <h1 className="font-serif text-5xl font-bold text-foreground mb-4">
                    {product.name}
                  </h1>
                  <p className="text-xl text-foreground/80 leading-relaxed mb-6">
                    {product.description}
                  </p>
                  <p className="text-foreground/70 leading-relaxed">
                    {product.longDescription}
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex gap-4">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors text-center"
                  >
                    Get Quote via WhatsApp
                  </a>
                  <a
                    href={`tel:7639712589`}
                    className="flex-1 border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary/10 transition-colors text-center"
                  >
                    Call Now
                  </a>
                </div>

                {/* Key Info Cards */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-muted/50 rounded-lg p-4 border border-border">
                    <div className="flex items-center gap-3 mb-2">
                      <Leaf className="text-primary" size={20} />
                      <p className="font-semibold">100% Natural</p>
                    </div>
                    <p className="text-sm text-foreground/70">No preservatives or artificial additives</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4 border border-border">
                    <div className="flex items-center gap-3 mb-2">
                      <Zap className="text-primary" size={20} />
                      <p className="font-semibold">Doctor Approved</p>
                    </div>
                    <p className="text-sm text-foreground/70">Formulated by certified Siddha doctors</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-12 md:py-16 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              Key Benefits
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {product.benefits.map((benefit, index) => (
                <div key={index} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg hover:border-primary transition-all">
                  <div className="flex items-start gap-4">
                    <Check className="text-primary flex-shrink-0 mt-1" size={24} />
                    <p className="text-foreground font-semibold">{benefit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ingredients Section */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              Key Ingredients
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {product.ingredients.map((ingredient, index) => (
                <div key={index} className="bg-muted/50 border border-border rounded-lg p-6 flex items-center gap-3">
                  <Droplet className="text-primary flex-shrink-0" size={20} />
                  <span className="text-foreground font-medium">{ingredient}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Usage & Specifications Section */}
        <section className="py-12 md:py-16 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Usage */}
              <div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Usage Guidelines</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-sm font-semibold text-foreground/70 uppercase">Dosage</p>
                    <p className="text-foreground">{product.usage.dosage}</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-sm font-semibold text-foreground/70 uppercase">How to Use</p>
                    <p className="text-foreground">{product.usage.administration}</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-sm font-semibold text-foreground/70 uppercase">Frequency</p>
                    <p className="text-foreground">{product.usage.frequency}</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-sm font-semibold text-foreground/70 uppercase">Duration</p>
                    <p className="text-foreground">{product.usage.duration}</p>
                  </div>
                </div>
              </div>

              {/* Specifications */}
              <div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Specifications</h3>
                <div className="space-y-4">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-start py-3 border-b border-border">
                      <p className="text-foreground/70 font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}:</p>
                      <p className="text-foreground font-semibold text-right">{value as string}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Packaging & Order Section */}
        <section className="py-12 md:py-16 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-serif text-3xl font-bold text-foreground mb-6">
                  Order Information
                </h3>
                <div className="space-y-4">
                  <div className="bg-card rounded-lg p-6 border border-border">
                    <p className="text-sm font-semibold text-foreground/70 uppercase mb-2">Packaging</p>
                    <p className="text-foreground font-semibold">{product.packaging}</p>
                  </div>
                  <div className="bg-card rounded-lg p-6 border border-border">
                    <p className="text-sm font-semibold text-foreground/70 uppercase mb-2">Delivery</p>
                    <p className="text-foreground font-semibold">7 days from order date (Domestic)</p>
                  </div>
                  <div className="bg-card rounded-lg p-6 border border-border">
                    <p className="text-sm font-semibold text-foreground/70 uppercase mb-2">Payment</p>
                    <p className="text-foreground font-semibold">100% payment or 50% advance (ECGC)</p>
                  </div>
                </div>
              </div>

              {/* Full Details */}
              <div className="bg-card rounded-lg p-8 border-2 border-primary">
                <h4 className="font-semibold text-foreground mb-4 text-lg">About This Product</h4>
                <p className="text-foreground/80 leading-relaxed mb-6">
                  {product.fullDetails}
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors text-center"
                >
                  Request Quote Now
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
