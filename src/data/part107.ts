export type TopicSlug =
  | 'regulations-14-cfr-107'
  | 'airspace-sectional-charts'
  | 'aviation-weather-metar-taf'
  | 'loading-performance-cg'
  | 'airport-operations-radio'
  | 'night-operations-remote-id';

export type VisualFigureId =
  | 'fig-class-e-sfc-vs-700'
  | 'fig-class-d-minus-26'
  | 'fig-tower-1549-349'
  | 'fig-class-b-mode-c'
  | 'fig-runway-27-09'
  | 'fig-segmented-circle-rp'
  | 'fig-load-factor-60'
  | 'fig-ctaf-1228'
  | 'fig-restricted-r2508'
  | 'fig-mtr-vr-ir'
  | 'fig-wind-barb-25'
  | 'fig-lat-lon-grid';

export interface Part107Question {
  id: string;
  topic: TopicSlug;
  tier: 'free' | 'pro';
  cfrRef: string;
  question: string;
  metarSample?: string;
  figureId?: VisualFigureId;
  airspaceTags?: ('B' | 'C' | 'D' | 'E' | 'G')[];
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

export interface TopicSpec {
  slug: TopicSlug;
  name: string;
  shortName: string;
  examWeight: string;
  metaTitle: string;
  metaDesc: string;
  uniqueIntro: string;
  keyRules: { rule: string; value: string; citation: string }[];
  whoShouldSkip: string;
  faqs: { q: string; a: string }[];
}

export interface AirspaceClassSpec {
  slug: string;
  code: 'B' | 'C' | 'D' | 'E' | 'G';
  name: string;
  chartColor: string;
  chartLineStyle: string;
  typicalFloor: string;
  typicalCeiling: string;
  laancRequired: boolean;
  metaTitle: string;
  metaDesc: string;
  uniqueIntro: string;
  identificationTips: string[];
  part107Rules: string[];
  whoShouldSkip: string;
  faqs: { q: string; a: string }[];
}

export interface ComparisonSpec {
  slug: string;
  title: string;
  metaTitle: string;
  metaDesc: string;
  leftName: string;
  rightName: string;
  verdictBadge: string;
  winnerSummary: string;
  whoShouldSkip: string;
  studioHref: string;
  studioLabel: string;
  rows: { criterion: string; left: string; right: string; winner: 'left' | 'right' | 'tie' }[];
  faqs: { q: string; a: string }[];
}

export interface BriefingSpec {
  slug: string;
  title: string;
  metaTitle: string;
  metaDesc: string;
  category: string;
  readMin: number;
  tldr: string;
  studioHref: string;
  studioLabel: string;
  recommendedPartners: ('pilotinstitute' | 'dronepilotgs' | 'skywatch' | 'bhdrones' | 'sportys')[];
  sections: { heading: string; paragraphs: string[]; formula?: string; bullets?: string[] }[];
  whoShouldSkip: string;
  faqs: { q: string; a: string }[];
}

export type FlightCategoryCode = 'VFR' | 'MVFR' | 'IFR' | 'LIFR';
export type LegalStatusCode = 'GO' | 'CAUTION' | 'NO-GO';

export interface MetarDecodeResult {
  raw: string;
  reportType: 'METAR' | 'SPECI' | 'TAF';
  station: string;
  timeZulu: string;
  windDir: string;
  windSpeedKt: number;
  windGustKt: number | null;
  visibilitySm: number;
  visibilityDisplay: string;
  weatherPhenomena: string[];
  clouds: { code: string; desc: string; altFtAgl: number; isCeiling: boolean }[];
  lowestCeilingFt: number | null;
  flightCategory: FlightCategoryCode;
  tempC: number | null;
  dewpointC: number | null;
  spreadC: number | null;
  altimeterInHg: number | null;
  maxLegalDroneFtAgl: number;
  part107Legal: boolean;
  legalStatus: LegalStatusCode;
  verdictTitle: string;
  verdictReasons: string[];
  hasConvectiveHazard: boolean;
}

export interface TafPeriodResult {
  type: 'INITIAL' | 'FM' | 'TEMPO' | 'BECMG' | 'PROB30' | 'PROB40';
  timeLabel: string;
  rawBlock: string;
  windDir: string;
  windSpeedKt: number;
  windGustKt: number | null;
  windShear: string | null;
  visibilitySm: number;
  visibilityDisplay: string;
  weatherPhenomena: string[];
  clouds: { code: string; desc: string; altFtAgl: number; isCeiling: boolean }[];
  lowestCeilingFt: number | null;
  flightCategory: FlightCategoryCode;
  maxLegalDroneFtAgl: number;
  part107Legal: boolean;
  legalStatus: LegalStatusCode;
  summary: string;
}

export interface TafDecodeResult {
  isTaf: boolean;
  raw: string;
  station: string;
  modifier: 'AMD' | 'COR' | null;
  issueTimeZulu: string;
  validWindow: string;
  periods: TafPeriodResult[];
}

export const METAR_PRESETS = [
  {
    label: 'KJFK · Marginal Rain',
    raw: 'KJFK 141851Z 31015G24KT 6SM -RA BKN018 OVC035 12/08 A2982 RMK AO2',
    note: 'Legal up to 400 ft AGL (ceiling 1,800 ft -> 500 ft below = 1,300 ft; gusty 24 kt wind caution)',
  },
  {
    label: 'KLAX · Low Marine Layer',
    raw: 'KLAX 141453Z 25008KT 2SM BR OVC007 15/14 A2994 RMK AO2',
    note: 'ILLEGAL for Part 107: visibility 2 SM (< 3 SM min) -> 0 ft AGL NO-GO',
  },
  {
    label: 'KDEN · High Density Alt',
    raw: 'KDEN 141953Z 18012KT 10SM FEW080 SCT120 32/04 A2978 RMK AO2',
    note: 'Legal clear VFR, but 32C at 5,434 ft elevation creates high density altitude (~8,600 ft)',
  },
  {
    label: 'KSEA · Low Overcast',
    raw: 'KSEA 141653Z 19009KT 5SM -DZ OVC008 09/08 A2990 RMK AO2',
    note: 'Legal visibility (5 SM), but OVC008 caps flight at 300 ft AGL (800 - 500 ft clearance)',
  },
  {
    label: 'KMIA · Convective Gusts',
    raw: 'KMIA 142053Z 14018G29KT 4SM +TSRA BKN022CB OVC045 27/24 A2986',
    note: 'Legal minima met on paper, but active +TSRA CB thunderstorm + 29 kt gusts = CAUTION/NO-GO hazard',
  },
  {
    label: 'KORD · Crisp VFR Day',
    raw: 'KORD 141751Z 29010KT 10SM SCT045 18/06 A3014 RMK AO2',
    note: 'Ideal Part 107 conditions: 10 SM visibility, no ceiling (SCT is not a ceiling), 10 kt wind',
  },
] as const;

export const TAF_PRESETS = [
  {
    label: 'TAF KDEN · Cold Front + Shear',
    raw: 'TAF KDEN 141720Z 1418/1524 17014KT P6SM SCT070 FM150200 34018G28KT 3SM -SHRA BKN015 TEMPO 1504/1508 1 1/2SM +TSRA BKN008CB BECMG 1510/1512 31010KT P6SM SCT045 WS020/33045KT',
    note: 'Multi-period TAF with FM permanent shift, TEMPO thunderstorm drop to 1.5 SM (NO-GO), and wind shear',
  },
  {
    label: 'TAF AMD KSFO · Marine Fog Lift',
    raw: 'TAF AMD KSFO 141320Z 1413/1518 28007KT M1/4SM FG OVC003 FM141700 29012KT 5SM BR BKN009 FM142000 30016G24KT P6SM FEW025',
    note: 'Amended TAF starting in LIFR M1/4SM fog (NO-GO), lifting to 400 ft legal cap at 17:00Z, then VFR',
  },
] as const;

const WX_MAP: Record<string, string> = {
  '-RA': 'Light Rain',
  RA: 'Moderate Rain',
  '+RA': 'Heavy Rain',
  '-SHRA': 'Light Rain Showers',
  SHRA: 'Rain Showers',
  '+SHRA': 'Heavy Rain Showers',
  '-TSRA': 'Thunderstorm with Light Rain',
  TSRA: 'Thunderstorm with Rain',
  '+TSRA': 'Heavy Thunderstorm with Rain',
  VCTS: 'Thunderstorm in Vicinity',
  TS: 'Thunderstorm',
  '-FZRA': 'Light Freezing Rain',
  FZRA: 'Freezing Rain',
  '+FZRA': 'Heavy Freezing Rain',
  '-DZ': 'Light Drizzle',
  DZ: 'Drizzle',
  '+DZ': 'Heavy Drizzle',
  '-FZDZ': 'Light Freezing Drizzle',
  FZDZ: 'Freezing Drizzle',
  '-SN': 'Light Snow',
  SN: 'Moderate Snow',
  '+SN': 'Heavy Snow',
  '-SHSN': 'Light Snow Showers',
  BLSN: 'Blowing Snow',
  BR: 'Mist (5/8 to 6 SM)',
  FG: 'Fog (< 5/8 SM)',
  FZFG: 'Freezing Fog',
  HZ: 'Haze',
  FU: 'Smoke',
  SQ: 'Squalls',
  GR: 'Hail',
  GS: 'Small Hail / Snow Pellets',
  PL: 'Ice Pellets',
  VCSH: 'Showers in Vicinity',
  DU: 'Widespread Dust',
  SA: 'Sand',
};

const CLOUD_NAMES: Record<string, string> = {
  FEW: 'Few (1/8-2/8 sky)',
  SCT: 'Scattered (3/8-4/8 sky)',
  BKN: 'Broken (5/8-7/8 · CEILING)',
  OVC: 'Overcast (8/8 · CEILING)',
  VV: 'Vertical Visibility (Indefinite CEILING)',
};

function computeFlightCategory(visibilitySm: number, lowestCeilingFt: number | null): FlightCategoryCode {
  if (visibilitySm < 1 || (lowestCeilingFt !== null && lowestCeilingFt < 500)) return 'LIFR';
  if (visibilitySm < 3 || (lowestCeilingFt !== null && lowestCeilingFt < 1000)) return 'IFR';
  if (visibilitySm <= 5 || (lowestCeilingFt !== null && lowestCeilingFt <= 3000)) return 'MVFR';
  return 'VFR';
}

function parseVisibilityFromTokens(tokens: string[]): { visibilitySm: number; visibilityDisplay: string } {
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    // Handle fractional visibility: M1/4SM, 1/4SM, 1/2SM, 3/4SM, 1 1/2SM, 2 1/2SM
    const fracMatch = t.match(/^(M|P)?(\d+)\/(\d+)SM$/);
    if (fracMatch) {
      const prefix = fracMatch[1] || '';
      const num = Number(fracMatch[2]);
      const den = Number(fracMatch[3]) || 1;
      const whole = !prefix && i > 0 && /^\d+$/.test(tokens[i - 1]) ? Number(tokens[i - 1]) : 0;
      const rawVal = whole + num / den;
      const rounded = Math.round(rawVal * 100) / 100;
      if (prefix === 'M') {
        const lessVal = Math.max(0.05, Math.round((rawVal - 0.01) * 100) / 100);
        return {
          visibilitySm: lessVal,
          visibilityDisplay: `< ${rounded} SM (${t})`,
        };
      }
      if (prefix === 'P') {
        return {
          visibilitySm: Math.round((rawVal + 0.5) * 100) / 100,
          visibilityDisplay: `> ${rounded} SM (${t})`,
        };
      }
      return {
        visibilitySm: rounded,
        visibilityDisplay: whole > 0 ? `${whole} ${num}/${den} SM (${rounded} SM)` : `${num}/${den} SM (${rounded} SM)`,
      };
    }

    // Handle whole number visibility: 10SM, 6SM, 2SM, P6SM, M1SM, 0SM
    const wholeMatch = t.match(/^(M|P)?(\d+)SM$/);
    if (wholeMatch) {
      const prefix = wholeMatch[1] || '';
      const val = Number(wholeMatch[2]);
      if (prefix === 'M') {
        const lessVal = Math.max(0.05, Math.round((val - 0.05) * 100) / 100);
        return {
          visibilitySm: lessVal,
          visibilityDisplay: `< ${val} SM (${t})`,
        };
      }
      if (prefix === 'P') {
        return {
          visibilitySm: val + 1,
          visibilityDisplay: `> ${val} SM (${t})`,
        };
      }
      return {
        visibilitySm: val,
        visibilityDisplay: `${val} SM`,
      };
    }
  }
  return { visibilitySm: 10, visibilityDisplay: '10 SM' };
}

function parseWindFromTokens(tokens: string[]): { windDir: string; windSpeedKt: number; windGustKt: number | null } {
  const windTok = tokens.find((t) => /^(?:\d{3}|VRB)\d{2,3}(?:G\d{2,3})?KT$/.test(t)) || '';
  const wm = windTok.match(/^(\d{3}|VRB)(\d{2,3})(?:G(\d{2,3}))?KT$/);
  if (!wm) return { windDir: 'Calm', windSpeedKt: 0, windGustKt: null };
  const windDir = wm[1] === 'VRB' ? 'Variable' : wm[1] === '000' && Number(wm[2]) === 0 ? 'Calm' : `${wm[1]}° True`;
  return {
    windDir,
    windSpeedKt: Number(wm[2]),
    windGustKt: wm[3] ? Number(wm[3]) : null,
  };
}

function parseCloudsFromTokens(tokens: string[]): {
  clouds: { code: string; desc: string; altFtAgl: number; isCeiling: boolean }[];
  lowestCeilingFt: number | null;
  hasCbCloud: boolean;
} {
  const clouds: { code: string; desc: string; altFtAgl: number; isCeiling: boolean }[] = [];
  let hasCbCloud = false;
  for (const t of tokens) {
    const cm = t.match(/^(FEW|SCT|BKN|OVC|VV)(\d{3})(CB|TCU)?$/);
    if (cm) {
      const code = cm[1];
      const altFtAgl = Number(cm[2]) * 100;
      const isCeiling = code === 'BKN' || code === 'OVC' || code === 'VV';
      if (cm[3] === 'CB') hasCbCloud = true;
      const suffix = cm[3] === 'CB' ? ' + Cumulonimbus' : cm[3] === 'TCU' ? ' + Towering Cumulus' : '';
      clouds.push({ code: t, desc: `${CLOUD_NAMES[code]}${suffix}`, altFtAgl, isCeiling });
    }
  }
  const ceilings = clouds.filter((c) => c.isCeiling).map((c) => c.altFtAgl);
  const lowestCeilingFt = ceilings.length ? Math.min(...ceilings) : null;
  return { clouds, lowestCeilingFt, hasCbCloud };
}

function parseWeatherFromTokens(tokens: string[]): { weatherPhenomena: string[]; hasThunderstormWx: boolean } {
  const weatherPhenomena: string[] = [];
  let hasThunderstormWx = false;
  for (const t of tokens) {
    if (WX_MAP[t]) {
      weatherPhenomena.push(`${t} (${WX_MAP[t]})`);
      if (t.includes('TS')) hasThunderstormWx = true;
    } else if (/^([+-]|VC)?(MI|PR|BC|DR|BL|SH|TS|FZ)?(DZ|RA|SN|SG|IC|PL|GR|GS|UP|BR|FG|FU|VA|DU|SA|HZ|PY|PO|SQ|FC|SS|DS)+$/.test(t)) {
      if (t.length >= 2 && t.length <= 7 && !/^(SKC|CLR|FEW|SCT|BKN|OVC|NSC|NCD|CAVOK|NOSIG|TEMPO|BECMG|AUTO|COR|AMD|TAF|METAR|SPECI)$/.test(t)) {
        weatherPhenomena.push(t);
        if (t.includes('TS')) hasThunderstormWx = true;
      }
    }
  }
  return { weatherPhenomena, hasThunderstormWx };
}

function parseWindShearFromTokens(tokens: string[]): string | null {
  const wsTok = tokens.find((t) => /^WS(\d{3})\/(\d{3})(\d{2,3})KT$/.test(t));
  if (!wsTok) return null;
  const m = wsTok.match(/^WS(\d{3})\/(\d{3})(\d{2,3})KT$/)!;
  const altFt = Number(m[1]) * 100;
  return `Low-Level Wind Shear at ${altFt.toLocaleString()} ft AGL: ${m[2]}° @ ${Number(m[3])} kt (${wsTok})`;
}

export function isTafString(input: string): boolean {
  const raw = String(input || '').trim().toUpperCase().replace(/\s+/g, ' ');
  if (!raw) return false;
  if (/^TAF(\s+(AMD|COR))?\b/.test(raw)) return true;
  return /\b\d{4}\/\d{4}\b/.test(raw) && /\b(FM\d{6}|TEMPO|BECMG|PROB30|PROB40)\b/.test(raw);
}

