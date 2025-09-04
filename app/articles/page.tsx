import { ArticleList } from "@/components/article-list"

export default function ArticlesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Sermons & Articles</h1>
          <p className="text-xl max-w-2xl mx-auto text-balance">
            Explore our latest sermons, announcements, and community insights to grow in faith and fellowship
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <ArticleList />
        </div>
      </section>
    </div>
  )
}
