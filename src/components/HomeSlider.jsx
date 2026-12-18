"use client";

import { useEffect, useState } from "react";
import "../style/slider.scss";

const images = [
    "/content/header/kittens.jpg",
    "/content/header/hunde.png",
    "/content/header/kanin.png",
    "/content/header/marsvin.png",
];

export default function HomeSlider() {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((previousImage) =>
                (previousImage + 1) % images.length
            );
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="home-slider">
            {images.map((image, index) => (
                <img
                    key={image}
                    src={image}
                    alt={index === currentImage ? "Dyr hos Foreningen for Dyrevelfærd" : ""}
                    className={index === currentImage ? "slider-image active" : "slider-image"}
                    aria-hidden={index !== currentImage}
                />
            ))}
        </div>
    );
}
