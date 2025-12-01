import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import CountSection from "../components/CountSection";
import Services from "../components/Services";
import CaseStudies from "../components/CaseStudies";
import Team from "../components/Team";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";


export default function Home() {
  return (
    <main>
      <Navbar />
      <Banner />
      <Services />
      <CaseStudies />
      <Team />
      <FAQ />
      <CountSection />
      <Footer />

    </main>
  );
}
