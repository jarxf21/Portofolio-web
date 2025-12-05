import { Head, Link } from '@inertiajs/react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

interface Project {
    id: number;
    title: string;
    slug: string;
    description: string | null;
    image: string | null;
    url: string | null;
    technologies: string[];
    start_date: string | null;
    end_date: string | null;
}

interface LandingProps {
    projects: Project[];
}

export default function Landing({ projects }: LandingProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    const stagger = {
        animate: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div className="bg-cyan-50 min-h-screen font-sans text-slate-800 selection:bg-cyan-200 selection:text-slate-900">
            <Head title="Portfolio" />

            {/* Sticky Social Media Sidebar - Desktop */}
            <div className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4">
                <a href="https://instagram.com/fjareee" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:text-cyan-700 hover:border-cyan-700 transition-all duration-300 hover:scale-110">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:text-cyan-700 hover:border-cyan-700 transition-all duration-300 hover:scale-110">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:text-cyan-700 hover:border-cyan-700 transition-all duration-300 hover:scale-110">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                </a>
            </div>

            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
                <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
                    <div className="font-bold text-2xl tracking-tight text-slate-900" style={{ fontFamily: '"Playfair Display", serif' }}>FAJAR</div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
                        <a href="#about" className="hover:text-slate-900 transition-colors">About</a>
                        <a href="#skills" className="hover:text-slate-900 transition-colors">Skills</a>
                        <a href="#experience" className="hover:text-slate-900 transition-colors">Experience</a>
                        <a href="#projects" className="hover:text-slate-900 transition-colors">Projects</a>
                        <a href="#contact" className="hover:text-slate-900 transition-colors">Contact</a>
                    </div>

                    {/* Mobile Hamburger Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                        aria-label="Toggle menu"
                    >
                        <motion.span
                            animate={mobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                            className="w-6 h-0.5 bg-slate-900 transition-all"
                        />
                        <motion.span
                            animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                            className="w-6 h-0.5 bg-slate-900 transition-all"
                        />
                        <motion.span
                            animate={mobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                            className="w-6 h-0.5 bg-slate-900 transition-all"
                        />
                    </button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white border-t border-slate-200
"
                        >
                            <div className="px-6 py-4 space-y-3 ">
                                <a
                                    href="#about"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block py-2 text-slate-600 hover:text-slate-900 transition-colors hover:bg-cyan-100"
                                >
                                    About
                                </a>
                                <a
                                    href="#skills"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block py-2 text-slate-600 hover:text-slate-900 transition-colors hover:bg-cyan-100"
                                >
                                    Skills
                                </a>
                                <a
                                    href="#experience"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block py-2 text-slate-600 hover:text-slate-900 transition-colors hover:bg-cyan-100"
                                >
                                    Experience
                                </a>
                                <a
                                    href="#projects"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block py-2 text-slate-600 hover:text-slate-900 transition-colors hover:bg-cyan-100"
                                >
                                    Projects
                                </a>
                                <a
                                    href="#contact"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block py-2 text-slate-600 hover:text-slate-900 transition-colors hover:bg-cyan-100"
                                >
                                    Contact
                                </a>

                                {/* Social Links in Mobile Menu */}
                                <div className="pt-4 border-t border-slate-200">
                                    <p className="text-xs text-slate-500 mb-3">Connect with me</p>
                                    <div className="flex gap-3">
                                        <a href="https://instagram.com/fjareee" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:text-cyan-700 hover:bg-cyan-50 transition-all">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                            </svg>
                                        </a>
                                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:text-cyan-700 hover:bg-cyan-50 transition-all">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                            </svg>
                                        </a>
                                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:text-cyan-700 hover:bg-cyan-50 transition-all">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Hero Section */}
            <header className="pt-32 pb-20 px-6 max-w-6xl mx-auto min-h-[80vh]">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <h2 className="text-slate-500 font-medium mb-4 text-lg">Hello, I'm a FullStack Web Developer</h2>
                        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight mb-8">
                            Building website <span className="text-cyan-700">experiences</span> with <span className="text-cyan-700">purpose</span> and <span className="text-cyan-700">precision</span>.
                        </h1>
                        <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mb-10">
                            I specialize in creating elegant, performant web applications using modern technologies like Laravel, React, and Tailwind CSS.
                        </p>
                        <div className="flex gap-4">
                            <a href="#projects" className="px-8 py-3 bg-slate-900 text-white font-medium rounded-full hover:bg-slate-800 transition-colors">
                                View Work
                            </a>
                            <a href="#contact" className="px-8 py-3 bg-white text-slate-900 border border-slate-200 font-medium rounded-full hover:border-slate-400 transition-colors">
                                Contact Me
                            </a>
                        </div>
                    </motion.div>

                    {/* Animated Code Snippet with Floating Icons */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden md:block"
                    >
                        {/* Floating Tech Icons */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-8 -left-8 w-16 h-16 bg-cyan-100 rounded-2xl flex items-center justify-center shadow-lg"
                        >
                            <span className="text-2xl">⚛️</span>
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                            className="absolute -top-4 -right-8 w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center shadow-lg"
                        >
                            <span className="text-xl">🎨</span>
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute -bottom-6 -left-6 w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center shadow-lg"
                        >
                            <span className="text-lg">🚀</span>
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, 15, 0] }}
                            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                            className="absolute -bottom-8 -right-4 w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center shadow-lg"
                        >
                            <span className="text-xl">💻</span>
                        </motion.div>

                        {/* Code Snippet Card */}
                        <div className="bg-slate-900 rounded-2xl p-4 shadow-2xl border border-slate-700 relative overflow-hidden">
                            {/* Terminal Header */}
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                <span className="ml-2 text-slate-400 text-xs">Portfolio.tsx</span>
                            </div>

                            {/* Code Content */}
                            <div className="font-mono text-sm space-y-2">
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="text-slate-500"
                                >
                                    <span className="text-purple-400">const</span>{" "}
                                    <span className="text-cyan-300">developer</span>{" "}
                                    <span className="text-slate-400">=</span>{" "}
                                    <span className="text-yellow-300">{"{"}</span>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.7 }}
                                    className="pl-4 text-slate-300"
                                >
                                    <span className="text-cyan-300">name</span>
                                    <span className="text-slate-400">:</span>{" "}
                                    <span className="text-green-300">'Fajar'</span>
                                    <span className="text-slate-400">,</span>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.9 }}
                                    className="pl-4 text-slate-300"
                                >
                                    <span className="text-cyan-300">skills</span>
                                    <span className="text-slate-400">:</span>{" "}
                                    <span className="text-yellow-300">{"["}</span>
                                    <span className="text-green-300">'Laravel'</span>
                                    <span className="text-slate-400">,</span>{" "}
                                    <span className="text-green-300">'React'</span>
                                    <span className="text-yellow-300">{"]"}</span>
                                    <span className="text-slate-400">,</span>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1.1 }}
                                    className="pl-4 text-slate-300"
                                >
                                    <span className="text-cyan-300">passion</span>
                                    <span className="text-slate-400">:</span>{" "}
                                    <span className="text-green-300">'Building Purpose Website'</span>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1.3 }}
                                    className="text-yellow-300"
                                >
                                    {"}"}
                                    <span className="text-slate-400">;</span>
                                </motion.div>
                            </div>

                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 to-purple-500/5 pointer-events-none"></div>
                        </div>
                    </motion.div>
                </div>
            </header>

            {/* About Section */}
            <section id="about" className="py-20 px-6 bg-white border-y border-slate-100">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-sm font-bold tracking-wider text-cyan-700 uppercase mb-3">About Me</h2>
                        <h3 className="text-3xl font-bold text-slate-900 mb-6">Passionate about Website Development.</h3>
                        <p className="text-slate-600 mb-4 leading-relaxed">
                            Diploma 3 Informatics Engineering graduate from Pontianak State Polytechnic (2025) with a GPA of 3.60. Has a strong interest in software development and real-world experience in operational systems during an internship at AirNav Indonesia, Pontianak Branch. Accustomed to solving technical problems, analyzing requirements, and working collaboratively with a team. Has a strong foundation in web technologies, PHP & JavaScript programming, Laravel, MySQL, and Git management.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                            My approach works around simplicity and efficiency, ensuring that every line of code serves a purpose.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false }}
                        className="aspect-square bg-slate-100 rounded-2xl overflow-hidden relative"
                    >
                        <img
                            src="/storage/foto-profile/bg-abu-formal.png"
                            alt="Fajar Profile"
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="py-20 px-6 bg-white border-y border-slate-100">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-sm font-bold tracking-wider text-cyan-700 uppercase mb-3">What I Do</h2>
                        <h3 className="text-3xl font-bold text-slate-900">Skills & Expertise</h3>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Frontend */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            transition={{ delay: 0.1 }}
                            className="bg-white p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow"
                        >
                            <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center mb-6">
                                <svg className="w-6 h-6 text-cyan-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                </svg>
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-3">Frontend Development</h4>
                            <p className="text-slate-600 mb-4 text-sm">Building responsive and interactive user interfaces</p>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 bg-slate-50 text-slate-700 text-xs rounded-full">React</span>
                                <span className="px-3 py-1 bg-slate-50 text-slate-700 text-xs rounded-full">TypeScript</span>
                                <span className="px-3 py-1 bg-slate-50 text-slate-700 text-xs rounded-full">Tailwind CSS</span>
                                <span className="px-3 py-1 bg-slate-50 text-slate-700 text-xs rounded-full">Next.js</span>
                            </div>
                        </motion.div>

                        {/* Backend */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            transition={{ delay: 0.2 }}
                            className="bg-white p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow"
                        >
                            <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center mb-6">
                                <svg className="w-6 h-6 text-cyan-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                                </svg>
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-3">Backend Development</h4>
                            <p className="text-slate-600 mb-4 text-sm">Creating robust and scalable server-side applications</p>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 bg-slate-50 text-slate-700 text-xs rounded-full">Laravel</span>
                                <span className="px-3 py-1 bg-slate-50 text-slate-700 text-xs rounded-full">PHP</span>
                                <span className="px-3 py-1 bg-slate-50 text-slate-700 text-xs rounded-full">MySQL</span>
                                <span className="px-3 py-1 bg-slate-50 text-slate-700 text-xs rounded-full">REST API</span>
                            </div>
                        </motion.div>

                        {/* Tools & Others */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            transition={{ delay: 0.3 }}
                            className="bg-white p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow"
                        >
                            <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center mb-6">
                                <svg className="w-6 h-6 text-cyan-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                                </svg>
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-3">Tools & DevOps</h4>
                            <p className="text-slate-600 mb-4 text-sm">Modern development tools and workflows</p>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 bg-slate-50 text-slate-700 text-xs rounded-full">Git</span>
                                <span className="px-3 py-1 bg-slate-50 text-slate-700 text-xs rounded-full">Docker</span>
                                <span className="px-3 py-1 bg-slate-50 text-slate-700 text-xs rounded-full">Vite</span>
                                <span className="px-3 py-1 bg-slate-50 text-slate-700 text-xs rounded-full">Figma</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Experience & Education Section */}
            <section id="experience" className="py-20 px-6 bg-white border-y border-slate-100">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-sm font-bold tracking-wider text-cyan-700 uppercase mb-3">My Journey</h2>
                        <h3 className="text-3xl font-bold text-slate-900">Experience & Education</h3>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Experience */}
                        <div>
                            <h4 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                                <span>Experience</span>
                                <div className="h-px bg-slate-200 flex-grow"></div>
                            </h4>
                            <div className="space-y-8">
                                <div className="relative pl-8 border-l border-slate-200">
                                    <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-cyan-700 rounded-full border-2 border-white"></div>
                                    <span className="text-sm text-slate-500 mb-1 block">2025 - Present</span>
                                    <h5 className="font-bold text-slate-900">Full Stack Developer</h5>
                                    <p className="text-sm text-slate-600">Freelance FullStack Developer</p>
                                    <p className="mt-2 text-slate-600 text-sm">Building scalable web applications.</p>
                                </div>
                                <div className="relative pl-8 border-l border-slate-200">
                                    <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-slate-300 rounded-full border-2 border-white"></div>
                                    <span className="text-sm text-slate-500 mb-1 block">November 2024 - January 2025</span>
                                    <h5 className="font-bold text-slate-900">Technitian</h5>
                                    <p className="text-sm text-slate-600">Airnav Indonesia Pontianak Branch</p>
                                    <p className="mt-2 text-slate-600 text-sm">Junior backend developer</p>
                                </div>
                            </div>
                        </div>

                        {/* Education */}
                        <div>
                            <h4 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                                <span>Education</span>
                                <div className="h-px bg-slate-200 flex-grow"></div>
                            </h4>
                            <div className="space-y-8">
                                <div className="relative pl-8 border-l border-slate-200">
                                    <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-cyan-700 rounded-full border-2 border-white"></div>
                                    <span className="text-sm text-slate-500 mb-1 block">2022- 2025</span>
                                    <h5 className="font-bold text-slate-900">Diploma 3 Informatics Engineering</h5>
                                    <p className="text-sm text-slate-600">Politeknik Negeri Pontianak</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Latest Projects Section */}
            <section id="projects" className="py-20 px-6 bg-cyan-50 border-y border-slate-100">
                <div className="max-w-6xl mx-auto">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-sm font-bold tracking-wider text-cyan-700 uppercase mb-3">Portfolio</h2>
                            <h3 className="text-3xl font-bold text-slate-900">Latest Works</h3>
                        </div>
                        <Link href="/projects" className="hidden md:inline-flex items-center text-sm font-medium text-slate-900 hover:text-cyan-700 transition-colors">
                            View All Projects <span className="ml-2">→</span>
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <Link href={`/projects`} key={project.id}>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group cursor-pointer"
                                >
                                    <div className="aspect-[4/3] bg-slate-100 rounded-xl overflow-hidden mb-4 relative">
                                        {project.image ? (
                                            <img src={`/storage/${project.image}`} alt={project.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                                        ) : (
                                            <div className="absolute inset-0 bg-slate-200">
                                                <span className="absolute inset-0 flex items-center justify-center text-slate-400">No Image</span>
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-colors duration-300"></div>
                                    </div>
                                    <h4 className="font-bold text-lg text-slate-900 group-hover:text-cyan-700 transition-colors">{project.title}</h4>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {Array.isArray(project.technologies) && project.technologies.slice(0, 3).map((tech, i) => (
                                            <span key={i} className="text-xs text-slate-500">{tech}</span>
                                        ))}
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                    <div className="mt-10 text-center md:hidden">
                        <Link href="/projects" className="inline-flex items-center text-sm font-medium text-slate-900 hover:text-cyan-700 transition-colors">
                            View All Projects <span className="ml-2">→</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="relative py-32 px-6 bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-800 text-white overflow-hidden">
                {/* Background Pattern */}
                < div className="absolute inset-0 opacity-10" >
                    <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500 rounded-full blur-3xl"></div>
                </div >

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-block px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-6">
                            <span className="text-cyan-300 text-sm font-medium">Available for Work</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                            Let's Build Something Amazing Together
                        </h2>
                        <p className="text-slate-300 mb-12 max-w-2xl mx-auto text-lg leading-relaxed">
                            I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <a href="mailto:fajar@example.com" className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 font-semibold rounded-full hover:bg-cyan-50 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                Send Email
                            </a>
                            <a href="#" className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 backdrop-blur text-white font-semibold rounded-full border border-white/10 hover:bg-white/10 transition-all duration-300">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Download CV
                            </a>
                        </div>

                        {/* Contact Info */}
                        <div className="mt-16 pt-12 border-t border-white/10">
                            <div className="grid grid-cols-3 gap-4 md:gap-8">
                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center mb-3">
                                        <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <h4 className="text-white font-semibold mb-1">Email</h4>
                                    <p className="text-slate-400 text-sm">fajar@example.com</p>
                                </div>
                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center mb-3">
                                        <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <h4 className="text-white font-semibold mb-1">Location</h4>
                                    <p className="text-slate-400 text-sm">Indonesia</p>
                                </div>
                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center mb-3">
                                        <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <h4 className="text-white font-semibold mb-1">Response Time</h4>
                                    <p className="text-slate-400 text-sm">Within 24 hours</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section >

            <footer className="py-4 bg-slate-950 text-slate-500 text-center text-sm">
                &copy; {new Date().getFullYear()} Made by FAJAR
            </footer>
        </div >
    );
}
