"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthContext } from "../../../context/AuthContext"
import { getArticles, deleteArticle } from "../../../lib/firestore"
import { Loader2, Plus, Edit, Trash2, Eye } from "lucide-react"
import Link from "next/link"
import dayjs from "dayjs"

const AdminArticlesPage = () => {
  const { user, loading, logOut } = useAuthContext()
  const router = useRouter()
  const [articles, setArticles] = useState([])
  const [articlesLoading, setArticlesLoading] = useState(true)
  const [deleteLoading, setDeleteLoading] = useState("")

  useEffect(() => {
    if (!loading && !user) {
      router.push("/admin/login")
    }
  }, [user, loading, router])

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const result = await getArticles(50)
        if (result.success) {
          setArticles(result.articles)
        }
      } catch (error) {
        console.error("Error fetching articles:", error)
      } finally {
        setArticlesLoading(false)
      }
    }

    if (user) {
      fetchArticles()
    }
  }, [user])

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return

    try {
      setDeleteLoading(id)
      const result = await deleteArticle(id)
      if (result.success) {
        setArticles(articles.filter((article: any) => article.id !== id))
      } else {
        alert("Failed to delete article")
      }
    } catch (error) {
      alert("Error deleting article")
    } finally {
      setDeleteLoading("")
    }
  }

  const handleLogout = async () => {
    try {
      await logOut()
      router.push("/")
    } catch (error) {
      console.error("Logout error:", error)
    }
  }

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#003049]" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F9FBFC]">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#000A0F]">Article Management</h1>
              <p className="text-[#4E575C] mt-2">Manage your blog articles</p>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/admin/create-article"
                className="bg-[#003049] text-white font-semibold py-2 px-4 rounded-lg hover:bg-[#1D5775] transition-colors flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                New Article
              </Link>
              <Link href="/" className="text-[#003049] hover:text-[#1D5775] font-medium">
                View Website
              </Link>
              <button onClick={handleLogout} className="text-[#4E575C] hover:text-[#000A0F] font-medium">
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Articles List */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {articlesLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-[#003049]" />
            </div>
          ) : articles.length === 0 ? (
            <div className="text-center py-12">
              <h3 className="text-lg font-semibold text-[#000A0F] mb-2">No articles yet</h3>
              <p className="text-[#4E575C] mb-6">Create your first article to get started</p>
              <Link
                href="/admin/create-article"
                className="inline-flex items-center gap-2 bg-[#003049] text-white font-semibold py-2 px-4 rounded-lg hover:bg-[#1D5775] transition-colors"
              >
                <Plus className="h-4 w-4" />
                Create Article
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#F1F3F4]">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-[#000A0F]">Title</th>
                    <th className="text-left py-4 px-6 font-semibold text-[#000A0F]">Category</th>
                    <th className="text-left py-4 px-6 font-semibold text-[#000A0F]">Author</th>
                    <th className="text-left py-4 px-6 font-semibold text-[#000A0F]">Date</th>
                    <th className="text-left py-4 px-6 font-semibold text-[#000A0F]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {articles.map((article: any) => (
                    <tr key={article.id} className="border-b border-[#EAECED] hover:bg-[#F9FBFC]">
                      <td className="py-4 px-6">
                        <div>
                          <h3 className="font-semibold text-[#000A0F] mb-1">{article.title}</h3>
                          <p className="text-sm text-[#4E575C] line-clamp-2">{article.description}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-block bg-[#003049] text-white px-3 py-1 rounded-full text-sm">
                          {article.category}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-[#4E575C]">{article.author}</td>
                      <td className="py-4 px-6 text-[#4E575C]">
                        {article.createdAt
                          ? article.createdAt.seconds
                            ? dayjs(article.createdAt.seconds * 1000).format("MMM DD, YYYY")
                            : dayjs(article.createdAt).format("MMM DD, YYYY")
                          : "N/A"}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/article/${article.id}`}
                            className="p-2 text-[#4E575C] hover:text-[#003049] hover:bg-[#F1F3F4] rounded-lg transition-colors"
                            title="View Article"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                          <Link
                            href={`/admin/edit-article/${article.id}`}
                            className="p-2 text-[#4E575C] hover:text-[#003049] hover:bg-[#F1F3F4] rounded-lg transition-colors"
                            title="Edit Article"
                          >
                            <Edit className="h-4 w-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(article.id, article.title)}
                            disabled={deleteLoading === article.id}
                            className="p-2 text-[#4E575C] hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                            title="Delete Article"
                          >
                            {deleteLoading === article.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Trash2 className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminArticlesPage
