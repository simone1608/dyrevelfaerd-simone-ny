import "../style/emergencyBanner.scss";

export default function EmergencyBanner() {
    return (
        <section className="emergency-banner">
            <div className="emergency-text">
                <h2>Står du med et dyr i nød?</h2>

                <p>
                    Ring til Dyrenes Vagtcentral på 1812
                </p>
                <p>
                    og få råd og hjælp og håndtering af dyr.
                </p>
            </div>

            <div className="emergency-image">
                <img src="/content/help/save.jpg" alt="Et pindsvin får hjælp" />
            </div>
        </section>
    );
}
