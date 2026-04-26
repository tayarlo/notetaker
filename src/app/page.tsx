import {
  NotebookPen,
  ArrowRight,
  Check,
  Feather,
  Link2,
  UsersRound,
  ShieldCheck,
  X,
  Globe,
  Rss,
  FileText,
  ChevronRight,
  ChevronDown,
  Search,
  Plus,
  Sparkles,
  Headphones,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

function Button({
  variant = "primary",
  size = "default",
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "default" | "sm" | "lg";
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary: "bg-ink-primary text-canvas hover:bg-ink-secondary",
    secondary:
      "bg-canvas text-ink-primary border border-border hover:bg-hover-surface",
    ghost: "text-ink-secondary hover:text-ink-primary hover:bg-hover-surface",
  };

  const sizes = {
    sm: "h-9 px-4 rounded-md text-sm",
    default: "h-11 px-6 rounded-md text-sm",
    lg: "h-12 px-6 rounded-md text-[15px]",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

function Logo({ size = "default" }: { size?: "default" | "large" }) {
  const iconSize = size === "default" ? 18 : 24;
  const containerSize = size === "default" ? 32 : 40;
  const textSize = size === "default" ? "text-lg" : "text-xl";

  return (
    <div className="flex items-center gap-2">
      <div
        className="w-8 h-8 bg-ink-primary rounded-md flex items-center justify-center"
        style={{ width: containerSize, height: containerSize }}
      >
        <NotebookPen
          size={iconSize}
          className="text-canvas"
          strokeWidth={2}
        />
      </div>
      <span className={cn("font-semibold text-ink-primary", textSize)}>
        Pagewise
      </span>
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-canvas border-b border-border">
      <nav className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
        <Link href="/">
          <Logo />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#"
            className="text-sm text-ink-secondary hover:text-ink-primary transition-colors"
          >
            Product
          </Link>
          <Link
            href="#"
            className="text-sm text-ink-secondary hover:text-ink-primary transition-colors"
          >
            Templates
          </Link>
          <Link
            href="#"
            className="text-sm text-ink-secondary hover:text-ink-primary transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="#"
            className="text-sm text-ink-secondary hover:text-ink-primary transition-colors"
          >
            Changelog
          </Link>
          <Link
            href="#"
            className="text-sm text-ink-secondary hover:text-ink-primary transition-colors"
          >
            Docs
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium text-ink-primary hover:text-ink-secondary transition-colors"
          >
            Sign in
          </Link>
          <Button size="sm">
            Get started
            <ArrowRight size={14} className="ml-1" />
          </Button>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="pt-24 pb-16 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface border border-border rounded-full mb-8">
          <span className="w-1.5 h-1.5 bg-accent rounded-full" />
          <span className="text-sm font-medium text-ink-primary">
            New — Realtime presence is here
          </span>
          <ArrowRight
            size={14}
            className="text-ink-secondary"
            strokeWidth={2}
          />
        </div>

        <h1 className="text-6xl font-bold text-ink-primary leading-[1.05] tracking-tight mb-6">
          The calm home for the things you think.
        </h1>

        <p className="text-xl text-ink-secondary max-w-2xl mx-auto leading-relaxed mb-10">
          Pagewise is a quiet place to write, plan, and connect ideas — without
          the chrome and clutter of every other tool.
        </p>

        <div className="flex items-center justify-center gap-3 mb-6">
          <Button size="lg" className="text-[15px]">
            Start writing for free
          </Button>
          <Button variant="secondary" size="lg" className="text-[15px]">
            <Headphones size={16} className="mr-2" />
            Watch the 2-min tour
          </Button>
        </div>

        <p className="text-sm text-ink-tertiary">
          Free for individuals. No credit card required.
        </p>
      </div>
    </section>
  );
}

function HeroPreview() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-canvas rounded-xl border border-border shadow-lg overflow-hidden">
          <div className="h-10 bg-surface border-b border-border flex items-center px-4 gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E55D5D]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E5C84D]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#5DC57A]" />
            <div className="flex-1 flex justify-center">
              <span className="text-xs text-ink-tertiary">
                app.pagewise.com / project-roadmap-q2-2026
              </span>
            </div>
          </div>

          <div className="flex h-[500px]">
            <aside className="w-56 bg-surface border-r border-border p-3 flex flex-col gap-1">
              <div className="flex items-center gap-2 px-2 py-1.5 rounded">
                <div className="w-5 h-5 bg-ink-primary rounded flex items-center justify-center">
                  <span className="text-[10px] text-canvas font-semibold">E</span>
                </div>
                <span className="text-sm font-medium text-ink-primary">
                  Edmund&apos;s Workspace
                </span>
              </div>

              <div className="h-2" />

              <div className="flex items-center gap-2 px-2 py-1.5 rounded bg-hover-surface">
                <Search size={14} className="text-ink-secondary" />
                <span className="text-sm text-ink-secondary">Search</span>
              </div>

              <div className="px-2 py-1">
                <span className="text-[10px] font-medium text-ink-tertiary tracking-wide">
                  PRIVATE
                </span>
              </div>

              <div className="flex items-center gap-1.5 px-2 py-1 rounded">
                <ChevronRight size={12} className="text-ink-tertiary" />
                <FileText size={14} className="text-ink-secondary" />
                <span className="text-sm text-ink-primary">Getting Started</span>
              </div>

              <div
                className="flex items-center gap-1.5 px-2 py-1 rounded bg-hover-surface border-l-[3px] border-accent"
                style={{ borderLeftColor: "#2383E2" }}
              >
                <ChevronDown size={12} className="text-ink-secondary" />
                <FileText size={14} className="text-ink-primary" />
                <span className="text-sm font-medium text-ink-primary">
                  Project Roadmap Q2
                </span>
              </div>

              <div className="flex items-center gap-1.5 pl-10 py-1 rounded">
                <FileText size={14} className="text-ink-secondary" />
                <span className="text-sm text-ink-secondary">Q2 Goals & OKRs</span>
              </div>

              <div className="flex items-center gap-1.5 pl-10 py-1 rounded">
                <FileText size={14} className="text-ink-secondary" />
                <span className="text-sm text-ink-secondary">Sprint Planning</span>
              </div>

              <div className="flex items-center gap-1.5 px-2 py-1 rounded">
                <ChevronRight size={12} className="text-ink-tertiary" />
                <FileText size={14} className="text-ink-secondary" />
                <span className="text-sm text-ink-primary">Meeting Notes</span>
              </div>

              <div className="flex items-center gap-1.5 px-2 py-1 rounded">
                <ChevronRight size={12} className="text-ink-tertiary" />
                <FileText size={14} className="text-ink-secondary" />
                <span className="text-sm text-ink-primary">Daily Journal</span>
              </div>

              <div className="mt-auto flex items-center gap-1.5 px-2 py-1 rounded">
                <Plus size={14} className="text-ink-tertiary" />
                <span className="text-sm text-ink-tertiary">Add a page</span>
              </div>
            </aside>

            <main className="flex-1 p-10 overflow-hidden">
              <div className="max-w-2xl">
                <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center mb-4">
                  <FileText size={28} className="text-ink-primary" />
                </div>

                <h1 className="text-3xl font-bold text-ink-primary tracking-tight mb-4">
                  Project Roadmap Q2 2026
                </h1>

                <div className="flex items-center gap-3 text-sm text-ink-secondary mb-6">
                  <div className="w-4 h-4 bg-accent rounded-full flex items-center justify-center">
                    <span className="text-[9px] text-canvas font-semibold">E</span>
                  </div>
                  <span>Edmund Hee</span>
                  <span className="text-ink-tertiary">·</span>
                  <span>Edited 2 minutes ago</span>
                </div>

                <div className="bg-surface rounded-lg p-4 flex gap-3 mb-6">
                  <Sparkles size={18} className="text-accent mt-0.5" />
                  <p className="text-sm text-ink-primary">
                    Tip — type / to insert any block. Drag the handle to rearrange.
                  </p>
                </div>

                <h2 className="text-xl font-semibold text-ink-primary mb-2">
                  Themes for the quarter
                </h2>
                <p className="text-sm text-ink-primary leading-relaxed">
                  We are organizing work around three themes that align with the
                  company-wide objectives. Anything not covered should be parked on
                  the backlog.
                </p>
              </div>
            </main>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustedBy() {
  const brands = [
    "Northwind",
    "Lumen",
    "Forge & Foam",
    "Cartograph",
    "Quietly",
    "Halflight",
  ];

  return (
    <section className="py-12 px-6 border-y border-border">
      <div className="max-w-5xl mx-auto">
        <p className="text-center text-sm font-medium text-ink-tertiary tracking-wide mb-8">
          Trusted by writers and teams at
        </p>
        <div className="flex flex-wrap items-center justify-center gap-16">
          {brands.map((brand) => (
            <span
              key={brand}
              className="text-xl font-semibold text-ink-tertiary tracking-tight"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      icon: Feather,
      title: "Built for writing",
      description:
        "A focused editor with slash commands, blocks, and hotkeys that fade away. Inter at 16px on a generous measure.",
    },
    {
      icon: Link2,
      title: "Linked, not lost",
      description:
        "Pages reference pages. Backlinks, mentions, and breadcrumbs make it natural to find what you wrote three months ago.",
      accent: true,
    },
    {
      icon: UsersRound,
      title: "Quiet collaboration",
      description:
        "Realtime presence, inline comments, and clear page roles. Bring teammates in without the noise of a chat app.",
    },
    {
      icon: ShieldCheck,
      title: "Yours, end-to-end",
      description:
        "Encrypted at rest, exportable as Markdown, and never used to train anyone's model. Your pages are your pages.",
    },
  ];

  return (
    <section className="py-24 px-6 bg-surface">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-accent tracking-widest uppercase">
            What you get
          </span>
          <h2 className="text-4xl font-bold text-ink-primary tracking-tight mt-4 mb-4">
            A workspace that gets out of the way.
          </h2>
          <p className="text-lg text-ink-secondary max-w-2xl mx-auto leading-relaxed">
            Pagewise pairs editorial typography with thoughtful structure — so
            writing feels like writing, and your pages stay easy to find a year
            from now.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-canvas rounded-xl border border-border p-8"
            >
              <div
                className={cn(
                  "w-11 h-11 rounded-lg flex items-center justify-center mb-5",
                  feature.accent ? "bg-accent" : "bg-ink-primary"
                )}
              >
                <feature.icon size={22} className="text-canvas" />
              </div>
              <h3 className="text-lg font-semibold text-ink-primary mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1">
          <span className="text-xs font-semibold text-accent tracking-widest uppercase">
            Write
          </span>
          <h2 className="text-4xl font-bold text-ink-primary tracking-tight mt-4 mb-6">
            Slash command, then write.
          </h2>
          <p className="text-base text-ink-secondary leading-relaxed mb-8">
            Type / and pick any block — heading, list, code, quote, callout. Drag
            the handle to rearrange. Press Tab to indent. Hotkeys for the things
            you reach for, never for the things you don&apos;t.
          </p>

          <div className="flex flex-col gap-3">
            {[
              "Markdown shortcuts that feel native",
              "Inline code, math, and embeds",
              "Sticky page covers and cover icons",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <Check size={18} className="text-accent" />
                <span className="text-sm text-ink-primary">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 bg-canvas rounded-xl border border-border shadow-lg overflow-hidden">
          <div className="p-8">
            <h3 className="text-2xl font-bold text-ink-primary tracking-tight">
              Reading List
            </h3>
            <div className="h-4" />
            <p className="text-sm text-ink-tertiary">Type</p>
            <div className="inline-block bg-selection px-1.5 py-0.5 rounded text-sm text-accent font-medium">
              /head
            </div>

            <div className="mt-4 bg-canvas border border-border rounded-lg shadow-md p-4">
              <p className="text-[11px] font-semibold text-ink-tertiary tracking-wide mb-2 px-2">
                BASIC BLOCKS
              </p>

              <div className="bg-hover-surface rounded-md p-2 mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-canvas border border-border rounded flex items-center justify-center">
                    <span className="text-xs">H1</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink-primary">Heading 1</p>
                    <p className="text-[11px] text-ink-tertiary">Big section heading</p>
                  </div>
                </div>
              </div>

              <div className="p-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-surface rounded flex items-center justify-center">
                    <span className="text-xs text-ink-secondary">H2</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink-primary">Heading 2</p>
                    <p className="text-[11px] text-ink-tertiary">Medium subsection</p>
                  </div>
                </div>
              </div>

              <div className="p-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-surface rounded flex items-center justify-center">
                    <span className="text-xs text-ink-secondary">H3</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink-primary">Heading 3</p>
                    <p className="text-[11px] text-ink-tertiary">Smaller subsection</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="py-24 px-6 bg-surface">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-accent tracking-widest uppercase">
            Pricing
          </span>
          <h2 className="text-4xl font-bold text-ink-primary tracking-tight mt-4 mb-4">
            Two plans, no surprises.
          </h2>
          <p className="text-lg text-ink-secondary max-w-xl mx-auto leading-relaxed">
            Start free for personal pages. Upgrade when your team needs realtime
            collaboration and admin controls.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto">
          <div className="bg-canvas rounded-2xl border border-border p-8">
            <p className="text-sm font-semibold text-ink-secondary tracking-wide uppercase mb-4">
              Personal
            </p>
            <div className="flex items-baseline gap-1.5 mb-2">
              <span className="text-5xl font-bold text-ink-primary">$0</span>
              <span className="text-sm text-ink-tertiary">forever</span>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed mb-6">
              For one writer with infinite pages and a calm corner of the
              internet.
            </p>

            <Button variant="secondary" className="w-full mb-6">
              Start writing
            </Button>

            <div className="border-t border-border pt-6">
              <div className="flex flex-col gap-3">
                {[
                  "Unlimited pages and blocks",
                  "Sync across web, mac, and iOS",
                  "Markdown import and export",
                  "Up to 3 guests per page",
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <Check size={16} className="text-accent" />
                    <span className="text-sm text-ink-primary">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-ink-primary rounded-2xl p-8 relative">
            <div className="absolute -top-3 right-8 bg-accent text-canvas text-[11px] font-semibold px-3 py-1 rounded-full">
              Most popular
            </div>

            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-semibold text-canvas tracking-wide uppercase">
                Team
              </p>
            </div>

            <div className="flex items-baseline gap-1.5 mb-2">
              <span className="text-5xl font-bold text-canvas">$8</span>
              <span className="text-sm text-white/60">per editor / month</span>
            </div>
            <p className="text-sm text-white/80 leading-relaxed mb-6">
              For teams writing together — realtime presence, comments, and admin
              controls included.
            </p>

            <div className="bg-canvas rounded-md h-11 flex items-center justify-center mb-6">
              <span className="text-sm font-medium text-ink-primary">
                Start a 14-day trial
              </span>
            </div>

            <div className="border-t border-white/10 pt-6">
              <div className="flex flex-col gap-3">
                {[
                  "Everything in Personal",
                  "Realtime presence and comments",
                  "Permissions and admin controls",
                  "SAML SSO and audit log",
                  "Priority support, weekday hours",
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <Check size={16} className="text-accent" />
                    <span className="text-sm text-canvas">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-ink-primary rounded-3xl p-16 text-center">
          <h2 className="text-4xl font-bold text-canvas tracking-tight mb-6">
            Begin a quieter way to write.
          </h2>
          <p className="text-lg text-white/70 max-w-xl mx-auto leading-relaxed mb-10">
            Open a fresh page in fewer than ten seconds. No credit card. No
            onboarding tour.
          </p>

          <div className="flex items-center justify-center gap-3">
            <Button className="bg-canvas text-ink-primary hover:bg-hover-surface">
              Get started — it&apos;s free
            </Button>
            <Button
              variant="ghost"
              className="text-canvas border border-white/20 hover:bg-white/10"
            >
              Talk to sales
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const footerColumns = [
    {
      title: "Product",
      links: ["Features", "Templates", "Changelog", "Roadmap"],
    },
    {
      title: "Company",
      links: ["About", "Manifesto", "Careers", "Press kit"],
    },
    {
      title: "Resources",
      links: ["Docs", "Help center", "Community", "Status"],
    },
    {
      title: "Legal",
      links: ["Privacy", "Terms", "Security", "DPA"],
    },
  ];

  return (
    <footer className="border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-12">
          <div className="max-w-xs">
            <Logo />
            <p className="text-sm text-ink-secondary leading-relaxed mt-4 mb-6">
              A calmer place to write, plan, and connect ideas. Made on a quiet
              street in 2026.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-8 h-8 border border-border rounded-md flex items-center justify-center hover:bg-hover-surface transition-colors"
              >
                <X size={14} className="text-ink-secondary" />
              </a>
              <a
                href="#"
                className="w-8 h-8 border border-border rounded-md flex items-center justify-center hover:bg-hover-surface transition-colors"
              >
                <Globe size={14} className="text-ink-secondary" />
              </a>
              <a
                href="#"
                className="w-8 h-8 border border-border rounded-md flex items-center justify-center hover:bg-hover-surface transition-colors"
              >
                <Rss size={14} className="text-ink-secondary" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-16">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <p className="text-sm font-semibold text-ink-primary mb-3">
                  {column.title}
                </p>
                <ul className="flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-ink-secondary hover:text-ink-primary transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-6 flex items-center justify-between">
          <p className="text-sm text-ink-tertiary">
            © 2026 Pagewise Studio. Crafted in Inter.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-sm text-ink-tertiary">All systems normal</span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#5DC57A] rounded-full" />
              <span className="text-sm font-medium text-ink-secondary">
                Operational
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-canvas">
      <Nav />
      <Hero />
      <HeroPreview />
      <TrustedBy />
      <Features />
      <Showcase />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}