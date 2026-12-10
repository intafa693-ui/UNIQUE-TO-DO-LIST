import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { UseData } from '../context/UserContext'
import Button from './ui/Button'
const Navbar = () => {

 

  return (

    <div className='flex justify-between items-center px-2  my-3 py-3  bg-gray-300 rounded-2xl min-w-fit mx-20 '>
       <h1 className='text-3xl font-bold  '>Task Manager</h1>
       <button className='text-2xl font-bold bg-blue-500 hover:bg-blue-400 px-3 py-2 rounded cursor-pointer'><Link to='/login'>Login</Link></button>
    </div>
    
  )
}

export default Navbar
