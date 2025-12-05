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

    return (
        <div className="bg-slate-50 min-h-screen font-sans text-slate-800 selection:bg-slate-200 selection:text-slate-900">
            <Head title="Projects" />

            {/* Navigation */}
            <nav className="fixed w-full z-20 bg-white/80 backdrop-blur-md border-b border-slate-200">
                <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
                    <Link href="/" className="font-bold text-xl tracking-tight text-slate-900">Portfolio.</Link>
                    <div className="flex gap-6 text-sm font-medium text-slate-600">
                        <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
                    </div>
                </div>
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
                            className="bg-white rounded-xl overflow-hidden border border-slate-100 hover:shadow-xl hover:border-slate-300 transition-all duration-300 cursor-pointer group"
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
                                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">{project.title}</h3>
                                <p className="text-sm text-slate-500 line-clamp-2">
                                    {project.description || 'No description available.'}
                                </p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {Array.isArray(project.technologies) && project.technologies.map((tech, i) => (
                                        <span key={i} className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded">{tech}</span>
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
                            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
                        />

                        {/* Modal Content */}
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col max-h-[90vh]"
                            >
                                <div className="relative aspect-video bg-slate-100 flex-shrink-0">
                                    <button
                                        onClick={() => setSelectedProject(null)}
                                        className="absolute top-4 right-4 p-2 bg-white/50 hover:bg-white backdrop-blur rounded-full text-slate-900 transition-colors z-10"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                    {selectedProject.image ? (
                                        <img src={`/storage/${selectedProject.image}`} alt={selectedProject.title} className="object-cover w-full h-full" />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                                            No Image
                                        </div>
                                    )}
                                </div>

                                <div className="p-8 overflow-y-auto">
                                    <h2 className="text-2xl font-bold text-slate-900 mb-2">{selectedProject.title}</h2>
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {selectedProject.technologies?.map((tech, i) => (
                                            <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full">{tech}</span>
                                        ))}
                                    </div>

                                    <div className="prose prose-slate prose-sm max-w-none mb-8">
                                        <p>{selectedProject.description}</p>
                                    </div>

                                    <div className="flex gap-4">
                                        {selectedProject.url && (
                                            <a href={selectedProject.url} target="_blank" rel="noopener noreferrer" className="flex-1 py-3 bg-slate-900 text-white text-center font-medium rounded-lg hover:bg-slate-800 transition-colors">
                                                Visit Live Site
                                            </a>
                                        )}
                                        <button className="flex-1 py-3 bg-white text-slate-900 border border-slate-200 text-center font-medium rounded-lg hover:border-slate-400 transition-colors cursor-not-allowed opacity-50">
                                            View Source Code (Private)
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
