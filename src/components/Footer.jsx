import {
  FaXTwitter,
  FaTiktok,
  FaYoutube,
  FaFacebook,
  FaInstagram,
  FaRedditAlien,
  FaDiscord,
  FaTwitch,
  FaFacebookMessenger,
  FaWhatsapp,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-black to-[#0a0a0a] text-white relative w-full">
      {/* SOCIAL ICONS */}
      <div className="border-b border-white/10">
        <div className="max-w-5xl mx-auto flex justify-center gap-20 py-6 text-white/70 text-3xl">
          <FaXTwitter className="hover:text-white cursor-pointer" />
          <FaTiktok className="hover:text-white cursor-pointer" />
          <FaYoutube className="hover:text-white cursor-pointer" />
          <FaFacebook className="hover:text-white cursor-pointer" />
          <FaInstagram className="hover:text-white cursor-pointer" />
          <FaRedditAlien className="hover:text-white cursor-pointer" />
          <FaDiscord className="hover:text-white cursor-pointer" />
          <FaTwitch className="hover:text-white cursor-pointer" />
          <FaFacebookMessenger className="hover:text-white cursor-pointer" />
          <FaWhatsapp className="hover:text-white cursor-pointer" />
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-6 py-14">
        {/* LEFT */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Theo Dõi Thông Tin Mới Nhất
          </h2>
          <p className="text-white/70 leading-relaxed max-w-lg">
            Theo dõi thông tin chính thức của Genshin Impact, cập nhật những tin
            tức mới nhất, thông tin nhân vật và phúc lợi sự kiện hạn giờ từ
            Paimon.
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col gap-4">
          <div className="flex gap-4">
            <input
              type="email"
              placeholder="Email"
              className="
                flex-1 px-5 py-3 rounded-xl
                bg-white/5 border border-white/10
                focus:outline-none focus:border-[#cbb58a]
                placeholder:text-white/40
              "
            />
            <button
              className="
                px-6 py-3 rounded-xl
                bg-[#cbb58a] text-black font-medium
                hover:bg-[#d8c89f] transition
              "
            >
              Theo Dõi Ngay
            </button>
          </div>

          <label className="flex items-start gap-3 text-sm text-white/60">
            <input type="checkbox" className="mt-1 accent-[#cbb58a]" />
            <span>
              Đã đồng ý thu thập và sử dụng dữ liệu cá nhân để nhận lợi ích sự
              kiện và thông tin trò chơi khác.
              <span className="text-[#cbb58a] cursor-pointer ml-1">
                Xem Chi Tiết &gt;&gt;
              </span>
            </span>
          </label>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
