import { getProducts } from "@/lib/products";
import { Navbar } from "@/components/Navbar";
import { Snow } from "@/components/Snow";
import { Hero } from "@/components/sections/Hero";
import { MenuSection } from "@/components/sections/MenuSection";
import { BulkSection } from "@/components/sections/BulkSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { EventSection } from "@/components/sections/EventSection";
import { SocialSection } from "@/components/sections/SocialSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { Footer } from "@/components/Footer";
import { WAFloatingButton } from "@/components/WAFloatingButton";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartButton } from "@/components/cart/CartButton";
import { FloatingActions } from "@/components/FloatingActions";
import { NoScriptNotice } from "@/components/NoScriptNotice";

export const revalidate = 60;

export default async function Page() {
  const products = await getProducts();

  return (
    <CartProvider products={products}>
      <NoScriptNotice />
      <Snow />
      <Navbar />
      <main id="top">
        <Hero />
        <MenuSection products={products} />
        <BulkSection />
        <TestimonialsSection />
        <GallerySection />
        <EventSection />
        <SocialSection />
        <LocationSection />
      </main>
      <Footer />
      <WAFloatingButton />
      <FloatingActions>
        <CartButton />
      </FloatingActions>
    </CartProvider>
  );
}
