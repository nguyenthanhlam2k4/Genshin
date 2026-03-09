import React, { useState, useEffect } from 'react'
import '../index.css'
import logo from '../assets/img/logo.png'
import { NavLink } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'

const Header = () => {
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    const menuLinks = [
        { name: 'Home', path: '/' },
        { name: 'News', path: '/news' },
        { name: 'Character', path: '/character' },
        { name: 'Contact', path: '/contact' },
    ]

    // Detect scroll
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <div className="fixed top-0 left-0 w-full z-50">
            {/* Header bar */}
            <div
                className={`h-16 flex justify-between items-center px-6 md:px-20
                transition-all duration-300 ease-in-out
                ${scrolled
                        ? 'bg-black/60 backdrop-blur-md  border-white/10 shadow-lg shadow-black/30'
                        : 'bg-transparent'
                    }
                `}
            >
                {/* Logo + desktop menu */}
                <div className="flex items-center gap-16">
                    <img src={logo} alt="Logo" className="h-10 object-contain" />

                    {/* Desktop menu */}
                    <div className="hidden md:flex gap-6 font-medium text-sm text-white/80">
                        {menuLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                className={({ isActive }) =>
                                    `transition ${isActive
                                        ? 'text-white font-semibold'
                                        : 'text-white/80 hover:text-white'
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </div>
                </div>

                {/* Desktop buttons */}
                <div className="hidden md:flex gap-4">
                    <button className="text-xs px-3 py-2 border-2 border-white/60 text-white rounded-full font-bold hover:bg-white/10 transition">
                        Search
                    </button>

                    <NavLink
                        to="/profile"
                        className="flex items-center justify-center text-xs px-3 py-2 text-[#0046FF] bg-white rounded-full font-bold hover:bg-[#F5F2F2] transition"
                    >
                        For more info
                    </NavLink>
                </div>

                {/* Mobile menu icon */}
                <button
                    className="md:hidden text-2xl text-white"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <FiX /> : <FiMenu />}
                </button>
            </div>

            {/* Mobile dropdown menu */}
            {open && (
                <div className="md:hidden fixed top-16 right-4 z-50">
                    <div className="w-[260px] bg-black/60 backdrop-blur-md border border-white/30 rounded-2xl p-5 space-y-4 text-white/80 shadow-xl">
                        {menuLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                onClick={() => setOpen(false)}
                                className={({ isActive }) =>
                                    `block text-sm font-medium transition ${isActive
                                        ? 'text-white font-semibold'
                                        : 'text-white/80 hover:text-white'
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}

                        <div className="h-px bg-white/20" />

                        <div className="flex flex-col gap-3">
                            <button className="border border-white/40 text-sm font-semibold py-2 rounded-full hover:bg-white/10 transition">
                                Search
                            </button>

                            <NavLink
                                to="/profile"
                                onClick={() => setOpen(false)}
                                className="flex items-center justify-center text-sm font-semibold py-2 bg-white text-black rounded-full hover:bg-white/90 transition"
                            >
                                For more info
                            </NavLink>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Header
