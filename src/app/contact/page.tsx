'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, Send, MapPin, Phone, MessageSquare } from 'lucide-react';
import React, { useState, useRef } from 'react';

const socialLinks = [
    { name: 'GitHub', icon: Github, href: 'https://github.com/ronitjariwala', color: '#ffffff' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/in/ronitjariwala', color: '#0077b5' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com', color: '#1da1f2' },
    { name: 'Email', icon: Mail, href: 'mailto:ronit@example.com', color: '#ea4335' },
];

function StarField() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(50)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute bg-white rounded-full opacity-0"
                    style={{
                        width: Math.random() * 3 + 1 + 'px',
                        height: Math.random() * 3 + 1 + 'px',
                        left: Math.random() * 100 + '%',
                        top: Math.random() * 100 + '%'
                    }}
                    animate={{
                        scale: [0, 1, 0],
                        opacity: [0, 0.8, 0]
                    }}
                    transition={{
                        duration: Math.random() * 3 + 2,
                        repeat: Infinity,
                        delay: Math.random() * 5
                    }}
                />
            ))}
        </div>
    )
}

function OrbitalIcon({ item, index, total }: any) {
    const angle = (360 / total) * index;
    const radius = 280; // Distance from center

    return (
        <motion.a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute p-4 bg-black/50 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/10 hover:border-white/50 transition-all group"
            style={{
                left: '50%',
                top: '50%',
                marginLeft: -32, // Half width
                marginTop: -32, // Half height
            }}
            animate={{
                rotate: 360,
                x: [
                    Math.cos((angle * Math.PI) / 180) * radius,
                    Math.cos(((angle + 360) * Math.PI) / 180) * radius
                ],
                y: [
                    Math.sin((angle * Math.PI) / 180) * radius,
                    Math.sin(((angle + 360) * Math.PI) / 180) * radius
                ]
            }}
            transition={{
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                x: { duration: 20, repeat: Infinity, ease: "linear" }, // Match rotation duration logic manually or via keyframes
                y: { duration: 20, repeat: Infinity, ease: "linear" }
            }}
        >
            {/* Counter-rotate the icon so it stays upright - actually handled by container rotation usually, but here distinct x/y anims */}
            {/* Keyframes above move it in a circle. To simpler implementation: rotate container. */}
        </motion.a>
    );
}

// Better Implementation of Orbit
function OrbitingSocials() {
    return (
        <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
            {socialLinks.map((item, index) => {
                const angle = (360 / socialLinks.length) * index;
                return (
                    <div
                        key={item.name}
                        className="absolute top-1/2 left-1/2 w-16 h-16 -ml-8 -mt-8"
                        style={{
                            transform: `rotate(${angle}deg) translate(280px) rotate(-${angle}deg)` // Fixed position logic
                        }}
                    >
                        {/* Counter-rotation for the icon itself to stay upright relative to screen? 
                             If the parent rotates, we need to counter-rotate.
                             However, the parent motion.div rotates 360.
                             It's complex. Let's stick to a simpler static layout with floating animations.
                         */}
                    </div>
                )
            })}
        </motion.div>
    )
}


