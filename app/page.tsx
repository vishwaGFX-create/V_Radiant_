import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import Atmosphere from "./components/Atmosphere";
import Navbar from "./components/Navbar";
import GlobeScene from "./components/GlobeScene";
import ImpactNumbers from "./components/ImpactNumbers";
import Services from "./components/Services";
import Markets from "./components/Markets";
import Outcomes from "./components/Outcomes";
import Accelerators from "./components/Accelerators";
import Mission from "./components/Mission";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <Atmosphere />
      <Cursor />
      <ScrollProgress />
      <Navbar />

      <main id="top">
        <GlobeScene />
        <ImpactNumbers />
        <Services />
        <Markets />
        <Outcomes />
        <Accelerators />
        <Mission />
        <CTASection />
      </main>

      <Footer />
    </>
  );
}
