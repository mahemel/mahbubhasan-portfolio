import Image from "next/image";
import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";

const Banner = () => {
    return (
        <section className="relative grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:gap-16 section-padding  px-5 container mx-auto overflow-hidden">
            <div className="relative z-10 flex flex-col items-center text-center">
                <div className="animate__animated animate__fadeInDown stagger-1">
                    <span className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.14em] uppercase text-black mb-5">
                        <span className="block w-7 h-px bg-black"></span>
                        Full-Stack Developer
                    </span>
                </div>

                <div className="animate__animated animate__fadeInDown stagger-2">
                    <h1 className="font-playfair text-2xl md:text-3xl lg:text-4xl xl:text-5xl w-full leading-[1em] font-bold text-ink mb-5">
                        From Web Apps to
                        <span className="text-gold not-italic block">
                            Immersive Experiences.
                        </span>
                    </h1>
                </div>

                <div className="animate__animated animate__fadeInUp stagger-3">
                    <p className="text-sm md:text-base leading-[1.5em] text-ink-mid max-w-110 mb-6 md:mb-8">
                        From full-stack applications to animated microsite, I
                        build products that are fast, reliable, and easy to use.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 mb-8 animate__animated animate__fadeInUp stagger-4">
                    <h2 className="text-center md:text-left text-sm">
                        <span className="block text-4xl font-bold">13+</span>{" "}
                        <span className="uppercase font-semibold">
                            Years Experience
                        </span>
                    </h2>
                    <h2 className="text-center md:text-left text-sm">
                        <span className="block text-4xl font-bold">100+</span>{" "}
                        <span className="uppercase font-semibold">
                            Projects
                        </span>
                    </h2>
                    <h2 className="text-center md:text-left text-sm">
                        <span className="block text-4xl font-bold">Global</span>{" "}
                        <span className="uppercase font-semibold">Clients</span>
                    </h2>
                </div>

                <div className="animate__animated animate__fadeInUp stagger-5 flex justify-center gap-3">
                    <Link
                        href="/#projects"
                        className="btn animate__animated animate__fast-subtle"
                    >
                        Projects
                    </Link>
                    <Link
                        href="https://drive.google.com/file/d/1FS1M8wJmYUzTG1XHLazZZnHPtkK2KSP0/view?usp=sharing"
                        target="_blank"
                        className="btn-ghost animate__animated animate__fast-subtle"
                    >
                        Resume
                    </Link>
                </div>

                <div className="animate__animated animate__fadeInUp stagger-5 flex justify-center gap-5 mt-5 ">
                    <Link
                        href="https://www.linkedin.com/in/mahbubhasan-dev/"
                        target="_blank"
                        className="flex items-center gap-1 text-sm"
                    >
                        <BsLinkedin className="w-5 h-5" /> LinkedIn
                    </Link>
                    <Link
                        href="https://github.com/mahemel"
                        target="_blank"
                        className="flex items-center gap-1 text-sm"
                    >
                        <BsGithub className="w-5 h-5" /> GitHub
                    </Link>
                </div>
            </div>

            <div className="relative z-10 flex justify-center">
                <div className="relative w-70 md:w-120 h-70 md:h-150 animate__animated animate__fadeInRight stagger-3 overflow-hidden rounded-[72px_8px_72px_8px]">
                    <div className="absolute inset-0 bg-linear-to-br from-gold-lt to-surface"></div>
                    <Image
                        className="absolute inset-0 w-[120%] h-full object-top object-cover top-5 md:top-10"
                        src="/assets/mahbub-hasan.png"
                        alt="Mahbub Hasan"
                        width={400}
                        height={300}
                    />
                </div>
            </div>
        </section>
    );
};

export default Banner;
