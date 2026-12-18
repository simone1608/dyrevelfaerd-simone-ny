import EmergencyBanner from "../../components/EmergencyBanner";
import VolunteerContent from "../../components/VolunteerContent";
import Newsletter from "../../components/Newsletter";
import AdoptBanner from "../../components/AdoptBanner";

export default function Volunteer() {
    return (
        <main className="volunteer">
            <EmergencyBanner />
            <VolunteerContent />
            <Newsletter />
            <AdoptBanner />
        </main>
    );
}