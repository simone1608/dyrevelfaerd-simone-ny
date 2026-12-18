import HomeHero from "../components/HomeHero";
import AboutContent from "../components/AboutContent";
import Newsletter from "../components/Newsletter";
import EmergencyBanner from "../components/EmergencyBanner";

export default function Home() {
  return (
    <main className="home">
      <HomeHero />
      <AboutContent />
      <Newsletter />
      <EmergencyBanner />
    </main>
  );
}
