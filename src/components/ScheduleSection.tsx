import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import {
  ACADEMY_BRAND,
  CAMP_SESSIONS,
  CampSessionId,
  PRIMARY_CAMP,
  TRAINING_SCHEDULES,
  WINTER_CAMP_INFO,
  getCampSessionById,
} from '../utils/academyData';

export function ScheduleSection() {
  const [activeDivisionId, setActiveDivisionId] = useState<'rising-stars' | 'next-generation'>(
    'rising-stars'
  );
  const [selectedCampId, setSelectedCampId] = useState<CampSessionId>(PRIMARY_CAMP.id);

  const activeDivision =
    TRAINING_SCHEDULES.find((div) => div.id === activeDivisionId) ?? TRAINING_SCHEDULES[0];
  const selectedCamp = getCampSessionById(selectedCampId);

  return (
    <section
      id="schedule"
      className="relative bg-[#F7F5F0] text-[#15131C] py-24 sm:py-28 lg:py-32 scroll-mt-4 border-t border-[#15131C]/8"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Header + Interactive Division Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#15131C]/12"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#5B2FA6] mb-3">
              Basketball Training Schedule · {WINTER_CAMP_INFO.time}
            </p>
            <h2 className="font-display font-extrabold uppercase tracking-[-0.015em] leading-[0.94] text-[clamp(2.5rem,4.8vw,4.1rem)] text-[#15131C] text-balance mb-3">
              A focused morning built for real growth.
            </h2>
            <p className="text-sm sm:text-base text-[#15131C]/75 leading-relaxed">
              Every session is capped at 12–20 athletes (~1:5 coach-to-player ratio) and combines progressive drills with small-sided live competition at Jungle Courts.
            </p>
          </div>

          {/* Division Segmented Switch */}
          <div
            role="tablist"
            aria-label="Camp schedule age divisions"
            className="inline-flex p-1.5 rounded-xl bg-[#FFFFFF] border border-[#15131C]/12 shadow-xs self-start lg:self-auto shrink-0"
          >
            {TRAINING_SCHEDULES.map((division) => {
              const selected = division.id === activeDivision.id;
              return (
                <button
                  key={division.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveDivisionId(division.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-lg text-left transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#5B2FA6] ${
                    selected
                      ? 'bg-[#5B2FA6] text-[#FFFFFF] shadow-sm'
                      : 'text-[#15131C]/72 hover:text-[#15131C]'
                  }`}
                >
                  <span className="block text-xs sm:text-sm font-bold leading-tight">
                    {division.label}
                  </span>
                  <span
                    className={`block text-[11px] font-medium mt-0.5 ${
                      selected ? 'text-[#E5B240]' : 'text-[#15131C]/55'
                    }`}
                  >
                    {division.ageRange}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Main Grid: Structured Morning Timetable (Left 8 Cols) + $125 Fee Inclusions Summary (Right 4 Cols) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Daily Agenda Table */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#15131C]/10 shadow-[0_18px_46px_rgba(21,19,28,0.06)] overflow-hidden">
              <div className="px-5 sm:px-7 py-4 border-b border-[#15131C]/10 bg-[#FAF8F4] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#15131C]">
                    {activeDivision.label} ({activeDivision.ageRange})
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-[#5B2FA6] tabular-nums">
                  {activeDivision.timeWindow}
                </span>
              </div>

              <div className="divide-y divide-[#15131C]/8">
                {activeDivision.slots.map((slot) => (
                  <div
                    key={`${activeDivision.id}-${slot.time}`}
                    className={`px-5 sm:px-7 py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 items-baseline ${
                      slot.isBreak ? 'bg-[#F7F5F0]/75' : 'bg-[#FFFFFF]'
                    }`}
                  >
                    <div className="sm:col-span-4 lg:col-span-3">
                      <span className="font-mono text-xs sm:text-[13px] font-bold text-[#5B2FA6] tabular-nums">
                        {slot.time}
                      </span>
                    </div>
                    <div className="sm:col-span-8 lg:col-span-9">
                      <p
                        className={`text-sm sm:text-base font-bold ${
                          slot.isBreak ? 'text-[#9A6B0A]' : 'text-[#15131C]'
                        }`}
                      >
                        {slot.activity}
                      </p>
                      {slot.description && (
                        <p className="text-sm text-[#15131C]/74 leading-relaxed mt-1">
                          {slot.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 text-xs text-[#15131C]/62 leading-relaxed">
              Please note: This is a sample training schedule. Activities and timings may change depending on the day&apos;s training plan, group needs, and skill development focus.
            </p>
          </div>

          {/* Right Column: $125 Fee Inclusions & E-Transfer Details */}
          <aside className="lg:col-span-4 rounded-2xl bg-[#FFFFFF] border border-[#15131C]/10 p-6 sm:p-7 shadow-[0_18px_46px_rgba(21,19,28,0.06)]">
            <div className="pb-5 border-b border-[#15131C]/10">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#5B2FA6]">
                Camp Registration
              </p>
              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="font-display text-5xl font-extrabold text-[#15131C] tabular-nums">
                  {ACADEMY_BRAND.campFee}
                </span>
                <span className="text-sm font-medium text-[#15131C]/65">
                  CAD · {ACADEMY_BRAND.siblingDiscount}
                </span>
              </div>
            </div>

            <div className="py-5 border-b border-[#15131C]/10">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#15131C]/60 mb-3.5">
                Included With Registration
              </h3>
              <ul className="space-y-2.5 text-sm text-[#15131C]/84">
                {WINTER_CAMP_INFO.feeInclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#5B2FA6] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="py-5 border-b border-[#15131C]/10">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#15131C]/60 mb-2.5">
                Choose Camp Session
              </p>
              <div
                role="tablist"
                aria-label="Registration camp dates"
                className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F7F5F0] border border-[#15131C]/10"
              >
                {CAMP_SESSIONS.map((camp) => {
                  const selected = camp.id === selectedCamp.id;
                  return (
                    <button
                      key={camp.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedCampId(camp.id)}
                      className={`px-3 py-2 rounded-lg text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5B2FA6] ${
                        selected
                          ? 'bg-[#5B2FA6] text-[#FFFFFF] shadow-xs'
                          : 'text-[#15131C]/75 hover:text-[#15131C]'
                      }`}
                    >
                      <span className="block text-xs font-bold leading-tight whitespace-nowrap">
                        {camp.label}
                      </span>
                      <span
                        className={`block text-[11px] font-medium mt-0.5 whitespace-nowrap ${
                          selected ? 'text-[#E5B240]' : 'text-[#5B2FA6]'
                        }`}
                      >
                        {camp.shortDates}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-5 space-y-4">
              <p className="text-xs sm:text-sm text-[#15131C]/74 leading-relaxed">
                Complete the <span className="font-semibold text-[#15131C]">{selectedCamp.label} ({selectedCamp.shortDates})</span> form and send your {ACADEMY_BRAND.campFee} e-Transfer to{' '}
                <a
                  href={`mailto:${ACADEMY_BRAND.email}`}
                  className="font-semibold text-[#5B2FA6] hover:underline break-all"
                >
                  {ACADEMY_BRAND.email}
                </a>{' '}
                with your child&apos;s full name, age division, and camp dates. A portion of all proceeds is donated to{' '}
                <span className="font-semibold text-[#15131C]">{ACADEMY_BRAND.communityPartner}</span>.
              </p>

              <a
                href={selectedCamp.registrationFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#E5B240] hover:bg-[#D49E2A] text-[#15131C] text-sm font-bold tracking-tight transition-colors shadow-[0_10px_24px_rgba(229,178,64,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B2FA6]"
              >
                <span>Register · {selectedCamp.shortDates}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
