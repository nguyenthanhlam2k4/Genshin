import { useState } from "react";

const REGIONS = [
  "Thành Mondstadt",
  "Cảng Liyue",
  "Thành Inazuma",
  "Snezhnaya",
  "Sumeru",
  "Fontaine",
  "Natlan",
  "Nod-Krai",
  "Khác",
];

export default function RegionFilter() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState([]);

  const toggleRegion = (region) => {
    setSelected((prev) =>
      prev.includes(region)
        ? prev.filter((r) => r !== region)
        : [...prev, region]
    );
  };

  const reset = () => setSelected([]);

  const apply = () => {
    console.log("Khu vực đã chọn:", selected);
    setOpen(false);
  };

  return (
    <div className="relative inline-block">
      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-5 py-2 rounded-full
                   border border-yellow-400 text-yellow-300
                   bg-[#1f2633] hover:bg-[#2a3242]"
      >
        Khu Vực
        <span className="text-xs">▾</span>
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="absolute z-50 mt-2 w-64 rounded-2xl
                     bg-[#0f131a] border border-[#2a3242]
                     shadow-xl p-4"
        >
          {/* List */}
          <div className="space-y-3 max-h-72 overflow-y-auto">
            {REGIONS.map((region) => (
              <label
                key={region}
                className="flex items-center justify-between
                           text-gray-300 text-sm cursor-pointer
                           hover:text-white"
              >
                {region}
                <input
                  type="checkbox"
                  checked={selected.includes(region)}
                  onChange={() => toggleRegion(region)}
                  className="w-4 h-4 rounded
                             accent-yellow-400 bg-transparent"
                />
              </label>
            ))}
          </div>

          {/* Actions */}
          <div className="flex justify-between mt-4 gap-3">
            <button
              onClick={reset}
              className="flex-1 py-2 rounded-full
                         border border-yellow-400
                         text-yellow-300 hover:bg-yellow-400/10"
            >
              Đặt Lại
            </button>
            <button
              onClick={apply}
              className="flex-1 py-2 rounded-full
                         bg-yellow-400 text-black font-semibold
                         hover:bg-yellow-300"
            >
              Đồng Ý
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
