import HomeSlider from "./HomeSlider";
import "../style/slider.scss";

export default function HomeHero() {
    return (
        <section className="home-hero">
            <div className="home-hero-text">
                <h1>Foreningen for Dyrevelfærd</h1>
                <p>Vi specialiserer os i dyrevelfærd</p>
            </div>

            <HomeSlider />
        </section>
    );
}