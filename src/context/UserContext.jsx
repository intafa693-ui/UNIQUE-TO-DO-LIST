import React, { createContext, useState } from 'react'
  
  export const UseData=  createContext()
const UserContext = ({children}) => {
    const [data, setData] = useState(null)
  return (
    <div>
      <UseData.Provider value={{data,setData}}>
      {children}
      </UseData.Provider>
    </div>
  )
}

export default UserContext


