'use client';

import { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import { Clock, DollarSign, ChevronLeft, ChevronRight, CalendarCheck } from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'Massagem Relaxante',
    description: 'Movimentos suaves e contínuos que promovem profundo relaxamento muscular e mental, aliviando o estresse do dia a dia.',
    duration: '60 min',
    price: '120',
  },
  {
    id: 2,
    title: 'Drenagem Linfática',
    description: 'Técnica de massagem manual que estimula o sistema linfático, reduzindo o inchaço e auxiliando na eliminação de toxinas.',
    duration: '60 min',
    price: '150',
  },
  {
    id: 3,
    title: 'Massagem Terapêutica',
    description: 'Foco na liberação de pontos de tensão e alívio de dores crônicas ou agudas nas costas e pescoço.',
    duration: '90 min',
    price: '180',
  },
  {
    id: 4,
    title: 'Shiatsu',
    description: 'Pressão com os dedos em pontos específicos para reequilibrar a energia vital do corpo, trazendo bem-estar e harmonia.',
    duration: '60 min',
    price: '140',
  },
  {
    id: 5,
    title: 'Pedras Quentes',
    description: 'Terapia relaxante profunda que utiliza o calor das pedras basálticas para soltar toda e qualquer tensão acumulada.',
    duration: '90 min',
    price: '200',
  },
];

export function ServicesCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const getWhatsAppLink = (serviceName: string) => {
    const text = encodeURIComponent(`Olá, gostaria de agendar uma sessão de ${serviceName}.`);
    return `https://wa.me/5511999999999?text=${text}`;
  };

  return (
    <section id="massagens" className="py-24 bg-primary-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-200/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-accent-600 uppercase mb-3">Nossos Serviços</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-primary-900 mb-6">Tratamentos Especiais</h3>
          <p className="text-gray-600 text-lg">
            Escolha a terapia ideal para o seu momento e agende sua sessão com facilidade.
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden cursor-grab active:cursor-grabbing pb-8" ref={emblaRef}>
            <div className="flex -ml-4">
              {services.map((service, index) => (
                <div key={service.id} className="min-w-0 flex-none w-full md:w-1/2 lg:w-1/3 pl-4">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white rounded-3xl p-8 h-full flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow duration-300 border border-gray-100"
                  >
                    <h4 className="text-2xl font-bold text-primary-900 mb-3">{service.title}</h4>
                    <p className="text-gray-600 mb-8 flex-grow leading-relaxed">{service.description}</p>

                    <div className="bg-primary-50/80 rounded-2xl p-5 mb-8">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center text-gray-700 font-medium">
                          <Clock className="w-5 h-5 mr-3 text-accent-500" />
                          <span>Duração</span>
                        </div>
                        <span className="font-semibold text-primary-900">{service.duration}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-gray-700 font-medium">
                          <DollarSign className="w-5 h-5 mr-3 text-accent-500" />
                          <span>Investimento</span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-medium text-gray-500 mr-1">R$</span>
                          <span className="text-2xl font-bold text-primary-900">{service.price}</span>
                        </div>
                      </div>
                    </div>

                    <a
                      href={getWhatsAppLink(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex justify-center items-center py-4 bg-primary-800 hover:bg-primary-900 text-white font-medium rounded-xl transition-colors group"
                    >
                      <CalendarCheck className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                      Agendar Agora
                    </a>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center mt-8 gap-4">
            <button
              className="p-3 rounded-full bg-white text-primary-900 shadow-md hover:bg-primary-50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-300 cursor-pointer"
              onClick={scrollPrev}
              aria-label="Serviço anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              className="p-3 rounded-full bg-white text-primary-900 shadow-md hover:bg-primary-50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-300 cursor-pointer"
              onClick={scrollNext}
              aria-label="Próximo serviço"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
