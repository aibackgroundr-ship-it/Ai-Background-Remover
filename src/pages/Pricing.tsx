import { useEffect } from "react";
import { Link } from "wouter";
import { Check, X, Sparkles, Shield, Lock, CreditCard, Zap } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
const TIERS = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    description:
      "Everything an individual creator needs. Unlimited image processing.",
    features: [
      "Unlimited image processing",
      "Up to 12 MB per image",
      "Background customization",
      "Transparent PNG export",
      "On-device privacy",
      "Community support",
    ],
    excluded: ["Bulk processing", "API access", "Priority support"],
    cta: "Start free",
    checkoutUrl: null,
    highlight: false,
  },
  {
    name: "Pro",
    price: "$9",
    cadence: "per month",
    description:
      "For freelancers, sellers and creators who run lots of images each week.",
    features: [
      "Everything in Free",
      "Bulk processing (up to 100 at once)",
      "Up to 30 MB per image",
      "Priority model loading",
      "Advanced background presets",
      "Email support",
    ],
    excluded: ["API access", "Team accounts"],
    cta: "Get Pro",
    checkoutUrl: "https://app.lemonsqueezy.com/checkout/buy/ce334fa3-5c1e-48e6-96b9-ed97cb9be3a7?embed=1",
    highlight: true,
  },
  {
    name: "Business",
    price: "$29",
    cadence: "per month",
    description:
      "For agencies, ecommerce teams and developers who need API access.",
    features: [
      "Everything in Pro",
      "API access (10k requests/mo)",
      "Bulk processing (unlimited)",
      "Up to 100 MB per image",
      "Team accounts",
      "Priority email + chat support",
    ],
    excluded: [],
    cta: "Get Business",
    checkoutUrl: "https://app.lemonsqueezy.com/checkout/buy/b86c6562-e826-4996-a8ca-ee272308b257?embed=1",
    highlight: false,
  },
];

const COMPARE_ROWS = [
  ["Image processing", "Unlimited", "Unlimited", "Unlimited"],
  ["Max file size", "12 MB", "30 MB", "100 MB"],
  ["Bulk processing", "—", "100 at once", "Unlimited"],
  ["API access", "—", "—", "10k req/mo"],
  ["Team accounts", "—", "—", "Yes"],
  ["Priority support", "—", "Email", "Email + chat"],
  ["Watermark", "None", "None", "None"],
];

const PAYMENT_FEATURES = [
  {
    icon: <Lock className="h-5 w-5 text-primary" />,
    title: "End-to-end encrypted",
    desc: "All payment data is encrypted in transit and at rest via Lemon Squeezy's PCI-DSS certified gateway.",
  },
  {
    icon: <Shield className="h-5 w-5 text-primary" />,
    title: "Secure transactions",
    desc: "Every transaction is protected by industry-leading fraud prevention and security measures.",
  },
  {
    icon: <CreditCard className="h-5 w-5 text-primary" />,
    title: "Global card payments",
    desc: "Pay securely via Visa, Mastercard, American Express, Apple Pay, Google Pay, and more.",
  },
  {
    icon: <Zap className="h-5 w-5 text-primary" />,
    title: "Instant activation",
    desc: "Your Pro or Business plan is activated immediately after payment confirmation.",
  },
];

export default function Pricing() {
  useEffect(() => {
    const initLS = () => {
      if (typeof window !== "undefined" && (window as any).createLemonSqueezy) {
        (window as any).createLemonSqueezy();
      }
    };

    initLS();
    // Also try after a short delay to ensure DOM is ready and script is loaded
    const timer = setTimeout(initLS, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <SEO
        title="Pricing — AI Background Remover Free, Pro and Business Plans"
        description="Free unlimited background removal. Upgrade to Pro for bulk processing or Business for API access. Simple pricing, no hidden fees."
        keywords="background remover pricing, ai photo editing plans, bulk background removal, background remover api"
      />

      <section className="relative overflow-hidden">
        <div className="blob bg-purple-400 w-96 h-96 -top-20 -left-20" />
        <div className="blob bg-sky-400 w-96 h-96 -top-20 right-0" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-12 text-center">
          <Badge variant="outline" className="mb-4">
            Pricing
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold">
            Simple, <span className="gradient-text">honest pricing</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            The free plan is genuinely free, forever. Upgrade only when you need
            bulk or API features.
          </p>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
          {/* Plan cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {TIERS.map((t) => (
              <Card
                key={t.name}
                className={`p-8 relative ${
                  t.highlight
                    ? "border-2 border-primary shadow-xl scale-[1.02]"
                    : ""
                }`}
              >
                {t.highlight && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-bg text-white border-0">
                    Most popular
                  </Badge>
                )}
                <h2 className="text-xl font-bold">{t.name}</h2>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{t.price}</span>
                  <span className="text-sm text-muted-foreground">
                    {t.cadence}
                  </span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {t.description}
                </p>

                {t.checkoutUrl ? (
                  <Button
                    asChild
                    className={`lemonsqueezy-button w-full mt-6 ${
                      t.highlight ? "gradient-bg text-white border-0" : ""
                    }`}
                    variant={t.highlight ? "default" : "outline"}
                    size="lg"
                  >
                    <a href={t.checkoutUrl}>
                      <CreditCard className="mr-2 h-4 w-4" />
                      {t.cta}
                    </a>
                  </Button>
                ) : (
                  <Button asChild className="w-full mt-6" variant="outline" size="lg">
                    <Link href="/">
                      {t.cta}
                    </Link>
                  </Button>
                )}

                <ul className="mt-6 space-y-2.5">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                  {t.excluded.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-muted-foreground line-through"
                    >
                      <X className="h-4 w-4 flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          {/* Payment security section */}
          <div className="mt-16">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm text-muted-foreground mb-3">
                <Lock className="h-3.5 w-3.5 text-primary" />
                Secured by Lemon Squeezy · PCI-DSS compliant
              </div>
              <h2 className="text-2xl font-bold">
                Safe, fast, and global payments
              </h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                We process payments via Lemon Squeezy — a trusted global payment
                gateway with bank-grade security and full card support.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PAYMENT_FEATURES.map((f) => (
                <Card key={f.title} className="p-5 space-y-2">
                  <div className="flex items-center gap-2">
                    {f.icon}
                    <p className="font-semibold text-sm">{f.title}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">{f.desc}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Comparison table */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-center mb-8">
              Compare plans
            </h2>
            <Card className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4 font-semibold"></th>
                    <th className="text-left p-4 font-semibold">Free</th>
                    <th className="text-left p-4 font-semibold gradient-text">
                      Pro
                    </th>
                    <th className="text-left p-4 font-semibold">Business</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row, i) => (
                    <tr key={i} className="border-b last:border-b-0">
                      {row.map((cell, j) => (
                        <td
                          key={j}
                          className={`p-4 text-sm ${
                            j === 0 ? "font-medium" : "text-muted-foreground"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>

          {/* CTA */}
          <Card className="mt-16 p-10 gradient-bg text-white border-0 text-center">
            <Sparkles className="h-10 w-10 mx-auto mb-3" />
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">
              Start with the free plan
            </h2>
            <p className="text-white/90 mb-5 max-w-xl mx-auto">
              No credit card. No signup. Open the tool and try it on a real
              image right now.
            </p>
            <Link href="/">
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90"
              >
                Open the tool
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </>
  );
}
