import { useState } from 'react'
import './App.css'
import {Routes,Route} from 'react-router-dom'
import Landing from './Pages/LandingPage/Landing'
import Login from './Pages/AuthPages/Login'
import Signup from './Pages/AuthPages/Signup'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path="/" element={<Landing/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
      </Routes>
    </>
  )
}

export default App
