import SectionTitle from "../../components/SectionTitle/SectionTitle";
import featuredImg from "../../Images/home/featured.jpg";
import "./Featured.css";

const Featured = () => {
    return (
        <div className="featured-item">
            <div className="featured-overlay py-20">
                <SectionTitle
                    heading="FROM OUR MENU"
                    subHeading="---Check it out---"
                />

                <div className="max-w-6xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-4 text-white">

                    <div>
                        <img
                            src={featuredImg}
                            alt="Featured item"
                            className="rounded-lg w-full"
                        />
                    </div>

                    <div>
                        <p className="text-sm opacity-80 mb-2">
                            June 05, 2003
                        </p>

                        <h3 className="text-2xl font-semibold mb-3">
                            WHERE CAN I GET SOME?
                        </h3>

                        <p className="opacity-80 mb-6">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                            Error voluptate facere, deserunt dolores maiores quod nobis
                            quas quasi. Eaque repellat recusandae ad laudantium tempore
                            consequatur consequuntur omnis ullam maxime tenetur.
                        </p>

                        <button className="btn btn-outline text-white border-white border-b-4 hover:bg-white hover:text-black">
                            Order Now
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Featured;
