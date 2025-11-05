"use client"
import Header from "@/components/header"
import Hero from "@/components/hero"

import About from "@/components/about"
import ProjectGallery from "@/components/project-gallery"
import Testimonials from "@/components/testimonials"
import HowWeWork from "@/components/how-we-work"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="bg-black text-white">
      <Header />
      <Hero />
      
      <About />
      <ProjectGallery />
      <Testimonials />
      <HowWeWork />
      <Contact />
      <Footer />
    </div>
  )
}
