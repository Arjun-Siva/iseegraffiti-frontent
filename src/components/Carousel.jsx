import { useEffect, useState } from "react";

const Carousel = () => {
    const API_URL =
        import.meta.env.VITE_API_BASE_URL +
        "/carousel-image?populate[images][fields][0]=url";

    const [photos, setPhotos] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(API_URL);
                const json = await res.json();

                const images = json.data?.images || [];

                setPhotos(images);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    function nextPhoto() {
        setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
    }

    function previousPhoto() {
        setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
    }

    if (loading) {
        return (
            <div className="text-center mt-10 text-gray-400">Loading...</div>
        );
    }

    if (!photos.length) {
        return (
            <div className="text-center mt-10 text-red-400">
                No images found
            </div>
        );
    }

    return (
        <div className="w-full max-w-6xl mx-auto mt-10 px-6">
            {/* IMAGE */}

            <div
                className="
                    relative
                    bg-white
                    rounded-3xl
                    overflow-hidden
                    shadow-xl
                "
            >
                <img
                    src={photos[currentIndex].url}
                    alt="Graffiti"
                    className="
                        w-full
                        h-[550px]
                        object-cover
                    "
                />

                {/* LEFT BUTTON */}

                <button
                    onClick={previousPhoto}
                    className="
                        absolute
                        top-1/2
                        left-5
                        -translate-y-1/2

                        w-12
                        h-12

                        rounded-full
                        bg-white/90
                        shadow-lg

                        flex
                        items-center
                        justify-center

                        text-2xl
                        text-zinc-700

                        hover:scale-105
                        transition
                    "
                >
                    ‹
                </button>

                {/* RIGHT BUTTON */}

                <button
                    onClick={nextPhoto}
                    className="
                        absolute
                        top-1/2
                        right-5
                        -translate-y-1/2

                        w-12
                        h-12

                        rounded-full
                        bg-white/90
                        shadow-lg

                        flex
                        items-center
                        justify-center

                        text-2xl
                        text-zinc-700

                        hover:scale-105
                        transition
                    "
                >
                    ›
                </button>
            </div>

            {/* INDICATORS */}

            <div className="flex justify-center gap-3 mt-5">
                {photos.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`
                            transition-all
                            rounded-full

                            ${
                                currentIndex === index
                                    ? "w-8 h-3 bg-zinc-800"
                                    : "w-3 h-3 bg-zinc-300 hover:bg-zinc-400"
                            }
                        `}
                    />
                ))}
            </div>
        </div>
    );
};

export default Carousel;
