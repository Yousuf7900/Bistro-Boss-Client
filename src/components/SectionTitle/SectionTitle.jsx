const SectionTitle = ({ heading, subHeading }) => {
    return (
        <div className="text-center mb-10">
            <p className="text-sm text-yellow-600 mb-2">
                {subHeading}
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold border-y-4 border-base-300 inline-block py-3 px-8">
                {heading}
            </h2>
        </div>
    );
};

export default SectionTitle;
