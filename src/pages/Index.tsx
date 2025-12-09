import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { FactorySection } from "@/components/sections/FactorySection";
import { GallerySection } from "@/components/sections/GallerySection";
import { BulkOrdersSection } from "@/components/sections/BulkOrdersSection";
import { FranchiseSection } from "@/components/sections/FranchiseSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { AwardsSection } from "@/components/sections/AwardsSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingElements } from "@/components/FloatingElements";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <FactorySection />
        <GallerySection />
        <BulkOrdersSection />
        <FranchiseSection />
        <TestimonialsSection />
        <AwardsSection />
        <ContactSection />
        <NewsletterSection />
        <InstagramSection />
      </main>
      <Footer />
      <FloatingElements />
    </div>
  );
};

export default Index;
