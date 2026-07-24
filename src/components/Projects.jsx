import Image from "next/image";
import Link from "next/link";

const Projects = () => {
    const allProjects = [
        {
            title: "ArtHub",
            slug: "arthub",
            techUsed: [
                "React",
                "Next.js",
                "Node.js",
                "Express.js",
                "MongoDB",
                "JWT Authentication",
                "Stripe Payment",
            ],
            liveLink: "https://arthub-wine.vercel.app/",
            images: "/assets/arthub.jpg",
        },
        {
            title: "CineMatch AI",
            slug: "cinematch-ai",
            techUsed: [
                "TypeScript",
                "Agentic AI Development",
                "React",
                "Next.js",
                "Node.js",
                "Express.js",
                "MongoDB",
                "JWT Authentication",
            ],
            liveLink: "https://cinematch-ai-gold.vercel.app/",
            images: "/assets/cinematch-ai.jpg",
        },
        {
            title: "Essencio",
            slug: "essencio",

            techUsed: [
                "React",
                "Next.js",
                "TypeScript",
                "Node.js",
                "Express.js",
                "MongoDB",
                "Tailwind CSS",
                "JWT Authentication",
            ],
            liveLink: "https://fragrance-hub-pi.vercel.app/",
            images: "/assets/essencio.jpg",
        },
    ];

    return (
        <section id="projects" className="bg-cream section-padding">
            <div className="container px-5 mx-auto">
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.14em] uppercase text-black mb-4">
                        Featured Work
                        <span className="block w-8 h-px bg-black"></span>
                    </span>
                    <h2 className="h2">Selected Projects</h2>
                    <p className="p1">
                        High-performance websites
                        <br /> and immersive microsite experiences.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {allProjects.map((project, index) => (
                        <div
                            key={index}
                            className="proj-card flex flex-col justify-between bg-white border border-rule overflow-hidden hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)]  transition-all duration-350"
                        >
                            <div>
                                <div className="relative overflow-hidden aspect-video bg-gray-100">
                                    <Image
                                        src={project.images}
                                        alt={project.title}
                                        width={600}
                                        height={350}
                                        className="absolute w-full h-full object-cover object-top "
                                    />
                                    <div className="proj-overlay absolute inset-0 bg-gold/10 flex flex-col justify-end p-5"></div>
                                </div>

                                <div className="p-5 pb-0 space-y-2">
                                    <h3 className="font-playfair text-lg font-semibold text-ink leading-snug">
                                        {project.title}
                                    </h3>
                                    <div className="flex flex-wrap gap-1.5 mt-3">
                                        {project.techUsed.map((tech, i) => (
                                            <span
                                                key={i}
                                                className="text-[10px] font-semibold text-black/80 border border-gold px-2 py-0.5 rounded-full"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="p-5 pt-0 mt-5">
                                <div className="flex flex-col md:flex-row gap-3">
                                    <Link
                                        href={project.slug}
                                        target="_blank"
                                        className="btn-ghost_sm flex items-center"
                                    >
                                        View Details
                                        <svg
                                            className="w-3.5 h-3.5"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2.5"
                                        >
                                            <path d="M5 12h14M12 5l7 7-7 7" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
