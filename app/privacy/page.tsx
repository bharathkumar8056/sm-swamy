import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WhatsAppWidget } from '@/components/whatsapp-widget'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPage() {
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
              Privacy Policy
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
                    1. Introduction
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    S.M.SWAMYS (&quot;Company&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates this website. This Privacy Policy explains how we collect, use, disclose, and otherwise handle your information when you visit our website and use our services.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    2. Information We Collect
                  </h2>
                  <p className="text-foreground/80 leading-relaxed mb-4">
                    We may collect information about you in a variety of ways when you interact with our website and services:
                  </p>
                  <ul className="space-y-3 text-foreground/80">
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span><strong>Contact Information:</strong> When you contact us through email, phone, or WhatsApp, we may collect your name, email address, phone number, and message content.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span><strong>Order Information:</strong> When placing an order, we collect information necessary to process and fulfill your order.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span><strong>Device Information:</strong> We automatically receive information about your device, including IP address, browser type, and operating system.</span>
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    3. How We Use Your Information
                  </h2>
                  <p className="text-foreground/80 leading-relaxed mb-4">
                    We use the information we collect in the following ways:
                  </p>
                  <ul className="space-y-3 text-foreground/80">
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>To process and fulfill your orders and requests</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>To communicate with you about your orders and inquiries</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>To improve our website and services</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>To prevent fraud and illegal activities</span>
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    4. Information Sharing and Disclosure
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    We do not sell, trade, or rent your personal information to third parties. We may share your information only with trusted service providers who assist us in operating our website and conducting our business, under strict confidentiality agreements.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    5. Data Security
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    We implement appropriate technical and organizational measures to protect your information against unauthorized access, disclosure, or alteration. However, no method of transmission over the Internet is 100% secure.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    6. Your Rights
                  </h2>
                  <p className="text-foreground/80 leading-relaxed mb-4">
                    You have the right to:
                  </p>
                  <ul className="space-y-3 text-foreground/80">
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>Access the personal information we hold about you</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>Request correction of inaccurate or incomplete information</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>Request deletion of your information</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-primary font-semibold">•</span>
                      <span>Opt-out of marketing communications</span>
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    7. Third-Party Links
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    Our website may contain links to third-party websites. We are not responsible for the privacy practices of external sites. We encourage you to review the privacy policies of any third-party websites before providing your information.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    8. Children&apos;s Privacy
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    Our website is not intended for children under 13 years of age. We do not knowingly collect information from children. If we become aware of such collection, we will take steps to delete this information.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    9. Contact Us
                  </h2>
                  <p className="text-foreground/80 leading-relaxed mb-4">
                    If you have questions about this Privacy Policy or our privacy practices, please contact us:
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
