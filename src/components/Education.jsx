import { FaGraduationCap } from "react-icons/fa";

const Education = () => {
    return (
        <section className="pt-8 md:pt-10 lg:pt-15 px-5" id="education">
            <div className="max-w-4xl mx-auto">
                <div className="animate__animated animate__fadeInDown stagger-1">
                    <span className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.14em] uppercase text-black mb-5">
                        <span className="block w-7 h-px bg-black"></span>
                        Education
                    </span>
                </div>

                <div className="rounded-2xl border border-rule bg-surface  p-3 md:p-5">
                    <div className="flex gap-3 md:gap-5">
                        <div className="flex md:h-12 md:w-12 w-8 h-8 min-w-8 items-center justify-center rounded-full bg-gold-lt">
                            <FaGraduationCap className="text-xl text-gold" />
                        </div>

                        <div>
                            <h3 className="font-playfair text-2xl text-ink">
                                Bachelor of Science in Computer Science &
                                Engineering
                            </h3>

                            <p className="mt-2 text-ink-mid">
                                IBAIS University, Dhaka, Bangladesh
                            </p>

                            <p className="mt-1 text-sm text-gold">
                                Graduated • February 2014
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
