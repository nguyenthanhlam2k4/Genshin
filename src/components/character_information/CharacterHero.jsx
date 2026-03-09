import React from "react"
import nv from "../../assets/img/nv1.png"
import he from "../../assets/img/nham.png"

const CharacterHero = ({
  name = "Zhongli",
  rarity = 5,
  region = "Cảng Liyue",
  element = "Nham",
  description =
    "Người thiếu niên thường bắt gặp nơi quầy sách. Tay cầm kiếm, với một trái tim nghĩa hiệp thổn thức trong lồng ngực.",
  avatar = nv,
  characterImage = nv,
  het = he,
}) => {
  return (
    <section
      className="
        relative w-full min-h-screen
        flex flex-col lg:flex-row
        items-center
        px-4 sm:px-6 lg:px-24
        text-white
      "
    >
      {/* ===== LEFT CONTENT ===== */}
      <div className="z-10 w-full lg:w-1/2 mt-20">
        {/* NAME + AVATAR */}
        <div className="flex items-center gap-4 mb-4">
          {avatar && (
            <img
              src={avatar}
              alt={name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover"
            />
          )}

          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-wide">
                {name}
              </h1>
              <img src={het} alt="" className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>

            {/* STARS */}
            <div className="flex gap-1 mt-1">
              {Array.from({ length: rarity }).map((_, i) => (
                <span
                  key={i}
                  className="text-yellow-400 text-lg sm:text-xl"
                >
                  ★
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* TAGS */}
        <div className="flex flex-wrap gap-2 mb-5">
          {[region, `${rarity} sao`, element].map((item, i) => (
            <span
              key={i}
              className="
                px-3 py-1 text-xs sm:text-sm
                rounded-full
                bg-white/10 backdrop-blur
                border border-white/20
              "
            >
              {item}
            </span>
          ))}
        </div>

        {/* DESCRIPTION */}
        <p className="max-w-xl text-sm sm:text-base text-white/80 leading-relaxed mb-8">
          {description}
        </p>

        {/* BUTTONS */}
        <div className="flex flex-wrap gap-3">
          <button
            className="
              px-5 py-2 rounded-full
              border border-yellow-400
              text-yellow-300
              hover:bg-yellow-400 hover:text-black
              transition
            "
          >
            Câu Chuyện
          </button>

          <button
            className="
              px-5 py-2 rounded-full
              border border-white/30
              hover:bg-white/10
              transition
            "
          >
            Lồng Tiếng
          </button>
        </div>
      </div>

      {/* ===== RIGHT IMAGE ===== */}
      {characterImage && (
        <div
          className="
            w-full lg:w-1/2
            flex justify-center
            mt-10 lg:mt-0
          "
        >
          <img
            src={characterImage}
            alt={name}
            className="
              max-h-[320px]
              sm:max-h-[420px]
              lg:max-h-[650px]
              object-contain
              pointer-events-none
            "
          />
        </div>
      )}
    </section>
  )
}

export default CharacterHero
