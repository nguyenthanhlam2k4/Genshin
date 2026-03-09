import { useState } from "react";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../src/data/connect";

const AddVungDat = () => {
  const [vungDatId, setVungDatId] = useState("");
  const [tenVungDat, setTenVungDat] = useState("");
  const [anhVungDat, setAnhVungDat] = useState(null);
  const [anhNhanVat, setAnhNhanVat] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🔥 UPLOAD ẢNH CLOUDINARY
  const uploadImageToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "genshin_unsigned");

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/djwxeazh0/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();
    if (!data.secure_url) throw new Error("Upload ảnh thất bại");
    return data.secure_url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!vungDatId || !tenVungDat || !anhVungDat || !anhNhanVat) {
      alert("Nhập đầy đủ thông tin");
      return;
    }

    setLoading(true);

    try {
      const id = vungDatId.toLowerCase().trim().replace(/\s+/g, "-");
      const ref = doc(db, "Vungdat", id);

      const snap = await getDoc(ref);
      if (snap.exists()) {
        alert("Vùng đất đã tồn tại!");
        setLoading(false);
        return;
      }

      const urlVungDat = await uploadImageToCloudinary(anhVungDat);
      const urlNhanVat = await uploadImageToCloudinary(anhNhanVat);

      await setDoc(ref, {
        tenVungDat,
        anhVungDat: urlVungDat,
        anhNhanVat: urlNhanVat,
        ngayTao: serverTimestamp(),
      });

      alert("Thêm vùng đất thành công ✅");

      setVungDatId("");
      setTenVungDat("");
      setAnhVungDat(null);
      setAnhNhanVat(null);
    } catch (err) {
      console.error(err);
      alert("Lỗi khi thêm vùng đất");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-6 space-y-5"
      >
        <h2 className="text-2xl font-bold text-gray-800 text-center">
          Thêm vùng đất
        </h2>

        {/* ID vùng đất */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">
            ID vùng đất
          </label>
          <input
            placeholder="vd: mondstadt"
            value={vungDatId}
            onChange={(e) => setVungDatId(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Tên vùng đất */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">
            Tên vùng đất
          </label>
          <input
            placeholder="Mondstadt"
            value={tenVungDat}
            onChange={(e) => setTenVungDat(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Ảnh vùng đất */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">
            Ảnh vùng đất
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setAnhVungDat(e.target.files[0])}
            className="w-full text-sm"
          />
        </div>

        {/* Ảnh nhân vật */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">
            Ảnh nhân vật
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setAnhNhanVat(e.target.files[0])}
            className="w-full text-sm"
          />
        </div>

        {/* Button */}
        <button
          disabled={loading}
          className={`w-full py-2 rounded-lg text-white font-semibold transition
            ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
        >
          {loading ? "Đang lưu..." : "Lưu vùng đất"}
        </button>
      </form>
    </div>
  );
};

export default AddVungDat;
