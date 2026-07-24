import { FaCode } from "react-icons/fa";
import { FiBriefcase } from "react-icons/fi";
import { PiRecord } from "react-icons/pi";

const About = () => {
    return (
        <section
            id="about"
            className="bg-surface border-y border-rule section-padding"
        >
            <div className="container px-5 mx-auto">
                <div className="text-center mb-10">
                    <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase text-black mb-4 tracking-[0.14em]">
                        Who I Am
                        <span className="block w-8 h-px bg-black"></span>
                    </span>

                    <h2 className="h2">About Me</h2>

                    <p className="p1">
                        Passionate about building scalable digital products with
                        clean UI, smooth user experiences, and modern web
                        technologies.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-9">
                    <div className="bg-white p-9 hover:bg-cream transition-colors duration-200 shadow-[6px_6px_0_0_rgba(0,0,0,0.05)]">
                        <div className="w-11 h-11 rounded-lg bg-gold-lt flex items-center justify-center text-gold text-2xl mb-6  font-bold">
                            <FaCode />
                        </div>
                        <h3 className="font-playfair text-xl font-semibold text-ink mb-3">
                            Technical Excellence
                        </h3>
                        <p className="text-base leading-[1.8] text-ink-mid">
                            Full-Stack Developer specializing in React, Next.js,
                            TypeScript, Node.js, Express.js, and MongoDB.
                            Experienced in building production-ready
                            applications with secure authentication, REST APIs,
                            database design, payment integration, and modern,
                            responsive user interfaces.
                        </p>
                    </div>
                    <div className=" bg-white p-9 hover:bg-cream transition-colors duration-200 shadow-[6px_6px_0_0_rgba(0,0,0,0.05)]">
                        <div className="w-11 h-11 rounded-lg bg-gold-lt flex items-center justify-center text-gold text-2xl mb-6">
                            <FiBriefcase />
                        </div>
                        <h3 className="font-playfair text-xl font-semibold text-ink mb-3">
                            Project Leadership
                        </h3>
                        <p className="text-base leading-[1.8] text-ink-mid">
                            Managing full project lifecycles from estimation to
                            deployment. Leading teams, collaborating with
                            designers, and ensuring quality delivery on{" "}
                            <span className="whitespace-nowrap">
                                tight deadlines.
                            </span>
                        </p>
                    </div>
                    <div className=" bg-white p-9 hover:bg-cream transition-colors duration-200 shadow-[6px_6px_0_0_rgba(0,0,0,0.05)]">
                        <div className="w-11 h-11 rounded-lg bg-gold-lt flex items-center justify-center text-gold text-2xl mb-6">
                            <PiRecord />
                        </div>
                        <h3 className="font-playfair text-xl font-semibold text-ink mb-3">
                            Proven Track Record
                        </h3>
                        <p className="text-base leading-[1.8] text-ink-mid">
                            13+ years of experience building scalable web
                            applications and digital products. Successfully
                            delivered 100+ projects for startups, agencies, and
                            enterprise clients across North America, Europe,{" "}
                            <span className="whitespace-nowrap">
                                and Australia.
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
