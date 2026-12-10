
import Home from './pages/Home'
import Login from './pages/Login'
import Task from './pages/Task'
import { Routes,Route } from 'react-router-dom'

const App = () => {
  return (
   
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
         <Route path='/login' element={<Login/>}/>
         <Route path='/task' element={<Task/>}/>
      </Routes>
    </div>
   
  )
}

export default App
