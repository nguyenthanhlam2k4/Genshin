import React, { useState } from "react"
import dt from "../../assets/img/danhthuong.webp"
import c1 from "../../assets/img/c1.webp"
import c2 from "../../assets/img/c2.webp"

const talents = [
  {
    id: 1,
    name: "Tấn Công Thường · Mưa Đá",
    iconImg: dt,
    desc: [
      { title: "Tấn Công Thường", content: "Thực hiện tối đa 6 lần đánh liên tiếp." },
      { title: "Trọng Kích", content: "Tiêu hao thể lực nhất định, lao nhanh về phía trước, ném thương đá trên đường đi." },
      { title: "Tấn Công Khi Đáp", content: "Đập xuống từ trên không, gây sát thương phạm vi khi tiếp đất." }
    ]
  },
  {
    id: 2,
    name: "Kỹ Năng Nguyên Tố",
    iconImg: c1,
    desc: [
      { title: "Hiệu Quả", content: "Triệu hồi kết tinh nham tạo khiên và gây sát thương." }
    ]
  },
  {
    id: 3,
    name: "Kỹ Năng Nộ",
    iconImg: c2,
    desc: []
  }
]

const Character_ThienPhu = () => {
  const [active, setActive] = useState(talents[0])

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 text-white">
      {/* ===== TITLE ===== */}
      <div className="mb-6">
        <h2 className="text-lg sm:text-xl font-semibold tracking-widest uppercase">
          Thiên Phú
        </h2>
        <div className="mt-3 h-px bg-gradient-to-r from-yellow-400/40 to-transparent" />
      </div>

      {/* ===== ICON BAR ===== */}
      <div className="flex gap-4 sm:gap-6 mb-8 flex-wrap">
        {talents.map(t => {
          const isActive = active.id === t.id
          return (
            <button
              key={t.id}
              onClick={() => setActive(t)}
              className="relative group"
            >
              {/* Glow */}
              {isActive && (
                <div className="absolute -inset-2 rounded-full bg-yellow-400/20 blur-md" />
              )}

              {/* Icon */}
              <div
                className={`
                  relative
                  w-12 h-12 sm:w-14 sm:h-14
                  lg:w-16 lg:h-16
                  rounded-full
                  border transition
                  ${isActive
                    ? "border-yellow-400"
                    : "border-white/20 group-hover:border-white/50"}
                `}
              >
                <img
                  src={t.iconImg}
                  alt={t.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </button>
          )
        })}
      </div>

      {/* ===== CONTENT BOX ===== */}
      <div
        className="
          rounded-2xl
          bg-[#2a1f12]/90
          backdrop-blur-lg
          border border-white/10
          px-5 sm:px-8
          py-6 sm:py-7
          shadow-[0_0_40px_rgba(0,0,0,0.45)]
        "
      >
        <h3 className="text-xl sm:text-2xl font-semibold mb-5">
          {active.name}
        </h3>

        <div className="space-y-5 text-sm sm:text-base text-white/80">
          {active.desc.map((d, i) => (
            <div key={i}>
              <div className="text-yellow-300 font-medium mb-1">
                {d.title}
              </div>
              <p className="leading-relaxed">
                {d.content}
              </p>
            </div>
          ))}

          {active.desc.length === 0 && (
            <div className="italic text-white/40">
              Chưa có mô tả kỹ năng
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Character_ThienPhu
