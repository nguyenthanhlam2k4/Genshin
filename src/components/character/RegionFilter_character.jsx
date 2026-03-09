import React, { useState, useRef, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";

const RegionFilter_character = ({ selectedRegions, setSelectedRegions, db}) => {
  const [open, setOpen] = useState(false);
  const [regions, setRegions] = useState([]);
  const dropdownRef = useRef(null);

  // 🔥 Fetch regions từ Firestore
  useEffect(() => {
    const fetchRegions = async () => {
      const snapshot = await getDocs(collection(db, "Vungdat"));
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,        // dùng làm regionId
        ...doc.data(),
      }));
      setRegions(data);
    };

    fetchRegions();
  }, []);

  const toggleRegion = (regionId) => {
    selectedRegions.includes(regionId)
      ? setSelectedRegions(selectedRegions.filter((r) => r !== regionId))
      : setSelectedRegions([...selectedRegions, regionId]);
  };

  const resetRegions = () => {
    setSelectedRegions([]);
  };

  // Click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="px-5 py-2 rounded-full border-2 border-slate-600 text-slate-300 bg-slate-800"
      >
        Khu Vực
      </button>

      {open && (
        <div className="absolute mt-2 w-64 bg-slate-900 border border-slate-700 rounded-xl shadow-xl p-4 z-50">
          <div className="space-y-3">
            {regions.map((region) => {
              const active = selectedRegions.includes(region.id);

              return (
                <div
                  key={region.id}
                  className="flex items-center justify-between group"
                >
                  <span className="text-slate-300">
                    {region.tenVungDat}
                  </span>

                  <div
                    onClick={() => toggleRegion(region.id)}
                    className={`w-5 h-5 rounded border flex items-center justify-center cursor-pointer
                      ${
                        active
                          ? "bg-amber-400 border-amber-400"
                          : "border-slate-500"
                      }`}
                  >
                    {active && (
                      <span className="text-black text-xs font-bold">
                        ✓
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between mt-4">
            <button
              onClick={resetRegions}
              className="px-4 py-1 rounded-full border border-amber-400 text-amber-300"
            >
              Đặt Lại
            </button>

            <button
              onClick={() => setOpen(false)}
              className="px-4 py-1 rounded-full bg-amber-400 text-black"
            >
              Đồng Ý
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RegionFilter_character;