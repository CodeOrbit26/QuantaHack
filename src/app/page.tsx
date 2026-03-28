import { Hero } from '@/components/sections/Hero';
import { Tracks } from '@/components/sections/Tracks';
import { Timeline } from '@/components/sections/Timeline';
import { Prizes } from '@/components/sections/Prizes';

export default function Home() {
  return (
    <main className="w-full flex-1">
      <Hero />
      <Tracks />
      <Timeline />
      <Prizes />
    </main>
  );
}