export default function Contact() {
    const [formState, setFormState] = useState('idle'); // idle, sending, sent, error
    const formRef = useRef<HTMLFormElement>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormState('sending');

        const formData = new FormData(e.currentTarget as HTMLFormElement);

        const response = await fetch("https://formspree.io/f/mbdlwqwl", {
            method: "POST",
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            setFormState('sent');
            if (formRef.current) formRef.current.reset();
        } else {
            setFormState('error');
            setTimeout(() => setFormState('idle'), 3000);
        }
    };

    return (
        <main className="min-h-screen bg-black flex items-center justify-center overflow-hidden relative selection:bg-cyan-500/30">

            <StarField />

            {/* Background Portal Effect */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[800px] h-[800px] rounded-full bg-gradient-to-tr from-cyan-900/20 via-purple-900/10 to-transparent blur-[100px] animate-pulse" />
                <div className="absolute w-[600px] h-[600px] border border-cyan-500/10 rounded-full animate-[spin_60s_linear_infinite]" />
                <div className="absolute w-[500px] h-[500px] border border-purple-500/10 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
            </div>

            <div className="relative z-10 w-full max-w-4xl flex flex-col items-center">

                <motion.h1
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter mix-blend-difference"
                >
                    INITIATE
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500"> UPLINK</span>
                </motion.h1>

                <div className="relative w-full grid grid-cols-1 md:grid-cols-2 gap-8 p-4">

                    {/* Holographic Form */}
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-zinc-900/50 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl relative overflow-hidden group"
                    >
                        {/* Scanline */}
                        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_bottom,transparent_0%,rgba(6,182,212,0.05)_50%,transparent_100%)] translate-y-[-100%] animate-[scan_3s_linear_infinite] pointer-events-none" />

                        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 relative z-10">
                            <div className="space-y-2">
                                <label className="text-xs font-mono text-cyan-500 tracking-widest uppercase">Target ID (Name)</label>
                                <input
                                    name="name"
                                    required
                                    type="text"
                                    className="w-full bg-black/50 border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors font-mono"
                                    placeholder="Identify yourself..."
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-mono text-purple-500 tracking-widest uppercase">Return Frequency (Email)</label>
                                <input
                                    name="email"
                                    required
                                    type="email"
                                    className="w-full bg-black/50 border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500 transition-colors font-mono"
                                    placeholder="Enter coordinates..."
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-mono text-white/50 tracking-widest uppercase">Data Packet (Message)</label>
                                <textarea
                                    name="message"
                                    required
                                    rows={4}
                                    className="w-full bg-black/50 border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-white/50 transition-colors font-mono resize-none"
                                    placeholder="Transmitting message..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={formState === 'sending' || formState === 'sent'}
                                className="w-full bg-white text-black font-black py-4 rounded-lg hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center gap-2 group/btn disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {formState === 'idle' && (
                                    <>
                                        <span>SEND TRANSMISSION</span>
                                        <Send size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                    </>
                                )}
                                {formState === 'sending' && <span className="animate-pulse">UPLOADING...</span>}
                                {formState === 'sent' && <span className="text-green-600">TRANSMISSION COMPLETE</span>}
                                {formState === 'error' && <span className="text-red-600">UPLOAD FAILED - RETRY</span>}
                            </button>
                        </form>
                    </motion.div>


                    {/* Orbital Links (Right Side) */}
                    <div className="relative h-[400px] flex items-center justify-center hidden md:flex">
                        <div className="absolute inset-0">
                            {socialLinks.map((link, i) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="absolute bg-zinc-900 border border-zinc-700 p-4 rounded-xl flex items-center gap-3 hover:bg-zinc-800 hover:scale-110 hover:border-cyan-500 transition-all z-20 group text-white"
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{
                                        opacity: 1,
                                        scale: 1,
                                        top: `${20 + i * 25}%`,
                                        left: `${i % 2 === 0 ? 10 : 40}%`
                                    }}
                                    transition={{ delay: 0.4 + i * 0.1 }}
                                    whileHover={{ zIndex: 50 }}
                                >
                                    <link.icon className="group-hover:text-cyan-400 transition-colors" />
                                    <span className="font-bold text-sm">{link.name}</span>
                                </motion.a>
                            ))}

                            {/* Decorative Lines */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                                <motion.path
                                    d="M 50 100 Q 200 200 350 100"
                                    stroke="cyan"
                                    strokeWidth="2"
                                    fill="none"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 2, delay: 1 }}
                                />
                                <motion.path
                                    d="M 50 300 Q 200 200 350 300"
                                    stroke="purple"
                                    strokeWidth="2"
                                    fill="none"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 2, delay: 1.2 }}
                                />
                            </svg>

                        </div>

                        {/* Central Info Node */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.8 }}
                            className="absolute z-10 p-8 border border-dashed border-zinc-700 rounded-full text-center"
                        >
                            <p className="text-xs font-mono text-zinc-500 mb-2">CURRENT LOCATION</p>
                            <h3 className="text-2xl font-black text-white flex items-center justify-center gap-2">
                                <MapPin size={20} className="text-red-500" />
                                INDIA
                            </h3>
                            <p className="text-xs font-mono text-zinc-500 mt-2">OPEN FOR HIRE</p>
                        </motion.div>

                    </div>

                </div>

            </div>
        </main>
    );
}
