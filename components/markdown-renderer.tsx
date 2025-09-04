"use client"

interface MarkdownRendererProps {
  content: string
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // Simple markdown parser for basic formatting
  const parseMarkdown = (text: string) => {
    return (
      text
        // Headers
        .replace(/^### (.*$)/gim, '<h3 class="text-2xl font-serif font-bold mt-8 mb-4 text-balance">$1</h3>')
        .replace(/^## (.*$)/gim, '<h2 class="text-3xl font-serif font-bold mt-10 mb-6 text-balance">$1</h2>')
        .replace(/^# (.*$)/gim, '<h1 class="text-4xl font-serif font-bold mt-12 mb-8 text-balance">$1</h1>')

        // Bold and italic
        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
        .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')

        // Links
        .replace(/\[([^\]]+)\]$$([^)]+)$$/g, '<a href="$2" class="text-primary hover:underline">$1</a>')

        // Paragraphs
        .replace(/\n\n/g, '</p><p class="mb-4 leading-relaxed">')

        // Line breaks
        .replace(/\n/g, "<br />")
    )
  }

  const htmlContent = `<p class="mb-4 leading-relaxed">${parseMarkdown(content)}</p>`

  return <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: htmlContent }} />
}
