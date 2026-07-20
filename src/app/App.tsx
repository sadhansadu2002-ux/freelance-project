import { useState, useEffect, useCallback } from "react";
import {
  Star, Search, Menu, X, Moon, Sun, ChevronRight, CheckCircle,
  Users, Briefcase, Calendar, ArrowRight, LogIn, UserPlus,
  Home as HomeIcon, Settings, LogOut, Bell, Edit3, Trash2, Plus, Eye,
  TrendingUp, Phone, Mail, MapPin, Upload, ChevronDown,
  Zap, Code2, Palette, PenLine, Megaphone, Video, Database,
  BookOpen, Shield, Award, BarChart2, Clock, Layers,
  ArrowUpRight, AlertCircle,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area,
} from "recharts";
import * as api from './api';

type Page =
  | "home" | "about" | "services" | "contact"
  | "login" | "register" | "dashboard" | "admin"
  | "manage-services" | "manage-users" | "add-service" | "profile";

const chartData = [
  { name: "Jan", bookings: 24, users: 18 },
  { name: "Feb", bookings: 38, users: 27 },
  { name: "Mar", bookings: 31, users: 22 },
  { name: "Apr", bookings: 52, users: 41 },
  { name: "May", bookings: 47, users: 35 },
  { name: "Jun", bookings: 68, users: 53 },
];

const categories = [
  { id: "All", label: "All", icon: Layers },
  { id: "Design", label: "Design", icon: Palette },
  { id: "Development", label: "Development", icon: Code2 },
  { id: "Writing", label: "Writing", icon: PenLine },
  { id: "Marketing", label: "Marketing", icon: Megaphone },
  { id: "Video", label: "Video", icon: Video },
  { id: "Admin", label: "Admin", icon: Database },
];

const cardShadow = "shadow-[0_1px_3px_rgba(0,0,0,0.06),0_4px_16px_rgba(0,0,0,0.04)]";
const cardHover = "hover:shadow-[0_4px_12px_rgba(0,0,0,0.08),0_12px_32px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-200";
const modalShadow = "shadow-[0_8px_32px_rgba(0,0,0,0.12),0_24px_64px_rgba(0,0,0,0.08)]";

function Navbar({ page, onNavigate, user, onLogout, dark, onToggleDark }: {
  page: Page; onNavigate: (p: Page) => void; user: api.User | null;
  onLogout: () => void; dark: boolean; onToggleDark: () => void;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const link = (p: Page, label: string) => (
    <button onClick={() => { onNavigate(p); close(); }}
      className={`text-sm font-medium transition-colors ${page === p ? "text-white" : "text-white/70 hover:text-white"}`}>
      {label}
    </button>
  );

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=200&fit=crop&auto=format')" }}>
      <div className="absolute inset-0 bg-[#0A0F1E]/90" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 relative">
        <button onClick={() => onNavigate("home")} className="flex items-center gap-2 font-bold text-xl text-white">
          <Zap className="h-6 w-6 text-[#1A73E8]" /> FreelanceHub
        </button>
        <div className="hidden md:flex items-center gap-6">
          {link("home", "Home")}
          {link("about", "About")}
          {link("services", "Services")}
          {link("contact", "Contact")}
        </div>
        <div className="hidden md:flex items-center gap-3">
          <button onClick={onToggleDark} className="rounded-lg p-2 text-white/70 hover:text-white hover:bg-white/10 transition-colors">
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-white/70">{user.fullname}</span>
              {user.role === "admin" && (
                <button onClick={() => onNavigate("admin")}
                  className="rounded-lg px-3 py-1.5 text-xs font-medium bg-[#1A73E8]/20 text-[#1A73E8] hover:bg-[#1A73E8]/30 transition-colors">
                  Admin
                </button>
              )}
              <button onClick={() => onNavigate("dashboard")}
                className="rounded-lg px-3 py-1.5 text-xs font-medium bg-[#1A73E8] text-white hover:bg-[#1565D8] transition-colors">
                Dashboard
              </button>
              <button onClick={onLogout} className="rounded-lg p-2 text-white/70 hover:text-white hover:bg-white/10 transition-colors">
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <>
              <button onClick={() => onNavigate("login")}
                className="rounded-lg px-4 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-colors">
                Log in
              </button>
              <button onClick={() => onNavigate("register")}
                className="rounded-lg px-4 py-2 text-sm font-medium bg-[#1A73E8] text-white hover:bg-[#1565D8] transition-colors">
                Sign up
              </button>
            </>
          )}
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden rounded-lg p-2 text-white/70 hover:text-white hover:bg-white/10">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#0A0F1E] px-4 py-4 flex flex-col gap-3 relative">
          {link("home", "Home")}
          {link("about", "About")}
          {link("services", "Services")}
          {link("contact", "Contact")}
          {user ? (
            <>
              <hr className="border-t border-white/10" />
              <span className="text-sm text-white/70">Hi, {user.fullname}</span>
              <button onClick={() => { onNavigate("dashboard"); close(); }}
                className="text-sm font-medium text-left text-white/70 hover:text-white">Dashboard</button>
              {user.role === "admin" && (
                <button onClick={() => { onNavigate("admin"); close(); }}
                  className="text-sm font-medium text-left text-white/70 hover:text-white">Admin Panel</button>
              )}
              <button onClick={() => { onLogout(); close(); }}
                className="text-sm font-medium text-left text-red-400 hover:text-red-300">Log out</button>
            </>
          ) : (
            <>
              <hr className="border-t border-white/10" />
              <button onClick={() => { onNavigate("login"); close(); }}
                className="text-sm font-medium text-left text-white/70 hover:text-white">Log in</button>
              <button onClick={() => { onNavigate("register"); close(); }}
                className="text-sm font-medium text-left text-white/70 hover:text-white">Sign up</button>
            </>
          )}
          <button onClick={onToggleDark} className="flex items-center gap-2 text-sm text-white/70 hover:text-white">
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {dark ? "Light mode" : "Dark mode"}
          </button>
        </div>
      )}
    </nav>
  );
}

