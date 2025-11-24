"use client";

import { useState } from "react";
import { FaTimes } from "react-icons/fa";

const AnnouncementBanner = () => {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    return (
        <div className="fixed top-0 left-0 right-0 z-50 bg-yellow-500 text-black py-2 px-4 text-center font-medium shadow-md flex items-center justify-between">
            <div className="flex-1 text-center text-sm md:text-base">
                🚧 This website is currently in development mode. 🚧
            </div>
            <button
                onClick={() => setIsVisible(false)}
                className="text-black/70 hover:text-black transition-colors p-1"
                aria-label="Close announcement"
            >
                <FaTimes />
            </button>
        </div>
    );
};

export default AnnouncementBanner;
