import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Moon, Sun, Waves } from "lucide-react";
import zionLogo from "@/assets/zion-logo.png";
import { useTheme, type Theme } from "@/hooks/useTheme";
import { gsap } from "@/lib/gsap";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/portfolio", label: "Portfolio" },
  { path: "/contact", label: "Contact" },
];

const themes: { value: Theme; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "blue", label: "Blue", Icon: Waves },
];

const isActive = (pathname: string, path: string) =>
  path === "/" ? pathname === "/" : pathname.startsWith(path);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const linksRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 320);
        lastY = y;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setHidden(false);
  }, [location.pathname]);

  const measure = useCallback(() => {
    const wrap = linksRef.current;
    if (!wrap) return;
    const target =
      (hovered && wrap.querySelector<HTMLElement>(`[data-path="${hovered}"]`)) ||
      wrap.querySelector<HTMLElement>("[data-active='true']");
    if (!target) {
      setIndicator((s) => ({ ...s, visible: false }));
      return;
    }
    setIndicator({ left: target.offsetLeft, width: target.offsetWidth, visible: true });
  }, [hovered]);

  useLayoutEffect(() => {
    measure();
  }, [measure, location.pathname]);

  useEffect(() => {
    document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menuOpen || !menu) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) return;
      gsap.from("[data-menu-link]", { yPercent: 120, duration: 0.8, ease: "power4.out", stagger: 0.07 });
      gsap.from("[data-menu-fade]", { autoAlpha: 0, y: 16, duration: 0.6, delay: 0.3, stagger: 0.06 });
    }, menu);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      ctx.revert();
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const cycleTheme = () => {
    const i = themes.findIndex((t) => t.value === theme);
    setTheme(themes[(i + 1) % themes.length].value);
  };
  const CurrentIcon = themes.find((t) => t.value === theme)?.Icon ?? Moon;

  return (
    <>
      <div
        ref={progressRef}
        className="fixed left-0 right-0 top-0 z-[101] h-0.5 origin-left bg-accent"
        style={{ transform: "scaleX(0)" }}
        aria-hidden="true"
      />

      <header
        className={`fixed inset-x-0 top-0 z-[100] flex justify-center px-3 pt-3 transition-transform duration-500 ease-out md:pt-4 ${
          hidden && !menuOpen ? "-translate-y-[120%]" : "translate-y-0"
        }`}
      >
        <nav
          aria-label="Main"
          className={`flex h-14 w-full max-w-5xl items-center justify-between gap-3 rounded-full border pl-2 pr-2 transition-all duration-500 ${
            scrolled || menuOpen
              ? "border-border bg-background/75 shadow-[0_10px_40px_-12px_hsl(var(--background))] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <Link to="/" className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3" aria-label="Daniel Adeogun, home">
            <span className="relative">
              <img src={zionLogo} alt="" className="h-9 w-9 rounded-full border border-border object-cover transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105" />
              <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3 items-center justify-center rounded-full bg-background">
                <span className="status-dot !h-2 !w-2" />
              </span>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-tight text-foreground">Daniel Adeogun</span>
              <span className="mt-1 hidden font-exo text-[9px] uppercase tracking-[0.2em] text-muted-foreground sm:block">
                Zion Robotics
              </span>
            </span>
          </Link>

          <div
            ref={linksRef}
            className="relative hidden items-center md:flex"
            onMouseLeave={() => setHovered(null)}
          >
            <span
              aria-hidden="true"
              className="absolute top-1/2 h-9 -translate-y-1/2 rounded-full bg-primary/15 ring-1 ring-primary/30 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ left: indicator.left, width: indicator.width, opacity: indicator.visible ? 1 : 0 }}
            />
            {navLinks.map((l) => {
              const active = isActive(location.pathname, l.path);
              return (
                <Link
                  key={l.path}
                  to={l.path}
                  data-path={l.path}
                  data-active={active}
                  aria-current={active ? "page" : undefined}
                  onMouseEnter={() => setHovered(l.path)}
                  onFocus={() => setHovered(l.path)}
                  onBlur={() => setHovered(null)}
                  className={`relative z-10 rounded-full px-4 py-2 font-body text-sm transition-colors ${
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <div className="hidden items-center rounded-full border border-border p-0.5 md:flex" role="radiogroup" aria-label="Theme">
              {themes.map(({ value, label, Icon }) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={theme === value}
                  aria-label={`${label} theme`}
                  onClick={() => setTheme(value)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                    theme === value ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ))}
            </div>

            <Link
              to="/contact"
              className="hidden items-center gap-1 rounded-full bg-primary px-4 py-2.5 font-body text-sm font-semibold text-primary-foreground btn-sheen transition-transform hover:-translate-y-0.5 lg:inline-flex"
            >
              {"Let's talk"}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={cycleTheme}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
              aria-label={`Switch theme, current ${theme}`}
            >
              <CurrentIcon className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full bg-foreground md:hidden"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className={`block h-0.5 w-4 bg-background transition-transform duration-300 ${menuOpen ? "translate-y-1 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-4 bg-background transition-transform duration-300 ${menuOpen ? "-translate-y-1 -rotate-45" : ""}`} />
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div
          ref={menuRef}
          id="mobile-menu"
          className="fixed inset-0 z-[99] flex flex-col justify-between bg-background px-6 pb-10 pt-28 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((l, i) => {
              const active = isActive(location.pathname, l.path);
              return (
                <li key={l.path} className="overflow-hidden">
                  <Link
                    data-menu-link
                    to={l.path}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-baseline gap-4 py-1 font-display text-5xl font-extrabold uppercase tracking-tight ${
                      active ? "text-primary" : "text-foreground"
                    }`}
                  >
                    <span className="font-exo text-xs font-normal text-muted-foreground">0{i + 1}</span>
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-col gap-6">
            <div data-menu-fade className="flex gap-2">
              {themes.map(({ value, label, Icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setTheme(value)}
                  aria-pressed={theme === value}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-full border py-2.5 font-body text-sm ${
                    theme === value ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
            <a
              data-menu-fade
              href="mailto:adeogunjosephdaniel@gmail.com"
              className="flex items-center justify-between rounded-2xl bg-primary px-5 py-4 font-body text-sm font-semibold text-primary-foreground"
            >
              adeogunjosephdaniel@gmail.com
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
