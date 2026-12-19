import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <>
      <Navbar />
      <main>
        <ContactForm standalone />
      </main>
      <FooterSection />
    </>
  );
}
