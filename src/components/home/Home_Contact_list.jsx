import React from 'react'
import { Link } from 'react-router-dom'

const Home_Contact_list = ({ posts }) => {
  return (
    <div className="md:w-1/2 text-white flex flex-col h-[440px] 
                    bg-white/5 backdrop-blur-sm">

      {/* Tabs */}
      <div className="flex justify-center items-center px-6 pt-5 pb-3 border-b border-white/10">
        <p className="text-2xl">NEWS</p>
      </div>

      {/* News list */}
      <ul className="flex-1 px-6 overflow-hidden">
        {posts.slice(0, 5).map(post => (
          <li key={post.id}>
            <Link
              to={`/news/${post.id}`}
              className="flex justify-between items-center gap-4 p-5
                         hover:bg-white/10 transition
                         border-b border-white/10"
            >
              <p className="flex-1 text-sm md:text-base font-medium truncate">
                {post.tieuDe}
              </p>

              <p className="text-xs text-white/60 whitespace-nowrap">
                {post.ngayCapNhat?.toDate().toLocaleDateString()}
              </p>
            </Link>
          </li>
        ))}

        {posts.length === 0 && (
          <p className="text-center text-white/60 py-6">
            Chưa có bài viết
          </p>
        )}
      </ul>

      {/* View more */}
      <div className="px-6 py-4 flex justify-end">
        <Link
          to="/news"
          className="text-sm text-white/70 hover:text-white transition"
        >
          Xem thêm →
        </Link>
      </div>
    </div>
  )
}

export default Home_Contact_list
