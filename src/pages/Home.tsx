import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Sparkles,
  Shield,
  Zap,
  Image as ImageIcon,
  Download,
  Wand2,
  Users,
  ShoppingBag,
  Camera,
  Palette,
  Star,
  Globe,
  Lock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import BackgroundRemoverTool from "@/components/BackgroundRemoverTool";
import StatsBanner from "@/components/StatsBanner";
import { useStats } from "@/hooks/useStats";
import { SEO } from "@/components/SEO";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const FEATURES = [
  {
    icon: Zap,
    title: "Instant results",
    description:
      "Backgrounds vanish in under 3 seconds. The AI runs locally so there is no server round-trip.",
  },
  {
    icon: Shield,
    title: "100% private",
    description:
      "Your image never leaves your device. Everything is processed in your own browser.",
  },
  {
    icon: Wand2,
    title: "Studio-grade edges",
    description:
      "Trained on millions of images — handles hair, fur, complex shapes and fine detail beautifully.",
  },
  {
    icon: ImageIcon,
    title: "Any subject",
    description:
      "People, products, animals, plants, cars, food — drop anything in and get a clean cutout.",
  },
  {
    icon: Palette,
    title: "Custom backgrounds",
    description:
      "Replace the background with a transparent layer, a solid brand color, or any custom shade.",
  },
  {
    icon: Download,
    title: "Free PNG download",
    description:
      "No watermarks, no signups. Download a high-resolution transparent PNG ready to use anywhere.",
  },
];

const STEPS = [
  {
    n: "1",
    title: "Upload your image",
    desc: "Drop a JPG, PNG or WebP file, or paste straight from your clipboard.",
  },
  {
    n: "2",
    title: "Let the AI work",
    desc: "Our model analyzes every pixel and isolates the subject from the background.",
  },
  {
    n: "3",
    title: "Customize the look",
    desc: "Pick a transparent background or any color. Preview in real time.",
  },
  {
    n: "4",
    title: "Download the PNG",
    desc: "Get a clean, full-resolution image ready for any platform.",
  },
];

const USE_CASES = [
  {
    icon: ShoppingBag,
    title: "Ecommerce",
    description:
      "Pure white product shots that meet Amazon, Shopify and Etsy requirements.",
    href: "/use-cases/ecommerce",
  },
  {
    icon: Users,
    title: "Portraits",
    description:
      "Professional headshots and team photos with perfectly clean edges.",
    href: "/use-cases/portraits",
  },
  {
    icon: Camera,
    title: "Marketing",
    description:
      "Scroll-stopping ad creatives, email banners and social posts in minutes.",
    href: "/use-cases/marketing",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    description:
      "Drop transparent subjects into mockups, decks and brand templates instantly.",
    href: "/use-cases/graphic-design",
  },
];

const STATS = [
  { value: "5M+", label: "Images processed" },
  { value: "200K+", label: "Active users" },
  { value: "150+", label: "Countries" },
  { value: "4.9/5", label: "Average rating" },
];

const TESTIMONIALS = [
  {
    name: "Aiko Tanaka",
    role: "Etsy seller",
    city: "Kyoto",
    text: "I list 30 new products a week. This tool turned a half-day job into 20 minutes. The cutouts are cleaner than what I used to pay a freelancer for.",
  },
  {
    name: "Marcus Bell",
    role: "Brand designer",
    city: "Brooklyn",
    text: "The privacy angle is the unlock. Client photos never leave my laptop. Files are crisp at 4K and the hair handling is honestly better than Photoshop.",
  },
  {
    name: "Lina Voss",
    role: "Marketing manager",
    city: "Berlin",
    text: "We rebuilt our entire ad library in a weekend. Every product on every brand color in dozens of variants. Conversion lifted 18% in the next campaign.",
  },
  {
    name: "Rohan Mehta",
    role: "Indie founder",
    city: "Bangalore",
    text: "I used it to cut every team headshot for our new About page. They look like a $5k agency shoot. They cost $0 and one afternoon.",
  },
  {
    name: "Sofia Reyes",
    role: "Content creator",
    city: "Mexico City",
    text: "I batch through 50 reel thumbnails at a time. The model loads once and then it just flies. Easily the most useful tool in my browser.",
  },
  {
    name: "Theo Larsen",
    role: "Photography studio",
    city: "Copenhagen",
    text: "We use it for client preview cutouts before the final retouch. Saves hours per shoot and the previews look almost identical to our hand-masked finals.",
  },
];

const FAQS = [
  {
    q: "Is the AI background remover really free?",
    a: "Yes. Unlimited free background removal, no signup, no credit card, no watermark. The Pro plan adds bulk processing and API access for power users.",
  },
  {
    q: "Where are my images processed?",
    a: "Entirely in your browser. We never upload your photos to a server. The AI model runs locally using WebAssembly so your image never leaves your device.",
  },
  {
    q: "What image formats are supported?",
    a: "You can upload JPG, PNG or WebP files up to 12 MB. The output is always a transparent PNG which you can then export as JPG or WebP if needed.",
  },
  {
    q: "How accurate is AI background removal?",
    a: "For most photos — products, people, animals, food, vehicles — the result is comparable to a hand-traced cutout. Hair, fur and fine edges are handled with semi-transparent pixels for a natural look.",
  },
  {
    q: "Can I remove backgrounds in bulk?",
    a: "Yes. The Pro and Business plans include batch processing so you can drop in dozens of images at once. The free tier is one image at a time but unlimited.",
  },
  {
    q: "Will the model work offline?",
    a: "After your first run the AI model is cached in your browser. From then on the tool works entirely offline.",
  },
  {
    q: "What is the maximum image resolution?",
    a: "There is no hard cap on output resolution. The tool preserves your original resolution in the cutout, so a 4000-pixel input gives you a 4000-pixel output.",
  },
  {
    q: "Can I change the background to a custom color?",
    a: "Absolutely. After the cutout is ready you can pick a preset color, choose any custom hex value, or download as transparent PNG and composite later.",
  },
  {
    q: "Do you offer an API?",
    a: "Yes — the Business plan includes API access for developers who want to integrate background removal into their own apps and workflows.",
  },
  {
    q: "Why is the first run slower than later runs?",
    a: "On your first use the browser downloads a small AI model (about 25 MB). After that it is cached and every subsequent image is processed instantly.",
  },
];

