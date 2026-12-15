import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import logo01 from '../assets/LogoDesign-01.png';
import logo02 from '../assets/LogoDesign-02.png';
import logo03 from '../assets/LogoDesign-03.png';
import logo04 from '../assets/LogoDesign-04.png';
import logo05 from '../assets/LogoDesign-05.png';
import logo06 from '../assets/LogoDesign-06.png';
import logo07 from '../assets/LogoDesign-07.png';
import logo08 from '../assets/LogoDesign-08.png';
import logo09 from '../assets/LogoDesign-09.png';
import logo10 from '../assets/LogoDesign-10.png';

interface LogoDesignProjectPageProps {
  onBack: () => void;
}

const images = [logo01, logo02, logo03, logo04, logo05, logo06, logo07, logo08, logo09, logo10];

export function LogoDesignProjectPage({ onBack }: LogoDesignProjectPageProps) {
  return (
    <div className="min-h-screen bg-black text-white px-4 sm:px-6 pt-24 md:pt-32 pb-20">
      <div className="container mx-auto max-w-7xl">

        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          onClick={onBack}
          className="flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 uppercase tracking-widest text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </motion.button>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 sm:mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[2px] w-12 sm:w-16 bg-[#c1ff72]"></div>
            <span className="text-xs sm:text-sm text-white/40 uppercase tracking-[0.3em] font-bold">
              Selected Works
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold uppercase leading-[1.1] mb-4">
            Logo <span className="text-[#c1ff72]">Design</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/60 uppercase tracking-wide leading-relaxed max-w-2xl">
            A selection of logos and brand marks.
          </p>
        </motion.div>

        {/* Images */}
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="mb-6 sm:mb-8"
          >
            <div className="border border-white/10 overflow-hidden">
              <img
                src={img}
                alt={`Logo Design ${String(i + 1).padStart(2, '0')}`}
                className="w-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
        ))}

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center py-24 sm:py-32 md:py-40"
        >
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase leading-[1.2]">
            If My Work Doesn't Convince You,<br />
            <span className="text-[#c1ff72]">Nothing Will.</span>
          </h2>
        </motion.div>

      </div>
    </div>
  );
}