export interface CramPdfMissedItem {
  id?: string;
  cfrRef: string;
  topicName: string;
  question: string;
  metarSample?: string;
  correctAnswer: string;
  explanation: string;
}

export interface CramPdfDomainScore {
  name: string;
  correct: number;
  total: number;
  pct: number;
}

export interface CramPdfOptions {
  mode: 'sample' | 'full';
  scorePct?: number;
  scoreLabel?: string;
  weakTopic?: string;
  domainScores?: CramPdfDomainScore[];
  missedItems?: CramPdfMissedItem[];
}

function pdfSafeText(input: string): string {
  return String(input || '')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00A7/g, 'Sec.')
    .replace(/\u00B0/g, ' deg')
    .replace(/\u00B7/g, '|')
    .replace(/\u2265/g, '>=')
    .replace(/\u2264/g, '<=')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapLine(text: string, maxChars: number): string[] {
  const words = String(text || '').trim().split(/\s+/);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if (!cur) {
      cur = w;
    } else if (cur.length + 1 + w.length <= maxChars) {
      cur += ' ' + w;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [''];
}

function wrapClean(text: string, maxChars: number, maxLines: number): string[] {
  const all = wrapLine(text, maxChars);
  if (all.length <= maxLines) return all;
  const kept = all.slice(0, maxLines);
  // Prefer ending on a sentence/clause boundary within the final line if long enough
  const last = kept[maxLines - 1];
  const punctIdx = Math.max(last.lastIndexOf('. '), last.lastIndexOf('; '));
  if (punctIdx >= Math.floor(maxChars * 0.45)) {
    kept[maxLines - 1] = last.slice(0, punctIdx + 1).trim();
    return kept;
  }
  const trimmed = last.length > maxChars - 3 ? last.slice(0, maxChars - 3).replace(/\s+\S*$/, '').trim() : last.replace(/[,;:\s-]+$/, '');
  kept[maxLines - 1] = `${trimmed}...`;
  return kept;
}

class PdfCanvas {
  ops: string[] = [];

  rectFill(x: number, y: number, w: number, h: number, r: number, g: number, b: number) {
    this.ops.push(`${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg`);
    this.ops.push(`${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f`);
  }

  rectStroke(x: number, y: number, w: number, h: number, r: number, g: number, b: number, lw = 0.75) {
    this.ops.push(`${lw.toFixed(2)} w ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} RG`);
    this.ops.push(`${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re S`);
  }

  line(x1: number, y1: number, x2: number, y2: number, r: number, g: number, b: number, lw = 0.6) {
    this.ops.push(`${lw.toFixed(2)} w ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} RG`);
    this.ops.push(`${x1.toFixed(1)} ${y1.toFixed(1)} m ${x2.toFixed(1)} ${y2.toFixed(1)} l S`);
  }

  text(
    str: string,
    x: number,
    y: number,
    size: number,
    font: 'F1' | 'F2' | 'F3' = 'F1',
    rgb: [number, number, number] = [0.06, 0.11, 0.18]
  ) {
    this.ops.push(
      `BT /${font} ${size.toFixed(1)} Tf ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg ` +
        `1 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)} Tm (${pdfSafeText(str)}) Tj ET`
    );
  }

  toStream(): string {
    return this.ops.join('\n');
  }
}

function drawFooter(c: PdfCanvas, pageLabel: string) {
  c.line(36, 48, 576, 48, 0.78, 0.84, 0.89, 0.6);
  c.text(
    'https://chart107.com  |  2026 FAA Part 107 Independent Study Aid (Not affiliated with FAA or PSI)',
    36,
    33,
    7.8,
    'F1',
    [0.35, 0.42, 0.50]
  );
  c.text(pageLabel, 514, 33, 8.0, 'F2', [0.012, 0.412, 0.631]);
}

// =========================================================================
// PAGE 1: 14 CFR PART 107 & PART 89 CORE NUMBERS, WAIVERS & REPORTING
// (Used for both 1-Page Sample Preview and Page 1 of 4-Page Full Pass)
// =========================================================================
function renderPage1(mode: 'sample' | 'full'): string {
  const c = new PdfCanvas();

  // Top header banner
  c.rectFill(36, 706, 540, 54, 0.012, 0.412, 0.631);
  c.text('CHART107: 2026 FAA PART 107 EXAM CRAM SHEET', 50, 738, 14.5, 'F2', [1, 1, 1]);
  c.text(
    mode === 'full'
      ? 'PAGE 1 OF 4 | 14 CFR PART 107 & PART 89 CORE NUMBERS, WAIVERS & REPORTING RULES'
      : 'FREE 1-PAGE SAMPLE PREVIEW | UNLOCK PAGES 2-4 IN THE $29 FULL EXAM PASS AT CHART107.COM',
    50,
    719,
    8.2,
    'F1',
    [0.86, 0.95, 1]
  );

  // Section 1: Core Numbers Table
  c.text('1. CORE 14 CFR PART 107 & PART 89 NUMERIC THRESHOLDS', 36, 686, 10.5, 'F2', [0.012, 0.412, 0.631]);
  c.line(36, 681, 576, 681, 0.012, 0.412, 0.631, 1.0);

  c.rectFill(36, 659, 540, 17, 0.90, 0.95, 0.98);
  c.text('RULE / REQUIREMENT', 44, 665, 8.0, 'F2', [0.06, 0.11, 0.18]);
  c.text('2026 LEGAL LIMIT / EXAM THRESHOLD', 196, 665, 8.0, 'F2', [0.06, 0.11, 0.18]);
  c.text('CITATION', 478, 665, 7.8, 'F2', [0.06, 0.11, 0.18]);

  const limits: [string, string, string][] = [
    ['Max Takeoff Weight', 'Strictly < 55 lbs (54.99 lbs max incl. payload & battery)', '14 CFR 107.3'],
    ['Max Altitude', '400 ft AGL (or +400 ft above structure within 400 ft in Class G)', '14 CFR 107.51(b)'],
    ['Max Groundspeed', '100 mph (87 knots) maximum groundspeed', '14 CFR 107.51(a)'],
    ['Min Flight Visibility', '3 statute miles (SM) from control station in ALL airspace', '14 CFR 107.51(c)'],
    ['Cloud Clearance', '500 ft below clouds and 2,000 ft horizontally from clouds', '14 CFR 107.51(d)'],
    ['Civil Twilight Window', '30 min before official sunrise and 30 min after official sunset', '14 CFR 107.29'],
    ['Night Operations', 'Anti-collision strobe visible >= 3 SM + current night training', '14 CFR 107.29'],
    ['Alcohol & Impairment', '8 hours bottle-to-throttle, < 0.04% BAC, zero impairment', '14 CFR 91.17'],
    ['Accident Reporting', 'Within 10 calendar days (serious injury or >$500 non-UAS prop)', '14 CFR 107.9'],
    ['Recurrent Training', 'Every 24 calendar months (free online FAA ALC-677 course)', '14 CFR 107.65'],
    ['Address Notification', 'Update permanent mailing address with FAA within 30 days', '14 CFR 107.77'],
    ['Remote ID (2026)', 'Standard RID built-in, Broadcast Module (VLOS), or FAA FRIA', '14 CFR Part 89'],
    ['Cat 1 Ops Over People', '<= 0.55 lbs (250g) AND zero exposed skin-lacerating blades', '14 CFR 107.110'],
    ['Cat 2 / Cat 3 Limits', 'Cat 2 <= 11 ft-lbs (DOC); Cat 3 <= 25 ft-lbs (no open crowd)', '14 CFR 107.120/125'],
    ['Moving Vehicle Rule', 'Sparsely populated area only; never carrying property for hire', '14 CFR 107.25'],
    ['Minimum Age & Reg', 'Age >= 16; every commercial drone registered ($5 / 3 yrs)', '107.61 / Part 48'],
  ];

  let y = 642;
  limits.forEach((row, idx) => {
    if (idx % 2 === 1) {
      c.rectFill(36, y - 4, 540, 19, 0.96, 0.98, 0.99);
    }
    c.text(row[0], 44, y + 2, 8.1, 'F2', [0.06, 0.11, 0.18]);
    c.text(row[1], 196, y + 2, 7.8, 'F1', [0.14, 0.21, 0.30]);
    c.text(row[2], 478, y + 2, 7.2, 'F3', [0.012, 0.412, 0.631]);
    c.line(36, y - 4, 576, y - 4, 0.85, 0.90, 0.94, 0.4);
    y -= 19;
  });

  // Section 2: Waivers vs Non-Waivable + Emergency Deviation
  y -= 10;
  c.text('2. PART 107 WAIVERS (107.205), SUPERVISION & EMERGENCY AUTHORITY', 36, y, 10.2, 'F2', [0.012, 0.412, 0.631]);
  c.line(36, y - 4, 576, y - 4, 0.012, 0.412, 0.631, 1.0);
  y -= 18;

  c.rectFill(36, y - 82, 262, 92, 0.95, 0.98, 1.0);
  c.rectStroke(36, y - 82, 262, 92, 0.72, 0.85, 0.93, 0.8);
  c.text('WAIVABLE VS NON-WAIVABLE (107.205)', 46, y - 2, 8.4, 'F2', [0.012, 0.412, 0.631]);
  const waiverLines = [
    'Waivable: BVLOS (107.31), Multi-UAS (107.35),',
    '  >400 ft / >100 mph / Weather (107.51), Moving Veh.',
    'NOT Waivable: >=55 lbs weight (needs Sec. 44807),',
    '  Carrying Hazmat (107.36), Careless Ops (107.23).',
    'Emergency Deviation (107.21): Submit written',
    '  report ONLY if requested by FAA Administrator.',
  ];
  let wy = y - 17;
  for (const line of waiverLines) {
    c.text(line, 46, wy, 7.6, 'F1', [0.10, 0.16, 0.25]);
    wy -= 12.2;
  }

  c.rectFill(314, y - 82, 262, 92, 0.95, 0.98, 1.0);
  c.rectStroke(314, y - 82, 262, 92, 0.72, 0.85, 0.93, 0.8);
  c.text('RPIC, VISUAL OBSERVER & PSI CHECKLIST', 324, y - 2, 8.4, 'F2', [0.012, 0.412, 0.631]);
  const rpicLines = [
    'Non-certificated pilot may fly ONLY under direct',
    '  RPIC supervision with immediate takeover ability.',
    'VO NEVER extends VLOS beyond RPIC unaided sight.',
    'PSI Test Day: Free IACRA FTN + $175 PSI booking',
    '  + photo ID with signature & street address.',
    'Pass >= 70% (42/60) in 2 hrs; 14-day fail wait.',
  ];
  let ry = y - 17;
  for (const line of rpicLines) {
    c.text(line, 324, ry, 7.6, 'F1', [0.10, 0.16, 0.25]);
    ry -= 12.2;
  }

  // Bottom callout box: Sample preview of Pages 2-4 vs Full pass summary
  const boxY = 66;
  if (mode === 'sample') {
    c.rectFill(36, boxY, 540, 128, 0.99, 0.96, 0.90);
    c.rectStroke(36, boxY, 540, 128, 0.85, 0.58, 0.12, 1.0);
    c.text('INCLUDED IN THE $29 FULL 4-PAGE EXAM PASS PDF (UNLOCK AT CHART107.COM/PRICING/):', 48, boxY + 108, 8.6, 'F2', [0.57, 0.25, 0.05]);
    c.text('PAGE 2: Class B / C / D / E / G Sectional Symbols, LAANC & Special Use Airspace Matrix', 48, boxY + 89, 8.2, 'F2', [0.06, 0.11, 0.18]);
    c.text('        Dashed vs Faded Magenta trap, MOAs, Restricted/Prohibited, 4-digit MTRs, Tower MSL/AGL.', 48, boxY + 76, 7.8, 'F1', [0.22, 0.18, 0.12]);
    c.text('PAGE 3: METAR & TAF 4-Step Decoder Workflow, Density Altitude & Load Factor Physics', 48, boxY + 58, 8.2, 'F2', [0.06, 0.11, 0.18]);
    c.text('        FM/TEMPO/BECMG/WS decoding, weather codes, 30/45/60/75 deg G-loads, IMSAFE & 5 Attitudes.', 48, boxY + 45, 7.8, 'F1', [0.22, 0.18, 0.12]);
    c.text('PAGE 4: Personalized Missed-Questions & Weak-Domain Remediation Sheet', 48, boxY + 27, 8.2, 'F2', [0.06, 0.11, 0.18]);
    c.text('        Auto-populated from your real 96-Q Drill & 60-Q Timed Mock misses (plus 12 CT-8080-2H visuals).', 48, boxY + 14, 7.8, 'F1', [0.22, 0.18, 0.12]);
  } else {
    c.rectFill(36, boxY, 540, 114, 0.92, 0.98, 0.95);
    c.rectStroke(36, boxY, 540, 114, 0.05, 0.58, 0.41, 0.9);
    c.text('EXAM-DAY PSI & IACRA STEP-BY-STEP CHECKLIST (UAG KNOWLEDGE TEST)', 48, boxY + 95, 8.8, 'F2', [0.02, 0.37, 0.27]);
    c.text('1. Create free FAA Tracking Number (FTN) at iacra.faa.gov at least 48 hours before booking.', 48, boxY + 76, 8.1, 'F1', [0.08, 0.22, 0.18]);
    c.text('2. Book "Unmanned Aircraft General - Small (UAG)" at faa.psiexams.com ($175 fee; 120 minutes).', 48, boxY + 60, 8.1, 'F1', [0.08, 0.22, 0.18]);
    c.text('3. Pack valid photo ID with photo, DOB, signature & street address (passport needs utility bill).', 48, boxY + 44, 8.1, 'F1', [0.08, 0.22, 0.18]);
    c.text('4. Use the provided CT-8080-2H sectional chart legend in the opening pages during the test!', 48, boxY + 28, 8.1, 'F2', [0.02, 0.37, 0.27]);
    c.text('5. Score >= 70% (42/60) -> wait 48h -> apply in IACRA -> print Temporary Certificate after TSA check.', 48, boxY + 12, 8.1, 'F1', [0.08, 0.22, 0.18]);
  }

  drawFooter(c, mode === 'full' ? 'Page 1 of 4' : 'Sample Page 1 of 1');
  return c.toStream();
}

// =========================================================================
// PAGE 2: CLASS B/C/D/E/G SECTIONAL SYMBOLS, LAANC & SPECIAL USE AIRSPACE
// =========================================================================
function renderPage2(): string {
  const c = new PdfCanvas();

  c.rectFill(36, 708, 540, 52, 0.059, 0.110, 0.180);
  c.text('PAGE 2: SECTIONAL AIRSPACE CLASSES, LAANC & SPECIAL USE AIRSPACE', 50, 738, 13.0, 'F2', [1, 1, 1]);
  c.text('CHART107 4-PAGE FULL EXAM PASS  |  FAA AIRMAN KNOWLEDGE SUPPLEMENT CT-8080-2H REFERENCE', 50, 720, 8.1, 'F1', [0.68, 0.89, 0.98]);

  // Section 3: Airspace Matrix
  c.text('3. CLASS A / B / C / D / E / G SECTIONAL CHART & LAANC MATRIX', 36, 686, 10.5, 'F2', [0.012, 0.412, 0.631]);
  c.line(36, 681, 576, 681, 0.012, 0.412, 0.631, 1.0);

  c.rectFill(36, 658, 540, 18, 0.90, 0.95, 0.98);
  c.text('CLASS', 42, 664, 8.0, 'F2', [0.06, 0.11, 0.18]);
  c.text('SECTIONAL SYMBOL', 114, 664, 7.9, 'F2', [0.06, 0.11, 0.18]);
  c.text('TYPICAL FLOOR / CEILING', 228, 664, 7.9, 'F2', [0.06, 0.11, 0.18]);
  c.text('PART 107 LAANC / EXAM TRAP', 384, 664, 7.9, 'F2', [0.06, 0.11, 0.18]);

  const airspaceRows: [string, string, string, string][] = [
    ['Class A', 'Not on VFR Sectional', '18,000 ft MSL (FL180) to FL600', 'IFR ONLY; zero Part 107 operations'],
    ['Class B', 'Solid Blue Rings', 'SFC core to 10,000 ft MSL', 'REQUIRED in SFC; free under shelves'],
    ['Class C', 'Solid Magenta Rings', 'SFC (5 NM) / 1,200 AGL (10 NM)', 'REQUIRED in 5 NM core; 4,000 AGL cap'],
    ['Class D', 'Dashed Blue Circle', 'SFC to [bracketed] ~2,500 AGL', 'REQUIRED; [-26] excludes 2,600 MSL'],
    ['Class E (SFC)', 'Dashed Magenta Ring', 'Surface to 17,999 ft MSL', 'REQUIRED (non-towered inst. airport)'],
    ['Class E (700)', 'Faded Magenta Band', 'Starts 700 ft AGL (Class G <700)', 'NO AUTH needed for 0-400 ft AGL!'],
    ['Class E (1200)', 'Faded Blue Vignette', 'Starts 1,200 ft AGL (rural/west)', 'NO AUTH needed for 0-400 ft AGL'],
    ['Class G', 'Unmarked / <700 AGL', 'Surface to 700 or 1,200 ft AGL', 'NO AUTH; 3 SM vis & TFRs still apply'],
  ];

  let y = 640;
  airspaceRows.forEach((row, idx) => {
    if (idx % 2 === 1) c.rectFill(36, y - 5, 540, 21, 0.96, 0.98, 0.99);
    c.text(row[0], 42, y + 2, 8.0, 'F2', [0.012, 0.412, 0.631]);
    c.text(row[1], 114, y + 2, 7.8, 'F1', [0.06, 0.11, 0.18]);
    c.text(row[2], 228, y + 2, 7.7, 'F1', [0.14, 0.21, 0.30]);
    c.text(row[3], 384, y + 2, 7.5, 'F2', [0.10, 0.16, 0.25]);
    c.line(36, y - 5, 576, y - 5, 0.85, 0.90, 0.94, 0.4);
    y -= 21;
  });

  // Section 4: Special Use Airspace & TFRs
  y -= 14;
  c.text('4. SPECIAL USE AIRSPACE (SUA), MTRs & TFRs (HIGH-YIELD EXAM TRAPS)', 36, y, 10.5, 'F2', [0.012, 0.412, 0.631]);
  c.line(36, y - 5, 576, y - 5, 0.012, 0.412, 0.631, 1.0);
  y -= 24;

  const suaRows: [string, string, string][] = [
    ['Prohibited (P-xxx)', 'Blue hatched border', 'NO flight ever without special agency exemption (White House, Camp David)'],
    ['Restricted (R-xxx)', 'Blue hatched border', 'Hazardous ops (artillery/missiles); need controlling agency permission when active'],
    ['Warning (W-xxx)', 'Blue hatched offshore', 'Starts 3 NM off US coast over international waters; same hazards as Restricted'],
    ['MOA (Military Ops)', 'Magenta hatched box', 'NO ATC auth required for Part 107; exercise extreme caution for fast mil jets'],
    ['Alert Area (A-xxx)', 'Magenta hatched box', 'High volume of student pilot training or unusual aerial activity; stay alert'],
    ['MTRs (VR / IR)', 'Gray arrow + code', '4 DIGITS (VR1234) = <=1,500 ft AGL (drone zone!). 3 DIGITS (IR210) = >1,500 ft'],
    ['Stadium TFR', 'FDC NOTAM 0/0367', '3 NM radius, SFC to 3,000 ft AGL, 1 hr before to 1 hr after qualifying games'],
    ['National Parks', 'Blue line with dots', 'FAA requests >=2,000 ft AGL; NPS prohibits launching/landing drones on park land'],
  ];

  suaRows.forEach((row, idx) => {
    if (idx % 2 === 1) c.rectFill(36, y - 5, 540, 20, 0.96, 0.98, 0.99);
    c.text(row[0], 42, y + 2, 8.1, 'F2', [0.06, 0.11, 0.18]);
    c.text(row[1], 150, y + 2, 7.9, 'F3', [0.012, 0.412, 0.631]);
    c.text(row[2], 256, y + 2, 7.8, 'F1', [0.14, 0.21, 0.30]);
    c.line(36, y - 5, 576, y - 5, 0.85, 0.90, 0.94, 0.4);
    y -= 20;
  });

  // Section 5: CT-8080-2H Sectional Symbols & Airport Data Block Box
  y -= 14;
  c.text('5. CT-8080-2H SECTIONAL SYMBOLS & AIRPORT DATA BLOCK DECODER', 36, y, 10.5, 'F2', [0.012, 0.412, 0.631]);
  c.line(36, y - 5, 576, y - 5, 0.012, 0.412, 0.631, 1.0);
  y -= 20;

  c.rectFill(36, y - 134, 540, 142, 0.95, 0.98, 1.0);
  c.rectStroke(36, y - 134, 540, 142, 0.72, 0.85, 0.93, 0.8);
  const symLines = [
    'OBSTACLE TOWERS:  1549 (349) -> Bold top = 1,549 ft MSL | Parentheses = 349 ft AGL. Add +400 ft to AGL in Class G (749 ft).',
    'AIRPORT COLOR:    BLUE airport = Control Tower operating | MAGENTA airport = Non-towered airport.',
    'DATA BLOCK:       "1185 L 48  122.8 C  RP 18" -> 1,185 ft MSL elev | Lighting (L) | 4,800 ft longest rwy | CTAF 122.8 | Right Pattern 18.',
    'PART-TIME TOWER:  "CT 118.4*" -> Asterisk (*) = part-time tower. Check Chart Supplement for after-hours E-surface or Class G reversion.',
    'MODE C VEIL:      Thin 30 NM magenta circle around Class B hub -> Manned transponder rule; does NOT require LAANC by itself.',
    'ISOGONIC LINE:    Dashed magenta line (e.g. 14 deg E) -> Magnetic variation between True North and Magnetic North.',
    'LAT / LON TICKS:  Each short tick = 1 minute (60\' per degree). Latitude increases UP (North); Longitude increases LEFT (West in US).',
    'ZERO-GRID LAANC:  0-foot UASFM grid square -> Never call tower! File manual FAA DroneZone request or Further Coordination.',
  ];
  let sy = y - 10;
  for (const line of symLines) {
    c.text(line, 46, sy, 7.6, 'F1', [0.08, 0.14, 0.22]);
    sy -= 15.8;
  }

  drawFooter(c, 'Page 2 of 4');
  return c.toStream();
}

// =========================================================================
// PAGE 3: METAR & TAF 4-STEP WORKFLOW, WEATHER CODES, DENSITY ALT & LOAD FACTOR
// =========================================================================
function renderPage3(): string {
  const c = new PdfCanvas();

  c.rectFill(36, 708, 540, 52, 0.012, 0.412, 0.631);
  c.text('PAGE 3: METAR & TAF DECODER, DENSITY ALTITUDE & LOAD FACTOR', 50, 738, 13.0, 'F2', [1, 1, 1]);
  c.text('CHART107 4-PAGE FULL EXAM PASS  |  14 CFR 107.51 WEATHER, AERODYNAMICS & RADIO OPS', 50, 720, 8.1, 'F1', [0.86, 0.95, 1]);

  // Section 6: METAR & TAF 4-Step Scan
  c.text('6. METAR & TAF 4-STEP PART 107 GO / NO-GO DECODER WORKFLOW', 36, 686, 10.5, 'F2', [0.012, 0.412, 0.631]);
  c.line(36, 681, 576, 681, 0.012, 0.412, 0.631, 1.0);

  c.rectFill(36, 636, 540, 38, 0.07, 0.13, 0.22);
  c.text('METAR: KSEA 141653Z 19009KT 5SM -DZ OVC008 09/08 A2990 RMK AO2', 46, 659, 8.4, 'F3', [0.40, 0.91, 0.98]);
  c.text('STEP 1: Vis 5SM (>=3 OK) | STEP 2: OVC008 = 800-500 = 300 ft max | STEP 3: Strip RMK | STEP 4: Spread 1C = Fog Risk', 46, 644, 7.8, 'F1', [0.92, 0.97, 1.0]);

  const metarRows: [string, string, string][] = [
    ['Visibility', 'M1/4SM / 1 1/2SM / P6SM', 'MUST be >= 3 SM! M1/4SM (<0.25 SM) = LIFR & 0 ft AGL NO-GO; P6SM = >6 SM'],
    ['Sky / Ceiling', 'FEW SCT | BKN OVC VV', 'ONLY BKN, OVC, VV are ceilings! Subtract 500 ft from lowest ceiling AGL'],
    ['Weather Codes', '-SHRA +TSRA FZRA BLSN', 'BR = Mist (5/8-6SM); FG = Fog (<5/8SM); TS/CB = severe shear/microburst'],
    ['Wind & Wind Barbs', '31015G24KT / VRB04KT', 'Printed METAR/TAF = True North; Spoken ATIS/AWOS = Magnetic. Long=10kt, Short=5kt'],
    ['TAF Change Groups', 'FM150200 / TEMPO / BECMG', 'FM = rapid permanent change; TEMPO = <1 hr; BECMG = gradual shift; PROB30/40'],
    ['Low-Level Shear', 'WS020/23050KT', 'Non-convective wind shear at 2,000 ft AGL, wind from 230 deg True at 50 kt'],
    ['Temp / Dewpoint', '09/08 or M06/M07', 'Celsius (M = minus). Spread <= 2C = Radiation/Advection Fog warning'],
    ['Flight Categories', 'VFR / MVFR / IFR / LIFR', 'VFR >3000 & >5SM | MVFR 1000-3000 or 3-5SM | IFR <1000 or <3SM | LIFR <500/<1SM'],
  ];

  let y = 617;
  metarRows.forEach((row, idx) => {
    if (idx % 2 === 1) c.rectFill(36, y - 5, 540, 20, 0.96, 0.98, 0.99);
    c.text(row[0], 42, y + 2, 8.0, 'F2', [0.06, 0.11, 0.18]);
    c.text(row[1], 136, y + 2, 7.8, 'F3', [0.012, 0.412, 0.631]);
    c.text(row[2], 264, y + 2, 7.6, 'F1', [0.14, 0.21, 0.30]);
    c.line(36, y - 5, 576, y - 5, 0.85, 0.90, 0.94, 0.4);
    y -= 20;
  });

  // Section 7: Stable vs Unstable + Fog Types
  y -= 10;
  c.text('7. AIR MASS STABILITY, THUNDERSTORMS & FOG FORMATION', 36, y, 10.2, 'F2', [0.012, 0.412, 0.631]);
  c.line(36, y - 4, 576, y - 4, 0.012, 0.412, 0.631, 1.0);
  y -= 18;

  c.rectFill(36, y - 86, 262, 96, 0.95, 0.98, 1.0);
  c.rectStroke(36, y - 86, 262, 96, 0.72, 0.85, 0.93, 0.8);
  c.text('STABLE VS UNSTABLE AIR MASSES', 46, y - 2, 8.3, 'F2', [0.012, 0.412, 0.631]);
  const airLines = [
    'STABLE: Stratiform clouds, poor vis (haze/fog),',
    '  smooth air, continuous/steady precipitation.',
    'UNSTABLE: Cumuliform clouds, good vis, bumpy',
    '  turbulent air, showery precipitation.',
    'INVERSION: Temp INCREASES with height; traps',
    '  haze/fog & creates shear at boundary.',
  ];
  let ay = y - 16;
  for (const line of airLines) {
    c.text(line, 46, ay, 7.5, 'F1', [0.10, 0.16, 0.25]);
    ay -= 11.4;
  }

  c.rectFill(314, y - 86, 262, 96, 0.95, 0.98, 1.0);
  c.rectStroke(314, y - 86, 262, 96, 0.72, 0.85, 0.93, 0.8);
  c.text('THUNDERSTORMS, MICROBURSTS & FOG', 324, y - 2, 8.3, 'F2', [0.012, 0.412, 0.631]);
  const stormLines = [
    'T-Storm Stages: Cumulus (updrafts) -> Mature',
    '  (rain hits ground, MAX hazard) -> Dissipating.',
    'Microburst: <2.5 mi wide, 5-15 min, 6000 fpm.',
    'Radiation Fog: Clear, calm night over land.',
    'Advection Fog: Warm moist air over cold surface.',
    'TAF Coverage: 5 SM radius around airport.',
  ];
  let sty = y - 16;
  for (const line of stormLines) {
    c.text(line, 324, sty, 7.5, 'F1', [0.10, 0.16, 0.25]);
    sty -= 11.4;
  }

  // Section 8: Load Factor, Density Altitude & Airport/ADM
  y -= 106;
  c.text('8. LOAD FACTOR TABLE, DENSITY ALTITUDE, RUNWAYS & 5 ATTITUDES', 36, y, 10.2, 'F2', [0.012, 0.412, 0.631]);
  c.line(36, y - 4, 576, y - 4, 0.012, 0.412, 0.631, 1.0);
  y -= 18;

  c.rectFill(36, y - 156, 262, 166, 0.95, 0.98, 1.0);
  c.rectStroke(36, y - 156, 262, 166, 0.72, 0.85, 0.93, 0.8);
  c.text('LOAD FACTOR & DENSITY ALTITUDE MATH', 46, y - 2, 8.4, 'F2', [0.012, 0.412, 0.631]);
  const perfLines = [
    'Level Bank Load Factor = 1 / cos(bank):',
    '  0 deg = 1.00G (+0% stall) | 30 deg = 1.15G (+7%)',
    '  45 deg = 1.41G (+19%)     | 60 deg = 2.00G (+41%)',
    '  75 deg = 3.86G (+96% stall speed increase)',
    'Example: 15 lb UAS @ 60 deg = 30.0 lbs load.',
    'Stall Cause: Exceeding Critical Angle of Attack.',
    'High Density Alt = High + Hot + Humid + Low Baro',
    '  (ISA = 15C / 29.92 inHg). Thin air cuts lift!',
    'Aft CG: Unstable, hard/impossible stall recovery.',
    'Cold LiPo: Good lift, severe voltage sag hazard.',
  ];
  let py = y - 18;
  for (const line of perfLines) {
    c.text(line, 46, py, 7.5, 'F1', [0.10, 0.16, 0.25]);
    py -= 13.8;
  }

  c.rectFill(314, y - 156, 262, 166, 0.95, 0.98, 1.0);
  c.rectStroke(314, y - 156, 262, 166, 0.72, 0.85, 0.93, 0.8);
  c.text('AIRPORTS, IMSAFE & 5 HAZARDOUS ATTITUDES', 324, y - 2, 8.4, 'F2', [0.012, 0.412, 0.631]);
  const opsLines = [
    'Runway Number = Magnetic Heading / 10 (27 = 270M).',
    'Hold-Short Marking: Stay on 2 SOLID lines side.',
    'Standard Pattern: Left turns (45 deg to downwind).',
    'Unlisted CTAF/UNICOM: Monitor 122.9 MHz MULTICOM.',
    'IMSAFE: Illness, Meds, Stress, Alcohol, Fatigue, E.',
    'Anti-Authority -> "Follow the rules."',
    'Impulsivity    -> "Not so fast. Think first."',
    'Invulnerability-> "It could happen to me."',
    'Macho          -> "Taking chances is foolish."',
    'Resignation    -> "I am not helpless..."',
  ];
  let oy = y - 18;
  for (const line of opsLines) {
    c.text(line, 324, oy, 7.5, 'F1', [0.10, 0.16, 0.25]);
    oy -= 13.8;
  }

  drawFooter(c, 'Page 3 of 4');
  return c.toStream();
}

const DEFAULT_HIGH_MISS_TRAPS: CramPdfMissedItem[] = [
  {
    cfrRef: '14 CFR 107.41',
    topicName: 'Airspace & Charts',
    question: 'Dashed Magenta vs Faded Magenta Class E Floor Trap',
    correctAnswer: 'Dashed Magenta = Surface (LAANC Required); Faded = 700 ft AGL (Class G <400 ft)',
    explanation: 'Only surface Class E designated for an airport requires prior ATC authorization.',
  },
  {
    cfrRef: '14 CFR 107.51(c)',
    topicName: 'Weather & METAR',
    question: 'M1/4SM or 2SM Visibility with High Ceiling (e.g. OVC015)',
    correctAnswer: 'NO-GO (0 ft AGL) whenever visibility < 3 SM regardless of cloud base',
    explanation: '3 statute miles minimum visibility is mandatory across every airspace class.',
  },
  {
    cfrRef: 'FAA Chart Guide',
    topicName: 'Airspace & Charts',
    question: 'Reading [-26] inside Class D Dashed Blue Ring',
    correctAnswer: 'Surface up to, but NOT including, 2,600 ft MSL',
    explanation: 'The minus sign excludes the exact top altitude; bracketed numbers are MSL.',
  },
  {
    cfrRef: '14 CFR 107.3',
    topicName: 'Regulations',
    question: 'Maximum Small UAS Takeoff Weight Limit',
    correctAnswer: 'Strictly less than 55.0 lbs (54.99 lbs max including battery & payload)',
    explanation: 'Exactly 55.0 lbs is NOT eligible for Part 107 and cannot be waived under 107.205.',
  },
  {
    cfrRef: 'FAA Chart Guide',
    topicName: 'Airspace & Charts',
    question: '4-Digit vs 3-Digit Military Training Route (VR1234 vs IR210)',
    correctAnswer: '4 digits (VR1234) = NO segment above 1,500 ft AGL (direct UAS conflict)',
    explanation: '3-digit MTRs have at least one segment above 1,500 ft AGL.',
  },
  {
    cfrRef: 'PHAK Ch. 5',
    topicName: 'Loading & Performance',
    question: '60-Degree Level Bank Load Factor & Stall Speed Multiplier',
    correctAnswer: '2.00G load factor (doubles effective weight; +41% stall speed)',
    explanation: 'Stall occurs only when Critical Angle of Attack is exceeded at any airspeed.',
  },
  {
    cfrRef: '14 CFR 107.9',
    topicName: 'Regulations',
    question: '$500 Accident Reporting Threshold Property Scope',
    correctAnswer: 'Within 10 calendar days ONLY for damage >$500 to property OTHER than the drone',
    explanation: 'Destroying your own $3,000 drone with zero third-party injury/damage is not reportable.',
  },
  {
    cfrRef: '14 CFR Part 89',
    topicName: 'Night & Remote ID',
    question: 'Sub-250g DJI Mini Commercial Registration & Remote ID',
    correctAnswer: 'MUST register ($5) and broadcast Remote ID for all Part 107 commercial flights',
    explanation: 'The 250g exemption applies ONLY to recreational TRUST flights.',
  },
  {
    cfrRef: 'AIM 4-3-3',
    topicName: 'Airport Ops & Radio',
    question: 'Left Downwind Runway 18 Heading & Runway Side',
    correctAnswer: 'Flying North (360 deg) on the EAST side of Runway 18',
    explanation: 'Downwind flies opposite landing heading (180 -> 360) with runway on pilot\'s left.',
  },
  {
    cfrRef: '14 CFR 107.110',
    topicName: 'Night & Remote ID',
    question: 'Category 1 Operations Over People Hardware Rule',
    correctAnswer: '<= 0.55 lbs (250g) WITH prop guards (zero exposed skin-lacerating blades)',
    explanation: 'Sustained flight over open-air assemblies also requires Part 89 Remote ID broadcast.',
  },
];

// =========================================================================
// PAGE 4: PERSONALIZED MISSED-QUESTIONS & WEAK-DOMAIN REMEDIATION SHEET
// =========================================================================
function renderPage4(options: CramPdfOptions): string {
  const c = new PdfCanvas();

  c.rectFill(36, 708, 540, 52, 0.059, 0.110, 0.180);
  c.text('PAGE 4: PERSONALIZED SCORE REPORT & REMEDIATION SHEET', 50, 738, 13.0, 'F2', [1, 1, 1]);
  c.text('GENERATED PRIVATELY IN YOUR BROWSER FROM LIVE DRILL & 60-Q MOCK TELEMETRY', 50, 720, 8.1, 'F1', [0.68, 0.89, 0.98]);

  // Personal Readiness Snapshot
  c.rectFill(36, 636, 540, 60, 0.93, 0.97, 1.0);
  c.rectStroke(36, 636, 540, 60, 0.012, 0.412, 0.631, 0.9);
  const scoreStr =
    options.scoreLabel ||
    (typeof options.scorePct === 'number' && Number.isFinite(options.scorePct)
      ? `${Math.round(options.scorePct)}% (${options.scorePct >= 70 ? 'PASSING >= 70% FAA THRESHOLD' : 'BELOW 70% - DRILL BEFORE PAYING $175 PSI FEE'})`
      : 'No completed score yet (Target >= 85% across all 6 ACS domains; FAA pass = 70%)');
  const focusStr = options.weakTopic || 'Airspace & Sectional Charts (highest historical PSI miss rate)';
  c.text('YOUR LIVE CHART107 PSI READINESS SNAPSHOT', 48, 680, 9.0, 'F2', [0.012, 0.412, 0.631]);
  c.text(`Latest Score:   ${scoreStr}`, 48, 663, 8.3, 'F1', [0.06, 0.11, 0.18]);
  c.text(`Priority Focus: ${focusStr}`, 48, 648, 8.3, 'F2', [0.58, 0.16, 0.16]);

  let y = 616;

  // Optional 6-Domain Score Bars (if present)
  if (options.domainScores && options.domainScores.length > 0) {
    c.text('6-DOMAIN ACS PERFORMANCE BREAKDOWN', 36, y, 9.6, 'F2', [0.012, 0.412, 0.631]);
    c.line(36, y - 4, 576, y - 4, 0.012, 0.412, 0.631, 0.8);
    y -= 18;
    const cols = options.domainScores.slice(0, 6);
    cols.forEach((d, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const bx = col === 0 ? 36 : 314;
      const by = y - row * 24;
      c.rectFill(bx, by - 14, 262, 19, 0.96, 0.98, 0.99);
      c.rectStroke(bx, by - 14, 262, 19, 0.82, 0.88, 0.93, 0.5);
      c.text(`${d.name}`, bx + 8, by - 7, 7.8, 'F2', [0.06, 0.11, 0.18]);
      const statColor: [number, number, number] = d.total === 0 ? [0.38, 0.44, 0.52] : d.pct >= 70 ? [0.02, 0.47, 0.34] : [0.74, 0.08, 0.24];
      c.text(`${d.correct}/${d.total} (${d.pct}%)`, bx + 194, by - 7, 7.8, 'F3', statColor);
    });
    y -= Math.ceil(cols.length / 2) * 24 + 10;
  }

  // Missed Questions OR Top 10 FAA High-Miss Traps
  const hasRealMisses = Array.isArray(options.missedItems) && options.missedItems.length > 0;
  const allItems = hasRealMisses ? options.missedItems! : DEFAULT_HIGH_MISS_TRAPS;

  c.text(
    hasRealMisses
      ? `YOUR MISSED QUESTIONS REMEDIATION (${allItems.length} RECORDED MISSES)`
      : 'TOP FAA HIGH-MISS EXAM TRAPS (COMPLETE A DRILL OR 60-Q MOCK TO POPULATE YOUR OWN MISSES)',
    36,
    y,
    9.6,
    'F2',
    [0.012, 0.412, 0.631]
  );
  c.line(36, y - 4, 576, y - 4, 0.012, 0.412, 0.631, 0.9);
  y -= 17;

  let renderedCount = 0;
  const maxRenderItems = 10;
  for (let i = 0; i < Math.min(allItems.length, maxRenderItems); i++) {
    const item = allItems[i];
    const qLines = wrapClean(`${i + 1}. [${item.topicName} | ${item.cfrRef}] ${item.question}`, 94, 3);
    const mLines = item.metarSample ? wrapClean(`WEATHER: ${item.metarSample}`, 86, 2) : [];
    const aLines = wrapClean(`CORRECT: ${item.correctAnswer}`, 94, 2);
    const eLines = wrapClean(`WHY: ${item.explanation}`, 98, 3);

    const cardH =
      10 +
      qLines.length * 9.8 +
      mLines.length * 9.2 +
      aLines.length * 9.6 +
      eLines.length * 9.2;

    const remainingAfter = allItems.length - (i + 1);
    const minBottom = remainingAfter > 0 ? 74 : 56;
    if (y - cardH < minBottom) break;

    c.rectFill(36, y - cardH + 8, 540, cardH, i % 2 === 0 ? 0.97 : 0.95, 0.98, 1.0);
    c.rectStroke(36, y - cardH + 8, 540, cardH, 0.80, 0.87, 0.93, 0.6);

    let cy = y - 1;
    for (const ql of qLines) {
      c.text(ql, 44, cy, 7.7, 'F2', [0.06, 0.11, 0.18]);
      cy -= 9.8;
    }
    for (const ml of mLines) {
      c.text(ml, 44, cy, 7.1, 'F3', [0.012, 0.412, 0.631]);
      cy -= 9.2;
    }
    for (const al of aLines) {
      c.text(al, 44, cy, 7.5, 'F2', [0.02, 0.45, 0.32]);
      cy -= 9.6;
    }
    for (const el of eLines) {
      c.text(el, 44, cy, 7.2, 'F1', [0.18, 0.25, 0.34]);
      cy -= 9.2;
    }

    y -= cardH + 5;
    renderedCount++;
  }

  const remainingItems = allItems.length - renderedCount;
  if (remainingItems > 0) {
    const summaryY = Math.max(58, Math.min(y - 2, 70));
    c.rectFill(36, summaryY - 6, 540, 18, 0.90, 0.95, 0.98);
    c.text(
      `+ ${remainingItems} more missed item${remainingItems === 1 ? '' : 's'} saved in your browser session (select "Missed Questions" in Flight Deck to drill all).`,
      44,
      summaryY,
      7.7,
      'F2',
      [0.012, 0.412, 0.631]
    );
  }

  drawFooter(c, 'Page 4 of 4');
  return c.toStream();
}

export function buildPart107CramPdf(options: CramPdfOptions): Uint8Array {
  const mode = options.mode === 'full' ? 'full' : 'sample';
  const pageStreams: string[] = [renderPage1(mode)];
  if (mode === 'full') {
    pageStreams.push(renderPage2());
    pageStreams.push(renderPage3());
    pageStreams.push(renderPage4(options));
  }

  // Build PDF-1.4 objects:
  // 1: Catalog, 2: Pages, 3: F1 Helvetica, 4: F2 Helvetica-Bold, 5: F3 Courier
  // Then for each page i: contentObj = 6 + i*2, pageObj = 7 + i*2
  const objects: string[] = [];
  const pageObjNums: number[] = [];

  for (let i = 0; i < pageStreams.length; i++) {
    pageObjNums.push(7 + i * 2);
  }

  objects.push('<< /Type /Catalog /Pages 2 0 R >>');
  objects.push(`<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(' ')}] /Count ${pageObjNums.length} >>`);
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>');

  const encoder = new TextEncoder();

  for (let i = 0; i < pageStreams.length; i++) {
    const stream = pageStreams[i];
    const streamLen = encoder.encode(stream).length;
    const contentNum = 6 + i * 2;
    objects.push(`<< /Length ${streamLen} >>\nstream\n${stream}\nendstream`);
    objects.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents ${contentNum} 0 R >>`
    );
  }

  let pdf = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
  const offsets: number[] = [0];
  let byteCursor = encoder.encode(pdf).length;

  for (let i = 0; i < objects.length; i++) {
    offsets.push(byteCursor);
    const chunk = `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
    pdf += chunk;
    byteCursor += encoder.encode(chunk).length;
  }

  const xrefOffset = byteCursor;
  let xref = `xref\n0 ${objects.length + 1}\n`;
  xref += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  const trailer =
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\n` +
    `startxref\n${xrefOffset}\n%%EOF\n`;

  return encoder.encode(pdf + xref + trailer);
}

export function downloadPart107CramPdf(options: CramPdfOptions, filename?: string): void {
  const bytes = buildPart107CramPdf(options);
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download =
    filename ||
    (options.mode === 'full' ? 'chart107-2026-part107-4page-cram-sheet.pdf' : 'chart107-sample-cram-sheet.pdf');
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
