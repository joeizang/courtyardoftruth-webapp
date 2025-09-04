"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

interface Photo {
  id: string
  src: string
  alt: string
  title: string
  date: string
  category: string
}

const samplePhotos: Photo[] = [
  {
    id: "1",
    src: "/church-congregation-singing-during-sunday-worship-.jpg",
    alt: "Sunday Worship Service",
    title: "Sunday Worship Service",
    date: "December 15, 2024",
    category: "Worship",
  },
  {
    id: "2",
    src: "/church-community-christmas-celebration-with-famili.jpg",
    alt: "Christmas Celebration",
    title: "Christmas Celebration",
    date: "December 24, 2024",
    category: "Events",
  },
  {
    id: "3",
    src: "/church-youth-group-activities-and-fellowship.jpg",
    alt: "Youth Group Fellowship",
    title: "Youth Group Fellowship",
    date: "December 8, 2024",
    category: "Youth",
  },
  {
    id: "4",
    src: "/church-baptism-ceremony-in-baptismal-pool.jpg",
    alt: "Baptism Ceremony",
    title: "Baptism Ceremony",
    date: "November 26, 2024",
    category: "Sacraments",
  },
  {
    id: "5",
    src: "/church-community-outreach-food-drive-volunteers.jpg",
    alt: "Community Food Drive",
    title: "Community Food Drive",
    date: "November 20, 2024",
    category: "Outreach",
  },
  {
    id: "6",
    src: "/church-bible-study-small-group-discussion.jpg",
    alt: "Bible Study Group",
    title: "Wednesday Bible Study",
    date: "November 15, 2024",
    category: "Study",
  },
  {
    id: "7",
    src: "/church-children-ministry-sunday-school-class.jpg",
    alt: "Children's Ministry",
    title: "Children's Sunday School",
    date: "November 12, 2024",
    category: "Children",
  },
  {
    id: "8",
    src: "/church-thanksgiving-dinner-community-gathering.jpg",
    alt: "Thanksgiving Dinner",
    title: "Thanksgiving Community Dinner",
    date: "November 28, 2024",
    category: "Events",
  },
]

const categories = ["All", "Worship", "Events", "Youth", "Sacraments", "Outreach", "Study", "Children"]

export function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredPhotos =
    selectedCategory === "All" ? samplePhotos : samplePhotos.filter((photo) => photo.category === selectedCategory)

  const openLightbox = (photo: Photo) => {
    setSelectedPhoto(photo)
  }

  const closeLightbox = () => {
    setSelectedPhoto(null)
  }

  const navigatePhoto = (direction: "prev" | "next") => {
    if (!selectedPhoto) return

    const currentIndex = filteredPhotos.findIndex((photo) => photo.id === selectedPhoto.id)
    let newIndex

    if (direction === "prev") {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredPhotos.length - 1
    } else {
      newIndex = currentIndex < filteredPhotos.length - 1 ? currentIndex + 1 : 0
    }

    setSelectedPhoto(filteredPhotos[newIndex])
  }

  return (
    <>
      {/* Category Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="text-sm"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredPhotos.map((photo) => (
          <Card
            key={photo.id}
            className="group cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden"
            onClick={() => openLightbox(photo)}
          >
            <CardContent className="p-0">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={photo.src || "/placeholder.svg"}
                  alt={photo.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
              <div className="p-4">
                <h3 className="font-serif font-semibold text-lg mb-1 text-balance">{photo.title}</h3>
                <p className="text-sm text-muted-foreground">{photo.date}</p>
                <span className="inline-block mt-2 px-2 py-1 bg-accent/20 text-accent-foreground text-xs rounded-full">
                  {photo.category}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white"
              onClick={closeLightbox}
            >
              <X className="w-6 h-6" />
            </Button>

            {/* Navigation Buttons */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white"
              onClick={() => navigatePhoto("prev")}
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white"
              onClick={() => navigatePhoto("next")}
            >
              <ChevronRight className="w-6 h-6" />
            </Button>

            {/* Image */}
            <div className="relative">
              <Image
                src={selectedPhoto.src || "/placeholder.svg"}
                alt={selectedPhoto.alt}
                width={800}
                height={600}
                className="max-w-full max-h-[80vh] object-contain"
              />

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-4">
                <h3 className="font-serif font-semibold text-xl mb-1">{selectedPhoto.title}</h3>
                <p className="text-sm opacity-90">{selectedPhoto.date}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
