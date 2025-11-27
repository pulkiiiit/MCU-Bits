import { Hero } from "@/components/hero";
import { Movies } from "@/components/movies";
import { Characters } from "@/components/characters";
import { Timeline } from "@/components/timeline";
export default function Home() {
  return (
    <div>
      <Hero/>
      <Movies/>
      <Characters/>
      <Timeline/>
    </div>
  );
}
 