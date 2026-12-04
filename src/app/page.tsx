import AllEvents from "@/components/AllEvents";
import EventCard from "@/app/add-events/page";
import Feature from "@/components/Freature";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Hero/>
      <Feature/>
      <AllEvents/>
      <EventCard/>
    </div>
  );
}
