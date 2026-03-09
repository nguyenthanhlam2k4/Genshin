import React, { useState } from "react";
import { db } from "../data/connect";

import Pyro from "../assets/img/nguyen_to/Hoa.png";
import Hydro from "../assets/img/nguyen_to/Thuy.png";
import Dendro from "../assets/img/nguyen_to/Thao.png";
import Electro from "../assets/img/nguyen_to/Loi.png";
import Anemo from "../assets/img/nguyen_to/Phong.png";
import Cryo from "../assets/img/nguyen_to/Bang.png";
import Geo from "../assets/img/nguyen_to/Nham.png";

import Sword from "../assets/img/vu_khi/kiemdon.webp";
import Claymore from "../assets/img/vu_khi/trongkiem.webp";
import Catalyst from "../assets/img/vu_khi/phapkhi.webp";
import Bow from "../assets/img/vu_khi/cung.webp";
import Polearm from "../assets/img/vu_khi/thuong.webp";
import RegionFilter_character from "../components/character/RegionFilter_character";

const elements = [
    { name: "Pyro", icon: Pyro },
    { name: "Hydro", icon: Hydro },
    { name: "Dendro", icon: Dendro },
    { name: "Electro", icon: Electro },
    { name: "Anemo", icon: Anemo },
    { name: "Cryo", icon: Cryo },
    { name: "Geo", icon: Geo },
];

const weapons = [
    { name: "Sword", icon: Sword },
    { name: "Claymore", icon: Claymore },
    { name: "Catalyst", icon: Catalyst },
    { name: "Bow", icon: Bow },
    { name: "Polearm", icon: Polearm },
];

const Character = () => {
    const [selectedRegions, setSelectedRegions] = useState([]);
    const [selectedElements, setSelectedElements] = useState([]);
    const [selectedWeapons, setSelectedWeapons] = useState([]);
    const [selectedStars, setSelectedStars] = useState([]);

    const toggleSelect = (value, list, setList) => {
        list.includes(value)
            ? setList(list.filter((i) => i !== value))
            : setList([...list, value]);
    };

    const iconStyle =
        "w-10 h-10 p-1 rounded-full cursor-pointer transition duration-200 border";

    const activeStyle =
        "border-2 border-amber-400 bg-amber-400/10 shadow-[0_0_10px_rgba(251,191,36,0.5)]";

    return (
        <div className="bg-slate-900 min-h-screen text-white p-20 pt-20">
            <h1 className="text-3xl font-bold text-amber-300 mb-6">
                Thư Viện Nhân Vật
            </h1>

            {/* FILTER PANEL */}
            <div className="bg-slate-800/60 backdrop-blur-md rounded-xl p-4 space-y-4 border border-slate-700">

                {/* NGUYÊN TỐ */}
                <div className="flex items-center">
                    <p className="w-40 text-slate-300">Thuộc Tính Nguyên Tố</p>
                    <div className="flex gap-3">
                        {elements.map((el) => (
                            <img
                                key={el.name}
                                src={el.icon}
                                alt={el.name}
                                onClick={() =>
                                    toggleSelect(el.name, selectedElements, setSelectedElements)
                                }
                                className={`${iconStyle} ${selectedElements.includes(el.name)
                                        ? activeStyle
                                        : "border-transparent"
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* VŨ KHÍ */}
                <div className="flex items-center">
                    <p className="w-40 text-slate-300">Vũ Khí</p>
                    <div className="flex gap-3">
                        {weapons.map((wp) => (
                            <img
                                key={wp.name}
                                src={wp.icon}
                                alt={wp.name}
                                onClick={() =>
                                    toggleSelect(wp.name, selectedWeapons, setSelectedWeapons)
                                }
                                className={`${iconStyle} ${selectedWeapons.includes(wp.name)
                                        ? activeStyle
                                        : "border-transparent"
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* PHẨM CHẤT */}
                <div className="flex items-center">
                    <p className="w-40 text-slate-300">Phẩm Chất</p>
                    <div className="flex gap-3">
                        {[5, 4].map((star) => (
                            <button
                                key={star}
                                onClick={() =>
                                    toggleSelect(star, selectedStars, setSelectedStars)
                                }
                                className={`px-4 py-1 rounded-full transition ${selectedStars.includes(star)
                                        ? "bg-amber-400 text-black shadow-md"
                                        : "bg-slate-700 hover:bg-slate-600"
                                    }`}
                            >
                                {"★".repeat(star)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* DROPDOWN */}
                <div className="flex items-center gap-3">
                    <p className="w-40 text-slate-300">Lọc Khác</p>

                    <RegionFilter_character
                        selectedRegions={selectedRegions}
                        setSelectedRegions={setSelectedRegions}
                        db={db}
                    />
                </div>
            </div>

            {/* DEBUG STATE (optional) */}
            <div className="mt-6 text-sm text-slate-400 space-y-1">
                <p>Nguyên tố: {selectedElements.join(", ") || "Không chọn"}</p>
                <p>Vũ khí: {selectedWeapons.join(", ") || "Không chọn"}</p>
                <p>Sao: {selectedStars.join(", ") || "Không chọn"}</p>
            </div>
        </div>
    );
};

export default Character;
