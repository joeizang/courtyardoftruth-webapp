import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, MapPin, Users, Heart } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-balance">
            Welcome to Grace Community Church
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-balance max-w-3xl mx-auto leading-relaxed">
            A place where faith, hope, and love come together. Join us in worship and fellowship as we grow in God's
            grace.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
              Join Us This Sunday
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              Learn More About Us
            </Button>
          </div>
        </div>
      </section>

      {/* Service Times */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-4">Join Us for Worship</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Come as you are and experience the love of Christ in our welcoming community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <Calendar className="w-12 h-12 mx-auto mb-4 text-primary" />
                <CardTitle className="text-2xl">Sunday Service</CardTitle>
                <CardDescription>Main Worship Service</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold">10:00 AM</p>
                <p className="text-muted-foreground">Every Sunday</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Users className="w-12 h-12 mx-auto mb-4 text-primary" />
                <CardTitle className="text-2xl">Bible Study</CardTitle>
                <CardDescription>Small Group Fellowship</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold">7:00 PM</p>
                <p className="text-muted-foreground">Wednesday Evenings</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Heart className="w-12 h-12 mx-auto mb-4 text-primary" />
                <CardTitle className="text-2xl">Youth Group</CardTitle>
                <CardDescription>Ages 13-18</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold">6:30 PM</p>
                <p className="text-muted-foreground">Friday Evenings</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-4">Explore Our Community</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover the many ways to connect, grow, and serve together.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-3">
                  <div className="w-3 h-3 bg-accent rounded-full"></div>
                  Photo Gallery
                </CardTitle>
                <CardDescription>
                  View memories from our church events, services, and community gatherings.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/gallery">
                  <Button className="w-full">View Gallery</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-3">
                  <div className="w-3 h-3 bg-accent rounded-full"></div>
                  Sermons & Articles
                </CardTitle>
                <CardDescription>Read our latest sermons, announcements, and community articles.</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/articles">
                  <Button className="w-full">Read Articles</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif font-bold mb-8">Visit Us</h2>
          <div className="flex items-center justify-center gap-2 text-lg mb-4">
            <MapPin className="w-5 h-5 text-primary" />
            <span>123 Faith Street, Community City, CC 12345</span>
          </div>
          <p className="text-muted-foreground mb-8">We'd love to meet you! Join us for worship this Sunday.</p>
          <Button size="lg" className="text-lg px-8 py-3">
            Get Directions
          </Button>
        </div>
      </section>
    </div>
  )
}
