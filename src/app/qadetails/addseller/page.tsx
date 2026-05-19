import React from 'react'

const page = () => {
  return (
    <div>
        <h1 className='text-2xl font-semibold capitalize'>Add Seller</h1>
        <div className='p-6 grid grid-cols-1 gap-10'>
            <div>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31108.801363474868!2d80.21829412816996!3d12.933399918813143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00ab4e71a59a3b%3A0xf09a71ba5cfeff6d!2sFaggro%20Agri%20Technologies%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1775812057034!5m2!1sen!2sin" width="400" height="250" style={{border:0}} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
            <div>
                <button className='bg-green-600 tracking-widest text-white p-2 rounded-md capitalize font-semibold'>fetch location</button>
            </div>
            <div>
                <form className='flex flex-col gap-2'>
                    <input type="text" placeholder='Name' className='border border-gray-200 p-2 rounded-md' />
                    <input type="text" placeholder='Phone' className='border border-gray-200 p-2 rounded-md' />
                    <input type="text" placeholder='Email' className='border border-gray-200 p-2 rounded-md' />
                    <textarea placeholder='Address' className='border border-gray-200 p-2 rounded-md' />
                    <input type="text" placeholder='Pincode' className='border border-gray-200 p-2 rounded-md' />
                    <button type='submit' className='bg-green-600 text-white p-2 rounded-md w-fit'>Add Seller</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default page