import { motion } from "framer-motion";
import { Scan, FileCheck, ShieldCheck, LayoutDashboard } from "lucide-react";

const features = [
  {
    icon: Scan,
    title: "Captação Inteligente",
    description: "Digitalize documentos físicos ou receba arquivos digitais com OCR avançado que extrai dados automaticamente.",
    gradient: "from-primary/20 to-purple-500/20"
  },
  {
    icon: FileCheck,
    title: "Validação Automática",
    description: "Cruze informações extraídas com regras de negócio personalizadas para aprovação instantânea.",
    gradient: "from-purple-500/20 to-blue-500/20"
  },
  {
    icon: ShieldCheck,
    title: "Autenticação Oficial",
    description: "Conecte-se a bases governamentais e privadas para verificar a veracidade e vigência dos documentos.",
    gradient: "from-blue-500/20 to-cyan-500/20"
  },
  {
    icon: LayoutDashboard,
    title: "Gestão Centralizada",
    description: "Dashboard completo para monitorar vencimentos, pendências e histórico de auditoria em tempo real.",
    gradient: "from-cyan-500/20 to-primary/20"
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-[#050510] relative">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Poder total sobre seus <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">processos documentais</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Uma suíte completa de ferramentas projetada para eliminar gargalos e garantir compliance total.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative p-1 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 hover:from-primary/50 hover:to-purple-500/50 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-2xl blur-xl" style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }}></div>
              
              <div className="relative h-full bg-[#0A0A15] rounded-xl p-8 border border-white/5 overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.gradient} blur-[60px] rounded-full -mr-10 -mt-10 opacity-50 group-hover:opacity-80 transition-opacity`}></div>
                
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
