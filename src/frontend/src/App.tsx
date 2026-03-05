import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Activity,
  AlertCircle,
  Baby,
  Car,
  CheckCircle2,
  ChevronRight,
  Clock,
  Coffee,
  CreditCard,
  Fuel,
  Gauge,
  Heart,
  MapPin,
  Minus,
  Package,
  Plus,
  Shield,
  ShoppingCart,
  Star,
  Stethoscope,
  User,
  Wind,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ==================== TYPES ====================
type Section = "home" | "stations" | "service" | "food" | "activity";

interface Station {
  id: number;
  name: string;
  distance: string;
  safetyScore: number;
  crimeVerified: boolean;
  rating: number;
  services: string[];
  brand: string;
}

interface ServiceRequest {
  id: string;
  station: string;
  services: string[];
  contractor: string;
  eta: string;
  status: "requested" | "matched" | "enroute" | "arrived" | "complete";
  date: string;
}

interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: "snack" | "drink";
  emoji: string;
}

interface CartItem {
  item: FoodItem;
  qty: number;
}

interface FoodOrder {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: "pending" | "preparing" | "delivered";
}

// ==================== MOCK DATA ====================
const STATIONS: Station[] = [
  {
    id: 1,
    name: "SafeStop Shell",
    distance: "1.2 mi",
    safetyScore: 96,
    crimeVerified: true,
    rating: 4.9,
    services: ["Fuel", "Windshield", "Tire Check"],
    brand: "Shell",
  },
  {
    id: 2,
    name: "Guardian BP",
    distance: "1.8 mi",
    safetyScore: 91,
    crimeVerified: true,
    rating: 4.7,
    services: ["Fuel", "Windshield"],
    brand: "BP",
  },
  {
    id: 3,
    name: "TrustFuel Chevron",
    distance: "2.1 mi",
    safetyScore: 88,
    crimeVerified: true,
    rating: 4.6,
    services: ["Fuel", "Tire Check"],
    brand: "Chevron",
  },
  {
    id: 4,
    name: "QuickSafe Exxon",
    distance: "2.5 mi",
    safetyScore: 82,
    crimeVerified: false,
    rating: 4.4,
    services: ["Fuel"],
    brand: "Exxon",
  },
  {
    id: 5,
    name: "ClearPath Mobil",
    distance: "3.0 mi",
    safetyScore: 79,
    crimeVerified: false,
    rating: 4.2,
    services: ["Fuel", "Windshield"],
    brand: "Mobil",
  },
  {
    id: 6,
    name: "NearBy Gulf",
    distance: "3.4 mi",
    safetyScore: 74,
    crimeVerified: false,
    rating: 4.0,
    services: ["Fuel"],
    brand: "Gulf",
  },
];

const FOOD_ITEMS: FoodItem[] = [
  {
    id: 1,
    name: "Classic Trail Mix",
    description: "Mixed nuts, seeds, and dried fruit",
    price: 4.99,
    category: "snack",
    emoji: "🥜",
  },
  {
    id: 2,
    name: "Kettle Chips",
    description: "Sea salt flavored kettle-cooked chips",
    price: 2.99,
    category: "snack",
    emoji: "🥔",
  },
  {
    id: 3,
    name: "Protein Bar",
    description: "Chocolate peanut butter, 20g protein",
    price: 3.49,
    category: "snack",
    emoji: "🍫",
  },
  {
    id: 4,
    name: "Granola Bar",
    description: "Oats, honey, and almonds",
    price: 2.49,
    category: "snack",
    emoji: "🌾",
  },
  {
    id: 5,
    name: "Water Bottle",
    description: "16oz purified water",
    price: 1.99,
    category: "drink",
    emoji: "💧",
  },
  {
    id: 6,
    name: "Cold Brew Coffee",
    description: "Smooth dark roast, unsweetened",
    price: 5.49,
    category: "drink",
    emoji: "☕",
  },
  {
    id: 7,
    name: "Orange Juice",
    description: "Fresh-squeezed, 12oz",
    price: 3.99,
    category: "drink",
    emoji: "🍊",
  },
  {
    id: 8,
    name: "Energy Drink",
    description: "Zero sugar, light citrus flavor",
    price: 3.99,
    category: "drink",
    emoji: "⚡",
  },
];

const CONTRACTORS = ["Marcus R.", "Diana T.", "Chris P.", "Alana M."];

const MOCK_SERVICE_REQUESTS: ServiceRequest[] = [
  {
    id: "#4821",
    station: "SafeStop Shell",
    services: ["Fill Tank", "Windshield Clean"],
    contractor: "Marcus R.",
    eta: "8 min",
    status: "enroute",
    date: "Today, 2:14 PM",
  },
  {
    id: "#4820",
    station: "Guardian BP",
    services: ["Fill Tank"],
    contractor: "Diana T.",
    eta: "Arrived",
    status: "arrived",
    date: "Today, 1:52 PM",
  },
  {
    id: "#4815",
    station: "TrustFuel Chevron",
    services: ["Fill Tank", "Tire Pressure Check"],
    contractor: "Chris P.",
    eta: "Completed",
    status: "complete",
    date: "Yesterday, 4:30 PM",
  },
  {
    id: "#4809",
    station: "SafeStop Shell",
    services: ["Windshield Clean"],
    contractor: "Alana M.",
    eta: "Completed",
    status: "complete",
    date: "Mar 3, 11:00 AM",
  },
  {
    id: "#4801",
    station: "QuickSafe Exxon",
    services: ["Fill Tank"],
    contractor: "Marcus R.",
    eta: "Completed",
    status: "complete",
    date: "Mar 1, 3:45 PM",
  },
];

