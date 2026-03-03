'use client';

import { MapPin, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';

const address = 'Rua Bernardino de Campos, 123 - Centro, São Paulo - SP';
const mapsUrl = 'https://maps.app.goo.gl/example';

export function Location() {
  return (
    <section id="localizacao" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-accent-600 uppercase mb-3">Como Chegar</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-primary-900 mb-6">Venha nos visitar</h3>
          <p className="text-gray-600 text-lg">
            Nosso espaço está localizado em uma região de fácil acesso, preparado para receber você com todo conforto.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-0 items-stretch bg-primary-50 rounded-3xl overflow-hidden shadow-sm border border-gray-100">
          {/* Map */}
          <div className="w-full lg:w-3/5 h-[400px] lg:h-[500px] relative">
            <iframe
              title="Mapa de Localização"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117006.01255562098!2d-46.721136450000004!3d-23.588241449999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5a2b2ed7f3a1%3A0xab35da2f5b44ec4b!2zU8OjbyBQYXVsbywgU1A!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center"
          >
            <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent-100/80 text-accent-600 mb-6">
              <MapPin size={32} />
              <span className="absolute inset-0 rounded-full border border-accent-400 animate-ping opacity-50" />
            </div>

            <h4 className="text-2xl font-bold text-primary-900 mb-4">Milton Terapia</h4>

            <div className="mb-8 p-6 bg-white rounded-2xl shadow-sm">
              <p className="text-gray-700 leading-relaxed font-medium">{address}</p>
              <p className="text-sm text-gray-500 mt-2">
                Próximo à estação central do metrô. Temos estacionamento conveniado.
              </p>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-4 text-base font-medium text-white bg-primary-800 rounded-xl hover:bg-primary-900 transition-colors shadow-md group"
            >
              <Navigation className="w-5 h-5 mr-2 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              Abrir no Google Maps
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
