'use client'
import React, { createContext, useState } from 'react'
import NavBar from '../Components/NavBar/NavBar';
import Footer from '../Components/Footer/Footer';

export const MyContext = createContext();
const GeneralLayout = ({children}) => {
  const [page, setPage] = useState(1);
  return (
    <MyContext.Provider value={{ page, setPage }}>
        <NavBar />
        {children}
        <Footer />
    </MyContext.Provider>
  )
}

export default GeneralLayout