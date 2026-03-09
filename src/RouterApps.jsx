import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import News from './pages/News'
import Character from './pages/Character'
import Contact from './pages/Contact'
import Profile from './pages/Profile'
import ScrollToTop from './components/ScrollToTop'

const RoutersApp = ({ dulieu }) => {
  return (
    <>
    <ScrollToTop/>
    <Routes>
      <Route path="/" element={<Home dulieu={dulieu} />} />
      <Route path="/news" element={<News dulieu={dulieu}/>} />
      <Route path="/character" element={<Character />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
    </>
    
  )
}

export default RoutersApp
