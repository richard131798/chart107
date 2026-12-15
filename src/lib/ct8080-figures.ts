import type { VisualFigureId } from '../data/part107';

export interface VisualFigureSpec {
  id: VisualFigureId;
  plateCode: string;
  title: string;
  caption: string;
  cfrRef: string;
  linkedQuestionId: string;
  linkedTopic: string;
  studyNote: string;
  svg: string;
}

export const CT8080_FIGURES: Record<VisualFigureId, VisualFigureSpec> = {
  'fig-class-e-sfc-vs-700': {
    id: 'fig-class-e-sfc-vs-700',
    plateCode: 'FIG 01',
    title: 'Class E Surface vs 700 ft AGL Vignette',
    caption: 'FAA CT-8080-2H Plate: VFR Sectional Airspace Excerpt (Airport A & Point B)',
    cfrRef: '14 CFR §107.41',
    linkedQuestionId: 'q21',
    linkedTopic: 'airspace-sectional-charts',
    studyNote: 'Distinguish a crisp dashed magenta ring (Class E to the surface, authorization required) from a wide faded magenta vignette (Class E starting at 700 ft AGL; Class G below).',
    svg: `<svg viewBox="0 0 560 190" class="w-full h-auto block" role="img" aria-label="Sectional chart excerpt showing a dashed magenta circle around Airport A inside a wider faded magenta band containing Point B">
      <rect width="560" height="190" rx="12" fill="#f6f2e7"/>
      <!-- Outer Faded Magenta Vignette -->
      <ellipse cx="300" cy="98" rx="224" ry="70" fill="none" stroke="#c026d3" stroke-width="14" stroke-opacity="0.22"/>
      <ellipse cx="300" cy="98" rx="217" ry="63" fill="none" stroke="#a21caf" stroke-width="2" stroke-opacity="0.65"/>
      <!-- Inner Dashed Magenta Ring -->
      <circle cx="206" cy="98" r="48" fill="#a21caf" fill-opacity="0.08" stroke="#a21caf" stroke-width="2.6" stroke-dasharray="8 5"/>
      <!-- Non-towered magenta airport symbol -->
      <circle cx="206" cy="102" r="9" fill="#a21caf"/>
      <line x1="200" y1="107" x2="212" y2="97" stroke="#f6f2e7" stroke-width="2.2"/>
      <text x="206" y="80" text-anchor="middle" fill="#701a75" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">AIRPORT A</text>
      <!-- Outside leader line for Dashed Magenta (zero circle collision) -->
      <text x="20" y="24" fill="#701a75" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">DASHED MAGENTA</text>
      <line x1="116" y1="22" x2="168" y2="64" stroke="#701a75" stroke-width="1.3"/>
      <circle cx="168" cy="64" r="2.2" fill="#701a75"/>
      <!-- Point B inside outer faded band -->
      <circle cx="402" cy="98" r="6" fill="#0369a1" stroke="#ffffff" stroke-width="2"/>
      <text x="402" y="82" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">POINT B</text>
      <text x="16" y="180" fill="#475569" font-size="8.8" font-family="JetBrains Mono, monospace">FAA VFR SECTIONAL EXCERPT (NOT FOR NAVIGATION)</text>
    </svg>`,
  },
  'fig-class-d-minus-26': {
    id: 'fig-class-d-minus-26',
    plateCode: 'FIG 02',
    title: 'Class D Dashed Blue Ring & [-26] Ceiling',
    caption: 'FAA CT-8080-2H Plate: Cedar Field (KCDR) Sectional Cutout',
    cfrRef: 'FAA Chart Users Guide',
    linkedQuestionId: 'q22',
    linkedTopic: 'airspace-sectional-charts',
    studyNote: 'Bracketed numbers inside a dashed blue Class D ring indicate ceiling in hundreds of feet MSL; a leading minus sign ([-26]) excludes the top altitude.',
    svg: `<svg viewBox="0 0 560 190" class="w-full h-auto block" role="img" aria-label="Sectional chart cutout of a dashed blue circle around Cedar Field with bracketed ceiling minus 26 inside the circle">
      <rect width="560" height="190" rx="12" fill="#f6f2e7"/>
      <circle cx="218" cy="95" r="74" fill="#0284c7" fill-opacity="0.09" stroke="#0369a1" stroke-width="2.6" stroke-dasharray="8 5"/>
      <!-- [-26] Bracket Box cleanly inside open upper area of dashed circle -->
      <rect x="196" y="38" width="44" height="22" fill="#f6f2e7" fill-opacity="0.85" stroke="#1d4ed8" stroke-width="1.8" stroke-dasharray="28 16 28 16"/>
      <text x="218" y="54" text-anchor="middle" fill="#1d4ed8" font-size="13" font-weight="800" font-family="JetBrains Mono, monospace">-26</text>
      <!-- Blue Towered Airport Symbol -->
      <circle cx="218" cy="108" r="11" fill="#1d4ed8"/>
      <line x1="210" y1="108" x2="226" y2="108" stroke="#f6f2e7" stroke-width="2.4"/>
      <line x1="218" y1="100" x2="218" y2="116" stroke="#f6f2e7" stroke-width="2.4"/>
      <!-- Airport Data Block (clean authentic plate, zero spoiler text) -->
      <text x="322" y="76" fill="#1d4ed8" font-size="12.5" font-weight="800" font-family="JetBrains Mono, monospace">CEDAR FIELD (KCDR)</text>
      <text x="322" y="96" fill="#1d4ed8" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">CT - 118.6*  ATIS 126.4</text>
      <text x="322" y="116" fill="#1d4ed8" font-size="11" font-family="JetBrains Mono, monospace">420 L 58  122.95</text>
      <text x="16" y="180" fill="#475569" font-size="8.8" font-family="JetBrains Mono, monospace">FAA VFR SECTIONAL EXCERPT (NOT FOR NAVIGATION)</text>
    </svg>`,
  },
  'fig-tower-1549-349': {
    id: 'fig-tower-1549-349',
    plateCode: 'FIG 03',
    title: 'Radio Tower Obstacle 1549 (349)',
    caption: 'FAA CT-8080-2H Plate: Charted Obstacle Symbol (Class G)',
    cfrRef: '14 CFR §107.51(b)',
    linkedQuestionId: 'q23',
    linkedTopic: 'airspace-sectional-charts',
    studyNote: 'Read the bold top figure as elevation MSL (1,549 ft) and the parenthesized figure below as height AGL (349 ft). Add 400 ft to AGL within a 400 ft radius in Class G.',
    svg: `<svg viewBox="0 0 560 190" class="w-full h-auto block" role="img" aria-label="Sectional chart obstacle tower symbol with 1549 printed above parenthesized 349 in Class G airspace">
      <rect width="560" height="190" rx="12" fill="#f6f2e7"/>
      <!-- Subtle sectional grid -->
      <line x1="0" y1="95" x2="560" y2="95" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4"/>
      <line x1="228" y1="0" x2="228" y2="190" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4"/>
      <!-- FAA Obstacle Tower Symbol (inverted V with dot + high-intensity rays) -->
      <path d="M214 126 L228 74 L242 126" fill="none" stroke="#1d4ed8" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="228" cy="117" r="3.2" fill="#1d4ed8"/>
      <path d="M213 73 L204 66 M243 73 L252 66 M228 65 L228 54" stroke="#1d4ed8" stroke-width="2.1" stroke-linecap="round"/>
      <!-- Elevation Labels (unannotated plate) -->
      <text x="266" y="92" fill="#1d4ed8" font-size="23" font-weight="800" font-family="JetBrains Mono, monospace">1549</text>
      <text x="268" y="120" fill="#1d4ed8" font-size="19" font-weight="700" font-family="JetBrains Mono, monospace">(349)</text>
      <text x="16" y="180" fill="#475569" font-size="8.8" font-family="JetBrains Mono, monospace">CLASS G TERRAIN · FAA VFR SECTIONAL EXCERPT</text>
    </svg>`,
  },
  'fig-class-b-mode-c': {
    id: 'fig-class-b-mode-c',
    plateCode: 'FIG 04',
    title: 'Class B Solid Blue Shelves & 30 NM Ring',
    caption: 'FAA CT-8080-2H Plate: Class B Hub Rings & 30 NM Outer Boundary',
    cfrRef: '14 CFR §91.215',
    linkedQuestionId: 'q26',
    linkedTopic: 'airspace-sectional-charts',
    studyNote: 'Solid blue shelves show Class B ceilings/floors in hundreds of feet MSL (100/SFC, 100/30). The thin 30 NM magenta circle is the manned Mode C transponder veil.',
    svg: `<svg viewBox="0 0 560 190" class="w-full h-auto block" role="img" aria-label="Class B solid blue concentric rings with 100 over SFC and 100 over 30 surrounded by a thin 30 NM magenta circle">
      <rect width="560" height="190" rx="12" fill="#f6f2e7"/>
      <!-- 30 NM Thin Magenta Circle (unannotated) -->
      <circle cx="246" cy="95" r="82" fill="none" stroke="#a21caf" stroke-width="1.8"/>
      <text x="346" y="34" fill="#a21caf" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">30 NM RING</text>
      <line x1="340" y1="32" x2="310" y2="48" stroke="#a21caf" stroke-width="1.3"/>
      <!-- Class B Outer Ring (100/30) -->
      <circle cx="246" cy="95" r="58" fill="#1d4ed8" fill-opacity="0.08" stroke="#1d4ed8" stroke-width="2.4"/>
      <!-- Class B Surface Core (100/SFC) -->
      <circle cx="246" cy="95" r="28" fill="#1d4ed8" fill-opacity="0.18" stroke="#1d4ed8" stroke-width="2.6"/>
      <circle cx="246" cy="95" r="5" fill="#1d4ed8"/>
      <!-- Altitude Fractions -->
      <text x="246" y="84" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace">100</text>
      <line x1="234" y1="87" x2="258" y2="87" stroke="#1e3a8a" stroke-width="1.2"/>
      <text x="246" y="114" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace">SFC</text>
      <text x="288" y="88" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace">100</text>
      <line x1="278" y1="92" x2="298" y2="92" stroke="#1e3a8a" stroke-width="1.2"/>
      <text x="288" y="104" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace">30</text>
      <!-- Point X inside 30 NM ring -->
      <circle cx="316" cy="95" r="4.5" fill="#059669" stroke="#ffffff" stroke-width="1.5"/>
      <text x="348" y="99" fill="#0f172a" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">Point X (22 NM)</text>
      <text x="16" y="180" fill="#475569" font-size="8.8" font-family="JetBrains Mono, monospace">FAA VFR SECTIONAL EXCERPT (NOT FOR NAVIGATION)</text>
    </svg>`,
  },
  'fig-runway-27-09': {
    id: 'fig-runway-27-09',
    plateCode: 'FIG 05',
    title: 'Runway 09/27 & Holding Position Markings',
    caption: 'FAA Airport Marking Diagram: Runway 09/27 & Taxiway Holding Position',
    cfrRef: 'AIM 2-3-3',
    linkedQuestionId: 'q73',
    linkedTopic: 'airport-operations-radio',
    studyNote: 'Runway numbers equal magnetic heading / 10 (RWY 27 = 270 deg M). Taxiing aircraft must hold on the side with the two solid yellow lines until cleared by ATC.',
    svg: `<svg viewBox="0 0 560 190" class="w-full h-auto block" role="img" aria-label="Airport Runway 09 and 27 with intersecting Taxiway A and yellow runway holding position markings">
      <rect width="560" height="190" rx="12" fill="#0f172a"/>
      <!-- Clean non-spoiler top label -->
      <text x="280" y="20" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">RUNWAY 09 / 27 · TAXIWAY A INTERSECTION</text>
      <!-- Runway asphalt -->
      <rect x="28" y="30" width="504" height="64" rx="4" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
      <!-- Runway center dashes -->
      <line x1="118" y1="62" x2="442" y2="62" stroke="#f8fafc" stroke-width="3" stroke-dasharray="22 14"/>
      <text x="72" y="70" text-anchor="middle" fill="#f8fafc" font-size="22" font-weight="800" font-family="JetBrains Mono, monospace">09</text>
      <text x="488" y="70" text-anchor="middle" fill="#f8fafc" font-size="22" font-weight="800" font-family="JetBrains Mono, monospace">27</text>
      <!-- Taxiway stub -->
      <rect x="236" y="94" width="88" height="84" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
      <line x1="280" y1="94" x2="280" y2="154" stroke="#facc15" stroke-width="2.2"/>
      <!-- Hold-short marking: 2 dashed (runway side) + 2 solid (taxiway side) -->
      <line x1="238" y1="114" x2="322" y2="114" stroke="#facc15" stroke-width="2.4" stroke-dasharray="8 6"/>
      <line x1="238" y1="120" x2="322" y2="120" stroke="#facc15" stroke-width="2.4" stroke-dasharray="8 6"/>
      <line x1="238" y1="126" x2="322" y2="126" stroke="#facc15" stroke-width="2.8"/>
      <line x1="238" y1="132" x2="322" y2="132" stroke="#facc15" stroke-width="2.8"/>
      <!-- Authentic runway hold sign left of taxiway (clean of x=236 wall) -->
      <rect x="166" y="114" width="56" height="22" rx="3" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/>
      <text x="194" y="129" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">09-27</text>
      <text x="280" y="170" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">TAXIWAY A</text>
    </svg>`,
  },
  'fig-segmented-circle-rp': {
    id: 'fig-segmented-circle-rp',
    plateCode: 'FIG 06',
    title: 'Airport Segmented Circle & L-Indicators',
    caption: 'FAA CT-8080-2H Plate: Airport Segmented Circle & Traffic Pattern Indicators',
    cfrRef: 'AIM 4-3-3',
    linkedQuestionId: 'q74',
    linkedTopic: 'airport-operations-radio',
    studyNote: 'The long arm aligns with the runway; the short base-leg arm points the direction of turn from base onto final for landing on that runway end.',
    svg: `<svg viewBox="0 0 560 190" class="w-full h-auto block" role="img" aria-label="Airport segmented circle with central windsock and L-shaped landing strip traffic pattern indicators for Runway 18 and 36">
      <rect width="560" height="190" rx="12" fill="#0f172a"/>
      <!-- Compass N -->
      <text x="56" y="38" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace">N (360°)</text>
      <path d="M56 72 L56 48 M50 54 L56 48 L62 54" stroke="#67e8f9" stroke-width="2" fill="none"/>
      <!-- Segmented Circle centered cleanly -->
      <circle cx="246" cy="95" r="54" fill="none" stroke="#f8fafc" stroke-width="5" stroke-dasharray="14 10"/>
      <!-- Windsock center -->
      <polygon points="238,95 258,89 258,101" fill="#fb923c"/>
      <circle cx="238" cy="95" r="3" fill="#f8fafc"/>
      <!-- Top L-indicator (RWY 18) -->
      <path d="M246 27 L246 41" stroke="#f8fafc" stroke-width="4"/>
      <path d="M246 27 L264 27" stroke="#f8fafc" stroke-width="4"/>
      <!-- Bottom L-indicator (RWY 36) -->
      <path d="M246 149 L246 163" stroke="#38bdf8" stroke-width="4.5"/>
      <path d="M246 163 L268 163" stroke="#38bdf8" stroke-width="4.5"/>
      <!-- Unannotated Runway Strip Reference -->
      <rect x="404" y="42" width="28" height="106" rx="3" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
      <line x1="418" y1="62" x2="418" y2="128" stroke="#f8fafc" stroke-width="2" stroke-dasharray="8 6"/>
      <text x="418" y="56" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">18</text>
      <text x="418" y="142" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">36</text>
    </svg>`,
  },
  'fig-load-factor-60': {
    id: 'fig-load-factor-60',
    plateCode: 'FIG 07',
    title: '60° Level Banked Turn Force Vectors',
    caption: 'FAA Aerodynamics Plate: Level Coordinated 60° Banked Turn Vectors',
    cfrRef: 'PHAK Ch. 5',
    linkedQuestionId: 'q60',
    linkedTopic: 'loading-performance-cg',
    studyNote: 'At a 60 deg level bank, Load Factor = 1 / cos(60) = 2.00G, doubling effective load and raising stall speed by sqrt(2.0) = 1.414 (+41%).',
    svg: `<svg viewBox="0 0 560 190" class="w-full h-auto block" role="img" aria-label="60 degree level banked turn aerodynamic vector diagram showing banked wing, 2.00G total lift, 1.00G vertical lift, and 1.00G weight">
      <rect width="560" height="190" rx="12" fill="#0f172a"/>
      <text x="18" y="24" fill="#94a3b8" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">LEVEL COORDINATED TURN · 60° BANK ANGLE</text>
      <!-- Horizon line -->
      <line x1="88" y1="118" x2="468" y2="118" stroke="#475569" stroke-width="1.2" stroke-dasharray="5 4"/>
      <!-- Banked Wing at 60 deg -->
      <line x1="226" y1="162" x2="284" y2="62" stroke="#f8fafc" stroke-width="5" stroke-linecap="round"/>
      <circle cx="255" cy="112" r="7" fill="#38bdf8"/>
      <!-- Total Lift Vector (2.00G) -->
      <line x1="255" y1="112" x2="352" y2="56" stroke="#6ee7b7" stroke-width="3"/>
      <polygon points="356,54 344,55 350,64" fill="#6ee7b7"/>
      <text x="364" y="60" fill="#6ee7b7" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">TOTAL LIFT = 2.00G</text>
      <!-- Vertical Lift Component -->
      <line x1="255" y1="112" x2="255" y2="54" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="242" y="54" text-anchor="end" fill="#7dd3fc" font-size="10.5" font-family="JetBrains Mono, monospace">VERTICAL LIFT = 1.00G</text>
      <!-- Gravity Vector -->
      <line x1="255" y1="112" x2="255" y2="172" stroke="#fca5a5" stroke-width="2.5"/>
      <polygon points="255,176 250,166 260,166" fill="#fca5a5"/>
      <text x="270" y="170" fill="#fca5a5" font-size="10.5" font-family="JetBrains Mono, monospace">WEIGHT (1.00G)</text>
      <!-- Bank Angle Label -->
      <text x="316" y="138" fill="#fde047" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">60° BANK</text>
    </svg>`,
  },
  'fig-ctaf-1228': {
    id: 'fig-ctaf-1228',
    plateCode: 'FIG 08',
    title: 'Non-Towered Airport Data Block & CTAF',
    caption: 'FAA CT-8080-2H Plate: Maple Valley (KMVY) Airport Data Block',
    cfrRef: 'FAA Chart Users Guide',
    linkedQuestionId: 'q75',
    linkedTopic: 'airport-operations-radio',
    studyNote: 'Magenta symbol = non-towered. Read field elevation MSL (1185), runway lighting (L), longest runway in hundreds of feet (48 = 4,800 ft), circled C (CTAF), and RP 18 (Right Pattern).',
    svg: `<svg viewBox="0 0 560 190" class="w-full h-auto block" role="img" aria-label="Magenta airport symbol and data block for Maple Valley showing AWOS-3 119.275, 1185 L 48, 122.8 circled C, and RP 18">
      <rect width="560" height="190" rx="12" fill="#f6f2e7"/>
      <!-- Magenta Airport Symbol -->
      <circle cx="132" cy="95" r="18" fill="#a21caf"/>
      <line x1="122" y1="84" x2="142" y2="106" stroke="#f6f2e7" stroke-width="4"/>
      <line x1="132" y1="71" x2="132" y2="77" stroke="#a21caf" stroke-width="3"/>
      <line x1="132" y1="113" x2="132" y2="119" stroke="#a21caf" stroke-width="3"/>
      <line x1="108" y1="95" x2="114" y2="95" stroke="#a21caf" stroke-width="3"/>
      <line x1="150" y1="95" x2="156" y2="95" stroke="#a21caf" stroke-width="3"/>
      <!-- Authentic Airport Data Block -->
      <text x="184" y="66" fill="#a21caf" font-size="16" font-weight="800" font-family="JetBrains Mono, monospace">MAPLE VALLEY (KMVY)</text>
      <text x="184" y="92" fill="#a21caf" font-size="14" font-weight="700" font-family="JetBrains Mono, monospace">AWOS-3 119.275</text>
      <text x="184" y="118" fill="#a21caf" font-size="15" font-weight="800" font-family="JetBrains Mono, monospace">1185 L 48   122.8</text>
      <!-- Circled C CTAF symbol -->
      <circle cx="360" cy="113" r="10" fill="#a21caf"/>
      <text x="360" y="118" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace">C</text>
      <text x="184" y="144" fill="#a21caf" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace">RP 18</text>
      <text x="16" y="180" fill="#475569" font-size="8.8" font-family="JetBrains Mono, monospace">FAA VFR SECTIONAL EXCERPT (NOT FOR NAVIGATION)</text>
    </svg>`,
  },
  'fig-restricted-r2508': {
    id: 'fig-restricted-r2508',
    plateCode: 'FIG 09',
    title: 'Special Use Airspace R-2508',
    caption: 'FAA CT-8080-2H Plate: Special Use Airspace R-2508',
    cfrRef: 'AIM 3-4-3',
    linkedQuestionId: 'q28',
    linkedTopic: 'airspace-sectional-charts',
    studyNote: 'Blue hatched R-xxxx borders depict Restricted Areas with live hazards. Entry when active requires controlling-agency permission; inactive ("cold") periods are open.',
    svg: `<svg viewBox="0 0 560 190" class="w-full h-auto block" role="img" aria-label="Blue hatched Special Use Airspace polygon labeled R-2508 on a VFR sectional chart">
      <rect width="560" height="190" rx="12" fill="#f6f2e7"/>
      <defs>
        <pattern id="r2508Hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="12" stroke="#1d4ed8" stroke-width="2.2" stroke-opacity="0.45"/>
        </pattern>
      </defs>
      <polygon points="84,28 394,28 462,94 400,156 96,156" fill="url(#r2508Hatch)" stroke="#1d4ed8" stroke-width="3"/>
      <rect x="194" y="70" width="144" height="44" rx="6" fill="#f6f2e7" stroke="#1d4ed8" stroke-width="1.5"/>
      <text x="266" y="98" text-anchor="middle" fill="#1d4ed8" font-size="18" font-weight="800" font-family="JetBrains Mono, monospace">R-2508</text>
      <text x="16" y="180" fill="#475569" font-size="8.8" font-family="JetBrains Mono, monospace">FAA VFR SECTIONAL EXCERPT (NOT FOR NAVIGATION)</text>
    </svg>`,
  },
  'fig-mtr-vr-ir': {
    id: 'fig-mtr-vr-ir',
    plateCode: 'FIG 10',
    title: 'Military Training Routes VR1234 & IR210',
    caption: 'FAA CT-8080-2H Plate: Military Training Routes VR1234 & IR210',
    cfrRef: 'FAA Chart Users Guide',
    linkedQuestionId: 'q27',
    linkedTopic: 'airspace-sectional-charts',
    studyNote: '4-digit MTRs (VR1234) conduct all segments at or below 1,500 ft AGL (direct UAS conflict zone). 3-digit MTRs (IR210) include segments above 1,500 ft AGL.',
    svg: `<svg viewBox="0 0 560 190" class="w-full h-auto block" role="img" aria-label="Sectional chart showing gray Military Training Route arrows labeled VR1234 and IR210">
      <rect width="560" height="190" rx="12" fill="#f6f2e7"/>
      <line x1="0" y1="95" x2="560" y2="95" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4"/>
      <!-- VR1234 arrow -->
      <line x1="58" y1="58" x2="498" y2="58" stroke="#475569" stroke-width="3"/>
      <polygon points="502,58 486,51 486,65" fill="#475569"/>
      <rect x="220" y="42" width="112" height="32" rx="4" fill="#f6f2e7"/>
      <text x="276" y="64" text-anchor="middle" fill="#0f172a" font-size="16" font-weight="800" font-family="JetBrains Mono, monospace">VR1234</text>
      <!-- IR210 arrow -->
      <line x1="58" y1="128" x2="498" y2="128" stroke="#475569" stroke-width="3"/>
      <polygon points="502,128 486,121 486,135" fill="#475569"/>
      <rect x="228" y="112" width="96" height="32" rx="4" fill="#f6f2e7"/>
      <text x="276" y="134" text-anchor="middle" fill="#0f172a" font-size="16" font-weight="800" font-family="JetBrains Mono, monospace">IR210</text>
      <text x="16" y="180" fill="#475569" font-size="8.8" font-family="JetBrains Mono, monospace">FAA VFR SECTIONAL EXCERPT (NOT FOR NAVIGATION)</text>
    </svg>`,
  },
  'fig-wind-barb-25': {
    id: 'fig-wind-barb-25',
    plateCode: 'FIG 11',
    title: 'Surface Weather Station Wind Barb',
    caption: 'FAA Weather Station Model: Surface Wind Barb Excerpt',
    cfrRef: 'AC 00-45',
    linkedQuestionId: 'q45',
    linkedTopic: 'aviation-weather-metar-taf',
    studyNote: 'A wind barb shaft points INTO the direction wind blows FROM (310 deg True). Each long feather equals 10 knots and each short feather equals 5 knots (25 knots total).',
    svg: `<svg viewBox="0 0 560 190" class="w-full h-auto block" role="img" aria-label="Aviation weather station circle with wind barb shaft pointing northwest carrying two long feathers and one short feather">
      <rect width="560" height="190" rx="12" fill="#0f172a"/>
      <!-- Compass crosshairs centered -->
      <line x1="280" y1="26" x2="280" y2="164" stroke="#334155" stroke-width="1" stroke-dasharray="4 4"/>
      <line x1="168" y1="95" x2="392" y2="95" stroke="#334155" stroke-width="1" stroke-dasharray="4 4"/>
      <text x="280" y="20" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">N (360°)</text>
      <text x="280" y="179" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">S (180°)</text>
      <text x="158" y="99" text-anchor="end" fill="#94a3b8" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">W (270°)</text>
      <text x="402" y="99" text-anchor="start" fill="#94a3b8" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">E (090°)</text>
      <!-- Station circle -->
      <circle cx="280" cy="95" r="10" fill="#0f172a" stroke="#67e8f9" stroke-width="3"/>
      <!-- Shaft pointing toward 310 deg (NW) -->
      <line x1="272" y1="88" x2="218" y2="43" stroke="#67e8f9" stroke-width="3.5" stroke-linecap="round"/>
      <!-- 2 long feathers + 1 short feather -->
      <line x1="218" y1="43" x2="236" y2="22" stroke="#67e8f9" stroke-width="3" stroke-linecap="round"/>
      <line x1="231" y1="54" x2="249" y2="33" stroke="#67e8f9" stroke-width="3" stroke-linecap="round"/>
      <line x1="244" y1="65" x2="254" y2="54" stroke="#67e8f9" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  'fig-lat-lon-grid': {
    id: 'fig-lat-lon-grid',
    plateCode: 'FIG 12',
    title: 'Sectional Lat/Lon 1-Minute Tick Grid',
    caption: 'FAA CT-8080-2H Plate: Sectional Latitude / Longitude 1-Minute Grid',
    cfrRef: 'FAA Chart Users Guide',
    linkedQuestionId: 'q29',
    linkedTopic: 'airspace-sectional-charts',
    studyNote: 'Each short tick equals 1 minute (60 minutes per degree). In the US, latitude increases going UP (North) and longitude increases going LEFT (West).',
    svg: `<svg viewBox="0 0 560 190" class="w-full h-auto block" role="img" aria-label="Sectional chart latitude 37 degrees 30 minutes North and longitude 122 degrees 20 minutes West grid with 1-minute ticks and a marked launch point">
      <rect width="560" height="190" rx="12" fill="#f6f2e7"/>
      <!-- Clean top-left compass indicator (well left of x=250) -->
      <path d="M46 46 L46 24 M41 29 L46 24 L51 29" stroke="#334155" stroke-width="1.8" fill="none"/>
      <text x="58" y="34" fill="#334155" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">N</text>
      <path d="M58 54 L34 54 M39 49 L34 54 L39 59" stroke="#334155" stroke-width="1.8" fill="none"/>
      <text x="20" y="57" fill="#334155" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">W</text>
      <!-- Latitude horizontal line (37° 30' N) -->
      <line x1="40" y1="138" x2="520" y2="138" stroke="#0f172a" stroke-width="2"/>
      <text x="438" y="156" fill="#0f172a" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace">37° 30' N</text>
      <!-- Longitude vertical line (122° 20' W) -->
      <line x1="360" y1="16" x2="360" y2="176" stroke="#0f172a" stroke-width="2"/>
      <text x="370" y="34" fill="#0f172a" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace">122° 20' W</text>
      <!-- Vertical 1-min ticks going North from 138 (14px per minute -> 5 mins = 70px -> y=68) -->
      <line x1="354" y1="124" x2="366" y2="124" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="354" y1="110" x2="366" y2="110" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="354" y1="96" x2="366" y2="96" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="354" y1="82" x2="366" y2="82" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="350" y1="68" x2="370" y2="68" stroke="#0369a1" stroke-width="2.2"/>
      <!-- Horizontal 1-min ticks going West from 360 (22px per minute -> 5 mins = 110px -> x=250) -->
      <line x1="338" y1="132" x2="338" y2="144" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="316" y1="132" x2="316" y2="144" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="294" y1="132" x2="294" y2="144" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="272" y1="132" x2="272" y2="144" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="250" y1="128" x2="250" y2="148" stroke="#0369a1" stroke-width="2.2"/>
      <!-- Dashed projection to Launch Point -->
      <line x1="250" y1="68" x2="360" y2="68" stroke="#0369a1" stroke-width="1.4" stroke-dasharray="4 4"/>
      <line x1="250" y1="68" x2="250" y2="138" stroke="#0369a1" stroke-width="1.4" stroke-dasharray="4 4"/>
      <circle cx="250" cy="68" r="7" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>
      <!-- Launch Point label anchored cleanly left of x=250 -->
      <text x="234" y="72" text-anchor="end" fill="#b91c1c" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace">LAUNCH POINT</text>
      <text x="16" y="180" fill="#475569" font-size="8.8" font-family="JetBrains Mono, monospace">1 SHORT TICK = 1 MINUTE · FAA VFR SECTIONAL EXCERPT</text>
    </svg>`,
  },
};

export const CT8080_FIGURE_LIST: VisualFigureSpec[] = Object.values(CT8080_FIGURES);
