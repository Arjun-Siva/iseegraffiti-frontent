import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import GraffitiPopup from "./GraffitiPopup";
import { useEffect, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const Map = () => {
    const API_URL =
        import.meta.env.VITE_API_BASE_URL +
        "/graffiti-details?fields[0]=description&fields[1]=latitude&fields[2]=longitude&populate[photo][fields][0]=url";

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(API_URL);
                const json = await res.json();

                setPosts(json.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return (
            <div
                className="
                    flex
                    justify-center
                    items-center
                    h-[600px]
                    bg-white
                    rounded-3xl
                "
            >
                <div className="text-zinc-500 text-lg">Loading map...</div>
            </div>
        );
    }

    return (
        <div className="w-full">
            <div
                className="
                    overflow-hidden
                    rounded-3xl
                "
            >
                <MapContainer
                    center={[49.4452, 7.77042]}
                    zoom={13}
                    scrollWheelZoom={false}
                    style={{
                        height: "600px",
                        width: "100%",
                    }}
                >
                    <TileLayer
                        attribution="&copy; OpenStreetMap contributors"
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {posts.map((post) => (
                        <Marker
                            key={post.id}
                            position={[post.latitude, post.longitude]}
                        >
                            <Popup>
                                <GraffitiPopup
                                    detailsUrl={"/graffiti/" + post.documentId}
                                    imageUrl={post.photo.url}
                                />
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>
        </div>
    );
};

export default Map;
