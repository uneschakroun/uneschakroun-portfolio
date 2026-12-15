import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import sharjahCover from '../assets/Sharjah.png';
import sharjah01 from '../assets/Sharjah-01.png';

interface SharjahProjectPageProps {
  onBack: () => void;
}

export function SharjahProjectPage({ onBack }: SharjahProjectPageProps) {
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

        {/* Project Info — TOP */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="border border-white/10 p-6 sm:p-8 md:p-12 mb-12 sm:mb-16"
        >
          {/* Badge */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[2px] w-12 sm:w-16 bg-[#c1ff72]"></div>
            <span className="text-xs sm:text-sm text-white/40 uppercase tracking-[0.3em] font-bold">
              International Work · 2025
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold uppercase leading-[1.1] mb-4">
            Sharjah<br />
            <span className="text-[#c1ff72]">SRTIP</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-white/60 uppercase tracking-wide leading-relaxed mb-10">
            Strategic rebranding for the most ambitious innovation park in the UAE.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-white/10 pt-8 mb-10">
            <div>
              <p className="text-xs text-white/30 uppercase tracking-[0.2em] mb-1">Year</p>
              <p className="text-lg font-bold text-white">2025</p>
            </div>
            <div>
              <p className="text-xs text-white/30 uppercase tracking-[0.2em] mb-1">Category</p>
              <p className="text-lg font-bold text-white">Branding</p>
            </div>
            <div>
              <p className="text-xs text-white/30 uppercase tracking-[0.2em] mb-1">Client</p>
              <p className="text-lg font-bold text-white">SRTIP</p>
            </div>
            <div>
              <p className="text-xs text-white/30 uppercase tracking-[0.2em] mb-1">Location</p>
              <p className="text-lg font-bold text-white">Sharjah, UAE</p>
            </div>
          </div>

          <div className="h-[1px] w-full bg-white/10 mb-10"></div>

          {/* About */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[2px] w-8 bg-[#c1ff72]"></div>
              <span className="text-xs text-white/40 uppercase tracking-[0.3em] font-bold">About the Project</span>
            </div>
            <p className="text-sm sm:text-base text-white/60 uppercase tracking-wide leading-relaxed mb-4">
              Sharjah Research, Technology and Innovation Park needed a new rebrand — building a solid brand architecture that reflects consistency across all digital and print platforms.
            </p>
            <p className="text-sm sm:text-base text-white/60 uppercase tracking-wide leading-relaxed">
              My role was to give a soul to the DNA of this brand — starting from the existing logo, I built a visual system that not only organizes but communicates Sharjah's identity as an innovation hub of the Arab world.
            </p>
          </div>

          <div className="h-[1px] w-full bg-white/10 mb-10"></div>

          {/* Role */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[2px] w-8 bg-[#c1ff72]"></div>
              <span className="text-xs text-white/40 uppercase tracking-[0.3em] font-bold">My Role</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['Visual Identity', 'Brand Architecture', 'Brand Guidelines'].map((role) => (
                <div key={role} className="border border-white/10 p-4">
                  <p className="text-xs sm:text-sm text-white/60 uppercase tracking-wide font-bold">{role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="h-[1px] w-full bg-white/10 mb-10"></div>

          {/* Statement */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase leading-tight">
            A brand that isn't seen —<br />
            <span className="text-[#c1ff72]">it's felt.</span>
          </h2>
        </motion.div>

        {/* Cover Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 sm:mb-8"
        >
          <div className="border border-white/10 overflow-hidden">
            <img src={sharjahCover} alt="Sharjah SRTIP Cover" className="w-full object-cover" />
          </div>
        </motion.div>

        {/* Project Image 01 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mb-6 sm:mb-8"
        >
          <div className="border border-white/10 overflow-hidden">
            <img src={sharjah01} alt="Sharjah SRTIP 01" className="w-full object-cover" />
          </div>
        </motion.div>

      </div>
    </div>
  );
}