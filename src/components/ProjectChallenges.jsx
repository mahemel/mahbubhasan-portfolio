import { FiAlertCircle } from "react-icons/fi";

const ProjectChallenges = ({ challenges }) => {
    return (
        <section className="pt-8 md:pt-10 lg:pt-15">
            <h2
                className="
                font-playfair
                text-3xl
                mb-5
                "
            >
                Development Challenges
            </h2>

            <div className="space-y-4">
                {challenges.map((item) => (
                    <div
                        key={item}
                        className="
                            flex gap-4
                            bg-surface
                            border border-rule
                            p-5
                            rounded-xl
                            "
                    >
                        <FiAlertCircle className="text-gold mt-1" />

                        <p>{item}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProjectChallenges;
