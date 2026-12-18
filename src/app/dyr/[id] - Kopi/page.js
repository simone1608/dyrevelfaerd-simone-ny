"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { FaArrowLeftLong } from "react-icons/fa6";
import "../../../style/animalDetail.scss";

export default function AnimalDetail() {
    const params = useParams();
    const id = params.id;


    const [animal, setAnimal] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchAnimal() {
            try {
                const response = await fetch(
                    `http://localhost:4000/api/v1/animals/${id}`
                );

                if (!response.ok) {
                    throw new Error("Kunne ikke hente dyret");
                }

                const data = await response.json();

                setAnimal(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchAnimal();
    }, [id]);

    if (loading) return <p>Henter dyret...</p>;
    if (error) return <p>{error}</p>;
    if (!animal) return <p>Dyret blev ikke fundet.</p>;

    return (
        <main className="animal-detail">
            <section className="animal-detail-main">
                <div className="animal-detail-image">
                    <img
                        src={animal.asset?.url}
                        alt={animal.name}
                    />
                </div>

                <div className="animal-detail-info">
                    <h1>Mød {animal.name}</h1>

                    <h2>{animal.name}</h2>

                    <p className="animal-age">
                        Alder: {animal.age} år
                    </p>

                    <h3>Om {animal.name}</h3>
                    <p>{animal.description}</p>

                    <div className="animal-extra-info">
                        <h3>Information om {animal.name}</h3>

                        <p>Dyre-ID: {animal.id}</p>
                        <p>Alder: {animal.age} år</p>
                    </div>
                </div>
            </section>

            <section className="adoption-contact">
                <h2>Kunne {animal.name} være noget for dig?</h2>

                <p>
                    Er du interesseret i at give {animal.name} et nyt hjem?
                    Kontakt os for at høre mere om adoption.
                </p>

                <p>Kontakt os for mere information om adoption.</p>
            </section>

            <Link href="/dyr" className="back-to-animals">
                <FaArrowLeftLong />
                <span>Tilbage til alle dyr</span>
            </Link>
        </main>
    );
}