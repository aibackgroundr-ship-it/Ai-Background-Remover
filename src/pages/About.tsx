import { Link } from "wouter";
import { Heart, Lock, Zap, Globe } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const VALUES = [
  {
    icon: Lock,
    title: "Privacy by design",
    desc: "Photos never leave your device. The AI runs in your browser using WebAssembly. There is nothing to upload, nothing to leak.",
  },
  {
    icon: Zap,
    title: "Speed as a feature",
    desc: "Background removal should not feel like a chore. Every interaction is engineered to be instant after the first model load.",
  },
  {
    icon: Heart,
    title: "Free for individuals",
    desc: "We believe powerful tools should be available to everyone. The free plan is genuinely free, forever, with no watermark.",
  },
  {
    icon: Globe,
    title: "Built for the world",
    desc: "Used by 200K+ creators in 150+ countries. We design for global use cases, not just one market.",
  },
];

export default function About() {
  return (
    <>
      <SEO
        title="About — AI Background Remover"
        description="The story, mission and values behind the world's most private AI background remover. Built for creators, marketers, ecommerce sellers and designers."
      />

      <section className="relative overflow-hidden">
        <div className="blob bg-purple-400 w-96 h-96 -top-20 -left-20" />
        <div className="blob bg-pink-400 w-96 h-96 -top-20 right-0" />

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 text-center">
          <Badge variant="outline" className="mb-4">
            About
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold">
            Built for creators who care about{" "}
            <span className="gradient-text">privacy and speed</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            We started AI Background Remover because every other tool we tried
            either uploaded photos to a stranger’s server, charged per image, or
            took five minutes to use. We thought we could do better.
          </p>
        </div>
      </section>

      <section className="py-12 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <h2 className="text-2xl font-bold mb-3">Our mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            Make professional-grade image editing instant, private and free for
            anyone with a browser. We believe the next generation of creative
            tools should run on the device — not in the cloud — so you keep
            ownership of your work and your time.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-3">How we got here</h2>
          <p className="text-muted-foreground leading-relaxed">
            The technology behind on-device AI changed dramatically over the past
            few years. Models that used to need a server with a beefy GPU now
            run smoothly in a phone browser. We saw an opportunity to take that
            shift seriously and build a background remover that respected both
            the user’s privacy and their time. That is the entire product
            philosophy in one sentence.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">What we believe</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {VALUES.map((v) => (
              <Card key={v.title} className="p-6">
                <div className="gradient-bg w-11 h-11 rounded-lg flex items-center justify-center mb-3 shadow-md">
                  <v.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-semibold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        <Card className="p-8 sm:p-10 gradient-bg text-white border-0 text-center">
          <h2 className="text-2xl font-bold mb-2">Try it for yourself</h2>
          <p className="text-white/90 mb-5">
            Free, private, instant. The fastest way to understand the product is
            to use it.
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
      </section>
    </>
  );
}
