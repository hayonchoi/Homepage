import { Link } from "wouter";
const logo = `${import.meta.env.BASE_URL}step-lab-logo-2026.png`;

const links = [
  { href: "/research", label: "Research" },
  { href: "/people", label: "People" },
  { href: "/publications", label: "Publications" },
  { href: "/news", label: "News" },
  { href: "/gallery", label: "Gallery" },
  { href: "/collaborations", label: "Collaborations" },
  { href: "/contact", label: "Join or partner" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground" data-testid="layout-footer">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[5fr_3fr_3fr]">
        <div>
          <img src={logo} alt="STEP Lab" width={174} height={48} loading="lazy" className="h-12 w-auto brightness-0 invert" />
          <p className="mt-5 max-w-[22em] font-serif text-xl leading-snug">
            Smart Transformation for Environmental Public-health
          </p>
        </div>

        <ul className="grid grid-cols-2 content-start gap-x-6 text-[15px]">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-block py-1.5 underline-offset-4 hover:underline">{l.label}</Link>
            </li>
          ))}
        </ul>

        <address className="text-[15px] not-italic leading-relaxed">
          Korea Advanced Institute of Science and Technology (KAIST)
          <br />
          N26-326, 291 Daehak-ro, Yuseong, Daejeon
          <br />
          <a href="mailto:hayon.michelle@kaist.ac.kr" className="inline-block py-1.5 underline underline-offset-4">
            hayon.michelle@kaist.ac.kr
          </a>
          <br />
          <a href="https://healthybuilding.kr" target="_blank" rel="noopener" className="inline-block py-1.5 underline underline-offset-4">
            건강 건물 점수, healthybuilding.kr
          </a>
        </address>
      </div>
      <p className="wrap border-t border-white/15 py-6 text-sm text-white/70">
        © {new Date().getFullYear()} STEP Lab, KAIST. All rights reserved.
      </p>
    </footer>
  );
}
