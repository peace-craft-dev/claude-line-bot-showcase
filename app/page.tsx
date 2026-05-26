import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LiveChat from "@/components/LiveChat";
import Capabilities from "@/components/Capabilities";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-bg text-ink">
        <Hero />
        <LiveChat />
        <Capabilities />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
