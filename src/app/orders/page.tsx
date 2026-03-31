import React from 'react'
import img from "@/assets/tendercoconut4.jpg"
import Image from 'next/image'

const page = () => {

    const listing = [
        {
            id:1,
            name:"abiya",
            number:"874982498",
            cartCount:3,
            date:"26/03/2026",
            delivery:"pick-up"
        }
    ]

    const ordersListing = [
        {
            id:1,
            name:"abiya",
            number:"874982498",
            cartCount:3,
            date:"26/03/2026",
            delivery:"pick-up",
            orders: [
                {
                    id:11,
                    image:img,
                    title:"tendercoconut",
                },
                {
                    id:121,
                    image:img,
                    title:"tendercoconut",
                }
            ]
        }
    ]

  return (
    <div>
        <div className='grid grid-cols-2 gap-10'>
            <div>
                <h1 className='text-gray-700 uppercase tracking-widest'>Listing</h1>
                <div className='grid grid-cols-1 my-10'>
                    {
                        listing.map((data)=>{
                            return(
                                <div key={data.id} className='p-3 bg-gray-50 text-sm capitalize shadow rounded-md'>
                                    <div className='flex flex-col gap-4'>
                                        <h1 className='flex justify-between'>Name <span className='text-gray-500'>{data.name}</span></h1>
                                        <p className='flex justify-between'>Contact <span className='text-gray-500'>{data.number}</span></p>
                                        <p className='flex justify-between'>Date <span className='text-gray-500'>{data.date}</span></p>
                                        <p className='flex justify-between'>Delivery <span className='text-gray-500'>{data.delivery}</span></p>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
            <div>
                <h1 className='text-gray-700 uppercase tracking-widest'>assure orders</h1>
                <div className='mt-7'>
                    {
                        ordersListing.map((data)=>{
                            return(
                                <div key={data.id}>

                                <div key={data.id} className='p-3 bg-gray-50 text-sm capitalize shadow rounded-md'>
                                    <div className='flex flex-col gap-4'>
                                        <h1 className='flex justify-between'>Name <span className='text-gray-500'>{data.name}</span></h1>
                                        <p className='flex justify-between'>Contact <span className='text-gray-500'>{data.number}</span></p>
                                        <p className='flex justify-between'>Date <span className='text-gray-500'>{data.date}</span></p>
                                        <p className='flex justify-between'>Delivery <span className='text-gray-500'>{data.delivery}</span></p>
                                        <div className='flex justify-between'>
                                            <p>status</p>
                                            <select name="" id="" className='p-1 px-5 text-xs font-semibold tracking-widest border border-gray-500 capitalize'>
                                                <option value="">shipped</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                    <div>
                                        {data.orders.map((data)=>{
                                            return(
                                                <div key={data.id} className='flex items-center gap-5 p-3 bg-white shadow-md rounded-md'>
                                                    <div>
                                                        <Image src={data.image} width={80} height={80} alt={data.title} className='rounded-md'/>
                                                    </div>
                                                    <div>
                                                        <h1 className='capitalize text-sm tracking-widest'>{data.title}</h1>
                                                        <p className='p-1 mt-2 rounded-full bg-green-700 text-white capitalize w-fit px-6 text-xs'>assured</p>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    </div>
  )
}

export default page