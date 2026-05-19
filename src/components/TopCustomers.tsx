import { Eye, User } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const TopCustomers = () => {

  return (
    <div className='p-5 shadow-md rounded-md'>
        <div className='flex items-center justify-between gap-10'>
            <h1 className='uppercase text-sm md:text-lg'>Top Customers</h1>
            <select name="" id="" className='border border-gray-200 outline-none text-sm capitalize p-1 md:p-2 px-4 md:px-8 w-fit'>
                <option value="">this week</option>
            </select>
        </div>
        <div className='flex flex-col gap-5 py-10'>
            <div className='flex items-center justify-between bg-green-50 p-4 rounded-xl shadow'>
                <div className='flex items-center gap-4'>
                    <div className='p-4 rounded-full bg-green-200'>
                        <User/>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <h1 className='uppercase tracking-widest text-sm'>Mark Stjohn</h1>
                        <p className='text-sm capitalize text-gray-600'>Customer ID #76431</p>
                    </div>
                </div>
                <div>
                    <Link href={'/'} className='uppercase text-sm tracking-widest hidden md:block'>view</Link>
                    <Eye className='text-gray-600 md:hidden'/>
                </div>
            </div>
            <div className='flex items-center justify-between bg-green-50 p-4 rounded-xl shadow'>
                <div className='flex items-center gap-4'>
                    <div className='p-4 rounded-full bg-green-200'>
                        <User/>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <h1 className='uppercase tracking-widest text-sm'>Mark Stjohn</h1>
                        <p className='text-sm capitalize text-gray-600'>Customer ID #76431</p>
                    </div>
                </div>
                <div>
                    <Link href={'/'} className='uppercase text-sm tracking-widest hidden md:block'>view</Link>
                    <Eye className='text-gray-600 md:hidden'/>
                </div>
            </div>
            <div className='flex items-center justify-between bg-green-50 p-4 rounded-xl shadow'>
                <div className='flex items-center gap-4'>
                    <div className='p-4 rounded-full bg-green-200'>
                        <User/>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <h1 className='uppercase tracking-widest text-sm'>Mark Stjohn</h1>
                        <p className='text-sm capitalize text-gray-600'>Customer ID #76431</p>
                    </div>
                </div>
                <div>
                    <Link href={'/'} className='uppercase text-sm tracking-widest hidden md:block'>view</Link>
                    <Eye className='text-gray-600 md:hidden'/>
                </div>
            </div>
        </div>
    </div>
  )
}

export default TopCustomers