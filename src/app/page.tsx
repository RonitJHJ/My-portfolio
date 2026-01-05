import { SplineScene } from '@/components/spline-scene';
import { Hero } from '@/components/hero';

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-zinc-950 overflow-hidden">
      <SplineScene />
      <Hero />
    </main>
  );
}
