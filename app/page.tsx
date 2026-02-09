import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import AboutSnapshot from "@/components/sections/AboutSnapshot";
import ClientsCarousel from "@/components/sections/ClientsCarousel";
import CTABanner from "@/components/sections/CTABanner";
import GovernmentHighlight from "@/components/sections/GovernmentHighlight";
import Hero from "@/components/sections/Hero";
import PortfolioPreview from "@/components/sections/PortfolioPreview";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <AboutSnapshot />
      <Services />
      <GovernmentHighlight />
      <PortfolioPreview />
      <ClientsCarousel />
      <Testimonials />
      <CTABanner />
      <Footer />
    </main>
  );
}
