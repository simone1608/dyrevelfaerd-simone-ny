"use client";

import { useEffect, useState } from "react";
import "../style/aboutContent.scss";

const API_URL = "http://localhost:4000/api/v1/abouts";

export default function AboutContent() {

    const [abouts, setAbouts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchAbouts() {
            try {
                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error("Kunne ikke hente informationerne");
                }

                const data = await response.json();
                setAbouts(data);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchAbouts();
    }, []);

    if (loading) {
        return <p>Henter information...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <section className="about-content">
            <div className="about-grid">
                {abouts.map((about) => (
                    <article className="about-card" key={about.id}>
                        <h2>{about.title}</h2>
                        {about.content.split("\n\n").map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </article>
                ))}
            </div>
        </section>
    );

}