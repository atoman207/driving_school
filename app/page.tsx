import About from "@/components/About";
import Access from "@/components/Access";
import ApplyCta from "@/components/ApplyCta";
import Column from "@/components/Column";
import Courses from "@/components/Courses";
import Facilities from "@/components/Facilities";
import Faq from "@/components/Faq";
import FloatingCta from "@/components/FloatingCta";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Licenses from "@/components/Licenses";
import News from "@/components/News";
import Plans from "@/components/Plans";
import PurposeMenu from "@/components/PurposeMenu";
import Reveal from "@/components/Reveal";

/* Section order mirrors ikku-kds.com:
   hero → news → about(+reasons) → plans → purpose menu → licenses →
   facilities → courses/camp → column → faq → contact → access → footer */
export default function Home() {
  return (
    <>
      <Reveal />
      <Header />

      <main id="main">
        <Hero />
        <News />
        <About />
        <Plans />
        <PurposeMenu />
        <Licenses />
        <Facilities />
        <Courses />
        <Column />
        <Faq />
        <ApplyCta />
        <Access />
      </main>

      <Footer />
      <FloatingCta />
    </>
  );
}
