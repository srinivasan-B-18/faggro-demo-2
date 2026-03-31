'use client'
import Image from 'next/image'
import React from 'react'
import logo from "@/assets/logo.png"
import { BellRing, LogIn } from 'lucide-react'
import Link from 'next/link'
import Notification from '@/components/Notification'
import { useState } from "react"
const Navbar = () => {

  const [showNotifaction, setShowNotifaction] = useState(true);

  return (
    <div>
      <nav className='flex justify-between items-center p-2 px-8 shadow-sm bg-white fixed w-full z-40 top-0 left-0 right-0'>
        <Image src={logo} alt="Logo" width={100} height={100} />
        <div className={`${showNotifaction ? "relative" : ""} flex items-center gap-5`}>
          {/* <Link href="/auth/login"><LogIn className='text-gray-500' size={24} /></Link> */}
          {
            showNotifaction ?
              <div className={`absolute top-10 right-0 w-60`}>
                <Notification showNotification={setShowNotifaction} />
              </div> : <></>
          }
          <Link href='/notification'><BellRing size={20} /></Link>
          <Link href='/profile'><Image src={'/virat.webp'} alt='Profile' width={40} height={40} className='rounded-full w-[30px] h-[30px] object-cover' /></Link>
        </div>
      </nav>
    </div>
  )
}

export default Navbar