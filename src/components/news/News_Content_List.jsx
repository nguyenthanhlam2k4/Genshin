import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'


const New_Content_List = ({ dulieu }) => {
  const [visibleCount, setVisibleCount] = useState(5)

  if (!dulieu || dulieu.length === 0) return null

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 5)
  }

  const visiblePosts = dulieu.slice(0, visibleCount)

  
  return (
    <div className='bg-black/5'>
      <h1 className='flex justify-center items-center py-4 text-3xl font-semibold '>NEWS</h1>
      <div className="pb-10">
        {/* LIST */}
        {visiblePosts.map((post) => (
          <Link
            key={post.id}
            to={`/news/${post.id}`}
            className="block group mb-2 last:mb-0"
          >
            <div
              className="
              flex flex-col md:flex-row
              gap-4 md:gap-6
              p-4
              mx-4 md:mx-20
              rounded-sm
              bg-white
              border-3 border-gray-100
              transition
              hover:border-3 hover:border-gray-300
              hover:bg-gray-50
            "
            >
              {/* IMAGE */}
              <div className="w-full md:w-56 flex-shrink-0 overflow-hidden rounded-sm">
                <img
                  src={post.anh}
                  alt={post.tieuDe}
                  className="
                  w-full
                  h-48 md:h-32
                  object-cover
                  transition-transform duration-500
                  group-hover:scale-105
                "
                />
              </div>

              {/* CONTENT */}
              <div className="flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
                    {post.tieuDe}
                  </h3>

                  <p className="text-sm text-gray-600 line-clamp-2">
                    {post.noiDung}
                  </p>
                </div>

                {/* DATE */}
                <div className="text-right text-xs md:text-sm text-gray-400 mt-2">
                  {post.ngayCapNhat?.toDate().toLocaleDateString('vi-VN')}
                </div>
              </div>
            </div>
          </Link>
        ))}

        {/* LOAD MORE BUTTON */}
        {visibleCount < dulieu.length && (
          <div className="flex justify-center mt-6">
            <button
              onClick={handleLoadMore}
              className="
              w-full
              mx-4 md:mx-20
              px-6 py-2
              bg-black
              text-white
              rounded-sm
              transition
              hover:bg-black/90
              cursor-pointer
            "
            >
              Tải thêm
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default New_Content_List
