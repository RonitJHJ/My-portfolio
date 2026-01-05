'use client';

import { motion } from 'framer-motion';
import { MousePointer2, Code2 } from 'lucide-react';
import Link from 'next/link';

const glitchAnimation = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            staggerChildren: 0.05
        }
    }
};

const wordAnimation = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

export function Hero() {
    return (
        <div className="relative w-full h-screen flex items-center justify-start px-8 md:px-20 z-10 pointer-events-none">

            {/* Background Glow */}
            <div className="absolute top-1/2 left-20 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full -z-10" />

            <div className="pointer-events-auto max-w-4xl">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={glitchAnimation}
                    className="relative"
                >
                    {/* Tag */}
                    <motion.div
                        variants={wordAnimation}
                        className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-lg bg-zinc-900/50 border border-zinc-800 backdrop-blur-md"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                        </span>
                        <span className="text-xs font-mono font-bold text-zinc-300 tracking-wider uppercase">
                            Available for work
                        </span>
                    </motion.div>

                    {/* Name Display */}
                    <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter text-white mb-6">
                        <motion.span className="block" variants={wordAnimation} style={{ textShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
                            RONIT
                        </motion.span>
                        <motion.span
                            className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600"
                            variants={wordAnimation}
                            style={{ paddingBottom: "0.1em" }} // Prevents gradient cutoff at bottom
                        >
                            JARIWALA
                        </motion.span>
                    </h1>

                    {/* Tagline */}
                    <motion.p
                        variants={wordAnimation}
                        className="text-lg md:text-xl text-zinc-400 max-w-lg mb-10 leading-relaxed font-light"
                    >
                        Engineering <span className="text-white font-semibold">future-ready</span> digital experiences.
                        Merging <span className="italic text-cyan-200">code</span> with artistic <span className="italic text-purple-200">chaos</span>.
                    </motion.p>

                    {/* Buttons */}
                    <motion.div variants={wordAnimation} className="flex gap-4">
                        <Link href="/contact">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group relative px-8 py-4 bg-white text-black font-bold uppercase tracking-wider text-sm overflow-hidden flex items-center gap-2 clip-path-slant"
                                style={{ clipPath: "polygon(0 0, 100% 0, 95% 100%, 0% 100%)" }}
                            >
                                <span>Hire Me</span>
                                <MousePointer2 size={16} className="group-hover:rotate-45 transition-transform duration-300" />
                            </motion.button>
                        </Link>

                        <Link href="/about">
                            <motion.button
                                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold uppercase tracking-wider text-sm hover:border-white/50 transition-colors"
                            >
                                Bio
                            </motion.button>
                        </Link>
                    </motion.div>

                </motion.div>
            </div>

        </div>
    );
}
