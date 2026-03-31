"use client"
import { useAppContext } from '@/context/AppContext';
import Link from 'next/link'
import React, { useState } from 'react'

const page = () => {

  const [formData,setFormData] = useState({
    email:"",
    password:""
  });

  const { login } = useAppContext();

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name,value } = e.target;
    setFormData({...formData,[name]:value})
  }

    const handleForm = async (e:React.FormEvent) => {
        e.preventDefault();
       await login(formData);
    };

  return (
    <div className='p-4'>
        <h1 className='text-2xl font-light tracking-widest mb-4 text-center text-green-700 uppercase'>Login</h1>
        <form onSubmit={handleForm} className='p-5 shadow-md rounded-md flex flex-col gap-6 w-full md:w-1/2 mx-auto text-sm'>
            <input name='email' value={formData.email} onChange={handleInput} type="text" placeholder='Email' className='border border-gray-300 rounded-md p-2' />
            <input name='password' value={formData.password} onChange={handleInput} type="password" placeholder='Password' className='border border-gray-300 rounded-md p-2' />
            <p className='text-sm text-center'>Don&apos;t have an account? <Link href="/auth/register" className='text-green-700 font-light tracking-widest'>Register</Link></p>
            <button type='submit' className='bg-green-700 uppercase tracking-widest font-light text-white py-2 rounded-md'>Login</button>
        </form>
    </div>
  )
}

export default page