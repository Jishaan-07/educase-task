 
import React from 'react'
import './App.css'
import Landing from './Pages/Landing'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import Profile from './Pages/Profile'
import { Route, Routes, useNavigate } from 'react-router-dom'


function App() {

 
  return (
    <>
<Routes>
  <Route path='/' element={<Landing/>}  />
    <Route path='/login' element={<Login/>}  />
  <Route path='/signUp' element={<Signup/>}  />
  <Route path='/profile' element={<Profile/>}  />

</Routes>

     </>
  )
}

export default App
