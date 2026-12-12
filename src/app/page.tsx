import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Levels from "@/components/Levels";
import WhyKingsway from "@/components/WhyKingsway";
import Facilities from "@/components/Facilities";
import Admissions from "@/components/Admissions";
import SummerSchool from "@/components/SummerSchool";
import News from "@/components/News";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* 1 · Announcement bar */}
      <AnnouncementBar />
      {/* 2 · Sticky navbar */}
      <Navbar />
      <main>
        {/* 3 · Hero with motion gallery */}
        <Hero />
        {/* 4 · About / aim */}
        <About />
        {/* 5 · Academic levels */}
        <Levels />
        {/* 6 · Why Kingsway */}
        <WhyKingsway />
        {/* 7 · Facilities bento-grid */}
        <Facilities />
        {/* 8 · Admissions timeline */}
        <Admissions />
        {/* 9 · Summer school promo */}
        <SummerSchool />
        {/* 10 · Events / news */}
        <News />
        {/* 11 · Full gallery with lightbox */}
        <Gallery />
        {/* 12 · Testimonials (placeholders) */}
        <Testimonials />
        {/* 13 · Contact form / map / WhatsApp / email */}
        <Contact />
      </main>
      {/* 14 · Footer */}
      <Footer />
    </>
  );
}
