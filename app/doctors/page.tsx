import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WhatsAppWidget } from '@/components/whatsapp-widget'
import { Award, Stethoscope } from 'lucide-react'

export default function DoctorsPage() {
  const doctors = [
    {
      name: 'Dr. M. NEETHIRAJA',
      qualification: 'B.S.M.S., MD(S).',
      regNumber: 'Reg.No. 5715/A',
      role: 'Chief Formulator',
    },
    {
      name: 'Dr. C. SRINIVASAN',
      qualification: 'B.S.M.S., MD(S).',
      regNumber: 'Reg. No. 5676/A',
      role: 'Senior Physician',
    },
    {
      name: 'Dr. A. PRIYA',
      qualification: 'B.S.M.S., MD(S).',
      regNumber: 'Reg.No. 5664/A',
      role: 'Clinical Advisor',
    },
    {
      name: 'Dr. L. SRIDEVI',
      qualification: 'B.S.M.S., MD(S).',
      regNumber: 'Reg.No. 5695/A',
      role: 'Quality Assurance',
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
              Our Qualified Doctors
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl">
              Products formulated and supervised by licensed Siddha physicians with expertise and dedication to traditional medicine.
            </p>
          </div>
        </section>

        {/* About Company */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <Award className="text-primary" size={28} />
                  Since 1940
                </h3>
                <p className="text-foreground/80">
                  A legacy spanning 5 generations of excellence in Siddha medicine formulation and production.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <Stethoscope className="text-primary" size={28} />
                  Certified Doctors
                </h3>
                <p className="text-foreground/80">
                  All products are prepared and supervised by registered and certified Siddha physicians.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <Award className="text-primary" size={28} />
                  100% Herbal
                </h3>
                <p className="text-foreground/80">
                  Pure herbal formulations without any preservatives or chemical additives.
                </p>
              </div>
            </div>

            {/* Company Info Box */}
            <div className="bg-primary text-primary-foreground rounded-xl p-8 mb-16">
              <h2 className="text-3xl font-bold mb-6">S.M.SWAMYS</h2>
              <div className="grid md:grid-cols-2 gap-6 text-sm mb-6">
                <div>
                  <p className="font-semibold mb-2">FASSAI Registration</p>
                  <p className="text-primary-foreground/90">No. 22422080000275</p>
                </div>
                <div>
                  <p className="font-semibold mb-2">MSME UDYAM Registration</p>
                  <p className="text-primary-foreground/90">No. UDYAM-TN-08-0046681</p>
                </div>
                <div>
                  <p className="font-semibold mb-2">Contact</p>
                  <p className="text-primary-foreground/90">9524481833, 7639712589</p>
                </div>
                <div>
                  <p className="font-semibold mb-2">Location</p>
                  <p className="text-primary-foreground/90">No.190, Varatharaja Weavers nagar, Muthiyalpet, Chinna Kanchipuram - 631601</p>
                </div>
              </div>
              <hr className="border-primary-foreground/20 mb-6" />
              <p className="text-lg">
                <span className="font-bold">&quot;Premium Quality 100% Herbal Products Only&quot;</span>
              </p>
            </div>

            {/* Heritage Section */}
            <div className="mb-16 space-y-6">
              <h2 className="font-serif text-3xl font-bold text-foreground">
                A Legacy of Excellence Since 1940
              </h2>
              <div className="bg-muted/50 rounded-xl p-8 border border-border">
                <p className="text-lg text-foreground/80 leading-relaxed mb-4">
                  In 1940, S.M.SWAMYS Ayush Pharma was founded by our Guru Vaithiya SM Swamy. This business is executed entirely by licensed Siddha physicians. Our business is dedicated to the production and development of AYUSH medicine, which is entirely chemical-free.
                </p>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  Producing high-quality medications, making them available with affordable prices are its goals. Trust in our work and support us out. For 5 generations, we have maintained the highest standards of quality, authenticity, and traditional knowledge.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Doctors Grid */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              Our Medical Team
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {doctors.map((doctor) => (
                <div
                  key={doctor.regNumber}
                  className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {/* Avatar */}
                  <div className="h-32 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <Stethoscope className="text-primary/40" size={56} />
                  </div>

                  {/* Info */}
                  <div className="p-6 space-y-3">
                    <h3 className="font-semibold text-lg text-foreground text-center">
                      {doctor.name}
                    </h3>
                    <div className="text-center space-y-1">
                      <p className="text-sm text-foreground/70 font-medium">
                        {doctor.qualification}
                      </p>
                      <p className="text-xs text-primary font-semibold uppercase tracking-wider">
                        {doctor.regNumber}
                      </p>
                    </div>
                    <div className="border-t border-border pt-3">
                      <p className="text-sm text-foreground text-center font-medium">
                        {doctor.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Qualifications & Standards */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              Our Standards & Certifications
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground">Doctor Qualifications</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold text-foreground">B.S.M.S.</h4>
                    <p className="text-foreground/70 text-sm">Bachelor of Siddha Medicine and Surgery</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold text-foreground">MD(S)</h4>
                    <p className="text-foreground/70 text-sm">Doctor of Medicine in Siddha Medicine</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold text-foreground">Registered Practitioners</h4>
                    <p className="text-foreground/70 text-sm">Licensed by Tamil Nadu Siddha Medical Council</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground">Company Certifications</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold text-foreground">FASSAI Registration</h4>
                    <p className="text-foreground/70 text-sm">Food Safety and Standards Authority</p>
                    <p className="text-primary font-semibold text-sm mt-1">22422080000275</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold text-foreground">MSME UDYAM</h4>
                    <p className="text-foreground/70 text-sm">Ministry of Micro, Small & Medium Enterprises</p>
                    <p className="text-primary font-semibold text-sm mt-1">UDYAM-TN-08-0046681</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold text-foreground">AYUSH Registered</h4>
                    <p className="text-foreground/70 text-sm">Ministry of Ayurveda, Yoga & Naturopathy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Information */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12 text-center">
              Quality Assurance & Delivery
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card rounded-xl p-6 border border-border">
                <h3 className="font-semibold text-lg text-foreground mb-4">Minimum Order</h3>
                <p className="text-3xl font-bold text-primary mb-2">200 Boxes</p>
                <p className="text-sm text-foreground/70">Per product per order</p>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border">
                <h3 className="font-semibold text-lg text-foreground mb-4">Delivery Time</h3>
                <p className="text-3xl font-bold text-primary mb-2">7 Days</p>
                <p className="text-sm text-foreground/70">Domestic (From confirmation)</p>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border">
                <h3 className="font-semibold text-lg text-foreground mb-4">Payment Terms</h3>
                <p className="text-lg font-semibold text-primary mb-2">100% Advance</p>
                <p className="text-sm text-foreground/70">Or 50% with ECGC terms</p>
              </div>
            </div>

            <div className="mt-8 bg-primary text-primary-foreground rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-4">International Shipping</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold mb-2">European Countries</p>
                  <p className="text-primary-foreground/90">14-20 days via Sea ways</p>
                </div>
                <div>
                  <p className="font-semibold mb-2">Asian Countries</p>
                  <p className="text-primary-foreground/90">7-14 days via Sea ways</p>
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
