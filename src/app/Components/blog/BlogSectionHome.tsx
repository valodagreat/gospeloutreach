"use client"
import { useEffect, useState } from "react"
import BlogCard from "./BlogCard"
import { collection, getFirestore, onSnapshot, query } from "firebase/firestore"
import firebase_app from "../../lib/firebase"
import Link from "next/link"

const scrollbarHideStyles = `
  .hide-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .hide-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`

const BlogSectionHome = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [optionsList, setOptionsList] = useState<any[]>([])

  useEffect(() => {
    setIsLoading(true)
    const q = query(collection(getFirestore(firebase_app), "Article"))
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const recipients: any[] = []
      querySnapshot.forEach((doc) => {
        recipients.push({ ...doc.data(), id: doc.id } as any)
      })
      setOptionsList([...recipients])
    })
    setIsLoading(false)
    return () => {
      unsubscribe()
    }
  }, [])

  return (
    <>
      <style jsx global>
        {scrollbarHideStyles}
      </style>
      <div className="px-4 sm:px-7 md:px-20 lg:px-[80px] xl:px-[120px]">
        <div className="flex justify-between items-center pt-8 md:pt-[60px] xl:pt-[150px] pb-[10px] md:pb-[6px]">
          <h1 className="text-[#CC2630] font-medium text-base md:text-[42px] xl:text-[56px]">
            Our Blog
          </h1>
          <Link
            href="/blog"
            className="flex items-center gap-2 text-[#CC2630] hover:opacity-90 transition-opacity text-sm md:text-base"
          >
            Go to blog →
          </Link>
        </div>

        {isLoading ? (
          <div className="fixed inset-0 flex justify-center items-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#CC2630] border-t-transparent"></div>
          </div>
        ) : (
          <div className="relative w-full">
            <div className="pb-10 md:pb-16 xl:pb-[121px] flex gap-5 xl:gap-8 overflow-x-auto hide-scrollbar snap-x snap-mandatory">
              {optionsList?.map((option) => (
                <div key={option?.id} className="snap-start shrink-0">
                  <BlogCard data={option} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default BlogSectionHome