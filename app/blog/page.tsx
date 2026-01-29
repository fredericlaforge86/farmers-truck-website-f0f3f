import Link from 'next/link'
import { getAllPosts } from '@/lib/blog'

export const metadata = {
  title: "Blog - Farmers' Truck",
  description: 'Articles about mobile markets, food access, and community food systems.',
}

export default function BlogPage() {
  const posts = getAllPosts()

  // Group posts by category
  const categories = [...new Set(posts.map((p) => p.category))]

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-ft-green mb-4">Blog</h1>
      <p className="text-gray-600 mb-8 max-w-2xl">
        Insights on mobile markets, food desert solutions, and building community food systems.
      </p>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        <span className="text-sm text-gray-500 mr-2">Filter:</span>
        {categories.map((cat) => (
          <span
            key={cat}
            className="px-3 py-1 bg-gray-100 rounded-full text-sm hover:bg-ft-orange hover:text-white cursor-pointer transition"
          >
            {cat}
          </span>
        ))}
      </div>

      {/* Posts Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="border rounded-lg p-6 hover:shadow-lg transition"
          >
            <span className="text-xs text-ft-orange font-medium uppercase tracking-wide">
              {post.category}
            </span>
            <h2 className="text-xl font-semibold mt-2 mb-3">
              <Link
                href={`/blog/${post.slug}`}
                className="hover:text-ft-green transition"
              >
                {post.title}
              </Link>
            </h2>
            <p className="text-gray-600 text-sm line-clamp-3">{post.excerpt}</p>
            <div className="flex justify-between items-center mt-4">
              <span className="text-gray-400 text-xs">{post.date}</span>
              <Link
                href={`/blog/${post.slug}`}
                className="text-ft-orange text-sm font-medium hover:text-ft-green"
              >
                Read more →
              </Link>
            </div>
          </article>
        ))}
      </div>

      {posts.length === 0 && (
        <p className="text-gray-500 text-center py-12">
          No blog posts yet. Check back soon!
        </p>
      )}
    </div>
  )
}
