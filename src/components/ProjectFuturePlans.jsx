import { FiArrowRight } from "react-icons/fi";

const ProjectFuturePlans = ({ plans }) => {
    return (
        <section className="pt-8 md:pt-10 lg:pt-15">
            <h2
                className="
                font-playfair
                text-3xl
                mb-5
                "
            >
                Future Improvements
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
                {plans.map((plan) => (
                    <div
                        key={plan}
                        className="flex gap-3 items-center border border-rule rounded-xl p-3 md:p-5 hover:border-gold transition"
                    >
                        <FiArrowRight className="text-gold" />

                        <span>{plan}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProjectFuturePlans;
