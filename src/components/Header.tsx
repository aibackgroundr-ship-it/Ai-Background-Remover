import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Sparkles, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const USE_CASES = [
  { href: "/use-cases/ecommerce", label: "Ecommerce" },
  { href: "/use-cases/portraits", label: "Portraits" },
  { href: "/use-cases/marketing", label: "Marketing" },
  { href: "/use-cases/graphic-design", label: "Graphic Design" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [, navigate] = useLocation();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" data-testid="link-home-logo" className="flex items-center gap-2 group">
              <div className="gradient-bg rounded-lg p-1.5 shadow-md">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-lg">
                AI <span className="gradient-text">Background</span> Remover
              </span>
            </Link>

          <nav className="hidden lg:flex items-center gap-1">
            <Link href="/" className="px-3 py-2 text-sm font-medium hover:text-primary transition rounded-md hover-elevate">
                Tool
              </Link>
            <div className="relative group">
              <button className="px-3 py-2 text-sm font-medium hover:text-primary transition rounded-md hover-elevate inline-flex items-center gap-1">
                Use Cases <ChevronDown className="h-3 w-3" />
              </button>
              <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                <div className="w-56 bg-popover border rounded-lg shadow-lg p-2">
                  {USE_CASES.map((u) => (
                    <Link key={u.href} href={u.href} className="block px-3 py-2 text-sm rounded-md hover-elevate">
                        {u.label}
                      </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link href="/blog" className="px-3 py-2 text-sm font-medium hover:text-primary transition rounded-md hover-elevate">
                Blog
              </Link>
            <Link href="/pricing" className="px-3 py-2 text-sm font-medium hover:text-primary transition rounded-md hover-elevate">
                Pricing
              </Link>
            <Link href="/about" className="px-3 py-2 text-sm font-medium hover:text-primary transition rounded-md hover-elevate">
                About
              </Link>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Button
              size="sm"
              className="gradient-bg text-white border-0"
              onClick={() => navigate("/")}
              data-testid="button-header-cta"
            >
              Try free
            </Button>
          </div>

          <button
            className="lg:hidden p-2 hover-elevate rounded-md"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            data-testid="button-mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t py-3 space-y-1">
            <Link href="/" onClick={() => setOpen(false)}
                className="block px-3 py-2 text-sm font-medium rounded-md hover-elevate"
              >
                Tool
              </Link>
            <p className="px-3 pt-3 pb-1 text-xs uppercase tracking-wider text-muted-foreground">
              Use Cases
            </p>
            {USE_CASES.map((u) => (
              <Link key={u.href} href={u.href} onClick={() => setOpen(false)}
                  className="block px-3 py-2 text-sm rounded-md hover-elevate"
                >
                  {u.label}
                </Link>
            ))}
            <Link href="/blog" onClick={() => setOpen(false)}
                className="block px-3 py-2 text-sm font-medium rounded-md hover-elevate"
              >
                Blog
              </Link>
            <Link href="/pricing" onClick={() => setOpen(false)}
                className="block px-3 py-2 text-sm font-medium rounded-md hover-elevate"
              >
                Pricing
              </Link>
            <Link href="/about" onClick={() => setOpen(false)}
                className="block px-3 py-2 text-sm font-medium rounded-md hover-elevate"
              >
                About
              </Link>
            <div className="pt-3">
              <Button
                className="w-full gradient-bg text-white border-0"
                onClick={() => {
                  setOpen(false);
                  navigate("/");
                }}
              >
                Try free
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
