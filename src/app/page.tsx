import AllEvents from "@/components/AllEvents";
import CommunityGallery from "@/components/CommunityGallery";
import Feature from "@/components/Freature";
import Hero from "@/components/Hero";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <div className="flex w-full flex-col flex-1 bg-background font-sans">
      <Hero />
      <Feature />
      <AllEvents isHomePage />
      <CommunityGallery />
      <Newsletter />
    </div>
  );
}
