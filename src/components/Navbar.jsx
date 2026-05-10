const Navbar = () => {
    return (
        <nav
            className="
                sticky
                top-0
                z-50

                bg-white/90
                backdrop-blur-md

                border-b
                border-zinc-200

                px-8
                py-4
            "
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* LOGO */}

                <a
                    href="/"
                    className="
                        text-2xl
                        font-black
                        tracking-tight
                        text-zinc-900
                    "
                >
                    I See Graffiti
                </a>

                {/* LINKS */}

                <div
                    className="
                        flex
                        items-center
                        gap-3
                    "
                >
                    <a
                        href="/"
                        className="
                            px-4
                            py-2
                            rounded-xl

                            text-zinc-600
                            hover:text-zinc-900
                            hover:bg-zinc-100

                            transition
                        "
                    >
                        Home
                    </a>

                    <a
                        href="/explore"
                        className="
                            px-4
                            py-2
                            rounded-xl

                            text-zinc-600
                            hover:text-zinc-900
                            hover:bg-zinc-100

                            transition
                        "
                    >
                        Explore
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
