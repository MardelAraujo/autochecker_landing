import { motion } from "framer-motion";
import { Code2, Database, Cloud, Zap } from "lucide-react";

const integrationStacks = [
  { icon: Code2, label: "REST API", color: "from-blue-400 to-blue-600" },
  { icon: Database, label: "Webhooks", color: "from-purple-400 to-purple-600" },
  { icon: Cloud, label: "Cloud", color: "from-cyan-400 to-cyan-600" },
  { icon: Zap, label: "Real-time", color: "from-pink-400 to-pink-600" },
];

export default function Integrations() {
  return (
    <section className="py-24 bg-[#050510] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary/10 blur-[100px] rounded-full"></div>
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-purple-500/10 blur-[100px] rounded-full"></div>

      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
                Integração <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Fácil</span>
              </h2>
              <p className="text-xl text-gray-400 font-light">
                Documentação completa e suporte 24/7
              </p>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed">
              Com arquitetura modular e recursos no-code, o AutoChecker oferece uma documentação técnica abrangente e suporte contínuo. Integre-se ao seu sistema ERP existente por meio de nossa API robusta, sincronize dados em tempo real via webhooks e aproveite todos os recursos disponíveis.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Code2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">REST API Completa</h4>
                  <p className="text-gray-400 text-sm">Endpoints bem documentados para todas as operações</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Zap className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Webhooks em Tempo Real</h4>
                  <p className="text-gray-400 text-sm">Receba notificações instantâneas de eventos importantes</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Cloud className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Infraestrutura Escalável</h4>
                  <p className="text-gray-400 text-sm">Suporte para alto volume de requisições e dados</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Atomic Orbital Animation */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative w-full h-96 flex items-center justify-center"
          >
            {/* Outer Orbital Ring */}
            <svg
              className="absolute w-80 h-80 pointer-events-none"
              viewBox="0 0 400 400"
              style={{ filter: "drop-shadow(0 0 20px rgba(255, 0, 87, 0.1))" }}
            >
              <circle
                cx="200"
                cy="200"
                r="180"
                fill="none"
                stroke="url(#gradientOuter)"
                strokeWidth="1.5"
                strokeDasharray="5,5"
                opacity="0.5"
              />
              <circle
                cx="200"
                cy="200"
                r="120"
                fill="none"
                stroke="url(#gradientInner)"
                strokeWidth="1.5"
                strokeDasharray="5,5"
                opacity="0.5"
              />
              <defs>
                <linearGradient id="gradientOuter" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF0057" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#8B0E7A" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="gradientInner" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B0E7A" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#11004F" stopOpacity="0.3" />
                </linearGradient>
              </defs>
            </svg>

            {/* Nucleus - Central API Circle */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute z-20 w-40 h-40 rounded-full bg-gradient-to-br from-purple-900/60 to-primary/40 border-2 border-primary/50 flex items-center justify-center backdrop-blur-sm shadow-[0_0_30px_rgba(255,0,87,0.3)]"
            >
              <div className="text-center">
                <div className="text-4xl font-display font-bold text-white">API</div>
                <div className="text-xs text-gray-300 mt-1">Ready to Integrate</div>
              </div>
            </motion.div>

            {/* Electrons - Stack Icons in Orbit */}
            {integrationStacks.map((stack, index) => {
              const totalIcons = integrationStacks.length;
              const angle = (index / totalIcons) * 360;

              return (
                <motion.div
                  key={index}
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    position: "absolute",
                    width: "320px",
                    height: "320px",
                    left: "50%",
                    top: "50%",
                    marginLeft: "-160px",
                    marginTop: "-160px",
                  }}
                  className="z-10"
                >
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 15,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "0",
                      marginLeft: "-24px",
                      transformOrigin: "0 160px",
                      transform: `rotate(${angle}deg)`,
                    }}
                    className="w-12 h-12"
                  >
                    <div className={`w-full h-full rounded-full bg-gradient-to-br ${stack.color} flex items-center justify-center border border-white/30 shadow-lg hover:shadow-[0_0_20px_rgba(255,0,87,0.6)] transition-all cursor-pointer group`}>
                      <stack.icon className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-xs font-medium text-gray-400 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                      {stack.label}
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