const MOCK_FOOD_ORDERS: FoodOrder[] = [
  {
    id: "#F203",
    items: [
      { item: FOOD_ITEMS[5], qty: 1 },
      { item: FOOD_ITEMS[0], qty: 1 },
    ],
    total: 10.48,
    date: "Today, 2:20 PM",
    status: "preparing",
  },
  {
    id: "#F201",
    items: [{ item: FOOD_ITEMS[4], qty: 2 }],
    total: 3.98,
    date: "Yesterday, 5:10 PM",
    status: "delivered",
  },
  {
    id: "#F198",
    items: [
      { item: FOOD_ITEMS[6], qty: 1 },
      { item: FOOD_ITEMS[2], qty: 1 },
    ],
    total: 7.48,
    date: "Mar 2, 10:15 AM",
    status: "delivered",
  },
];

// ==================== HELPERS ====================
function getSafetyColor(score: number): string {
  if (score >= 90) return "text-emerald-600";
  if (score >= 80) return "text-amber-600";
  return "text-orange-600";
}

function getSafetyProgressColor(score: number): string {
  if (score >= 90) return "bg-emerald-500";
  if (score >= 80) return "bg-amber-500";
  return "bg-orange-500";
}

function getSafetyLabel(score: number): string {
  if (score >= 90) return "Excellent";
  if (score >= 80) return "Good";
  return "Fair";
}

