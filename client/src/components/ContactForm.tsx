import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Loader2, Mail, Building2 } from "lucide-react";
import { useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [formData, setFormData] = useState({ email: "", company: "" });
  const [errors, setErrors] = useState({ email: "", company: "" });

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors = { email: "", company: "" };
    let isValid = true;

    if (!formData.email.trim()) {
      newErrors.email = "Email é obrigatório";
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Email inválido";
      isValid = false;
    }

    if (!formData.company.trim()) {
      newErrors.company = "Nome da empresa é obrigatório";
      isValid = false;
    } else if (formData.company.trim().length < 2) {
      newErrors.company = "Nome da empresa deve ter pelo menos 2 caracteres";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      setFormState("error");
      setTimeout(() => setFormState("idle"), 3000);
      return;
    }

    setFormState("loading");

    // Simular envio de dados
    setTimeout(() => {
      setFormState("success");
      setFormData({ email: "", company: "" });
      setErrors({ email: "", company: "" });

      // Resetar para estado inicial após 4 segundos
      setTimeout(() => {
        setFormState("idle");
      }, 4000);
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-md"
    >
      {formState === "idle" && (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Input */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
              <Mail className="w-5 h-5" />
            </div>
            <input
              type="email"
              placeholder="seu@email.com"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: "" });
              }}
              className={`w-full pl-12 pr-4 py-3 rounded-lg bg-white/5 border transition-all placeholder-gray-500 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                errors.email ? "border-red-500/50" : "border-white/10 hover:border-white/20"
              }`}
            />
            {errors.email && (
              <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.email}
              </p>
            )}
          </div>

          {/* Company Input */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
              <Building2 className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="Nome da sua empresa"
              value={formData.company}
              onChange={(e) => {
                setFormData({ ...formData, company: e.target.value });
                if (errors.company) setErrors({ ...errors, company: "" });
              }}
              className={`w-full pl-12 pr-4 py-3 rounded-lg bg-white/5 border transition-all placeholder-gray-500 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                errors.company ? "border-red-500/50" : "border-white/10 hover:border-white/20"
              }`}
            />
            {errors.company && (
              <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.company}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full h-12 rounded-lg bg-primary hover:bg-primary/90 text-white font-bold shadow-lg hover:shadow-[0_0_20px_-5px_var(--color-primary)] transition-all"
          >
            Solicitar Demonstração
          </Button>

          <p className="text-xs text-gray-500 text-center">
            Responderemos em até 24 horas
          </p>
        </form>
      )}

      {formState === "loading" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-8 space-y-4"
        >
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 border-4 border-white/10 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"></div>
          </div>
          <p className="text-gray-300 font-medium">Processando...</p>
        </motion.div>
      )}

      {formState === "success" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-8 space-y-4 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <CheckCircle2 className="w-12 h-12 text-green-400" />
          </motion.div>
          <div>
            <p className="text-white font-bold mb-1">Obrigado!</p>
            <p className="text-gray-400 text-sm">
              Recebemos sua solicitação. Em breve entraremos em contato.
            </p>
          </div>
        </motion.div>
      )}

      {formState === "error" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-8 space-y-4 text-center"
        >
          <AlertCircle className="w-12 h-12 text-red-400" />
          <div>
            <p className="text-white font-bold mb-1">Erro na validação</p>
            <p className="text-gray-400 text-sm">
              Verifique os campos e tente novamente.
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
