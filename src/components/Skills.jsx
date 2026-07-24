import {
    FaReact,
    FaNodeJs,
    FaHtml5,
    FaCss3Alt,
    FaGitAlt,
    FaGithub,
    FaFigma,
    FaPhp,
} from "react-icons/fa";

import { TbApi, TbBrandReactNative } from "react-icons/tb";
import { LuPalette } from "react-icons/lu";
import {
    SiBasecamp,
    SiDaisyui,
    SiExpress,
    SiGsap,
    SiHive,
    SiJavascript,
    SiJsonwebtokens,
    SiMongodb,
    SiMysql,
    SiNetlify,
    SiNextdotjs,
    SiTailwindcss,
    SiTypescript,
    SiVercel,
    SiVite,
    SiWebpack,
} from "react-icons/si";
import { DiPhotoshop } from "react-icons/di";
const Skills = () => {
    const skillsData = [
        {
            category: "Frontend",
            skills: [
                { name: "React.js", icon: FaReact },
                { name: "Next.js", icon: SiNextdotjs },
                { name: "JavaScript (ES6+)", icon: SiJavascript },
                { name: "TypeScript", icon: SiTypescript },
                { name: "HTML5", icon: FaHtml5 },
                { name: "CSS3", icon: FaCss3Alt },
                { name: "Tailwind CSS", icon: SiTailwindcss },
                { name: "DaisyUI", icon: SiDaisyui },
                { name: "HeroUI", icon: TbBrandReactNative },
                { name: "Custom CSS", icon: LuPalette },
                { name: "GSAP", icon: SiGsap },
                { name: "React Router", icon: FaReact },
                { name: "Context API", icon: FaReact },
            ],
        },
        {
            category: "Backend",
            skills: [
                { name: "Node.js", icon: FaNodeJs },
                { name: "Express.js", icon: SiExpress },
                { name: "REST APIs", icon: TbApi },
                { name: "JWT Authentication", icon: SiJsonwebtokens },
                { name: "PHP", icon: FaPhp },
            ],
        },
        {
            category: "Database",
            skills: [
                { name: "MongoDB", icon: SiMongodb },
                { name: "MySQL", icon: SiMysql },
            ],
        },
        {
            category: "Tools",
            skills: [
                { name: "Git", icon: FaGitAlt },
                { name: "GitHub", icon: FaGithub },
                { name: "Vercel", icon: SiVercel },
                { name: "Figma", icon: FaFigma },
                { name: "Photoshop", icon: DiPhotoshop },
                { name: "Vite", icon: SiVite },
                { name: "Webpack", icon: SiWebpack },
                { name: "Netlify", icon: SiNetlify },
                { name: "Hive", icon: SiHive },
                { name: "Basecamp", icon: SiBasecamp },
            ],
        },
    ];

    return (
        <section
            id="skills"
            className="bg-surface border-y border-rule section-padding"
        >
            <div className="container mx-auto px-5">
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.14em] uppercase text-black mb-4">
                        Expertise
                        <span className="block w-8 h-px bg-black"></span>
                    </span>
                    <h2 className="h2">Technical Skills</h2>
                </div>

                <div className="grid grid-cols-1 gap-10 max-w-4xl mx-auto">
                    {skillsData.map((item, index) => (
                        <div key={item.category}>
                            <h3 className="skill-title">{item.category}:</h3>

                            <div className="flex flex-wrap gap-2">
                                {item.skills.map((skill) => {
                                    const Icon = skill.icon;

                                    return (
                                        <span
                                            key={skill.name}
                                            className="skill-tag flex items-center gap-2 text-sm font-medium text-ink-mid bg-cream border border-rule px-3 py-2 cursor-default hover:border-gold hover:text-gold transition-colors duration-150"
                                        >
                                            <Icon className="h-5 w-5 text-gold" />
                                            <span>{skill.name}</span>
                                        </span>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
