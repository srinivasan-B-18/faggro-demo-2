"use client"
import Image from 'next/image'
import React from 'react'
import { categories } from '@/assets/data'
import { Users, Package, ShoppingCart } from 'lucide-react'
import Link from 'next/link'
import TopCustomers from '@/components/TopCustomers'
import RecentLeads from '@/components/RecentLeads'
import dynamic from "next/dynamic";

const page = () => {

const LeadsBarChart = dynamic(() => import("../components/charts/LeadsBarChart"), {
  ssr: false,
});
const BarChart = dynamic(() => import("../components/charts/BarChart"), {
  ssr: false,
});

  return (
    <div>
        <h1 className='text-2xl font-bold text-[#4AB44C]'>Dashboard</h1>
        {/* <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mt-4'>
            <div className='bg-white p-4 rounded-lg shadow-sm border border-gray-100'>
              <div className='bg-green-500 p-2 rounded-full w-10 h-10 flex items-center justify-center'>
                <Users size={20} className='text-white'/>
              </div>
                <h2 className='text-sm md:text-lg font-medium'>Total Users</h2>
                <p className='text-sm md:text-2xl font-light'>10</p>
            </div>
            <div className='bg-white p-4 rounded-lg shadow-sm border border-gray-100'>
              <div className='bg-green-500 p-2 rounded-full w-10 h-10 flex items-center justify-center'>
                <Package size={20} className='text-white'/>
              </div>
                <h2 className='text-sm md:text-lg font-medium'>Total Products</h2>
                <p className='text-sm md:text-2xl font-light'>10</p>
            </div>
            <div className='bg-white p-4 rounded-lg shadow-sm border border-gray-100'>
              <div className='bg-green-500 p-2 rounded-full w-10 h-10 flex items-center justify-center'>
                <ShoppingCart size={20} className='text-white'/>
              </div>
                <h2 className='text-sm md:text-lg font-medium'>Total Orders</h2>
                <p className='text-sm md:text-2xl font-light'>10</p>
            </div>
            <div className='bg-white p-4 rounded-lg shadow-sm border border-gray-100'>
              <div className='bg-green-500 p-2 rounded-full w-10 h-10 flex items-center justify-center'>
                <ChartBar size={20} className='text-white'/>
              </div>
                <h2 className='text-sm md:text-lg font-medium'>Total Revenue</h2>
                <p className='text-sm md:text-2xl font-light'>2000</p>
            </div>
        </div> */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-10 my-8'>
          <div className='p-4 rounded-md bg-linear-to-br from-emerald-500 to-emerald-900 text-white'>
            <div className='flex justify-between'>
              <div className='flex flex-col gap-2'>
                <p className='text-xl'>Total Orders</p>
                <h1 className='text-2xl'>20,705</h1>
              </div>
              <div className='p-3 rounded-full bg-white h-fit'>
                <ShoppingCart className='text-emerald-900'/>
              </div>
            </div>
            <div className='flex justify-between mt-7 items-center text-xs'>
                <p>Increase in orders last week</p>
                <p>3.22%</p>
            </div>
          </div>
          <div className='p-4 rounded-md bg-linear-to-br from-green-500 to-green-900 text-white'>
            <div className='flex justify-between'>
              <div className='flex flex-col gap-2'>
                <p className='text-xl'>Total Customers</p>
                <h1 className='text-2xl'>84,127</h1>
              </div>
              <div className='p-3 rounded-full bg-white h-fit'>
                <Users className='text-green-900'/>
              </div>
            </div>
            <div className='flex justify-between mt-7 items-center text-xs'>
                <p>Total visitors decreased by</p>
                <p> 1.25%</p>
            </div>
          </div>
          <div className='p-4 rounded-md bg-linear-to-br from-orange-500 to-orange-900 text-white'>
            <div className='flex justify-between'>
              <div className='flex flex-col gap-2'>
                <p className='text-xl'>Total Listings</p>
                <h1 className='text-2xl'>15,278</h1>
              </div>
              <div className='p-3 rounded-full bg-white h-fit'>
                <Package className='text-orange-900'/>
              </div>
            </div>
          </div>
        </div>
        <div className='mt-8'>
          <h1 className='text-2xl font-bold text-[#4AB44C] mt-4'>Categories</h1>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mt-4'>
            {
              categories.map((item) => (
                <Link href={'/products/categoey'} key={item.id} className='bg-white p-4 rounded-lg shadow-sm border border-gray-100'>
                  <Image src={item.image} alt={item.name} className='w-15 h-15 mx-auto object-cover rounded-lg' />
                  <h2 className='text-sm mt-2 font-medium text-center'>{item.name}</h2>
                </Link>
              ))
            }
          </div>
        </div>
        <div className='py-10 grid grid-cols-1 gap-10'>
          <div>
            <TopCustomers/>
          </div>
          <div>
            <RecentLeads/>
          </div>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
          <div>
            <LeadsBarChart/>
          </div>
          <div>
            <BarChart/>
          </div>
        </div>
    </div>
  )
}

export default page