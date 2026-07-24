const ProjectOverview = ({ description }) => {
    return (
        <section className="pt-8 md:pt-10 lg:pt-15">
            <h2
                className="
            font-playfair
            text-3xl
            mb-5
            "
            >
                Project Overview
            </h2>

            <div className="bg-surface border border-rule rounded-2xl p-3 md:p-5">
                <p
                    className="
                leading-8
                text-ink-mid
                "
                >
                    {description}
                </p>
            </div>
        </section>
    );
};

export default ProjectOverview;
