import { Link } from "react-router-dom"

const Home_land = ({vungDat}) => {
    return (
        <Link to='/character' className="">
            {vungDat.map(item => (
                <div
                    key={item.id}
                    className="relative h-[280px] overflow-hidden group cursor-pointer
                     hover:border-4 border-transparent
                     group-hover:border-white transition"
                >
                    {/* Background – BLUR */}
                    <img
                        src={item.anhVungDat}
                        alt=""
                        className=" absolute inset-0 w-full h-full object-cover
                                    blur-xs scale-105
                                    transition-transform duration-500 ease-out
                                    group-hover:scale-125
                                    "
                    />

                    {/* Overlay tối → sáng */}
                    <div
                        className="absolute inset-0 bg-black/55
                       group-hover:bg-black/30
                       transition duration-500"
                    />

                    {/* Character – hover mới hiện */}
                    <img
                        src={item.anhNhanVat}
                        alt=""
                        className="absolute bottom-[-80px] right-10 h-[120%]
                       opacity-0 translate-x-16
                       transition-all duration-700 ease-out
                       group-hover:opacity-100 group-hover:translate-x-0
                       z-20"
                    />

                    {/* Title – đứng yên */}
                    <div className="absolute inset-0 z-20 flex items-center justify-center">
                        <h2
                            className=" relative text-white text-4xl md:text-5xl tracking-wide
                                        drop-shadow-xl
                                        group
                                        "
                        >
                            {item.tenVungDat}

                            {/* UNDERLINE */}
                            <span
                                className=" pointer-events-none
                                            absolute left-1/2 -bottom-4 -translate-x-1/2
                                            flex items-center gap-1
                                        "
                            >
                                {/* Left line */}
                                <span
                                    className=" h-[2px] w-0 bg-white
                                                skew-x-[-35deg]
                                                transition-all duration-300
                                                group-hover:w-10
                                                "
                                />

                                {/* Triangle */}
                                <span
                                    className=" w-0 h-0
                                                border-l-[6px] border-r-[6px] border-t-[8px]
                                                border-l-transparent border-r-transparent border-t-white
                                                opacity-0
                                                transition-opacity duration-200 delay-100
                                                group-hover:opacity-100
                                                "
                                />

                                {/* Right line */}
                                <span
                                    className=" h-[2px] w-0 bg-white
                                                skew-x-[35deg]
                                                transition-all duration-300
                                                group-hover:w-10
                                                "
                                />
                            </span>
                        </h2>
                    </div>
                </div>
            ))}
        </Link>
    )
}

export default Home_land
