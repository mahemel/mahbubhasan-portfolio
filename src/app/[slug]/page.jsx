import ProjectChallenges from "@/components/ProjectChallenges";
import ProjectFuturePlans from "@/components/ProjectFuturePlans";
import ProjectHero from "@/components/ProjectHero";
import ProjectOverview from "@/components/ProjectOverview";
import ProjectStack from "@/components/ProjectStack";
import { notFound, redirect } from "next/navigation";

const DetailsPage = async ({ params }) => {
    const { slug } = await params;

    const allProjects = [
        {
            title: "CineMatch AI",
            slug: "cinematch-ai",
            tagline: "Find Your Perfect Movie, Powered by AI.",
            description:
                "CineMatch AI is a full-stack AI-powered movie discovery platform that helps users explore, discover, and organize movies through an intuitive interface. Users can browse movies, search and filter by different criteria, view detailed information, manage their added movies, and get personalized movie recommendations using an AI assistant powered by Google's Gemini API.",
            liveUrl: "https://cinematch-ai-gold.vercel.app/",
            githubUrl: "https://github.com/mahemel/cinematch-ai",
            images: "/assets/cinematch-ai.jpg",
            technologyStack: [
                "Next.js",
                "React",
                "TypeScript",
                "MongoDB",
                "Better Auth",
                "Google Gemini AI",
                "Hero UI",
                "Tailwind CSS",
            ],
            challenges: [
                "Integrating Google Gemini AI to provide meaningful movie recommendations based on natural language queries.",
                "Designing an AI assistant that understands user intent and connects responses with available movie data.",
                "Implementing secure authentication and protected routes using Better Auth.",
                "Managing complex movie filtering, sorting, and pagination functionality.",
                "Optimizing performance and user experience with modern Next.js App Router features.",
            ],
            futurePlans: [
                "Add personalized recommendation history based on user interactions.",
                "Implement movie watchlists and favorite collections.",
                "Add AI-powered movie review analysis.",
                "Integrate external movie databases for a larger movie catalog.",
                "Improve AI assistant with better context memory and personalization.",
            ],
        },
        {
            title: "Essencio",
            slug: "essencio",
            tagline: "Discover. Review. Collect. Find Your Signature Scent.",
            description:
                "FragranceHub is a modern community-driven fragrance discovery platform where perfume enthusiasts can explore perfumes, discover new signature scents, read authentic community reviews, compare fragrances, and build their personal fragrance collections. The platform focuses on fragrance discovery, education, and community engagement rather than traditional online shopping.",
            liveUrl: "https://fragrance-hub-pi.vercel.app/",
            githubUrl: "https://github.com/mahemel/fragrance-hub",
            images: "/assets/essencio.jpg",
            technologyStack: [
                "Next.js",
                "React",
                "TypeScript",
                "Node.js",
                "Express.js",
                "MongoDB",
                "Better Auth",
                "JWT Authentication",
            ],
            challenges: [
                "Designing an elegant UI that matches a premium luxury fragrance experience.",
                "Creating an efficient filtering and searching system for fragrances.",
                "Building a scalable database structure for perfumes, reviews, ratings, and collections.",
                "Implementing secure authentication with Google OAuth and JWT-based authorization.",
                "Creating responsive layouts optimized for desktop, tablet, and mobile devices.",
            ],
            futurePlans: [
                "Add user fragrance collections and personal scent profiles.",
                "Implement fragrance recommendation features based on user preferences.",
                "Add community discussion forums for fragrance enthusiasts.",
                "Introduce fragrance similarity comparison using AI.",
                "Add perfume house and brand pages with detailed histories.",
            ],
        },
        {
            title: "ArtHub",
            slug: "arthub",
            tagline: "Digital Art Marketplace",
            description:
                "ArtHub is a full-stack digital art marketplace that connects artists, collectors, and art enthusiasts. Artists can showcase and manage their artworks, while buyers can discover, purchase, and interact with digital art through a secure and modern platform.",
            liveUrl: "https://arthub-wine.vercel.app/",
            githubUrl: "https://github.com/mahemel/arthub",
            images: "/assets/arthub.jpg",
            technologyStack: [
                "Next.js",
                "React.js",
                "JavaScript",
                "MongoDB",
                "Node.js",
                "Express.js",
                "Better Auth",
                "JWT Authentication",
                "Stripe",

                "Framer Motion",
                "Recharts",
                "Tailwind CSS",
                "Hero UI",
                "Framer Motion",
                "React Slick",
                "React Icons",
                "React Toastify",
            ],
            challenges: [
                "Implementing role-based dashboards for users, artists, and administrators.",
                "Building a secure Stripe payment workflow for artwork purchases.",
                "Managing complex relationships between users, artworks, purchases, and comments.",
                "Creating analytics dashboards with meaningful data visualization.",
                "Handling authentication, authorization, and protected routes securely.",
            ],
            futurePlans: [
                "Add auction functionality for digital artworks.",
                "Implement artist verification badges.",
                "Add NFT marketplace integration.",
                "Improve recommendation system for personalized artwork discovery.",
                "Introduce social features like artist following and activity feeds.",
            ],
        },
    ];

    const project = allProjects.find((proj) => proj.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <section className="section-padding px-4">
            <div className="max-w-5xl mx-auto">
                <ProjectHero
                    title={project.title}
                    tagline={project.tagline}
                    description={project.description}
                    liveUrl={project.liveUrl}
                    githubUrl={project.githubUrl}
                    image={project.images}
                />
                <ProjectStack technologies={project.technologyStack} />

                <ProjectOverview description={project.description} />

                <ProjectChallenges challenges={project.challenges} />

                <ProjectFuturePlans plans={project.futurePlans} />
            </div>
        </section>
    );
};

export default DetailsPage;
