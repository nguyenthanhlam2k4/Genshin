import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LuMouse } from "react-icons/lu";
import banner1 from '../../assets/img/banner1.jpeg'
import banner2 from '../../assets/img/banner2.jpg'
import banner3 from '../../assets/img/banner3.jpg'

const images = [banner1, banner2, banner3]

const Banner = () => {
  const [current, setCurrent] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  // Thay ảnh mỗi 7s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length)
    }, 7000)
    return () => clearInterval(interval)
  }, [])

  // Lắng nghe rê chuột
  useEffect(() => {
    const handleMouseMove = e => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const offsetX = (mousePos.x / window.innerWidth - 0.5) * 2
  const offsetY = (mousePos.y / window.innerHeight - 0.5) * 2

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background fade + parallax nhẹ */}
      <AnimatePresence>
        <motion.img
          key={current}
          src={images[current]}
          alt="Banner"
          className="w-full h-full object-cover absolute top-0 left-0"
          style={{
            transform: `translate(${offsetX * 20}px, ${offsetY * 20}px) scale(1.1)` // background parallax
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
        />
      </AnimatePresence>

      {/* Overlay gradient động */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/30 animate-gradientBG"></div>

      {/* Particles tự chuyển động */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-white w-1 h-1 rounded-full opacity-70"
          animate={{
            x: [0, Math.random() * 25 - 12.5, 0], // biên độ tăng chút
            y: [0, Math.random() * 25 - 12.5, 0],
            opacity: [0.2, 1, 0.2]
          }}
          transition={{
            duration: 4 + Math.random() * 3, // nhanh hơn trước
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut"
          }}
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`
          }}
        />
      ))}


      {/* Text & Buttons cố định */}
      <div className="absolute inset-0 flex flex-col items-start justify-center pt-40 px-6 md:px-20 text-white space-y-6">
        <motion.h1
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold drop-shadow-lg"
        >
          Genshin - Impact
        </motion.h1>

        <motion.p
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="text-lg md:text-2xl max-w-xl drop-shadow-md"
        >
          Đi vào thế giới thần kì đầy mạo hiểm
        </motion.p>

        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="flex gap-4 mt-4"
        >
          <button className="bg-[#00d2d3] text-black font-semibold px-6 py-2 rounded-full hover:bg-[#00b0b1] hover:scale-105 hover:shadow-lg cursor-pointer transition truncate">
            Bắt đầu
          </button>
          <button className="border border-white text-white font-semibold px-6 py-2 rounded-full hover:bg-white hover:text-black hover:scale-105 hover:shadow-lg cursor-pointer transition truncate">
            Tìm hiểu thêm
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center"
        >
          <LuMouse className="text-white w-6 h-6 animate-bounce" />
        </motion.div>
      </div>

      {/* Tailwind keyframes cho overlay gradient */}
      <style>
        {`
          @keyframes gradientBG {
            0% {background-position:0% 50%}
            50% {background-position:100% 50%}
            100% {background-position:0% 50%}
          }
          .animate-gradientBG {
            background-size: 200% 200%;
            animation: gradientBG 15s ease infinite;
          }
        `}
      </style>
    </div>
  )
}

export default Banner
