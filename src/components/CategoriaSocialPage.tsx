import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { GlitchText } from './GlitchText';

interface CategoriaSocialPageProps {
  onBack: () => void;
  onClientClick: (clientId: string) => void;
}

const clients = [
  {
    id: 'social-client-1',
    name: 'Cliente 01',
    image: 'https://picsum.photos/seed/social1/800/500',
    tags: ['Instagram', 'Feed Design', 'Reels'],
    year: '2025',
    description: 'Gestión visual completa de redes sociales con estrategia de contenido.',
  },
  {
    id: 'social-client-2',
    name: 'Cliente 02',
    image: 'https://picsum.photos/seed/social2/800/500',
    tags: ['LinkedIn', 'Stories', 'Branding Digital'],
    year: '2025',
    description: 'Presencia digital coherente que refleja los valores de la marca.',
  },
  {
    id: 'social-client-3',
    name: 'Cliente 03',
    image: 'https://picsum.photos/seed/social3/800/500',
    tags: ['TikTok', 'Contenido Visual', 'Campañas'],
    year: '2025',
    description: 'Diseño de contenido viral adaptado a cada plataforma digital.',
  },
];

export function CategoriaSocialPage({ onBack, onClientClick }: CategoriaSocialPageProps) {
  return (
    <div className="min-h-screen bg-black text-white px-4 sm:px-6 pt-24 md:pt-32 pb-20">
      <div className="container mx-auto max-w-7xl">

        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          onClick={onBack}
          className="flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 uppercase tracking-widest text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-12 sm:mb-16 md:mb-20 border border-white/10 p-6 sm:p-8 md:p-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[2px] w-12 sm:w-16 bg-[#c1ff72]"></div>
            <span className="text-xs sm:text-sm text-white/40 uppercase tracking-[0.3em] font-bold">Trabajo Regional</span>
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold uppercase leading-[1] mb-6">
            Redes Sociales
          </h1>
          <p className="text-sm sm:text-base text-white/50 max-w-2xl uppercase tracking-wide leading-relaxed mb-8">
            El contenido visual es el primer mensaje que recibe tu audiencia. Diseño piezas que detienen el scroll y comunican tu marca en segundos.
          </p>
          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-[#c1ff72]">3</p>
              <p className="text-xs text-white/30 uppercase tracking-[0.2em] mt-1">Proyectos</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-[#c1ff72]">2025</p>
              <p className="text-xs text-white/30 uppercase tracking-[0.2em] mt-1">Año</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-[#c1ff72]">100%</p>
              <p className="text-xs text-white/30 uppercase tracking-[0.2em] mt-1">Satisfacción</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-6 sm:mb-8"
        >
          <div className="flex items-center gap-4">
            <div className="h-[2px] w-8 bg-[#c1ff72]"></div>
            <span className="text-xs sm:text-sm text-white/40 uppercase tracking-[0.3em] font-bold">Elige un Proyecto</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:gap-8">
          {clients.map((client, i) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              onClick={() => onClientClick(client.id)}
              className="group cursor-pointer border border-white/10 hover:border-[#c1ff72]/50 transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-[16/9]">
                <img src={client.image} alt={client.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-50" />
              </div>
              <div className="p-5 sm:p-6 md:p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-[10px] sm:text-xs text-[#c1ff72] font-bold uppercase tracking-[0.3em] block mb-2">
                      Redes Sociales · {client.year}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold uppercase group-hover:text-[#c1ff72] transition-colors">
                      <GlitchText>{client.name}</GlitchText>
                    </h3>
                  </div>
                  <ArrowUpRight className="w-6 h-6 text-white/20 group-hover:text-[#c1ff72] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 mt-1 shrink-0" />
                </div>
                <p className="text-xs sm:text-sm text-white/40 uppercase tracking-wide leading-relaxed mb-4">{client.description}</p>
                <div className="flex flex-wrap gap-2">
                  {client.tags.map((tag) => (
                    <span key={tag} className="text-[10px] sm:text-xs text-white/30 border border-white/10 px-3 py-1 uppercase tracking-wider">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}