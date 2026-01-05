'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, User, Code, Mail } from 'lucide-react';
import { useState } from 'react';

const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'About', path: '/about', icon: User },
    { name: 'Skill', path: '/skills', icon: Code },
    { name: 'Contact', path: '/contact', icon: Mail },
];

export function Navbar() {
    const pathname = usePathname();
    const [hoveredPath, setHoveredPath] = useState(pathname);

    return (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full flex justify-center pointer-events-none">
            <motion.nav
                initial={{ y: 200, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="pointer-events-auto flex items-center gap-2 p-2 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl shadow-indigo-500/10 ring-1 ring-white/5"
            >
                {navItems.map((item) => {
                    const isActive = pathname === item.path;
                    const isHovered = hoveredPath === item.path;

                    return (
                        <Link
                            key={item.path}
                            href={item.path}
                            onMouseEnter={() => setHoveredPath(item.path)}
                            onMouseLeave={() => setHoveredPath(pathname)}
                            className={`relative px-4 py-3 rounded-full transition-all duration-300 ease-out group flex items-center gap-2 overflow-hidden ${isActive ? 'text-black' : 'text-zinc-400 hover:text-white'
                                }`}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="navbar-indicator"
                                    className="absolute inset-0 bg-white rounded-full mix-blend-difference"
                                    transition={{
                                        type: "spring",
                                        bounce: 0.25,
                                        duration: 0.5
                                    }}
                                />
                            )}

                            <span className="relative z-10 flex items-center gap-2">
                                <item.icon size={20} className={isActive ? "stroke-black" : "stroke-current"} />
                                {isActive && (
                                    <motion.span
                                        initial={{ width: 0, opacity: 0 }}
                                        animate={{ width: "auto", opacity: 1 }}
                                        exit={{ width: 0, opacity: 0 }}
                                        className="text-sm font-bold whitespace-nowrap"
                                    >
                                        {item.name}
                                    </motion.span>
                                )}
                            </span>
                        </Link>
                    );
                })}
            </motion.nav>
        </div>
    );
}
