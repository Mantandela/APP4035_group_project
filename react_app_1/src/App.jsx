import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Nav from './components/nav.jsx'
import Banner from './components/banner.jsx'
import Services from './components/services.jsx'
import Signup from './components/signup.jsx'
import Footer from './components/footer.jsx'
import {Routes, Route} from "react-router"
import Dashboard from './components/dashboard.jsx'
import Login from './components/login.jsx'

function App() {
 return(
  <>
      <Nav/>

      <Routes> 
      <Route path='/' element={<Banner/>} />
      <Route path='/services' element={<Services/>} />
      <Route path='/signup' element={<Signup/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/dashboard' element={<Dashboard/>} />'
      
      </Routes>

      <Footer/>
      
    </>
  )
}

export default App
