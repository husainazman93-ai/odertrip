import Header from '@/components/header';
import Hero from '@/components/sections/hero';
import HotProducts from '@/components/sections/hot-products';
import PriceCalculator from '@/components/sections/price-calculator';
import HowToOrder from '@/components/sections/how-to-order';
import WhyOdertrip from '@/components/sections/why-odertrip';
import Testimonial from '@/components/sections/testimonial';
import Countries from '@/components/sections/countries';
import Footer from '@/components/sections/footer';
import FloatingWhatsApp from '@/components/floating-whatsapp';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <HotProducts />
      <PriceCalculator />
      <HowToOrder />
      <WhyOdertrip />
      <Testimonial />
      <Countries />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
