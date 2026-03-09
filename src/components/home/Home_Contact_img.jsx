import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Home_Contact_img = ({ posts, current }) => {
  return (
    <motion.div className="md:w-1/2 h-[440px] relative overflow-hidden group">
      <AnimatePresence initial={false}>
        {posts.slice(0, 5).map(
          (post, index) =>
            index === current && (
              <motion.img
                key={post.id}
                src={post.anh}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ x: 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -60, opacity: 0 }}
                transition={{
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            )
        )}
      </AnimatePresence>

      {/* ánh sáng lướt */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r
        from-transparent via-white/10 to-transparent pointer-events-none"
        initial={{ x: '-120%' }}
        animate={{ x: '220%' }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 6,
          ease: 'easeInOut',
        }}
      />

      {/* overlay */}
      <div className="absolute inset-0 bg-black/20" />
    </motion.div>
  )
}

export default Home_Contact_img
