import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Contact Us</h1>
          <p className="text-xl max-w-2xl mx-auto text-balance">
            We'd love to hear from you! Reach out with any questions or to learn more about our church family
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <MapPin className="w-12 h-12 mx-auto mb-4 text-primary" />
                <CardTitle className="text-2xl">Visit Us</CardTitle>
                <CardDescription>Our Church Location</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">123 Faith Street</p>
                <p className="text-muted-foreground">Community City, CC 12345</p>
                <Button className="mt-4 bg-transparent" variant="outline">
                  Get Directions
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Phone className="w-12 h-12 mx-auto mb-4 text-primary" />
                <CardTitle className="text-2xl">Call Us</CardTitle>
                <CardDescription>Phone & Office Hours</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">(555) 123-4567</p>
                <p className="text-muted-foreground">Mon-Fri: 9 AM - 5 PM</p>
                <Button className="mt-4 bg-transparent" variant="outline">
                  Call Now
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Mail className="w-12 h-12 mx-auto mb-4 text-primary" />
                <CardTitle className="text-2xl">Email Us</CardTitle>
                <CardDescription>Send Us a Message</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">info@gracechurch.org</p>
                <p className="text-muted-foreground">We'll respond within 24 hours</p>
                <Button className="mt-4 bg-transparent" variant="outline">
                  Send Email
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Service Times */}
          <div className="mt-16 max-w-2xl mx-auto">
            <Card>
              <CardHeader className="text-center">
                <Clock className="w-12 h-12 mx-auto mb-4 text-primary" />
                <CardTitle className="text-3xl font-serif">Service Times</CardTitle>
                <CardDescription>Join us for worship and fellowship</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-semibold">Sunday Worship Service</span>
                  <span className="text-muted-foreground">10:00 AM</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-semibold">Wednesday Bible Study</span>
                  <span className="text-muted-foreground">7:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-semibold">Friday Youth Group</span>
                  <span className="text-muted-foreground">6:30 PM</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
