import Link from "next/link";
import { Sparkles, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Sparkles className="w-6 h-6 text-primary" />
          <span className="text-lg font-display font-bold">
            Life Frequency<span className="text-accent">.AI</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/scan" className="text-sm font-medium hover:text-accent transition-colors">
            Frequency Scanner
          </Link>
          <Link href="/meridian" className="text-sm font-medium hover:text-accent transition-colors">
            Kingdom Wellness
          </Link>
          <Link href="/scepter" className="text-sm font-medium hover:text-accent transition-colors">
            SCEPTER System
          </Link>
          <Link href="/resources" className="text-sm font-medium hover:text-accent transition-colors">
            Wellness Resources
          </Link>
          <a 
            href="https://3000-cf3ec784-21d3-4712-a939-d6c3326ed60b.softgen.dev/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm font-medium hover:text-accent transition-colors flex items-center gap-1"
          >
            The Book of Life
            <ExternalLink className="w-3 h-3" />
          </a>
          <Link href="/about" className="text-sm font-medium hover:text-accent transition-colors">
            About
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Button asChild variant="outline" size="sm" className="hidden sm:flex">
            <Link href="/scan">
              <Sparkles className="w-4 h-4 mr-2" />
              Analyze Now
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}