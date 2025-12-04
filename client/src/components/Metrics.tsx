import { motion } from "framer-motion";

const metrics = [
  { value: "98%", label: "Acurácia", color: "text-primary" },
  { value: "30x", label: "Mais Rápido", color: "text-purple-400" },
  { value: "+160h", label: "Economizadas/mês", color: "text-blue-400" },
  { value: "100%", label: "Mitigação de Fraude", color: "text-green-400" },
];

export default function Metrics() {
  return (
    <section className="py-20 bg-[#050510] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center group"
            >
              <div className={`text-5xl md:text-6xl font-display font-bold mb-2 ${metric.color} drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]`}>
                {metric.value}
              </div>
              <div className="text-sm md:text-base text-gray-400 font-medium uppercase tracking-wider group-hover:text-white transition-colors">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
