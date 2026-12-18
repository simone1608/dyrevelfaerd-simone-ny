import "../style/adoptBanner.scss";

export default function AdoptBanner() {
    return (
        <section className="adopt-banner">
            <div className="adopt-text">
                <h2>Adoptér et dyr</h2>

                <p>
                    Overvejer du et nyt medlem af familien?
                </p>
                <p>
                    Måske er det det perfekte match til et af vores
                    mange søde internatdyr, som venter på nye kærlige hjem.
                </p>
            </div>

            <div className="adopt-image">
                <img
                    src="/content/adopt/adopt.jpg"
                    alt="Hund der venter på et nyt hjem"
                />
            </div>
        </section>
    );
}
