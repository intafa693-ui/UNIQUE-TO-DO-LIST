import React, { useState } from 'react'
const Task = () => {

const [inputData, setInputData] = useState('')
const [Task, setTask] = useState([])
   const inputHandle= (e)=>{
    setInputData(e.target.value)
   }

   const formHandle= (e)=>{
    e.preventDefault()

    if(inputData.trim()==''){
        return
    }

    setTask((prev)=>[...prev,inputData])
     setInputData('')
   }

    const removeBtn= (data)=>{
        
      const filterData=   Task.filter((val)=>val!==data)
        setTask(filterData)
    }

  return (
    <div className='flex min-h-screen justify-center items-center'>
        <div className=''>

            <form onSubmit={formHandle}>
                <div className='flex '>
                <input 
                onChange={inputHandle}
                value={inputData}
                className='
                py-4 px-2 bg-gray-100 w-1/1 outline-none rounded-tl-md rounded-bl-md text-2xl font-semibold border-2 border-gray-600
                '
                type="text"
                placeholder='Add Task'
                 />
                 <button className='py-4 px-4 bg-blue-500 text-2xl font-bold rounded-tr-md rounded-br-md cursor-pointer hover:bg-blue-400 '>Add</button>
                 </div>
            </form>
                {Task.map((value,idx)=>
                 <ul key={idx}>
                    <li className='flex justify-between items-center py-4 px-2 bg-gray-500 rounded-md my-3'>
                        <span className='text-2xl font-semibold'>{value}</span>
                        <button onClick={()=>removeBtn(value)} className='text-2xl bg-blue-500 hover:bg-blue-400 py-2 px-3 rounded-md cursor-pointer '>Delete</button>
                    </li>
                 </ul>
                )}
        </div>
    </div>
  )
}

export default Task
