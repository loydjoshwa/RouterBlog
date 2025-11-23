import React from 'react'
import Registration from './component/Registration.jsx'
import "./App.css"
import { Routes,Route } from 'react-router-dom'
import Login from './component/Login.jsx'
import Home from "./component/Home.jsx"

const App = () => {
  return (
    <div>
      <Routes>
      <Route path='/' element={<Registration />}/>
      <Route path='/login' element={<Login />}/>
      <Route path='/home' element={<Home />}/>
      </Routes>
    </div>
  )
}

export default App