export function decodeTaf(input: string): TafDecodeResult {
  const raw = String(input || '').trim().toUpperCase().replace(/\s+/g, ' ');
  const tokens = raw ? raw.split(' ') : [];
  const tafDetected = isTafString(raw);

  let idx = 0;
  let modifier: 'AMD' | 'COR' | null = null;
  if (tokens[idx] === 'TAF') idx++;
  if (tokens[idx] === 'AMD' || tokens[idx] === 'COR') {
    modifier = tokens[idx] as 'AMD' | 'COR';
    idx++;
  }

  const station = /^[A-Z0-9]{4}$/.test(tokens[idx] || '') ? tokens[idx++] : 'KXYZ';
  let issueTimeZulu = 'Not specified';
  if (/^\d{6}Z$/.test(tokens[idx] || '')) {
    const tt = tokens[idx++];
    issueTimeZulu = `Day ${tt.slice(0, 2)} at ${tt.slice(2, 4)}:${tt.slice(4, 6)} UTC`;
  }
  let validWindow = '24-30 hr forecast';
  if (/^\d{4}\/\d{4}$/.test(tokens[idx] || '')) {
    const vw = tokens[idx++];
    validWindow = `Day ${vw.slice(0, 2)} ${vw.slice(2, 4)}:00Z to Day ${vw.slice(5, 7)} ${vw.slice(7, 9)}:00Z`;
  }

  const rmkIdx = tokens.indexOf('RMK', idx);
  const bodyTokens = rmkIdx >= 0 ? tokens.slice(idx, rmkIdx) : tokens.slice(idx);

  interface RawChunk {
    type: TafPeriodResult['type'];
    timeLabel: string;
    tokens: string[];
  }

  const chunks: RawChunk[] = [];
  let current: RawChunk = {
    type: 'INITIAL',
    timeLabel: `Base Period (${validWindow})`,
    tokens: [],
  };

  for (let i = 0; i < bodyTokens.length; i++) {
    const t = bodyTokens[i];
    if (/^FM\d{6}$/.test(t)) {
      if (current.tokens.length || chunks.length === 0) chunks.push(current);
      const day = t.slice(2, 4);
      const hh = t.slice(4, 6);
      const mm = t.slice(6, 8);
      current = {
        type: 'FM',
        timeLabel: `From Day ${day} ${hh}:${mm}Z (Rapid Permanent Change)`,
        tokens: [t],
      };
    } else if (t === 'TEMPO' || t === 'BECMG' || t === 'PROB30' || t === 'PROB40') {
      if (current.tokens.length || chunks.length === 0) chunks.push(current);
      const nextTok = bodyTokens[i + 1] || '';
      const hasRange = /^\d{4}\/\d{4}$/.test(nextTok);
      const rangeText = hasRange
        ? `Day ${nextTok.slice(0, 2)} ${nextTok.slice(2, 4)}:00Z-${nextTok.slice(5, 7)}/${nextTok.slice(7, 9)}:00Z`
        : 'Forecast Window';
      const labelPrefix =
        t === 'TEMPO'
          ? 'TEMPO (<1 hr fluctuations)'
          : t === 'BECMG'
            ? 'BECMG (Gradual shift)'
            : `${t} (${t.slice(4)}% probability)`;
      const startTokens = hasRange ? [t, nextTok] : [t];
      if (hasRange) i++;
      current = {
        type: t,
        timeLabel: `${labelPrefix}: ${rangeText}`,
        tokens: startTokens,
      };
    } else {
      current.tokens.push(t);
    }
  }
  if (current.tokens.length || chunks.length === 0) {
    chunks.push(current);
  }

  // Inherit baseline conditions for TEMPO/PROB/BECMG blocks that omit wind, vis, or sky tokens
  let carryVis = { visibilitySm: 10, visibilityDisplay: '10 SM' };
  let carryWind = { windDir: 'Calm', windSpeedKt: 0, windGustKt: null as number | null };
  let carryClouds: { code: string; desc: string; altFtAgl: number; isCeiling: boolean }[] = [];
  let carryLowestCeilingFt: number | null = null;
  let carryHasCbCloud = false;

  const periods: TafPeriodResult[] = chunks.map((chunk) => {
    const contentTokens = chunk.tokens.filter(
      (t) => !/^(FM\d{6}|TEMPO|BECMG|PROB30|PROB40|\d{4}\/\d{4})$/.test(t)
    );
    const hasVisToken = contentTokens.some((t) => /^(M|P)?(\d+\/)?\d+SM$/.test(t));
    const vis = hasVisToken ? parseVisibilityFromTokens(contentTokens) : carryVis;
    const hasWindToken = contentTokens.some((t) => /^(?:\d{3}|VRB)\d{2,3}(?:G\d{2,3})?KT$/.test(t));
    const wind = hasWindToken ? parseWindFromTokens(contentTokens) : carryWind;
    const hasSkyToken = contentTokens.some(
      (t) => /^(FEW|SCT|BKN|OVC|VV)\d{3}(CB|TCU)?$/.test(t) || /^(SKC|CLR|NSC|NCD|CAVOK)$/.test(t)
    );
    const parsedClouds = hasSkyToken
      ? parseCloudsFromTokens(contentTokens)
      : { clouds: carryClouds, lowestCeilingFt: carryLowestCeilingFt, hasCbCloud: carryHasCbCloud };
    const { clouds, lowestCeilingFt, hasCbCloud } = parsedClouds;

    if (chunk.type === 'INITIAL' || chunk.type === 'FM' || chunk.type === 'BECMG') {
      carryVis = vis;
      carryWind = wind;
      if (hasSkyToken || chunk.type === 'INITIAL' || chunk.type === 'FM') {
        carryClouds = clouds;
        carryLowestCeilingFt = lowestCeilingFt;
        carryHasCbCloud = hasCbCloud;
      }
    }

    const { weatherPhenomena, hasThunderstormWx } = parseWeatherFromTokens(contentTokens);
    const windShear = parseWindShearFromTokens(contentTokens);
    const flightCategory = computeFlightCategory(vis.visibilitySm, lowestCeilingFt);

    let part107Legal = true;
    let maxLegalDroneFtAgl = 400;
    const notes: string[] = [];

    if (vis.visibilitySm < 3) {
      part107Legal = false;
      maxLegalDroneFtAgl = 0;
      notes.push(`Vis ${vis.visibilityDisplay} < 3 SM minimum`);
    }
    if (lowestCeilingFt !== null) {
      const cap = lowestCeilingFt - 500;
      if (cap <= 0) {
        part107Legal = false;
        maxLegalDroneFtAgl = 0;
        notes.push(`Ceiling ${lowestCeilingFt} ft AGL (< 500 ft clearance)`);
      } else if (part107Legal && cap < 400) {
        maxLegalDroneFtAgl = cap;
        notes.push(`Ceiling ${lowestCeilingFt} ft AGL caps drone at ${cap} ft AGL`);
      }
    }
    if (!part107Legal) {
      maxLegalDroneFtAgl = 0;
    }

    const hasHazard =
      hasCbCloud || hasThunderstormWx || Boolean(windShear) || (wind.windGustKt !== null && wind.windGustKt >= 25);
    if (hasCbCloud || hasThunderstormWx) notes.push('Convective TS/CB hazard');
    if (windShear) notes.push('Low-level wind shear');
    if (wind.windGustKt !== null && wind.windGustKt >= 22) notes.push(`Gusts ${wind.windGustKt} kt`);

    const legalStatus: LegalStatusCode = !part107Legal ? 'NO-GO' : hasHazard ? 'CAUTION' : 'GO';
    const summary = notes.length
      ? notes.join(' | ')
      : `Legal Part 107 up to ${maxLegalDroneFtAgl} ft AGL (${flightCategory})`;

    return {
      type: chunk.type,
      timeLabel: chunk.timeLabel,
      rawBlock: chunk.tokens.join(' '),
      windDir: wind.windDir,
      windSpeedKt: wind.windSpeedKt,
      windGustKt: wind.windGustKt,
      windShear,
      visibilitySm: vis.visibilitySm,
      visibilityDisplay: vis.visibilityDisplay,
      weatherPhenomena,
      clouds,
      lowestCeilingFt,
      flightCategory,
      maxLegalDroneFtAgl,
      part107Legal,
      legalStatus,
      summary,
    };
  });

  return {
    isTaf: tafDetected,
    raw: raw || TAF_PRESETS[0].raw,
    station,
    modifier,
    issueTimeZulu,
    validWindow,
    periods,
  };
}

export function decodeMetar(input: string): MetarDecodeResult {
  const raw = String(input || '').trim().toUpperCase().replace(/\s+/g, ' ');
  const tokens = raw ? raw.split(' ') : [];

  let idx = 0;
  let reportType: 'METAR' | 'SPECI' | 'TAF' = 'METAR';
  if (tokens[idx] === 'TAF') {
    reportType = 'TAF';
    idx++;
    if (tokens[idx] === 'AMD' || tokens[idx] === 'COR') idx++;
  } else if (tokens[idx] === 'METAR' || tokens[idx] === 'SPECI') {
    reportType = tokens[idx] as 'METAR' | 'SPECI';
    idx++;
    if (tokens[idx] === 'COR') idx++;
  }

  const station = /^[A-Z0-9]{4}$/.test(tokens[idx] || '') ? tokens[idx++] : 'KXYZ';

  // Strip RMK section completely before weather/visibility/cloud/hazard parsing
  const rmkIdx = tokens.indexOf('RMK', idx);
  let bodyTokens = rmkIdx >= 0 ? tokens.slice(idx, rmkIdx) : tokens.slice(idx);

  // If TAF input is passed into decodeMetar, evaluate initial block cleanly (before FM/TEMPO/BECMG/PROB)
  if (reportType === 'TAF') {
    const splitIdx = bodyTokens.findIndex((t) => /^(FM\d{6}|TEMPO|BECMG|PROB30|PROB40)$/.test(t));
    if (splitIdx >= 0) {
      bodyTokens = bodyTokens.slice(0, splitIdx);
    }
  }

  const timeTok = bodyTokens.find((t) => /^\d{6}Z$/.test(t)) || tokens.find((t) => /^\d{6}Z$/.test(t)) || '141851Z';
  const timeZulu = `Day ${timeTok.slice(0, 2)} at ${timeTok.slice(2, 4)}:${timeTok.slice(4, 6)} UTC`;

  // Exclude station, time, valid window from weather/cloud scanning
  const dataTokens = bodyTokens.filter(
    (t) => t !== timeTok && !/^\d{4}\/\d{4}$/.test(t) && t !== 'AUTO' && t !== 'COR' && t !== 'AMD'
  );

  const { windDir, windSpeedKt, windGustKt } = parseWindFromTokens(dataTokens);
  const { visibilitySm, visibilityDisplay } = parseVisibilityFromTokens(dataTokens);
  const { weatherPhenomena, hasThunderstormWx } = parseWeatherFromTokens(dataTokens);
  const { clouds, lowestCeilingFt, hasCbCloud } = parseCloudsFromTokens(dataTokens);
  const windShear = parseWindShearFromTokens(dataTokens);
  const flightCategory = computeFlightCategory(visibilitySm, lowestCeilingFt);

  let tempC: number | null = null;
  let dewpointC: number | null = null;
  const tdTok = dataTokens.find((t) => /^(M?\d{2})\/(M?\d{2})$/.test(t));
  if (tdTok) {
    const tm = tdTok.match(/^(M?\d{2})\/(M?\d{2})$/)!;
    tempC = tm[1].startsWith('M') ? -Number(tm[1].slice(1)) : Number(tm[1]);
    dewpointC = tm[2].startsWith('M') ? -Number(tm[2].slice(1)) : Number(tm[2]);
  }
  const spreadC = tempC !== null && dewpointC !== null ? tempC - dewpointC : null;

  let altimeterInHg: number | null = null;
  const altTok = dataTokens.find((t) => /^A\d{4}$/.test(t));
  if (altTok) altimeterInHg = Number(altTok.slice(1)) / 100;

  const verdictReasons: string[] = [];
  let part107Legal = true;
  let maxLegalDroneFtAgl = 400;

  if (visibilitySm < 3) {
    part107Legal = false;
    maxLegalDroneFtAgl = 0;
    verdictReasons.push(
      `Visibility is ${visibilityDisplay}, below the 14 CFR §107.51(c) minimum of 3 statute miles (0 ft AGL legal).`
    );
  } else {
    verdictReasons.push(`Visibility ${visibilityDisplay} meets the §107.51(c) 3 SM legal minimum.`);
  }

  if (lowestCeilingFt !== null) {
    const cloudCap = lowestCeilingFt - 500;
    if (cloudCap <= 0) {
      part107Legal = false;
      maxLegalDroneFtAgl = 0;
      verdictReasons.push(
        `Ceiling at ${lowestCeilingFt} ft AGL leaves 0 ft below the mandatory 500 ft cloud clearance (§107.51(d)).`
      );
    } else if (cloudCap < 400) {
      if (part107Legal) maxLegalDroneFtAgl = cloudCap;
      verdictReasons.push(
        `Ceiling at ${lowestCeilingFt} ft AGL caps cloud clearance at ${cloudCap} ft AGL (500 ft below clouds).`
      );
    } else {
      verdictReasons.push(
        `Lowest ceiling ${lowestCeilingFt} ft AGL allows full 400 ft AGL operations with >=500 ft clearance.`
      );
    }
  } else {
    verdictReasons.push('No BKN/OVC/VV ceiling reported (FEW/SCT layers do not constitute an official ceiling).');
  }

  // Enforce strict invariant: any Part 107 illegality zeroes max legal altitude
  if (!part107Legal) {
    maxLegalDroneFtAgl = 0;
  }

  if (spreadC !== null && spreadC <= 2) {
    verdictReasons.push(`Temp/dewpoint spread is ${spreadC}C (<= 2C): high risk of sudden fog or low stratus.`);
  }

  const hasConvectiveHazard = hasThunderstormWx || hasCbCloud;
  if (hasConvectiveHazard) {
    verdictReasons.push('Active thunderstorm / cumulonimbus (TS/CB) reported: severe wind shear and microburst hazard.');
  }
  if (windShear) {
    verdictReasons.push(windShear);
  }
  if (windGustKt && windGustKt >= 22) {
    verdictReasons.push(
      `Gusts to ${windGustKt} kt (~${Math.round(windGustKt * 1.15)} mph) approach or exceed small UAS stability limits.`
    );
  }

  const isCautionHazard =
    part107Legal && (hasConvectiveHazard || Boolean(windShear) || (windGustKt !== null && windGustKt >= 25));
  const legalStatus: LegalStatusCode = !part107Legal ? 'NO-GO' : isCautionHazard ? 'CAUTION' : 'GO';

  const verdictTitle =
    legalStatus === 'NO-GO'
      ? 'NO-GO · ILLEGAL UNDER PART 107'
      : legalStatus === 'CAUTION'
        ? `CAUTION · MAX ${maxLegalDroneFtAgl} FT AGL (HAZARD)`
        : `LEGAL PART 107 · MAX ${maxLegalDroneFtAgl} FT AGL`;

  return {
    raw: raw || METAR_PRESETS[0].raw,
    reportType,
    station,
    timeZulu,
    windDir,
    windSpeedKt,
    windGustKt,
    visibilitySm,
    visibilityDisplay,
    weatherPhenomena,
    clouds,
    lowestCeilingFt,
    flightCategory,
    tempC,
    dewpointC,
    spreadC,
    altimeterInHg,
    maxLegalDroneFtAgl,
    part107Legal,
    legalStatus,
    verdictTitle,
    verdictReasons,
    hasConvectiveHazard,
  };
}

