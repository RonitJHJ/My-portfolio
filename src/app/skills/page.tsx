'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
    Code2, Database, Globe, Layers, Server, Terminal, Cpu, Cloud,
    Figma, Github, Box, Smartphone, Wifi, Lock, Zap
} from 'lucide-react';
import { useRef } from 'react';

const skills = [
    { name: 'React', icon: Code2, color: '#61DAFB' },
    { name: 'Next.js', icon: Globe, color: '#ffffff' },
    { name: 'Node.js', icon: Server, color: '#339933' },
    { name: 'TypeScript', icon: Terminal, color: '#3178C6' },
    { name: 'Postgres', icon: Database, color: '#336791' },
    { name: 'Docker', icon: Layers, color: '#2496ED' },
    { name: 'AWS', icon: Cloud, color: '#FF9900' },
    { name: 'Tailwind', icon: Zap, color: '#06B6D4' },
    { name: 'Figma', icon: Figma, color: '#F24E1E' },
    { name: 'Three.js', icon: Box, color: '#ffffff' },
    { name: 'Git', icon: Github, color: '#F05032' },
    { name: 'Redis', icon: Database, color: '#DC382D' },
    { name: 'GraphQL', icon: Cpu, color: '#E10098' },
    { name: 'Python', icon: Terminal, color: '#3776AB' },
    { name: 'Security', icon: Lock, color: '#ffffff' },
];

function SkillItem({ item, index, scrollYProgress }: any) {
    // Distribute items along the scroll path (0 to 1)
    const position = index / skills.length;

    // Transform scroll progress to loop continuously effect
    // We want items to move from "far away" (scale small, z small) to "close" (scale big, z big)
    const y = useTransform(scrollYProgress, (value: number) => {
        const relativePos = (value - position + 1) % 1;
        return relativePos * 2000 - 1000; // Move along Y axis
    });

    const z = useTransform(scrollYProgress, (value: number) => {
        const relativePos = (value - position + 1) % 1;
        return relativePos * 1000; // Move along Z axis
    });

    const scale = useTransform(scrollYProgress, (value: number) => {
        const relativePos = (value - position + 1) % 1;
        return relativePos * 2 + 0.5;
    });

    const opacity = useTransform(scrollYProgress, (value: number) => {
        const relativePos = (value - position + 1) % 1;
        return relativePos < 0.1 ? relativePos * 10 : relativePos > 0.9 ? (1 - relativePos) * 10 : 1;
    });

    // Spiral rotation
    const rotateFull = useTransform(scrollYProgress, (value: number) => {
        return (value * 360 * 2) + (index * 45);
    });

    const x = useTransform(scrollYProgress, (value: number) => {
        const relativePos = (value - position + 1) % 1;
        return Math.sin(relativePos * Math.PI * 4 + index) * 300 * relativePos;
    });

    return (
        <motion.div
            style={{
                zIndex: index,
                y,
                z,
                scale,
                opacity,
                rotate: rotateFull,
                x,
                position: 'absolute',
                top: '50%',
                left: '50%',
            }}
            className="flex flex-col items-center justify-center"
        >
            <div className="relative group">
                <div className="absolute inset-0 bg-white/10 blur-xl rounded-full group-hover:bg-white/30 transition-colors duration-300" />
                <div
                    className="relative p-6 rounded-2xl bg-black/50 backdrop-blur-md border border-white/20 shadow-2xl flex flex-col items-center gap-4"
                    style={{ borderColor: item.color + '40', boxShadow: `0 0 20px ${item.color}20` }}
                >
                    <item.icon size={64} style={{ color: item.color }} />
                    <span className="text-xl font-bold font-mono text-white tracking-widest">{item.name}</span>
                </div>
            </div>
        </motion.div>
    );
}

export default function Skills() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    return (
        <div ref={containerRef} className="h-[400vh] bg-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center perspective-[1000px]">

                {/* Background Speed Lines */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_100%)] z-20 pointer-events-none" />
                <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

                {/* Center Left Title */}
                <motion.div
                    style={{ opacity: useTransform(smoothProgress, [0, 0.2], [1, 0]) }}
                    className="absolute top-1/2 -translate-y-1/2 left-8 md:left-20 z-30 text-left pointer-events-none"
                >
                    <h1 className="text-6xl md:text-8xl font-black text-white/50 mix-blend-overlay tracking-tighter leading-none">
                        SKILL
                        <br />
                        VORTEX
                    </h1>
                    <p className="text-cyan-400 font-mono mt-2 text-sm tracking-widest animate-pulse">&gt;&gt;&gt; SCROLL TO ACCELERATE</p>
                </motion.div>

                {/* 3D Scene */}
                <div className="relative w-full h-full transform-style-3d">
                    {skills.map((skill, index) => (
                        <SkillItem
                            key={index}
                            item={skill}
                            index={index}
                            scrollYProgress={smoothProgress}
                        />
                    ))}
                </div>

            </div>
        </div>
    );
}
