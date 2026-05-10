import { useState } from "react";

const Upload = () => {
    const [image, setImage] = useState(null);
    const [description, setDescription] = useState("");

    const [latitude, setLatitude] = useState("");
    const [longitude, setLongitude] = useState("");

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            const baseURL = import.meta.env.VITE_API_BASE_URL.endsWith("/api")
                ? import.meta.env.VITE_API_BASE_URL.slice(0, -4)
                : import.meta.env.VITE_API_BASE_URL;

            // ==========================================
            // STEP 1: CREATE THE ENTRY (JSON ONLY)
            // ==========================================
            const dataPayload = {
                description: description,
                latitude: latitude,
                longitude: longitude,
            };

            const entryRes = await fetch(`${baseURL}/api/user-uploads`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ data: dataPayload }),
            });

            if (!entryRes.ok) {
                const entryErr = await entryRes.json();
                throw new Error(
                    entryErr.error?.message || "Failed to create entry text.",
                );
            }

            const entryData = await entryRes.json();

            // Strapi v4 returns the ID nested inside the 'data' object
            const newEntryId = entryData.data.id;

            // ==========================================
            // STEP 2: UPLOAD & LINK THE IMAGE
            // ==========================================
            if (image) {
                const formData = new FormData();

                // The file itself
                formData.append("files", image);

                // The ID of the entry we just created in Step 1
                formData.append("refId", newEntryId);

                // The unique UID of your Strapi model.
                // If your collection is "User upload", it is usually "api::user-upload.user-upload"
                formData.append("ref", "api::user-upload.user-upload");

                // The exact name of the media field in your Strapi content type
                formData.append("field", "photo");

                const uploadRes = await fetch(`${baseURL}/api/upload`, {
                    method: "POST",
                    // Notice: No Content-Type header here either!
                    body: formData,
                });

                if (!uploadRes.ok) {
                    const uploadErr = await uploadRes.json();
                    throw new Error(
                        uploadErr.error?.message ||
                            "Entry created, but image upload failed.",
                    );
                }
            }

            setSuccess(true);

            // Reset form
            setDescription("");
            setLatitude("");
            setLongitude("");
            setImage(null);
        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white p-6">
            <div className="max-w-xl mx-auto">
                <h1 className="text-3xl font-bold text-pink-500 mb-6">
                    Upload Graffiti
                </h1>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Image */}
                    <div>
                        <label className="block mb-2 text-cyan-400">
                            Photo
                        </label>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImage(e.target.files[0])}
                            className="w-full"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block mb-2 text-cyan-400">
                            Description
                        </label>

                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="
                                w-full
                                p-3
                                bg-zinc-900
                                border
                                border-cyan-500/30
                                rounded-xl
                            "
                            rows={4}
                        />
                    </div>

                    {/* Latitude */}
                    <div>
                        <label className="block mb-2 text-cyan-400">
                            Latitude
                        </label>

                        <input
                            type="text"
                            value={latitude}
                            onChange={(e) => setLatitude(e.target.value)}
                            className="
                                w-full
                                p-3
                                bg-zinc-900
                                border
                                border-cyan-500/30
                                rounded-xl
                            "
                        />
                    </div>

                    {/* Longitude */}
                    <div>
                        <label className="block mb-2 text-cyan-400">
                            Longitude
                        </label>

                        <input
                            type="text"
                            value={longitude}
                            onChange={(e) => setLongitude(e.target.value)}
                            className="
                                w-full
                                p-3
                                bg-zinc-900
                                border
                                border-cyan-500/30
                                rounded-xl
                            "
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="
                            w-full
                            py-3
                            bg-pink-500
                            text-black
                            font-bold
                            rounded-xl
                            disabled:opacity-50
                        "
                    >
                        {loading ? "Uploading..." : "Submit"}
                    </button>

                    {/* Status */}
                    {success && (
                        <p className="text-green-400">Uploaded successfully</p>
                    )}

                    {error && <p className="text-red-400">{error}</p>}
                </form>
            </div>
        </div>
    );
};

export default Upload;
