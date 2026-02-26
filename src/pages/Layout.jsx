import React from 'react'
import { DefaultSidebar } from '../components/Sidebar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className='flex items-start gap-10'>
      <DefaultSidebar />
      <Outlet />
    </div>
  )
}

export default Layout
