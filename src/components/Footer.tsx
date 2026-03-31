import { personal } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-glass-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-sm text-text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {personal.name}</p>
        <p>{personal.role}</p>
      </div>
    </footer>
  );
}
