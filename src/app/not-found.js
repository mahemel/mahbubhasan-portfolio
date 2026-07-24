import { Button } from "@heroui/react";
import Link from "next/link";

const NotFound = () => {
    return (
        <>
            <div className="flex items-center justify-center py-20">
                <div className="text-center px-4">
                    <div className="mb-8">

                        <h1 className="text-9xl font-bold mb-4 text-gold">
                            404
                        </h1>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Page Not Found
                        </h2>
                        <p className="text-black max-w-md mx-auto">
                            Oops! The page you&apos;re looking for doesn&apos;t
                            exist. It might have been moved or deleted.
                        </p>
                    </div>

                    <div className="flex items-center justify-center gap-4 flex-wrap">
                        <Link href="/">
                            <Button size="lg" className="btn">
                                Go Home
                            </Button>
                        </Link>

                    </div>
                </div>
            </div>
        </>
    );
};

export default NotFound;
