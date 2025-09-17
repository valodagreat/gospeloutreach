"use client"
import { useContext, useRef, useState } from "react"
import { MyContext } from "../../Layouts/GeneralLayout"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuthContext } from "../../../context/AuthContext"

const NavBar = () => {
  const navTabs = ["articles"]
  const { page, setPage } = useContext(MyContext)
  const { user } = useAuthContext()
  const router = useRouter()
  const [dropDown, setDropDown] = useState(false)
  const [openNav, setOpenNav] = useState(false)
  const ref = useRef()

  const handleButtonClick = () => {
    const element = document.getElementById("subscribecontainer")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      openNav && setOpenNav(false)
    }
  }

  const handleSetPage = () => {
    if (page > 1) {
      setPage(1)
    }
  }

  const customPage = () => {
    handleSetPage()
    setDropDown((val) => !val)
    router.push(`/admin/create-article`)
  }

  const articleReads = () => {
    handleSetPage()
    setDropDown((val) => !val)
    router.push(`/admin/articles`)
  }

  return (
    <>
      <nav
        className={`${openNav && " md:flex"} sticky z-[50] top-0 flex bg-[#FDFDFD] w-full h-[68px] md:h-[120px] p-5 md:px-10 md:py-7 items-center justify-between shadow-sm`}
      >
        <div onClick={() => handleSetPage()} className="">
          <Link className="font-black md:text-4xl text-[#000A0F]" href="/">
            Gospel Outreach
          </Link>
        </div>
        <div className="md:mx-auto hidden md:block">
          <ul className="flex md:flex-row flex-col list-none">
            <li className="text-[18px] text-[#000A0F] font-medium leading-[24px] ml-2 smallLaptop:ml-[24px]">
              <a href="#Offer">What We Offer</a>
            </li>
            <li className="text-[18px] text-[#000A0F] font-medium leading-[24px] ml-2 smallLaptop:ml-[24px]">
              <a href="#OurVision">Our Vision</a>
            </li>
            {navTabs?.map((item) => (
              <li
                className="text-[18px] text-[#000A0F] font-medium leading-[24px] ml-2 smallLaptop:ml-[24px] capitalize"
                key={item}
              >
                <Link href={`/${item}`}>{item}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="ml-auto flex items-center">
          <Link onClick={() => handleSetPage()} href="/search">
            <div className="rounded-full hover:bg-[#003049] bg-[#F1F3F4] h-[32px] w-[32px] md:h-[48px] md:w-[48px] flex justify-center items-center cursor-pointer group">
              <svg
                className="group-hover:hidden md:h-[24px] md:w-[24px] h-[18px] w-[18px]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <svg
                className="hidden group-hover:block md:h-[24px] md:w-[24px] h-[18px] w-[18px] text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </Link>
          {user && (
            <div ref={ref} className="mx-3 bg-[#F1F3F4] rounded-[4px] h-[48px] relative text-[#003049] cursor-pointer">
              <span
                onClick={() => setDropDown((val) => !val)}
                className="flex justify-center items-center gap-x-1 h-full px-4 py-3.5 w-full"
              >
                <p className="font-semibold text-[16px] leading-[150%]">Admin features</p>
                <svg
                  className="w-[24px] h-[24px] md:block hidden"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
              <div
                className={`${dropDown ? "block" : "hidden"} h-[108px] w-[180px] absolute z-[1] bg-[#F1F3F4] rounded-[4px] right-0 top-[56px]`}
              >
                <div className="w-full h-full flex flex-col gap-y-1">
                  <div
                    onClick={customPage}
                    className="flex items-center justify-center px-4 py-3.5 text-[#003049] rounded-[4px] hover:bg-[#003049] hover:text-[#F9FBFC]"
                  >
                    <p className="font-semibold text-[16px] leading-[150%]">Create article</p>
                  </div>
                  <div
                    onClick={articleReads}
                    className="flex items-center justify-center px-4 py-3.5 text-[#003049] rounded-[4px] hover:bg-[#003049] hover:text-[#F9FBFC]"
                  >
                    <p className="font-semibold text-[16px] leading-[150%]">Manage articles</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="mr-3 ml-5 md:hidden block">
          <svg
            onClick={() => setOpenNav(true)}
            className="w-[18px] h-[16px]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </div>
      </nav>
      <nav
        className={`bg-[#FDFDFD] w-full h-screen fixed top-0 left-0 z-[55] p-5 ${openNav ? "block" : "hidden"} md:hidden`}
      >
        <div className="flex w-full">
          <div className="ml-auto">
            <svg
              onClick={() => setOpenNav(false)}
              className="w-[24px] h-[24px] cursor-pointer"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        </div>
        <ul className="flex md:flex-row flex-col list-none">
          {navTabs?.map((item) => (
            <li
              onClick={() => setOpenNav(false)}
              className="text-[17px] text-[#000A0F] font-medium leading-[24px] my-3"
              key={item}
            >
              <Link href={`/${item}`}>{item}</Link>
            </li>
          ))}
        </ul>
        {user && (
          <div>
            <button
              onClick={() => {
                handleSetPage()
                router.push(`/admin/create-article`)
              }}
              className="text-white bg-[#003049] font-semibold text-[16px] leading-[24px] rounded-[4px] h-[52px] w-[170px] hover:bg-[#1D5775] mt-6"
            >
              Create Article
            </button>
          </div>
        )}
      </nav>
    </>
  )
}

export default NavBar