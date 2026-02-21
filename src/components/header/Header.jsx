import React, { useState } from 'react'
import { Container, Logo, LogoutBtn } from '../index'
import { useNavigate, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Header() {
    const authStatus = useSelector((state) => state.auth.status)
    const navigate = useNavigate()
    const [menuOpen, setMenuOpen] = useState(false)  // ✅ mobile menu

    const navItem = [
        { name: "Home", 
          slug: "/",
          active: true },
        { name: "Login",
          slug: "/login",
          active: !authStatus },
        { name: "Signup",
         slug: "/signup",
         active: !authStatus },
        { name: "All-Posts",
          slug: "/all-posts",
          active: authStatus },
        { name: "Add-post",
          slug: "/add-post",
          active: authStatus },
    ]

    return (
        <header className='border-b border-[#0f3460]
                           bg-gradient-to-r from-[#1a1a2e] via-[#16213e] to-[#0f3460]
                           py-3 shadow-lg'>
            <Container>
                <nav className='flex items-center justify-between'>
                    <Link to="/">
                        <Logo width='70px' />
                    </Link>

                    {/* Desktop nav */}
                    <ul className='hidden md:flex gap-3 items-center'>
                        {navItem.map((item) => item.active ? (
                            <li key={item.name}>
                                <button
                                    className='px-4 py-2 rounded-full text-sm font-semibold text-white
                                               border border-[#e94560] bg-transparent
                                               hover:bg-[#e94560] hover:shadow-[0_0_12px_rgba(233,69,96,0.6)]
                                               transition-all duration-300'
                                    onClick={() => navigate(item.slug)}
                                >
                                    {item.name}
                                </button>
                            </li>
                        ) : null)}
                        {authStatus && <li><LogoutBtn /></li>}
                    </ul>

                    {/* Mobile hamburger */}
                    <button
                        className='md:hidden text-white text-2xl px-2'
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? '✕' : '☰'}
                    </button>
                </nav>

                {/* Mobile dropdown menu */}
                {menuOpen && (
                    <ul className='md:hidden flex flex-col gap-2 pt-3 pb-2'>
                        {navItem.map((item) => item.active ? (
                            <li key={item.name}>
                                <button
                                    className='w-full text-left px-4 py-2 rounded-full text-sm font-semibold text-white
                                               border border-[#e94560] bg-transparent
                                               hover:bg-[#e94560] transition-all duration-300'
                                    onClick={() => { navigate(item.slug); setMenuOpen(false) }}
                                >
                                    {item.name}
                                </button>
                            </li>
                        ) : null)}
                        {authStatus && <li><LogoutBtn /></li>}
                    </ul>
                )}
            </Container>
        </header>
    )
}

export default Header
