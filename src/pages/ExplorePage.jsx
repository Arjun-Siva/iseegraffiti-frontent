import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const PAGE_SIZE = 5;

const ExplorePage = () => {
    const [graffiti, setGraffiti] = useState([]);
    const [page, setPage] = useState(1);

    const [pageCount, setPageCount] = useState(1);

    const [loading, setLoading] = useState(false);

    const API_URL =
        import.meta.env.VITE_API_BASE_URL +
        `/graffiti-details` +
        `?fields[0]=description` +
        `&fields[1]=createdAt` +
        `&populate[photo][fields][0]=url` +
        `&populate[tags][fields][0]=tag_name` +
        `&sort[0]=createdAt:desc` +
        `&pagination[page]=${page}` +
        `&pagination[pageSize]=${PAGE_SIZE}`;

    useEffect(() => {
        const fetchGraffiti = async () => {
            try {
                setLoading(true);

                const res = await fetch(API_URL);

                const json = await res.json();

                setGraffiti(json.data);

                setPageCount(json.meta.pagination.pageCount);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchGraffiti();
    }, [page]);

    return (
        <div className="min-h-screen bg-zinc-100 text-zinc-900 py-10 px-6">
            <div className="max-w-7xl mx-auto">
                {/* HEADER */}

                <div className="mb-10">
                    <h1 className="text-3xl font-bold mb-2">Explore</h1>

                    <p className="text-zinc-500">Latest graffiti uploads</p>
                </div>

                {loading ? (
                    <p className="text-zinc-500">Loading...</p>
                ) : (
                    <>
                        {/* GRID */}

                        <div
                            className="
                                grid
                                grid-cols-1
                                md:grid-cols-2
                                lg:grid-cols-3
                                gap-8
                            "
                        >
                            {graffiti.map((item) => (
                                <Link
                                    key={item.id}
                                    to={`/graffiti/${item.documentId}`}
                                    className="
                                        bg-white
                                        rounded-3xl
                                        overflow-hidden
                                        shadow-lg
                                        hover:shadow-2xl
                                        hover:-translate-y-1
                                        transition-all
                                        duration-300
                                    "
                                >
                                    {/* IMAGE */}

                                    <div className="w-full h-72 bg-zinc-200">
                                        <img
                                            src={item.photo.url}
                                            alt={item.description}
                                            className="
                                                w-full
                                                h-full
                                                object-cover
                                            "
                                        />
                                    </div>

                                    {/* CONTENT */}

                                    <div className="p-5">
                                        <p
                                            className="
                                                text-zinc-700
                                                mb-4
                                                line-clamp-3
                                                leading-relaxed
                                            "
                                        >
                                            {item.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2">
                                            {item.tags.map((tag) => (
                                                <span
                                                    key={tag.id}
                                                    className="
                                                        text-sm
                                                        px-3
                                                        py-1
                                                        rounded-full
                                                        bg-zinc-200
                                                        text-zinc-700
                                                    "
                                                >
                                                    #{tag.tag_name}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* PAGINATION */}

                        <div className="flex justify-center items-center gap-5 mt-12">
                            <button
                                onClick={() =>
                                    setPage((prev) => Math.max(prev - 1, 1))
                                }
                                disabled={page === 1}
                                className="
                                    px-5
                                    py-2
                                    bg-white
                                    rounded-xl
                                    shadow-md
                                    hover:shadow-lg
                                    transition
                                    disabled:opacity-40
                                "
                            >
                                Previous
                            </button>

                            <span className="text-zinc-600">
                                Page {page} / {pageCount}
                            </span>

                            <button
                                onClick={() =>
                                    setPage((prev) =>
                                        Math.min(prev + 1, pageCount),
                                    )
                                }
                                disabled={page === pageCount}
                                className="
                                    px-5
                                    py-2
                                    bg-white
                                    rounded-xl
                                    shadow-md
                                    hover:shadow-lg
                                    transition
                                    disabled:opacity-40
                                "
                            >
                                Next
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default ExplorePage;
