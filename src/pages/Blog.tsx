import { Link } from "wouter";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BLOG_POSTS } from "@/data/blog-posts";

export default function Blog() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "AI Background Remover Blog",
    blogPost: BLOG_POSTS.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      datePublished: p.publishedAt,
      author: { "@type": "Person", name: p.author },
      url: `/blog/${p.slug}`,
    })),
  };

  return (
    <>
      <SEO
        title="Blog — AI Background Remover Tips, Tutorials & Guides"
        description="Practical guides on AI background removal: tutorials, ecommerce workflows, marketing tactics, and how the technology actually works. Updated weekly."
        keywords="background remover blog, ai photo editing tutorials, ecommerce photography, transparent png guides"
        jsonLd={jsonLd}
      />

      <section className="relative overflow-hidden">
        <div className="blob bg-purple-400 w-96 h-96 -top-20 -left-20" />
        <div className="blob bg-pink-400 w-96 h-96 -top-20 right-0" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-10 text-center">
          <Badge variant="outline" className="mb-4">
            Blog
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold">
            Tips, tutorials and{" "}
            <span className="gradient-text">expert guides</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Practical, no-fluff articles on background removal, image editing,
            ecommerce photography and AI workflows.
          </p>
        </div>
      </section>

      <section className="py-12 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Featured post */}
        {BLOG_POSTS[0] && (
          <Link href={`/blog/${BLOG_POSTS[0].slug}`} className="block mb-12">
              <Card className="overflow-hidden hover-elevate group cursor-pointer">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="aspect-[16/10] md:aspect-auto bg-gradient-to-br from-purple-200 via-pink-200 to-sky-200 dark:from-purple-900 dark:via-pink-900 dark:to-sky-900 overflow-hidden">
                    <img
                      src={BLOG_POSTS[0].cover}
                      alt={BLOG_POSTS[0].title}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-700"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-8 sm:p-10 flex flex-col justify-center">
                    <Badge variant="outline" className="mb-3 w-fit">
                      Featured · {BLOG_POSTS[0].category}
                    </Badge>
                    <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                      {BLOG_POSTS[0].title}
                    </h2>
                    <p className="text-muted-foreground mb-4">
                      {BLOG_POSTS[0].excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(BLOG_POSTS[0].publishedAt).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          },
                        )}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {BLOG_POSTS[0].readTime}
                      </span>
                      <span>By {BLOG_POSTS[0].author}</span>
                    </div>
                    <span className="mt-5 text-primary font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all w-fit">
                      Read article <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
        )}

        {/* Grid of remaining posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.slice(1).map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link href={`/blog/${p.slug}`} className="block h-full">
                  <Card className="overflow-hidden hover-elevate group cursor-pointer h-full flex flex-col">
                    <div className="aspect-[16/10] bg-gradient-to-br from-purple-100 via-pink-100 to-sky-100 dark:from-purple-950 dark:via-pink-950 dark:to-sky-950 overflow-hidden">
                      <img
                        src={p.cover}
                        alt={p.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <Badge variant="outline" className="mb-3 w-fit">
                        {p.category}
                      </Badge>
                      <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition line-clamp-2">
                        {p.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                        {p.excerpt}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {p.readTime}
                        </span>
                        <span>{p.author}</span>
                      </div>
                    </div>
                  </Card>
                </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