export const TOPICS: TopicSpec[] = [
  {
    slug: 'regulations-14-cfr-107',
    name: '14 CFR Part 107 Regulations & Waivers',
    shortName: 'Regulations',
    examWeight: '15%-25% of Exam',
    metaTitle: 'FAA Part 107 Regulations Study Guide & Rules (2026)',
    metaDesc: 'Master 14 CFR Part 107 rules: 55 lb limit, 400 ft AGL structure rule, 87 kt speed cap, 10-day accident reporting, alcohol 8-hour/0.04 BAC, and waivers.',
    uniqueIntro: 'Regulations make up to a quarter of your 60-question FAA Part 107 exam. Every question traces directly to exact numeric thresholds in 14 CFR Part 107: maximum weight, altitude above structures, reporting deadlines, currency, and pilot-in-command authority.',
    keyRules: [
      { rule: 'Maximum Takeoff Weight', value: 'Strictly less than 55 lbs (54.99 lbs max)', citation: '§107.3' },
      { rule: 'Maximum Groundspeed', value: '100 mph (87 knots)', citation: '§107.51(a)' },
      { rule: 'Maximum Altitude', value: '400 ft AGL, or within 400 ft of a structure up to 400 ft above it', citation: '§107.51(b)' },
      { rule: 'Accident Reporting Threshold', value: 'Within 10 calendar days (serious injury or >$500 property damage)', citation: '§107.9' },
      { rule: 'Alcohol & Drug Limits', value: '8 hours bottle-to-throttle, <0.04% BAC, not under influence', citation: '§91.17 / §107.27' },
      { rule: 'Recurrent Training Currency', value: 'Every 24 calendar months (free online FAA ALC-677)', citation: '§107.65' },
    ],
    whoShouldSkip: 'Skip cramming recreational TRUST rules for the Part 107 test: any flight in furtherance of a business (even unpaid real estate photos or monetized YouTube) is governed strictly by Part 107.',
    faqs: [
      { q: 'Does the $500 accident reporting rule include damage to my own drone?', a: 'No. Under §107.9, the $500 threshold applies only to property OTHER than the small unmanned aircraft itself.' },
      { q: 'Can a visual observer hold the controls while I take a call?', a: 'A non-certificated person may manipulate controls only under the direct supervision of a Remote Pilot in Command (RPIC) who can immediately take over.' },
    ],
  },
  {
    slug: 'airspace-sectional-charts',
    name: 'Airspace Classification & Sectional Charts',
    shortName: 'Airspace & Charts',
    examWeight: '15%-25% of Exam',
    metaTitle: 'Part 107 Airspace & Sectional Chart Guide (2026)',
    metaDesc: 'Decode FAA VFR sectional charts for Part 107: Class B solid blue, Class C solid magenta, Class D dashed blue, Class E dashed magenta, and LAANC limits.',
    uniqueIntro: 'Sectional chart reading is the single highest failure point on the FAA Part 107 exam because students confuse Class E surface areas (dashed magenta) with Class E 700 ft AGL transition areas (faded magenta vignette). Lock down the 5 line styles and you win 12-15 easy points.',
    keyRules: [
      { rule: 'Class B (Solid Blue Lines)', value: 'Surface to 10,000 ft MSL upside-down wedding cake · LAANC/ATC required', citation: '§107.41' },
      { rule: 'Class C (Solid Magenta Lines)', value: 'Surface to 4,000 ft AGL (5 NM core, 10 NM shelf) · LAANC/ATC required', citation: '§107.41' },
      { rule: 'Class D (Dashed Blue Ring)', value: 'Surface to 2,500 ft AGL (ceiling in [brackets] in hundreds ft MSL)', citation: '§107.41' },
      { rule: 'Class E Surface (Dashed Magenta)', value: 'Controlled to surface around non-towered airport · ATC auth required', citation: '§107.41' },
      { rule: 'Class E 700 ft AGL (Faded Magenta)', value: 'Uncontrolled Class G below 700 ft AGL · NO auth needed up to 400 ft', citation: 'AIM 3-2-6' },
      { rule: 'Mode C Veil (Thin Magenta Ring)', value: '30 NM radius around Class B primary airport (manned transponder rule)', citation: '§91.215' },
    ],
    whoShouldSkip: 'Skip memorizing IFR high-altitude Victor airways: Part 107 tests VFR Sectional Charts, airport tower/CTAF boxes, obstacle MSL/AGL heights, and Special Use Airspace (MOA, Restricted, Prohibited, Alert, Warning).',
    faqs: [
      { q: 'Do I need ATC authorization to fly in a faded magenta vignette at 300 ft AGL?', a: 'No. A faded magenta shaded ring means Class E begins at 700 ft AGL, so 0 to 699 ft AGL is uncontrolled Class G airspace requiring zero ATC authorization.' },
      { q: 'How do I read an obstacle tower labeled 1549 (349) on a sectional chart?', a: 'The bold upper number (1,549 ft) is height MSL (above Mean Sea Level); the parenthesized number (349 ft) is height AGL (Above Ground Level).' },
    ],
  },
  {
    slug: 'aviation-weather-metar-taf',
    name: 'Aviation Weather, METAR & TAF Decoding',
    shortName: 'Weather & METAR',
    examWeight: '11%-16% of Exam',
    metaTitle: 'Part 107 Weather, METAR & TAF Study Guide (2026)',
    metaDesc: 'Master FAA Part 107 weather questions: 3 SM visibility, 500 ft below / 2,000 ft horizontal cloud clearance, METAR/TAF decoding, fog types, and density altitude.',
    uniqueIntro: 'The FAA loves pairing a raw METAR or TAF string with a scenario asking the maximum legal altitude you can fly. Remember that ONLY Broken (BKN), Overcast (OVC), and Vertical Visibility (VV) layers count as a ceiling, and subtract 500 ft from the lowest ceiling.',
    keyRules: [
      { rule: 'Minimum Flight Visibility', value: '3 statute miles (SM) from the control station', citation: '§107.51(c)' },
      { rule: 'Cloud Clearance Minimums', value: '500 ft below clouds and 2,000 ft horizontally from clouds', citation: '§107.51(d)' },
      { rule: 'Official Ceiling Definition', value: 'Lowest BKN (5/8-7/8), OVC (8/8), or VV layer in AGL', citation: 'AC 00-45' },
      { rule: 'Stable Air Characteristics', value: 'Stratiform clouds, poor visibility (haze/fog), smooth air, steady precip', citation: 'PHAK Ch. 12' },
      { rule: 'Unstable Air Characteristics', value: 'Cumuliform clouds, good visibility, turbulent air, showery precip', citation: 'PHAK Ch. 12' },
      { rule: 'Thunderstorm Lifecycle', value: 'Cumulus (updrafts) -> Mature (rain starts, max hazard) -> Dissipating (downdrafts)', citation: 'PHAK Ch. 12' },
    ],
    whoShouldSkip: 'Skip memorizing obscure European QNH codes: FAA Part 107 exams exclusively test US statute miles (SM), knots (KT), Celsius temp/dewpoint, and inches of mercury altimeter (A2992 = 29.92 inHg).',
    faqs: [
      { q: 'Are cloud heights in a METAR reported in MSL or AGL?', a: 'Always AGL (Above Ground Level) in hundreds of feet: BKN012 means a broken ceiling at 1,200 ft AGL.' },
      { q: 'Are wind directions in a METAR True North or Magnetic North?', a: 'Printed weather reports (METAR/TAF) use True North; spoken tower/ATIS/AWOS broadcasts use Magnetic North ("If you read it, it must be True").' },
    ],
  },
  {
    slug: 'loading-performance-cg',
    name: 'Loading, Center of Gravity & Load Factor',
    shortName: 'Loading & Performance',
    examWeight: '7%-11% of Exam',
    metaTitle: 'Part 107 Loading, Load Factor & Density Altitude (2026)',
    metaDesc: 'Ace Part 107 performance math: 60-degree bank = 2.0G load factor (41% higher stall speed), high density altitude ("High, Hot, Humid"), and CG stability.',
    uniqueIntro: 'Loading and performance questions test basic aerodynamics every Remote Pilot must know when flying heavy camera payloads on hot summer afternoons: load factor in banked turns, density altitude loss of lift, and aft vs forward Center of Gravity.',
    keyRules: [
      { rule: '60° Bank Load Factor', value: '2.0G load factor (doubles effective weight; stall speed rises ~41%)', citation: 'PHAK Ch. 5' },
      { rule: 'High Density Altitude ("High, Hot, Humid")', value: 'Thin air -> lower propeller lift, shorter battery flight time, longer takeoff roll', citation: 'PHAK Ch. 11' },
      { rule: 'Aft Center of Gravity (CG)', value: 'Less stable, harder to recover from stalls (more dangerous than forward CG)', citation: 'FAA-H-8083-1' },
      { rule: 'Stall Cause', value: 'Exceeding Critical Angle of Attack (can happen at ANY airspeed or attitude)', citation: 'PHAK Ch. 5' },
    ],
    whoShouldSkip: 'Skip complex multi-engine transport weight-and-balance sheets: Part 107 focuses on conceptual CG balance, load factor table lookups (30°=1.15G, 45°=1.41G, 60°=2.00G), and density altitude factors.',
    faqs: [
      { q: 'What causes high density altitude?', a: 'High elevation, high temperature, high humidity, and low barometric pressure ("High, Hot, Humid, Low Pressure").' },
      { q: 'If a 20 lb drone enters a level 60-degree banked turn, what effective load must the rotors support?', a: '40 lbs (20 lbs x 2.0G load factor).' },
    ],
  },
  {
    slug: 'airport-operations-radio',
    name: 'Airport Operations, Runways & Radio Comms',
    shortName: 'Airport Ops & Radio',
    examWeight: '35%-45% Combined Ops',
    metaTitle: 'Part 107 Airport Operations, CTAF & Runway Numbers (2026)',
    metaDesc: 'Understand airport traffic patterns, CTAF/UNICOM radio calls, magnetic runway numbering (Runway 27 = 270° magnetic), ADM hazardous attitudes, and crew CRM.',
    uniqueIntro: 'Even though Part 107 pilots rarely transmit on aviation VHF frequencies, the FAA expects you to listen to CTAF broadcasts, identify runway headings instantly, anticipate left-hand traffic patterns, and manage human-factor hazardous attitudes (ADM/IMSAFE).',
    keyRules: [
      { rule: 'Runway Numbering', value: 'Magnetic heading rounded to nearest 10° (Runway 27 = 270° magnetic)', citation: 'AIM 2-3-3' },
      { rule: 'Standard Traffic Pattern', value: 'Left-hand turns (unless "RP" Right Pattern is shown on chart/Chart Supplement)', citation: 'AIM 4-3-3' },
      { rule: 'Right-of-Way Priority', value: 'UAS MUST yield to ALL manned aircraft at all times (§107.37)', citation: '§107.37' },
      { rule: '5 Hazardous Attitudes', value: 'Anti-authority, Impulsivity, Invulnerability, Macho, Resignation', citation: 'PHAK Ch. 2' },
    ],
    whoShouldSkip: 'Skip memorizing tower ATC light-gun signals for manned cockpits; focus on CTAF/MULTICOM (122.9 MHz), Chart Supplement lookup, runway heading math, and IMSAFE preflight checklist.',
    faqs: [
      { q: 'If a pilot announces "entering left downwind Runway 18", which direction are they flying?', a: 'Runway 18 points South (180°). The downwind leg flies opposite the landing direction, so the aircraft is heading North (360°/000°) east of the runway.' },
      { q: 'What frequency is used at an uncontrolled airport with no published CTAF or UNICOM?', a: 'MULTICOM 122.9 MHz.' },
    ],
  },
  {
    slug: 'night-operations-remote-id',
    name: 'Night Operations, Remote ID & Ops Over People',
    shortName: 'Night & Remote ID',
    examWeight: 'High-Yield 2026 Updates',
    metaTitle: 'Part 107 Night Ops, Anti-Collision & Remote ID (2026)',
    metaDesc: '2026 FAA Part 107 rules for night flight (3 SM anti-collision strobe), Remote ID broadcast compliance, and Operations Over People Categories 1-4.',
    uniqueIntro: 'Modern FAA Part 107 exams heavily test post-2021 rules: flying at night without a waiver using 3-statute-mile anti-collision lighting, mandatory Remote ID broadcasting (Standard Remote ID, Broadcast Module, or FRIA), and the four Operations Over People categories.',
    keyRules: [
      { rule: 'Night Flight Lighting', value: 'Anti-collision strobe visible for >= 3 statute miles with flash rate avoiding collision', citation: '§107.29' },
      { rule: 'Civil Twilight Window', value: '30 min before official sunrise and 30 min after official sunset', citation: '§107.29' },
      { rule: 'Category 1 Ops Over People', value: '<= 0.55 lbs (250g) takeoff weight AND no exposed rotating parts that lacerate skin', citation: '§107.110' },
      { rule: 'Remote ID Compliance (2026)', value: 'Standard Remote ID built-in, Broadcast Module, or fly strictly inside an FAA FRIA', citation: '14 CFR Part 89' },
    ],
    whoShouldSkip: 'Skip outdated 2018-2020 study sheets claiming you need a §107.29 waiver for every night flight: properly trained Part 107 pilots with 3 SM strobes fly at night with no waiver.',
    faqs: [
      { q: 'Can a 249g DJI Mini fly over an open-air concert crowd under Category 1?', a: 'Only if it stays <= 0.55 lbs WITH propeller guards installed (zero exposed rotating blades) AND broadcasts Remote ID for sustained flight over open-air assemblies.' },
      { q: 'How long does it take for human eyes to fully adapt to night darkness?', a: 'Approximately 30 minutes; avoid bright white screens and use off-center viewing (5°-10° away) to engage peripheral rod cells.' },
    ],
  },
];

export const AIRSPACE_CLASSES: AirspaceClassSpec[] = [
  {
    slug: 'class-b-airspace',
    code: 'B',
    name: 'Class B Airspace (Major Hub Airports)',
    chartColor: '#1d4ed8',
    chartLineStyle: 'Solid Blue Rings',
    typicalFloor: 'Surface at core; stepped shelves outside',
    typicalCeiling: '10,000 ft MSL',
    laancRequired: true,
    metaTitle: 'Class B Airspace Part 107 Drone Rules & Chart Guide',
    metaDesc: 'Decode solid blue Class B sectional chart rings, inverted wedding-cake floors (100/SFC, 100/30), Mode C veils, and LAANC authorization ceilings.',
    uniqueIntro: 'Class B surrounds the busiest US commercial hubs (JFK, LAX, ORD, ATL, DFW) like an upside-down wedding cake in solid blue lines. You MUST hold LAANC or FAA DroneZone authorization anywhere Class B extends to the surface, while flying under an elevated outer shelf (e.g. floor 3,000 ft MSL) stays uncontrolled Class G near the ground.',
    identificationTips: [
      'Drawn as solid blue concentric rings and sectors with altitude fractions like 100/SFC (10,000 ft MSL ceiling / Surface floor).',
      'Surrounded by a thin 30 NM solid magenta ring labeled Mode C Veil (manned aircraft transponder boundary).',
      'SFC at the denominator means Class B starts on the ground: never launch without LAANC or DroneZone approval.',
    ],
    part107Rules: [
      'Prior ATC authorization (LAANC or DroneZone) mandatory whenever operating inside Class B boundaries.',
      'Check the exact floor MSL vs ground elevation: if the shelf starts at 3,000 ft MSL and ground is 600 ft MSL, 0-400 ft AGL is underneath Class B.',
      'Zero-grid LAANC squares near active runways require manual FAA DroneZone submission (allow up to 90 days).',
    ],
    whoShouldSkip: 'Skip assuming every address inside the 30 NM Mode C veil needs Class B approval: only areas where the solid blue floor actually intersects your flight altitude require Class B authorization.',
    faqs: [
      { q: 'What does 100/30 inside a solid blue ring mean on a sectional chart?', a: 'Class B extends from 3,000 ft MSL (floor) up to 10,000 ft MSL (ceiling). A drone flying at 400 ft AGL over sea-level terrain stays safely beneath Class B.' },
      { q: 'Can LAANC grant instant approval in Class B?', a: 'Yes, in non-zero UAS Facility Map grids up to the published grid ceiling (often 50-400 ft AGL).' },
    ],
  },
  {
    slug: 'class-c-airspace',
    code: 'C',
    name: 'Class C Airspace (Mid-Size Commercial Hubs)',
    chartColor: '#be185d',
    chartLineStyle: 'Solid Magenta Rings',
    typicalFloor: 'Surface (5 NM core) / 1,200 ft AGL (10 NM shelf)',
    typicalCeiling: '4,000 ft AGL (above airport elevation)',
    laancRequired: true,
    metaTitle: 'Class C Airspace Part 107 Rules & Solid Magenta Guide',
    metaDesc: 'Master Class C solid magenta sectional chart rings: 5 NM surface core, 10 NM shelf (1,200-4,000 ft AGL), T-ceiling notation, and Part 107 LAANC rules.',
    uniqueIntro: 'Class C encloses mid-size radar-equipped commercial airports (Austin, San Jose, Raleigh-Durham, Omaha) using two solid magenta concentric circles: a 5 NM surface-to-4,000 ft AGL inner core and a 10 NM outer shelf starting at 1,200 ft AGL.',
    identificationTips: [
      'Drawn with two solid dark magenta circles (inner 5 NM core, outer 10 NM shelf).',
      'Altitude numbers appear as magenta fractions like 46/SFC (core) and 46/18 (outer shelf floor 1,800 ft MSL).',
      'Do not confuse solid magenta (Class C) with dashed magenta (Class E surface) or faded magenta (Class E 700 ft AGL).',
    ],
    part107Rules: [
      'LAANC or DroneZone authorization is strictly mandatory inside the 5 NM surface core (SFC).',
      'Under the outer 10 NM shelf (e.g., floor 1,800 ft MSL over 600 ft terrain), 0-400 ft AGL sits below Class C in Class G/E.',
      'Always verify whether the outer shelf sits above a Class E surface extension before launching.',
    ],
    whoShouldSkip: 'Skip applying for Class C authorization if your job site sits 7 miles from the airport under the 1,200 ft AGL shelf (with no dashed surface extension): you are underneath Class C.',
    faqs: [
      { q: 'What are the standard horizontal dimensions of Class C airspace?', a: '5 NM radius inner core (surface to 4,000 ft AGL) and 10 NM radius outer shelf (1,200 ft AGL to 4,000 ft AGL).' },
      { q: 'What does a "T" in the top of a Class C altitude fraction mean?', a: 'It indicates the Class C ceiling reaches up to the floor of an overlying Class B or Class A shelf.' },
    ],
  },
  {
    slug: 'class-d-airspace',
    code: 'D',
    name: 'Class D Airspace (Control Tower Airports)',
    chartColor: '#0284c7',
    chartLineStyle: 'Dashed Blue Ring',
    typicalFloor: 'Surface',
    typicalCeiling: '2,500 ft AGL ([bracketed] MSL)',
    laancRequired: true,
    metaTitle: 'Class D Airspace Part 107 Rules & Dashed Blue Guide',
    metaDesc: 'Read dashed blue Class D sectional chart rings, bracketed MSL ceilings like [31], minus-sign exclusions ([-25]), and part-time tower hours.',
    uniqueIntro: 'Class D marks smaller airports with an operating control tower using a single dashed blue circle (~4 NM radius) from the surface up to ~2,500 ft AGL. The ceiling is printed inside square brackets in hundreds of feet MSL, such as [31] = 3,100 ft MSL.',
    identificationTips: [
      'Dashed blue circular border (sometimes with rectangular extensions for instrument approaches).',
      'Bracketed blue number like [28] means ceiling 2,800 ft MSL; [-28] means up to but NOT including 2,800 ft MSL.',
      'Look for the control tower frequency with a small star (*) indicating part-time tower hours.',
    ],
    part107Rules: [
      'Prior LAANC or DroneZone authorization required whenever Class D is active.',
      'When a part-time Class D tower closes at night, airspace reverts to Class E surface (still needs auth) or Class G (no auth): check the Chart Supplement.',
      'Never call the control tower directly by phone for routine authorization: FAA mandates LAANC or DroneZone.',
    ],
    whoShouldSkip: 'Skip calling a local Class D tower directly unless an emergency occurs: the FAA discontinued direct tower phone approvals in favor of LAANC and FAADroneZone.',
    faqs: [
      { q: 'What does [-30] inside a dashed blue ring mean?', a: 'Class D extends from the surface up to, but NOT including, 3,000 ft MSL.' },
      { q: 'Can Class D have dashed magenta extensions attached to it?', a: 'Yes, and this is an official FAA Part 107 distinction: standalone Class E2 dashed magenta surface areas designated for an airport REQUIRE §107.41 ATC authorization, whereas Class E4 dashed magenta surface extensions attached to Class B/C/D do NOT require §107.41 authorization (unless a part-time Class D tower closes and reverts to Class E2).' },
    ],
  },
  {
    slug: 'class-e-surface-airspace',
    code: 'E',
    name: 'Class E Airspace (Surface vs 700 ft AGL)',
    chartColor: '#a21caf',
    chartLineStyle: 'Dashed Magenta (Surface) vs Faded Magenta (700 ft)',
    typicalFloor: 'Surface (Dashed) OR 700 ft AGL (Faded) OR 1,200 ft AGL',
    typicalCeiling: '17,999 ft MSL',
    laancRequired: true,
    metaTitle: 'Class E Airspace Part 107: Dashed vs Faded Magenta',
    metaDesc: 'The #1 Part 107 exam trap explained: Dashed Magenta Class E surface requires ATC authorization, while Faded Magenta 700 ft AGL does NOT below 400 ft.',
    uniqueIntro: 'Class E is the single biggest trap on the FAA Part 107 test because it starts at three different floors. ONLY Class E designated for an airport starting at the SURFACE (dashed magenta line) requires Part 107 authorization. Faded magenta vignette rings begin at 700 ft AGL, leaving 0-400 ft AGL completely open Class G.',
    identificationTips: [
      'Dashed Magenta ring around a non-towered airport = Class E starts at SURFACE -> ATC authorization REQUIRED.',
      'Faded / Shaded Magenta vignette = Class E starts at 700 ft AGL -> 0-699 ft AGL is Class G (NO auth needed).',
      'Faded Blue vignette = Class E starts at 1,200 ft AGL (rare western/rural areas).',
    ],
    part107Rules: [
      'Dashed magenta airport ring (Class E surface area): LAANC or DroneZone authorization REQUIRED.',
      'Standalone Class E2 dashed magenta surface areas designated for an airport require §107.41 auth; Class E4 surface extensions attached to Class B/C/D do NOT require §107.41 auth (unless a part-time Class D tower closes and reverts to Class E2).',
      'Faded magenta transition area (700 ft AGL floor): NO authorization needed for standard <=400 ft AGL drone flights.',
    ],
    whoShouldSkip: 'Skip paying for commercial airspace apps just to tell dashed magenta from faded magenta: learn this single visual difference once and you gain 4-6 guaranteed exam points.',
    faqs: [
      { q: 'Do I need ATC authorization to fly inside a dashed magenta circle?', a: 'Yes. Dashed magenta means Class E controlled airspace extends all the way to the surface for that airport, so §107.41 requires ATC authorization.' },
      { q: 'Do I need authorization inside a shaded/faded magenta ring at 350 ft AGL?', a: 'No. The faded magenta band indicates Class E begins at 700 ft AGL; everything below 700 ft AGL is Class G uncontrolled airspace.' },
    ],
  },
  {
    slug: 'class-g-uncontrolled-airspace',
    code: 'G',
    name: 'Class G Airspace (Uncontrolled)',
    chartColor: '#059669',
    chartLineStyle: 'Unmarked / Inside Faded Magenta <700 ft',
    typicalFloor: 'Surface',
    typicalCeiling: '700 ft AGL or 1,200 ft AGL',
    laancRequired: false,
    metaTitle: 'Class G Airspace Part 107 Rules & 400 ft AGL Limits',
    metaDesc: 'Fly legally in Class G uncontrolled airspace under 14 CFR Part 107: zero ATC authorization needed, 400 ft AGL structure rule, 3 SM visibility, and TFR checks.',
    uniqueIntro: 'Class G is uncontrolled airspace extending from the surface up to the floor of overlying Class E (700 ft AGL inside faded magenta rings, or 1,200 ft AGL outside them). Remote Pilots require ZERO ATC authorization in Class G, yet MUST still obey all Part 107 weather, 400 ft AGL, TFR, and yield-to-manned-aircraft rules.',
    identificationTips: [
      'Covers the vast majority of rural and suburban US ground level below 700 ft or 1,200 ft AGL.',
      'Not drawn with its own dedicated colored boundary; exists wherever B, C, D, or E-surface do not touch the ground.',
      'Still check for Temporary Flight Restrictions (TFRs), Military Training Routes (VR/IR), National Parks, and wildlife refuges.',
    ],
    part107Rules: [
      'Zero ATC / LAANC authorization needed to operate under Part 107.',
      'All Part 107 limits still apply: <= 400 ft AGL (or within 400 ft of a structure), >= 3 SM visibility, 500 ft below / 2,000 ft horizontal from clouds.',
      'Always monitor local CTAF near non-towered Class G airports and yield immediately to crop dusters, medevac helicopters, and gliders.',
    ],
    whoShouldSkip: 'Skip assuming Class G means "zero restrictions": stadium TFRs, VIP presidential TFRs, wildfire TFRs, and National Park launch bans frequently sit inside Class G.',
    faqs: [
      { q: 'Does Class G allow flying above 400 ft AGL over a 500 ft radio tower?', a: 'Yes. Under §107.51(b), in Class G you may fly up to 400 ft above a structure (900 ft AGL total here) as long as you remain within a 400 ft horizontal radius of that structure.' },
      { q: 'Do I still need 3 statute miles of visibility in Class G?', a: 'Yes. Unlike manned aircraft (which have 1 SM Class G VFR rules), Part 107 drones require 3 SM visibility in ALL airspace classes.' },
    ],
  },
];

