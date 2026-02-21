import React from "react";
import { Link } from "react-router-dom";
import Logo from "../Logo";

function Footer() {
    return (
        <footer className='border-t border-[#0f3460]
                           bg-gradient-to-r from-[#1a1a2e] via-[#16213e] to-[#0f3460]'>
            <div className='mx-auto max-w-7xl px-6 py-4'>
                <div className='flex flex-col sm:flex-row flex-wrap justify-between gap-4'>

                    <div className='flex flex-col gap-1'>
                        <Logo width="80px" />
                        <p className='text-sm text-[#a8b2d8] leading-relaxed max-w-xs'>
                            A modern space to share your thoughts, stories, and ideas.
                            Write boldly. Inspire daily.
                        </p>
                        <p className='text-xs text-[#4a5568]'>
                            &copy; 2024 YB Blog. All Rights Reserved.
                        </p>
                    </div>

                    <div className='flex flex-col gap-1'>
                        <h3 className='text-sm font-bold text-[#e94560] tracking-widest uppercase'>
                            Quick Links
                        </h3>
                        <ul className='flex flex-col gap-1'>
                            {[
                                { name: "Home",      slug: "/" },
                                { name: "All Posts", slug: "/all-posts" },
                                { name: "Add Post",  slug: "/add-post" },
                            ].map((item) => (
                                <li key={item.name}>
                                    <Link
                                        to={item.slug}
                                        className='text-sm text-[#a8b2d8] hover:text-[#e94560] transition-colors duration-200'
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className='flex flex-col gap-1'>
                        <h3 className='text-sm font-bold text-[#e94560] tracking-widest uppercase'>
                            About
                        </h3>
                        <ul className='flex flex-col gap-1'>
                            {[
                                "Built with React & Appwrite",
                                "Powered by Tailwind CSS",
                                "Open for all writers",
                            ].map((text) => (
                                <li key={text} className='text-sm text-[#a8b2d8]'>{text}</li>
                            ))}
                        </ul>
                    </div>

                </div>
                <div className='mt-2 border-t border-[#0f3460] pt-2 text-center'>
                    <p className='text-xs text-[#4a5568]'>Made with ❤️ for writers everywhere</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer