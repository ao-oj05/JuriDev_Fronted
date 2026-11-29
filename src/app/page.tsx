import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import PrinciplesBar from "@/components/landing/PrinciplesBar";
import HowItWorks from "@/components/landing/HowItWorks";
import CtaBanner from "@/components/landing/CtaBanner";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PrinciplesBar />
        <HowItWorks />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
