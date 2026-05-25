import { Sparkles } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 mt-24">
      <div className="container py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="text-lg font-display font-bold">
                Life Frequency<span className="text-accent">.AI</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Bridging spiritual wisdom and vibrational frequency for holistic wellness.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/scan" className="hover:text-accent transition-colors">Frequency Scanner</Link></li>
              <li><Link href="/meridian" className="hover:text-accent transition-colors">Kingdom Wellness</Link></li>
              <li><Link href="/scepter" className="hover:text-accent transition-colors">SCEPTER System</Link></li>
              <li><Link href="/resources" className="hover:text-accent transition-colors">Wellness Resources</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">About</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-accent transition-colors">Our Mission</Link></li>
              <li><Link href="/about#team" className="hover:text-accent transition-colors">The Institute</Link></li>
              <li><Link href="/about#science" className="hover:text-accent transition-colors">The Wisdom</Link></li>
              <li><Link href="/resources#seniors" className="hover:text-accent transition-colors">Spiritual Wellness</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a 
                  href="https://3000-cf3ec784-21d3-4712-a939-d6c3326ed60b.softgen.dev/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  The Book of Life →
                </a>
              </li>
            </ul>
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
            For spiritual wellness exploration only. This platform does not provide medical or professional advice. 
            Always consult with healthcare professionals concerning your specific health needs.
          </p>
        </div>
      </div>
    </footer>
  );
}