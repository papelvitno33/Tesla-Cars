import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Metrics } from '../components/Metrics';
import { FeaturedVehicles } from '../components/FeaturedVehicles';
import { AutopilotSummary } from '../components/AutopilotSummary';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/Footer';

export function Home() {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-white/20">
      <Navbar />
      <main>
        <Hero />
        <Metrics />
        <FeaturedVehicles />
        <AutopilotSummary />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
