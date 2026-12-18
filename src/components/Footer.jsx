import "../style/footer.scss";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">

                <div className="footer-contact">
                    <h3>Kontakt</h3>
                    <p>
                        Torvesøvej 22, 1.
                    </p>
                    <p>
                        1131 København K
                    </p>
                    <p>
                        CVR: 22446187
                    </p>
                    <p>
                        Husk at du kan få fradrag for donationer på op til 16.600 kr.
                    </p>
                </div>

                <div className="footer-partners">
                    <h3>Partnere</h3>
                    <ul>
                        <li>Anima</li>
                        <li>World Animal Protection</li>
                        <li>Fødevarestyrelsen</li>
                        <li>Faktalink</li>
                    </ul>
                </div>

            </div>

            <p className="footer-copyright">
                © 2024 - Foreningen for Dyrevelfærd
            </p>
        </footer>
    );
}
