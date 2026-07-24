import { FiCheckCircle } from "react-icons/fi";

const ProjectFeatures = ({ features }) => {
    return (
        <section className="py-16">
            <h2
                className="
            font-playfair
            text-3xl
            mb-8
            "
            >
                Key Features
            </h2>

            <div
                className="
            grid
            md:grid-cols-2
            gap-5
            "
            >
                {features.map((feature) => (
                    <div
                        key={feature}
                        className="
                    flex gap-3
                    items-start
                    border border-rule
                    bg-white
                    p-5
                    rounded-xl
                    "
                    >
                        <FiCheckCircle
                            className="
                        text-gold
                        mt-1
                        "
                        />

                        <p className="text-ink-mid">{feature}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProjectFeatures;
