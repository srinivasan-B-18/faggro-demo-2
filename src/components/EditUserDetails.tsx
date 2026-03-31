import React from 'react'

const EditUserDetails = ({setEdit}:any) => {
  return (
    <div className='bg-white w-full h-screen'>
      <div className='flex justify-between items-center p-4'>
        <h1 className='text-xl md:text-2xl font-bold text-[#4AB44C]'>Edit User</h1>
        <div className='flex gap-4'>
        <button onClick={()=>setEdit(false)} className='bg-red-600 cursor-pointer text-white text-xs px-4 py-2 rounded-md' type='submit'>Cancel</button>
        </div>
      </div>
        <form action="" className='flex flex-col gap-4 bg-white p-4 rounded-lg w-full shadow-sm border border-gray-100'>
            <input className='border border-gray-300 rounded-md p-2 w-full' type="text" placeholder='Name' />
            <input className='border border-gray-300 rounded-md p-2 w-full' type="text" placeholder='Phone' />
            <input className='border border-gray-300 rounded-md p-2 w-full' type="email" placeholder='Email' />
            <input className='border border-gray-300 rounded-md p-2 w-full' type="text" placeholder='Address' />
            <input className='border border-gray-300 rounded-md p-2 w-full' type="file" />
            <button className='bg-green-600 text-white px-4 py-2 rounded-md w-full' type='submit'>Update</button>
        </form>    
    </div>
  )
}

export default EditUserDetails