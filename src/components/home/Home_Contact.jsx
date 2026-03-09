import React, { useEffect, useState } from 'react'
import body from '../../assets/img/banner1_ContactHome.jpg'
import Home_Contact_img from './Home_Contact_img'
import Home_Contact_list from './Home_Contact_list'

const ContactHome = ({ posts }) => {
  const [current, setCurrent] = useState(0)
  // slider
  useEffect(() => {
    if (posts.length === 0) return

    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % Math.min(posts.length, 5))
    }, 4000)

    return () => clearInterval(timer)
  }, [posts])

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Background */}
      <img
        src={body}
        className="absolute inset-0 w-full h-full object-cover blur-md scale-105"
        alt="Banner"
      />
      <div className="absolute inset-0 bg-black/60" />

      <h1 className="relative z-10 pt-24 mb-12 text-center text-4xl font-bold text-white">
        Tin Tức
      </h1>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-stretch">
          <Home_Contact_img posts={posts} current={current} />
          <Home_Contact_list posts={posts} />
        </div>
      </div>
    </div>
  )
}

export default ContactHome
