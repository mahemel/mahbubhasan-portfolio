import Education from "./Education";

const Career = () => {
    const experience = [
        {
            job_type: "Feb 2015 - Present · NY, USA · Remote",
            company_name: "Method1 (formerly XenoPsi)",
            position: "Frontend Developer",
            intro: "Frontend lead responsible for building responsive, high-performance, conversion-focused web applications and campaign experiences for global brands. I specialize in transforming designs into production-ready interfaces, designing scalable UI architectures, and optimizing performance, accessibility, and Core Web Vitals.",

            responsibilities: [
                "Built responsive, pixel-perfect web applications and reusable component systems using React, Next.js, and modern frontend tooling.",
                "Designed scalable UI architecture, CSS systems, and development patterns to improve maintainability and development speed.",
                "Led end-to-end delivery including estimation, planning, code reviews, QA coordination, deployment, and production support.",
                "Partnered with design and strategy teams to improve UX, resolve design gaps, and support high-impact campaign builds.",
                "Implemented analytics tracking (gtag), accessibility improvements, and ongoing performance optimization.",
                "Mentored developers, supported team leadership during management absences, and contributed to technical decision-making across projects.",
            ],
            active: true,
        },
        {
            job_type: "Aug 2014 - Feb 2015 · Freelance",
            company_name: "Upwork",
            position: "Freelance Frontend Developer",
            intro: "Completed 32+ freelance projects, tracked 1000+ hours of work within six months, delivering websites for clients across the USA, Canada, Australia, Europe and Saudi Arabia while maintaining consistent client satisfaction.",

            responsibilities: [],
            active: false,
        },
        {
            job_type: "Mar 2013 - Aug 2014 · Dhaka, Bangladesh . On-site",
            company_name: "Omicron IT LTD.",
            position: "Frontend Engineer",
            intro: "Built responsive, maintainable frontends for client projects using HTML5, CSS3, and JavaScript. Converted PSD designs into production‑ready websites with pixel‑accurate layout, strong cross‑browser compatibility, and usability focus. Collaborated with designers and backend developers to integrate features, perform testing, and deliver on tight deadlines. Improved code quality through modular CSS and reusable patterns, and supported QA and bug fixes during handovers.",

            responsibilities: [],
            active: false,
        },
    ];
    return (
        <section id="career" className="section-padding">
            <div className="max-w-7xl px-5 mx-auto">
                <div className="text-center mb-8 md:mb-16">
                    <span className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.14em] uppercase text-black mb-4">
                        Career Journey
                        <span className="block w-8 h-px bg-black"></span>
                    </span>
                    <h2 className="h2">Experience</h2>
                    <p className="p1">
                        A timeline of professional growth, leadership, and
                        experience building modern digital products.
                    </p>
                </div>

                <div className="relative timeline-rule space-y-10">
                    {experience.map((history, index) => (
                        <div key={index}>
                            <div className="relative">
                                <div className="absolute left-0 top-1 w-3 h-3 rounded-full border-2 border-gold bg-white "></div>
                                <div className="pl-5 md:pl-10">
                                    <div className="text-[11px] md:text-[12px] font-bold tracking-widest uppercase text-gold mb-2.5">
                                        {history.job_type}
                                    </div>
                                    <div>
                                        <h2 className="font-playfair text-xl md:text-2xl font-semibold text-ink mb-2 flex flex-wrap flex-row md:items-center gap-2">
                                            {history.company_name}
                                            {history.active && (
                                                <span className="text-[11px] w-auto font-bold font-inter tracking-widest uppercase text-black border border-black px-2.5 py-1 rounded-full relative top-.5">
                                                    Current
                                                </span>
                                            )}
                                        </h2>

                                        <h3 className="text-sm font-medium text-ink-mid mb-5 uppercase">
                                            {history.position}
                                        </h3>

                                        <p className="text-base mb-5">
                                            {history.intro}
                                        </p>

                                        {history.responsibilities && (
                                            <ul className="space-y-2">
                                                {history.responsibilities.map(
                                                    (responsibility, index) => (
                                                        <li
                                                            key={index}
                                                            className="text-base text-black leading-normal pl-5 relative before:content-['—'] before:absolute before:left-0 before:text-black before:text-[12px] before:top-0.75"
                                                        >
                                                            {responsibility}
                                                        </li>
                                                    ),
                                                )}
                                            </ul>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Education />
        </section>
    );
};

export default Career;
