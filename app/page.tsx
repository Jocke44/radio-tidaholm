
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Shows from "@/components/shows";

export default function Home() {
  return (
   
      <main className="min-h-screen bg-stone-100">
        <Navbar />
        <Hero />
        <Shows />
      </main>

  );
}
