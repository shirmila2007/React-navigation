import React from 'react'
import Home from './home'
import About from './about'
import Contact from './contact'
import { Route, Routes } from 'react-router-dom'
import Landingpage from './landingpage'


export default function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Landingpage/>}>
      <Route path='/home' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      </Route>
    </Routes>
    </div>
  )
}
