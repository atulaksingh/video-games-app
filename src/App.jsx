import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Games from './pages/Games'
import Contact from './pages/Contact'
import './index.css'

function App() {
  

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Games />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>

    </>
  )
}

export default App
