import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image/Video Placeholder */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero-bg.jpg" 
          alt="AutoChecker Background" 
          className="w-full h-full object-cover"
        />
        {/* Overlay Gradient - Magenta -> Purple -> Deep Blue */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-[#11004F]/80 to-[#050510] z-10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,87,0.15),transparent_70%)] z-10"></div>
      </div>

      <div className="container relative z-20 px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-sm font-medium text-primary-foreground/80 mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Nova geração de validação documental
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-white leading-[1.1]">
            AutoChecker <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-blue-500">
              Automação Completa
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Elimine o trabalho manual e reduza riscos com uma plataforma inteligente para captação, organização e autenticação automática de documentos.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button 
              size="lg" 
              className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_-5px_var(--color-primary)] transition-all hover:scale-105"
            >
              Teste Agora
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="h-14 px-8 text-lg rounded-full border-white/20 bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 hover:border-white/40 transition-all"
            >
              <Play className="mr-2 w-5 h-5 fill-current" />
              Ver Demonstração
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Automind Logo - Top Right */}
      <motion.div
        initial={{ opacity: 0, x: 20, rotate: -10 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        className="absolute top-6 right-6 md:top-10 md:right-10 z-30 w-16 md:w-24 opacity-80 hover:opacity-100 transition-opacity duration-300"
      >
        <img 
          src="/images/automind-logo.png" 
          alt="Automind Logo" 
          className="w-full h-auto drop-shadow-[0_0_15px_rgba(255,0,87,0.3)]"
        />
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-white/50">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
      </motion.div>
    </section>
  );
}
