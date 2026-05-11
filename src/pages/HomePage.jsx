import Footer from '../components/Footer';
import HeroBanner from '../components/HeroBanner';
import MarketplaceSection from '../components/MarketplaceSection';
import Navbar from '../components/Navbar';
import PricingSection from '../components/PricingSection';
import StatsSection from '../components/StatsSection';
import StepsSection from '../components/StepsSection';

function HomePage(props) {
  return (
    <div className="min-h-screen">
      <Navbar cartCount={props.cartCount} />
      <main>
        <HeroBanner />
        <StatsSection />
        <MarketplaceSection {...props} />
        <StepsSection />
        <PricingSection />
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
