import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import FeaturedDishes from "@/components/sections/FeaturedDishes";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Gallery from "@/components/sections/Gallery";
import CustomerReviews from "@/components/sections/CustomerReviews";
import AboutCafe from "@/components/sections/AboutCafe";
import Menu from "@/components/sections/Menu";
import Reservation from "@/components/sections/Reservation";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full flex flex-col">
        <Hero />
        <FeaturedDishes />
        <WhyChooseUs />
        <Gallery />
        <CustomerReviews />
        <AboutCafe />
        <Menu />
        <Reservation />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
