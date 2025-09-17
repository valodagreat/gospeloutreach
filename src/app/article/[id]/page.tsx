"use client"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import GeneralLayout from "../../Layouts/GeneralLayout"
import { getArticle } from "../../lib/firestore"
import BlogContent from "../../Components/blog/BlogContent"
import SingleBlogHero from "../../Components/blog/SingleBlogHero"
import { Loader2, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useAuthContext } from "../../../context/AuthContext"

const ArticlePage = () => {
  const params = useParams()
  const { user } = useAuthContext()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchArticle = async () => {
      if (!params.id) return

      try {
        setLoading(true)
        const result = await getArticle(params.id as string)

        if (result.success) {
          setArticle(result.article)
        } else {
          setError(result.error)
        }
      } catch (err) {
        setError("Failed to fetch article")
        console.error("Error fetching article:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchArticle()
  }, [params.id])

  if (loading) {
    return (
      <GeneralLayout>
        <div className="flex justify-center items-center min-h-[60vh]">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-[#003049]" />
            <p className="text-[#4E575C]">Loading article...</p>
          </div>
        </div>
      </GeneralLayout>
    )
  }

  if (error || !article) {
    return (
      <GeneralLayout>
        <div className="flex justify-center items-center min-h-[60vh]">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-[#000A0F] mb-4">Article Not Found</h2>
            <p className="text-[#4E575C] mb-6">{error || "The article you're looking for doesn't exist."}</p>
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 bg-[#003049] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#1D5775] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Articles
            </Link>
          </div>
        </div>
      </GeneralLayout>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <SingleBlogHero articleData={article} edit={!!user} id={params.id as string} />

      {/* Article Content */}
      <div className="bg-white">
        <BlogContent articleData={article} />
      </div>

      {/* Navigation and Related Content */}
      <div className="bg-[#F9FBFC] py-12">
        <div className="max-w-4xl mx-auto px-5 md:px-10">
          {/* Back to Articles Link */}
          <div className="mb-8">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-[#003049] hover:text-[#1D5775] font-medium transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Articles
            </Link>
          </div>

          {/* Article Tags/Category */}
          {article.category && (
            <div className="mb-8">
              <h3 className="font-semibold text-[#000A0F] mb-3">Category</h3>
              <span className="inline-block bg-[#003049] text-white px-4 py-2 rounded-full text-sm font-medium">
                {article.category}
              </span>
            </div>
          )}

          {/* Share Section */}
          <div className="border-t border-[#EAECED] pt-8">
            <h3 className="font-semibold text-[#000A0F] mb-4">Share this article</h3>
            <div className="flex gap-4">
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: article.title,
                      text: article.description,
                      url: window.location.href,
                    })
                  } else {
                    navigator.clipboard.writeText(window.location.href)
                    alert("Link copied to clipboard!")
                  }
                }}
                className="bg-[#F1F3F4] hover:bg-[#EAECED] px-4 py-2 rounded-lg font-medium text-[#000A0F] transition-colors"
              >
                Share
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href)
                  alert("Link copied to clipboard!")
                }}
                className="bg-[#F1F3F4] hover:bg-[#EAECED] px-4 py-2 rounded-lg font-medium text-[#000A0F] transition-colors"
              >
                Copy Link
              </button>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-[#003049] text-white rounded-lg p-8 mt-12 text-center">
            <h3 className="font-bold text-2xl mb-4">Stay Connected</h3>
            <p className="mb-6 opacity-90">
              Get notified when we publish new articles to help strengthen your faith and deepen your relationship with
              God.
            </p>
            <a
              href="mailto:contact@gospeloutreach@gmail.com"
              className="inline-block bg-white text-[#003049] font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Subscribe for Updates
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ArticlePage