function getStatusBadgeColor(
  status: ServiceRequest["status"] | FoodOrder["status"],
): string {
  switch (status) {
    case "enroute":
    case "preparing":
      return "bg-blue-100 text-blue-700";
    case "arrived":
      return "bg-amber-100 text-amber-700";
    case "matched":
      return "bg-purple-100 text-purple-700";
    case "complete":
    case "delivered":
      return "bg-emerald-100 text-emerald-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

function getStatusLabel(
  status: ServiceRequest["status"] | FoodOrder["status"],
): string {
  switch (status) {
    case "requested":
      return "Requested";
    case "matched":
      return "Matched";
    case "enroute":
      return "En Route";
    case "arrived":
      return "Arrived";
    case "complete":
      return "Completed";
    case "pending":
      return "Pending";
    case "preparing":
      return "Preparing";
    case "delivered":
      return "Delivered";
    default:
      return status;
  }
}

// ==================== COMPONENTS ====================

// --- Top Navigation ---
function TopNav({
  activeSection,
  onNavigate,
}: {
  activeSection: Section;
  onNavigate: (s: Section) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links: { id: Section; label: string; ocid: string }[] = [
    { id: "home", label: "Home", ocid: "nav.home.link" },
    { id: "stations", label: "Find Safe Stations", ocid: "nav.stations.link" },
    { id: "service", label: "Book Service", ocid: "nav.services.link" },
    { id: "food", label: "Order Food & Drinks", ocid: "nav.food.link" },
    { id: "activity", label: "My Activity", ocid: "nav.activity.link" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-border shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-teal group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-foreground">
              FuelSafe <span className="text-primary">AI</span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <button
                type="button"
                key={link.id}
                data-ocid={link.ocid}
                onClick={() => onNavigate(link.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="hidden sm:flex border-primary/30 text-primary hover:bg-primary/5"
            >
              <User className="w-4 h-4 mr-1.5" />
              Sign In
            </Button>

            {/* Mobile hamburger */}
            <button
              type="button"
              className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span
                  className={`block h-0.5 bg-foreground transition-all ${mobileOpen ? "rotate-45 translate-y-1.5" : ""}`}
                />
                <span
                  className={`block h-0.5 bg-foreground transition-all ${mobileOpen ? "opacity-0" : ""}`}
                />
                <span
                  className={`block h-0.5 bg-foreground transition-all ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden pb-4 border-t border-border mt-1 pt-3 animate-fade-in">
            {links.map((link) => (
              <button
                type="button"
                key={link.id}
                data-ocid={link.ocid}
                onClick={() => {
                  onNavigate(link.id);
                  setMobileOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors mb-1 ${
                  activeSection === link.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 border-t border-border mt-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full border-primary/30 text-primary"
              >
                <User className="w-4 h-4 mr-1.5" />
                Sign In
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

// --- Section: Home ---
function HomeSection({
  onNavigate,
}: {
  onNavigate: (s: Section) => void;
}) {
  const features = [
    {
      icon: Shield,
      title: "AI-Verified Safe Stations",
      desc: "Crime-rate verified stations near you, updated in real time by our AI safety engine.",
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      icon: Wrench,
      title: "On-Demand Fueling Service",
      desc: "Vetted contractors come directly to your vehicle — fill tank, check tires, clean windows.",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      icon: Coffee,
      title: "Snacks & Drinks Delivered",
      desc: "Car-side delivery of snacks and drinks — refreshing convenience without stepping out.",
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      icon: CreditCard,
      title: "Hands-Free Payments",
      desc: "Complete all payments, tipping, and service selections securely within the app.",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  const audiences = [
    {
      icon: Heart,
      label: "Seniors",
      desc: "Safe, comfortable refueling — no need to leave your car",
      color: "from-rose-500 to-red-600",
    },
    {
      icon: Baby,
      label: "Single Parents",
      desc: "Keep the kids buckled — service comes to you",
      color: "from-violet-500 to-purple-600",
    },
    {
      icon: Car,
      label: "Ride-Share Drivers",
      desc: "Maximize your time — refuel without delays",
      color: "from-teal-500 to-cyan-600",
    },
    {
      icon: Stethoscope,
      label: "Medical & Weather",
      desc: "When conditions make stepping out unsafe or difficult",
      color: "from-amber-500 to-orange-600",
    },
  ];

  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[580px] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(/assets/generated/hero-bg.dim_1200x600.jpg)",
          }}
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.18_0.08_255/0.90)] via-[oklch(0.22_0.08_255/0.80)] to-[oklch(0.18_0.06_255/0.65)]" />

        {/* Decorative mesh */}
        <div className="absolute top-0 right-0 w-2/3 h-full opacity-10">
          <div className="absolute top-10 right-20 w-64 h-64 rounded-full bg-primary blur-3xl" />
          <div className="absolute bottom-10 right-40 w-48 h-48 rounded-full bg-teal-400 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 mb-6">
              <Shield className="w-4 h-4 text-teal-300" />
              <span className="text-sm text-white/90 font-medium">
                Powered by AI Safety Intelligence
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fade-up">
              Your Safety. <span className="text-teal-300">Your Comfort.</span>{" "}
              <br className="hidden sm:block" />
              Powered by AI.
            </h1>

            <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-xl">
              FuelSafe AI locates the safest gas stations and delivers premium
              service without you leaving your vehicle.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                data-ocid="hero.find_stations.primary_button"
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 shadow-teal"
                onClick={() => onNavigate("stations")}
              >
                <MapPin className="w-5 h-5 mr-2" />
                Find Safe Stations
              </Button>
              <Button
                data-ocid="hero.order_service.secondary_button"
                size="lg"
                variant="outline"
                className="border-white/40 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm font-semibold px-8"
                onClick={() => onNavigate("service")}
              >
                <Wrench className="w-5 h-5 mr-2" />
                Order Service
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 mt-8">
              {[
                "96+ Safety Score Stations",
                "2,400+ Vetted Contractors",
                "24/7 AI Monitoring",
              ].map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-1.5 text-white/75 text-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-teal-400" />
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Everything You Need, At Your Vehicle
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              A complete safety-first fueling experience designed to keep you
              comfortable at all times.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <Card
                key={f.title}
                className="group border border-border hover:border-primary/30 hover:shadow-teal transition-all duration-300 cursor-default"
              >
                <CardContent className="p-6">
                  <div
                    className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <f.icon className={`w-6 h-6 ${f.color}`} />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2 text-lg">
                    {f.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {f.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Designed For You */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Designed for You
            </h2>
            <p className="text-muted-foreground text-lg max-w-lg mx-auto">
              FuelSafe AI is built for people who deserve safety, care, and
              convenience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {audiences.map((a) => (
              <div
                key={a.label}
                className="group relative overflow-hidden rounded-2xl bg-white border border-border p-6 hover:shadow-navy transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${a.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm`}
                >
                  <a.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-display font-bold text-xl text-foreground mb-2">
                  {a.label}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {a.desc}
                </p>
                <div className="absolute bottom-0 right-0 w-20 h-20 rounded-tl-full opacity-5 bg-gradient-to-tl from-primary" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-[oklch(0.22_0.08_255)] to-[oklch(0.32_0.12_196)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-5">
            <Shield className="w-9 h-9 text-white" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
            Start Fueling Safely Today
          </h2>
          <p className="text-white/75 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of drivers who've made safety a priority. Find your
            nearest verified station in seconds.
          </p>
          <Button
            size="lg"
            className="bg-white text-primary font-bold px-10 hover:bg-white/90 shadow-lg"
            onClick={() => onNavigate("stations")}
          >
            <MapPin className="w-5 h-5 mr-2" />
            Find Safe Stations Near Me
          </Button>
        </div>
      </section>
    </main>
  );
}

// --- Station Card ---
function StationCard({
  station,
  index,
  onBookService,
}: {
  station: Station;
  index: number;
  onBookService: (s: Station) => void;
}) {
  const serviceIconMap: Record<string, React.ReactNode> = {
    Fuel: <Fuel className="w-3 h-3" />,
    Windshield: <Wind className="w-3 h-3" />,
    "Tire Check": <Gauge className="w-3 h-3" />,
  };

  return (
    <Card
      data-ocid={`stations.item.${index}`}
      className="group border border-border hover:border-primary/30 hover:shadow-teal transition-all duration-300 overflow-hidden"
    >
      <CardContent className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-display font-bold text-foreground text-lg leading-tight">
              {station.name}
            </h3>
            <div className="flex items-center gap-1.5 mt-1">
              <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {station.distance}
              </span>
              <span className="text-muted-foreground">·</span>
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span className="text-sm font-medium">{station.rating}</span>
            </div>
          </div>
          {station.crimeVerified && (
            <Badge className="bg-emerald-100 text-emerald-700 border-0 text-xs flex items-center gap-1 px-2">
              <Shield className="w-3 h-3" />
              Verified
            </Badge>
          )}
        </div>

        {/* Safety Score */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-muted-foreground">
              Safety Score
            </span>
            <div className="flex items-center gap-1.5">
              <span
                className={`text-sm font-bold ${getSafetyColor(station.safetyScore)}`}
              >
                {station.safetyScore}
              </span>
              <span
                className={`text-xs ${getSafetyColor(station.safetyScore)}`}
              >
                / {getSafetyLabel(station.safetyScore)}
              </span>
            </div>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${getSafetyProgressColor(station.safetyScore)}`}
              style={{ width: `${station.safetyScore}%` }}
            />
          </div>
        </div>

        {/* Services */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {station.services.map((svc) => (
            <span
              key={svc}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium"
            >
              {serviceIconMap[svc]}
              {svc}
            </span>
          ))}
        </div>

        <Button
          data-ocid={`stations.book_service.button.${index}`}
          className="w-full bg-primary hover:bg-primary/90 text-white font-semibold"
          onClick={() => onBookService(station)}
        >
          Book Service
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </CardContent>
    </Card>
  );
}

// --- Section: Find Safe Stations ---
function StationsSection({
  onBookService,
}: {
  onBookService: (s: Station) => void;
}) {
  const [sortBy, setSortBy] = useState<"safety" | "distance" | "rating">(
    "safety",
  );

  const sorted = [...STATIONS].sort((a, b) => {
    if (sortBy === "safety") return b.safetyScore - a.safetyScore;
    if (sortBy === "distance")
      return Number.parseFloat(a.distance) - Number.parseFloat(b.distance);
    return b.rating - a.rating;
  });

  return (
    <main className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-6 h-6 text-primary" />
            <h1 className="font-display text-3xl font-bold text-foreground">
              Find Safe Stations
            </h1>
          </div>
          <p className="text-muted-foreground">
            AI-verified stations ranked by safety score. All stations are
            monitored 24/7.
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Badge className="bg-emerald-100 text-emerald-700 border-0">
              <Shield className="w-3 h-3 mr-1" />
              {STATIONS.filter((s) => s.crimeVerified).length} Crime-Verified
            </Badge>
            <Badge variant="secondary">{STATIONS.length} Stations Nearby</Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <Select
              value={sortBy}
              onValueChange={(v) =>
                setSortBy(v as "safety" | "distance" | "rating")
              }
            >
              <SelectTrigger
                data-ocid="stations.sort.select"
                className="w-[160px]"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="safety">Safety Score</SelectItem>
                <SelectItem value="distance">Distance</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sorted.map((station, i) => (
            <StationCard
              key={station.id}
              station={station}
              index={i + 1}
              onBookService={onBookService}
            />
          ))}
        </div>

        {/* Safety info */}
        <div className="mt-10 p-5 rounded-2xl bg-primary/5 border border-primary/20">
          <div className="flex items-start gap-3">
            <Zap className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold text-foreground mb-1">
                How Safety Scores Work
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Our AI aggregates local crime data, lighting conditions, station
                reviews, and historical incident reports to generate a real-time
                safety score for each station. Scores update every 6 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

// --- Section: Book Service ---
function ServiceSection({
  preSelectedStation,
}: {
  preSelectedStation: Station | null;
}) {
  const [selectedStation, setSelectedStation] = useState(
    preSelectedStation?.name ?? "",
  );
  const [services, setServices] = useState({
    fuel: false,
    windshield: false,
    tire: false,
  });
  const [notes, setNotes] = useState("");
  const [timeMode, setTimeMode] = useState<"asap" | "scheduled">("asap");
  const [scheduledTime, setScheduledTime] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [orderDetails, setOrderDetails] = useState<{
    orderId: string;
    contractor: string;
    eta: string;
  } | null>(null);

  // Sync pre-selection
  if (
    preSelectedStation &&
    preSelectedStation.name !== selectedStation &&
    !submitted
  ) {
    setSelectedStation(preSelectedStation.name);
  }

  const handleSubmit = () => {
    if (!selectedStation) {
      toast.error("Please select a station");
      return;
    }
    if (!services.fuel && !services.windshield && !services.tire) {
      toast.error("Please select at least one service");
      return;
    }
    const contractor =
      CONTRACTORS[Math.floor(Math.random() * CONTRACTORS.length)];
    const eta = `${15 + Math.floor(Math.random() * 16)} min`;
    const orderId = String(Math.floor(1000 + Math.random() * 9000));
    setOrderDetails({ orderId: `#${orderId}`, contractor, eta });
    setSubmitted(true);
    toast.success("Service request submitted!");
  };

  const activeSteps = [
    "Requested",
    "Matched",
    "En Route",
    "Arrived",
    "Complete",
  ];

  const selectedServices = Object.entries(services)
    .filter(([, v]) => v)
    .map(([k]) =>
      k === "fuel"
        ? "Fill Tank"
        : k === "windshield"
          ? "Windshield Clean"
          : "Tire Pressure Check",
    );

  return (
    <main className="py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Wrench className="w-6 h-6 text-primary" />
            <h1 className="font-display text-3xl font-bold text-foreground">
              Book a Service
            </h1>
          </div>
          <p className="text-muted-foreground">
            Connect with a vetted contractor who comes to your vehicle.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            <Card className="border border-border">
              <CardHeader>
                <CardTitle className="font-display text-xl">
                  Service Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Station */}
                <div className="space-y-2">
                  <Label className="font-semibold">Select Station</Label>
                  <Select
                    value={selectedStation}
                    onValueChange={setSelectedStation}
                  >
                    <SelectTrigger data-ocid="service.station.select">
                      <SelectValue placeholder="Choose a station..." />
                    </SelectTrigger>
                    <SelectContent>
                      {STATIONS.map((s) => (
                        <SelectItem key={s.id} value={s.name}>
                          <div className="flex items-center gap-2">
                            {s.crimeVerified && (
                              <Shield className="w-3.5 h-3.5 text-emerald-600" />
                            )}
                            {s.name} — {s.distance}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Services */}
                <div className="space-y-3">
                  <Label className="font-semibold">Services Needed</Label>
                  <div className="space-y-3">
                    {[
                      {
                        key: "fuel" as const,
                        label: "Fill Tank",
                        icon: Fuel,
                        desc: "Full tank fill-up at your location",
                        ocid: "service.fuel.checkbox",
                      },
                      {
                        key: "windshield" as const,
                        label: "Windshield Clean",
                        icon: Wind,
                        desc: "Streak-free windshield cleaning",
                        ocid: "service.windshield.checkbox",
                      },
                      {
                        key: "tire" as const,
                        label: "Tire Pressure Check",
                        icon: Gauge,
                        desc: "Check and inflate all four tires",
                        ocid: "service.tire.checkbox",
                      },
                    ].map((svc) => (
                      <div
                        key={svc.key}
                        className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          services[svc.key]
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/40"
                        }`}
                        onClick={() =>
                          setServices((prev) => ({
                            ...prev,
                            [svc.key]: !prev[svc.key],
                          }))
                        }
                        onKeyDown={() => {}}
                      >
                        <Checkbox
                          data-ocid={svc.ocid}
                          checked={services[svc.key]}
                          onCheckedChange={(checked) =>
                            setServices((prev) => ({
                              ...prev,
                              [svc.key]: !!checked,
                            }))
                          }
                          onClick={(e) => e.stopPropagation()}
                        />
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            services[svc.key]
                              ? "bg-primary text-white"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <svc.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">
                            {svc.label}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {svc.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label className="font-semibold">
                    Vehicle Notes{" "}
                    <span className="font-normal text-muted-foreground">
                      (optional)
                    </span>
                  </Label>
                  <Textarea
                    data-ocid="service.notes.textarea"
                    placeholder="e.g. Silver Honda Accord, Lot B, needs premium fuel..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="resize-none"
                    rows={3}
                  />
                </div>

                {/* Time */}
                <div className="space-y-3">
                  <Label className="font-semibold">Preferred Time</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setTimeMode("asap")}
                      className={`p-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                        timeMode === "asap"
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      <Zap className="w-4 h-4 mx-auto mb-1" />
                      ASAP
                    </button>
                    <button
                      type="button"
                      onClick={() => setTimeMode("scheduled")}
                      className={`p-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                        timeMode === "scheduled"
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      <Clock className="w-4 h-4 mx-auto mb-1" />
                      Schedule
                    </button>
                  </div>
                  {timeMode === "scheduled" && (
                    <Input
                      type="time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="mt-2"
                    />
                  )}
                </div>

                <Button
                  data-ocid="service.submit.primary_button"
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 text-base"
                  onClick={handleSubmit}
                >
                  <Shield className="w-5 h-5 mr-2" />
                  Request Service
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right panel */}
          <div className="lg:col-span-2 space-y-4">
            {/* Success State */}
            {submitted && orderDetails && (
              <Card
                data-ocid="service.success.panel"
                className="border-2 border-emerald-200 bg-emerald-50 animate-fade-up"
              >
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                    <h3 className="font-display font-bold text-emerald-800 text-lg">
                      Request Confirmed!
                    </h3>
                  </div>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Order ID</span>
                      <span className="font-bold text-foreground">
                        {orderDetails.orderId}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Contractor</span>
                      <span className="font-semibold text-foreground">
                        {orderDetails.contractor}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Station</span>
                      <span className="font-semibold text-foreground">
                        {selectedStation}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Est. Arrival
                      </span>
                      <span className="font-bold text-emerald-700">
                        {orderDetails.eta}
                      </span>
                    </div>
                    {selectedServices.length > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Services</span>
                        <span className="font-semibold text-foreground text-right max-w-[60%]">
                          {selectedServices.join(", ")}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Status tracker */}
                  <div className="space-y-2 mt-4">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Status
                    </p>
                    <div className="space-y-2">
                      {activeSteps.map((step, i) => (
                        <div key={step} className="flex items-center gap-3">
                          <div
                            className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                              i < 2
                                ? "bg-emerald-500"
                                : "bg-muted border-2 border-border"
                            }`}
                          >
                            {i < 2 && (
                              <CheckCircle2 className="w-3 h-3 text-white" />
                            )}
                          </div>
                          <span
                            className={`text-sm ${i < 2 ? "font-semibold text-emerald-700" : "text-muted-foreground"}`}
                          >
                            {step}
                          </span>
                          {i === 1 && (
                            <Badge className="ml-auto bg-emerald-100 text-emerald-700 border-0 text-xs">
                              Active
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Active Requests */}
            <Card className="border border-border">
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-base flex items-center gap-2">
                  <Activity className="w-4 h-4 text-primary" />
                  Active Requests
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {MOCK_SERVICE_REQUESTS.filter((r) => r.status !== "complete")
                  .slice(0, 3)
                  .map((req) => (
                    <div
                      key={req.id}
                      className="flex items-center gap-3 p-3 rounded-xl bg-muted/40"
                    >
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Wrench className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-foreground truncate">
                          {req.station}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {req.contractor} · {req.eta}
                        </p>
                      </div>
                      <Badge
                        className={`text-xs border-0 ${getStatusBadgeColor(req.status)}`}
                      >
                        {getStatusLabel(req.status)}
                      </Badge>
                    </div>
                  ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}

// --- Section: Order Food & Drinks ---
function FoodSection() {
  const [activeTab, setActiveTab] = useState<"all" | "snack" | "drink">("all");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [tipOption, setTipOption] = useState("15");
  const [customTip, setCustomTip] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("credit");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const filtered =
    activeTab === "all"
      ? FOOD_ITEMS
      : FOOD_ITEMS.filter((item) => item.category === activeTab);

  const updateCart = (item: FoodItem, delta: number) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (!existing) {
        if (delta > 0) return [...prev, { item, qty: 1 }];
        return prev;
      }
      const newQty = existing.qty + delta;
      if (newQty <= 0) return prev.filter((c) => c.item.id !== item.id);
      return prev.map((c) =>
        c.item.id === item.id ? { ...c, qty: newQty } : c,
      );
    });
  };

  const getQty = (id: number) => cart.find((c) => c.item.id === id)?.qty ?? 0;

  const subtotal = cart.reduce((sum, c) => sum + c.item.price * c.qty, 0);
  const tipAmount =
    tipOption === "custom"
      ? Number.parseFloat(customTip || "0")
      : (subtotal * Number.parseInt(tipOption)) / 100;
  const total = subtotal + tipAmount;

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    toast.success("Order placed! Arriving in 8–12 minutes 🎉");
    setTimeout(() => {
      setCheckoutOpen(false);
      setCart([]);
      setOrderPlaced(false);
    }, 3000);
  };

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  return (
    <main className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Coffee className="w-6 h-6 text-primary" />
            <h1 className="font-display text-3xl font-bold text-foreground">
              Order Food & Drinks
            </h1>
          </div>
          <p className="text-muted-foreground">
            Delivered straight to your car. No stepping out required.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Menu */}
          <div className="flex-1">
            <Tabs
              value={activeTab}
              onValueChange={(v) =>
                setActiveTab(v as "all" | "snack" | "drink")
              }
            >
              <TabsList className="mb-6 bg-muted">
                <TabsTrigger
                  value="all"
                  data-ocid="food.all.tab"
                  className="data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  All Items
                </TabsTrigger>
                <TabsTrigger
                  value="snack"
                  data-ocid="food.snacks.tab"
                  className="data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  🍿 Snacks
                </TabsTrigger>
                <TabsTrigger
                  value="drink"
                  data-ocid="food.drinks.tab"
                  className="data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  ☕ Drinks
                </TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="m-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filtered.map((item) => {
                    const qty = getQty(item.id);
                    const globalIdx =
                      FOOD_ITEMS.findIndex((f) => f.id === item.id) + 1;
                    return (
                      <Card
                        key={item.id}
                        data-ocid={`food.item.${globalIdx}`}
                        className="group border border-border hover:border-primary/30 hover:shadow-teal transition-all"
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">
                              {item.emoji}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-display font-bold text-foreground text-base leading-tight">
                                {item.name}
                              </h4>
                              <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                                {item.description}
                              </p>
                              <p className="text-primary font-bold text-base mt-1">
                                ${item.price.toFixed(2)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                            {qty === 0 ? (
                              <Button
                                size="sm"
                                className="w-full bg-primary/10 hover:bg-primary/20 text-primary font-semibold border border-primary/20"
                                variant="ghost"
                                onClick={() => updateCart(item, 1)}
                              >
                                <Plus className="w-4 h-4 mr-1" />
                                Add to Cart
                              </Button>
                            ) : (
                              <div className="flex items-center gap-3 w-full justify-between">
                                <Button
                                  size="icon"
                                  variant="outline"
                                  className="w-8 h-8"
                                  onClick={() => updateCart(item, -1)}
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </Button>
                                <span className="font-bold text-foreground w-6 text-center">
                                  {qty}
                                </span>
                                <Button
                                  size="icon"
                                  className="w-8 h-8 bg-primary hover:bg-primary/90"
                                  onClick={() => updateCart(item, 1)}
                                >
                                  <Plus className="w-3.5 h-3.5 text-white" />
                                </Button>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Cart panel (desktop) */}
          <div className="lg:w-72 xl:w-80">
            <div className="sticky top-24">
              <Card className="border border-border">
                <CardHeader className="pb-3">
                  <CardTitle className="font-display text-lg flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5 text-primary" />
                    Your Cart
                    {cartCount > 0 && (
                      <Badge className="bg-primary text-white border-0 ml-auto">
                        {cartCount}
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {cart.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <ShoppingCart className="w-10 h-10 mx-auto mb-3 opacity-30" />
                      <p className="text-sm">Your cart is empty</p>
                      <p className="text-xs mt-1">Add items from the menu</p>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-3 mb-4">
                        {cart.map((c) => (
                          <div
                            key={c.item.id}
                            className="flex items-center gap-2 text-sm"
                          >
                            <span className="text-lg">{c.item.emoji}</span>
                            <span className="flex-1 font-medium text-foreground truncate">
                              {c.item.name}
                            </span>
                            <span className="text-muted-foreground">
                              ×{c.qty}
                            </span>
                            <span className="font-bold text-foreground">
                              ${(c.item.price * c.qty).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                      <Separator className="my-3" />
                      <div className="flex justify-between text-sm font-bold mb-4">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                      </div>
                      <Button
                        data-ocid="food.checkout.primary_button"
                        className="w-full bg-primary hover:bg-primary/90 text-white font-bold"
                        onClick={() => setCheckoutOpen(true)}
                      >
                        Checkout · ${subtotal.toFixed(2)}
                      </Button>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Floating cart on mobile */}
        {cartCount > 0 && (
          <div className="lg:hidden fixed bottom-6 left-4 right-4 z-40">
            <Button
              data-ocid="food.checkout.primary_button"
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 shadow-teal text-base"
              onClick={() => setCheckoutOpen(true)}
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              View Cart ({cartCount}) · ${subtotal.toFixed(2)}
            </Button>
          </div>
        )}

        {/* Checkout Dialog */}
        <Dialog open={checkoutOpen} onOpenChange={setCheckoutOpen}>
          <DialogContent data-ocid="food.order.dialog" className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="font-display text-xl">
                {orderPlaced ? "Order Placed! 🎉" : "Checkout"}
              </DialogTitle>
            </DialogHeader>

            {orderPlaced ? (
              <div
                data-ocid="food.order.success_state"
                className="text-center py-6 animate-fade-up"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  On Its Way!
                </h3>
                <p className="text-muted-foreground mb-4">
                  Your order has been placed and will arrive in{" "}
                  <strong className="text-foreground">8–12 minutes</strong>.
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                  Payment processed securely
                </div>
              </div>
            ) : (
              <>
                {/* Order summary */}
                <div className="space-y-2 text-sm mb-4">
                  {cart.map((c) => (
                    <div key={c.item.id} className="flex justify-between">
                      <span className="text-muted-foreground">
                        {c.item.name} ×{c.qty}
                      </span>
                      <span className="font-medium">
                        ${(c.item.price * c.qty).toFixed(2)}
                      </span>
                    </div>
                  ))}
                  <Separator />
                  <div className="flex justify-between font-semibold">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Tip */}
                <div className="space-y-2 mb-4">
                  <Label className="font-semibold">Add a Tip</Label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {["0", "10", "15", "20", "custom"].map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        data-ocid="food.tip.select"
                        onClick={() => setTipOption(opt)}
                        className={`py-2 rounded-lg text-xs font-bold border-2 transition-all ${
                          tipOption === opt
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border text-muted-foreground hover:border-primary/40"
                        }`}
                      >
                        {opt === "custom" ? "Custom" : `${opt}%`}
                      </button>
                    ))}
                  </div>
                  {tipOption === "custom" && (
                    <Input
                      type="number"
                      placeholder="Enter tip amount"
                      value={customTip}
                      onChange={(e) => setCustomTip(e.target.value)}
                      className="mt-2"
                    />
                  )}
                  {tipAmount > 0 && (
                    <p className="text-xs text-muted-foreground text-right">
                      Tip: ${tipAmount.toFixed(2)}
                    </p>
                  )}
                </div>

                {/* Payment */}
                <div className="space-y-2 mb-4">
                  <Label className="font-semibold">Payment Method</Label>
                  <RadioGroup
                    value={paymentMethod}
                    onValueChange={setPaymentMethod}
                    data-ocid="food.payment.radio"
                    className="space-y-2"
                  >
                    {[
                      {
                        value: "credit",
                        label: "Credit Card (on file)",
                        icon: "💳",
                      },
                      {
                        value: "debit",
                        label: "Debit Card (on file)",
                        icon: "🏦",
                      },
                      { value: "apple", label: "Apple Pay", icon: "🍎" },
                    ].map((opt) => (
                      <Label
                        key={opt.value}
                        htmlFor={`payment-${opt.value}`}
                        className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                          paymentMethod === opt.value
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/30"
                        }`}
                      >
                        <RadioGroupItem
                          id={`payment-${opt.value}`}
                          value={opt.value}
                        />
                        <span className="text-lg">{opt.icon}</span>
                        <span className="text-sm font-medium text-foreground">
                          {opt.label}
                        </span>
                      </Label>
                    ))}
                  </RadioGroup>
                </div>

                <Separator className="my-3" />
                <div className="flex justify-between font-bold text-base mb-4">
                  <span>Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>

                <DialogFooter>
                  <Button
                    variant="outline"
                    data-ocid="food.order.dialog"
                    onClick={() => setCheckoutOpen(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    data-ocid="food.place_order.primary_button"
                    className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold"
                    onClick={handlePlaceOrder}
                  >
                    Place Order
                  </Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </main>
  );
}

// --- Section: My Activity ---
function ActivitySection() {
  const [activeTab, setActiveTab] = useState<"active" | "past">("active");

  const activeServiceReqs = MOCK_SERVICE_REQUESTS.filter(
    (r) => r.status !== "complete",
  );
  const pastServiceReqs = MOCK_SERVICE_REQUESTS.filter(
    (r) => r.status === "complete",
  );
  const activeFoodOrders = MOCK_FOOD_ORDERS.filter(
    (o) => o.status !== "delivered",
  );
  const pastFoodOrders = MOCK_FOOD_ORDERS.filter(
    (o) => o.status === "delivered",
  );

  return (
    <main className="py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-6 h-6 text-primary" />
            <h1 className="font-display text-3xl font-bold text-foreground">
              My Activity
            </h1>
          </div>
          <p className="text-muted-foreground">
            Track your service requests and food orders.
          </p>
        </div>

        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as "active" | "past")}
        >
          <TabsList className="mb-6 bg-muted">
            <TabsTrigger
              value="active"
              data-ocid="activity.active.tab"
              className="data-[state=active]:bg-primary data-[state=active]:text-white"
            >
              Active
              {activeServiceReqs.length + activeFoodOrders.length > 0 && (
                <Badge className="ml-2 bg-primary/20 text-primary border-0 text-xs">
                  {activeServiceReqs.length + activeFoodOrders.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="past"
              data-ocid="activity.past.tab"
              className="data-[state=active]:bg-primary data-[state=active]:text-white"
            >
              Past
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="m-0">
            <div className="space-y-4">
              {activeServiceReqs.length === 0 &&
                activeFoodOrders.length === 0 && (
                  <div
                    data-ocid="activity.item.1"
                    className="text-center py-16 text-muted-foreground"
                  >
                    <CheckCircle2 className="w-12 h-12 mx-auto mb-4 opacity-30" />
                    <p className="font-semibold">No active orders</p>
                    <p className="text-sm mt-1">
                      All caught up! Book a service or order food.
                    </p>
                  </div>
                )}

              {/* Active service requests */}
              {activeServiceReqs.map((req, i) => (
                <ActivityCard
                  key={req.id}
                  type="service"
                  id={req.id}
                  title={req.station}
                  subtitle={`${req.services.join(", ")} · ${req.contractor}`}
                  date={req.date}
                  status={req.status}
                  extra={`ETA: ${req.eta}`}
                  ocidIndex={i + 1}
                />
              ))}

              {/* Active food orders */}
              {activeFoodOrders.map((order, i) => (
                <ActivityCard
                  key={order.id}
                  type="food"
                  id={order.id}
                  title="Car-Side Food Delivery"
                  subtitle={order.items
                    .map((c) => `${c.item.name} ×${c.qty}`)
                    .join(", ")}
                  date={order.date}
                  status={order.status}
                  extra={`$${order.total.toFixed(2)}`}
                  ocidIndex={activeServiceReqs.length + i + 1}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="past" className="m-0">
            <div className="space-y-4">
              {pastServiceReqs.map((req, i) => (
                <ActivityCard
                  key={req.id}
                  type="service"
                  id={req.id}
                  title={req.station}
                  subtitle={`${req.services.join(", ")} · ${req.contractor}`}
                  date={req.date}
                  status={req.status}
                  extra=""
                  ocidIndex={i + 1}
                />
              ))}
              {pastFoodOrders.map((order, i) => (
                <ActivityCard
                  key={order.id}
                  type="food"
                  id={order.id}
                  title="Car-Side Food Delivery"
                  subtitle={order.items
                    .map((c) => `${c.item.name} ×${c.qty}`)
                    .join(", ")}
                  date={order.date}
                  status={order.status}
                  extra={`$${order.total.toFixed(2)}`}
                  ocidIndex={pastServiceReqs.length + i + 1}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}

// --- Activity Card ---
function ActivityCard({
  type,
  id,
  title,
  subtitle,
  date,
  status,
  extra,
  ocidIndex,
}: {
  type: "service" | "food";
  id: string;
  title: string;
  subtitle: string;
  date: string;
  status: ServiceRequest["status"] | FoodOrder["status"];
  extra: string;
  ocidIndex: number;
}) {
  return (
    <Card
      data-ocid={`activity.item.${ocidIndex}`}
      className="border border-border hover:border-primary/20 transition-colors"
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
              type === "service" ? "bg-primary/10" : "bg-amber-50"
            }`}
          >
            {type === "service" ? (
              <Wrench
                className={`w-5 h-5 ${type === "service" ? "text-primary" : "text-amber-600"}`}
              />
            ) : (
              <Package className="w-5 h-5 text-amber-600" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <p className="font-display font-bold text-foreground">
                  {title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                  {subtitle}
                </p>
              </div>
              <Badge
                className={`text-xs border-0 flex-shrink-0 ${getStatusBadgeColor(status)}`}
              >
                {getStatusLabel(status)}
              </Badge>
            </div>
            <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {date}
              </span>
              <span className="font-semibold text-foreground">{id}</span>
              {extra && (
                <span className="font-semibold text-primary ml-auto">
                  {extra}
                </span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// --- Footer ---
function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-muted/30 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-foreground">
              FuelSafe AI
            </span>
          </div>
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()}. Built with{" "}
            <Heart className="w-3.5 h-3.5 inline text-rose-500 fill-rose-500" />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <button
              type="button"
              className="hover:text-foreground transition-colors"
            >
              Privacy
            </button>
            <button
              type="button"
              className="hover:text-foreground transition-colors"
            >
              Terms
            </button>
            <button
              type="button"
              className="hover:text-foreground transition-colors"
            >
              Support
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ==================== MAIN APP ====================
export default function App() {
  const [activeSection, setActiveSection] = useState<Section>("home");
  const [preSelectedStation, setPreSelectedStation] = useState<Station | null>(
    null,
  );

  const handleBookService = (station: Station) => {
    setPreSelectedStation(station);
    setActiveSection("service");
  };

  const handleNavigate = (section: Section) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col font-body">
      <Toaster position="top-right" richColors />
      <TopNav activeSection={activeSection} onNavigate={handleNavigate} />

      {activeSection === "home" && <HomeSection onNavigate={handleNavigate} />}
      {activeSection === "stations" && (
        <StationsSection onBookService={handleBookService} />
      )}
      {activeSection === "service" && (
        <ServiceSection preSelectedStation={preSelectedStation} />
      )}
      {activeSection === "food" && <FoodSection />}
      {activeSection === "activity" && <ActivitySection />}

      <Footer />
    </div>
  );
}
