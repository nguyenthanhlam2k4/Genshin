import React from "react"

const Row = ({ label, value, children }) => (
  <div
    className="
      grid grid-cols-[110px_1fr]
      sm:grid-cols-[140px_1fr]
      items-center
      py-3
      border-b border-white/10 last:border-b-0
    "
  >
    <div className="text-white/60 text-xs sm:text-sm tracking-wide">
      {label}
    </div>

    <div className="text-white text-xs sm:text-sm flex items-center gap-3">
      <span className="leading-relaxed">{value}</span>
      {children}
    </div>
  </div>
)

const Character_ThuocTinh = () => {
  return (
    <div
      className="
        w-full max-w-6xl mx-auto
        rounded-2xl
        bg-[#3a2a14]/85 backdrop-blur-lg
        px-4 sm:px-6 lg:px-8
        py-6 sm:py-7
        shadow-[0_0_40px_rgba(0,0,0,0.35)]
        text-white
      "
    >
      {/* ===== TITLE ===== */}
      <div className="mb-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-white/10" />
        <h2 className="text-base sm:text-lg font-semibold tracking-wide">
          Thuộc Tính
        </h2>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      {/* ===== CONTENT ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
        {/* LEFT */}
        <div className="space-y-1">
          <Row label="Tên" value="Zhongli" />
          <Row label="Cung Mệnh" value="Nham Vương Đế Quân" />
          <Row label="Vision" value="Nham" />
        </div>

        {/* RIGHT */}
        <div className="space-y-1">
          <Row label="Sinh Nhật" value="Ngày 31 tháng 12" />
          <Row label="Danh Hiệu" value="Du Ngoạn Trần Thế" />
          <Row label="Thuộc" value="Cảng Liyue" />
        </div>
      </div>
    </div>
  )
}

export default Character_ThuocTinh
