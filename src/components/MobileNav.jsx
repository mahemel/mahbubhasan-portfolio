import { RxHamburgerMenu } from "react-icons/rx";
import { Button } from "@heroui/react/button";
import { Drawer } from "@heroui/react/drawer";
import Link from "next/link";

const MobileNav = ({ navLinks }) => {
    return (
        <Drawer>
            <Button className="md:hidden p-0 h-auto rounded-none text-gold bg-transparent">
                <RxHamburgerMenu className="w-6 h-6" />
            </Button>
            <Drawer.Backdrop>
                <Drawer.Content placement="left">
                    <Drawer.Dialog className="bg-black text-white w-64">
                        <Drawer.CloseTrigger className="bg-transparent text-2xl p-0 text-gold" />
                        <Drawer.Header>
                            <Drawer.Heading>
                                <Link
                                    href="/"
                                    className="font-playfair text-2xl font-semibold tracking-tight text-gold transition-colors duration-200"
                                >
                                    Mahbub Hasan
                                </Link>
                            </Drawer.Heading>
                        </Drawer.Header>
                        <Drawer.Body>
                            <ul className="flex flex-col gap-1 pt-2.5">
                                <li>
                                    {navLinks.map((item, index) => (
                                        <Link
                                            key={index}
                                            href={item.href}
                                            className="text-sm font-semibold tracking-widest uppercase text-gold transition-colors duration-200"
                                        >
                                            <Button
                                                data-slot="close"
                                                className="w-full p-0 bg-transparent text-left justify-start text-inherit"
                                            >
                                                {item.name}
                                            </Button>
                                        </Link>
                                    ))}
                                </li>
                            </ul>
                        </Drawer.Body>
                    </Drawer.Dialog>
                </Drawer.Content>
            </Drawer.Backdrop>
        </Drawer>
    );
};

export default MobileNav;
