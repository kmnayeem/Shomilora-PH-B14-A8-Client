import AllEvents from "@/components/AllEvents";
import CommunityGallery from "@/components/CommunityGallery";
import Feature from "@/components/Freature";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <div className="flex w-full flex-col flex-1 bg-background font-sans">
      <Hero />
      <Feature />
      <AllEvents maxEvents={6} showViewAll />
      <CommunityGallery />
    </div>
  );
}
