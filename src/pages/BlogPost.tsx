import React from "react";
import { Link, useRoute } from "wouter";
import { Calendar, Clock, ArrowRight, ArrowLeft, Share2 } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getPostBySlug,
  getRelatedPosts,
  BLOG_POSTS,
} from "@/data/blog-posts";
import NotFound from "./not-found";

interface BlockNode {
  type: "h2" | "h3" | "p" | "ol" | "code";
  text?: string;
  items?: string[];
}

function parseMarkdown(md: string): BlockNode[] {
  const lines = md.trim().split("\n");
  const blocks: BlockNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line || !line.trim()) {
      i++;
      continue;
    }
    if (line.startsWith("## ")) {
      blocks.push({ type: "h2", text: line.slice(3).trim() });
      i++;
    } else if (line.startsWith("### ")) {
      blocks.push({ type: "h3", text: line.slice(4).trim() });
      i++;
    } else if (/^\d+\.\s/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ""));
        i++;
      }
      blocks.push({ type: "ol", items });
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push({ type: "code", items });
    } else if (line.startsWith("```")) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        buf.push(lines[i]);
        i++;
      }
      i++;
      blocks.push({ type: "code", items: buf });
    } else {
      const buf: string[] = [line];
      i++;
      while (
        i < lines.length &&
        lines[i].trim() &&
        !lines[i].startsWith("##") &&
        !lines[i].startsWith("- ") &&
        !/^\d+\.\s/.test(lines[i].trim())
      ) {
        buf.push(lines[i]);
        i++;
      }
      blocks.push({ type: "p", text: buf.join(" ").trim() });
    }
  }
  return blocks;
}

function renderInline(text: string): (string | React.ReactNode)[] {
  const out: (string | React.ReactNode)[] = [];
  let remaining = text;
  let key = 0;
  while (remaining.length > 0) {
    const linkMatch = remaining.match(/\[([^\]]+)\]\(([^)]+)\)/);
    const boldMatch = remaining.match(/\*\*([^*]+)\*\*/);

    let nextIdx = -1;
    let kind: "link" | "bold" | null = null;
    let match: RegExpMatchArray | null = null;
    if (linkMatch && linkMatch.index !== undefined) {
      nextIdx = linkMatch.index;
      kind = "link";
      match = linkMatch;
    }
    if (boldMatch && boldMatch.index !== undefined) {
      if (nextIdx === -1 || boldMatch.index < nextIdx) {
        nextIdx = boldMatch.index;
        kind = "bold";
        match = boldMatch;
      }
    }

    if (nextIdx === -1 || !match || !kind) {
      out.push(remaining);
      break;
    }

    if (nextIdx > 0) out.push(remaining.slice(0, nextIdx));

    if (kind === "link") {
      const [full, label, href] = match;
      const isExternal = /^https?:/.test(href);
      out.push(
        isExternal ? (
          <a
            key={key++}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2 hover:no-underline"
          >
            {label}
          </a>
        ) : (
          <Link key={key++} href={href} className="text-primary underline underline-offset-2 hover:no-underline">
              {label}
            </Link>
        ),
      );
      remaining = remaining.slice(nextIdx + full.length);
    } else if (kind === "bold") {
      const [full, label] = match;
      out.push(
        <strong key={key++} className="font-semibold text-foreground">
          {label}
        </strong>,
      );
      remaining = remaining.slice(nextIdx + full.length);
    }
  }
  return out;
}

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug || "";
  const post = getPostBySlug(slug);

  if (!post) return <NotFound />;

  const related = getRelatedPosts(post.related);
  const blocks = parseMarkdown(post.content);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.excerpt,
      author: { "@type": "Person", name: post.author },
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      mainEntityOfPage: { "@type": "WebPage", "@id": `/blog/${post.slug}` },
      image: post.cover,
      publisher: {
        "@type": "Organization",
        name: "AI Background Remover",
        logo: { "@type": "ImageObject", url: "/favicon.svg" },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "/blog" },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: `/blog/${post.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <SEO
        title={`${post.title} — AI Background Remover Blog`}
        description={post.excerpt}
        keywords={post.keywords}
        ogType="article"
        ogImage={post.cover}
        jsonLd={jsonLd}
      />

      <article>
        <header className="relative overflow-hidden border-b">
          <div className="blob bg-purple-400 w-96 h-96 -top-20 -left-20" />
          <div className="blob bg-pink-400 w-96 h-96 -top-20 right-0" />
          <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-12 pb-10">
            <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
                <ArrowLeft className="h-4 w-4" /> All articles
              </Link>
            <Badge variant="outline" className="mb-4">
              {post.category}
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              {post.title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {post.readTime}
              </span>
              <span>By {post.author}</span>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="aspect-[16/9] rounded-xl overflow-hidden mb-10 bg-gradient-to-br from-purple-100 to-sky-100">
            <img
              src={post.cover}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-5 text-base leading-relaxed">
            {blocks.map((b, i) => {
              if (b.type === "h2") {
                return (
                  <h2 key={i} className="text-2xl font-bold mt-10 mb-3">
                    {b.text}
                  </h2>
                );
              }
              if (b.type === "h3") {
                return (
                  <h3 key={i} className="text-xl font-semibold mt-6 mb-2">
                    {b.text}
                  </h3>
                );
              }
              if (b.type === "ol") {
                return (
                  <ol
                    key={i}
                    className="list-decimal pl-6 space-y-2 text-foreground/90"
                  >
                    {b.items!.map((it, j) => (
                      <li key={j}>{renderInline(it)}</li>
                    ))}
                  </ol>
                );
              }
              if (b.type === "code") {
                if (b.items && b.items.length > 0 && b.items[0].includes("/")) {
                  return (
                    <pre
                      key={i}
                      className="bg-muted rounded-lg p-4 overflow-x-auto text-sm font-mono"
                    >
                      {b.items.join("\n")}
                    </pre>
                  );
                }
                return (
                  <ul
                    key={i}
                    className="list-disc pl-6 space-y-1.5 text-foreground/90"
                  >
                    {b.items!.map((it, j) => (
                      <li key={j}>{renderInline(it)}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="text-foreground/90">
                  {renderInline(b.text || "")}
                </p>
              );
            })}
          </div>

          {/* CTA */}
          <Card className="mt-12 p-6 sm:p-8 gradient-bg text-white border-0 text-center">
            <h2 className="text-2xl font-bold mb-2">
              Try the AI background remover
            </h2>
            <p className="text-white/90 mb-5">
              Free, private, and instant. No signup required.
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

          {/* Share */}
          <div className="mt-10 flex items-center gap-3 pt-8 border-t">
            <Share2 className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Share this article
            </span>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="bg-muted/30 py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-bold mb-8">Keep reading</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {related.map((r) => (
                  <Link key={r.slug} href={`/blog/${r.slug}`} className="block h-full">
                      <Card className="p-6 hover-elevate cursor-pointer h-full">
                        <Badge variant="outline" className="mb-2">
                          {r.category}
                        </Badge>
                        <h3 className="font-semibold mb-2">{r.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {r.excerpt}
                        </p>
                        <span className="text-sm text-primary inline-flex items-center gap-1">
                          Read <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </Card>
                    </Link>
                ))}
              </div>
              <div className="text-center mt-8">
                <Link href="/blog" className="text-sm text-primary inline-flex items-center gap-1 hover:gap-2 transition-all">
                    Browse all articles <ArrowRight className="h-4 w-4" />
                  </Link>
              </div>
            </div>
          </section>
        )}
      </article>
    </>
  );
}
