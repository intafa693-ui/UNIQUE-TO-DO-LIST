
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Navbar from '../components/Navbar'
import { Link, useNavigate, } from 'react-router-dom'
import { useContext,  useState } from 'react'
import { UseData } from '../context/UserContext'



const About = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate=  useNavigate()
  const {data,setData}= useContext(UseData)

   
  const inputHandle= (e)=>{
     const {name,value}= e.target
    switch(name){
      case "email":
         setEmail(value)
         break;
      case 'password':
        setPassword(value)
        break;
    }
    
  }

  const formHandle= (e)=>{
    e.preventDefault()
    if(email.trim()=='' || password.trim()==''){
      alert(`soory user is not avalable `)
      return 
    }

     const user={
      email:email,
      password:password
     }
     console.log(data)
     setData(user)
     
     navigate('/task')
  }


  return (
    <>
    <div className='flex justify-center items-center h-screen flex-col '>
      <div className=' w-1/4 bg-gray-100 py-3 px-3 rounded'>
      <h1 className='py1.5 text-2xl font-bold'>Login to Your Account</h1>
      <h1 className='py-2'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Veritatis, obcaecati.</h1>

      <form onSubmit={formHandle} >
      <Input inputHandle={inputHandle} email={email} password={password} />
      <Button/>
      </form>

       <Link className='ml-[37%] text-blue-600 underline' to='/'>Go to Home</Link>
      </div>
       
       

    </div>
    </>
  )
}

export default About
