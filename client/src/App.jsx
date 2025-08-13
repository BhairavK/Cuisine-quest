import React from 'react'
import {Routes , Route} from 'react-router-dom'
import './index.css'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Login from './pages/Login'
import Register from './pages/Register'
import Discover from './pages/Discover'
import PostRecipe from './pages/PostRecipe'


const App = () => {
  return (
    <div>
    <Navbar/>
    <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/Login' element={<Login/>} />
        <Route path='/Register' element={<Register/>} />
        <Route path='/Discover' element={<Discover/>} />
        <Route path='/PostRecipe' element={<PostRecipe/>} />
    </Routes>
    <Footer/>
    </div>
  )
}

export default App
