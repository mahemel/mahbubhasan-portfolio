"use client";

import Link from "next/link";
import { BsGithub } from "react-icons/bs";
import { FaLinkedin, FaPhone } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const contactLinks = [
    {
        label: "Github",
        href: "https://github.com/mahemel",
        icon: BsGithub,
        variant: "outline",
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/mahbubhasan-dev/",
        icon: FaLinkedin,
        variant: "outline",
    },
];

const ContactSection = () => {
    return (
        <>
            <section
                id="contact"
                className="bg-navy section-padding px-5 text-center"
            >
                <div className="max-w-2xl mx-auto">
                    <div
                        className="reveal animate__animated"
                        data-animate="fadeInUp"
                    >
                        <span className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.14em] uppercase text-gold mb-5 justify-center">
                            Get In Touch
                            <span className="block w-8 h-px bg-gold opacity-40"></span>
                        </span>
                        <h2 className="font-playfair text-5xl font-bold text-white ">
                            Let&apos;s Work Together
                        </h2>
                        <p className="text-base text-white max-w-lg mx-auto mt-4">
                            Interested in collaborating? Let&apos;s discuss your
                            next project and build something exceptional.
                        </p>
                    </div>
                    <div
                        className="reveal animate__animated flex justify-center gap-4 mt-5 flex-wrap"
                        data-animate="fadeInUp"
                    >
                        <Link
                            href="mailto:mahbubhasanhemel@gmail.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={` flex items-center gap-1 text-gold text-sm font-medium transition-all duration-300 `}
                        >
                            <MdEmail />
                            <span>mahbubhasanhemel@gmail.com</span>
                        </Link>
                        <span className="text-gold hidden md:block">|</span>
                        <Link
                            href="tel:+8801675252034"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={` flex items-center gap-1 text-gold text-sm font-medium transition-all duration-300 `}
                        >
                            <FaPhone />
                            <span>+8801675252034</span>
                        </Link>
                    </div>

                    <div
                        className="reveal animate__animated flex justify-center gap-4 mt-5 flex-wrap"
                        data-animate="fadeInUp"
                    >
                        {contactLinks.map((item) => {
                            const Icon = item.icon;

                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    target={
                                        item.href.startsWith("http")
                                            ? "_blank"
                                            : undefined
                                    }
                                    rel={
                                        item.href.startsWith("http")
                                            ? "noopener noreferrer"
                                            : undefined
                                    }
                                    className={` flex items-center gap-1 text-gold text-sm font-medium transition-all duration-300 `}
                                >
                                    <Icon className="text-lg" />
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>
        </>
    );
};

export default ContactSection;