// =========================================================================
// 96 AUTHENTIC 2026 FAA PART 107 ACS QUESTIONS
// Distribution:
//   regulations-14-cfr-107     : 20 Qs (5 free, 15 pro)
//   airspace-sectional-charts  : 20 Qs (5 free, 15 pro)
//   aviation-weather-metar-taf : 16 Qs (4 free, 12 pro)
//   loading-performance-cg     : 12 Qs (3 free,  9 pro)
//   airport-operations-radio   : 16 Qs (4 free, 12 pro)
//   night-operations-remote-id : 12 Qs (3 free,  9 pro)
// Total: 96 Qs (24 free + 72 pro)
// Exact Answer Balance: 32 A (0) | 32 B (1) | 32 C (2)
//   Free (24): 8 A | 8 B | 8 C
//   Pro  (72): 24 A | 24 B | 24 C
// 12 Visual CT-8080-2H Figures: 3 FREE + 9 PRO
// =========================================================================
export const QUESTIONS: Part107Question[] = [
  // ==================== DOMAIN 1: REGULATIONS (20 Qs: 5 free, 15 pro) ====================
  {
    id: 'q01',
    topic: 'regulations-14-cfr-107',
    tier: 'free',
    cfrRef: '14 CFR §107.3',
    question: 'What is the maximum allowable takeoff weight (including payload and batteries) for a small unmanned aircraft operated under 14 CFR Part 107?',
    options: [
      '55 pounds or less inclusive of payload and battery',
      'Strictly less than 55 pounds at takeoff',
      '50 pounds dry airframe weight excluding batteries',
    ],
    correctIndex: 1,
    explanation: 'Under 14 CFR §107.3, a small unmanned aircraft must weigh LESS than 55 pounds (25 kg) on takeoff, including everything on board or attached. Exactly 55.0 lbs is NOT eligible under Part 107.',
  },
  {
    id: 'q02',
    topic: 'regulations-14-cfr-107',
    tier: 'free',
    cfrRef: '14 CFR §107.9',
    question: 'During a commercial roof inspection, your drone clips a skylight causing $650 in glass repair and $1,200 in drone damage. No one is injured. Must you report this to the FAA?',
    options: [
      'Yes, within 10 calendar days because non-UAS property damage exceeds $500',
      'Yes, within 24 hours because combined repair cost exceeds $1,000',
      'No, because nobody suffered a serious injury or hospitalization',
    ],
    correctIndex: 0,
    explanation: '§107.9 requires reporting within 10 calendar days whenever an accident causes serious injury, loss of consciousness, or >$500 damage to property OTHER than the small unmanned aircraft ($650 skylight triggers reporting).',
  },
  {
    id: 'q03',
    topic: 'regulations-14-cfr-107',
    tier: 'free',
    cfrRef: '14 CFR §107.51(b)',
    airspaceTags: ['G'],
    question: 'You are inspecting a 320-foot cellular tower located in Class G airspace. What is your maximum legal altitude while remaining within a 400-foot horizontal radius of the tower?',
    options: [
      '400 feet AGL above the surrounding ground',
      '720 feet AGL (400 ft above the tower top)',
      '720 feet MSL referenced to sea level',
    ],
    correctIndex: 1,
    explanation: 'Under §107.51(b), in Class G airspace you may fly up to 400 ft above a structure (320 + 400 = 720 ft AGL) while staying within a 400 ft horizontal radius of that structure.',
  },
  {
    id: 'q04',
    topic: 'regulations-14-cfr-107',
    tier: 'free',
    cfrRef: '14 CFR §107.27 / §91.17',
    question: 'How long must a Remote Pilot wait after consuming alcohol before acting as Remote Pilot in Command, and what is the maximum legal blood alcohol concentration?',
    options: [
      '8 hours bottle-to-throttle and strictly less than 0.08% BAC',
      '8 hours bottle-to-throttle and strictly less than 0.04% BAC',
      '12 hours bottle-to-throttle and strictly less than 0.02% BAC',
    ],
    correctIndex: 1,
    explanation: 'FAA rule §91.17 (incorporated by §107.27) enforces 8 hours bottle-to-throttle, a BAC strictly below 0.04%, and zero alcohol impairment.',
  },
  {
    id: 'q05',
    topic: 'regulations-14-cfr-107',
    tier: 'free',
    cfrRef: '14 CFR §107.51(a)',
    question: 'What is the maximum legal groundspeed permitted for a small unmanned aircraft under 14 CFR Part 107?',
    options: [
      '100 mph (87 knots groundspeed)',
      '100 knots (115 mph groundspeed)',
      '87 mph (75 knots groundspeed)',
    ],
    correctIndex: 0,
    explanation: '§107.51(a) caps small UAS groundspeed at 87 knots (100 mph). Watch the knots vs mph unit swap carefully on FAA exam questions.',
  },
  {
    id: 'q06',
    topic: 'regulations-14-cfr-107',
    tier: 'pro',
    cfrRef: '14 CFR §107.65',
    question: 'How often must a certificated Part 107 Remote Pilot complete recurrent aeronautical knowledge training to maintain currency?',
    options: [
      'Every 12 calendar months via a PSI testing center',
      'Every 24 calendar months via the online FAA ALC-677 course',
      'Every 36 calendar months via IACRA renewal',
    ],
    correctIndex: 1,
    explanation: 'Under §107.65, Remote Pilots remain current by passing the free online FAA ALC-677 recurrent course every 24 calendar months (valid through the end of the 24th month).',
  },
  {
    id: 'q07',
    topic: 'regulations-14-cfr-107',
    tier: 'pro',
    cfrRef: '14 CFR §107.25',
    question: 'When is it legal under Part 107 to operate a small unmanned aircraft from a moving land vehicle without a waiver?',
    options: [
      'In any Class G neighborhood as long as a separate licensed driver steers the vehicle',
      'Only over a sparsely populated area and never carrying another person\'s property for hire',
      'Never under any circumstances unless holding a §107.205 operational waiver',
    ],
    correctIndex: 1,
    explanation: '§107.25 allows operating from a moving land vehicle or water-borne vessel ONLY over sparsely populated areas and never while transporting another person\'s property for compensation or hire.',
  },
  {
    id: 'q08',
    topic: 'regulations-14-cfr-107',
    tier: 'pro',
    cfrRef: '14 CFR §107.77',
    question: 'After moving to a new permanent mailing address, within how many days must you notify the FAA Airmen Certification Branch to continue exercising Part 107 privileges?',
    options: [
      '90 calendar days from the relocation date',
      '10 calendar days from the relocation date',
      '30 calendar days from the relocation date',
    ],
    correctIndex: 2,
    explanation: 'Under §107.77, you may not exercise Remote Pilot privileges after 30 days from moving unless you have updated your permanent mailing address with the FAA.',
  },
  {
    id: 'q09',
    topic: 'regulations-14-cfr-107',
    tier: 'pro',
    cfrRef: '14 CFR §107.12',
    question: 'A non-certificated camera operator wants to fly the controls of your drone during a paid shoot. Under what condition is this legal under Part 107?',
    options: [
      'When directly supervised by a certificated RPIC who can immediately take over control',
      'Never; every person touching the sticks on a commercial job must hold a Part 107 certificate',
      'Only if the camera operator has completed the free online FAA TRUST test',
    ],
    correctIndex: 0,
    explanation: '§107.12 allows a person without a Remote Pilot Certificate to manipulate the controls ONLY under the direct supervision of a Remote Pilot in Command who has the ability to immediately take direct control.',
  },
  {
    id: 'q10',
    topic: 'regulations-14-cfr-107',
    tier: 'pro',
    cfrRef: '14 CFR §107.21',
    question: 'During an in-flight emergency, you climb above 400 ft AGL to avoid a low-flying medical helicopter. Must you automatically file a written report with the FAA?',
    options: [
      'Only if requested by the FAA Administrator after the deviation',
      'Yes, within 48 hours via FAA DroneZone regardless of damage',
      'Yes, within 10 calendar days for every deviation from Part 107 rules',
    ],
    correctIndex: 0,
    explanation: 'Under §107.21, an RPIC may deviate from any Part 107 rule to the extent necessary to meet an in-flight emergency and must submit a written report ONLY upon request of the FAA Administrator.',
  },
  {
    id: 'q11',
    topic: 'regulations-14-cfr-107',
    tier: 'pro',
    cfrRef: '14 CFR §107.35',
    question: 'Can a single Remote Pilot in Command operate two small unmanned aircraft simultaneously during a mapping mission without a waiver?',
    options: [
      'Yes, if both drones follow pre-programmed autonomous flight paths',
      'No, one person may not serve as RPIC or VO for multiple sUAS',
      'Yes, if a separate visual observer tracks the second aircraft continuously',
    ],
    correctIndex: 1,
    explanation: '§107.35 strictly prohibits operating more than one small unmanned aircraft at the same time (or acting as VO for more than one) unless approved under a §107.205 waiver.',
  },
  {
    id: 'q12',
    topic: 'regulations-14-cfr-107',
    tier: 'pro',
    cfrRef: '14 CFR §107.31',
    question: 'How far away may you fly your small UAS when using a Visual Observer (VO) to assist with scanning?',
    options: [
      'Within the RPIC or manipulator unaided visual line of sight at all times',
      'Up to 3 statute miles whenever the VO maintains continuous two-way radio contact',
      'Beyond visual line of sight whenever the VO uses binoculars or telephoto optics',
    ],
    correctIndex: 0,
    explanation: 'Under §107.31, the RPIC and manipulator of controls MUST always remain close enough to see the unmanned aircraft with vision unaided by any device other than corrective lenses; a VO cannot extend VLOS range.',
  },
  {
    id: 'q13',
    topic: 'regulations-14-cfr-107',
    tier: 'pro',
    cfrRef: '14 CFR §107.7',
    question: 'Which documents must a Remote Pilot make available to an FAA inspector upon request during a commercial field operation?',
    options: [
      'A digital screenshot of your FAA Tracking Number (FTN) on your controller screen',
      'Remote Pilot Certificate, registration, and required waivers or records',
      'A current FAA Third-Class Medical Certificate and signed paper flight logbook',
    ],
    correctIndex: 1,
    explanation: '§107.7 requires making available upon FAA request the Remote Pilot Certificate, aircraft registration, and any documents/records/reports required under Part 107 (no medical certificate is required).',
  },
  {
    id: 'q14',
    topic: 'regulations-14-cfr-107',
    tier: 'pro',
    cfrRef: '14 CFR §107.36',
    question: 'Can you transport a small canister of lithium-ion solvent classified as hazardous material by drone under Part 107?',
    options: [
      'No, carrying hazardous materials is prohibited under §107.36',
      'Yes, if flown strictly over private agricultural property below 400 ft AGL',
      'Yes, if the aircraft takeoff weight stays below 55 pounds with sealed canisters',
    ],
    correctIndex: 0,
    explanation: '§107.36 strictly forbids carrying hazardous material on a small unmanned aircraft (excluding the aircraft\'s own propulsion battery installed for flight).',
  },
  {
    id: 'q15',
    topic: 'regulations-14-cfr-107',
    tier: 'pro',
    cfrRef: '14 CFR §107.205',
    question: 'Which of the following Part 107 regulations is NOT eligible for a Certificate of Waiver under §107.205?',
    options: [
      'Operating beyond visual line of sight (§107.31)',
      'Operating an unmanned aircraft weighing 55 pounds or more (§107.3)',
      'Operating multiple small unmanned aircraft simultaneously (§107.35)',
    ],
    correctIndex: 1,
    explanation: 'The 55-pound weight limit in §107.3 is NOT listed in §107.205 as waivable; aircraft 55 lbs or heavier require a 49 U.S.C. 44807 exemption instead of a Part 107 waiver.',
  },
  {
    id: 'q16',
    topic: 'regulations-14-cfr-107',
    tier: 'pro',
    cfrRef: '14 CFR §107.61',
    question: 'What is the minimum age to be eligible to receive a Remote Pilot Certificate with a small UAS rating?',
    options: [
      'At least 16 years old',
      'At least 14 years old with parental signature',
      'At least 18 years old',
    ],
    correctIndex: 0,
    explanation: 'Under §107.61(a), an applicant must be at least 16 years of age, able to read/speak/write/understand English, and pass the initial aeronautical knowledge test.',
  },
  {
    id: 'q17',
    topic: 'regulations-14-cfr-107',
    tier: 'pro',
    cfrRef: '14 CFR Part 48',
    question: 'You buy a 249-gram DJI Mini 4 Pro strictly for paid real estate photography. How must it be registered with the FAA?',
    options: [
      'No registration is required because takeoff weight stays below 0.55 pounds',
      'Automatic coverage under one recreational fleet registration number ($5 total)',
      'Individual Part 107 registration ($5 / 3 yrs) with exterior markings',
    ],
    correctIndex: 2,
    explanation: 'The under-250g registration exemption applies ONLY to strictly recreational flights. Every drone flown commercially under Part 107 must be individually registered ($5, valid 3 years) and marked externally.',
  },
  {
    id: 'q18',
    topic: 'regulations-14-cfr-107',
    tier: 'pro',
    cfrRef: '14 CFR §107.57',
    question: 'If a Remote Pilot is convicted of a federal or state narcotics offense involving possession with intent to distribute, what FAA action can follow?',
    options: [
      'Application denial up to 1 year, or certificate suspension or revocation',
      'A mandatory 30-day administrative warning letter with no certificate restriction',
      'No FAA certificate action unless the offense occurred while actively flying a drone',
    ],
    correctIndex: 0,
    explanation: 'Under §107.57 (drug convictions) and §107.59 (refusal of an alcohol test), violations are grounds for denial of an application for up to 1 year or suspension/revocation of an existing certificate.',
  },
  {
    id: 'q19',
    topic: 'regulations-14-cfr-107',
    tier: 'pro',
    cfrRef: '14 CFR §107.49',
    question: 'Who is legally responsible for inspecting the small UAS prior to every flight to ensure it is in a condition for safe operation?',
    options: [
      'An FAA-certificated Airframe & Powerplant (A&P) mechanic annually',
      'The drone manufacturer via automatic firmware self-check',
      'The Remote Pilot in Command (RPIC) prior to each flight',
    ],
    correctIndex: 2,
    explanation: 'Part 107 drones do not carry FAA airworthiness certificates; §107.49 places full responsibility on the RPIC to perform a preflight inspection of airframe, control links, battery, and payload before every flight.',
  },
  {
    id: 'q20',
    topic: 'regulations-14-cfr-107',
    tier: 'pro',
    cfrRef: '14 CFR §107.23',
    question: 'Dropping a small promotional flyer from a commercial drone over a neighborhood park is legal under §107.23 ONLY if:',
    options: [
      'You hold a signed municipal event permit from the local parks department',
      'Dropping it creates no undue hazard to persons or property',
      'The flyer weighs under 1 ounce and is released strictly below 200 ft AGL',
    ],
    correctIndex: 1,
    explanation: '§107.23(b) allows dropping objects from a small UAS only if doing so does not create an undue hazard to persons or property (no waiver required when undue hazard is prevented).',
  },

  // ==================== DOMAIN 2: AIRSPACE & SECTIONAL CHARTS (20 Qs: 5 free, 15 pro) ====================
  {
    id: 'q21',
    topic: 'airspace-sectional-charts',
    tier: 'free',
    cfrRef: '14 CFR §107.41',
    figureId: 'fig-class-e-sfc-vs-700',
    airspaceTags: ['E', 'G'],
    question: 'Look at the sectional cutout above. Airport A is encircled by a DASHED MAGENTA ring, while Point B lies inside the outer FADED MAGENTA band. Where is ATC authorization required at 250 ft AGL?',
    options: [
      'At Point B only, because faded magenta starts at the surface',
      'At both Airport A and Point B, because all Class E requires LAANC',
      'At Airport A only, because dashed magenta marks Class E to the surface',
    ],
    correctIndex: 2,
    explanation: 'Dashed magenta denotes Class E extending to the surface around a non-towered airport (§107.41 authorization required). Faded magenta vignette means Class E begins at 700 ft AGL, so 0-699 ft AGL at Point B is Class G.',
  },
  {
    id: 'q22',
    topic: 'airspace-sectional-charts',
    tier: 'free',
    cfrRef: 'FAA Chart Users Guide',
    figureId: 'fig-class-d-minus-26',
    airspaceTags: ['D'],
    question: 'Refer to the dashed blue airport ring above showing [-26] inside the circle. What are the vertical boundaries of this Class D airspace?',
    options: [
      '260 ft AGL up to 2,600 ft AGL',
      'Surface up to and including 2,600 ft AGL',
      'Surface up to, but not including, 2,600 ft MSL',
    ],
    correctIndex: 2,
    explanation: 'Dashed blue marks Class D. Bracketed numbers are hundreds of feet MSL, and a leading minus sign ([-26]) means "up to, but NOT including, 2,600 ft MSL."',
  },
  {
    id: 'q23',
    topic: 'airspace-sectional-charts',
    tier: 'free',
    cfrRef: 'FAA Chart Users Guide',
    figureId: 'fig-tower-1549-349',
    airspaceTags: ['G'],
    question: 'Inspect the sectional chart obstacle symbol labeled 1549 (349) above. How tall is this tower above ground level, and what is your max legal altitude within 400 ft of it in Class G?',
    options: [
      '349 ft AGL; max legal altitude 749 ft AGL',
      '1,549 ft AGL; max legal altitude 1,949 ft AGL',
      '1,200 ft AGL; max legal altitude 1,600 ft AGL',
    ],
    correctIndex: 0,
    explanation: 'The top bold number (1,549 ft) is elevation MSL and the parenthesized number (349 ft) is height AGL. Under §107.51(b) in Class G, add 400 ft to the AGL height: 349 + 400 = 749 ft AGL.',
  },
  {
    id: 'q24',
    topic: 'airspace-sectional-charts',
    tier: 'free',
    cfrRef: '14 CFR §107.41',
    airspaceTags: ['B'],
    question: 'On a VFR sectional chart, your job site lies under a solid blue Class B sector labeled 100/30 over flat terrain at 500 ft MSL. Do you need Class B ATC authorization to fly at 350 ft AGL?',
    options: [
      'No, the Class B floor starts at 3,000 ft MSL, well above 350 ft AGL',
      'Yes, because 30 indicates the Class B airspace floor begins at 300 ft AGL',
      'Yes, every point underneath any solid blue Class B ring requires LAANC approval',
    ],
    correctIndex: 0,
    explanation: 'A solid blue fraction 100/30 means Class B spans 3,000 ft MSL to 10,000 ft MSL. Over 500 ft MSL terrain, 350 ft AGL is 850 ft MSL, staying safely beneath the Class B shelf.',
  },
  {
    id: 'q25',
    topic: 'airspace-sectional-charts',
    tier: 'free',
    cfrRef: 'AIM 3-2-4',
    airspaceTags: ['C'],
    question: 'What are the standard horizontal dimensions and chart color of Class C airspace surrounding a mid-size radar-equipped commercial airport?',
    options: [
      'Solid blue rings: 10 NM surface core and 20 NM outer shelf to 10,000 ft MSL',
      'Solid magenta rings: 5 NM surface core and 10 NM outer shelf',
      'Dashed magenta rings: 4 NM surface core extending upward to 2,500 ft AGL',
    ],
    correctIndex: 1,
    explanation: 'Class C is depicted with two solid magenta circles: an inner 5 NM radius surface core (up to 4,000 ft AGL) and an outer 10 NM radius shelf (1,200 ft AGL to 4,000 ft AGL).',
  },
  {
    id: 'q26',
    topic: 'airspace-sectional-charts',
    tier: 'pro',
    cfrRef: '14 CFR §91.215',
    figureId: 'fig-class-b-mode-c',
    airspaceTags: ['B'],
    question: 'Refer to the Class B sectional diagram above. What does the thin solid magenta ring 30 NM from the primary hub airport represent for a Part 107 pilot?',
    options: [
      'A 30 NM automatic no-drone ring prohibiting all commercial Part 107 flights',
      'The manned Mode C transponder veil; it alone does not require ATC auth',
      'The outer lateral boundary where Class E controlled airspace touches the ground',
    ],
    correctIndex: 1,
    explanation: 'The 30 NM Mode C veil requires manned aircraft to carry a Mode C transponder/ADS-B Out. Small UAS under Part 107 do not need ATC auth solely for being inside the Mode C veil unless inside surface controlled airspace.',
  },
  {
    id: 'q27',
    topic: 'airspace-sectional-charts',
    tier: 'pro',
    cfrRef: 'FAA Chart Users Guide',
    figureId: 'fig-mtr-vr-ir',
    airspaceTags: ['G'],
    question: 'Examine the Military Training Routes (MTRs) shown in the figure above: VR1234 and IR210. Which route conducts high-speed military flights entirely at or below 1,500 ft AGL?',
    options: [
      'VR1234, because 4-digit MTRs stay at or below 1,500 ft AGL',
      'IR210 only, because instrument routes stay below 1,500 ft',
      'Neither route operates below 3,000 ft AGL over land',
    ],
    correctIndex: 0,
    explanation: 'MTR numbering rule: 4 digits (VR1234) = NO segment above 1,500 ft AGL (direct overlap with low-altitude drone operations); 3 digits (IR210) = at least one segment above 1,500 ft AGL.',
  },
  {
    id: 'q28',
    topic: 'airspace-sectional-charts',
    tier: 'pro',
    cfrRef: 'AIM 3-4-3',
    figureId: 'fig-restricted-r2508',
    airspaceTags: ['G'],
    question: 'Your survey site sits inside the blue cross-hatched area labeled R-2508 shown above. When may a Part 107 pilot legally fly inside this Restricted Area?',
    options: [
      'Only when inactive or with permission from the controlling agency',
      'Never, because Restricted Areas are permanently closed to civilians',
      'Anytime below 400 ft AGL because military ops start at 1,200 ft',
    ],
    correctIndex: 0,
    explanation: 'Restricted Areas (blue hatched lines, R-xxxx) contain hazardous military operations such as artillery or live firing. Entry when active requires permission from the controlling/using agency; Prohibited Areas (P-xxxx) are always off-limits.',
  },
  {
    id: 'q29',
    topic: 'airspace-sectional-charts',
    tier: 'pro',
    cfrRef: 'FAA Chart Users Guide',
    figureId: 'fig-lat-lon-grid',
    question: 'Using the sectional latitude/longitude grid snippet above (where each short tick equals 1 minute), what are the coordinates of the marked launch point?',
    options: [
      '37° 25\' N, 122° 35\' W',
      '37° 45\' N, 122° 15\' W',
      '37° 35\' N, 122° 25\' W',
    ],
    correctIndex: 2,
    explanation: 'In the Northern/Western US, latitude increases going UP (North from 37° 30\' by 5 ticks = 37° 35\' N) and longitude increases going LEFT (West from 122° 20\' by 5 ticks = 122° 25\' W).',
  },
  {
    id: 'q30',
    topic: 'airspace-sectional-charts',
    tier: 'pro',
    cfrRef: 'AIM 3-4-5',
    airspaceTags: ['G'],
    question: 'You plan to fly a mapping mission inside an active Military Operations Area (MOA) located in Class G airspace. Is ATC authorization required under Part 107?',
    options: [
      'Only when flying above 200 ft AGL inside the charted magenta hatched boundary',
      'No ATC auth is required, but watch closely for fast military traffic',
      'Yes, all MOAs require a 90-day FAA DroneZone waiver before every commercial flight',
    ],
    correctIndex: 1,
    explanation: 'Unlike Prohibited or active Restricted areas, MOAs do NOT prohibit VFR or Part 107 flight, though pilots should check NOTAMs/FSS for active military traffic and yield immediately.',
  },
  {
    id: 'q31',
    topic: 'airspace-sectional-charts',
    tier: 'pro',
    cfrRef: 'AIM 3-2-5',
    airspaceTags: ['D'],
    question: 'A Class D control tower frequency on a sectional chart appears as "CT 118.4*". What does the asterisk (*) warn you about?',
    options: [
      'Part-time tower; check Chart Supplement for after-hours airspace',
      'The airport does not participate in automated LAANC airspace approvals',
      'Right-hand traffic patterns are mandatory for all runways at that field',
    ],
    correctIndex: 0,
    explanation: 'An asterisk (*) next to a Control Tower frequency indicates part-time operation. When the tower closes, Class D reverts to either Class E surface (still requires auth) or Class G (check the Chart Supplement).',
  },
  {
    id: 'q32',
    topic: 'airspace-sectional-charts',
    tier: 'pro',
    cfrRef: 'AIM 3-2-4',
    airspaceTags: ['C'],
    question: 'Inside a solid magenta Class C ring, the altitude fraction reads "T/16". What does the letter "T" in the numerator signify?',
    options: [
      'Tower control frequency must be monitored continuously via handheld VHF radio',
      'Ceiling extends up to the base of overlying Class B or Class A',
      'Temporary Class C airspace active only during published daytime tower hours',
    ],
    correctIndex: 1,
    explanation: 'In Class C altitude fractions, "T" as the top number means the ceiling extends up to the floor of the overlying airspace (commonly an overlying Class B shelf).',
  },
  {
    id: 'q33',
    topic: 'airspace-sectional-charts',
    tier: 'pro',
    cfrRef: 'AIM 3-4-6',
    question: 'What hazard is depicted on a VFR sectional chart by a magenta cross-hatched box labeled "A-680"?',
    options: [
      'An active military artillery firing range closed to all civilian aircraft',
      'A National Wildlife Refuge requesting a 2,000 ft AGL minimum overflight altitude',
      'An Alert Area with heavy pilot training or unusual aerial activity',
    ],
    correctIndex: 2,
    explanation: 'Alert Areas (A-xxx) warn pilots of concentrated student flight training or unusual aerial activity. No special ATC clearance is needed, but heightened see-and-avoid vigilance is critical.',
  },
  {
    id: 'q34',
    topic: 'airspace-sectional-charts',
    tier: 'pro',
    cfrRef: 'AIM 3-4-4',
    question: 'Where are Warning Areas (W-xxx) located relative to the US coastline, and why are they designated differently from Restricted Areas?',
    options: [
      'Strictly inland over national parks and federally protected wilderness land',
      'Directly underneath Class B airport primary arrival corridors within 5 NM',
      'Starting 3 NM offshore over international waters beyond sole FAA authority',
    ],
    correctIndex: 2,
    explanation: 'Warning Areas (W-xxx) start 3 nautical miles off the US coast in international airspace where hazards similar to Restricted Areas exist, but the US lacks sole regulatory authority to prohibit flight.',
  },
  {
    id: 'q35',
    topic: 'airspace-sectional-charts',
    tier: 'pro',
    cfrRef: '14 CFR §99.7 / FDC NOTAM',
    question: 'How far horizontally and vertically does the standard FAA Sporting Event TFR (stadium TFR) extend around a qualifying NFL, MLB, NCAA Division I, or NASCAR venue?',
    options: [
      '3 NM radius up to 3,000 ft AGL from 1 hour before until 1 hour after the event',
      '5 NM radius up to 5,000 ft AGL from 2 hours before until 2 hours after the event',
      '1 NM radius up to 1,000 ft AGL strictly during active game play',
    ],
    correctIndex: 0,
    explanation: 'FDC NOTAM 0/0367 establishes a 3 NM radius, surface to 3,000 ft AGL TFR from 1 hour before scheduled start until 1 hour after the end of major qualifying stadium/race events.',
  },
  {
    id: 'q36',
    topic: 'airspace-sectional-charts',
    tier: 'pro',
    cfrRef: 'AIM 3-2-2',
    question: 'What are the official vertical boundaries of Class A airspace in the contiguous United States?',
    options: [
      '14,500 ft MSL up to Flight Level 450 nationwide',
      '10,000 ft MSL up to 18,000 ft MSL around major hubs',
      '18,000 ft MSL up to and including FL600',
    ],
    correctIndex: 2,
    explanation: 'Class A airspace extends from 18,000 ft MSL (FL180) up to and including FL600 (60,000 ft pressure altitude) and is strictly IFR-only.',
  },
  {
    id: 'q37',
    topic: 'airspace-sectional-charts',
    tier: 'pro',
    cfrRef: 'FAA Chart Users Guide',
    airspaceTags: ['E'],
    question: 'You notice a wide FADED BLUE vignette boundary on a rural western sectional chart. What airspace floor does the inside (shaded) edge represent?',
    options: [
      'Class B controlled airspace begins at the surface inside the blue vignette',
      'Class E controlled airspace begins at 1,200 ft AGL inside the blue vignette',
      'Class D towered airspace begins at 700 ft AGL inside the blue vignette',
    ],
    correctIndex: 1,
    explanation: 'A faded magenta vignette marks Class E starting at 700 ft AGL; a faded blue vignette marks Class E starting at 1,200 ft AGL (rare western/offshore areas where Class G outside it extends higher).',
  },
  {
    id: 'q38',
    topic: 'airspace-sectional-charts',
    tier: 'pro',
    cfrRef: 'FAA Chart Users Guide',
    question: 'On a sectional chart, what does a magenta dashed line labeled "14° E" running across the map indicate?',
    options: [
      'A military jet corridor oriented 014 degrees magnetic',
      'An isogonic line marking 14° East magnetic variation',
      'An active Victor airway with a 14,000 ft MSL floor',
    ],
    correctIndex: 1,
    explanation: 'Isogonic lines (dashed magenta with degrees E or W) depict magnetic variation: the angular difference between True North and Magnetic North at that location.',
  },
  {
    id: 'q39',
    topic: 'airspace-sectional-charts',
    tier: 'pro',
    cfrRef: 'AIM 7-5-6',
    question: 'A blue line with small dots along the border surrounds a National Park or Wildlife Refuge on your sectional chart. What does the FAA request of aircraft flying over these areas?',
    options: [
      'Remain below 400 ft AGL to avoid disturbing wildlife',
      'Contact the nearest Class B TRACON before entering',
      'Maintain at least 2,000 ft AGL over the charted park',
    ],
    correctIndex: 2,
    explanation: 'FAA charts request pilots maintain >= 2,000 ft AGL over charted National Parks, Refuges, and Wilderness Areas; additionally, National Park Service rules prohibit launching, landing, or operating drones from NPS property.',
  },
  {
    id: 'q40',
    topic: 'airspace-sectional-charts',
    tier: 'pro',
    cfrRef: '14 CFR §107.41 / LAANC',
    airspaceTags: ['B', 'C', 'D', 'E'],
    question: 'Your commercial construction site sits in a Class D LAANC grid square marked "0" (zero feet). How can you legally obtain authorization to fly at 150 ft AGL?',
    options: [
      'Fly at 100 ft AGL under the 400-foot structure rule',
      'File a manual FAA DroneZone request or Further Coordination',
      'Call the local Class D tower 15 minutes before launching',
    ],
    correctIndex: 1,
    explanation: 'Zero-foot UASFM grids cannot receive instant automated LAANC approval and the structure rule does NOT override controlled airspace ceilings. Submit a manual FAA DroneZone request (or Further Coordination) in advance.',
  },

  // ==================== DOMAIN 3: AVIATION WEATHER, METAR & TAF (16 Qs: 4 free, 12 pro) ====================
  {
    id: 'q41',
    topic: 'aviation-weather-metar-taf',
    tier: 'free',
    cfrRef: '14 CFR §107.51(d)',
    metarSample: 'KSEA 141653Z 19009KT 5SM -DZ OVC008 09/08 A2990',
    question: 'Based on the METAR above (5SM visibility, OVC008), what is the MAXIMUM legal altitude you may fly a drone under Part 107?',
    options: [
      '400 feet AGL standard Part 107 ceiling',
      '0 feet AGL because drizzle prevents takeoff',
      '300 feet AGL below the 800-foot overcast',
    ],
    correctIndex: 2,
    explanation: 'Visibility (5 SM) meets the 3 SM minimum. OVC008 is a ceiling at 800 ft AGL. Subtracting the mandatory 500 ft cloud clearance (§107.51(d)) caps your flight at 300 ft AGL.',
  },
  {
    id: 'q42',
    topic: 'aviation-weather-metar-taf',
    tier: 'free',
    cfrRef: '14 CFR §107.51(c)',
    metarSample: 'KLAX 141453Z 25008KT 2SM BR OVC012 15/14 A2994',
    question: 'Can you legally launch a Part 107 drone flight at 200 ft AGL under the KLAX METAR shown above?',
    options: [
      'No, because 2SM visibility violates the mandatory 3 SM legal minimum',
      'Yes, provided anti-collision strobes visible for 3 SM are switched on',
      'Yes, 200 ft stays more than 500 ft below the OVC012 ceiling',
    ],
    correctIndex: 0,
    explanation: 'Even though the 1,200 ft ceiling allows 400 ft AGL clearance, 2SM visibility violates §107.51(c), which strictly requires at least 3 statute miles of visibility.',
  },
  {
    id: 'q43',
    topic: 'aviation-weather-metar-taf',
    tier: 'free',
    cfrRef: 'AC 00-45',
    metarSample: 'KORD 141751Z 29010KT 10SM SCT006 BKN025 18/06 A3014',
    question: 'In the KORD METAR above, what is the official cloud ceiling?',
    options: [
      '600 feet AGL (SCT006)',
      'No ceiling is reported in this observation',
      '2,500 feet AGL (BKN025)',
    ],
    correctIndex: 2,
    explanation: 'Only Broken (BKN), Overcast (OVC), and Vertical Visibility (VV) constitute an official ceiling. Scattered (SCT006) is NOT a ceiling, so the ceiling is 2,500 ft AGL (BKN025).',
  },
  {
    id: 'q44',
    topic: 'aviation-weather-metar-taf',
    tier: 'free',
    cfrRef: 'PHAK Ch. 12',
    question: 'Which set of weather characteristics indicates a STABLE air mass?',
    options: [
      'Stratiform clouds, poor visibility (haze/fog), smooth air, steady precipitation',
      'Towering cumulus, strong vertical updrafts, gusty surface winds',
      'Cumuliform clouds, good visibility, turbulent air, showery precipitation',
    ],
    correctIndex: 0,
    explanation: 'Stable air resists vertical lifting, trapping haze and moisture near the ground: stratiform (layered) clouds, poor visibility, smooth air, and continuous rain or drizzle.',
  },
  {
    id: 'q45',
    topic: 'aviation-weather-metar-taf',
    tier: 'pro',
    cfrRef: 'AC 00-45',
    figureId: 'fig-wind-barb-25',
    question: 'Inspect the aviation station wind barb shown above (pointing toward the northwest with two long feathers and one short feather). What wind direction and speed does it report?',
    options: [
      'From 310° True at 15 knots',
      'From 130° True at 15 knots',
      'From 310° True at 25 knots',
    ],
    correctIndex: 2,
    explanation: 'Wind barbs point INTO the direction the wind comes FROM (310° NW). Each long feather = 10 knots and each short feather = 5 knots, so two long + one short = 25 knots.',
  },
  {
    id: 'q46',
    topic: 'aviation-weather-metar-taf',
    tier: 'pro',
    cfrRef: 'AC 00-45',
    metarSample: 'TAF KDEN 141720Z 1418/1524 17014KT P6SM SCT070 FM150200 34018G28KT 3SM -SHRA BKN015',
    question: 'In the TAF above, what does the group FM150200 indicate?',
    options: [
      'Forecast maximum gusts between 15 and 20 knots during the evening',
      'Temporary showers lasting from 15:00 to 20:00 local standard time',
      'A rapid, permanent weather change beginning on Day 15 at 02:00 UTC',
    ],
    correctIndex: 2,
    explanation: 'FMddhhmm ("From") marks a rapid and significant permanent change in prevailing forecast conditions starting on day 15 at 02:00 Zulu (UTC).',
  },
  {
    id: 'q47',
    topic: 'aviation-weather-metar-taf',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 12',
    question: 'Which stage of a thunderstorm lifecycle begins the instant precipitation first reaches the ground and carries the greatest turbulence and wind shear hazard?',
    options: [
      'Mature stage',
      'Cumulus (building) stage',
      'Dissipating stage',
    ],
    correctIndex: 0,
    explanation: 'The Mature stage starts when rain hits the surface, creating violent adjacent updrafts and downdrafts (peak turbulence, hail, and microburst risk).',
  },
  {
    id: 'q48',
    topic: 'aviation-weather-metar-taf',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 12',
    question: 'What atmospheric conditions are most favorable for the formation of RADIATION FOG overnight?',
    options: [
      'Strong 25-knot onshore winds blowing moist air over snow-covered mountains',
      'Warm rain falling through a much colder surface air layer ahead of a warm front',
      'Clear skies, calm or very light winds, and a small temperature/dewpoint spread over land',
    ],
    correctIndex: 2,
    explanation: 'Radiation fog forms on clear, calm nights when terrestrial radiation cools the ground and adjacent moist air to its dewpoint (usually vanishing quickly after sunrise).',
  },
  {
    id: 'q49',
    topic: 'aviation-weather-metar-taf',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 12',
    question: 'How does ADVECTION FOG form along coastal areas such as San Francisco or New England?',
    options: [
      'Warm, moist air moves horizontally over a colder coastal water or land surface',
      'Intense afternoon solar heating triggers convective updrafts over dry pavement',
      'Cold dry polar air sinks rapidly down a steep mountain ridge',
    ],
    correctIndex: 0,
    explanation: 'Advection fog develops when warm, humid air blows horizontally (up to ~15 kt) across a colder surface, cooling the air to saturation; unlike radiation fog, it can persist in moderate wind.',
  },
  {
    id: 'q50',
    topic: 'aviation-weather-metar-taf',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 12',
    question: 'What is a temperature inversion, and what flying conditions are commonly trapped directly beneath a low-level surface inversion?',
    options: [
      'Temperature drops 5°C per 1,000 ft with clear air and strong vertical updrafts',
      'Temperature increases with height; smooth air, haze, and shear',
      'Dewpoint exceeds ambient temperature causing freezing rain and severe hail',
    ],
    correctIndex: 1,
    explanation: 'In a temperature inversion, air gets warmer with height instead of cooler, acting like a lid that traps haze, smoke, fog, and smooth air below, often with wind shear near the inversion boundary.',
  },
  {
    id: 'q51',
    topic: 'aviation-weather-metar-taf',
    tier: 'pro',
    cfrRef: 'AC 00-45',
    metarSample: 'KBUF 151154Z 24016KT M1/4SM +SN BLSN VV003 M06/M07 A2968',
    question: 'What does "M1/4SM" and "VV003" mean in the winter METAR above?',
    options: [
      'Moderate 1.4 SM visibility with variable clouds starting at 3,000 ft AGL',
      'Maximum 1/4 SM horizontal visibility with a clear sky above 300 ft MSL',
      'Visibility below 1/4 SM and vertical visibility ceiling at 300 ft AGL',
    ],
    correctIndex: 2,
    explanation: 'M1/4SM means visibility is LESS than 1/4 statute mile (LIFR, illegal for Part 107). VV003 reports an obscured sky with vertical visibility (indefinite ceiling) of 300 ft AGL.',
  },
  {
    id: 'q52',
    topic: 'aviation-weather-metar-taf',
    tier: 'pro',
    cfrRef: 'AC 00-45',
    question: 'What is the difference between a standard METAR and a SPECI aviation weather report?',
    options: [
      'A routine hourly report that converts wind directions to Magnetic North',
      'An unscheduled mid-hour observation when weather crosses thresholds',
      'A 30-hour terminal forecast published exclusively for Class B hub airports',
    ],
    correctIndex: 1,
    explanation: 'Routine METARs are published hourly (~51-55 min past the hour). A SPECI is issued immediately whenever significant weather changes occur (wind shift, thunderstorm onset, visibility/ceiling dropping below thresholds).',
  },
  {
    id: 'q53',
    topic: 'aviation-weather-metar-taf',
    tier: 'pro',
    cfrRef: 'AC 00-45',
    metarSample: 'TAF KMCI 141730Z 1418/1518 19012KT P6SM SCT050 WS020/23050KT',
    question: 'What weather hazard is encoded by "WS020/23050KT" in the TAF above?',
    options: [
      'Surface wind shifting to 230° True at 50 knots beginning at 20:00 UTC',
      'Low-level wind shear at 2,000 ft AGL, 230° True at 50 kt',
      'Weather station 020 reporting 23-knot surface winds with 50-knot gusts',
    ],
    correctIndex: 1,
    explanation: 'WS020/23050KT indicates low-level wind shear at 2,000 ft AGL (020 x 100 ft) where winds are from 230° True at 50 knots.',
  },
  {
    id: 'q54',
    topic: 'aviation-weather-metar-taf',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 12',
    question: 'Which weather phenomenon is characterized by a sudden, intense downward burst of air less than 2.5 miles wide lasting 5-15 minutes with downdrafts up to 6,000 fpm?',
    options: [
      'Microburst',
      'Mountain lenticular wave',
      'Sea breeze front',
    ],
    correctIndex: 0,
    explanation: 'A microburst is a compact (<2.5 mi diameter), short-lived (5-15 min) convective downdraft capable of 6,000 fpm downward velocity and sudden 45+ knot headwind-to-tailwind shear.',
  },
  {
    id: 'q55',
    topic: 'aviation-weather-metar-taf',
    tier: 'pro',
    cfrRef: 'AC 00-45',
    question: 'In a METAR or TAF, how do the codes "BR" and "FG" differ?',
    options: [
      'BR is blowing rain; FG is freezing drizzle',
      'BR is broken clouds; FG is a funnel cloud',
      'BR is mist (5/8 to 6 SM); FG is fog (< 5/8 SM)',
    ],
    correctIndex: 2,
    explanation: 'BR (Brume / Mist) restricts visibility between 5/8 SM and 6 SM. Once suspended water droplets push visibility below 5/8 SM, it is coded as FG (Fog).',
  },
  {
    id: 'q56',
    topic: 'aviation-weather-metar-taf',
    tier: 'pro',
    cfrRef: 'AC 00-45',
    question: 'What is the geographic area covered by a Terminal Aerodrome Forecast (TAF)?',
    options: [
      'The entire FAA sectional chart sector around the airport',
      'A 25-nautical-mile radius around the airport VOR',
      'A 5-statute-mile radius around the airport runway complex',
    ],
    correctIndex: 2,
    explanation: 'A TAF forecasts expected meteorological conditions strictly within a 5-statute-mile (SM) radius of the airport runway complex, typically valid for 24 or 30 hours.',
  },

  // ==================== DOMAIN 4: LOADING, PERFORMANCE & CG (12 Qs: 3 free, 9 pro) ====================
  {
    id: 'q57',
    topic: 'loading-performance-cg',
    tier: 'free',
    cfrRef: 'PHAK Ch. 5',
    question: 'A 15-pound fixed-wing drone enters a coordinated level turn at a 60-degree bank angle. What is the load factor and total effective weight the wings must support?',
    options: [
      '3.00G and 45.0 lbs effective weight',
      '2.00G and 30.0 lbs effective weight',
      '1.41G and 21.2 lbs effective weight',
    ],
    correctIndex: 1,
    explanation: 'Load factor in a level turn equals 1 / cos(bank). At 60 degrees, cos(60°) = 0.5, yielding exactly 2.00G (15 lbs x 2.0 = 30.0 lbs effective load).',
  },
  {
    id: 'q58',
    topic: 'loading-performance-cg',
    tier: 'free',
    cfrRef: 'PHAK Ch. 11',
    question: 'Which combination of atmospheric conditions produces the HIGHEST density altitude and worst drone lift/battery performance?',
    options: [
      'Low elevation, cold dry air, and high barometric pressure',
      'Sea level elevation, freezing temperatures, and 29.92 inHg pressure',
      'High elevation, high temperature, high humidity, and low barometric pressure',
    ],
    correctIndex: 2,
    explanation: 'Memorize "High, Hot, Humid, Low Pressure": reduced air density forces propellers to spin faster to hold altitude, cutting climb rate, payload capacity, and battery endurance.',
  },
  {
    id: 'q59',
    topic: 'loading-performance-cg',
    tier: 'free',
    cfrRef: 'FAA-H-8083-1',
    question: 'Why is loading an unmanned aircraft with a Center of Gravity (CG) behind the aft limit more hazardous than loading slightly forward?',
    options: [
      'It doubles drag and drops cruise speed below stall speed',
      'It reduces longitudinal stability and hinders stall recovery',
      'It prevents onboard GPS receivers from holding a lock',
    ],
    correctIndex: 1,
    explanation: 'An aft CG decreases pitch stability, lowers the control force needed to over-pitch the nose up, and can make stall recovery impossible.',
  },
  {
    id: 'q60',
    topic: 'loading-performance-cg',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 5',
    figureId: 'fig-load-factor-60',
    question: 'Study the 60-degree level banked turn vector diagram above (Load Factor = 2.0G). By approximately what percentage does the aircraft\'s stall speed increase compared to wings-level flight?',
    options: [
      'Stall speed increases by roughly 19% over wings-level speed',
      'Stall speed increases by roughly 41% over wings-level speed',
      'Stall speed doubles (+100%) over wings-level speed',
    ],
    correctIndex: 1,
    explanation: 'Stall speed increases by the square root of the load factor. At 60° bank (2.0G), sqrt(2.0) = 1.414, meaning stall speed rises by approximately 41%.',
  },
  {
    id: 'q61',
    topic: 'loading-performance-cg',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 5',
    question: 'What is the ONLY aerodynamic cause of an aircraft wing stall?',
    options: [
      'Exceeding the wing\'s Critical Angle of Attack',
      'Operating at maximum gross takeoff weight in hot weather',
      'Flying slower than 20 knots indicated airspeed',
    ],
    correctIndex: 0,
    explanation: 'An airfoil stalls solely when its Critical Angle of Attack is exceeded, which can happen at ANY airspeed, weight, or pitch attitude.',
  },
  {
    id: 'q62',
    topic: 'loading-performance-cg',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 11',
    question: 'At constant elevation and temperature, how does a sudden rise in relative humidity affect density altitude and rotor performance?',
    options: [
      'Humid air is heavier than dry air, lowering density altitude and improving lift',
      'Humidity affects carbureted engines only and has zero effect on electric drone rotors',
      'Water vapor is lighter than nitrogen/oxygen, raising density altitude and reducing lift',
    ],
    correctIndex: 2,
    explanation: 'Water vapor molecules (H2O) weigh less than dry air molecules (N2, O2). Higher humidity makes air less dense, increasing density altitude and reducing propeller efficiency.',
  },
  {
    id: 'q63',
    topic: 'loading-performance-cg',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 5',
    question: 'A 24-pound commercial survey drone enters a level 45-degree banked turn (load factor 1.41G). What effective load must the airframe support?',
    options: [
      'Approximately 33.8 pounds effective airframe load',
      '48.0 pounds due to horizontal banking load',
      '24.0 pounds because altitude stays constant',
    ],
    correctIndex: 0,
    explanation: 'At 45° bank in a level turn, Load Factor = 1 / cos(45°) = 1.414G. Multiplying 24 lbs x 1.41 = 33.8 lbs effective load.',
  },
  {
    id: 'q64',
    topic: 'loading-performance-cg',
    tier: 'pro',
    cfrRef: 'FAA-H-8083-1',
    question: 'How does loading a fixed-wing drone near its FORWARD Center of Gravity limit (still within envelope) affect flight characteristics?',
    options: [
      'Severe pitch instability and inability to recover from an inadvertent stall',
      'Greater pitch stability, higher stall speed, and higher control force needed to flare',
      'Lower stall speed and dramatically longer glide endurance',
    ],
    correctIndex: 1,
    explanation: 'A forward CG increases longitudinal stability (nose naturally drops in a stall), but requires more nose-up elevator force, slightly increases stall speed, and burns more energy in cruise.',
  },
  {
    id: 'q65',
    topic: 'loading-performance-cg',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 11',
    question: 'What are the International Standard Atmosphere (ISA) values at sea level used as the baseline for density altitude calculations?',
    options: [
      '15°C (59°F) and 29.92 inHg',
      '0°C (32°F) and 29.92 inHg',
      '20°C (68°F) and 30.00 inHg',
    ],
    correctIndex: 0,
    explanation: 'Standard sea-level conditions (ISA) are 15°C (59°F) and 29.92 inches of mercury (1013.25 hPa), with a standard lapse rate of 2°C per 1,000 ft.',
  },
  {
    id: 'q66',
    topic: 'loading-performance-cg',
    tier: 'pro',
    cfrRef: 'FAA-G-8082-22',
    question: 'When mounting an aftermarket thermal camera or spotlight onto a multirotor sUAS, what immediate preflight check is most critical for loading & performance?',
    options: [
      'Verify the payload increases takeoff weight to at least 10 pounds for wind stability',
      'Verify total weight is <55 lbs, CG sits within manufacturer limits, and mount is secure',
      'Disable obstacle avoidance sensors to save 5% battery power',
    ],
    correctIndex: 1,
    explanation: 'An unsecured or off-center payload shifts CG dynamically in flight, forces asymmetric motor thrust (risking motor overheat/saturation), and can cause loss of control.',
  },
  {
    id: 'q67',
    topic: 'loading-performance-cg',
    tier: 'pro',
    cfrRef: 'FAA-G-8082-22',
    question: 'How does cold winter ambient temperature (e.g. 20°F / -7°C) affect a commercial drone\'s LiPo battery and air density simultaneously?',
    options: [
      'Cold air raises density altitude while warming LiPo cells for extra capacity',
      'Both aerodynamic lift and LiPo battery capacity increase together below freezing',
      'Cold dense air aids rotor lift, while cold cells suffer voltage sag',
    ],
    correctIndex: 2,
    explanation: 'Cold air is denser (lower density altitude = better aerodynamic lift), but cold LiPo batteries suffer high internal resistance and sudden voltage sag unless pre-warmed.',
  },
  {
    id: 'q68',
    topic: 'loading-performance-cg',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 5',
    question: 'During a steep banked turn in a small unmanned aircraft, what causes the wing\'s Angle of Attack to increase if you hold altitude constant?',
    options: [
      'Propeller torque reverses direction and pulls the nose downward past 45 degrees',
      'Pitch must increase to replace vertical lift lost to banking',
      'The horizontal component of lift disappears once bank exceeds 45 degrees',
    ],
    correctIndex: 1,
    explanation: 'Banking tilts total lift sideways to turn the aircraft. To stop losing altitude, the pilot increases pitch (Angle of Attack) to create extra lift, raising load factor and bringing the wing closer to Critical AoA.',
  },

  // ==================== DOMAIN 5: AIRPORT OPERATIONS & RADIO COMMS (16 Qs: 4 free, 12 pro) ====================
  {
    id: 'q69',
    topic: 'airport-operations-radio',
    tier: 'free',
    cfrRef: 'AIM 4-3-3',
    question: 'You monitor CTAF at a non-towered airport and hear a Cessna report "turning base for Runway 27." In which magnetic direction will the aircraft land?',
    options: [
      'Due North (360° magnetic)',
      'Due West (270° magnetic)',
      'Due East (090° magnetic)',
    ],
    correctIndex: 1,
    explanation: 'Runway numbers represent the magnetic landing heading divided by 10. Runway 27 points 270° magnetic (due West).',
  },
  {
    id: 'q70',
    topic: 'airport-operations-radio',
    tier: 'free',
    cfrRef: 'PHAK Ch. 2',
    question: 'A client pressures you to fly immediately before a storm hits, and you think "I have flown in worse gusts before, I can show them what I can do." Which hazardous attitude and antidote apply?',
    options: [
      'Invulnerability -> "It could happen to me"',
      'Impulsivity -> "Not so fast, think first"',
      'Macho -> "Taking chances is foolish"',
    ],
    correctIndex: 2,
    explanation: 'Trying to prove yourself or show off under pressure is the Macho attitude; the official FAA antidote is "Taking chances is foolish."',
  },
  {
    id: 'q71',
    topic: 'airport-operations-radio',
    tier: 'free',
    cfrRef: 'AIM 4-1-9',
    question: 'A non-towered rural airport has no published CTAF or UNICOM frequency on the sectional chart or Chart Supplement. Which frequency should you monitor?',
    options: [
      '122.9 MHz MULTICOM',
      '121.5 MHz VHF Guard Emergency',
      '122.8 MHz standard UNICOM',
    ],
    correctIndex: 0,
    explanation: 'MULTICOM 122.9 MHz is the standard self-announce traffic advisory frequency at uncontrolled airports with no control tower, FSS, or published UNICOM.',
  },
  {
    id: 'q72',
    topic: 'airport-operations-radio',
    tier: 'free',
    cfrRef: '14 CFR §107.37',
    question: 'While conducting a legal Class G bridge inspection, a low-flying agricultural crop duster approaches your altitude. Who has the right-of-way?',
    options: [
      'The manned crop duster; sUAS must yield to all aircraft',
      'Whichever aircraft is approaching from the right side',
      'The drone, if you filed an active LAANC notice first',
    ],
    correctIndex: 0,
    explanation: '§107.37 mandates that every small unmanned aircraft yield right-of-way to all manned aircraft, airborne vehicles, and launch/reentry vehicles, and never pass over, under, or ahead unless well clear.',
  },
  {
    id: 'q73',
    topic: 'airport-operations-radio',
    tier: 'pro',
    cfrRef: 'AIM 2-3-3',
    figureId: 'fig-runway-27-09',
    question: 'Look at the runway diagram above showing Runway 27/09 and holding position markings (two solid yellow lines + two dashed yellow lines). Which side of the marking must a taxiing aircraft stay on before receiving ATC clearance?',
    options: [
      'The side with the two DASHED yellow lines (closest to the runway centerline)',
      'The side with the two SOLID yellow lines (away from the active runway)',
      'Directly straddling the yellow lines until the takeoff roll begins',
    ],
    correctIndex: 1,
    explanation: 'Aircraft approaching a runway see two SOLID yellow lines first and must hold short until cleared. Exiting a runway crosses the two DASHED yellow lines first (no clearance needed to clear the runway).',
  },
  {
    id: 'q74',
    topic: 'airport-operations-radio',
    tier: 'pro',
    cfrRef: 'AIM 4-3-3',
    figureId: 'fig-segmented-circle-rp',
    question: 'Examine the airport Segmented Circle diagram above showing L-shaped traffic pattern indicators for Runway 18/36. What traffic pattern applies to Runway 36 (landing North)?',
    options: [
      'Right-hand traffic pattern on the east side of Runway 36',
      'Standard left-hand traffic pattern west of Runway 36',
      'Runway 36 is closed to fixed-wing landing operations',
    ],
    correctIndex: 0,
    explanation: 'In a segmented circle, the short leg (base leg) points in the direction of the base-to-final turn. For Runway 36 (heading North), the L-indicator shows a right turn onto final = Right-Hand traffic pattern.',
  },
  {
    id: 'q75',
    topic: 'airport-operations-radio',
    tier: 'pro',
    cfrRef: 'FAA Chart Users Guide',
    figureId: 'fig-ctaf-1228',
    question: 'Read the non-towered airport data block shown above ("MAPLE VALLEY · 1185 L 48 · 122.8 C · RP 18"). What do "1185", "48", and "122.8 C" mean?',
    options: [
      'ATIS broadcast on 118.5 MHz, 48° heading, and Class C surface airspace',
      '1,185 ft MSL elevation, 4,800 ft longest runway, CTAF 122.8 MHz',
      'Runway 11/85, 480 ft field elevation, and Control Tower on 122.8 MHz',
    ],
    correctIndex: 1,
    explanation: 'Airport data block format: 1185 = field elevation MSL; L = runway lighting; 48 = longest runway in hundreds of feet (4,800 ft); 122.8 with a circled C = CTAF; RP 18 = Right Pattern for Runway 18.',
  },
  {
    id: 'q76',
    topic: 'airport-operations-radio',
    tier: 'pro',
    cfrRef: 'AIM 4-3-3',
    question: 'You hear a pilot announce "entering left downwind Runway 18" on CTAF. Which magnetic heading is that airplane flying, and on which side of the runway?',
    options: [
      'Heading North (360°/000°) on the EAST side of Runway 18',
      'Heading North (360°/000°) on the WEST side of Runway 18',
      'Heading South (180°) on the WEST side of Runway 18',
    ],
    correctIndex: 0,
    explanation: 'Runway 18 lands South (180°). Downwind flies opposite the landing direction (North, 360°). Because it is a LEFT traffic pattern, the runway stays on the pilot\'s left while flying North, placing the airplane EAST of the runway.',
  },
  {
    id: 'q77',
    topic: 'airport-operations-radio',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 2',
    question: 'A Remote Pilot thinks, "The FAA 400-foot rule is just bureaucracy for amateurs; nobody enforces it out here." Which hazardous attitude and antidote match this mindset?',
    options: [
      'Anti-Authority -> "Follow the rules. They are usually right."',
      'Impulsivity -> "Not so fast. Think first."',
      'Resignation -> "I am not helpless. I can make a difference."',
    ],
    correctIndex: 0,
    explanation: 'Resenting rules or authority ("Don\'t tell me what to do") is Anti-Authority; the official FAA antidote is "Follow the rules. They are usually right."',
  },
  {
    id: 'q78',
    topic: 'airport-operations-radio',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 2',
    question: 'In the FAA IMSAFE personal preflight self-assessment checklist, what do the six letters stand for?',
    options: [
      'Instruments, Maintenance, Stability, Altitude, Flight-plan, Emergency',
      'Inspection, METAR, Safety, Airspace, Fuel, Equipment',
      'Illness, Medication, Stress, Alcohol, Fatigue, Emotion (or Eating)',
    ],
    correctIndex: 2,
    explanation: 'IMSAFE evaluates pilot fitness before flight: Illness, Medication, Stress, Alcohol, Fatigue, and Emotion/Eating.',
  },
  {
    id: 'q79',
    topic: 'airport-operations-radio',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 2 / CRM',
    question: 'During a high-stress commercial shoot, your Visual Observer raises a concern about an approaching news helicopter. What does effective Crew Resource Management (CRM) require?',
    options: [
      'Hand the controller directly to the VO so they can track the helicopter on screen',
      'Ask the VO to hold comments until your camera orbit finishes so you stay focused',
      'Acknowledge the callout immediately, spot traffic, and clear the path',
    ],
    correctIndex: 2,
    explanation: 'Effective CRM uses all crew members as active safety barriers: encourage immediate callouts, brief communication protocols beforehand, and act promptly on traffic warnings.',
  },
  {
    id: 'q80',
    topic: 'airport-operations-radio',
    tier: 'pro',
    cfrRef: 'AIM 4-1-13',
    question: 'What is the primary purpose of monitoring an airport\'s ATIS (Automatic Terminal Information Service) or AWOS/ASOS broadcast before flying nearby?',
    options: [
      'To get current local weather, altimeter, and active runways',
      'To request instant LAANC airspace clearance from the local control tower',
      'To broadcast your aircraft Remote ID serial number over aviation VHF',
    ],
    correctIndex: 0,
    explanation: 'ATIS (at towered airports) and AWOS/ASOS provide continuous recorded weather, active runways, and local NOTAMs, letting drone pilots know exactly where manned traffic is departing and landing.',
  },
  {
    id: 'q81',
    topic: 'airport-operations-radio',
    tier: 'pro',
    cfrRef: 'AIM 4-3-3',
    question: 'What is the standard FAA recommended entry angle and altitude for manned fixed-wing aircraft entering a non-towered airport traffic pattern?',
    options: [
      'Straight-in final at 500 ft AGL from 10 miles out',
      '90-degree crosswind entry over the departure runway end',
      '45-degree entry to the downwind leg at pattern altitude',
    ],
    correctIndex: 2,
    explanation: 'Manned aircraft normally enter the downwind leg at a 45-degree angle near midfield at traffic pattern altitude (usually 1,000 ft AGL for piston aircraft, 1,500 ft AGL for turbines).',
  },
  {
    id: 'q82',
    topic: 'airport-operations-radio',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 2',
    question: 'A pilot facing deteriorating weather thinks, "What\'s the use? Whatever happens is going to happen anyway." Which hazardous attitude and antidote apply?',
    options: [
      'Invulnerability -> "It could happen to me"',
      'Macho -> "Taking chances is foolish"',
      'Resignation -> "I am not helpless"',
    ],
    correctIndex: 2,
    explanation: 'Believing you have no control over outcomes ("What\'s the use?") is Resignation. The official antidote is "I am not helpless. I can make a difference."',
  },
  {
    id: 'q83',
    topic: 'airport-operations-radio',
    tier: 'pro',
    cfrRef: 'AIM 7-1-3',
    question: 'When listening to an AWOS/ATIS voice broadcast versus reading a printed METAR for the same airport, how are wind directions referenced?',
    options: [
      'Spoken broadcasts use Magnetic North; printed METARs use True North',
      'Both spoken ATIS/AWOS broadcasts and printed METARs report winds in True North',
      'Spoken ATIS/AWOS broadcasts use True North; printed METARs use Magnetic North',
    ],
    correctIndex: 0,
    explanation: 'Classic aviation mnemonic: "If you READ it (METAR/TAF), it must be TRUE. If you HEAR it (ATIS/AWOS/Tower), it\'s MAGNETIC."',
  },
  {
    id: 'q84',
    topic: 'airport-operations-radio',
    tier: 'pro',
    cfrRef: 'FAA SAFO 09013 / AC 120-80A',
    question: 'If your small UAS experiences a sudden LiPo battery fire or thermal runaway on the ground during a commercial shoot, what is the safest response?',
    options: [
      'Seal the smoking battery inside an airtight plastic hard case to starve the fire of atmospheric oxygen',
      'Use a Class ABC/Halon extinguisher on open flames, then apply copious water to cool cells',
      'Discharge a Class D combustible-metal extinguisher on the pack and avoid applying water to the cells',
    ],
    correctIndex: 1,
    explanation: 'Under FAA SAFO 09013 and AC 120-80A, Class D extinguishers are for combustible metals (lithium-metal) and are INEFFECTIVE on Li-ion/LiPo fires. Evacuate people upwind of toxic fumes, knock down open flames with Class ABC/Halon, and apply copious water (or non-alcoholic liquid) to cool cells and prevent thermal runaway propagation.',
  },

  // ==================== DOMAIN 6: NIGHT OPS, REMOTE ID & OPS OVER PEOPLE (12 Qs: 3 free, 9 pro) ====================
  {
    id: 'q85',
    topic: 'night-operations-remote-id',
    tier: 'free',
    cfrRef: '14 CFR §107.29',
    question: 'To operate a small UAS legally at night under Part 107 without a waiver, what lighting must be mounted on the aircraft?',
    options: [
      'A downward white LED landing spotlight illuminating the takeoff and landing pad',
      'Red and green wingtip navigation lights visible for at least 1 statute mile',
      'Anti-collision strobe visible >= 3 SM with collision-avoidance flash',
    ],
    correctIndex: 2,
    explanation: '§107.29 requires anti-collision lighting visible for at least 3 statute miles with an appropriate flash rate, plus current night training on your Part 107 certificate or recurrent course.',
  },
  {
    id: 'q86',
    topic: 'night-operations-remote-id',
    tier: 'free',
    cfrRef: '14 CFR §107.110',
    question: 'What are the two mandatory hardware requirements for Category 1 Operations Over People without an FAA Declaration of Compliance?',
    options: [
      'Weight <= 1.0 pound AND an FAA-approved automatic ballistic parachute system',
      'Weight <= 0.55 lbs AND an active 3 SM anti-collision strobe visible at night',
      'Weight <= 0.55 lbs (250g) AND no exposed skin-lacerating blades',
    ],
    correctIndex: 2,
    explanation: 'Category 1 (§107.110) requires takeoff weight <= 0.55 lbs (250g including prop guards and battery) AND zero exposed rotating parts capable of lacerating human skin.',
  },
  {
    id: 'q87',
    topic: 'night-operations-remote-id',
    tier: 'free',
    cfrRef: '14 CFR Part 89',
    question: 'Under 2026 FAA Remote ID rules, how can a commercial Part 107 pilot legally fly an older drone lacking built-in Standard Remote ID outside of a FRIA?',
    options: [
      'Fly strictly below 100 ft AGL over private property with landowner consent',
      'Attach a compliant Remote ID Broadcast Module and stay within VLOS',
      'Register the legacy drone under recreational TRUST instead of Part 107',
    ],
    correctIndex: 1,
    explanation: 'An add-on Remote ID Broadcast Module satisfies 14 CFR Part 89 compliance for legacy drones as long as the pilot keeps the aircraft strictly within Visual Line of Sight (VLOS).',
  },
  {
    id: 'q88',
    topic: 'night-operations-remote-id',
    tier: 'pro',
    cfrRef: '14 CFR §107.29',
    question: 'How is "Civil Twilight" officially defined in the contiguous United States under 14 CFR §107.29?',
    options: [
      '60 minutes before sunrise and 60 minutes after sunset',
      'From official sunset until full astronomical darkness',
      '30 minutes before sunrise and 30 minutes after sunset',
    ],
    correctIndex: 2,
    explanation: 'In CONUS, civil twilight spans 30 minutes before official sunrise and 30 minutes after official sunset (in Alaska, as defined in the Air Almanac). Anti-collision lighting visible for 3 SM is required during civil twilight and night.',
  },
  {
    id: 'q89',
    topic: 'night-operations-remote-id',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 17',
    question: 'Approximately how long does it take human eyes to fully adapt to night darkness, and which viewing technique counters the night blind spot at the center of your vision?',
    options: [
      '10 minutes; set controller screen brightness to 100% white to stay alert',
      '5 minutes; stare directly at the drone strobe to lock central cone cells onto it',
      '30 minutes; use off-center viewing (5°-10°) to engage peripheral rods',
    ],
    correctIndex: 2,
    explanation: 'Dark adaptation of retinal rods takes about 30 minutes. Because the central fovea contains cones (creating a night blind spot), scan 5°-10° off-center to spot aircraft and obstacles at night.',
  },
  {
    id: 'q90',
    topic: 'night-operations-remote-id',
    tier: 'pro',
    cfrRef: 'PHAK Ch. 17',
    question: 'What is "autokinesis," a visual illusion frequently tested on Part 107 night operations questions?',
    options: [
      'Mistaking bright stars on the horizon for oncoming airport runway lights',
      'A stationary light appearing to move when stared at intently in a dark sky',
      'Temporary blindness caused by a bright camera flash during takeoff',
    ],
    correctIndex: 1,
    explanation: 'Autokinesis happens when staring steadily at a single stationary light in darkness causes it to appear to drift. Prevent it by shifting gaze regularly and referencing ground landmarks.',
  },
  {
    id: 'q91',
    topic: 'night-operations-remote-id',
    tier: 'pro',
    cfrRef: '14 CFR §107.120',
    question: 'What is the maximum kinetic impact energy limit for a Category 2 small unmanned aircraft operating over people under §107.120?',
    options: [
      '<= 11 ft-lbs kinetic energy and zero exposed skin-lacerating parts',
      'No kinetic energy limit whenever takeoff weight stays under 5 pounds',
      'No more than 25 foot-pounds of kinetic energy upon direct impact',
    ],
    correctIndex: 0,
    explanation: 'Category 2 (§107.120) caps impact severity at <= 11 ft-lbs of kinetic energy, prohibits exposed skin-lacerating rotating parts, bans safety defects, and requires an FAA-accepted Means of Compliance and Declaration of Compliance.',
  },
  {
    id: 'q92',
    topic: 'night-operations-remote-id',
    tier: 'pro',
    cfrRef: '14 CFR §107.125',
    question: 'Unlike Category 2, where is a Category 3 aircraft (up to 25 ft-lbs impact energy) permitted to fly over people?',
    options: [
      'Closed/restricted sites with notice, or brief transit without sustained hover',
      'Over any public sidewalk whenever flight altitude stays above 200 ft AGL',
      'Sustained hovering flight directly over open-air concerts and street festivals',
    ],
    correctIndex: 0,
    explanation: 'Category 3 (§107.125) NEVER permits sustained flight over open-air assemblies. It is restricted to closed/restricted-access sites (where everyone is notified) or brief transit over non-participating individuals.',
  },
  {
    id: 'q93',
    topic: 'night-operations-remote-id',
    tier: 'pro',
    cfrRef: '14 CFR §107.140',
    question: 'What distinguishes a Category 4 unmanned aircraft from Categories 1, 2, and 3 for Operations Over People?',
    options: [
      'It weighs less than 0.55 pounds and carries dual 3 SM night strobes',
      'It holds a formal FAA Airworthiness Certificate issued under 14 CFR Part 21',
      'It operates exclusively inside an FAA-Recognized Identification Area (FRIA)',
    ],
    correctIndex: 1,
    explanation: 'Category 4 (§107.140) covers sUAS that have been issued an Airworthiness Certificate under 14 CFR Part 21 and are maintained and operated strictly per the approved flight manual.',
  },
  {
    id: 'q94',
    topic: 'night-operations-remote-id',
    tier: 'pro',
    cfrRef: '14 CFR §107.110 / §107.115',
    question: 'To conduct SUSTAINED flight over an open-air assembly of people (such as an outdoor festival) with a Category 1 or Category 2 drone, what extra rule applies?',
    options: [
      'The aircraft must also broadcast Standard Remote ID or an FAA-compliant Broadcast Module',
      'Sustained flight over open-air assemblies is never allowed for Category 1 or Category 2',
      'The RPIC must obtain written permission from every individual in the crowd',
    ],
    correctIndex: 0,
    explanation: 'Under Subpart D, sustained flight over an open-air assembly by Category 1, 2, or 4 drones is permitted ONLY if the aircraft complies with Part 89 Remote ID broadcasting requirements.',
  },
  {
    id: 'q95',
    topic: 'night-operations-remote-id',
    tier: 'pro',
    cfrRef: '14 CFR §89.110',
    question: 'If a Standard Remote ID drone fails its preflight Remote ID self-test before a commercial shoot outside a FRIA, what must the RPIC do?',
    options: [
      'Launch anyway and log the Remote ID fault in your maintenance sheet afterward',
      'Fly strictly below 200 ft AGL until the firmware reconnects in flight',
      'Do not launch; Standard Remote ID must broadcast from takeoff to shutdown',
    ],
    correctIndex: 2,
    explanation: 'Under 14 CFR Part 89, a Standard Remote ID aircraft must self-test before takeoff and cannot legally launch outside a FRIA if Remote ID broadcasting fails.',
  },
  {
    id: 'q96',
    topic: 'night-operations-remote-id',
    tier: 'pro',
    cfrRef: '14 CFR §107.29',
    question: 'While flying legally at night with a 3 SM anti-collision strobe, you notice the intense flash is blinding your own close-range landing sightline. May you reduce strobe intensity temporarily?',
    options: [
      'Yes, you may turn the strobe completely off whenever flying below 100 ft AGL',
      'No; strobe brightness may never be reduced under any circumstances at night',
      'Yes, the RPIC may reduce anti-collision light intensity if in the interest of safety',
    ],
    correctIndex: 2,
    explanation: '§107.29(b) explicitly authorizes the RPIC to reduce the intensity of the anti-collision lighting if he or she determines that doing so is in the interest of safety (for example, to preserve night vision during close landing).',
  },
];