function HomePage({ onNavigate }: { onNavigate: (p: Page) => void }) {
  const [featured, setFeatured] = useState<api.Service[]>([]);

  useEffect(() => {
    api.getServices().then(res => setFeatured(res.services.slice(0, 6))).catch(() => {});
  }, []);

  const categoryImages: Record<string, string[]> = {
    Design: [
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=480&h=280&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=480&h=280&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=480&h=280&fit=crop&auto=format",
    ],
    Development: [
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=480&h=280&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=480&h=280&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=480&h=280&fit=crop&auto=format",
    ],
    Writing: [
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=480&h=280&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=480&h=280&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=480&h=280&fit=crop&auto=format",
    ],
    Marketing: [
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=480&h=280&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1557838923-2985c318be48?w=480&h=280&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=480&h=280&fit=crop&auto=format",
    ],
    Video: [
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=480&h=280&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=480&h=280&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=480&h=280&fit=crop&auto=format",
    ],
    Admin: [
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=480&h=280&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=480&h=280&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=480&h=280&fit=crop&auto=format",
    ],
  };

  function serviceImage(svc: typeof featured[0]): string {
    if (svc.image && (svc.image.startsWith("http") || svc.image.startsWith("data:"))) return svc.image;
    const imgs = categoryImages[svc.category] || categoryImages["Development"];
    const idx = svc.service_id % imgs.length;
    return imgs[idx];
  }

  return (
    <main>
      <section className="relative overflow-hidden border-b bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=800&fit=crop&auto=format')" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/70" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border bg-white/10 backdrop-blur-sm px-4 py-1.5 text-sm text-white/90 mb-6">
              <Award className="h-4 w-4 text-primary" /> Trusted by 10,000+ freelancers
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Find the Perfect{" "}
              <span className="text-[#1A73E8]">Freelancer</span> for Your Project
            </h1>
            <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto">
              Connect with top-rated freelancers across design, development, writing, and more.
              Start your project today and bring your ideas to life.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <button onClick={() => onNavigate("services")}
                className="rounded-lg bg-[#1A73E8] px-6 py-3 text-sm font-medium text-white hover:bg-[#1565D8] transition-colors">
                Browse Services
              </button>
              <button onClick={() => onNavigate("register")}
                className="rounded-lg border border-white/30 bg-white/10 backdrop-blur-sm px-6 py-3 text-sm font-medium text-white hover:bg-white/20 transition-colors">
                Join as Freelancer
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { icon: Briefcase, value: "12K+", label: "Projects Done" },
              { icon: Users, value: "50K+", label: "Freelancers" },
              { icon: Star, value: "4.9", label: "Avg Rating" },
              { icon: Clock, value: "24/7", label: "Support" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <s.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-bold">{s.value}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold">Featured Services</h2>
            <p className="mt-2 text-muted-foreground">Top-rated services from our best freelancers</p>
          </div>
          {featured.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">Loading featured services...</div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((s) => (
                <div key={s.service_id} className={`rounded-xl border bg-card ${cardShadow} ${cardHover}`}>
                  <div className="aspect-video w-full overflow-hidden rounded-t-xl bg-muted">
                    <img src={serviceImage(s)} alt={s.service_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">{s.category}</span>
                      <span className="text-xs text-muted-foreground">{s.freelancer_name}</span>
                    </div>
                    <h3 className="font-semibold">{s.service_name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{s.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">LKR {parseFloat(s.price).toLocaleString()}</span>
                      <button onClick={() => onNavigate("services")}
                        className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="border-t py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold">What Our Users Say</h2>
          <p className="mt-2 text-muted-foreground mb-10">Hear from freelancers and clients on our platform</p>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { name: "Sarah Johnson", role: "Client", text: "Found an amazing developer in 24 hours. The quality of work exceeded my expectations!" },
              { name: "Marcus Chen", role: "Freelancer", text: "This platform helped me grow my freelance business. Highly recommended!" },
              { name: "Emily Rodriguez", role: "Client", text: "Professional freelancers, smooth process, great results every time." },
            ].map((t, i) => (
              <div key={i} className={`rounded-xl border bg-card p-6 ${cardShadow}`}>
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-primary text-primary" />)}
                </div>
                <p className="text-sm text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-medium">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-primary p-10 text-center text-primary-foreground">
            <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
            <p className="mt-2 text-primary-foreground/80">Join thousands of freelancers and clients on FreelanceHub</p>
            <div className="mt-6 flex items-center justify-center gap-4">
              <button onClick={() => onNavigate("register")}
                className="rounded-lg bg-background px-6 py-3 text-sm font-medium text-foreground hover:bg-background/90 transition-colors">
                Get Started Free
              </button>
              <button onClick={() => onNavigate("contact")}
                className="rounded-lg border border-primary-foreground/30 px-6 py-3 text-sm font-medium hover:bg-primary-foreground/10 transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function AboutPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-20" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=500&fit=crop&auto=format')" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0F1E]/90 via-[#0A0F1E]/70 to-[#0A0F1E]/80" />
        <div className="relative mx-auto max-w-3xl text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">About FreelanceHub</h1>
          <p className="mt-4 text-lg text-white/80">Connecting talented freelancers with amazing clients worldwide</p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid gap-8 md:grid-cols-2 mb-16">
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            We believe in the power of independent talent. Our platform makes it easy for businesses to find
            and hire skilled freelancers, while providing freelancers with the tools they need to grow their
            careers and build successful businesses.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Values</h2>
          <p className="text-muted-foreground leading-relaxed">
            Quality, transparency, and trust are at the core of everything we do. We're committed to creating
            a platform that fairly rewards talent and delivers exceptional results for clients.
          </p>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        {[
          { icon: Shield, title: "Secure Payments", text: "Your payments are protected with our secure escrow system" },
          { icon: Users, title: "Vetted Talent", text: "Every freelancer is reviewed to ensure top-quality work" },
          { icon: Award, title: "Quality Guarantee", text: "We stand behind the work delivered on our platform" },
        ].map((v, i) => (
          <div key={i} className={`rounded-xl border bg-card p-6 text-center ${cardShadow}`}>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <v.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">{v.title}</h3>
            <p className="text-sm text-muted-foreground">{v.text}</p>
          </div>
        ))}
      </div>
      </div>
    </main>
  );
}

function ServicesPage({ onNavigate }: { onNavigate: (p: Page) => void }) {
  const [services, setServices] = useState<api.Service[]>([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchServices = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getServices(category, search);
      setServices(res.services);
    } catch {
      setServices([]);
    } finally {
      setLoading(false);
    }
  }, [category, search]);

  useEffect(() => { fetchServices(); }, [fetchServices]);

  function catImageUrl(svc: api.Service): string {
    if (svc.image && (svc.image.startsWith("http") || svc.image.startsWith("data:"))) return svc.image;
    const imgs: Record<string, string[]> = {
      Design: [
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=480&h=280&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=480&h=280&fit=crop&auto=format",
      ],
      Development: [
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=480&h=280&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=480&h=280&fit=crop&auto=format",
      ],
      Writing: [
        "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=480&h=280&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=480&h=280&fit=crop&auto=format",
      ],
      Marketing: [
        "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=480&h=280&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1557838923-2985c318be48?w=480&h=280&fit=crop&auto=format",
      ],
      Video: [
        "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=480&h=280&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=480&h=280&fit=crop&auto=format",
      ],
      Admin: [
        "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=480&h=280&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=480&h=280&fit=crop&auto=format",
      ],
    };
    const list = imgs[svc.category] || imgs["Development"];
    return list[svc.service_id % list.length];
  }

  return (
    <main>
      <section className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-16" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1920&h=400&fit=crop&auto=format')" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0F1E]/90 via-[#0A0F1E]/70 to-[#0A0F1E]/80" />
        <div className="relative mx-auto max-w-3xl text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Browse Services</h1>
          <p className="mt-3 text-lg text-white/80">Find the perfect freelancer for your project</p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search services..."
            className="w-full rounded-lg border bg-background pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map(c => {
          const Icon = c.icon;
          return (
            <button key={c.id} onClick={() => setCategory(c.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                category === c.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}>
              <Icon className="h-4 w-4" /> {c.label}
            </button>
          );
        })}
      </div>
      {loading ? (
        <div className="text-center py-16 text-muted-foreground">Loading services...</div>
      ) : services.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground">No services found</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(s => (
            <div key={s.service_id} className={`rounded-xl border bg-card ${cardShadow} ${cardHover}`}>
              <div className="aspect-video w-full overflow-hidden rounded-t-xl bg-muted">
                <img src={catImageUrl(s)} alt={s.service_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">{s.category}</span>
                  <span className="text-xs text-muted-foreground">{s.freelancer_name}</span>
                </div>
                <h3 className="font-semibold">{s.service_name}</h3>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{s.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">{s.price}</span>
                  <button onClick={() => onNavigate("login")}
                    className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </main>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.sendContact(form);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const update = (f: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [f]: e.target.value }));

  return (
    <main>
      <section className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-16" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&h=400&fit=crop&auto=format')" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0F1E]/90 via-[#0A0F1E]/70 to-[#0A0F1E]/80" />
        <div className="relative mx-auto max-w-3xl text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Contact Us</h1>
          <p className="mt-3 text-lg text-white/80">Have a question? We'd love to hear from you</p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="mx-auto max-w-2xl">
        <div className="grid gap-6 sm:grid-cols-3 mb-10">
          {[
            { icon: Mail, label: "Email", value: "support@freelancehub.com" },
            { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
            { icon: MapPin, label: "Location", value: "San Francisco, CA" },
          ].map((c, i) => (
            <div key={i} className="rounded-xl border bg-card p-4 text-center">
              <c.icon className="mx-auto h-5 w-5 text-primary mb-2" />
              <div className="text-sm font-medium">{c.label}</div>
              <div className="text-xs text-muted-foreground">{c.value}</div>
            </div>
          ))}
        </div>
        {sent ? (
          <div className="rounded-xl border bg-card p-8 text-center">
            <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-4" />
            <h2 className="text-xl font-bold mb-2">Message Sent!</h2>
            <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
            <button onClick={() => setSent(false)} className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Send Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-xl border bg-card p-6 space-y-4">
            {error && (
              <div className="rounded-lg bg-red-50 dark:bg-red-900/20 p-3 text-sm text-red-600 dark:text-red-400">
                {error}
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium mb-1.5">Name</label>
                <input required value={form.name} onChange={update("name")}
                  className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Email</label>
                <input required type="email" value={form.email} onChange={update("email")}
                  className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Subject</label>
              <input required value={form.subject} onChange={update("subject")}
                className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Message</label>
              <textarea required rows={5} value={form.message} onChange={update("message")}
                className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20 resize-y" />
            </div>
            <button type="submit" disabled={loading}
              className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors">
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}
      </div>
      </div>
    </main>
  );
}

function LoginPage({ onLogin }: { onLogin: (user: api.User) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.login(email, password);
      onLogin(res.user);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-md px-4 py-20">
      <div className="text-center mb-8">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
          <LogIn className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="text-sm text-muted-foreground mt-1">Sign in to your account</p>
      </div>
      <form onSubmit={handleSubmit} className="rounded-xl border bg-card p-6 space-y-4">
        {error && (
          <div className="rounded-lg bg-red-50 dark:bg-red-900/20 p-3 text-sm text-red-600 dark:text-red-400">
            {error}
          </div>
        )}
        <div>
          <label className="block text-sm font-medium mb-1.5">Email</label>
          <input required type="email" value={email} onChange={e => setEmail(e.target.value)}
            className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Password</label>
          <input required type="password" value={password} onChange={e => setPassword(e.target.value)}
            className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <button type="submit" disabled={loading}
          className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors">
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </main>
  );
}

function RegisterPage({ onLogin }: { onLogin: (user: api.User) => void }) {
  const [form, setForm] = useState({ fullname: "", email: "", password: "", phone: "", role: "freelancer" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.register(form);
      onLogin(res.user);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const update = (f: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(p => ({ ...p, [f]: e.target.value }));

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <div className="text-center mb-8">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
          <UserPlus className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-2xl font-bold">Create an account</h1>
        <p className="text-sm text-muted-foreground mt-1">Join FreelanceHub today</p>
      </div>
      <form onSubmit={handleSubmit} className="rounded-xl border bg-card p-6 space-y-4">
        {error && (
          <div className="rounded-lg bg-red-50 dark:bg-red-900/20 p-3 text-sm text-red-600 dark:text-red-400">
            {error}
          </div>
        )}
        <div>
          <label className="block text-sm font-medium mb-1.5">Full Name</label>
          <input required value={form.fullname} onChange={update("fullname")}
            className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Email</label>
          <input required type="email" value={form.email} onChange={update("email")}
            className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Phone</label>
          <input value={form.phone} onChange={update("phone")}
            className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Password</label>
          <input required type="password" value={form.password} onChange={update("password")}
            className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">I want to</label>
          <div className="flex gap-3">
            {["freelancer", "client"].map(r => (
              <label key={r} className={`flex-1 cursor-pointer rounded-lg border p-3 text-center text-sm font-medium transition-colors ${
                form.role === r ? "border-primary bg-primary/5 text-primary" : "hover:bg-muted"
              }`}>
                <input type="radio" name="role" value={r} checked={form.role === r}
                  onChange={update("role")} className="sr-only" />
                {r === "freelancer" ? "Offer Services" : "Hire Freelancers"}
              </label>
            ))}
          </div>
        </div>
        <button type="submit" disabled={loading}
          className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors">
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>
    </main>
  );
}

function UserDashboard({ onNavigate }: { onNavigate: (p: Page) => void }) {
  const [bookings, setBookings] = useState<api.Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getBookings()
      .then(res => setBookings(res.bookings))
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Dashboard</h1>
        <p className="text-muted-foreground">Manage your bookings and activity</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: Briefcase, label: "Total Bookings", value: bookings.length.toString() },
          { icon: CheckCircle, label: "Active", value: bookings.filter(b => b.status === "confirmed" || b.status === "active").length.toString() },
          { icon: Clock, label: "Pending", value: bookings.filter(b => b.status === "pending").length.toString() },
        ].map((s, i) => (
          <div key={i} className="rounded-xl border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-xl border bg-card">
        <div className="p-4 border-b">
          <h2 className="font-semibold">My Bookings</h2>
        </div>
        {loading ? (
          <div className="p-8 text-center text-muted-foreground">Loading bookings...</div>
        ) : bookings.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-muted-foreground mb-4">No bookings yet</p>
            <button onClick={() => onNavigate("services")}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Browse Services
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="text-left p-4 font-medium">Service</th>
                  <th className="text-left p-4 font-medium">Freelancer</th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-left p-4 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b.booking_id} className="border-b last:border-0">
                    <td className="p-4 font-medium">{b.service_name}</td>
                    <td className="p-4 text-muted-foreground">{b.freelancer_name}</td>
                    <td className="p-4">
                      <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        b.status === "confirmed" || b.status === "active"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : b.status === "pending"
                          ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                          : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                      }`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="p-4 text-muted-foreground">{new Date(b.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function DashboardLayout({ page, onNavigate, children }: { page: Page; onNavigate: (p: Page) => void; children: React.ReactNode }) {
  const sidebarItems: { label: string; page: Page; icon: React.ReactNode }[] = [
    { label: "Dashboard", page: "dashboard", icon: <HomeIcon className="h-4 w-4" /> },
    { label: "Profile", page: "profile", icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex gap-8">
        <aside className="hidden md:block w-56 shrink-0">
          <nav className="space-y-1">
            {sidebarItems.map(item => (
              <button key={item.page} onClick={() => onNavigate(item.page)}
                className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  page === item.page ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                }`}>
                {item.icon} {item.label}
              </button>
            ))}
          </nav>
        </aside>
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  );
}

function AdminSidebar({ page, onNavigate }: { page: Page; onNavigate: (p: Page) => void }) {
  const items: { label: string; page: Page; icon: React.ReactNode }[] = [
    { label: "Overview", page: "admin", icon: <BarChart2 className="h-4 w-4" /> },
    { label: "Services", page: "manage-services", icon: <Briefcase className="h-4 w-4" /> },
    { label: "Users", page: "manage-users", icon: <Users className="h-4 w-4" /> },
  ];

  return (
    <nav className="space-y-1">
      {items.map(item => (
        <button key={item.page} onClick={() => onNavigate(item.page)}
          className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            page === item.page ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
          }`}>
          {item.icon} {item.label}
        </button>
      ))}
    </nav>
  );
}

function AdminDashboard() {
  const [serviceCount, setServiceCount] = useState(0);
  const [userCount, setUserCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.adminGetServices().then(r => setServiceCount(r.services.length)).catch(() => 0),
      api.adminGetUsers().then(r => setUserCount(r.users.length)).catch(() => 0),
    ]).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-6 text-center text-muted-foreground">Loading dashboard...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Admin Overview</h1>
        <p className="text-muted-foreground">Monitor your platform's performance</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Briefcase, label: "Total Services", value: serviceCount.toString(), color: "text-blue-600" },
          { icon: Users, label: "Total Users", value: userCount.toString(), color: "text-green-600" },
          { icon: Calendar, label: "Bookings (MTD)", value: "—", color: "text-purple-600" },
          { icon: TrendingUp, label: "Revenue (MTD)", value: "—", color: "text-orange-600" },
        ].map((s, i) => (
          <div key={i} className="rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
              <s.icon className={`h-8 w-8 ${s.color} opacity-50`} />
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-xl border bg-card p-6">
        <h2 className="font-semibold mb-4">Monthly Analytics</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="name" className="text-xs text-muted-foreground" />
              <YAxis className="text-xs text-muted-foreground" />
              <Tooltip />
              <Area type="monotone" dataKey="bookings" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorBookings)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function ManageServicesPage() {
  const [services, setServices] = useState<api.Service[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchServices = useCallback(async () => {
    try {
      const res = await api.adminGetServices();
      setServices(res.services);
    } catch {
      setServices([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchServices(); }, [fetchServices]);

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this service?")) return;
    try {
      await api.adminDeleteService(id);
      setServices(prev => prev.filter(s => s.service_id !== id));
    } catch {}
  };

  if (loading) return <div className="p-6 text-center text-muted-foreground">Loading services...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Manage Services</h1>
          <p className="text-muted-foreground">View and manage all services</p>
        </div>
      </div>
      <div className="rounded-xl border bg-card">
        {services.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No services found</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="text-left p-4 font-medium">Name</th>
                  <th className="text-left p-4 font-medium">Category</th>
                  <th className="text-left p-4 font-medium">Freelancer</th>
                  <th className="text-left p-4 font-medium">Price</th>
                  <th className="text-right p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map(s => (
                  <tr key={s.service_id} className="border-b last:border-0">
                    <td className="p-4 font-medium">{s.service_name}</td>
                    <td className="p-4">
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">{s.category}</span>
                    </td>
                    <td className="p-4 text-muted-foreground">{s.freelancer_name}</td>
                    <td className="p-4 text-muted-foreground">{s.price}</td>
                    <td className="p-4 text-right">
                      <button onClick={() => handleDelete(s.service_id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function ManageUsersPage() {
  const [users, setUsers] = useState<api.User[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async () => {
    try {
      const res = await api.adminGetUsers();
      setUsers(res.users);
    } catch {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      await api.adminDeleteUser(id);
      setUsers(prev => prev.filter(u => u.id !== id));
    } catch {}
  };

  if (loading) return <div className="p-6 text-center text-muted-foreground">Loading users...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Manage Users</h1>
        <p className="text-muted-foreground">View and manage platform users</p>
      </div>
      <div className="rounded-xl border bg-card">
        {users.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No users found</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="text-left p-4 font-medium">Name</th>
                  <th className="text-left p-4 font-medium">Email</th>
                  <th className="text-left p-4 font-medium">Role</th>
                  <th className="text-left p-4 font-medium">Phone</th>
                  <th className="text-right p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} className="border-b last:border-0">
                    <td className="p-4 font-medium">{u.fullname}</td>
                    <td className="p-4 text-muted-foreground">{u.email}</td>
                    <td className="p-4">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        u.role === "admin"
                          ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
                          : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                      }`}>{u.role}</span>
                    </td>
                    <td className="p-4 text-muted-foreground">{u.phone || "—"}</td>
                    <td className="p-4 text-right">
                      <button onClick={() => handleDelete(u.id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function AddServicePage({ onBack }: { onBack: () => void }) {
  const [form, setForm] = useState({ service_name: "", description: "", category: "Development", price: "", image: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.adminCreateService(form);
      setDone(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const update = (f: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(p => ({ ...p, [f]: e.target.value }));

  if (done) {
    return (
      <div className="p-6 text-center">
        <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-4" />
        <h2 className="text-xl font-bold mb-2">Service Created!</h2>
        <p className="text-muted-foreground mb-4">Your service has been added successfully.</p>
        <button onClick={onBack}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
          Back to Services
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-xl">
      <button onClick={onBack} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ChevronRight className="h-4 w-4 rotate-180" /> Back
      </button>
      <h1 className="text-2xl font-bold mb-1">Add New Service</h1>
      <p className="text-muted-foreground mb-6">Create a new service listing</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg bg-red-50 dark:bg-red-900/20 p-3 text-sm text-red-600 dark:text-red-400">{error}</div>
        )}
        <div>
          <label className="block text-sm font-medium mb-1.5">Service Name</label>
          <input required value={form.service_name} onChange={update("service_name")}
            className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Description</label>
          <textarea required rows={4} value={form.description} onChange={update("description")}
            className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20 resize-y" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Category</label>
          <select value={form.category} onChange={update("category")}
            className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20">
            {categories.filter(c => c.id !== "All").map(c => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Price</label>
          <input required value={form.price} onChange={update("price")} placeholder="$XX"
            className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Image URL (optional)</label>
          <input value={form.image} onChange={update("image")}
            className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <button type="submit" disabled={loading}
          className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors">
          {loading ? "Creating..." : "Create Service"}
        </button>
      </form>
    </div>
  );
}

function ProfilePage() {
  const [profile, setProfile] = useState<api.User | null>(null);
  const [form, setForm] = useState({ fullname: "", phone: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getProfile()
      .then(res => {
        setProfile(res.user);
        setForm({ fullname: res.user.fullname, phone: res.user.phone || "" });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      await api.updateProfile(form);
      setSaved(true);
      setProfile(p => p ? { ...p, fullname: form.fullname, phone: form.phone } : p);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6 text-center text-muted-foreground">Loading profile...</div>;

  return (
    <div className="p-6 max-w-xl">
      <h1 className="text-2xl font-bold mb-1">My Profile</h1>
      <p className="text-muted-foreground mb-6">Manage your personal information</p>
      {profile && (
        <div className="mb-6 flex items-center gap-4 p-4 rounded-xl border bg-card">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-xl font-bold text-primary">
            {profile.fullname.split(" ").map(n => n[0]).join("")}
          </div>
          <div>
            <div className="font-semibold">{profile.fullname}</div>
            <div className="text-sm text-muted-foreground">{profile.email}</div>
            <span className="inline-flex rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary mt-1">{profile.role}</span>
          </div>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg bg-red-50 dark:bg-red-900/20 p-3 text-sm text-red-600 dark:text-red-400">{error}</div>
        )}
        {saved && (
          <div className="rounded-lg bg-green-50 dark:bg-green-900/20 p-3 text-sm text-green-600 dark:text-green-400 flex items-center gap-2">
            <CheckCircle className="h-4 w-4" /> Profile updated successfully
          </div>
        )}
        <div>
          <label className="block text-sm font-medium mb-1.5">Full Name</label>
          <input required value={form.fullname} onChange={e => setForm(p => ({ ...p, fullname: e.target.value }))}
            className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Phone</label>
          <input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
            className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <button type="submit" disabled={saving}
          className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors">
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [user, setUser] = useState<api.User | null>(null);
  const [dark, setDark] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    api.checkSession()
      .then(res => { if (res.authenticated && res.user) setUser(res.user); })
      .catch(() => {})
      .finally(() => setChecking(false));
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const handleLogin = useCallback((u: api.User) => {
    setUser(u);
    setPage(u.role === "admin" ? "admin" : "dashboard");
  }, []);

  const handleLogout = useCallback(async () => {
    try { await api.logout(); } catch {}
    setUser(null);
    setPage("home");
  }, []);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <Zap className="mx-auto h-8 w-8 text-primary animate-pulse" />
          <p className="mt-2 text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar page={page} onNavigate={setPage} user={user} onLogout={handleLogout} dark={dark} onToggleDark={() => setDark(d => !d)} />
      {page === "home" && <HomePage onNavigate={setPage} />}
      {page === "about" && <AboutPage />}
      {page === "services" && <ServicesPage onNavigate={setPage} />}
      {page === "contact" && <ContactPage />}
      {page === "login" && <LoginPage onLogin={handleLogin} />}
      {page === "register" && <RegisterPage onLogin={handleLogin} />}
      {page === "dashboard" && (
        <DashboardLayout page={page} onNavigate={setPage}>
          <UserDashboard onNavigate={setPage} />
        </DashboardLayout>
      )}
      {page === "profile" && (
        <DashboardLayout page={page} onNavigate={setPage}>
          <ProfilePage />
        </DashboardLayout>
      )}
      {page === "admin" && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex gap-8">
            <aside className="hidden md:block w-56 shrink-0">
              <AdminSidebar page={page} onNavigate={setPage} />
            </aside>
            <div className="flex-1 min-w-0">
              <AdminDashboard />
            </div>
          </div>
        </div>
      )}
      {page === "manage-services" && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex gap-8">
            <aside className="hidden md:block w-56 shrink-0">
              <AdminSidebar page={page} onNavigate={setPage} />
            </aside>
            <div className="flex-1 min-w-0">
              <ManageServicesPage />
            </div>
          </div>
        </div>
      )}
      {page === "manage-users" && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex gap-8">
            <aside className="hidden md:block w-56 shrink-0">
              <AdminSidebar page={page} onNavigate={setPage} />
            </aside>
            <div className="flex-1 min-w-0">
              <ManageUsersPage />
            </div>
          </div>
        </div>
      )}
      {page === "add-service" && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <AddServicePage onBack={() => setPage("manage-services")} />
        </div>
      )}
    </div>
  );
}