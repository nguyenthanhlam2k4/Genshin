import { useState } from "react";

const elements = [
  { id: "pyro", icon: "🔥" },
  { id: "hydro", icon: "💧" },
  { id: "dendro", icon: "🌱" },
  { id: "electro", icon: "⚡" },
  { id: "anemo", icon: "🌪️" },
  { id: "cryo", icon: "❄️" },
  { id: "geo", icon: "🪨" },
];

const weapons = ["⚔️", "🗡️", "🏹", "📘", "🔱"];

export default function CharacterFilterBar() {
  const [element, setElement] = useState(null);
  const [weapon, setWeapon] = useState(null);
  const [rarity, setRarity] = useState(null);

  return (
    <div className="w-full bg-gradient-to-b from-[#2a3242] to-[#1b2230]
                    rounded-xl px-6 py-5 text-gray-300">

      {/* Thuộc tính nguyên tố */}
      <FilterRow title="Thuộc Tính Nguyên Tố">
        {elements.map((el) => (
          <IconButton
            key={el.id}
            active={element === el.id}
            onClick={() => setElement(el.id)}
          >
            {el.icon}
          </IconButton>
        ))}
      </FilterRow>

      {/* Vũ khí */}
      <FilterRow title="Vũ Khí">
        {weapons.map((icon, i) => (
          <IconButton
            key={i}
            active={weapon === i}
            onClick={() => setWeapon(i)}
          >
            {icon}
          </IconButton>
        ))}
      </FilterRow>

      {/* Phẩm chất */}
      <FilterRow title="Phẩm Chất">
        {[5, 4].map((star) => (
          <button
            key={star}
            onClick={() => setRarity(star)}
            className={`px-4 py-2 rounded-full flex gap-1
              ${rarity === star
                ? "bg-yellow-400 text-black"
                : "bg-[#2a3242] text-yellow-400"
              }`}
          >
            {Array.from({ length: star }).map((_, i) => (
              <span key={i}>★</span>
            ))}
          </button>
        ))}
      </FilterRow>

      {/* Lọc khác */}
      <div className="flex items-center gap-4 mt-4">
        <Dropdown label="Khu Vực" />
        <Dropdown label="Thuộc Tính Buff Đột Phá" />
      </div>
    </div>
  );
}

/* ================= COMPONENT CON ================= */

function FilterRow({ title, children }) {
  return (
    <div className="flex items-center gap-4 mb-4">
      <span className="w-44 text-sm text-gray-400">{title}</span>
      <div className="flex gap-3">{children}</div>
    </div>
  );
}

function IconButton({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-10 h-10 rounded-full flex items-center justify-center
        border transition
        ${active
          ? "bg-yellow-400 text-black border-yellow-400"
          : "bg-[#1f2633] border-[#2a3242] hover:border-yellow-400"
        }`}
    >
      {children}
    </button>
  );
}

function Dropdown({ label }) {
  return (
    <button
      className="px-5 py-2 rounded-full bg-[#1f2633]
                 border border-[#2a3242]
                 hover:border-yellow-400
                 flex items-center gap-2"
    >
      {label}
      <span className="text-xs">▾</span>
    </button>
  );
}
