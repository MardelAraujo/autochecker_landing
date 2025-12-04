import { motion } from "framer-motion";
import ContactForm from "./ContactForm";

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-900 to-[#050510] z-0"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/grid-pattern.svg')] opacity-10 z-0"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/30 blur-[100px] rounded-full"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/30 blur-[100px] rounded-full"></div>

      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
              Torne sua operação mais <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">eficiente e segura</span>
            </h2>
            
            <p className="text-xl text-white/80 mb-8 font-light">
              Junte-se a empresas que reduziram em 97% o tempo de validação documental com o AutoChecker.
            </p>

            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3 text-white/90">
                <div className="w-2 h-2 rounded-full bg-white/50"></div>
                Implementação em menos de 48 horas
              </li>
              <li className="flex items-center gap-3 text-white/90">
                <div className="w-2 h-2 rounded-full bg-white/50"></div>
                Suporte técnico 24/7 dedicado
              </li>
              <li className="flex items-center gap-3 text-white/90">
                <div className="w-2 h-2 rounded-full bg-white/50"></div>
                Garantia de ROI em 90 dias
              </li>
            </ul>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-white mb-2">Solicite uma Demonstração</h3>
            <p className="text-gray-300 text-sm mb-6">
              Preencha seus dados e um especialista entrará em contato para agendar sua demonstração personalizada.
            </p>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
