"use client"
import Link from 'next/link'
import React, { useState } from 'react'
import {Users,Package,MonitorCog,ListIndentIncrease,LayoutDashboard,FileChartPie, Coins } from 'lucide-react'
import { FaHome,FaBoxes } from "react-icons/fa";
import { LuFileUser } from "react-icons/lu";
import { TbBoxAlignBottomFilled } from "react-icons/tb";
import { IoNewspaperOutline } from "react-icons/io5";
import { AiFillProduct } from "react-icons/ai";
import { CiBoxList } from "react-icons/ci";
const Sidebar = () => {

  const [open,setOpen] = useState(false);
  const [openCms,setOpenCms] = useState(false);
  const [openQa,setOpenQa] = useState(false);

  return (
    <div className='h-screen min-h-screen w-16 md:w-60 bg-gray-50 p-4 fixed top-17 left-0'>
        <ul className='flex flex-col gap-2 text-sm'>
            <Link href="/"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><LayoutDashboard size={20}/><span className='hidden md:block'>Dashboard</span></li></Link>
            <Link href="/users"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><Users size={20}/><span className='hidden md:block'>Users</span></li></Link>
            <div>
              <li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2' onClick={()=>setOpen(!open)}><Package size={20}/><span className='hidden md:block'>Products</span></li>
              <div className={`${open ? 'flex flex-col h-auto' : 'hidden h-0'}`}>
                <Link href="/products"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><AiFillProduct/><span className='hidden md:block'>Assure</span></li></Link>
                <Link href="/products"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><FaBoxes/><span className='hidden md:block'>Trade</span></li></Link>
                <Link href="/products"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><CiBoxList/><span className='hidden md:block'>Listing</span></li></Link>
              </div>
            </div>
            <div>
              <div>
              <li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2' onClick={()=>setOpenCms(!openCms)}><MonitorCog size={20}/><span className='hidden md:block'>Cms</span></li>
              <div className={`${openCms ? 'flex flex-col h-auto' : 'hidden h-0'}`}>
                <Link href="/cms/home"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><FaHome/><span className='hidden md:block'>Home</span></li></Link>
                <Link href="/cms/about"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><LuFileUser/><span className='hidden md:block'>About</span></li></Link>
                <Link href="/cms/footer"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><TbBoxAlignBottomFilled/><span className='hidden md:block'>Footer</span></li></Link>
                <Link href="/cms/news"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><IoNewspaperOutline/><span className='hidden md:block'>News</span></li></Link>
              </div>
            </div>
            </div>
             <div>
              <div>
                <li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2' onClick={()=>setOpenQa(!openQa)}><ListIndentIncrease size={20}/><span className='hidden md:block'>QA Details</span></li>
                <div className={`${openQa ? 'flex flex-col h-auto' : 'hidden h-0'}`}>
                  <Link href="/qadetails/prebooking"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><ListIndentIncrease size={20}/><span className='hidden md:block'>Prebooking</span></li></Link>
                  <Link href="/qadetails/addseller"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><ListIndentIncrease size={20}/><span className='hidden md:block'>Add Seller</span></li></Link>
                  <Link href="/qadetails/unverifiedlisting"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><ListIndentIncrease size={20}/><span className='hidden md:block'>unverified listing</span></li></Link>
                </div>
              </div>
              </div>
             {/* <Link href="/grain"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><FileChartPie size={20}/><span className='hidden md:block'>Grain Analysis</span></li></Link>  */}
             <Link href="/priceprediction"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><Coins size={20}/><span className='hidden md:block'>Price Prediction</span></li></Link>
             <Link href="/grainanalyser"><li className='p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2'><FileChartPie size={20}/><span className='hidden md:block'>Grain Analyser</span></li></Link>
        </ul>
    </div>
  )
}

export default Sidebar