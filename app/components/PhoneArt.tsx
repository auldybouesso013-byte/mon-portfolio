import type { ReactNode } from "react";

/* Écrans illustrés (aucune donnée réelle) pour donner vie aux projets. */
function Phone({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <svg className="phone" viewBox="0 0 300 600" role="img" aria-label={label}>
      <rect width="300" height="600" rx="46" fill="#041614" />
      <rect x="1.5" y="1.5" width="297" height="597" rx="44.5" fill="none" stroke="#ffffff38" strokeWidth="2" />
      <svg x="11" y="11" width="278" height="578" viewBox="0 0 278 578">
        <clipPath id={`clip-${id}`}><rect width="278" height="578" rx="36" /></clipPath>
        <g clipPath={`url(#clip-${id})`}>{children}</g>
      </svg>
      <rect x="110" y="22" width="80" height="22" rx="11" fill="#041614" />
    </svg>
  );
}

const DAYS = [["L", 58], ["M", 84], ["M", 66], ["J", 104], ["V", 92], ["S", 122], ["D", 40]] as const;
const ROWS = [["Versements", 128, "#3ee6b0"], ["Dépenses", 74, "#ff7a59"], ["Reliquats", 46, "#ffd166"], ["Salaires", 102, "#8fd3ff"]] as const;

export function MopilaArt() {
  return (
    <Phone id="mopila" label="Illustration : suivi des versements dans MopilaGest">
      <rect width="278" height="578" fill="#f2fffa" />
      <rect width="278" height="278" fill="#0c2e29" />
      <text x="22" y="72" fill="#9bbdb3" fontSize="13">Ma flotte</text>
      <text x="22" y="98" fill="#f2fffa" fontSize="22" fontWeight="700">Versements</text>
      {DAYS.map(([day, size], i) => (
        <g key={i}>
          <rect className="grow" style={{ animationDelay: `${i * 90}ms` }} x={22 + i * 34} y={244 - size} width="22" height={size} rx="7" fill={i === 5 ? "#ff7a59" : "#3ee6b0"} />
          <text x={33 + i * 34} y="263" fill="#9bbdb3" fontSize="11" textAnchor="middle">{day}</text>
        </g>
      ))}
      {ROWS.map(([name, size, color], i) => (
        <g key={name} transform={`translate(16 ${294 + i * 68})`}>
          <rect width="246" height="58" rx="16" fill="#fff" stroke="#06201d14" />
          <rect x="12" y="12" width="34" height="34" rx="11" fill={color} />
          <path d="M20 33v-7l3-6h12l3 6v7zM20 27h18" fill="none" stroke="#06201d" strokeWidth="2" strokeLinejoin="round" />
          <text x="58" y="26" fill="#06201d" fontSize="13" fontWeight="600">{name}</text>
          <rect x="58" y="36" width="170" height="7" rx="3.5" fill="#06201d14" />
          <rect className="stretch" style={{ animationDelay: `${300 + i * 120}ms` }} x="58" y="36" width={size} height="7" rx="3.5" fill={color} />
        </g>
      ))}
    </Phone>
  );
}

const ROUTE = "M52 388 L52 300 Q52 284 68 284 L150 284 Q166 284 166 268 L166 190 Q166 174 182 174 L226 174 L226 120";

export function MotoArt() {
  return (
    <Phone id="moto" label="Illustration : trajet suivi en direct dans MotoHuber">
      <rect width="278" height="578" fill="#123f38" />
      <path d="M278 290 C210 300 232 380 168 400 S70 470 0 462 V578 H278Z" fill="#1d6f78" />
      <g stroke="#1f5a50" strokeWidth="13" fill="none">
        <path d="M-10 120H290M-10 174H290M-10 284H240M-10 350H200M52 0V440M108 0V420M166 0V390M226 0V300" />
      </g>
      <path d={ROUTE} fill="none" stroke="#06201d" strokeWidth="11" strokeLinecap="round" opacity=".45" />
      <path className="route" pathLength="1" d={ROUTE} fill="none" stroke="#3ee6b0" strokeWidth="6" strokeLinecap="round" />
      <circle cx="52" cy="388" r="9" fill="#f2fffa" stroke="#06201d" strokeWidth="4" />
      <path d="M226 124c-18-20-20-28-20-34a20 20 0 0140 0c0 6-2 14-20 34z" fill="#ff7a59" stroke="#06201d" strokeWidth="3" />
      <circle cx="226" cy="90" r="7" fill="#06201d" />
      <g className="rider" style={{ offsetPath: `path("${ROUTE}")` }}>
        <circle r="19" fill="#ffd166" stroke="#06201d" strokeWidth="3" />
        <g fill="none" stroke="#06201d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-7" cy="5" r="4" /><circle cx="8" cy="5" r="4" />
          <path d="M-7 5l4-6h7l4 6M4-1l-1-6h4" />
        </g>
      </g>
      <rect x="14" y="424" width="250" height="140" rx="24" fill="#f2fffa" />
      <text x="34" y="458" fill="#06201d" fontSize="17" fontWeight="700">Trajet en cours</text>
      <text x="34" y="480" fill="#4d6d65" fontSize="13">Moto-taxi · suivi en direct</text>
      <rect x="34" y="502" width="210" height="42" rx="21" fill="#06201d" />
      <text x="139" y="528" fill="#3ee6b0" fontSize="14" fontWeight="600" textAnchor="middle">Voir le conducteur</text>
    </Phone>
  );
}
