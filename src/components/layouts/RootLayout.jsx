import React from 'react'
import NavBar from '../common/NavBar'
import Footer from '../common/Footer'
import { Outlet } from 'react-router'

const RootLayout = () => {
  return (
    <div>

      <NavBar/>
       <Outlet/>
      {/* <Footer/>  */}

    </div>
  )
}

export default RootLayout