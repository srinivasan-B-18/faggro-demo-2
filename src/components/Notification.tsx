import { Eye, MessageCircle, X } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Notification = ({showNotification}) => {
  return (
    <div className='p-4 rounded-md shadow-md bg-white'>
        <div className='flex items-center justify-between mb-3'>
            <MessageCircle className='text-gray-400' size={14}/>
            <X onClick={()=>showNotification(false)} className='text-red-500' size={15}/>
        </div>
        <div className='p-2 bg-gray-50 rounded-xl text-sm capitalize flex items-center justify-between'>
            <h1 className='text-green-700'>new order recived</h1>
            <Link href={'/'} className='text-sky-900'><Eye size={16}/></Link>
        </div>
    </div>
  )
}

export default Notification