import Link from "next/link";
import MobileNav from "./MobileNav";

const Navbar = () => {
    const menuClass =
        "text-xs lg:text-sm font-semibold tracking-widest uppercase text-ink-mid hover:text-gold transition-colors duration-200";

    const baseLinks = [
        { name: "About", href: "/#about" },
        { name: "Experience", href: "/#career" },
        { name: "Skills", href: "/#skills" },
        { name: "Projects", href: "/#projects" },
        { name: "Education", href: "/#education" },
        { name: "Contact", href: "/#contact" },
    ];

    return (
        <nav className="nav-glass bg-cream sticky top-0 left-0 right-0 z-50 border-b border-rule animate__animated animate__fadeInDown animate__faster">
            <div className="container mx-auto px-5 h-12 lg:h-14 xl:h-17 flex items-center justify-between">
                <Link
                    href="/"
                    className="font-playfair text-2xl font-semibold tracking-tight text-ink hover:text-gold transition-colors duration-200"
                >
                    Mahbub Hasan
                </Link>

                <ul className="hidden md:flex gap-4 lg:gap-9 list-none">
                    {baseLinks.map((link) => (
                        <li key={link.name}>
                            <Link href={link.href} className={menuClass}>
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>
                <MobileNav navLinks={baseLinks} />
            </div>
        </nav>
    );
};

export default Navbar;
