export function SiteLogo() {
  return (
    <a href="/" className="flex items-center gap-2.5 min-h-[44px]" aria-label="Daktent ROI Calculator, naar de homepage">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#1E6A4C" />
        <path d="M6 20h20M9 20l7-9 7 9" fill="none" stroke="#F4F5F1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7 24h18" stroke="#E59A2F" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className="font-display text-lg font-bold text-[#F4F5F1]">
        Daktent<span className="text-[#8FC6A9]">ROI</span>
      </span>
    </a>
  );
}
