import Header from './components/header';
import About from './components/about';
import Generator from './components/generator';
import VideoSection from './components/video';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <About />
      <Generator />
      <VideoSection />
    </main>
  );
}