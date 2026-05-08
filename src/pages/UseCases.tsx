import { Link } from "wouter";
import { Link as RouteLink } from "wouter";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Users,
  Camera,
  Palette,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BLOG_POSTS } from "@/data/blog-posts";

interface UseCaseProps {
  slug: "ecommerce" | "portraits" | "marketing" | "graphic-design";
}

const CONTENT = {
  ecommerce: {
    icon: ShoppingBag,
    badge: "For Ecommerce",
    title: "Background removal built for ecommerce sellers",
    seoTitle:
      "Background Remover for Ecommerce — Amazon, Shopify & Etsy Ready Photos",
    description:
      "Turn any product photo into a marketplace-ready listing image. Pure white backgrounds, transparent PNGs, brand-color variants — all in seconds.",
    intro:
      "Marketplace listings live or die on the main product image. Amazon requires pure white. Shopify rewards consistency. Etsy responds to clean cutouts. Whatever you sell and wherever you sell it, the workflow is the same: shoot anywhere, drop the photo into our AI background remover, pick the white preset, and download a marketplace-ready image in under five seconds.",
    sections: [
      {
        h: "Marketplace-ready in one click",
        p: "Our white preset gives you exactly RGB 255, 255, 255 — the pure white that Amazon, Walmart and other major marketplaces require for the main product image. There is no eyeballing, no nudging the color picker, no risk of being rejected at upload. The cutout itself preserves your full image resolution so zoom views look as crisp as the original photo.",
      },
      {
        h: "Built for sellers with hundreds of SKUs",
        p: "If you have ten products, our free tier is more than enough. If you have hundreds, the workflow scales naturally. Process each photo in seconds, batch them with predictable file names, and keep your transparent masters as the source of truth for every downstream platform. Our bulk processing on the Pro and Business plans makes hundred-image days feel like ten-image days.",
      },
      {
        h: "More than just white backgrounds",
        p: "Once you have a transparent cutout you have completely flexible source material. Drop the same product onto a brand color background for social ads, onto a lifestyle scene for email campaigns, or onto a comparison grid for your homepage. One AI cutout becomes the building block for dozens of derivative assets across every channel.",
      },
      {
        h: "Privacy your customers can trust",
        p: "Product photos sometimes contain proprietary information — packaging design, supplier branding, exclusive launch imagery. Because everything runs locally in your browser, those photos never leave your device. There is no upload, no server-side storage, no risk of leaks. Many of our heaviest users are sellers in regulated categories who specifically chose us for this reason.",
      },
    ],
    bullets: [
      "Pure white backgrounds that meet Amazon and Walmart requirements",
      "Transparent PNG masters you can re-export to any color",
      "High-resolution output, up to your original size",
      "Works on phone photos as well as DSLR shots",
      "No watermarks, no signup, no upload — ever",
      "Bulk processing for high-volume sellers",
    ],
    relatedSlugs: [
      "best-background-remover-ecommerce",
      "background-removal-amazon-shopify",
      "bulk-background-removal-workflow",
    ],
  },
  portraits: {
    icon: Users,
    badge: "For Portraits",
    title: "Studio-quality portrait cutouts in your browser",
    seoTitle:
      "AI Portrait Background Remover — Headshots, Profiles & Team Photos",
    description:
      "Cut clean headshots and team portraits with natural hair edges. Drop on any background color — perfect for LinkedIn, About pages, podcasts and press kits.",
    intro:
      "Hair has always been the hardest part of portrait cutouts. Modern AI changes that. Our background remover handles wisps, flyaways and complex hairlines with semi-transparent edges that look natural — not pasted-on. Whether you are building a team page, refreshing your LinkedIn headshot, or putting together press kit photos, you can get studio-grade results in under a minute.",
    sections: [
      {
        h: "Hair edges that actually look like hair",
        p: "The model produces semi-transparent edges where strands of hair cross the background. The result is the difference between a portrait that looks photographed and one that looks cut out. For most headshots — LinkedIn photos, team pages, podcast art, conference speaker bios — the cutout is indistinguishable from a hand-traced one done by a senior retoucher.",
      },
      {
        h: "Build a consistent visual identity",
        p: "The fastest way to make a small team look like a real brand is to put every team member’s headshot on the same background color, with the same crop and the same subtle shadow. Our tool makes the cutout part trivial. The remaining design choices then add up to something genuinely professional. Many of our users build out their entire team page in an afternoon for the cost of a few coffees.",
      },
      {
        h: "Privacy for personal photos",
        p: "Portraits are personal. Photos of you, your team, your family. Because everything runs locally, those images never get uploaded anywhere. There is no cloud storage, no server-side cache, no third party with a copy. We see this matter most for journalists, activists and people in sensitive professions, but the privacy benefit is universal.",
      },
      {
        h: "Beyond the headshot",
        p: "Once you have clean portrait cutouts you can do far more than About pages. Build podcast cover art with your face on a brand-colored background. Create speaker promo graphics for events. Layer team photos into pitch decks and proposals. Drop yourself into Zoom backgrounds, Slack avatars, social profiles. One cutout file is the source for dozens of personal-brand assets.",
      },
    ],
    bullets: [
      "Natural hair edges with semi-transparent strands",
      "Consistent backgrounds across team and brand assets",
      "Full original resolution preserved",
      "Photos never uploaded — your image stays on your device",
      "Drop subjects onto any color, gradient or scene",
      "Works on phone selfies and pro studio portraits alike",
    ],
    relatedSlugs: [
      "remove-background-from-hair",
      "how-ai-background-removal-works",
      "ten-ways-marketing",
    ],
  },
  marketing: {
    icon: Camera,
    badge: "For Marketing",
    title: "Turn any photo into ad-ready creative",
    seoTitle:
      "Marketing Background Remover — Ads, Social, Email & Thumbnails",
    description:
      "Build scroll-stopping ads, on-brand email banners and thumb-stopping thumbnails from any raw photo. Free, instant, and entirely in your browser.",
    intro:
      "Marketing teams burn enormous amounts of time looking for visual assets. Stock photos that fit the brand. Headshots that look on-brand. Product shots that work in carousels. Most of that searching disappears once you can quickly turn any raw photo — a phone shot, a screenshot, a customer-submitted image — into a clean transparent PNG ready to drop into any creative.",
    sections: [
      {
        h: "Ads that stop the scroll",
        p: "The ad creative pattern that consistently wins on Instagram, TikTok, Facebook and YouTube Shorts is a single subject on a bold colored background with a punchy headline. That is a one-minute job once you have the cutout. Without one, you are stuck either using muddy lifestyle photos or paying a designer to mask the subject by hand.",
      },
      {
        h: "Email banners that adapt to every campaign",
        p: "Email designs change weekly. Hard-coded banners with the product baked into a fixed background do not adapt — every new campaign needs a new banner. A transparent product cutout, on the other hand, can be dropped onto any color, any seasonal theme, any campaign treatment in seconds. One asset, infinite banners.",
      },
      {
        h: "Thumbnails for video and Reels",
        p: "YouTube and Instagram Reels live on thumbnails. The pattern that wins is almost always: a face cut out, a bold colored background, two or three words of text, an arrow or circle drawing attention. Every component except the face is fast to build. The face is the bottleneck — until now.",
      },
      {
        h: "On-brand visuals at the speed of marketing",
        p: "Marketing teams that move fastest are the ones with a quiet, growing library of cutouts. Run every new product photo, every team headshot, every customer testimonial photo through the tool as soon as it arrives. The library compounds. Six months in, you stop thinking about background removal at all because every asset you need already exists in transparent form.",
      },
    ],
    bullets: [
      "Build social ad creatives in minutes",
      "Reusable transparent assets for every channel",
      "Drop subjects onto any brand color or gradient",
      "Perfect for thumbnails, banners, slides and decks",
      "Free unlimited usage — no per-creative cost",
      "On-device processing keeps unreleased campaign assets private",
    ],
    relatedSlugs: [
      "ten-ways-marketing",
      "best-background-remover-ecommerce",
      "transparent-png-vs-jpg",
    ],
  },
  "graphic-design": {
    icon: Palette,
    badge: "For Designers",
    title: "Drop any subject into any composition",
    seoTitle:
      "AI Background Remover for Designers — Mockups, Decks & Compositions",
    description:
      "Stop wasting time masking by hand. Get clean transparent cutouts for every mockup, deck, brand template and composite — directly in your browser.",
    intro:
      "Designers know the truth about background removal: it is the kind of work that quietly eats hours every week. Mocking up a hero image, building a slide deck, composing a brand template — every step needs subjects with clean edges. Our AI does the masking part in two seconds so you can spend your time on the design choices that actually matter.",
    sections: [
      {
        h: "Cleaner edges than the magic wand",
        p: "If your previous workflow involved Photoshop’s Select Subject or Quick Selection followed by edge refinement, our tool is going to feel like cheating. The output handles hair, fur, soft edges and complex shapes with semi-transparent pixels for natural-feeling boundaries — the kind of work that used to require Refine Edge plus an hour of manual cleanup.",
      },
      {
        h: "A workflow that fits how designers actually work",
        p: "Most designers do not want a separate app for background removal. They want the cutout to appear in their pasteboard so they can drop it into Figma, Photoshop, Affinity, Sketch or wherever they are working. Our tool runs entirely in the browser, accepts paste-from-clipboard, and gives you a downloadable PNG that drops cleanly into any design tool.",
      },
      {
        h: "Master files you can reuse forever",
        p: "Save every transparent PNG as a master in your project folder. The same cutout can be reused across the brand book, the website, the launch deck, the trade show banner, and the holiday campaign. The savings compound: the time you spent on the original cutout pays back five or ten times over the lifetime of the asset.",
      },
      {
        h: "Privacy for client work",
        p: "Client confidentiality matters. Unreleased products, prototype packaging, internal team headshots — these often cannot legally be uploaded to third-party servers. Because our tool runs entirely in your browser, those assets never leave your device. Several agencies have moved their entire cutout workflow to us specifically for this reason.",
      },
    ],
    bullets: [
      "Subject-aware AI cutouts with natural soft edges",
      "Paste straight from clipboard, drop into Figma or Photoshop",
      "Full original resolution preserved",
      "Replace background with any color or download transparent",
      "Local-only processing — perfect for client confidentiality",
      "No watermarks, no signups, no per-export fees",
    ],
    relatedSlugs: [
      "bulk-background-removal-workflow",
      "transparent-png-vs-jpg",
      "how-ai-background-removal-works",
    ],
  },
};

