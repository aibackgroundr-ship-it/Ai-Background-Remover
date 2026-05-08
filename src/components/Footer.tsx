import { Link } from "wouter";
import { Sparkles, Github, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-gradient-to-b from-background to-purple-50/30 dark:to-purple-950/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="gradient-bg rounded-lg p-1.5">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-lg">
                AI <span className="gradient-text">Background</span> Remover
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs mb-4">
              Remove image backgrounds in seconds. Free, private, and
              browser-based — your photos never leave your device.
            </p>
            <div className="space-y-1.5 mb-4">
              <a href="mailto:aibackgroundr@gmail.com" className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition">
                <Mail className="h-3.5 w-3.5 flex-shrink-0" />
                aibackgroundr@gmail.com
              </a>
              <a href="tel:+923043103989" className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition">
                <Phone className="h-3.5 w-3.5 flex-shrink-0" />
                +92-304-3103989
              </a>
              <div className="flex items-start gap-2 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" />
                <span>Soon Valley Skaisar, Khushab, Pakistan</span>
              </div>
            </div>
            <div className="flex gap-2">
              {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-2 rounded-md hover-elevate border"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Product</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground">Tool</Link></li>
              <li><Link href="/services" className="hover:text-foreground">Services</Link></li>
              <li><Link href="/pricing" className="hover:text-foreground">Pricing</Link></li>
              <li><Link href="/use-cases/ecommerce" className="hover:text-foreground">Ecommerce</Link></li>
              <li><Link href="/use-cases/portraits" className="hover:text-foreground">Portraits</Link></li>
              <li><Link href="/use-cases/marketing" className="hover:text-foreground">Marketing</Link></li>
              <li><Link href="/use-cases/graphic-design" className="hover:text-foreground">Graphic Design</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
              <li><Link href="/blog/how-ai-background-removal-works" className="hover:text-foreground">How it works</Link></li>
              <li><Link href="/blog/best-background-remover-ecommerce" className="hover:text-foreground">For Ecommerce</Link></li>
              <li><Link href="/blog/transparent-png-vs-jpg" className="hover:text-foreground">PNG vs JPG</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-foreground">About</Link></li>
              <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Legal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-foreground">Terms &amp; Conditions</Link></li>
              <li><Link href="/refund" className="hover:text-foreground">Refund Policy</Link></li>
              <li><Link href="/shipping" className="hover:text-foreground">Service Delivery</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} AI Background Remover. All rights reserved.
            Registered in Khushab, Pakistan.
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
            <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground">Terms</Link>
            <Link href="/refund" className="hover:text-foreground">Refunds</Link>
            <Link href="/shipping" className="hover:text-foreground">Service Delivery</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
