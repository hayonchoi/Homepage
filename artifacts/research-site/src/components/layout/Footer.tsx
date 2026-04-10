import { Link } from "wouter";
const logo = `${import.meta.env.BASE_URL}step-lab-logo-new-transparent.png`;

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 md:py-16 border-t border-primary-foreground/10" data-testid="layout-footer">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <img src={logo} alt="STEP LAB" className="h-16 w-auto mb-4 brightness-0 invert opacity-90" />
            <p className="text-primary-foreground/70 text-sm tracking-widest uppercase mb-4">Smart Transformation for Environmental Public-health</p>
            <p className="text-primary-foreground/80 max-w-sm leading-relaxed text-sm">
              Pioneering the Smart Transformation of Environmental Data into Public Health Protection at KAIST.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-6 tracking-wide text-sm uppercase text-white">Links</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li><Link href="/research" className="hover:text-accent transition-colors">Research Areas</Link></li>
              <li><Link href="/publications" className="hover:text-accent transition-colors">Publications</Link></li>
              <li><Link href="/people" className="hover:text-accent transition-colors">Team Members</Link></li>
              <li><Link href="/news" className="hover:text-accent transition-colors">Lab News</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 tracking-wide text-sm uppercase text-white">Contact</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li>KAIST</li>
              <li>Korea Advanced Institute of Science and Technology</li>
              <li className="pt-2">
                <a href="mailto:hayon.michelle@kaist.ac.kr" className="text-accent hover:underline">
                  hayon.michelle@kaist.ac.kr
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center text-xs text-primary-foreground/50">
          <p>© {new Date().getFullYear()} STEP Lab, KAIST. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="https://sites.google.com/view/hchoi-lab" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Google Sites</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
