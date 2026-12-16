import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ACADEMY_BRAND, MISSION_IMAGE } from '../utils/academyData';
import { CourtImage } from './CourtImage';
import { Tilt3DCard } from './Tilt3DCard';

export function MissionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const courtLineY = useTransform(scrollYProgress, [0, 1], [-36, 36]);
  const photoParallaxY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const photoRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [6, 0, -5]);
  const photoScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1.01, 0.98]);

  return (
    <section
      ref={sectionRef}
      id="mission"
      className="relative bg-[#FFFFFF] text-[#15131C] py-20 sm:py-28 lg:py-36 overflow-hidden border-t border-[#15131C]/8"
    >
      {/* Scroll-Driven Architectural Half-Court Linework */}
      <motion.svg
        style={{ y: courtLineY }}
        aria-hidden="true"
        viewBox="0 0 1440 700"
        fill="none"
        className="absolute right-0 top-0 h-full w-auto pointer-events-none opacity-60 will-change-transform"
      >
        <circle cx="1380" cy="350" r="280" stroke="#DDD6C7" strokeWidth="1.2" />
        <path d="M 1440 80 A 420 420 0 0 0 1440 620" stroke="#5B2FA6" strokeOpacity="0.18" strokeWidth="1.3" />
      </motion.svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#5B2FA6] mb-4">
              Our Mission
            </p>

            <h2 className="font-display font-extrabold uppercase tracking-[-0.015em] leading-[0.94] text-[clamp(2.5rem,4.8vw,4.25rem)] text-[#15131C] text-balance mb-7">
              Built for the players who get overlooked.
            </h2>

            <div className="space-y-5 text-base sm:text-[1.0625rem] leading-[1.7] text-[#15131C]/82 max-w-[60ch]">
              <p>
                NextGen Basketball Academy is running two 4-day Winter Break Basketball Camps—adding a new Second Camp (Dec 28–31) by overwhelming demand alongside Session 1 (Dec 21–24)—designed for youth players aged 7–15 across Pickering and the Durham Region. Built around structured skill progression, small-sided competitive play, and positive mentorship, each camp gives young athletes measurable technical growth while supporting the local community, with a portion of all proceeds donated to{' '}
                <span className="font-semibold text-[#15131C]">{ACADEMY_BRAND.communityPartner}</span>.
              </p>
              <p>
                From complete beginners picking up a basketball for the first time to competitive Rep and House League athletes looking to sharpen their game, every session replaces sideline pressure with patient coaching, hands-on reps, and Day 1 to Final Day Skills Combine tracking.
              </p>
            </div>

            <div className="mt-9 pt-6 border-t border-[#15131C]/12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-display text-2xl font-bold uppercase text-[#5B2FA6]">Ages 7–15</p>
                <p className="text-sm text-[#15131C]/72 mt-1">
                  Foundations (7–11) &amp; Development &amp; IQ (12–15) across Durham Region.
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold uppercase text-[#15131C]">1:5 Coach Ratio</p>
                <p className="text-sm text-[#15131C]/72 mt-1">
                  Capped at 12–20 players per session with Day 1 &amp; Final Combine tracking.
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold uppercase text-[#9A6B0A]">Play It Forward</p>
                <p className="text-sm text-[#15131C]/72 mt-1">
                  Proceeds donated to {ACADEMY_BRAND.communityPartner} to support local youth.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Photography Column with Scroll 3D Tilt & Parallax */}
          <div className="lg:col-span-6" style={{ perspective: '1300px' }}>
            <motion.div
              style={{ y: photoParallaxY, rotateX: photoRotateX, scale: photoScale }}
              className="will-change-transform"
            >
              <figure className="relative">
                <Tilt3DCard maxTilt={5} className="rounded-2xl">
                  <div className="overflow-hidden rounded-2xl bg-[#EFECE4] border border-[#15131C]/10 shadow-[0_24px_60px_rgba(21,19,28,0.09)]">
                    <CourtImage
                      src={MISSION_IMAGE.src}
                      alt={MISSION_IMAGE.alt}
                      className="w-full aspect-[4/3] object-cover"
                    />
                  </div>
                </Tilt3DCard>
                <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#15131C]/65">
                  <span>Pickering &amp; Durham Region · Small-Sided Play &amp; Skills Combine</span>
                  <span className="font-semibold text-[#5B2FA6]">Drop-off or bleacher viewing</span>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
