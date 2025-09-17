"use client"
import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { useAuthContext } from "../../../../context/AuthContext"
import { getArticle, updateArticle } from "../../../../lib/firestore"
import { Formik, Form, Field, ErrorMessage } from "formik"
import * as Yup from "yup"
import { Loader2, ArrowLeft } from "lucide-react"
import Link from "next/link"
import dynamic from "next/dynamic"

const Editor = dynamic(() => import("@tinymce/tinymce-react").then((mod) => mod.Editor), {
  ssr: false,
  loading: () => <div className="h-64 bg-gray-100 animate-pulse rounded-lg"></div>,
})

const ArticleSchema = Yup.object().shape({
  title: Yup.string().required("Title is required").max(100, "Title must be less than 100 characters"),
  description: Yup.string()
    .required("Description is required")
    .max(200, "Description must be less than 200 characters"),
  category: Yup.string().required("Category is required"),
  author: Yup.string().required("Author is required"),
  image: Yup.string().url("Must be a valid URL").required("Image URL is required"),
  body: Yup.string().required("Article content is required"),
})

const EditArticlePage = () => {
  const { user, loading } = useAuthContext()
  const router = useRouter()
  const params = useParams()
  const [article, setArticle] = useState(null)
  const [articleLoading, setArticleLoading] = useState(true)
  const [editorContent, setEditorContent] = useState("")

  useEffect(() => {
    if (!loading && !user) {
      router.push("/admin/login")
    }
  }, [user, loading, router])

  useEffect(() => {
    const fetchArticle = async () => {
      if (!params.id) return

      try {
        const result = await getArticle(params.id as string)
        if (result.success) {
          setArticle(result.article)
          setEditorContent(result.article.body || "")
        } else {
          router.push("/admin/articles")
        }
      } catch (error) {
        console.error("Error fetching article:", error)
        router.push("/admin/articles")
      } finally {
        setArticleLoading(false)
      }
    }

    if (user && params.id) {
      fetchArticle()
    }
  }, [user, params.id, router])

  const handleSubmit = async (values: any, { setSubmitting, setStatus }: any) => {
    try {
      setStatus("")
      const articleData = {
        ...values,
        body: editorContent,
        updatedAt: new Date(),
      }

      const result = await updateArticle(params.id as string, articleData)

      if (result.success) {
        router.push("/admin/articles")
      } else {
        setStatus(result.error || "Failed to update article")
      }
    } catch (error: any) {
      setStatus(error.message || "An error occurred while updating the article")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading || articleLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#003049]" />
      </div>
    )
  }

  if (!user || !article) {
    return null
  }

  return (
    <div className="min-h-screen bg-[#F9FBFC]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-[#000A0F]">Edit Article</h1>
              <p className="text-[#4E575C] mt-2">Update your article content</p>
            </div>
            <Link
              href="/admin/articles"
              className="flex items-center gap-2 text-[#003049] hover:text-[#1D5775] font-medium"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Articles
            </Link>
          </div>

          <Formik
            initialValues={{
              title: article.title || "",
              description: article.description || "",
              category: article.category || "",
              author: article.author || "",
              image: article.image || "",
              body: article.body || "",
            }}
            validationSchema={ArticleSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, status, setFieldValue }) => (
              <Form className="space-y-6">
                {status && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    {status}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="title" className="block text-sm font-medium text-[#000A0F] mb-2">
                      Article Title
                    </label>
                    <Field
                      type="text"
                      name="title"
                      className="w-full px-4 py-3 border border-[#EAECED] rounded-lg focus:ring-2 focus:ring-[#003049] focus:border-transparent outline-none"
                      placeholder="Enter article title"
                    />
                    <ErrorMessage name="title" component="div" className="text-red-600 text-sm mt-1" />
                  </div>

                  <div>
                    <label htmlFor="category" className="block text-sm font-medium text-[#000A0F] mb-2">
                      Category
                    </label>
                    <Field
                      as="select"
                      name="category"
                      className="w-full px-4 py-3 border border-[#EAECED] rounded-lg focus:ring-2 focus:ring-[#003049] focus:border-transparent outline-none"
                    >
                      <option value="">Select a category</option>
                      <option value="Biblical Teachings">Biblical Teachings</option>
                      <option value="Apologetics">Apologetics</option>
                      <option value="Inspiring Stories">Inspiring Stories</option>
                      <option value="Practical Guidance">Practical Guidance</option>
                      <option value="Evangelistic Tools">Evangelistic Tools</option>
                      <option value="Faith">Faith</option>
                      <option value="Prayer">Prayer</option>
                      <option value="Devotional">Devotional</option>
                    </Field>
                    <ErrorMessage name="category" component="div" className="text-red-600 text-sm mt-1" />
                  </div>
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-[#000A0F] mb-2">
                    Description
                  </label>
                  <Field
                    as="textarea"
                    name="description"
                    rows={3}
                    className="w-full px-4 py-3 border border-[#EAECED] rounded-lg focus:ring-2 focus:ring-[#003049] focus:border-transparent outline-none resize-none"
                    placeholder="Brief description of the article"
                  />
                  <ErrorMessage name="description" component="div" className="text-red-600 text-sm mt-1" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="author" className="block text-sm font-medium text-[#000A0F] mb-2">
                      Author
                    </label>
                    <Field
                      type="text"
                      name="author"
                      className="w-full px-4 py-3 border border-[#EAECED] rounded-lg focus:ring-2 focus:ring-[#003049] focus:border-transparent outline-none"
                      placeholder="Author name"
                    />
                    <ErrorMessage name="author" component="div" className="text-red-600 text-sm mt-1" />
                  </div>

                  <div>
                    <label htmlFor="image" className="block text-sm font-medium text-[#000A0F] mb-2">
                      Featured Image URL
                    </label>
                    <Field
                      type="url"
                      name="image"
                      className="w-full px-4 py-3 border border-[#EAECED] rounded-lg focus:ring-2 focus:ring-[#003049] focus:border-transparent outline-none"
                      placeholder="https://example.com/image.jpg"
                    />
                    <ErrorMessage name="image" component="div" className="text-red-600 text-sm mt-1" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#000A0F] mb-2">Article Content</label>
                  <div className="border border-[#EAECED] rounded-lg overflow-hidden">
                    <Editor
                      apiKey="your-tinymce-api-key"
                      value={editorContent}
                      init={{
                        height: 400,
                        menubar: false,
                        plugins: [
                          "advlist autolink lists link image charmap print preview anchor",
                          "searchreplace visualblocks code fullscreen",
                          "insertdatetime media table paste code help wordcount",
                        ],
                        toolbar:
                          "undo redo | formatselect | bold italic backcolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | removeformat | help",
                        content_style: "body { font-family: Arial, sans-serif; font-size: 14px }",
                      }}
                      onEditorChange={(content) => {
                        setEditorContent(content)
                        setFieldValue("body", content)
                      }}
                    />
                  </div>
                  <ErrorMessage name="body" component="div" className="text-red-600 text-sm mt-1" />
                </div>

                <div className="flex gap-4 pt-6">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#003049] text-white font-semibold py-3 px-8 rounded-lg hover:bg-[#1D5775] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="animate-spin h-5 w-5 mr-2" />
                        Updating...
                      </>
                    ) : (
                      "Update Article"
                    )}
                  </button>

                  <Link
                    href="/admin/articles"
                    className="bg-[#F1F3F4] text-[#000A0F] font-semibold py-3 px-8 rounded-lg hover:bg-[#EAECED] transition-colors"
                  >
                    Cancel
                  </Link>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  )
}

export default EditArticlePage
