'use client';

import { Mail, Phone, Instagram, Send } from 'lucide-react';
import { motion } from 'framer-motion';

export function Contact() {
  return (
    <section id="contato" className="py-24 bg-primary-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary-700 blur-[80px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[30%] h-[50%] rounded-full bg-primary-900 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-5/12"
          >
            <h2 className="text-sm font-bold tracking-widest text-accent-400 uppercase mb-3">Fale Conosco</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
              Pronto para escutar seu corpo?
            </h3>
            <p className="text-primary-100 text-lg mb-10 leading-relaxed font-light">
              Entre em contato para agendar sua sessão, tirar dúvidas sobre os tratamentos ou apenas dizer olá. Estamos aqui para ajudar você a alcançar o bem-estar.
            </p>

            <div className="space-y-6">
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="flex items-center group">
                <div className="w-12 h-12 rounded-full bg-primary-700 flex items-center justify-center mr-4 group-hover:bg-accent-500 transition-colors">
                  <Phone className="text-white" size={20} />
                </div>
                <div>
                  <p className="text-sm text-primary-200">WhatsApp / Telefone</p>
                  <p className="text-lg font-medium text-white">(11) 99999-9999</p>
                </div>
              </a>

              <a href="mailto:contato@miltonterapia.com.br" className="flex items-center group">
                <div className="w-12 h-12 rounded-full bg-primary-700 flex items-center justify-center mr-4 group-hover:bg-accent-500 transition-colors">
                  <Mail className="text-white" size={20} />
                </div>
                <div>
                  <p className="text-sm text-primary-200">E-mail</p>
                  <p className="text-lg font-medium text-white">contato@miltonterapia.com.br</p>
                </div>
              </a>

              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center group">
                <div className="w-12 h-12 rounded-full bg-primary-700 flex items-center justify-center mr-4 group-hover:bg-accent-500 transition-colors">
                  <Instagram className="text-white" size={20} />
                </div>
                <div>
                  <p className="text-sm text-primary-200">Instagram</p>
                  <p className="text-lg font-medium text-white">@milton.terapia</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <form className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl" onSubmit={(e) => e.preventDefault()}>
              <h4 className="text-2xl font-bold text-primary-900 mb-6">Envie uma mensagem</h4>

              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nome completo</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all text-gray-800 bg-gray-50 focus:bg-white"
                    placeholder="Seu nome"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all text-gray-800 bg-gray-50 focus:bg-white"
                    placeholder="seu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Como podemos ajudar?</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all resize-none text-gray-800 bg-gray-50 focus:bg-white"
                    placeholder="Escreva sua mensagem aqui..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-6 py-4 bg-accent-500 hover:bg-accent-600 text-white font-medium rounded-xl transition-colors shadow-lg shadow-accent-500/20 group"
                >
                  <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                  Enviar Mensagem
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
