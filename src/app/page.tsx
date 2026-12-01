import { Suspense } from "react";
import ScrollToHash from "@/components/ScrollToHash";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Barbers from "@/components/Barbers";
import Hours from "@/components/Hours";
import Tagline from "@/components/Tagline";
import AboutUs from "@/components/AboutUs";
import BookButton from "@/components/BookButton";
import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
        <Suspense fallback={null}>
          <ScrollToHash/>
        </Suspense>
        <Navbar />
        <Hero/>
        <Tagline/>

        <section id="services">
          <Suspense fallback={<p>Loading Services...</p>}>
          <Services/>
          </Suspense>
        </section>

        <section id="about">
          <AboutUs/>
        </section>
        
        <section id="barbers">
          <Suspense fallback={<p>Loading Barbers...</p>}>
          <Barbers/>
          </Suspense>
        </section>

        <section id="hours">
          <Suspense fallback={<p>Loading hours...</p>}>
          <Hours/>
          </Suspense>
        </section>

        <section className="mx-auto flex mb-10 -mt-16 max-w-6xl flex-col justify-center items-center px-6">
          <Reveal className="mt-10"><BookButton/></Reveal>
        </section>

        <Footer />
    </>
  );
}

