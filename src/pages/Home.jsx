import MainLayout from "../layouts/MainLayout";

import Hero from "../components/Hero";
import AboutTradeHub from "../components/AboutTradeHub";
import DemoVideo from "../components/DemoVideo";
import PricingPreview from "../components/PricingPreview";
import CTA from "../components/CTA";
import ReviewsSection from "../components/ReviewsSection";

function Home() {
  return (
    <MainLayout>
      <Hero />
      <AboutTradeHub />
        <ReviewsSection />
      <DemoVideo />
      <PricingPreview />
      <CTA />
    
    </MainLayout>
  );
}

export default Home;