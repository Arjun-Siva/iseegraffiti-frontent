import Carousel from "../components/Carousel";
import Map from "../components/Map";

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-zinc-100 text-zinc-900">
            {/* HERO */}

            <section className="max-w-7xl mx-auto px-6 pt-16 pb-10">
                <div className="max-w-3xl mb-10">
                    <h1
                        className="
                            text-5xl
                            md:text-6xl
                            font-black
                            leading-tight
                            mb-5
                        "
                    >
                        Discover street art around the world
                    </h1>

                    <p
                        className="
                            text-lg
                            text-zinc-600
                            leading-relaxed
                        "
                    >
                        Explore graffiti, murals, and urban expression captured
                        from different cities and streets.
                    </p>
                </div>

                <Carousel />
            </section>

            {/* MAP SECTION */}

            <section className="max-w-7xl mx-auto px-6 pb-16">
                <div className="mb-6">
                    <h2 className="text-3xl font-bold mb-2">Explore the map</h2>

                    <p className="text-zinc-600">
                        Browse uploaded graffiti locations.
                    </p>
                </div>

                <div
                    className="
                        bg-white
                        rounded-3xl
                        overflow-hidden
                        shadow-xl
                    "
                >
                    <Map />
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
