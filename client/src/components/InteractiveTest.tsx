import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { CheckCircle2, FileText, Loader2, UploadCloud } from "lucide-react";
import { useState } from "react";

export default function InteractiveTest() {
  const [step, setStep] = useState<"upload" | "processing" | "result">("upload");

  const handleUpload = () => {
    setStep("processing");
    setTimeout(() => {
      setStep("result");
    }, 2500);
  };

  return (
    <section className="py-24 bg-[#050510] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Experimente o <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">AutoChecker</span> agora
          </h2>
          <p className="text-gray-400 text-lg">
            Faça o upload de um documento e veja nossa IA extrair e validar os dados em segundos.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-[#0A0A15]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            {/* Decorative Top Bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-purple-500 to-blue-500"></div>

            {step === "upload" && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-xl p-12 hover:border-primary/50 hover:bg-white/5 transition-all cursor-pointer group"
                onClick={handleUpload}
              >
                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <UploadCloud className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Arraste e solte ou clique para enviar</h3>
                <p className="text-gray-500 text-sm mb-6">Suporta PDF, JPG e PNG (Max 10MB)</p>
                <Button className="bg-white text-black hover:bg-gray-200 rounded-full px-8">
                  Selecionar Arquivo
                </Button>
              </motion.div>
            )}

            {step === "processing" && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <div className="relative w-24 h-24 mb-8">
                  <div className="absolute inset-0 border-4 border-white/10 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"></div>
                  <Loader2 className="absolute inset-0 m-auto w-10 h-10 text-primary animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Analisando Documento...</h3>
                <p className="text-gray-400">Nossa IA está extraindo e validando os dados.</p>
                
                <div className="w-full max-w-md mt-8 space-y-2">
                  <div className="flex justify-between text-xs text-gray-500 uppercase tracking-wider">
                    <span>OCR</span>
                    <span className="text-green-400">Concluído</span>
                  </div>
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2 }}
                      className="h-full bg-primary"
                    ></motion.div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 uppercase tracking-wider pt-2">
                    <span>Validação</span>
                    <span className="text-primary animate-pulse">Processando...</span>
                  </div>
                </div>
              </motion.div>
            )}

            {step === "result" && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
                    <FileText className="w-5 h-5 text-primary" />
                    <span className="font-medium text-white">CNH_Digital.pdf</span>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Status</span>
                      <span className="px-2 py-1 rounded bg-green-500/20 text-green-400 text-xs font-bold border border-green-500/30">VÁLIDO</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Score de Fraude</span>
                      <span className="text-white font-mono">0.02% (Baixo)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Tempo de Análise</span>
                      <span className="text-white font-mono">1.2s</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    Dados Extraídos
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black/40 p-3 rounded border border-white/5">
                      <div className="text-xs text-gray-500 mb-1">Nome</div>
                      <div className="text-sm text-white font-medium">JOÃO DA SILVA</div>
                    </div>
                    <div className="bg-black/40 p-3 rounded border border-white/5">
                      <div className="text-xs text-gray-500 mb-1">CPF</div>
                      <div className="text-sm text-white font-medium">123.456.789-00</div>
                    </div>
                    <div className="bg-black/40 p-3 rounded border border-white/5">
                      <div className="text-xs text-gray-500 mb-1">Categoria</div>
                      <div className="text-sm text-white font-medium">AB</div>
                    </div>
                    <div className="bg-black/40 p-3 rounded border border-white/5">
                      <div className="text-xs text-gray-500 mb-1">Validade</div>
                      <div className="text-sm text-green-400 font-medium">12/2028</div>
                    </div>
                  </div>

                  <Button 
                    className="w-full mt-4 bg-primary hover:bg-primary/90 text-white"
                    onClick={() => setStep("upload")}
                  >
                    Testar Outro Documento
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
