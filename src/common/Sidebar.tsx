"use client"
import Link from 'next/link'
import React, { useState } from 'react'
import {Users,Package,MonitorCog,ListIndentIncrease,LayoutDashboard } from 'lucide-react'

const Sidebar = () => {

  const [open,setOpen] = useState(false);
  const [openCms,setOpenCms] = useState(false);

  return (
    <div className='h-screen min-h-screen w-16 md:w-60 bg-gray-50 p-4 fixed top-17 left-0'>
        <ul className='flex flex-col gap-2 text-sm'>
            <Link href="/"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><LayoutDashboard size={20}/><span className='hidden md:block'>Dashboard</span></li></Link>
            <Link href="/users"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><Users size={20}/><span className='hidden md:block'>Users</span></li></Link>
            <div>
              <li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2' onClick={()=>setOpen(!open)}><Package size={20}/><span className='hidden md:block'>Products</span></li>
              <div className={`${open ? 'flex flex-col h-auto' : 'hidden h-0'}`}>
                <Link href="/products"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><span className='hidden md:block'>Assure</span></li></Link>
                <Link href="/products"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><span className='hidden md:block'>Trade</span></li></Link>
                <Link href="/products"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><span className='hidden md:block'>Listing</span></li></Link>
              </div>
            </div>
            <div>
              <div>
              <li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2' onClick={()=>setOpenCms(!openCms)}><MonitorCog size={20}/><span className='hidden md:block'>Cms</span></li>
              <div className={`${openCms ? 'flex flex-col h-auto' : 'hidden h-0'}`}>
                <Link href="/cms/home"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><span className='hidden md:block'>Home</span></li></Link>
                <Link href="/cms/about"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><span className='hidden md:block'>About</span></li></Link>
                <Link href="/cms/footer"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><span className='hidden md:block'>Footer</span></li></Link>
                <Link href="/cms/news"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><span className='hidden md:block'>News</span></li></Link>
              </div>
            </div>
            </div>
             <Link href="/qadetails"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><ListIndentIncrease size={20}/><span className='hidden md:block'>QA Details</span></li></Link>
        </ul>
    </div>
  )
}

export default Sidebar