import { Sparkles } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 mt-24">
      <div className="container py-12">
        <div className="grid md:grid-cols-5 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="text-lg font-display font-bold">
                Life Frequency<span className="text-accent">.AI</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Bridging nutritional science and vibrational frequency for holistic wellness.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/scan" className="hover:text-accent transition-colors">Food Scanner</Link></li>
              <li><Link href="/meridian" className="hover:text-accent transition-colors">Meridian Map</Link></li>
              <li><Link href="/scepter" className="hover:text-accent transition-colors">SCEPTER System</Link></li>
              <li><Link href="/resources" className="hover:text-accent transition-colors">Resources</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">About</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-accent transition-colors">Our Mission</Link></li>
              <li><Link href="/about#team" className="hover:text-accent transition-colors">The Institute</Link></li>
              <li><Link href="/about#science" className="hover:text-accent transition-colors">The Science</Link></li>
              <li><Link href="/resources#seniors" className="hover:text-accent transition-colors">Seniors Wellness</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/disclaimer" className="hover:text-accent transition-colors">Disclaimer</Link></li>
              <li><Link href="/privacy" className="hover:text-accent transition-colors">Privacy</Link></li>
              <li><Link href="/terms" className="hover:text-accent transition-colors">Terms</Link></li>
            </ul>
          </div>

          <div className="flex items-start justify-center md:justify-end">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-32 h-32 object-contain"
            >
              <source src="/NEW_KE-LOGO.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            Presented by <span className="text-accent font-semibold">The Institute Of Pneumatology Dimensional Sciences</span>
          </p>
          <p className="text-sm text-muted-foreground">
            Sponsored by Kingdom of Heaven Embassy · © 2026
          </p>
          <p className="text-xs text-muted-foreground mt-4 max-w-3xl mx-auto">
            Educational and personal wellness exploration only. This platform does not provide medical or professional nutritional advice. 
            Always consult with a physician or healthcare professional concerning your health needs.
          </p>
        </div>
      </div>
    </footer>
  );
}