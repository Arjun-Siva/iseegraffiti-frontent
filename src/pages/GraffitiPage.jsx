import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import { useParams } from "react-router-dom";

const GraffitiPage = () => {
    const { id } = useParams();

    const [graffiti, setGraffiti] = useState(null);

    const [loading, setLoading] = useState(true);

    const API_URL =
        import.meta.env.VITE_API_BASE_URL +
        `/graffiti-details/${id}` +
        `?fields[0]=description` +
        `&fields[1]=createdAt` +
        `&fields[2]=latitude` +
        `&fields[3]=longitude` +
        `&populate[photo][fields][0]=url` +
        `&populate[tags][fields][0]=tag_name`;

    useEffect(() => {
        const fetchGraffiti = async () => {
            try {
                setLoading(true);

                const res = await fetch(API_URL);

                const json = await res.json();

                setGraffiti(json.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchGraffiti();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-black text-white p-8">
                Loading...
            </div>
        );
    }

    if (!graffiti) {
        return (
            <div className="min-h-screen bg-black text-white p-8">
                Graffiti not found.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-100 text-zinc-900 py-10 px-6">
            <div className="max-w-5xl mx-auto">
                {/* TITLE */}

                <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-2">
                        Graffiti #{graffiti.id}
                    </h1>

                    <p className="text-zinc-500">
                        {new Date(graffiti.createdAt).toLocaleDateString()}
                    </p>
                </div>

                {/* IMAGE */}

                <div
                    className="
                        w-full
                        h-[500px]
                        bg-white
                        rounded-3xl
                        overflow-hidden
                        shadow-lg
                        mb-10
                    "
                >
                    <img
                        src={graffiti.photo.url}
                        alt={graffiti.description}
                        className="
                            w-full
                            h-full
                            object-cover
                        "
                    />
                </div>

                {/* DETAILS */}

                <div
                    className="
                        bg-white
                        rounded-3xl
                        shadow-lg
                        p-8
                        mb-10
                    "
                >
                    {/* DESCRIPTION */}

                    <div className="mb-8">
                        <h2 className="text-lg font-semibold mb-3">
                            Description
                        </h2>

                        <p className="text-zinc-700 leading-relaxed">
                            {graffiti.description}
                        </p>
                    </div>

                    {/* TAGS */}

                    <div>
                        <h2 className="text-lg font-semibold mb-3">Tags</h2>

                        <div className="flex flex-wrap gap-2">
                            {graffiti.tags.map((tag) => (
                                <span
                                    key={tag.id}
                                    className="
                                        px-3
                                        py-1
                                        rounded-full
                                        bg-zinc-200
                                        text-zinc-700
                                        text-sm
                                    "
                                >
                                    #{tag.tag_name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* MAP */}

                <div
                    className="
                        bg-white
                        rounded-3xl
                        shadow-lg
                        p-6
                    "
                >
                    <h2 className="text-xl font-semibold mb-4">Location</h2>

                    <div
                        className="
                            w-full
                            h-[500px]
                            rounded-2xl
                            overflow-hidden
                        "
                    >
                        <MapContainer
                            center={[graffiti.latitude, graffiti.longitude]}
                            zoom={13}
                            scrollWheelZoom={false}
                            style={{
                                height: "100%",
                                width: "100%",
                            }}
                        >
                            <TileLayer
                                attribution="&copy; OpenStreetMap contributors"
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />

                            <Marker
                                position={[
                                    graffiti.latitude,
                                    graffiti.longitude,
                                ]}
                            />
                        </MapContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GraffitiPage;
