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

            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
                <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
                    <div className="font-bold text-xl tracking-tight text-slate-900">Portfolio.</div>
                    <div className="flex gap-6 text-sm font-medium text-slate-600">
                        <a href="#about" className="hover:text-slate-900 transition-colors">About</a>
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

            {/* Experience & Education Section */}
            <section id="experience" className="py-20 px-6 bg-slate-50">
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
            <section id="contact" className="py-20 px-6 bg-slate-900 text-white">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-6">Let's work together</h2>
                        <p className="text-slate-400 mb-10 max-w-xl mx-auto text-lg">
                            Have a project in mind? I'm currently available for freelance projects and new opportunities.
                        </p>
                        <a href="mailto:hello@example.com" className="inline-block px-10 py-4 bg-white text-slate-900 font-bold rounded-full hover:bg-slate-100 transition-colors">
                            Get In Touch
                        </a>
                    </motion.div>
                </div>
            </section>

            <footer className="py-8 bg-slate-950 text-slate-500 text-center text-sm">
                &copy; {new Date().getFullYear()} Portfolio. All rights reserved.
            </footer>
        </div>
    );
}
