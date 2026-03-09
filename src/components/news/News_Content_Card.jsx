import React from 'react'
import bg from '../../assets/img/bg_news.jpg'
import { motion } from 'framer-motion'
import Newscard from './Newscard'

const New_Content_Card = ({ dulieu }) => {
  // Lấy 3 bài mới nhất
  const posts = dulieu?.slice(0, 3) || []

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Background */}
      <img
        src={bg}
        className="absolute inset-0 w-full h-full object-cover blur-xs scale-110"
        alt=""
      />
      {/* Overlay nếu cần */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <h1
        className="
    relative z-10
    text-center
    text-3xl md:text-4xl lg:text-5xl
    font-semibold
    tracking-wide
    text-white
    drop-shadow-xl
    pt-24
  "
      >
        NEW UPDATE
      </h1>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 place-items-center">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: 'easeOut',
              }}
              viewport={{ once: true }}
            >
              <Newscard post={post} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default New_Content_Card
