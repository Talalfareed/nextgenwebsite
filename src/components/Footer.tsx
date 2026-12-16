import { ACADEMY_BRAND, CAMP_SESSIONS, NAV_ITEMS } from '../utils/academyData';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#FFFFFF] text-[#15131C] border-t border-[#15131C]/12 pt-14 pb-10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#15131C]/10">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#top');
              }}
              className="inline-flex items-center gap-3 font-display text-2xl font-extrabold uppercase tracking-[0.04em] text-[#15131C]"
            >
              <span className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#E5B240] bg-[#15131C] shrink-0">
                <img
                  src={ACADEMY_BRAND.logoSrc}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-contain scale-[1.15]"
                />
              </span>
              <span>{ACADEMY_BRAND.fullName}</span>
            </a>
            <p className="mt-4 text-sm text-[#15131C]/74 max-w-sm leading-relaxed">
              Dedicated to boys and girls aged 7–15 across Pickering and the Durham Region—building fundamentals, game IQ, and lasting confidence with proceeds supporting {ACADEMY_BRAND.communityPartner}.
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#5B2FA6]">
              {ACADEMY_BRAND.motto}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#15131C]/55 mb-4">
              Academy
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.href);
                    }}
                    className="text-[#15131C]/80 hover:text-[#5B2FA6] transition-colors font-medium"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={CAMP_SESSIONS[0].registrationFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5B2FA6] hover:text-[#15131C] font-bold transition-colors"
                >
                  Second Camp (Dec 28–31)
                </a>
              </li>
              <li>
                <a
                  href={CAMP_SESSIONS[1].registrationFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#15131C]/78 hover:text-[#5B2FA6] font-medium transition-colors"
                >
                  Camp 1 (Dec 21–24)
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Gym */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#15131C]/55 mb-4">
              {ACADEMY_BRAND.venue} · Pickering
            </h3>
            <ul className="space-y-2.5 text-sm text-[#15131C]/82">
              <li>
                <a
                  href={`tel:${ACADEMY_BRAND.phone.replace(/[^+\d]/g, '')}`}
                  className="font-bold text-[#15131C] hover:text-[#5B2FA6] transition-colors"
                >
                  {ACADEMY_BRAND.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${ACADEMY_BRAND.email}`}
                  className="font-medium text-[#5B2FA6] hover:underline break-all"
                >
                  {ACADEMY_BRAND.email}
                </a>
              </li>
              <li className="text-[#15131C]/74">{ACADEMY_BRAND.address}</li>
              <li>
                <a
                  href={CAMP_SESSIONS[0].registrationFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#5B2FA6] hover:underline"
                >
                  Register: Second Camp (Dec 28–31)
                </a>
              </li>
              <li>
                <a
                  href={CAMP_SESSIONS[1].registrationFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#15131C]/78 hover:text-[#5B2FA6] hover:underline"
                >
                  Register: Camp 1 (Dec 21–24)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#15131C]/55">
          <p>&copy; {new Date().getFullYear()} {ACADEMY_BRAND.fullName}. Pickering &amp; Durham Region, ON.</p>
          <p>Train · Develop · Compete — {ACADEMY_BRAND.agesLabel}.</p>
        </div>
      </div>
    </footer>
  );
}
