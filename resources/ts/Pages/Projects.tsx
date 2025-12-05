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

interface ProjectsProps {
    projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="bg-slate-50 min-h-screen font-sans text-slate-800 selection:bg-cyan-200 selection:text-slate-900">
            <Head title="Projects - FAJAR" />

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
                    <Link href="/" className="font-bold text-2xl tracking-tight text-slate-900" style={{ fontFamily: '"Playfair Display", serif' }}>FAJAR</Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
                        <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
                        <a href="/#about" className="hover:text-slate-900 transition-colors">About</a>
                        <a href="/#skills" className="hover:text-slate-900 transition-colors">Skills</a>
                        <a href="/#experience" className="hover:text-slate-900 transition-colors">Experience</a>
                        <Link href="/projects" className="text-cyan-700 font-semibold">Projects</Link>
                        <a href="/#contact" className="hover:text-slate-900 transition-colors">Contact</a>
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
                            className="md:hidden bg-white border-t border-slate-200"
                        >
                            <div className="px-6 py-4 space-y-3">
                                <Link
                                    href="/"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block py-2 text-slate-600 hover:text-slate-900 transition-colors hover:bg-cyan-100"
                                >
                                    Home
                                </Link>
                                <a
                                    href="/#about"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block py-2 text-slate-600 hover:text-slate-900 transition-colors hover:bg-cyan-100"
                                >
                                    About
                                </a>
                                <a
                                    href="/#skills"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block py-2 text-slate-600 hover:text-slate-900 transition-colors hover:bg-cyan-100"
                                >
                                    Skills
                                </a>
                                <a
                                    href="/#experience"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block py-2 text-slate-600 hover:text-slate-900 transition-colors hover:bg-cyan-100"
                                >
                                    Experience
                                </a>
                                <Link
                                    href="/projects"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block py-2 text-cyan-700 font-semibold transition-colors hover:bg-cyan-100"
                                >
                                    Projects
                                </Link>
                                <a
                                    href="/#contact"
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

            <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">All Projects</h1>
                    <p className="text-slate-600 max-w-2xl">
                        A collection of my work, ranging from web applications to experiments.
                        Click on a project to see details.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            onClick={() => setSelectedProject(project)}
                            className="bg-white rounded-xl overflow-hidden border border-slate-100 hover:shadow-xl hover:border-cyan-300 transition-all duration-300 cursor-pointer group"
                        >
                            <div className="aspect-video bg-slate-100 relative overflow-hidden">
                                {project.image ? (
                                    <img src={`/storage/${project.image}`} alt={project.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                    <div className="absolute inset-0 bg-slate-200">
                                        <span className="absolute inset-0 flex items-center justify-center text-slate-400">No Image</span>
                                    </div>
                                )}
                            </div>
                            <div className="p-6">
                                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-cyan-700 transition-colors">{project.title}</h3>
                                <p className="text-sm text-slate-500 line-clamp-2">
                                    {project.description || 'No description available.'}
                                </p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {Array.isArray(project.technologies) && project.technologies.slice(0, 3).map((tech, i) => (
                                        <span key={i} className="text-xs px-2 py-1 bg-cyan-50 text-cyan-700 rounded">{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    {projects.length === 0 && (
                        <div className="col-span-full text-center py-20 text-slate-400">
                            No projects found. Check back later!
                        </div>
                    )}
                </div>
            </main>

            {/* Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedProject(null)}
                            className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-40"
                        />

                        {/* Modal Content */}
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                transition={{ type: "spring", duration: 0.5 }}
                                className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden pointer-events-auto max-h-[85vh] flex flex-col"
                            >
                                {/* Close Button */}
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="absolute top-6 right-6 p-2 bg-white rounded-full text-slate-700 hover:bg-slate-100 transition-colors z-10 shadow-lg"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>

                                {/* Content Wrapper */}
                                <div className="flex flex-col md:flex-row overflow-y-auto">
                                    {/* Image Section - Smaller */}
                                    <div className="md:w-2/5 bg-slate-100 relative flex-shrink-0">
                                        <div className="aspect-square md:aspect-auto md:h-full relative">
                                            {selectedProject.image ? (
                                                <img
                                                    src={`/storage/${selectedProject.image}`}
                                                    alt={selectedProject.title}
                                                    className="object-cover w-full h-full"
                                                />
                                            ) : (
                                                <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                                                    <div className="text-center">
                                                        <svg className="w-16 h-16 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                        </svg>
                                                        <p className="text-sm">No Image</p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Content Section */}
                                    <div className="md:w-3/5 p-8 md:p-10 flex flex-col">
                                        {/* Title & Meta */}
                                        <div className="mb-6">
                                            <h2 className="text-3xl font-bold text-slate-900 mb-3">{selectedProject.title}</h2>

                                            {/* Date Badge */}
                                            {(selectedProject.start_date || selectedProject.end_date) && (
                                                <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                    <span>
                                                        {selectedProject.start_date && new Date(selectedProject.start_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                                                        {selectedProject.end_date && ` - ${new Date(selectedProject.end_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`}
                                                        {!selectedProject.end_date && selectedProject.start_date && ' - Present'}
                                                    </span>
                                                </div>
                                            )}

                                            {/* Tech Stack */}
                                            <div className="flex flex-wrap gap-2">
                                                {Array.isArray(selectedProject.technologies) && selectedProject.technologies.map((tech, i) => (
                                                    <span
                                                        key={i}
                                                        className="px-3 py-1.5 bg-gradient-to-r from-cyan-50 to-cyan-100 text-cyan-700 text-xs font-semibold rounded-full border border-cyan-200"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Description */}
                                        <div className="flex-grow mb-6">
                                            <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-3">About This Project</h3>
                                            <div className="prose prose-slate prose-sm max-w-none">
                                                <p className="text-slate-600 leading-relaxed">
                                                    {selectedProject.description || 'No description available for this project.'}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-slate-200">
                                            {selectedProject.url ? (
                                                <a
                                                    href={selectedProject.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 bg-gradient-to-r from-cyan-600 to-cyan-700 text-white font-semibold rounded-xl hover:from-cyan-700 hover:to-cyan-800 transition-all duration-300 shadow-lg hover:shadow-xl"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                    </svg>
                                                    Visit Live Site
                                                </a>
                                            ) : (
                                                <div className="flex-1 py-3.5 px-6 bg-slate-100 text-slate-400 font-semibold rounded-xl text-center">
                                                    No Live Site Available
                                                </div>
                                            )}
                                            <button
                                                onClick={() => setSelectedProject(null)}
                                                className="flex-1 py-3.5 px-6 bg-white text-slate-700 border-2 border-slate-200 font-semibold rounded-xl hover:border-slate-300 hover:bg-slate-50 transition-all duration-300"
                                            >
                                                Close
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>

            {/* Footer */}
            <footer className="py-4 bg-slate-950 text-slate-500 text-center text-sm">
                &copy; {new Date().getFullYear()} Made by FAJAR
            </footer>
        </div>
    );
}
