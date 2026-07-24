import Image from "next/image";
import Link from "next/link";
import { FiExternalLink, FiGithub } from "react-icons/fi";

const ProjectHero = ({
    title,
    tagline,
    description,
    liveUrl,
    githubUrl,
    image,
}) => {
    return (
        <section className=" grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
                <Image
                    src={image}
                    alt={title}
                    width={600}
                    height={300}
                    className="w-full border border-gold rounded-2xl"
                />
            </div>
            <div className="space-y-3">
                <h1 className="font-playfair text-2xl md:text-4xl text-ink">
                    {title}
                </h1>

                <h2 className="text-base text-gold">{tagline}</h2>

                <p className="max-w-3xl text-black leading-relaxed mb-5">
                    {description}
                </p>

                <div className="flex gap-3">
                    <Link
                        href={liveUrl}
                        target="_blank"
                        className="btn flex items-center gap-1"
                    >
                        Live Demo
                        <FiExternalLink />
                    </Link>

                    <Link
                        href={githubUrl}
                        target="_blank"
                        className="btn-ghost flex items-center gap-1"
                    >
                        Github
                        <FiGithub />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ProjectHero;
