import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  ACADEMY_BRAND,
  CAMP_SESSIONS,
  CampSessionId,
  PRIMARY_CAMP,
  WINTER_CAMP_INFO,
  getCampSessionById,
} from '../utils/academyData';
import { CourtImage } from './CourtImage';
import { FlowingBackgroundCanvas } from './FlowingBackgroundCanvas';
import { Tilt3DCard } from './Tilt3DCard';

export function HeroSection() {
  const [selectedCampId, setSelectedCampId] = useState<CampSessionId>(PRIMARY_CAMP.id);
  const selectedCamp = getCampSessionById(selectedCampId);

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const courtSvgY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const posterY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const posterRotateY = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const posterScale = useTransform(scrollYProgress, [0, 1], [1, 0.965]);
  const haloRotate = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const quoteLiftY = useTransform(scrollYProgress, [0, 1], [0, -16]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-[90vh] flex items-center bg-[#F7F5F0] text-[#15131C] overflow-hidden pt-24 sm:pt-28 pb-14 sm:pb-18 lg:pb-22"
    >
      {/* Interactive Three.js 3D Moving Flowing Silk Surface */}
      <FlowingBackgroundCanvas
        intensity={1.05}
        className="absolute inset-0 w-full h-full z-0"
      />

      {/* Soft Sunlit Pearl & Gold Atmosphere Bridging Hero Into Adjacent Sections */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[1] bg-[radial-gradient(ellipse_at_74%_44%,rgba(229,178,64,0.18)_0%,rgba(91,47,166,0.06)_40%,rgba(247,245,240,0.04)_76%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 pointer-events-none z-[1] bg-gradient-to-b from-transparent to-[#F7F5F0]/88"
      />

      {/* Quiet Architectural Court Arc Framing the Showcase Area Only */}
      <motion.svg
        style={{ y: courtSvgY }}
        aria-hidden="true"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 z-[2] w-full h-full pointer-events-none opacity-65 will-change-transform"
      >
        <path d="M 1440 120 A 420 420 0 0 0 1440 780" stroke="#E5B240" strokeOpacity="0.28" strokeWidth="1.5" />
      </motion.svg>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 lg:gap-x-12 gap-y-7 items-center">
          {/* Block A (Left Top on Desktop, Top on Mobile): Eyebrow + Session Switcher + Headline + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:col-start-1 lg:row-start-1"
          >
            {/* Official Crest Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-[#E5B240] bg-[#15131C] shrink-0">
                <img
                  src={ACADEMY_BRAND.logoSrc}
                  alt={ACADEMY_BRAND.logoAlt}
                  className="w-full h-full object-contain scale-[1.15]"
                />
              </span>
              <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#5B2FA6]">
                {selectedCamp.eyebrow}
              </p>
            </div>

            {/* Interactive Camp Session Selector (Prioritizing Second Camp Dec 28–31) */}
            <div
              role="tablist"
              aria-label="Winter camp sessions"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#FFFFFF]/95 border border-[#15131C]/12 shadow-xs mb-5"
            >
              {CAMP_SESSIONS.map((camp) => {
                const isSelected = camp.id === selectedCamp.id;
                return (
                  <button
                    key={camp.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCampId(camp.id)}
                    className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-[13px] font-bold tracking-tight transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#5B2FA6] ${
                      isSelected
                        ? 'bg-[#5B2FA6] text-[#FFFFFF] shadow-xs'
                        : 'text-[#15131C]/74 hover:text-[#15131C] hover:bg-[#F7F5F0]'
                    }`}
                  >
                    <span>{camp.label}</span>
                    <span aria-hidden="true" className="mx-1.5 opacity-55">
                      ·
                    </span>
                    <span className={isSelected ? 'text-[#E5B240]' : 'text-[#5B2FA6]'}>
                      {camp.shortDates}
                    </span>
                  </button>
                );
              })}
            </div>

            <h1 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[clamp(3.1rem,7.2vw,5.7rem)] text-[#15131C] text-balance mb-5">
              {selectedCamp.id === 'camp-2' ? (
                <>
                  SECOND{' '}
                  <br />
                  WINTER CAMP.
                </>
              ) : (
                <>
                  BASKETBALL{' '}
                  <br />
                  WINTER CAMP.
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-[#15131C]/82 max-w-xl leading-relaxed mb-7">
              {selectedCamp.summary}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={selectedCamp.registrationFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-lg bg-[#E5B240] hover:bg-[#D49E2A] text-[#15131C] text-sm sm:text-base font-bold tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0 shadow-[0_12px_28px_rgba(229,178,64,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B2FA6]"
              >
                <span>{selectedCamp.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#schedule"
                className="inline-flex items-center justify-center px-6 sm:px-7 py-3.5 rounded-lg border border-[#5B2FA6]/30 bg-[#FFFFFF]/95 hover:bg-[#5B2FA6]/6 text-[#5B2FA6] text-sm sm:text-base font-bold tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B2FA6]"
              >
                Training Schedule
              </a>
            </div>
          </motion.div>

          {/* Block B (Right Full Height on Desktop, Immediately After CTA on Mobile): Integrated Poster Showcase */}
          <div
            className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 flex justify-center lg:justify-end"
            style={{ perspective: '1400px' }}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{ y: posterY, rotateY: posterRotateY, scale: posterScale }}
              className="relative w-full max-w-[432px] will-change-transform"
            >
              {/* Atmospheric Sunlit Gold & Lavender Diffusion Behind Poster */}
              <div
                aria-hidden="true"
                className="absolute -inset-8 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,178,64,0.34)_0%,rgba(91,47,166,0.16)_44%,transparent_72%)] blur-2xl pointer-events-none"
              />

              {/* Orbiting Championship Gold & Purple Architectural Crest Ring Sweeping Behind Showcase */}
              <motion.svg
                style={{ rotate: haloRotate }}
                aria-hidden="true"
                viewBox="0 0 520 520"
                fill="none"
                className="hidden sm:block absolute -inset-12 w-[calc(100%+6rem)] h-[calc(100%+6rem)] pointer-events-none opacity-85 will-change-transform"
              >
                <circle
                  cx="260"
                  cy="260"
                  r="242"
                  stroke="#E5B240"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="110 28 32 16"
                />
                <circle
                  cx="260"
                  cy="260"
                  r="224"
                  stroke="#5B2FA6"
                  strokeOpacity="0.28"
                  strokeWidth="1.25"
                  strokeDasharray="64 44"
                />
              </motion.svg>

              {/* Soft Grounded Hardwood Floor Contact Shadow */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 -bottom-5 h-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(98,62,24,0.35)_0%,transparent_74%)] blur-lg pointer-events-none"
              />

              <Tilt3DCard maxTilt={5} className="rounded-2xl">
                <div className="relative overflow-hidden rounded-2xl bg-[#1C1718] ring-1 ring-[#E5B240]/35 shadow-[0_32px_72px_-16px_rgba(21,19,28,0.3)]">
                  {/* Rimless Poster Artwork with Sunlit Specular Sheen & Warm Edge Glow */}
                  <div className="relative overflow-hidden bg-[#181416]">
                    <CourtImage
                      key={selectedCamp.id}
                      src={selectedCamp.posterSrc}
                      alt={selectedCamp.posterAlt}
                      loading="eager"
                      className="w-full h-auto block"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0)_36%,rgba(229,178,64,0.08)_100%)] ring-1 ring-inset ring-white/15"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-b from-transparent to-[#1C1718]/45"
                    />
                  </div>

                  {/* Seamless Warm Sandstone & Pearl Architectural Plinth Anchoring the Poster */}
                  <div className="bg-gradient-to-r from-[#FAF8F4] via-[#FFFFFF] to-[#F5EFE2] px-4 sm:px-5 py-3 border-t border-[#E5B240]/45 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5B2FA6] truncate">
                        {selectedCamp.label} · Jungle Courts
                      </p>
                      <p className="text-xs font-semibold text-[#15131C] truncate">
                        {selectedCamp.shortDates} · {selectedCamp.time}
                      </p>
                    </div>

                    <a
                      href={selectedCamp.registrationFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E5B240] hover:bg-[#D49E2A] text-[#15131C] text-xs font-bold tracking-tight transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#5B2FA6]"
                    >
                      <span>Register</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          </div>

          {/* Block C (Left Bottom on Desktop, After Poster on Mobile): Principle & Venue Card */}
          <motion.div
            style={{ y: quoteLiftY }}
            className="lg:col-span-6 lg:col-start-1 lg:row-start-2 will-change-transform"
          >
            <div className="max-w-md rounded-2xl bg-[#FFFFFF]/95 border border-[#15131C]/10 p-5 sm:p-6 shadow-[0_18px_46px_rgba(21,19,28,0.06)]">
              <div className="flex items-center gap-1.5 mb-3" aria-hidden="true">
                <span className="w-7 h-[3px] bg-[#5B2FA6] rounded-xs" />
                <span className="w-4 h-[3px] bg-[#E5B240] rounded-xs" />
              </div>
              <p className="font-display text-2xl sm:text-[1.65rem] font-extrabold leading-[1.08] tracking-tight text-[#15131C] mb-2">
                Your starting point doesn&apos;t define your potential.
              </p>
              <p className="text-xs sm:text-sm text-[#15131C]/72 leading-relaxed">
                {WINTER_CAMP_INFO.venue} · {WINTER_CAMP_INFO.address} · {WINTER_CAMP_INFO.phone}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