export default function UseCases({ slug }: UseCaseProps) {
  const data = CONTENT[slug];
  const related = BLOG_POSTS.filter((p) => data.relatedSlugs.includes(p.slug));
  const Icon = data.icon;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      {
        "@type": "ListItem",
        position: 2,
        name: data.badge,
        item: `/use-cases/${slug}`,
      },
    ],
  };

  return (
    <>
      <SEO
        title={data.seoTitle}
        description={data.description}
        keywords={`${slug} background remover, ${data.badge.toLowerCase()}, ai background removal, transparent png`}
        jsonLd={jsonLd}
      />

      <article className="relative overflow-hidden">
        <div className="blob bg-purple-400 w-96 h-96 -top-20 -left-20" />
        <div className="blob bg-sky-400 w-96 h-96 top-40 -right-20" />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-12 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="mb-4">
              <Icon className="h-3 w-3 mr-1" /> {data.badge}
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              {data.title.split(" ").slice(0, -2).join(" ")}{" "}
              <span className="gradient-text">
                {data.title.split(" ").slice(-2).join(" ")}
              </span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-3xl">
              {data.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/">
                  <Button size="lg" className="gradient-bg text-white border-0">
                    <Sparkles className="mr-2 h-5 w-5" />
                    Try the tool free
                  </Button>
                </Link>
              <Link href="/pricing">
                  <Button size="lg" variant="outline">
                    See pricing
                  </Button>
                </Link>
            </div>
          </motion.div>

          <div className="mt-16 grid lg:grid-cols-[2fr_1fr] gap-10">
            <div className="space-y-12">
              {data.sections.map((sec, i) => (
                <section key={i}>
                  <h2 className="text-2xl font-bold mb-3">{sec.h}</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {sec.p}
                  </p>
                </section>
              ))}
            </div>

            <aside className="lg:sticky lg:top-20 h-fit space-y-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">What you get</h3>
                <ul className="space-y-2.5">
                  {data.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-6 gradient-bg-soft">
                <h3 className="font-semibold mb-2">Related reading</h3>
                <ul className="space-y-3 mt-4">
                  {related.map((p) => (
                    <li key={p.slug}>
                      <RouteLink href={`/blog/${p.slug}`}>
                        <a className="text-sm hover:text-primary inline-flex items-start gap-1.5 group">
                          <ArrowRight className="h-3.5 w-3.5 mt-1 flex-shrink-0 group-hover:translate-x-0.5 transition" />
                          <span>{p.title}</span>
                        </a>
                      </RouteLink>
                    </li>
                  ))}
                </ul>
              </Card>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
