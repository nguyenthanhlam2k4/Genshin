import React from 'react'
import { Link } from 'react-router-dom'

const Newscard = ({ post }) => {
  return (
    <Link
      to={`/news/${post.id}`}
      className="block group"
    >
      <div
        className="
          rounded-md
          bg-black/40 backdrop-blur-sm
          border border-white/10
          overflow-hidden
          transition
          hover:border-white/30
        "
      >
        {/* Image */}
        <div className="p-6">
          <div className="overflow-hidden rounded-sm">
            <img
              src={post.anh}
              alt={post.tieuDe}
              className="
                w-full h-48 object-cover
                transition-transform duration-700 ease-out
                group-hover:scale-125
              "
            />
          </div>
        </div>

        {/* Content */}
        <div className="px-5 pb-5 text-white">
          {/* TITLE – 2 dòng cố định */}
          <h3
            className="
              text-lg font-semibold leading-snug mb-2
              line-clamp-2
              min-h-[3rem]
            "
          >
            {post.tieuDe}
          </h3>

          {/* CONTENT – 3 dòng cố định */}
          <p
            className="
              text-sm text-white/70 mb-4
              line-clamp-3
              min-h-[3.75rem]
            "
          >
            {post.noiDung}
          </p>

          <div className="flex justify-between items-center text-sm">
            <span className="text-white/50">
              {post.ngayCapNhat?.toDate().toLocaleDateString('vi-VN')}
            </span>

            <span className="text-[#cbb58a] group-hover:text-yellow-500 transition">
              Xem chi tiết →
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default Newscard
