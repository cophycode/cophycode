import { Link } from "@tanstack/react-router";
import { useCompanyStore } from "../lib/store";

export function Footer() {
  const { details } = useCompanyStore();
  const year = new Date().getFullYear();
  
  return (
    <footer className="relative overflow-hidden border-t border-border bg-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-20 md:px-10">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground">
              ( Let&rsquo;s build )
            </p>
            <h2 className="mt-6 font-display text-[clamp(3rem,8vw,7rem)] leading-[0.95] text-cream">
              Your next <em className="text-acid not-italic">launch</em>.
            </h2>
            <a
              href={`mailto:${details.contact.email}`}
              data-cursor="link"
              data-cursor-text="Write"
              className="mt-10 inline-flex items-center gap-3 text-base uppercase tracking-[0.2em] text-cream"
            >
              {details.contact.email}
              <span className="h-px w-12 bg-acid transition-all group-hover:w-20" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 md:col-span-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Studio</p>
              <ul className="mt-5 space-y-2 text-cream">
                <li><Link to="/" data-cursor="hover">Home</Link></li>
                <li><Link to="/services" data-cursor="hover">Services</Link></li>
                <li><Link to="/projects" data-cursor="hover">Work</Link></li>
                <li><Link to="/pricing" data-cursor="hover">Pricing</Link></li>
                <li><Link to="/contact" data-cursor="hover">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Elsewhere</p>
              <ul className="mt-5 space-y-2 text-cream">
                <li><a href={details.contact.instagram} target="_blank" rel="noopener noreferrer" data-cursor="hover">Instagram</a></li>
                <li><a href={details.contact.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="hover">LinkedIn</a></li>
                <li><a href={details.contact.dribbble} target="_blank" rel="noopener noreferrer" data-cursor="hover">Dribbble</a></li>
                <li><a href={details.contact.github} target="_blank" rel="noopener noreferrer" data-cursor="hover">GitHub</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs uppercase tracking-[0.2em] text-muted-foreground md:flex-row md:items-center">
          <span>© {year} {details.name}. — {details.tagline}</span>
          <span>Built with intent · {details.contact.location}</span>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div className="ticker flex whitespace-nowrap font-display text-[18vw] leading-none text-cream/[0.06]">
          <span className="px-8">{details.name} · Design · Develop · Grow ·</span>
          <span className="px-8">{details.name} · Design · Develop · Grow ·</span>
        </div>
      </div>
    </footer>
  );
}
