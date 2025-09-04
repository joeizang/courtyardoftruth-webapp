export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">About Us</h1>
          <p className="text-xl max-w-2xl mx-auto text-balance">
            Learn more about our church family, mission, and the heart behind Grace Community Church
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-serif font-bold mb-6">Our Mission</h2>
            <p className="text-lg leading-relaxed mb-8">
              At Grace Community Church, we are committed to loving God, loving people, and making disciples. We believe
              in creating a welcoming environment where everyone can experience the transforming power of God's grace
              and grow in their relationship with Jesus Christ.
            </p>

            <h2 className="text-3xl font-serif font-bold mb-6">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-serif font-semibold mb-3">Faith</h3>
                <p>We believe in the power of faith to transform lives and communities.</p>
              </div>
              <div>
                <h3 className="text-xl font-serif font-semibold mb-3">Community</h3>
                <p>We are stronger together, supporting one another through life's journey.</p>
              </div>
              <div>
                <h3 className="text-xl font-serif font-semibold mb-3">Service</h3>
                <p>We are called to serve others as Christ served us.</p>
              </div>
              <div>
                <h3 className="text-xl font-serif font-semibold mb-3">Growth</h3>
                <p>We encourage continuous spiritual growth and learning.</p>
              </div>
            </div>

            <h2 className="text-3xl font-serif font-bold mb-6">Our History</h2>
            <p className="text-lg leading-relaxed">
              Founded in 1985, Grace Community Church has been serving our local community for nearly four decades. What
              started as a small group of families meeting in a living room has grown into a vibrant congregation of
              over 500 members, all united by our shared love for Christ and commitment to serving others.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