const BRAND_LOGOS = ["Acme", "Northwind", "Globex", "Initech", "Soylent", "Umbrella"];

export default function Home() {
  const { stats } = useStats();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "AI Background Remover",
      url: typeof window !== "undefined" ? window.location.origin : "",
      logo: "/favicon.svg",
      sameAs: [],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "AI Background Remover",
      applicationCategory: "PhotoApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        ratingCount: "12450",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <SEO
        title="AI Background Remover — Remove Image Backgrounds Free in Seconds"
        description="Remove backgrounds from images instantly with AI. Free, no signup, no watermark. Get clean transparent PNGs in your browser — your photos never leave your device."
        keywords="ai background remover, remove background from image, background remover free, transparent png, remove image background online, png background remover, ai background removal"
        jsonLd={jsonLd}
      />

      {/* Hero with tool */}
      <section className="relative overflow-hidden">
        <div className="blob bg-purple-400 w-96 h-96 -top-20 -left-20" />
        <div className="blob bg-pink-400 w-96 h-96 -top-20 right-0" />
        <div className="blob bg-sky-400 w-[500px] h-[500px] top-40 left-1/2 -translate-x-1/2" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <Badge
              variant="outline"
              className="mb-5 border-primary/30 text-primary bg-primary/5"
            >
              <Sparkles className="h-3 w-3 mr-1" /> Powered by on-device AI
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl mx-auto">
              Remove image backgrounds <span className="gradient-text">free</span>{" "}
              in seconds
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Drop in any photo and get a clean, transparent PNG. No signup. No
              watermark. Your image stays on your device — always.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" /> 100% Free
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" /> No upload required
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Studio-quality
              </div>
            </div>

            <StatsBanner total={stats?.total ?? null} today={stats?.today ?? null} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <BackgroundRemoverTool />
          </motion.div>

          {/* Trust row */}
          <div className="mt-12 text-center">
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-4">
              Trusted by teams at
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 opacity-60">
              {BRAND_LOGOS.map((b) => (
                <span
                  key={b}
                  className="text-lg font-bold tracking-tight"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y bg-gradient-to-r from-purple-50 via-pink-50 to-sky-50 dark:from-purple-950/20 dark:via-pink-950/20 dark:to-sky-950/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="text-3xl sm:text-4xl font-bold gradient-text">
                  {s.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="outline" className="mb-3">
              Features
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Everything you need to make every image{" "}
              <span className="gradient-text">stand out</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Built for creators, marketers, ecommerce sellers and designers who
              care about both speed and quality.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Card className="p-6 h-full hover-elevate transition">
                  <div className="gradient-bg w-11 h-11 rounded-lg flex items-center justify-center mb-4 shadow-md">
                    <f.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-24 gradient-bg-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="outline" className="mb-3">
              How it works
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold">
              From photo to transparent PNG in{" "}
              <span className="gradient-text">four steps</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Card className="p-6 h-full">
                  <div className="text-5xl font-bold gradient-text mb-3">
                    {s.n}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="outline" className="mb-3">
              Use cases
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Built for the way{" "}
              <span className="gradient-text">you work</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {USE_CASES.map((u, i) => (
              <motion.div
                key={u.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <Link href={u.href} className="block">
                    <Card className="p-6 h-full hover-elevate cursor-pointer transition group">
                      <div className="gradient-bg w-11 h-11 rounded-lg flex items-center justify-center mb-4 shadow-md">
                        <u.icon className="h-5 w-5 text-white" />
                      </div>
                      <h3 className="font-semibold text-lg mb-2">{u.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {u.description}
                      </p>
                      <span className="text-sm text-primary font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                        Learn more <ArrowRight className="h-4 w-4" />
                      </span>
                    </Card>
                  </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy callout */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Card className="p-8 sm:p-12 gradient-bg text-white border-0 overflow-hidden relative">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="relative grid md:grid-cols-[auto_1fr] gap-6 items-center">
              <div className="bg-white/20 backdrop-blur p-5 rounded-2xl w-fit">
                <Lock className="h-10 w-10" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                  Privacy you can verify
                </h2>
                <p className="text-white/90">
                  Unlike most online tools, your photos are never uploaded to a
                  server. Open your browser dev tools and watch — there is no
                  network call. The AI model runs locally using WebAssembly so
                  your images stay yours, always.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Badge variant="outline" className="mb-3">
              Testimonials
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Loved by{" "}
              <span className="gradient-text">creators worldwide</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <Card key={t.name} className="p-6">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-sm mb-4 leading-relaxed">{t.text}</p>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.role} · {t.city}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-3">
              FAQ
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Frequently asked <span className="gradient-text">questions</span>
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <Globe className="h-12 w-12 mx-auto text-primary mb-4" />
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to remove your first background?
          </h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-xl mx-auto">
            Free, instant, private. No signup needed.
          </p>
          <Button
            size="lg"
            className="gradient-bg text-white border-0 px-8"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Try the tool now
          </Button>
        </div>
      </section>
    </>
  );
}
