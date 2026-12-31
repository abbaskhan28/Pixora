import MadeWith from "./components/MadeWith";
import ThreeSteps from "./components/ThreeStep";
import Cards from "./components/Cards";

export default function Home() {
  return (
    <main>
      <ThreeSteps />
      <MadeWith />
      <Cards />
    </main>
  );
}
