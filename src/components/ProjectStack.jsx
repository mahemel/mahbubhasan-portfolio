import { FaCode } from "react-icons/fa";

const ProjectStack = ({ technologies }) => {
    return (
        <section className="pt-8 md:pt-10 lg:pt-15">
            <h2
                className="
            font-playfair
            text-3xl
            mb-5
            "
            >
                Technology Stack
            </h2>

            <div className="flex flex-wrap gap-3">
                {technologies.map((tech, index) => (
                    <div
                        key={index}
                        className="
                        flex items-center gap-2
                        bg-surface
                        border border-rule
                        px-4 py-2
                        rounded-full
                        text-sm
                        hover:border-gold
                        transition
                        "
                    >
                        <FaCode className="text-gold" />

                        {tech}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProjectStack;
