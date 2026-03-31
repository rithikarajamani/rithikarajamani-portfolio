import { LinkIcon, Mail } from "lucide-react";
import { personal } from "@/data/portfolio";
import SectionWrapper from "./ui/SectionWrapper";

interface ContactProps {
  id: string;
}

export default function Contact({ id }: ContactProps) {
  return (
    <SectionWrapper id={id} className="text-center">
      <h2 className="font-display text-3xl">Contact</h2>
      <p className="mt-3 text-text-secondary">
        Let&apos;s build performant products for web and mobile.
      </p>

      <div className="mx-auto mt-8 grid max-w-2xl gap-4 sm:grid-cols-2">
        <a
          href={`mailto:${personal.email}?subject=Portfolio%20Enquiry%20for%20Rithika%20Rajamani`}
          className="flex items-center justify-center gap-2 rounded-xl border border-glass-border bg-surface-2 px-6 py-5 transition hover:border-accent hover:shadow-[0_0_20px_rgba(0,255,136,0.3)]"
          aria-label="Send email to Rithika Rajamani"
        >
          <Mail size={20} />
          {personal.email}
        </a>
        <a
          href={personal.linkedin}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl border border-glass-border bg-surface-2 px-6 py-5 transition hover:border-accent hover:shadow-[0_0_20px_rgba(0,255,136,0.3)]"
          aria-label="Visit LinkedIn profile"
        >
          <LinkIcon size={20} />
          LinkedIn
        </a>
      </div>

      <p className="mt-5 text-sm text-text-muted">📍 Dharapuram, Tirupur, Tamil Nadu</p>
    </SectionWrapper>
  );
}
