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
import {
  getClients,
  getFeaturedProjects,
  getServices,
  getTestimonials
} from "@/lib/cms";

export default async function Home() {
  const [services, projects, clients, testimonials] = await Promise.all([
    getServices(),
    getFeaturedProjects(),
    getClients(),
    getTestimonials()
  ]);

  return (
    <main>
      <Header />
      <Hero />
      <AboutSnapshot />
      <Services services={services} />
      <GovernmentHighlight />
      <PortfolioPreview projects={projects} />
      <ClientsCarousel clients={clients} />
      <Testimonials testimonials={testimonials} />
      <CTABanner />
      <Footer />
    </main>
  );
}
