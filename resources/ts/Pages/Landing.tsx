import { Head, Link } from '@inertiajs/react';
import { motion } from 'motion/react';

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
        <div className="bg-slate-50 min-h-screen font-sans text-slate-800 selection:bg-slate-200 selection:text-slate-900">
            <Head title="Portfolio" />

            {/* Sticky Social Media Sidebar */}
            <div className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:text-pink-600 hover:border-pink-600 transition-all duration-300 hover:scale-110">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:text-blue-500 hover:border-blue-500 transition-all duration-300 hover:scale-110">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:text-blue-700 hover:border-blue-700 transition-all duration-300 hover:scale-110">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                </a>
            </div>

            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
                <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
                    <div className="font-bold text-2xl tracking-tight text-slate-900" style={{ fontFamily: '"Playfair Display", serif' }}>FAJAR</div>
                    <div className="flex gap-6 text-sm font-medium text-slate-600">
                        <a href="#about" className="hover:text-slate-900 transition-colors">About</a>
                        <a href="#skills" className="hover:text-slate-900 transition-colors">Skills</a>
                        <a href="#experience" className="hover:text-slate-900 transition-colors">Experience</a>
                        <a href="#projects" className="hover:text-slate-900 transition-colors">Projects</a>
                        <a href="#contact" className="hover:text-slate-900 transition-colors">Contact</a>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="pt-32 pb-20 px-6 max-w-6xl mx-auto flex flex-col items-start justify-center min-h-[80vh]">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl"
                >
                    <h2 className="text-slate-500 font-medium mb-4 text-lg">Hello, I'm a Developer</h2>
                    <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight mb-8">
                        Building digital experiences with <span className="text-indigo-600">purpose</span> and <span className="text-indigo-600">precision</span>.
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
            </header>

            {/* About Section */}
            <section id="about" className="py-20 px-6 bg-white border-y border-slate-100">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-sm font-bold tracking-wider text-indigo-600 uppercase mb-3">About Me</h2>
                        <h3 className="text-3xl font-bold text-slate-900 mb-6">Passionate about clean code and user-centric design.</h3>
                        <p className="text-slate-600 mb-4 leading-relaxed">
                            With a strong foundation in both backend and frontend development, I bridge the gap between complex logic and beautiful interfaces.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                            My approach works around simplicity and efficiency, ensuring that every line of code serves a purpose.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="aspect-square bg-slate-100 rounded-2xl overflow-hidden relative"
                    >
                        {/* Placeholder for image */}
                        <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                            Profile Image
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="py-20 px-6 bg-slate-50">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-sm font-bold tracking-wider text-indigo-600 uppercase mb-3">What I Do</h2>
                        <h3 className="text-3xl font-bold text-slate-900">Skills & Expertise</h3>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Frontend */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-white p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow"
                        >
                            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6">
                                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-white p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow"
                        >
                            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6">
                                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="bg-white p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow"
                        >
                            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6">
                                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-sm font-bold tracking-wider text-indigo-600 uppercase mb-3">My Journey</h2>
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
                                    <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-indigo-600 rounded-full border-2 border-white"></div>
                                    <span className="text-sm text-slate-500 mb-1 block">2023 - Present</span>
                                    <h5 className="font-bold text-slate-900">Full Stack Developer</h5>
                                    <p className="text-sm text-slate-600">Tech Company Inc.</p>
                                    <p className="mt-2 text-slate-600 text-sm">Building scalable web applications.</p>
                                </div>
                                <div className="relative pl-8 border-l border-slate-200">
                                    <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-slate-300 rounded-full border-2 border-white"></div>
                                    <span className="text-sm text-slate-500 mb-1 block">2021 - 2023</span>
                                    <h5 className="font-bold text-slate-900">Junior Developer</h5>
                                    <p className="text-sm text-slate-600">Digital Agency</p>
                                    <p className="mt-2 text-slate-600 text-sm">Frontend implementation and maintenance.</p>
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
                                    <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-indigo-600 rounded-full border-2 border-white"></div>
                                    <span className="text-sm text-slate-500 mb-1 block">2017 - 2021</span>
                                    <h5 className="font-bold text-slate-900">Bachelor in Computer Science</h5>
                                    <p className="text-sm text-slate-600">University Name</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Latest Projects Section */}
            <section id="projects" className="py-20 px-6 bg-white border-y border-slate-100">
                <div className="max-w-6xl mx-auto">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-sm font-bold tracking-wider text-indigo-600 uppercase mb-3">Portfolio</h2>
                            <h3 className="text-3xl font-bold text-slate-900">Latest Works</h3>
                        </div>
                        <Link href="/projects" className="hidden md:inline-flex items-center text-sm font-medium text-slate-900 hover:text-indigo-600 transition-colors">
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
                                    <h4 className="font-bold text-lg text-slate-900 group-hover:text-indigo-600 transition-colors">{project.title}</h4>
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
                        <Link href="/projects" className="inline-flex items-center text-sm font-medium text-slate-900 hover:text-indigo-600 transition-colors">
                            View All Projects <span className="ml-2">→</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="relative py-32 px-6 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
                </div>

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-block px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-6">
                            <span className="text-indigo-300 text-sm font-medium">Available for Work</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                            Let's Build Something Amazing Together
                        </h2>
                        <p className="text-slate-300 mb-12 max-w-2xl mx-auto text-lg leading-relaxed">
                            I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <a href="mailto:fajar@example.com" className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 font-semibold rounded-full hover:bg-indigo-50 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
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
                            <div className="grid md:grid-cols-3 gap-8">
                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 bg-indigo-500/10 rounded-full flex items-center justify-center mb-3">
                                        <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <h4 className="text-white font-semibold mb-1">Email</h4>
                                    <p className="text-slate-400 text-sm">fajar@example.com</p>
                                </div>
                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 bg-indigo-500/10 rounded-full flex items-center justify-center mb-3">
                                        <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <h4 className="text-white font-semibold mb-1">Location</h4>
                                    <p className="text-slate-400 text-sm">Indonesia</p>
                                </div>
                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 bg-indigo-500/10 rounded-full flex items-center justify-center mb-3">
                                        <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
            </section>

            <footer className="py-8 bg-slate-950 text-slate-500 text-center text-sm">
                &copy; {new Date().getFullYear()} Portfolio. All rights reserved.
            </footer>
        </div>
    );
}
