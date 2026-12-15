import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import img1 from '../assets/ThreeFolders-01.jpg';
import img2 from '../assets/ThreeFolders-02.jpg';
import img3 from '../assets/ThreeFolders-03.jpg';
import img4 from '../assets/ThreeFolders-04.jpg';
import img5 from '../assets/ThreeFolders-05.jpg';
import img6 from '../assets/ThreeFolders-06.jpg';
import img7 from '../assets/ThreeFolders-07.jpg';
import img8 from '../assets/ThreeFolders-08.jpg';
import img9 from '../assets/ThreeFolders-09.jpg';
import img10 from '../assets/ThreeFolders-10.jpg';
import img11 from '../assets/ThreeFolders-11.jpg';
import img12 from '../assets/ThreeFolders-12.jpg';
import img13 from '../assets/ThreeFolders-13.jpg';
import img14 from '../assets/ThreeFolders-14.jpg';
import img15 from '../assets/ThreeFolders-15.jpg';
import img16 from '../assets/ThreeFolders-16.jpg';

interface ThreeFoldersProjectPageProps {
  onBack: () => void;
}

const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15, img16];

export function ThreeFoldersProjectPage({ onBack }: ThreeFoldersProjectPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.98 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen pt-20 pb-32"
    >
      {/* Header */}
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
        <button
          onClick={onBack}
          className="flex items-center gap-2 sm:gap-3 text-white/60 hover:text-[#c1ff72] transition-colors mb-8 sm:mb-12 group min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="uppercase tracking-wider text-sm sm:text-base">Back to Client Works</span>
        </button>

        {/* Project Title */}
        <div className="mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4 sm:mb-6">
              <span className="text-xs sm:text-sm text-white/40 font-bold uppercase tracking-[0.3em]">
                Brand Identity
              </span>
              <span className="text-white/20">&middot;</span>
              <span className="text-xs sm:text-sm text-white/40 font-bold uppercase tracking-wider">
                2026
              </span>
              <span className="text-white/20">&middot;</span>
              <span className="bg-[#c1ff72] text-black px-2 sm:px-3 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em]">
                Completed
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-6xl lg:text-8xl font-bold mb-4 sm:mb-6 leading-[1.1] uppercase">
              3FOLDS
            </h1>
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/70 mb-4 sm:mb-6 uppercase tracking-wide">
              Creative Consultancy
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/60 max-w-3xl leading-relaxed uppercase tracking-wide">
              A MENA-born creative consultancy that turns individual insight into collective momentum, built on one method: Inspire, Integrate, Influence.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Images */}
      {images.map((img, idx) => (
        <div key={idx} className="container mx-auto max-w-7xl px-4 sm:px-6 mb-2 sm:mb-3">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden bg-zinc-900"
          >
            <div className="aspect-[16/9]">
              <ImageWithFallback
                src={img}
                alt={`3FOLDS ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      ))}

      {/* Closing statement */}
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center py-24 sm:py-32 md:py-40">
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-[1.2]">
            If My Work Doesn't Convince You,<br />
            <span className="text-[#c1ff72]">Nothing Will.</span>
          </h2>
        </div>
      </div>
    </motion.div>
  );
}