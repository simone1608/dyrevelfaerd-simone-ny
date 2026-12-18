"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "../style/animalList.scss";

const API_URL = "http://localhost:4000/api/v1/animals";

export default function AnimalList() {
    const [animals, setAnimals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [visibleAnimals, setVisibleAnimals] = useState(6);

    useEffect(() => {
        async function fetchAnimals() {
            try {
                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error("Kunne ikke hente dyrene");
                }

                const data = await response.json();

                console.log(data);

                setAnimals(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchAnimals();
    }, []);

    return (

        <section className="animal-list">
            <div className="animal-list-header">
                <h2>Dyr hos os</h2>

                {!loading && !error && (
                    <p className="animal-count">
                        I øjeblikket {animals.length} dyr
                    </p>
                )}
            </div>

            {loading && <p>Henter dyr...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (
                <>
                    <div className="animal-grid">
                        {animals.slice(0, visibleAnimals).map((animal) => (
                            <article className="animal-card" key={animal.id}>
                                <img
                                    src={animal.asset?.url}
                                    alt={animal.name}
                                />

                                <div className="animal-card-content">
                                    <h3>{animal.name}</h3>

                                    <p>Alder: {animal.age} år</p>

                                    <p>{animal.description}</p>

                                    <Link href={`/dyr/${animal.id}`}>
                                        Læs mere
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>

                    {animals.length > 6 && (
                        <button
                            className="animal-toggle-button"
                            onClick={() =>
                                setVisibleAnimals(
                                    visibleAnimals >= animals.length ? 6 : animals.length
                                )
                            }
                        >
                            {visibleAnimals >= animals.length
                                ? "Vis færre dyr"
                                : "Vis flere dyr"}
                        </button>
                    )}
                </>
            )}
        </section>

    );
}