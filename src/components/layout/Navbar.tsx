import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/research", label: "Research" },
  { path: "/publications", label: "Publications" },
  { path: "/people", label: "People" },
  { path: "/news", label: "News" },
  { path: "/collaborations", label: "Collaborations" },
  { path: "/gallery", label: "Gallery" },
  { path: "/contact", label: "Join Us" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 다른 메뉴로 이동하면 새 페이지를 맨 위부터 보여줌
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-white/90 backdrop-blur-md border-gray-200 shadow-sm py-3"
          : "bg-primary text-primary-foreground py-4"
      )}
      data-testid="layout-navbar"
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-2 select-none">
          <span className="flex items-baseline gap-0.5">
            <span className={cn(
              "text-2xl font-extrabold tracking-tight transition-colors",
              isScrolled ? "text-primary" : "text-white"
            )}>
              STEP
            </span>
            <span className={cn(
              "text-xs font-semibold tracking-widest uppercase transition-colors ml-1",
              isScrolled ? "text-accent" : "text-accent"
            )}>
              Lab
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-5">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={cn(
                "relative text-[13px] font-medium transition-colors hover:text-accent outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm",
                location === item.path
                  ? "text-accent"
                  : isScrolled
                  ? "text-gray-600"
                  : "text-white/80"
              )}
              data-testid={`nav-link-${item.label.toLowerCase()}`}
            >
              {item.label}
              {location === item.path && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-accent"
                  initial={false}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className={cn(
            "md:hidden p-2 rounded-md transition-colors",
            isScrolled ? "text-primary hover:bg-gray-100" : "text-white hover:bg-white/10"
          )}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          data-testid="btn-mobile-menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-200 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "text-lg font-medium transition-colors",
                    location === item.path ? "text-accent" : "text-gray-800"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
