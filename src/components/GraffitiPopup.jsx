const GraffitiPopup = ({ imageUrl, detailsUrl }) => {
    return (
        <div className="w-40">
            <img
                src={imageUrl}
                alt="Graffiti"
                className="w-full h-24 object-cover rounded-md"
            />

            <a
                href={detailsUrl}
                className="block mt-2 text-center bg-black text-white py-1 rounded-md hover:bg-gray-800"
            >
                Show Details
            </a>
        </div>
    );
};

export default GraffitiPopup;
