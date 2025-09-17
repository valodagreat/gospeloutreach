"use client"
import { createContext, useState } from "react"
import NavBar from "../Components/navigation/NavBar"
import Footer from "../Components/navigation/Footer"

export const MyContext = createContext()

const GeneralLayout = ({ children }) => {
  const [page, setPage] = useState(1)

  return (
    <MyContext.Provider value={{ page, setPage }}>
      <div className="min-h-screen flex flex-col">
        <NavBar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </MyContext.Provider>
  )
}

export default GeneralLayout