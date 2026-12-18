import AdoptBanner from "../../components/AdoptBanner";
import AnimalList from "../../components/AnimalList";
import EmergencyBanner from "../../components/EmergencyBanner";
import Newsletter from "../../components/Newsletter";

export default function Adopt() {
    return (
        <main className="adopt">
            <AdoptBanner />
            <AnimalList />
            <Newsletter />
            <EmergencyBanner />
        </main>
    );
}