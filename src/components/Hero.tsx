import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, Waves, Zap } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Kingdom Embassy Logo */}
          <div className="flex justify-center mb-8">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-48 h-48 md:w-64 md:h-64 object-contain"
            >
              <source src="/NEW_KE-LOGO.mp4" type="video/mp4" />
            </video>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 mb-4">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm text-accent font-semibold">
              Presented by The Institute Of Pneumatology Dimensional Sciences
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
            Align Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-shimmer bg-[length:200%_100%]">Vibration</span> with Your <span className="text-accent">Nutrition</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Bridge nutritional science and vibrational frequency through AI-powered food analysis, TCM meridian mapping, and sacred manifestation.
          </p>

          <div className="h-2 w-full max-w-2xl mx-auto rounded-full frequency-gradient opacity-70" />

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button 
              asChild 
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 glow-accent text-lg px-8 py-6 font-display font-bold"
            >
              <Link href="/scan">
                <Zap className="w-5 h-5 mr-2" />
                Analyze Your Food
              </Link>
            </Button>
            <Button 
              asChild 
              size="lg" 
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 text-lg px-8 py-6 font-semibold"
            >
              <Link href="/about">
                <Waves className="w-5 h-5 mr-2" />
                Explore the Science
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12 text-sm">
            <div className="space-y-2">
              <div className="text-3xl font-display font-bold text-accent">528</div>
              <div className="text-muted-foreground">Solfeggio Hz</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-display font-bold text-primary">12</div>
              <div className="text-muted-foreground">TCM Meridians</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-display font-bold text-accent">7</div>
              <div className="text-muted-foreground">SCEPTER Steps</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}