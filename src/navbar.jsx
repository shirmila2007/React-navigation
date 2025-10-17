import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom';
import Home from './home';
import About from './about';
import Contact from './contact';

export default function Navbar() {
    const navigate=useNavigate();
    function navigateTo(path){
        navigate(`${path}`)
    }
  return (
    <div className='nav'>
      <ul>
        <li onClick={()=>{navigateTo('/home')}}>home</li>
        <li onClick={()=>{navigateTo('/about')}}>about</li>
        <li onClick={()=>{navigateTo('/contact')}}>contact</li>
      </ul>
    </div>
  )
}

