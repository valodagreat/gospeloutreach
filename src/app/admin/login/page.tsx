"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuthContext } from "../../../context/AuthContext"
import { Formik, Form, Field, ErrorMessage } from "formik"
import * as Yup from "yup"
import { Loader2, Eye, EyeOff } from "lucide-react"
import Link from "next/link"

const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
})

const AdminLoginPage = () => {
  const { logIn } = useAuthContext()
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState("")

  const handleLogin = async (values: { email: string; password: string }, { setSubmitting }: any) => {
    try {
      setLoginError("")
      await logIn(values.email, values.password)
      router.push("/admin/articles")
    } catch (error: any) {
      setLoginError(error.message || "Login failed. Please check your credentials.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F9FBFC] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <Link href="/" className="font-black text-2xl text-[#000A0F]">
            Gospel Outreach
          </Link>
          <h2 className="mt-4 text-xl font-semibold text-[#000A0F]">Admin Login</h2>
          <p className="mt-2 text-[#4E575C]">Sign in to manage articles</p>
        </div>

        <Formik initialValues={{ email: "", password: "" }} validationSchema={LoginSchema} onSubmit={handleLogin}>
          {({ isSubmitting }) => (
            <Form className="space-y-6">
              {loginError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {loginError}
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#000A0F] mb-2">
                  Email Address
                </label>
                <Field
                  type="email"
                  name="email"
                  className="w-full px-4 py-3 border border-[#EAECED] rounded-lg focus:ring-2 focus:ring-[#003049] focus:border-transparent outline-none transition-colors"
                  placeholder="Enter your email"
                />
                <ErrorMessage name="email" component="div" className="text-red-600 text-sm mt-1" />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-[#000A0F] mb-2">
                  Password
                </label>
                <div className="relative">
                  <Field
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="w-full px-4 py-3 pr-12 border border-[#EAECED] rounded-lg focus:ring-2 focus:ring-[#003049] focus:border-transparent outline-none transition-colors"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#4E575C] hover:text-[#000A0F]"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                <ErrorMessage name="password" component="div" className="text-red-600 text-sm mt-1" />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#003049] text-white font-semibold py-3 px-4 rounded-lg hover:bg-[#1D5775] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5 mr-2" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>
            </Form>
          )}
        </Formik>

        <div className="mt-6 text-center">
          <Link href="/" className="text-[#003049] hover:text-[#1D5775] text-sm font-medium">
            ← Back to Website
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AdminLoginPage
