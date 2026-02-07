import { Parallax } from "react-parallax";

const Cover = ({ img, title, desc }) => {
    return (
        <Parallax
            blur={{ min: -30, max: 30 }}
            bgImage={img}
            strength={-200}
        >
            <div className="hero min-h-[70vh]">
                <div className="hero-overlay bg-black/60"></div>

                <div className="hero-content text-center text-white">
                    <div className="max-w-2xl px-6 py-12 bg-black/40 backdrop-blur-sm rounded-md">

                        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wide mb-4">
                            {title}
                        </h1>

                        <p className="text-sm md:text-base opacity-90 leading-relaxed">
                            {desc}
                        </p>

                    </div>
                </div>
            </div>
        </Parallax>
    );
};

export default Cover;
