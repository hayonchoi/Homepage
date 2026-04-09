import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 md:py-16 border-t border-primary-foreground/10" data-testid="layout-footer">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-serif text-2xl font-bold mb-2">Hchoi Lab</h3>
            <p className="text-primary-foreground/70 text-sm tracking-widest uppercase mb-6">Hayon Michelle Choi Research Group</p>
            <p className="text-primary-foreground/80 max-w-sm leading-relaxed text-sm">
              Improving health and promoting health equity by advancing our understanding of the impacts of climate change on human health.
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
              <li>School of Public Health</li>
              <li>University of North Carolina</li>
              <li>Chapel Hill, NC</li>
              <li className="pt-2">
                <a href="mailto:hchoi@unc.edu" className="text-accent hover:underline">
                  hchoi@unc.edu
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center text-xs text-primary-foreground/50">
          <p>© {new Date().getFullYear()} Hchoi Lab. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="https://sites.google.com/view/hchoi-lab" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Google Sites</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
