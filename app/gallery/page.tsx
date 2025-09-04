import { PhotoGallery } from "@/components/photo-gallery"

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Photo Gallery</h1>
          <p className="text-xl max-w-2xl mx-auto text-balance">
            Celebrating moments of faith, fellowship, and community at Grace Community Church
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <PhotoGallery />
        </div>
      </section>
    </div>
  )
}
