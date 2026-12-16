import { useEffect, useRef, useState } from "react";
import { Search, MessageSquare, Menu, X, ChevronDown } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { PRODUCT_MENU, type MenuItem } from "@/lib/nav-menu";
// import logo from "@/assets/vrundavan-logo-main.png.asset.json";
import logo from "../../assets/vhd-logo.svg";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Products", href: "#products" },
  { label: "About Us", href: "/about" },
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Contact", href: "/contact" },
];

/** `home` is false on sub-pages, where section links must point back to the home page. */
export function Header({ home = true }: { home?: boolean }) {
  const linkFor = (href: string) => (href.startsWith("#") && !home ? `/${href}` : href);
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const isActive = (href: string) => href === pathname;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // Small delay so crossing the gap between the trigger and the panel doesn't close it.
  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMega = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 250);
  };
  useEffect(() => () => clearTimeout(closeTimer.current), []);
  const [mobileProducts, setMobileProducts] = useState(false);

  useEffect(() => {
    // Hysteresis: the header shrinks by 24px when "scrolled", which shifts the page.
    // Using separate thresholds prevents it from toggling back and forth near the top.
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => (prev ? y > 4 : y > 80));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    
  };

  return (
    <>
      <div className="bg-navy text-center">
        <p className="mx-auto max-w-[1280px] px-6 py-2.5 text-[10.5px] font-light uppercase tracking-[0.28em] text-white/85">
          Thoughtfully Chosen for Beautiful Homes
        </p>
      </div>

      <header
        className={`sticky top-0 z-50 border-b bg-background transition-all duration-300 ${
          scrolled
            ? "border-border shadow-[0_6px_24px_-18px_rgba(8,43,76,0.5)]"
            : "border-transparent"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1280px] items-center justify-between px-6 transition-all duration-300 ${
            scrolled ? "h-[68px]" : "h-[92px]"
          }`}
        >
          <a
            href="/"
            onClick={pathname === "/" ? scrollToTop : undefined}
            className="flex items-center"
            aria-label="Vrundavan Home Decor — home"
          >
            <img
              src={logo}
              alt="Vrundavan Home Decor"
              className="h-14 w-auto"
              width={200}
              height={128}
            />
          </a>

          <nav className="hidden items-center gap-9 lg:flex">
            {NAV.map((item) =>
              item.href === "#products" ? (
                <div
                  key={item.href}
                  onMouseEnter={openMega}
                  onMouseLeave={closeMega}
                  onKeyDown={(e) => e.key === "Escape" && setMegaOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                    onClick={() => setMegaOpen((v) => !v)}
                    className="relative inline-flex items-center gap-1 py-1 text-[12.5px] font-medium tracking-[0.06em] text-foreground/80 transition-colors hover:text-primary"
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${megaOpen ? "rotate-180" : ""}`}
                      strokeWidth={1.5}
                    />
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px bg-primary ${
                        megaOpen ? "w-full" : "w-0"
                      }`}
                    />
                  </button>
                  {megaOpen && (
                    <div className="absolute inset-x-0 top-full border-t border-border bg-background shadow-[0_18px_30px_-20px_rgba(8,43,76,0.45)]">
                      <div className="mx-auto grid max-w-[1280px] grid-cols-6 gap-8 px-6 py-8">
                        {PRODUCT_MENU.map((group) => (
                          <div key={group.title}>
                            <p className="border-b border-border pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                              {group.title}
                            </p>
                            <ul className="mt-3 space-y-2">
                              {group.items.map((it) => (
                                <li key={it.label}>
                                  <MenuLink
                                    item={it}
                                    onNavigate={() => setMegaOpen(false)}
                                    className="inline-block text-[13px] font-light text-foreground/75 transition-colors hover:font-medium hover:text-primary"
                                  />
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.href}
                  href={linkFor(item.href)}
                  onClick={item.href === "/" && pathname === "/" ? scrollToTop : undefined}
                  className="relative py-1 text-[12.5px] font-medium tracking-[0.06em] text-foreground/80 transition-colors hover:text-primary"
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-primary ${
                      isActive(item.href) ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              ),
            )}
          </nav>

          <div className="flex items-center gap-1">
            <div className="hidden items-center gap-1 sm:flex">
              <IconButton label="Search">
                <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </IconButton>
              <IconButton label="Enquiry" href="/contact">
                <MessageSquare className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </IconButton>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              className="p-2.5 text-foreground/80 hover:text-foreground lg:hidden"
            >
              {open ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Overlay: absolutely positioned under the header so the page below never shifts. */}
        {(
          <div
            aria-hidden={!open}
            className={`absolute inset-x-0 top-full max-h-[calc(100vh-100%)] overflow-y-auto border-t border-border bg-background shadow-[0_18px_30px_-20px_rgba(8,43,76,0.45)] transition-all duration-300 lg:hidden ${
              open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
            }`}
          >
            <nav className="mx-auto flex max-w-[1280px] flex-col px-6 py-2">
              {NAV.map((item) =>
                item.href === "#products" ? (
                  <div key={item.href} className="border-b border-border/60">
                    <button
                      type="button"
                      aria-expanded={mobileProducts}
                      onClick={() => setMobileProducts((v) => !v)}
                      className="flex w-full items-center justify-between py-3.5 text-[13px] font-medium tracking-[0.06em] text-foreground/85"
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${mobileProducts ? "rotate-180" : ""}`}
                        strokeWidth={1.5}
                      />
                    </button>
                    {mobileProducts && (
                      <div className="space-y-4 pb-4 pl-3">
                        {PRODUCT_MENU.map((group) => (
                          <div key={group.title}>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                              {group.title}
                            </p>
                            <ul className="mt-2 space-y-2 pl-1">
                              {group.items.map((it) => (
                                <li key={it.label}>
                                  <MenuLink
                                    item={it}
                                    onNavigate={() => setOpen(false)}
                                    className="text-[13px] font-light text-foreground/75"
                                  />
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    key={item.href}
                    href={linkFor(item.href)}
                    onClick={item.href === "/" && pathname === "/" ? scrollToTop : () => setOpen(false)}
                    className="border-b border-border/60 py-3.5 text-[13px] font-medium tracking-[0.06em] text-foreground/85 last:border-0"
                  >
                    {item.label}
                  </a>
                ),
              )}
              <div className="flex items-center gap-5 py-4 sm:hidden">
                <Search className="h-[18px] w-[18px] text-primary" strokeWidth={1.5} />
                <MessageSquare className="h-[18px] w-[18px] text-primary" strokeWidth={1.5} />
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

function IconButton({
  children,
  label,
  href,
}: {
  children: React.ReactNode;
  label: string;
  href?: string;
}) {
  const cls =
    "inline-flex h-9 w-9 items-center justify-center text-foreground/70 hover:text-foreground";
  if (href)
    return (
      <a href={href} aria-label={label} className={cls}>
        {children}
      </a>
    );
  return (
    <button type="button" aria-label={label} className={cls}>
      {children}
    </button>
  );
}

/** Every menu item opens its own category page. */
function MenuLink({
  item,
  onNavigate,
  className,
}: {
  item: MenuItem;
  onNavigate: () => void;
  className: string;
}) {
  return (
    <Link to={`/${item.slug}`} onClick={onNavigate} className={className}>
      {item.label}
    </Link>
  );
}
