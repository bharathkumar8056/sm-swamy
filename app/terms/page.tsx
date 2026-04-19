import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WhatsAppWidget } from '@/components/whatsapp-widget'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function TermsPage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Header */}
        <section className="border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link href="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-4">
              <ArrowLeft size={18} />
              Back to Home
            </Link>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Terms of Service
            </h1>
          </div>
        </section>

        {/* Content */}
        <section className="py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <div className="text-foreground/70 mb-8">
                <p>Last updated: April 2024</p>
              </div>

              <div className="space-y-8">
                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    1. Agreement to Terms
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    By accessing and using this website and purchasing products from S.M.SWAMYS, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    2. Use License
                  </h2>
                  <p className="text-foreground/80 leading-relaxed mb-4">
                    Permission is granted to temporarily download one copy of the materials (information or software) on S.M.SWAMYS website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                  </p>
                  <ul className="space-y-3 text-foreground/80">
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>Modifying or copying the materials</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>Using the materials for any commercial purpose or for any public display</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>Attempting to decompile or reverse engineer any software contained on the website</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>Removing any copyright or other proprietary notations from the materials</span>
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    3. Disclaimer
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    The materials on S.M.SWAMYS website are provided on an &apos;as is&apos; basis. S.M.SWAMYS makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    4. Limitations
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    In no event shall S.M.SWAMYS or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on S.M.SWAMYS website.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    5. Product Information
                  </h2>
                  <p className="text-foreground/80 leading-relaxed mb-4">
                    All product information, descriptions, and claims are provided for informational purposes. Our products are:
                  </p>
                  <ul className="space-y-3 text-foreground/80">
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>100% herbal formulations prepared by qualified Siddha doctors</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>Not intended to diagnose, treat, cure, or prevent any disease</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>Should be used as directed or under guidance of qualified practitioners</span>
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    6. Accuracy of Materials
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    The materials appearing on S.M.SWAMYS website could include technical, typographical, or photographic errors. S.M.SWAMYS does not warrant that any of the materials on its website are accurate, complete, or current. S.M.SWAMYS may make changes to the materials contained on its website at any time without notice.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    7. Links
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    S.M.SWAMYS has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by S.M.SWAMYS of the site. Use of any such linked website is at the user&apos;s own risk.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    8. Modifications
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    S.M.SWAMYS may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    9. Order and Payment Terms
                  </h2>
                  <p className="text-foreground/80 leading-relaxed mb-4">
                    When placing an order:
                  </p>
                  <ul className="space-y-3 text-foreground/80">
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>Minimum order quantity is 200 boxes per product</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>Payment: 100% advance or 50% advance with ECGC terms</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>Delivery time: 7 days from order confirmation (domestic)</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>International shipping: 7-20 days depending on location</span>
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    10. Cancellation and Returns
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    Please contact us directly regarding any concerns about your order, including cancellation or returns. Our team will work with you to resolve any issues.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    11. Governing Law
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    12. Contact Information
                  </h2>
                  <p className="text-foreground/80 leading-relaxed mb-4">
                    For any questions regarding these Terms of Service, please contact us:
                  </p>
                  <div className="bg-muted/50 rounded-lg p-6 border border-border">
                    <p className="text-foreground font-semibold mb-2">S.M.SWAMYS</p>
                    <p className="text-foreground/80">No.190, Varatharaja Weavers nagar, Muthiyalpet, Chinna Kanchipuram - 631601</p>
                    <p className="text-foreground/80">Email: <a href="mailto:smswamysofficial@gmail.com" className="hover:text-primary transition">smswamysofficial@gmail.com</a></p>
                    <p className="text-foreground/80">Phone: 7639712589</p>
                  </div>
                </section>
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
