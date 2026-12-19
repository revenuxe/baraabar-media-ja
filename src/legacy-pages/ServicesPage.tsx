import Navbar from "@/components/Navbar";
import ServicesSection from "@/components/ServicesSection";
import FooterSection from "@/components/FooterSection";

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServicesSection standalone />
      </main>
      <FooterSection />
    </>
  );
}
