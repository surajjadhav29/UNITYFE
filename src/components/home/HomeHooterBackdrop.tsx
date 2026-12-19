/**
 * Background layer copied from hooter.in/sell-used-car (white block under hero):
 * one absolute inset-0 layer with rings, waves, dots, and soft glows — not per-section PNGs.
 */
export function HomeHooterBackdrop() {
  return (
    <div className="home-hooter-backdrop" aria-hidden>
      <div className="home-hooter-backdrop__desk">
        <div className="hhb-glow hhb-glow--pink hhb-pos-a" />
        <div className="hhb-dots hhb-dots--rose hhb-pos-b" />
        <svg width="380" height="380" viewBox="0 0 380 380" fill="none" className="hhb-abs hhb-pos-c">
          <circle cx="190" cy="190" r="188" stroke="#89043D" strokeOpacity="0.12" strokeWidth="2" />
          <circle
            cx="190"
            cy="190"
            r="136.8"
            stroke="#89043D"
            strokeOpacity="0.18"
            strokeWidth="2"
            strokeDasharray="6 10"
          />
          <circle cx="190" cy="190" r="85.5" stroke="#89043D" strokeOpacity="0.12" strokeWidth="2" />
        </svg>
        <svg width="22" height="22" viewBox="0 0 22 22" className="hhb-abs hhb-pos-d">
          <path
            d="M11 3v16M3 11h16"
            stroke="#E11D74"
            strokeOpacity="0.45"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <div className="hhb-glow hhb-glow--purple hhb-pos-e" />
        <svg width="200" height="40" viewBox="0 0 200 40" fill="none" className="hhb-abs hhb-pos-f">
          <path
            d="M2 20 Q 27 2, 52 20 T 102 20 T 152 20 T 198 20"
            stroke="#E11D74"
            strokeOpacity="0.38"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <span className="hhb-ring-dot hhb-ring-dot--purple hhb-pos-g" />
        <svg width="30" height="28" viewBox="0 0 30 28" fill="none" className="hhb-abs hhb-pos-h">
          <path
            d="M15 3L27 25H3z"
            stroke="#F97316"
            strokeOpacity="0.4"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
        <svg width="400" height="400" viewBox="0 0 400 400" fill="none" className="hhb-abs hhb-pos-i">
          <circle cx="200" cy="200" r="198" stroke="#7C3AED" strokeOpacity="0.12" strokeWidth="2" />
          <circle
            cx="200"
            cy="200"
            r="144"
            stroke="#7C3AED"
            strokeOpacity="0.18"
            strokeWidth="2"
            strokeDasharray="6 10"
          />
          <circle cx="200" cy="200" r="90" stroke="#7C3AED" strokeOpacity="0.12" strokeWidth="2" />
        </svg>
        <div className="hhb-dots hhb-dots--purple hhb-pos-j" />
        <svg width="18" height="18" viewBox="0 0 22 22" className="hhb-abs hhb-pos-k">
          <path
            d="M11 3v16M3 11h16"
            stroke="#89043D"
            strokeOpacity="0.45"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <div className="hhb-glow hhb-glow--orange hhb-pos-l" />
        <svg width="200" height="40" viewBox="0 0 200 40" fill="none" className="hhb-abs hhb-pos-m">
          <path
            d="M2 20 Q 27 2, 52 20 T 102 20 T 152 20 T 198 20"
            stroke="#7C3AED"
            strokeOpacity="0.38"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <span className="hhb-ring-dot hhb-ring-dot--pink hhb-pos-n" />
        <div className="hhb-glow hhb-glow--pink-soft hhb-pos-o" />
        <div className="hhb-dots hhb-dots--orange hhb-pos-p" />
        <svg width="22" height="22" viewBox="0 0 22 22" className="hhb-abs hhb-pos-q">
          <path
            d="M11 3v16M3 11h16"
            stroke="#7C3AED"
            strokeOpacity="0.45"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <svg width="30" height="28" viewBox="0 0 30 28" fill="none" className="hhb-abs hhb-pos-r">
          <path
            d="M15 3L27 25H3z"
            stroke="#E11D74"
            strokeOpacity="0.4"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
        <svg width="360" height="360" viewBox="0 0 360 360" fill="none" className="hhb-abs hhb-pos-s">
          <circle cx="180" cy="180" r="178" stroke="#E11D74" strokeOpacity="0.12" strokeWidth="2" />
          <circle
            cx="180"
            cy="180"
            r="129.6"
            stroke="#E11D74"
            strokeOpacity="0.18"
            strokeWidth="2"
            strokeDasharray="6 10"
          />
          <circle cx="180" cy="180" r="81" stroke="#E11D74" strokeOpacity="0.12" strokeWidth="2" />
        </svg>
        <svg width="200" height="40" viewBox="0 0 200 40" fill="none" className="hhb-abs hhb-pos-t">
          <path
            d="M2 20 Q 27 2, 52 20 T 102 20 T 152 20 T 198 20"
            stroke="#F97316"
            strokeOpacity="0.38"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <div className="hhb-glow hhb-glow--green hhb-pos-u" />
        <div className="hhb-glow hhb-glow--purple-soft hhb-pos-v" />
        <div className="hhb-dots hhb-dots--rose hhb-pos-w" />
        <span className="hhb-ring-dot hhb-ring-dot--green hhb-pos-x" />
      </div>
    </div>
  );
}