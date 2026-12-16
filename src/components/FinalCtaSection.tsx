import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Phone } from 'lucide-react';
import { ACADEMY_BRAND, CAMP_SESSIONS } from '../utils/academyData';
import { FlowingBackgroundCanvas } from './FlowingBackgroundCanvas';

export function FinalCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const courtRotate = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const courtScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.03, 0.96]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F7F5F0] text-[#15131C] pt-32 pb-24 sm:pt-36 sm:pb-28 overflow-hidden border-t border-[#15131C]/8"
    >
      <FlowingBackgroundCanvas
        intensity={0.55}
        className="absolute inset-0 w-full h-full z-0"
      />

      {/* Sunlit Warm Gold & Lavender Center-Court Daylight Aura */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(229,178,64,0.12)_0%,rgba(91,47,166,0.03)_44%,rgba(247,245,240,0.68)_82%)] pointer-events-none"
      />

      {/* Scroll-Driven Architectural Center-Court Markings */}
      <motion.svg
        style={{ rotate: courtRotate, scale: courtScale }}
        aria-hidden="true"
        viewBox="0 0 1440 640"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 z-[2] w-full h-full pointer-events-none opacity-65 will-change-transform"
      >
        <circle cx="720" cy="320" r="220" stroke="#5B2FA6" strokeOpacity="0.14" strokeWidth="1.3" />
        <circle cx="720" cy="320" r="82" stroke="#E5B240" strokeOpacity="0.32" strokeWidth="1.5" />
      </motion.svg>

      <div className="relative z-10 mx-auto max-w-[960px] px-5 sm:px-8 text-center">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#5B2FA6] mb-3">
          {ACADEMY_BRAND.motto} · {ACADEMY_BRAND.agesLabel}
        </p>

        <h2 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[clamp(3rem,7vw,5.5rem)] text-[#15131C] text-balance mb-5">
          Your game starts here.
        </h2>

        <p className="text-base sm:text-lg text-[#15131C]/78 max-w-2xl mx-auto leading-relaxed mb-8">
          Complete the registration form and send your {ACADEMY_BRAND.campFee} e-Transfer ({ACADEMY_BRAND.siblingDiscount}) to{' '}
          <a
            href={`mailto:${ACADEMY_BRAND.email}`}
            className="font-semibold text-[#5B2FA6] hover:underline"
          >
            {ACADEMY_BRAND.email}
          </a>{' '}
          to lock in a capped 12–20 player spot at Jungle Courts, supporting {ACADEMY_BRAND.communityPartner}.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <a
            href={CAMP_SESSIONS[0].registrationFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-lg bg-[#E5B240] hover:bg-[#D49E2A] text-[#15131C] text-base font-bold tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0 shadow-[0_12px_28px_rgba(229,178,64,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B2FA6]"
          >
            <span>Second Camp · Dec 28–31</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={CAMP_SESSIONS[1].registrationFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg border border-[#5B2FA6]/30 bg-[#FFFFFF] hover:bg-[#5B2FA6]/6 text-[#5B2FA6] text-base font-bold tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B2FA6]"
          >
            <span>Camp 1 · Dec 21–24</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={`tel:${ACADEMY_BRAND.phone.replace(/[^+\d]/g, '')}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg text-[#15131C]/80 hover:text-[#5B2FA6] text-sm font-bold tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Call {ACADEMY_BRAND.phone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