export const COMPARISONS: ComparisonSpec[] = [
  {
    slug: 'chart107-vs-pilot-institute',
    title: 'Chart107 ($29) vs Pilot Institute ($159-$249): 2026 Part 107 Prep',
    metaTitle: 'Chart107 vs Pilot Institute: Part 107 Prep Cost (2026)',
    metaDesc: 'Compare Chart107 ($29 browser lab, live METAR/TAF decoder & 96 drills) vs Pilot Institute ($159-$249 full 15-hour video course) for passing FAA Part 107.',
    leftName: 'Chart107 ($29 Once)',
    rightName: 'Pilot Institute ($159+)',
    verdictBadge: 'Chart107 for Fast Drillers · Pilot Institute for Zero-Base Video',
    winnerSummary: 'Pick Chart107 ($29 one-time, free METAR/TAF + airspace + 24 drills) if you learn fastest by decoding live METARs, reading interactive sectional charts, and running full 60-question timed mocks in a weekend. Pick Pilot Institute ($159-$249) if you have zero aviation background and want 15+ hours of step-by-step video lectures plus a test-fee guarantee.',
    whoShouldSkip: 'Skip Chart107 as your only resource if you prefer structured video lectures over interactive practice drills and concise regulation sheets.',
    studioHref: '/#exam-lab',
    studioLabel: 'Try Free Interactive Exam & METAR Lab →',
    rows: [
      { criterion: 'Price (One-Time)', left: 'Free core tools + $29 Full Exam Pass', right: '$159-$249 video academy', winner: 'left' },
      { criterion: 'Interactive METAR/TAF & Airspace Lab', left: 'Built-in live parser + SVG airspace & CT-8080-2H figures', right: 'Video walkthroughs + static quizzes', winner: 'left' },
      { criterion: 'Full Step-by-Step Video Lectures', left: 'Concise text briefings + 4-page cram PDF', right: '15+ hours of HD instructor video', winner: 'right' },
      { criterion: 'Retake Fee Guarantee', left: '14-day refund guarantee on $29 Pass', right: 'Covers $175 FAA retake if you fail', winner: 'right' },
      { criterion: 'Signup Friction', left: 'Zero signup to start practicing now', right: 'Account + upfront payment required', winner: 'left' },
    ],
    faqs: [
      { q: 'Can I pass Part 107 without buying a $200 video course?', a: 'Yes. Many technical shooters pass in 5-10 hours using the free FAA Remote Pilot Study Guide (FAA-G-8082-22), interactive METAR/chart tools, and realistic 60-question timed practice exams.' },
      { q: 'Does the FAA charge a separate exam fee?', a: 'Yes. PSI testing centers charge $175 per attempt regardless of which study prep you use.' },
    ],
  },
  {
    slug: 'chart107-vs-drone-pilot-ground-school',
    title: 'Chart107 ($29) vs Drone Pilot Ground School ($299): ROI Breakdown',
    metaTitle: 'Chart107 vs Drone Pilot Ground School (2026 Comparison)',
    metaDesc: 'Save $270 or buy full instructor coaching? Honest side-by-side comparison of Chart107 vs Drone Pilot Ground School for 2026 FAA Part 107 prep.',
    leftName: 'Chart107 ($29 Pass)',
    rightName: 'Drone Pilot Ground School ($299)',
    verdictBadge: 'Chart107 Saves $270 · DPGS for Live Coaching',
    winnerSummary: 'Chart107 saves $270 upfront while giving instant browser access to live METAR/TAF decoding, Class B-G sectional chart drills, 96 ACS questions, and a printable 4-page exam-day cram sheet. Drone Pilot Ground School ($299) makes sense if your employer is reimbursing training or you want email instructor coaching.',
    whoShouldSkip: 'Skip $299 academies if you are paying out of pocket for a side-hustle real estate drone gig: $29 + the $175 PSI exam fee keeps your entire launch cost near $204.',
    studioHref: '/metar/',
    studioLabel: 'Test Live METAR & TAF Decoder Free →',
    rows: [
      { criterion: 'Total Prep Cost', left: '$29 one-time (free METAR/TAF & 24 drills)', right: '$299 one-time', winner: 'left' },
      { criterion: 'Live Interactive Tools', left: 'METAR/TAF parser + Airspace SVG + 4-Page Cram PDF', right: 'Practice tests + video modules', winner: 'left' },
      { criterion: '1-on-1 Instructor Email Support', left: 'Self-paced briefings & citations', right: 'Dedicated student support team', winner: 'right' },
      { criterion: 'Speed to Start Studying', left: 'Instant browser load, zero login', right: 'Checkout + LMS onboarding', winner: 'left' },
    ],
    faqs: [
      { q: 'Are the FAA exam questions identical regardless of prep provider?', a: 'Yes. Every candidate takes the same 60-question FAA UAG computer exam at a PSI testing center based on the FAA Airman Certification Standards (ACS).' },
    ],
  },
  {
    slug: 'part-107-vs-trust-recreational',
    title: 'FAA Part 107 vs TRUST Recreational Test: Which Do You Legally Need?',
    metaTitle: 'FAA Part 107 vs TRUST Certificate: Legal Rules (2026)',
    metaDesc: 'When is free TRUST enough vs when does the FAA require a Part 107 Remote Pilot Certificate? Real estate, YouTube monetization, and unpaid business rules.',
    leftName: 'FAA Part 107 (Commercial)',
    rightName: 'TRUST (Recreational)',
    verdictBadge: 'Any Business Intent = Part 107 Required',
    winnerSummary: 'TRUST is free and covers strictly hobby/recreational flights for pure personal enjoyment. The moment a flight furthers ANY business (even an unpaid favor for a realtor friend, roof check, or monetized YouTube channel), the FAA legally requires a Part 107 Remote Pilot Certificate.',
    whoShouldSkip: 'Skip Part 107 if you only ever fly on weekends for personal vacation memories and never share footage with a client, employer, or commercial channel.',
    studioHref: '/topics/regulations-14-cfr-107/',
    studioLabel: 'Review 14 CFR Part 107 Rules →',
    rows: [
      { criterion: 'Exam Cost & Format', left: '$175 PSI in-person proctored (60 Qs, 70% pass)', right: 'Free online, cannot fail', winner: 'right' },
      { criterion: 'Paid / Business / Real Estate Flights', left: '100% legal + commercial insurance eligible', right: 'Strictly illegal (civil fines up to $1,500+/flight)', winner: 'left' },
      { criterion: '400 ft Above Structures Rule', left: 'Allowed in Class G within 400 ft radius', right: 'Hard 400 ft AGL cap only', winner: 'left' },
      { criterion: 'Airspace Waivers & Night Ops', left: 'Full DroneZone waiver & Ops Over People access', right: 'LAANC recreational grids only', winner: 'left' },
    ],
    faqs: [
      { q: 'What if I shoot drone footage for my friend\'s real estate listing for free?', a: 'Still requires Part 107. The FAA judges flight intent ("in furtherance of a business"), not whether money changed hands.' },
    ],
  },
  {
    slug: 'laanc-vs-dronezone-waiver',
    title: 'LAANC Instant Approval vs FAA DroneZone: When to Use Each (2026)',
    metaTitle: 'LAANC vs FAA DroneZone: Airspace Approval Guide (2026)',
    metaDesc: 'Get near-instant controlled airspace clearance via LAANC vs manual FAA DroneZone waivers for zero-grids, altitudes above UASFM caps, and night/people waivers.',
    leftName: 'LAANC (Instant App)',
    rightName: 'FAA DroneZone (Manual)',
    verdictBadge: 'LAANC for <60s Approvals · DroneZone for 0-Grids & Waivers',
    winnerSummary: 'Always check LAANC first (Aloft Air Control, AutoPylot, OpenSky): non-zero grids approve automatically in under 60 seconds. Use FAA DroneZone only for zero-altitude grids, flights requesting higher than the published LAANC ceiling, airports not yet LAANC-enabled, or Part 107 operational waivers.',
    whoShouldSkip: 'Skip waiting 30 days on DroneZone for a routine 200 ft Class D job when LAANC clears it in 15 seconds on your phone.',
    studioHref: '/airspace/',
    studioLabel: 'Check Class B/C/D/E Airspace Rules →',
    rows: [
      { criterion: 'Approval Speed', left: 'Near-instant (<60 seconds)', right: 'Days to 90 calendar days', winner: 'left' },
      { criterion: '0-Foot Grid / Above-Ceiling Requests', left: 'Further Coordination only at select hubs', right: 'Supported nationwide via ATC review', winner: 'right' },
      { criterion: 'Operational Waivers (§107.205)', left: 'Not supported', right: 'Required (BVLOS, >400 ft, >100 mph)', winner: 'right' },
      { criterion: 'Cost to Pilot', left: 'Free (via FAA-approved USS apps)', right: 'Free (direct FAA portal)', winner: 'tie' },
    ],
    faqs: [
      { q: 'Does LAANC work for night flights in controlled airspace?', a: 'Yes. LAANC supports both daytime and nighttime automated approvals at participating airports.' },
    ],
  },
  {
    slug: 'class-e-surface-vs-700-agl',
    title: 'Class E Surface (Dashed Magenta) vs Class E 700 ft AGL (Faded Magenta)',
    metaTitle: 'Class E Surface vs 700 ft AGL: Part 107 Chart Trap',
    metaDesc: 'Solve the #1 FAA Part 107 sectional chart question: why dashed magenta requires ATC authorization while faded magenta stays uncontrolled Class G below 700 ft.',
    leftName: 'Dashed Magenta (Surface)',
    rightName: 'Faded Magenta (700 ft AGL)',
    verdictBadge: 'Dashed = Auth Required · Faded = Free Class G <700 ft',
    winnerSummary: 'This single visual distinction decides 4-6 questions on almost every Part 107 exam. Dashed magenta means Class E touches the surface (ATC authorization mandatory). Faded/shaded magenta vignette means Class E does not start until 700 ft AGL, so 0-400 ft AGL drone operations are in uncontrolled Class G.',
    whoShouldSkip: 'Skip guessing by airport size: small rural airports with instrument approaches often have dashed magenta Class E surface rings despite having no control tower.',
    studioHref: '/airspace/class-e-surface-airspace/',
    studioLabel: 'Inspect Class E Cross-Section Live →',
    rows: [
      { criterion: 'Chart Symbol', left: 'Crisp dashed magenta line', right: 'Wide soft-edged shaded magenta vignette', winner: 'tie' },
      { criterion: 'Airspace Floor', left: 'Surface (0 ft AGL)', right: '700 ft AGL (Class G underneath)', winner: 'right' },
      { criterion: 'LAANC / ATC Authorization', left: 'REQUIRED (§107.41)', right: 'NOT required below 700 ft AGL', winner: 'right' },
      { criterion: 'Why It Exists', left: 'Protects instrument approaches down to runway', right: 'Transitions IFR traffic climbing above 700 ft', winner: 'tie' },
    ],
    faqs: [
      { q: 'What if a dashed magenta extension sticks out of a dashed blue Class D ring?', a: 'Per official FAA policy, standalone Class E2 dashed magenta surface areas designated for an airport REQUIRE §107.41 ATC authorization, whereas Class E4 dashed magenta surface extensions attached to Class B/C/D do NOT require §107.41 authorization (unless a part-time Class D tower closes and reverts to Class E2).' },
    ],
  },
];

