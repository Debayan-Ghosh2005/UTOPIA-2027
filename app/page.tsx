import { HomeHero } from "@/app/_home/HomeHero";
import { HomeShowcase } from "@/app/_home/HomeShowcase";

export default function HomePage() {
  return (
    <div className="bg-bg text-ink">
      <HomeHero />
      <HomeShowcase />
    </div>
  );
}
