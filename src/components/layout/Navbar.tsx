import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const logo = `${import.meta.env.BASE_URL}step-lab-logo-2026.png`;

const navItems = [
  { path: "/research", label: "Research" },
  { path: "/people", label: "People" },
  { path: "/publications", label: "Publications" },
  { path: "/news", label: "News" },
  { path: "/gallery", label: "Gallery" },
  { path: "/collaborations", label: "Collaborations" },
  { path: "/contact", label: "Join or partner" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 다른 메뉴로 이동하면 새 페이지를 맨 위부터 보여줌 (주소에 #위치가 있으면 그 위치로)
  useEffect(() => {
    setMobileMenuOpen(false);
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" as ScrollBehavior });
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [location]);

  // 첫 페이지 맨 위에서는 영상 위에 투명하게 떠 있음
  const overFilm = location === "/" && !isScrolled && !mobileMenuOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
        overFilm ? "text-white" : "bg-background text-primary",
        !overFilm && isScrolled && "border-b border-border",
      )}
      data-testid="layout-navbar"
    >
      <div className="wrap flex h-20 items-center justify-between gap-8">
        <Link href="/" aria-label="STEP Lab home" className="shrink-0" onClick={() => setMobileMenuOpen(false)}>
          <img src={logo} alt="STEP Lab" width={138} height={38} className={cn("h-[38px] w-auto", overFilm && "brightness-0 invert")} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              aria-current={location === item.path ? "page" : undefined}
              className={cn(
                "py-2 text-[15px] font-medium underline-offset-8 hover:underline",
                location === item.path && "text-accent underline decoration-2",
              )}
              data-testid={`nav-link-${item.label.toLowerCase().replace(/ /g, "-")}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          data-testid="btn-mobile-menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav aria-label="Main" className="wrap max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-border bg-background pb-6 lg:hidden">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setMobileMenuOpen(false)}
              aria-current={location === item.path ? "page" : undefined}
              className={cn("block border-t border-border py-3.5 font-serif text-2xl font-semibold", location === item.path && "text-accent")}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
