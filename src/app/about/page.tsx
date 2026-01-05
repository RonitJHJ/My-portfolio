'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Database, Server, Globe, Code2, Layers, Terminal, Cpu, Shield, Zap, CircuitBoard, GraduationCap, ChevronsRight } from 'lucide-react';
import React, { useRef } from 'react';

// Tech Stack Data
const skills = [
    { name: 'NEXT.JS', color: '#ffffff' },
    { name: 'REACT', color: '#00d8ff' },
    { name: 'NODE', color: '#339933' },
    { name: 'POSTGRES', color: '#336791' },
    { name: 'TYPESCRIPT', color: '#3178c6' },
    { name: 'DOCKER', color: '#2496ed' },
];

function HoloSlab({ children, className, depth = 50, color = "cyan" }: any) {
    return (
        <div className={`relative group ${className}`} style={{ transformStyle: 'preserve-3d' }}>
            {/* Front Face */}
            <div className={`absolute inset-0 bg-black/40 backdrop-blur-xl border border-${color}-500/30 rounded-lg shadow-[0_0_30px_rgba(0,0,0,0.5)] z-10 flex flex-col p-6`}>
                {children}

                {/* Holographic Scanline */}
                <motion.div
                    className={`absolute top-0 left-0 w-full h-[10%] bg-${color}-500/20 blur-md`}
                    animate={{ top: ['0%', '120%'], opacity: [0, 1, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
            </div>

            {/* Back Glow (Depth) */}
            <div
                className={`absolute inset-0 bg-${color}-500/10 rounded-lg transform`}
                style={{ transform: `translateZ(-${depth}px)` }}
            />

            {/* Side Connectors (Fake 3D) */}
            <div className={`absolute right-0 top-0 w-[${depth}px] h-full origin-right bg-gradient-to-l from-${color}-900/50 to-transparent`} style={{ transform: `rotateY(90deg) translateX(${depth / 2}px)` }} />
            <div className={`absolute bottom-0 left-0 w-full h-[${depth}px] origin-bottom bg-gradient-to-t from-${color}-900/50 to-transparent`} style={{ transform: `rotateX(-90deg) translateY(${depth / 2}px)` }} />
        </div>
    )
}

function FloatingCube({ icon: Icon, color }: any) {
    return (
        <motion.div
            animate={{ rotateX: 360, rotateY: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="relative w-16 h-16 transform-style-3d"
        >
            {[0, 90, 180, 270].map((deg, i) => (
                <div
                    key={i}
                    className={`absolute inset-0 border border-${color}-400/50 bg-${color}-500/10 backdrop-blur-sm flex items-center justify-center`}
                    style={{ transform: `rotateY(${deg}deg) translateZ(32px)` }}
                >
                    <Icon className={`text-${color}-400 opacity-50`} size={24} />
                </div>
            ))}
            <div className={`absolute inset-0 border border-${color}-400/50 bg-${color}-500/10 backdrop-blur-sm`} style={{ transform: `rotateX(90deg) translateZ(32px)` }} />
            <div className={`absolute inset-0 border border-${color}-400/50 bg-${color}-500/10 backdrop-blur-sm`} style={{ transform: `rotateX(-90deg) translateZ(32px)` }} />
        </motion.div>
    )
}

export default function About() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Mouse tilt effect
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 100, damping: 20 });
    const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 100, damping: 20 });

    function handleMouseMove(e: React.MouseEvent) {
        if (!containerRef.current) return;
        const { width, height, left, top } = containerRef.current.getBoundingClientRect();
        const mouseX = (e.clientX - left) / width - 0.5;
        const mouseY = (e.clientY - top) / height - 0.5;
        x.set(mouseX);
        y.set(mouseY);
    }

    return (
        <main
            className="min-h-[140vh] bg-black text-white overflow-hidden perspective-[1500px] flex items-center justify-center"
            onMouseMove={handleMouseMove}
            ref={containerRef}
        >

            {/* 3D Scene Container */}
            <motion.div
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="relative w-full max-w-7xl h-[800px] flex items-center justify-center"
            >

                {/* FLOOR GRID */}
                <div
                    className="absolute -bottom-40 w-[200%] h-[200%] bg-[linear-gradient(to_right,#00d8ff20_1px,transparent_1px),linear-gradient(to_bottom,#00d8ff20_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"
                    style={{ transform: 'rotateX(90deg) translateZ(-200px)', maskImage: 'radial-gradient(circle at center, black 40%, transparent 80%)' }}
                />

                {/* --- LEFT WING: EDUCATION --- */}
                <motion.div
                    style={{ transform: 'translateZ(0px) translateX(-350px) rotateY(15deg)' }}
                    className="absolute w-[350px] h-[500px] transform-style-3d group"
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: -350, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <HoloSlab className="w-full h-full" color="cyan" depth={40}>
                        <div className="flex items-center gap-3 mb-8 border-b border-cyan-500/30 pb-4">
                            <GraduationCap className="text-cyan-400" />
                            <h2 className="text-2xl font-black tracking-widest text-cyan-100">ACADEMICS</h2>
                        </div>

                        <div className="space-y-8">
                            <div className="relative pl-6 border-l-2 border-cyan-800">
                                <div className="absolute -left-[5px] top-0 w-2 h-2 bg-cyan-400 rounded-full" />
                                <h3 className="text-xl font-bold text-white">B.Tech (CSE)</h3>
                                <p className="text-cyan-400/60 text-xs font-mono mb-2">IN PROGRESS...</p>
                                <p className="text-sm text-zinc-400">Advanced architectural studies. Focusing on chipset logic and neural interfaces.</p>
                            </div>
                            <div className="relative pl-6 border-l-2 border-cyan-800">
                                <div className="absolute -left-[5px] top-0 w-2 h-2 bg-cyan-900 rounded-full" />
                                <h3 className="text-xl font-bold text-white/70">Diploma (CSE)</h3>
                                <p className="text-cyan-400/40 text-xs font-mono mb-2">COMPLETED</p>
                                <p className="text-sm text-zinc-500">Core system initialization. Mastery of fundamental algorithms.</p>
                            </div>
                        </div>
                    </HoloSlab>
                </motion.div>


                {/* --- CENTER: CORE IDENTITY --- */}
                <motion.div
                    style={{ transform: 'translateZ(100px)' }}
                    className="relative z-10 flex flex-col items-center justify-center transform-style-3d"
                >
                    {/* Rotating Cube Avatar Placeholder */}
                    <FloatingCube icon={Cpu} color="cyan" />

                    <h1 className="text-8xl font-black mt-8 text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-800 mix-blend-overlay">
                        ARCHITECT
                    </h1>
                    <div className="flex gap-4 mt-4">
                        {skills.slice(0, 3).map(s => (
                            <div key={s.name} className="px-3 py-1 border border-white/20 rounded-full text-[0.6rem] font-mono tracking-[0.2em] bg-black/50 backdrop-blur-md">
                                {s.name}
                            </div>
                        ))}
                    </div>
                </motion.div>


                {/* --- RIGHT WING: FUTURE TARGETS --- */}
                <motion.div
                    style={{ transform: 'translateZ(0px) translateX(350px) rotateY(-15deg)' }}
                    className="absolute w-[350px] h-[500px] transform-style-3d"
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 350, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <HoloSlab className="w-full h-full" color="rose" depth={40}>
                        <div className="flex items-center gap-3 mb-8 border-b border-rose-500/30 pb-4 justify-end">
                            <h2 className="text-2xl font-black tracking-widest text-rose-100">TARGETS</h2>
                            <Zap className="text-rose-400" />
                        </div>

                        <div className="space-y-4">
                            {[
                                { name: 'AI / ML', icon: Cpu },
                                { name: 'CYBERSEC', icon: Shield },
                                { name: 'CHIPSET', icon: CircuitBoard }
                            ].map((item, i) => (
                                <div key={i} className="group relative overflow-hidden bg-rose-950/20 border border-rose-500/20 p-4 rounded flex items-center justify-between hover:bg-rose-500/20 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <item.icon size={18} className="text-rose-400" />
                                        <span className="font-bold text-rose-100">{item.name}</span>
                                    </div>
                                    <ChevronsRight className="text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1" />
                                </div>
                            ))}
                        </div>

                        <div className="absolute bottom-6 right-6 text-right">
                            <p className="text-[0.6rem] text-rose-400 font-mono">SYSTEM_STATUS: <span className="animate-pulse">ONLINE</span></p>
                        </div>
                    </HoloSlab>
                </motion.div>

                {/* Floating Background Particles */}
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-cyan-500 rounded-full"
                        style={{
                            x: Math.random() * 1000 - 500,
                            y: Math.random() * 800 - 400,
                            z: Math.random() * -500
                        }}
                        animate={{ z: [0, 500], opacity: [0, 1, 0] }}
                        transition={{ duration: Math.random() * 5 + 2, repeat: Infinity, delay: Math.random() * 2 }}
                    />
                ))}

            </motion.div>
        </main>
    );
}
