import { notFound } from "next/navigation"
import { ArticleContent } from "@/components/article-content"
import { getArticleBySlug, getAllArticles } from "@/lib/articles"

interface ArticlePageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const articles = getAllArticles()
  return articles.map((article) => ({
    slug: article.slug,
  }))
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticleBySlug(params.slug)

  if (!article) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <ArticleContent article={article} />
    </div>
  )
}
