import FloatingParticles from "../animation/FloatingParticles"
import CharacterHero from "../components/character/CharacterHero"
import body from "../assets/img/nham1.png"
import Character_ThuocTinh from "../components/character/Character_ThuocTinh"
import Character_ThienPhu from "../components/character/Character_ThienPhu"

const Character_information = () => {
  return (
    <div className="relative">

      {/* BACKGROUND CỐ ĐỊNH – CHỈ TRONG PAGE */}
      <div className="fixed inset-0 z-0">
        <img
          src={body}
          className="w-full h-full object-cover blur-md scale-105"
          alt=""
        />
        <div className="absolute inset-0 bg-black/60" />
        <FloatingParticles />
      </div>

      {/* CONTENT SCROLL */}
      <div className="relative z-10">

        {/* HERO */}
        <section className="min-h-screen pt-5 flex justify-center">
          <CharacterHero />
        </section>

        {/* THUỘC TÍNH */}
        <section className="py-24 flex justify-center">
          <Character_ThuocTinh />
        </section>

        {/* THIÊN PHÚ */}
        <section className="py-24 flex justify-center">
          <Character_ThienPhu />
        </section>

        {/* tạo khoảng cho footer */}
        <div className="h-32" />

      </div>
    </div>
  )
}

export default Character
