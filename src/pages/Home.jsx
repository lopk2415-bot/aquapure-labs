import HeroSection from '../components/home/HeroSection';
import FeaturedProducts from '../components/home/FeaturedProducts';
import WhyChooseUs from '../components/home/WhyChooseUs';
import NewsletterSection from '../components/home/NewsletterSection';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturedProducts />
      <WhyChooseUs />
      <NewsletterSection />
    </div>
  );
}
