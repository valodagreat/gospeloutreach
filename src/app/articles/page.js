"use client"
import { useEffect, useState } from "react"
import GeneralLayout from "../Layouts/GeneralLayout"
import { getArticles } from "../lib/firestore"
import BlogCard from "../Components/blog/BlogCard"

const ArticlesPage = () => {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true)
        const result = await getArticles(20)

        if (result.success) {
          setArticles(result.articles)
        } else {
          setError(result.error)
        }
      } catch (err) {
        setError("Failed to fetch articles")
        console.error("Error fetching articles:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchArticles()
  }, [])

  if (loading) {
    return (
      <GeneralLayout>
        <div className="flex justify-center items-center min-h-[60vh]">
          <div className="flex flex-col items-center gap-4">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#003049] border-t-transparent"></div>
            <p className="text-[#4E575C]">Loading articles...</p>
          </div>
        </div>
      </GeneralLayout>
    )
  }

  if (error) {
    return (
      <GeneralLayout>
        <div className="flex justify-center items-center min-h-[60vh]">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-[#000A0F] mb-4">Error Loading Articles</h2>
            <p className="text-[#4E575C]">{error}</p>
          </div>
        </div>
      </GeneralLayout>
    )
  }

  return (
    <GeneralLayout>
      <div className="p-5 md:px-10 w-full">
        <div className="py-8 md:py-12">
          <h1 className="font-bold text-[32px] leading-[38.4px] md:text-[48px] md:leading-[57.6px] text-[#000A0F] mb-4">
            Articles
          </h1>
          <p className="font-normal text-[1.1rem] text-[#4E575C] max-w-3xl">
            Discover inspiring articles about faith, biblical teachings, and Christian living.
          </p>
        </div>

        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pb-12">
            {articles.map((article) => (
              <div key={article.id} className="w-full">
                <BlogCard data={article} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex justify-center items-center h-[40vh] w-full">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-[#000A0F] mb-4">No Articles Yet</h2>
              <p className="text-[#4E575C] text-lg">
                Check back soon for inspiring content.
              </p>
            </div>
          </div>
        )}
      </div>
    </GeneralLayout>
  )
}

export default ArticlesPage