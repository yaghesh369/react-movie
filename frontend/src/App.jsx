import './css/App.css'
import React, { useState } from 'react'
import MovieCards from './components/MovieCards'
import Home from './pages/Home'
import {Routes,Route} from 'react-router-dom'
import Favorites from './pages/Favorites'
import NavBar from './components/NavBar'
import { MovieProvider } from './contexts/MovieContext'
function App() {
  const movienumber = 1; 

  return (
    <MovieProvider>
        <NavBar/>
    <main className='main-content'>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/favorites' element={<Favorites/>}/>

      </Routes>

    </main>

    </MovieProvider>

  )
}

export default App
