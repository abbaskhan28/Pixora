import Header from "./components/header";
import About from "./components/about";
import Generator from "./components/generator";
import VideoSection from "./components/video";

import ThreeSteps from "./components/ThreeStep";
import MadeWith from "./components/MadeWith";
import Cards from "./components/Cards";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <About />
      <Generator />
      <VideoSection />

      <ThreeSteps />
      <MadeWith />
      <Cards />
    </main>
  );
}
