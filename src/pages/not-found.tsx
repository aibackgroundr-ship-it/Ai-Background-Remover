import { Link } from "wouter";
import { Sparkles, Home } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page not found — AI Background Remover"
        description="The page you are looking for doesn't exist. Head back to the AI Background Remover home page."
      />
      <div className="min-h-[70vh] flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <div className="gradient-bg w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6 shadow-xl">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-6xl font-bold gradient-text mb-3">404</h1>
          <h2 className="text-2xl font-bold mb-3">Page not found</h2>
          <p className="text-muted-foreground mb-6">
            That page seems to have wandered off. Let's get you back to the
            tool.
          </p>
          <Link href="/">
              <Button
                size="lg"
                className="gradient-bg text-white border-0"
              >
                <Home className="mr-2 h-5 w-5" /> Back to home
              </Button>
            </Link>
        </div>
      </div>
    </>
  );
}