export const BRIEFINGS: BriefingSpec[] = [
  {
    slug: 'how-to-read-metar-for-part-107',
    title: 'How to Read a METAR & TAF in 60 Seconds for FAA Part 107',
    metaTitle: 'How to Read METAR & TAF for Part 107 Exam (2026)',
    metaDesc: 'Step-by-step FAA METAR & TAF decoding cheat sheet: station, Zulu time, true winds, 3 SM visibility check, BKN/OVC ceiling minus 500 ft math, and fog spread.',
    category: 'Weather & METAR',
    readMin: 6,
    tldr: 'Ignore the alphabet soup and scan 4 fields in order: (1) Visibility >= 3SM, (2) Lowest BKN/OVC/VV cloud height minus 500 ft = max legal altitude, (3) Wind gusts in knots, (4) Temp/Dewpoint spread <= 2C fog alert.',
    studioHref: '/metar/',
    studioLabel: 'Decode Any Live METAR or TAF →',
    recommendedPartners: ['pilotinstitute', 'sportys'],
    sections: [
      {
        heading: 'The 4-Field Part 107 METAR Scan',
        paragraphs: [
          'Every FAA Part 107 METAR question follows the exact same international block sequence: Station ID, Day/Time Zulu, Wind (True North + Knots), Visibility (Statute Miles), Weather Phenomena, Sky Condition (hundreds of feet AGL), Temp/Dewpoint (Celsius), and Altimeter (inHg).',
        ],
        formula: 'KJFK 141851Z 31015G24KT 6SM -RA BKN018 12/08 A2982  ->  Vis 6SM (OK) · Ceiling 1,800ft -> Max 400ft AGL',
        bullets: [
          'FEW and SCT clouds are NEVER official ceilings; only BKN, OVC, and VV set a ceiling.',
          'Always subtract 500 ft from the lowest ceiling (e.g., OVC007 = 700 - 500 = 200 ft AGL max).',
          'M before temperature (M04/M08) means minus (-4C / -8C), and M before visibility (M1/4SM) means less than 1/4 SM.',
        ],
      },
    ],
    whoShouldSkip: 'Skip memorizing rare volcanic ash (VA) or sea-level pressure SLP remarks: 95% of Part 107 weather items test visibility, ceiling clearance, winds, TAF FM/TEMPO blocks, and fog spread.',
    faqs: [
      { q: 'What does P6SM mean in a TAF?', a: 'Plus 6 statute miles (visibility greater than 6 SM), easily clearing the 3 SM Part 107 requirement.' },
    ],
  },
  {
    slug: 'part-107-sectional-chart-symbols-cheat-sheet',
    title: 'FAA Part 107 Sectional Chart Symbols: The 12 Most Tested Markings',
    metaTitle: 'Part 107 Sectional Chart Symbols Cheat Sheet (2026)',
    metaDesc: 'Visual guide to the 12 highest-yield FAA sectional chart markings on CT-8080-2H: Class B/C/D/E rings, MSL/AGL tower heights, CTAF C-circle, and MOAs.',
    category: 'Sectional Charts',
    readMin: 6,
    tldr: 'Twelve chart markings account for over 90% of FAA Part 107 chart questions: the 4 colored airspace rings, bold MSL vs parenthesized AGL tower heights, magenta "C" CTAF circle, star (*) part-time tower, and 4-digit VR/IR Military Training Routes.',
    studioHref: '/airspace/',
    studioLabel: 'Open Interactive Airspace Lab →',
    recommendedPartners: ['sportys', 'pilotinstitute'],
    sections: [
      {
        heading: 'Airport Data Block Decoding',
        paragraphs: [
          'Blue airport symbols have a control tower; magenta airport symbols are non-towered. Inside the text block beside the airport name, look for the small white "C" inside a solid magenta circle: that marks the Common Traffic Advisory Frequency (CTAF).',
        ],
        bullets: [
          'CT 118.3* : Control Tower 118.3 MHz with part-time hours (*).',
          '285 L 55 : Field elevation 285 ft MSL, Lighting (L), longest runway 5,500 ft.',
          'RP 27 : Non-standard Right-Hand traffic pattern for Runway 27.',
        ],
      },
    ],
    whoShouldSkip: 'Skip memorizing VOR radial navigation formulas unless transitioning to manned Private Pilot training; Part 107 focuses on airport blocks, airspace floors, and obstacles.',
    faqs: [
      { q: 'Do I get a paper legend during the real PSI Part 107 exam?', a: 'Yes. The PSI proctor hands you the official FAA Airman Knowledge Testing Supplement (CT-8080-2H), which includes the full sectional chart legend in the front pages.' },
    ],
  },
  {
    slug: 'part-107-exam-day-checklist-psi',
    title: '2026 FAA Part 107 Exam Day Checklist: IACRA, FTN & PSI Testing',
    metaTitle: 'FAA Part 107 Exam Day Checklist: FTN, PSI & IACRA (2026)',
    metaDesc: 'Exact step-by-step registration checklist for the 2026 FAA Part 107 UAG exam: getting your free IACRA FTN, booking PSI ($175), what to bring, and passing score.',
    category: 'Exam Strategy',
    readMin: 5,
    tldr: 'Create your free FAA Tracking Number (FTN) on IACRA first, book the UAG exam at PSI ($175), bring an unexpired government photo ID with signature and residential address, and score >= 70% (42/60) within 2 hours.',
    studioHref: '/pricing/',
    studioLabel: 'Get Printable 4-Page Cram PDF ($29) →',
    recommendedPartners: ['dronepilotgs', 'skywatch'],
    sections: [
      {
        heading: 'Before You Drive to the PSI Testing Center',
        paragraphs: [
          'More candidates get turned away at PSI for missing residential address on their ID or lacking an IACRA FTN than fail on regulations. Complete all 4 administrative steps at least 48 hours before test day.',
        ],
        bullets: [
          '1. Register free at iacra.faa.gov to receive your permanent FAA Tracking Number (FTN).',
          '2. Schedule the "Unmanned Aircraft General - Small (UAG)" exam at faa.psiexams.com ($175).',
          '3. Bring valid US Driver License or Passport (if Passport lacks street address, bring a printed utility bill or lease).',
          '4. After passing (>= 70%), wait 48 hours, log into IACRA to apply for your temporary certificate, and print it immediately.',
        ],
      },
    ],
    whoShouldSkip: 'Skip bringing your own smartphone, smartwatch, or notes into the exam room: PSI provides scratch paper, pencil, basic calculator, magnifying glass, and the CT-8080-2H chart book.',
    faqs: [
      { q: 'How long do I wait if I fail the Part 107 exam?', a: '14 calendar days, and you must pay the $175 PSI fee again: which is why drilling weak topics to >= 85% before exam day saves real money.' },
    ],
  },
  {
    slug: 'part-107-density-altitude-and-load-factor',
    title: 'Density Altitude & Load Factor: The Only 2 Physics Traps on Part 107',
    metaTitle: 'Part 107 Density Altitude & Load Factor Guide (2026)',
    metaDesc: 'Master both high-yield Part 107 physics topics in 5 minutes: 60-degree bank = 2.0G load factor and High/Hot/Humid density altitude effects on rotors.',
    category: 'Performance',
    readMin: 5,
    tldr: 'Memorize two core rules: (1) A level 60-degree banked turn doubles load factor to 2.0G and raises stall speed by 41%; (2) High elevation, high heat, high humidity, and low pressure create high density altitude (thin air = reduced lift and shorter battery time).',
    studioHref: '/topics/loading-performance-cg/',
    studioLabel: 'Open Load Factor & Density Alt Calculator →',
    recommendedPartners: ['bhdrones', 'pilotinstitute'],
    sections: [
      {
        heading: 'Bank Angle vs Load Factor Reference',
        paragraphs: [
          'In level flight, load factor rises slowly up to 30 degrees (1.15G) and then climbs steeply past 45 degrees (1.41G) to 2.00G at 60 degrees and 3.86G at 75 degrees.',
        ],
        formula: 'Load Factor (G) = 1 / cos(Bank Angle)   |   Stall Speed Multiplier = sqrt(Load Factor)',
      },
    ],
    whoShouldSkip: 'Skip computing exact pressure-altitude interpolations by hand unless the question supplies an FAA Koch Chart in the supplement.',
    faqs: [
      { q: 'Does humid air increase or decrease density altitude?', a: 'Water vapor is lighter than nitrogen and oxygen molecules, so high humidity makes air LESS dense: increasing density altitude and reducing lift.' },
    ],
  },
  {
    slug: 'part-107-remote-id-and-night-flight-rules',
    title: '2026 FAA Remote ID & Night Operations Compliance for Commercial Pilots',
    metaTitle: 'FAA Remote ID & Night Flight Part 107 Rules (2026)',
    metaDesc: 'Complete 2026 checklist for legal Part 107 night flights (3 SM anti-collision strobe) and Part 89 Remote ID compliance (Standard, Broadcast Module, FRIA).',
    category: '2026 Rules',
    readMin: 5,
    tldr: 'Every commercial Part 107 aircraft registered with the FAA MUST broadcast Remote ID in 2026 (unless inside an approved FRIA), and night flights require a 3-statute-mile anti-collision strobe plus current night training.',
    studioHref: '/topics/night-operations-remote-id/',
    studioLabel: 'Practice Night & Remote ID Scenarios →',
    recommendedPartners: ['bhdrones', 'skywatch'],
    sections: [
      {
        heading: '3 Legal Ways to Satisfy Remote ID',
        paragraphs: [
          'Modern drones like the DJI Mini 4 Pro, Air 3S, and Mavic 3 series ship with built-in Standard Remote ID enabled automatically once registered under Part 107 ($5 per aircraft at FAADroneZone).',
        ],
        bullets: [
          '1. Standard Remote ID Drone: built-in broadcast from takeoff to shutdown (most post-2023 drones).',
          '2. Broadcast Module: $40-$99 strap-on transmitter for legacy drones (strictly VLOS only).',
          '3. FRIA (FAA-Recognized Identification Area): designated club fields where non-RID drones may still fly.',
        ],
      },
    ],
    whoShouldSkip: 'Skip assuming sub-250g drones are exempt from Remote ID under Part 107: ALL Part 107 commercial drones must be individually registered regardless of weight, triggering Remote ID.',
    faqs: [
      { q: 'Does a 249g DJI Mini 4 Pro need FAA registration and Remote ID for commercial Part 107 jobs?', a: 'Yes. The 250g registration exemption applies ONLY to recreational TRUST flights. Any Part 107 commercial drone must be registered ($5) and broadcast Remote ID.' },
    ],
  },
  {
    slug: 'commercial-drone-insurance-and-first-clients',
    title: 'After You Pass Part 107: Commercial Drone Insurance & COI Checklist',
    metaTitle: 'Commercial Drone Insurance & COI Guide After Part 107',
    metaDesc: 'How new Part 107 pilots get $1M-$5M Certificate of Insurance (COI) coverage on demand via SkyWatch.AI before bidding real estate and construction jobs.',
    category: 'Commercial Ops',
    readMin: 5,
    tldr: 'Passing Part 107 opens the door, but commercial real estate brokerages and general contractors require a $1M general liability Certificate of Insurance (COI) naming them as Additional Insured before letting you launch.',
    studioHref: '/#exam-lab',
    studioLabel: 'Finish Your Part 107 Prep Now →',
    recommendedPartners: ['skywatch', 'bhdrones'],
    sections: [
      {
        heading: 'Hourly On-Demand vs Annual Drone Liability Policies',
        paragraphs: [
          'When you are booking 1-4 paid shoots per month, paying $10-$18 per flight hour via on-demand aviation insurance (like SkyWatch.AI) keeps overhead near zero while still generating an instant PDF Certificate of Insurance for your client.',
          'Once you pass 6-8 commercial jobs per month, switching to an annual policy ($550-$750/yr) saves money and lets you add hull damage protection for expensive $2,000+ airframes and thermal payloads.',
        ],
      },
    ],
    whoShouldSkip: 'Skip relying on personal homeowners or renters insurance for paid drone work: standard personal policies strictly exclude aviation and commercial business liability.',
    faqs: [
      { q: 'Does the FAA legally require drone liability insurance?', a: 'No federal FAA law mandates liability insurance, yet 90%+ of commercial construction, roof, and real estate clients require a $1M COI in their vendor contract.' },
    ],
  },
];

export function getTopicBySlug(slug: string): TopicSpec | undefined {
  return TOPICS.find((t) => t.slug === slug);
}
export function getAirspaceBySlug(slug: string): AirspaceClassSpec | undefined {
  return AIRSPACE_CLASSES.find((a) => a.slug === slug);
}
export function getComparisonBySlug(slug: string): ComparisonSpec | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}
export function getBriefingBySlug(slug: string): BriefingSpec | undefined {
  return BRIEFINGS.find((b) => b.slug === slug);
}
