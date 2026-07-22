import HeroSection from '../components/sections/HeroSection';
import FeaturedCategories from '../components/sections/FeaturedCategories';
import FeaturedProducts from '../components/sections/FeaturedProducts';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import PromotionalBanner from '../components/sections/PromotionalBanner';
import LatestArrivals from '../components/sections/LatestArrivals';
import BestSellers from '../components/sections/BestSellers';
import Testimonials from '../components/sections/Testimonials';
import Newsletter from '../components/sections/Newsletter';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturedCategories />
      <FeaturedProducts />
      <WhyChooseUs />
      <PromotionalBanner />
      <LatestArrivals />
      <BestSellers />
      <Testimonials />
      <Newsletter />
    </div>
  );
}
