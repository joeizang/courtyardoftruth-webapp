"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, User } from "lucide-react"
import { getAllArticles } from "@/lib/articles"

const categories = ["All", "Sermons", "Announcements", "Community", "Events"]

export function ArticleList() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const articles = getAllArticles()

  const filteredArticles =
    selectedCategory === "All" ? articles : articles.filter((article) => article.category === selectedCategory)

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

      {/* Articles Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((article) => (
          <Card key={article.slug} className="hover:shadow-lg transition-shadow group">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary" className="text-xs">
                  {article.category}
                </Badge>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4 mr-1" />
                  {article.date}
                </div>
              </div>
              <CardTitle className="text-xl font-serif group-hover:text-primary transition-colors">
                <Link href={`/articles/${article.slug}`} className="text-balance">
                  {article.title}
                </Link>
              </CardTitle>
              <CardDescription className="text-balance">{article.excerpt}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-muted-foreground">
                  <User className="w-4 h-4 mr-1" />
                  {article.author}
                </div>
                <Link href={`/articles/${article.slug}`}>
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                    Read More →
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">No articles found in this category.</p>
        </div>
      )}
    </>
  )
}
