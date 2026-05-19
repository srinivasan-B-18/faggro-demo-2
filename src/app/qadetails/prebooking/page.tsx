import React from 'react'
import img1 from "@/assets/Blackgram1.png"
import Image from 'next/image'
import { IndianRupeeIcon } from 'lucide-react'

const page = () => {

  const bookings = [
    {
      id:1,           
      name:"BLACKGRAM",
      date:"jan 12,2022",
      price:299999,
      weight:"Tons",
      person: {
        id:1,
        name:"virat",
        number:75875656,
        date:"03/05/2026"
      }
    },
    {
      id:1,           
      name:"BLACKGRAM",
      date:"jan 12,2022",
      price:299999,
      weight:"Tons",
      person: {
        id:1,
        name:"virat",
        number:75875656,
        date:"03/05/2026"
      }
    },
    {
      id:1,           
      name:"BLACKGRAM",
      date:"jan 12,2022",
      price:299999,
      weight:"Tons",
      person: {
        id:1,
        name:"virat",
        number:75875656,
        date:"03/05/2026"
      }
    },
    {
      id:1,           
      name:"BLACKGRAM",
      date:"jan 12,2022",
      price:299999,
      weight:"Tons",
      person: {
        id:1,
        name:"virat",
        number:75875656,
        date:"03/05/2026"
      }
    }
  ]

  return (
    <div>
      <h1 className='text-2xl font-semibold capitalize'>Pre booking</h1>
      <div className='p-6 grid grid-cols-2 gap-10'>
        {
          bookings.map((data,i) => {
            return (
              <div key={i} className='p-4 rounded-xl bg-gray-50 shadow-sm'>
                <div className='flex flex-col gap-4'>
                  <div className='flex justify-between gap-10'>
                    <div className='flex gap-2 items-center'>
                    <div>
                      <Image src={img1} alt='image' width={80} height={80} className='rounded-2xl'/>
                    </div>
                    <div>
                      <h1>{data.name}</h1>
                      <p>2 {data.weight}</p>
                    </div>
                  </div>
                  <div className='flex flex-col gap-2'>
                    <p className='text-sm capitalize'>{data.date}</p>
                    <p className='flex items-center gap-1 text-green-700'><IndianRupeeIcon size={14}/>{data.price}/{data.weight}</p>
                  </div>
                  </div>
                  <div className='mt-4 flex flex-col gap-2 border-t border-gray-200 pt-4'>
                    <h1 className='text-lg capitalize'>pre booking by</h1>
                    <p className='text-sm capitalize'>{data.person.name}</p>
                    <p className='text-sm'>{data.person.number}</p>
                    <p className='text-sm'>Date : {data.person.date}</p>
                  </div>
                </div>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default page