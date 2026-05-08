import { Link } from "wouter";
import {
  Image as ImageIcon,
  Layers,
  Code2,
  ShoppingBag,
  User,
  Megaphone,
  Palette,
  Zap,
  Check,
  ArrowRight,
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const SERVICES = [
  {
    id: 1,
    icon: ImageIcon,
    name: "Background Removal — Free",
    price: "Free",
    priceNote: "forever",
    color: "from-purple-500 to-violet-500",
    description:
      "Remove the background from any image instantly in your browser. No signup, no upload, no watermark. Powered by on-device AI.",
    features: [
      "Unlimited images",
      "Up to 12 MB per image",
      "Transparent PNG export",
      "Background color picker",
      "7 preset backgrounds",
      "100% private — runs in browser",
    ],
    cta: "Start free",
    href: "/",
  },
  {
    id: 2,
    icon: Zap,
    name: "Pro Plan — Bulk Processing",
    price: "$9",
    priceNote: "/ month",
    color: "from-pink-500 to-rose-500",
    description:
      "Process up to 100 images in one go. Ideal for ecommerce sellers, designers and content creators who work with high volumes.",
    features: [
      "Everything in Free",
      "Batch up to 100 images",
      "Up to 30 MB per image",
      "Priority model loading",
      "Advanced background presets",
      "Email support",
    ],
    cta: "Get Pro",
    href: "/pricing",
  },
  {
    id: 3,
    icon: Code2,
    name: "Business Plan — API Access",
    price: "$29",
    priceNote: "/ month",
    color: "from-sky-500 to-blue-500",
    description:
      "Integrate background removal directly into your app or workflow via REST API. 10,000 API calls per month included.",
    features: [
      "Everything in Pro",
      "REST API (10k calls/mo)",
      "Unlimited bulk processing",
      "Up to 100 MB per image",
      "Team accounts",
      "Priority email + chat support",
    ],
    cta: "Get Business",
    href: "/pricing",
  },
  {
    id: 4,
    icon: ShoppingBag,
    name: "Ecommerce Photo Processing",
    price: "Pro / Business",
    priceNote: "included",
    color: "from-emerald-500 to-teal-500",
    description:
      "Prepare product photos for Amazon, Shopify, Daraz and other marketplaces. Get clean white or transparent backgrounds that meet marketplace requirements.",
    features: [
      "White background export",
      "Correct marketplace aspect ratios",
      "Bulk-ready workflow",
      "No quality loss on export",
      "PNG & JPEG output",
      "Works on all product types",
    ],
    cta: "See ecommerce guide",
    href: "/use-cases/ecommerce",
  },
  {
    id: 5,
    icon: User,
    name: "Portrait & Headshot Enhancement",
    price: "Free",
    priceNote: "forever",
    color: "from-orange-500 to-amber-500",
    description:
      "Remove busy or unprofessional backgrounds from portraits and headshots. Replace with clean, solid or custom colors for LinkedIn, CVs or social profiles.",
    features: [
      "Hair & fur edge refinement",
      "Custom background colors",
      "Professional solid backgrounds",
      "Works on all skin tones",
      "Instant processing",
      "Download full-resolution PNG",
    ],
    cta: "Try with a portrait",
    href: "/use-cases/portraits",
  },
  {
    id: 6,
    icon: Megaphone,
    name: "Marketing & Social Media Assets",
    price: "Free",
    priceNote: "forever",
    color: "from-fuchsia-500 to-purple-500",
    description:
      "Create cut-out assets for social media posts, banners, ads and campaigns. Perfect for teams that need to iterate on creatives quickly.",
    features: [
      "Cut-outs for any background",
      "Custom color backgrounds",
      "Batch process ad variants",
      "Supports PNG transparency",
      "Paste from clipboard",
      "No design software needed",
    ],
    cta: "See marketing guide",
    href: "/use-cases/marketing",
  },
  {
    id: 7,
    icon: Palette,
    name: "Graphic Design & Creative Assets",
    price: "Free",
    priceNote: "forever",
    color: "from-indigo-500 to-violet-500",
    description:
      "Export cut-outs for Canva, Figma, Photoshop, Illustrator and any other design tool. No layer masks required.",
    features: [
      "Transparent PNG export",
      "Crisp edge refinement",
      "Compatible with all design tools",
      "Logos, icons, illustrations",
      "Text & product compositing",
      "Drag and drop into Figma",
    ],
    cta: "See design guide",
    href: "/use-cases/graphic-design",
  },
  {
    id: 8,
    icon: Layers,
    name: "Background Replacement Service",
    price: "Free",
    priceNote: "forever",
    color: "from-cyan-500 to-sky-500",
    description:
      "Don't just remove the background — replace it with any solid color, gradient or custom color using the built-in background editor.",
    features: [
      "7 preset solid backgrounds",
      "Custom hex color picker",
      "Transparent layer underneath",
      "Download with background baked in",
      "No Photoshop knowledge needed",
      "Instant preview",
    ],
    cta: "Try background replacement",
    href: "/",
  },
];

export default function Services() {
  return (
    <>
      <SEO
        title="Services — AI Background Remover Plans and Features"
        description="Explore all 8 services offered by AI Background Remover: free background removal, bulk processing, API access, ecommerce photo prep, portrait enhancement, marketing assets, design exports and background replacement."
        keywords="background removal service, bulk image processing, background remover api, ecommerce photo service, portrait background removal"
      />

      <section className="relative overflow-hidden">
        <div className="blob bg-purple-400 w-96 h-96 -top-20 -left-20" />
        <div className="blob bg-sky-400 w-96 h-96 -top-20 right-0" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-12 text-center">
          <Badge variant="outline" className="mb-4">Services</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold">
            Everything you need to{" "}
            <span className="gradient-text">remove backgrounds</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Eight services — from free instant removal to enterprise API access.
            Every plan includes unlimited use of the core tool, no watermark.
          </p>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
            {SERVICES.map((s) => (
              <Card key={s.id} className="overflow-hidden hover-elevate">
                <div className={`bg-gradient-to-r ${s.color} p-5 text-white flex items-center gap-4`}>
                  <div className="bg-white/20 rounded-xl p-2.5 flex-shrink-0">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-bold text-lg leading-tight">{s.name}</h2>
                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="text-xl font-bold">{s.price}</span>
                      <span className="text-white/80 text-xs">{s.priceNote}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-muted-foreground mb-4">{s.description}</p>
                  <ul className="grid grid-cols-2 gap-y-1.5 gap-x-3 mb-5">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-1.5 text-xs">
                        <Check className="h-3.5 w-3.5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={s.href}>
                    <Button variant="outline" size="sm" className="group">
                      {s.cta}
                      <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
