import { motion, AnimatePresence } from "framer-motion";
import { Upload, Zap, Shield, BarChart3, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const slides = [
  {
    title: "Envie os Documentos",
    description: "Faça upload de documentos individuais ou em lotes, em PDF, imagem ou via captação multicanal.",
    icon: Upload,
    gradient: "from-primary/20 to-purple-500/20",
  },
  {
    title: "Leitura e Extração Automática",
    description: "A plataforma identifica e extrai automaticamente todos os dados necessários dos documentos enviados.",
    icon: Zap,
    gradient: "from-purple-500/20 to-blue-500/20",
  },
  {
    title: "Autenticação Oficial em Segundos",
    description: "Os documentos são verificados e autenticados junto às plataformas e órgãos emissores.",
    icon: Shield,
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Cadastro e Gestão Inteligente",
    description: "O AutoChecker transforma tudo em cadastro estruturado, pronto para alertas, dashboards e gestão completa.",
    icon: BarChart3,
    gradient: "from-cyan-500/20 to-primary/20",
  },
];

export default function HowItWorks() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <section className="py-24 bg-[#050510] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 blur-[100px] rounded-full"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 blur-[100px] rounded-full"></div>

      <div className="container px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Como o AutoChecker <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Funciona na Prática</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Conheça o fluxo completo de validação e autenticação de documentos em 4 etapas simples.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="max-w-4xl mx-auto">
          {/* Main Slide */}
          <div className="relative mb-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className={`bg-gradient-to-br ${slide.gradient} border border-white/10 rounded-2xl p-12 md:p-16 text-center backdrop-blur-sm`}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-8"
                >
                  <Icon className="w-12 h-12 text-primary" />
                </motion.div>

                <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                  {slide.title}
                </h3>

                <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
                  {slide.description}
                </p>

                {/* Step Counter */}
                <div className="mt-8 flex items-center justify-center gap-2">
                  <span className="text-primary font-bold text-2xl">{currentSlide + 1}</span>
                  <span className="text-gray-500">/</span>
                  <span className="text-gray-500 text-2xl">{slides.length}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between gap-4 mb-8">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-primary/50 hover:bg-white/10 transition-all group"
            >
              <ChevronLeft className="w-6 h-6 text-gray-400 group-hover:text-primary transition-colors" />
            </button>

            <div className="flex gap-2">
              {slides.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => goToSlide(index)}
                  animate={{
                    width: currentSlide === index ? 32 : 8,
                    backgroundColor: currentSlide === index ? "rgb(255, 0, 87)" : "rgba(255, 255, 255, 0.1)",
                  }}
                  transition={{ duration: 0.3 }}
                  className="h-2 rounded-full transition-all"
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-primary/50 hover:bg-white/10 transition-all group"
            >
              <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-primary transition-colors" />
            </button>
          </div>

          {/* Slide Indicators with Titles */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {slides.map((s, index) => (
              <motion.button
                key={index}
                onClick={() => goToSlide(index)}
                whileHover={{ scale: 1.05 }}
                className={`p-3 rounded-lg border transition-all text-sm font-medium ${
                  currentSlide === index
                    ? "bg-primary/20 border-primary/50 text-primary"
                    : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20"
                }`}
              >
                {s.title}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
