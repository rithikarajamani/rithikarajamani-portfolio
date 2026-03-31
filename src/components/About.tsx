import { personal } from "@/data/portfolio";
import GlowCard from "./ui/GlowCard";
import SectionWrapper from "./ui/SectionWrapper";

interface AboutProps {
  id: string;
}

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "6+", label: "Projects Delivered" },
  { value: "2", label: "Companies" },
  { value: "8.72", label: "B.Tech IT CGPA" },
];

export default function About({ id }: AboutProps) {
  return (
    <SectionWrapper id={id}>
      <h2 className="font-display text-3xl">About</h2>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div>
          <p className="leading-8 text-text-secondary">{personal.bio}</p>
          <div className="mt-6 inline-flex flex-wrap items-center rounded-full border border-glass-border bg-surface px-4 py-2 text-sm text-text-secondary">
            Kongu Engineering College · B.Tech IT · CGPA 8.72 · 2020–2024
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {stats.map((stat) => (
            <GlowCard key={stat.label}>
              <p className="font-display text-3xl text-accent">{stat.value}</p>
              <p className="mt-2 text-sm text-text-secondary">{stat.label}</p>
            </GlowCard>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
