import { motion } from "framer-motion";
import { FileText, Shield, Stamp, BarChart3, Zap, AlertCircle } from "lucide-react";

const documents = [
  { name: "CVV", icon: FileText, gradient: "from-primary/30 to-purple-500/30" },
  { name: "CTPP", icon: Shield, gradient: "from-purple-500/30 to-blue-500/30" },
  { name: "CIV", icon: FileText, gradient: "from-blue-500/30 to-cyan-500/30" },
  { name: "CIPP", icon: Stamp, gradient: "from-cyan-500/30 to-primary/30" },
  { name: "CNH", icon: FileText, gradient: "from-primary/30 to-purple-500/30" },
  { name: "CRLV", icon: FileText, gradient: "from-purple-500/30 to-blue-500/30" },
  { name: "NR", icon: AlertCircle, gradient: "from-blue-500/30 to-cyan-500/30" },
  { name: "MOPP", icon: BarChart3, gradient: "from-cyan-500/30 to-primary/30" },
  { name: "IBAMA", icon: Shield, gradient: "from-primary/30 to-purple-500/30" },
  { name: "INEMA", icon: Zap, gradient: "from-purple-500/30 to-blue-500/30" },
  { name: "NF", icon: FileText, gradient: "from-blue-500/30 to-cyan-500/30" },
  { name: "CRONOTACÓGRAFO", icon: BarChart3, gradient: "from-cyan-500/30 to-primary/30" },
];

export default function AcceptedDocuments() {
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
            Documentos Aceitos pelo <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">AutoChecker</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Suportamos uma ampla variedade de documentos essenciais para compliance e gestão operacional.
          </p>
        </motion.div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {documents.map((doc, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="group"
            >
              <div className={`relative p-1 rounded-full bg-gradient-to-br ${doc.gradient} hover:shadow-[0_0_20px_-5px_var(--color-primary)] transition-all duration-300`}>
                <div className="relative bg-[#0A0A15] rounded-full px-6 py-4 flex items-center justify-center gap-3 border border-white/10 group-hover:border-primary/50 transition-all">
                  <doc.icon className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-white font-bold text-sm whitespace-nowrap">{doc.name}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
