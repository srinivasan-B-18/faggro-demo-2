"use client"
import { useAppContext } from '@/context/AppContext';
import Link from 'next/link'
import React, { useState } from 'react'

const page = () => {

  const [formData,setFormData] = useState({
    name:"",
    email:"",
    password:""
  });

  const { register } = useAppContext();

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name,value } = e.target;
    setFormData({...formData,[name]:value})
  }

    const handleForm = async (e:React.FormEvent) => {
        e.preventDefault();
       await register(formData);
    };

  return (
    <div>
        <h1 className='text-2xl font-light tracking-widest mb-4 text-center text-green-700 uppercase'>Register</h1>
        <form onSubmit={handleForm} className='p-5 shadow-md rounded-md flex flex-col gap-6 w-1/2 mx-auto text-sm'>
            <input onChange={handleInput} name='name' value={formData.name} type="text" placeholder='Name' className='border border-gray-300 rounded-md p-2' />
            <input onChange={handleInput} name='email' value={formData.email} type="text" placeholder='Email' className='border border-gray-300 rounded-md p-2' />
            <input onChange={handleInput} name='password' value={formData.password} type="password" placeholder='Password' className='border border-gray-300 rounded-md p-2' />
            <p>Already have an account? <Link href="/auth/login" className='text-green-700 font-light tracking-widest'>Login</Link></p>
            <button type='submit' className='bg-green-700 uppercase tracking-widest font-light text-white py-2 rounded-md'>Register</button>
        </form>
    </div>
  )
}

export default page