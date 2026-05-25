import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Sparkles className="w-8 h-8 text-primary group-hover:text-accent transition-colors" />
              <div className="absolute inset-0 blur-xl bg-primary/20 group-hover:bg-accent/20 transition-colors" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-display font-bold tracking-tight">
                Life Frequency<span className="text-accent">.AI</span>
              </span>
              <span className="text-xs text-muted-foreground">
                Institute of Pneumatology
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link 
              href="/scan" 
              className="text-sm font-semibold hover:text-accent transition-colors"
            >
              Scan Food
            </Link>
            <Link 
              href="/meridian" 
              className="text-sm font-semibold hover:text-accent transition-colors"
            >
              Meridian Map
            </Link>
            <Link 
              href="/scepter" 
              className="text-sm font-semibold hover:text-accent transition-colors"
            >
              SCEPTER
            </Link>
            <Link 
              href="/resources" 
              className="text-sm font-semibold hover:text-accent transition-colors"
            >
              Resources
            </Link>
            <Link 
              href="/about" 
              className="text-sm font-semibold hover:text-accent transition-colors"
            >
              About
            </Link>
          </div>

          <Button 
            asChild
            className="bg-accent text-accent-foreground hover:bg-accent/90 glow-accent font-semibold"
          >
            <Link href="/scan">
              Analyze Now
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}