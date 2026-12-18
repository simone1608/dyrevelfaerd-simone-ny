"use client";

import { useEffect, useState } from "react";
import "../style/volunteerContent.scss";

const API_URL = "http://localhost:4000/api/v1/volunteers";

export default function VolunteerContent() {
    const [volunteers, setVolunteers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchVolunteers() {
            try {
                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error("Kunne ikke hente frivilligmulighederne");
                }

                const data = await response.json();
                setVolunteers(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchVolunteers();
    }, []);

    return (
        <section className="volunteer-content">
            <h2>Bliv frivillig</h2>

            {loading && <p>Henter frivilligmuligheder...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (
                <div className="volunteer-grid">
                    {volunteers.map((volunteer) => (
                        <article className="volunteer-card" key={volunteer.id}>
                            <img
                                src={volunteer.asset?.url}
                                alt={volunteer.title}
                            />

                            <div className="volunteer-card-content">
                                <h3>{volunteer.title}</h3>
                                <p>{volunteer.content}</p>

                                {volunteer.extra && (
                                    <p>{volunteer.extra}</p>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}