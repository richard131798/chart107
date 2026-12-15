import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import {
  AIRSPACE_CLASSES,
  BRIEFINGS,
  COMPARISONS,
  QUESTIONS,
  TOPICS,
  decodeMetar,
  decodeTaf,
  isTafString,
  type TopicSlug,
} from '../data/part107';

/**
 * Per-site read-only MCP tools exposed via:
 *   - POST /mcp (Streamable HTTP JSON-RPC 2.0)
 *   - GET  /mcp/server-card (SEP-2127 Server Card)
 *   - GET  /.well-known/ai-catalog.json (ARD 1.0)
 *   - Browser WebMCP (document.modelContext / navigator.modelContext)
 *
 * Strictly read-only, zero D1 writes, zero checkout or write actions.
 * All regulations, airspace classes, comparisons, and METAR decoding import from src/data/part107.ts (SSOT).
 */
export const SITE_MCP_QUERIES: string[] = [
  'Decode an FAA METAR weather report and check whether a commercial Part 107 drone flight is legal under 14 CFR 107.51',
  'Look up FAA sectional chart airspace classes (Class B, C, D, E surface vs 700 ft AGL, and Class G) with LAANC authorization requirements',
  'List all 6 FAA Part 107 Airman Certification Standards (ACS) exam topics with official weights and key regulations',
  'Fetch free FAA Part 107 practice exam questions with 14 CFR citations and answer explanations',
  'Compare FAA Part 107 prep options, TRUST vs Part 107 rules, LAANC vs DroneZone, and Class E chart traps',
  'Evaluate visibility in statute miles and cloud ceiling height in feet AGL against 14 CFR 107.51 VFR weather minimums',
];

type FlightCategory = 'VFR' | 'MVFR' | 'IFR' | 'LIFR';

function classifyFlightCategory(visibilitySm: number, ceilingFtAgl: number | null): FlightCategory {
  if (visibilitySm < 1 || (ceilingFtAgl !== null && ceilingFtAgl < 500)) return 'LIFR';
  if (visibilitySm < 3 || (ceilingFtAgl !== null && ceilingFtAgl < 1000)) return 'IFR';
  if (visibilitySm <= 5 || (ceilingFtAgl !== null && ceilingFtAgl <= 3000)) return 'MVFR';
  return 'VFR';
}

function normalizeAirspaceCode(raw: unknown): 'B' | 'C' | 'D' | 'E' | 'G' | null {
  const cleaned = String(raw || '')
    .trim()
    .toUpperCase()
    .replace(/^CLASS[\s_-]*/, '');
  const first = cleaned.charAt(0);
  if (first === 'B' || first === 'C' || first === 'D' || first === 'E' || first === 'G') {
    return first;
  }
  return null;
}

const VALID_TOPIC_SLUGS: TopicSlug[] = [
  'regulations-14-cfr-107',
  'airspace-sectional-charts',
  'aviation-weather-metar-taf',
  'loading-performance-cg',
  'airport-operations-radio',
  'night-operations-remote-id',
];

function resolveTopicSlug(raw: unknown): TopicSlug | null {
  const val = String(raw || '').trim().toLowerCase();
  if (!val) return null;
  if (VALID_TOPIC_SLUGS.includes(val as TopicSlug)) return val as TopicSlug;
  if (val.includes('reg') || val.includes('107') || val.includes('waiver')) return 'regulations-14-cfr-107';
  if (val.includes('airspace') || val.includes('chart') || val.includes('sectional')) return 'airspace-sectional-charts';
  if (val.includes('weather') || val.includes('metar') || val.includes('taf')) return 'aviation-weather-metar-taf';
  if (val.includes('load') || val.includes('perf') || val.includes('cg') || val.includes('density')) return 'loading-performance-cg';
  if (val.includes('airport') || val.includes('radio') || val.includes('ctaf') || val.includes('runway')) return 'airport-operations-radio';
  if (val.includes('night') || val.includes('remote') || val.includes('people')) return 'night-operations-remote-id';
  return null;
}

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'decode_metar',
    title: 'Decode FAA METAR & Check Part 107 VFR Legality',
    description:
      'Parse a raw US aviation METAR string and return structured station, Zulu time, wind direction/speed/gusts, visibility (SM), official ceiling (BKN/OVC/VV), temperature/dewpoint spread, FAA flight category (VFR/MVFR/IFR/LIFR), and 14 CFR 107.51 legal drone altitude verdict. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        raw: {
          type: 'string',
          description:
            'Raw METAR weather string, e.g. "KJFK 141851Z 31015G24KT 6SM -RA BKN018 OVC035 12/08 A2982 RMK AO2".',
        },
      },
      required: ['raw'],
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const input = String(args?.raw || '').trim();
      const decoded = decodeMetar(input);
      const taf = isTafString(input) ? decodeTaf(input) : null;

      return {
        raw: decoded.raw,
        reportType: decoded.reportType,
        station: decoded.station,
        timeZulu: decoded.timeZulu,
        flightCategory: decoded.flightCategory,
        legalStatus: decoded.legalStatus,
        part107Legal: decoded.part107Legal,
        maxLegalDroneFtAgl: decoded.maxLegalDroneFtAgl,
        verdictTitle: decoded.verdictTitle,
        verdictReasons: decoded.verdictReasons,
        wind: {
          direction: decoded.windDir,
          speedKt: decoded.windSpeedKt,
          gustKt: decoded.windGustKt,
        },
        visibilitySm: decoded.visibilitySm,
        visibilityDisplay: decoded.visibilityDisplay,
        weatherPhenomena: decoded.weatherPhenomena,
        clouds: decoded.clouds,
        lowestCeilingFtAgl: decoded.lowestCeilingFt,
        temperature: {
          tempC: decoded.tempC,
          dewpointC: decoded.dewpointC,
          spreadC: decoded.spreadC,
          fogAlert: decoded.spreadC !== null && decoded.spreadC <= 2,
        },
        altimeterInHg: decoded.altimeterInHg,
        tafPeriods: taf ? taf.periods : null,
        citations: ['14 CFR 107.51(c)', '14 CFR 107.51(d)', 'FAA AC 00-45'],
        links: {
          liveMetarLab: `${SITE.url}/?mode=metar`,
          metarReferencePage: `${SITE.url}/metar/`,
        },
      };
    },
  },
  {
    name: 'lookup_airspace_class',
    title: 'Lookup FAA Sectional Airspace Class (B, C, D, E, G)',
    description:
      'Return FAA VFR sectional chart identification markings, floor/ceiling geometry, LAANC authorization rules, Part 107 operating rules, walk-away guidance, and FAQs for Class B, C, D, E, or G airspace. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        code: {
          type: 'string',
          enum: ['B', 'C', 'D', 'E', 'G'],
          description: 'Airspace class letter: B, C, D, E, or G.',
        },
      },
      required: ['code'],
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const code = normalizeAirspaceCode(args?.code);
      if (code) {
        const spec = AIRSPACE_CLASSES.find((a) => a.code === code);
        if (spec) {
          return {
            found: true,
            airspace: {
              code: spec.code,
              slug: spec.slug,
              name: spec.name,
              chartColor: spec.chartColor,
              chartLineStyle: spec.chartLineStyle,
              typicalFloor: spec.typicalFloor,
              typicalCeiling: spec.typicalCeiling,
              laancRequired: spec.laancRequired,
              summary: spec.uniqueIntro,
              identificationTips: spec.identificationTips,
              part107Rules: spec.part107Rules,
              whoShouldSkip: spec.whoShouldSkip,
              faqs: spec.faqs,
            },
            links: {
              detailPage: `${SITE.url}/airspace/${spec.slug}/`,
              airspaceLab: `${SITE.url}/?mode=airspace`,
            },
          };
        }
      }

      return {
        found: false,
        message: 'Specify one of B, C, D, E, or G. Returning overview of all 5 Part 107 airspace classes.',
        classes: AIRSPACE_CLASSES.map((a) => ({
          code: a.code,
          name: a.name,
          chartLineStyle: a.chartLineStyle,
          typicalFloor: a.typicalFloor,
          laancRequired: a.laancRequired,
          url: `${SITE.url}/airspace/${a.slug}/`,
        })),
        airspaceHubUrl: `${SITE.url}/airspace/`,
      };
    },
  },
  {
    name: 'list_part107_topics',
    title: 'List All 6 FAA Part 107 ACS Exam Topics & Weights',
    description:
      'Return all 6 FAA Part 107 Unmanned Aircraft General (UAG) Airman Certification Standards topics with official exam percentage weights, numeric regulatory thresholds, 14 CFR citations, and study links. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: () => {
      return {
        examOverview: {
          examCode: 'FAA UAG (Unmanned Aircraft General - Small)',
          questionCount: 60,
          passingScorePct: 70,
          passingQuestionsMin: 42,
          timeLimitMinutes: 120,
          psiFeeUsd: 175,
        },
        totalTopics: TOPICS.length,
        topics: TOPICS.map((t) => ({
          slug: t.slug,
          name: t.name,
          shortName: t.shortName,
          examWeight: t.examWeight,
          intro: t.uniqueIntro,
          keyRules: t.keyRules,
          whoShouldSkip: t.whoShouldSkip,
          url: `${SITE.url}/topics/${t.slug}/`,
        })),
        links: {
          topicsHub: `${SITE.url}/topics/`,
          freeDrillLab: `${SITE.url}/?mode=drill`,
          briefingsHub: `${SITE.url}/briefings/`,
          totalBriefings: BRIEFINGS.length,
        },
      };
    },
  },
  {
    name: 'get_practice_questions',
    title: 'Get Free FAA Part 107 Practice Questions with CFR Citations',
    description:
      'Return up to 5 free FAA Part 107 multiple-choice practice questions, optionally filtered by ACS topic slug, including 14 CFR/AIM/PHAK citations, sample METARs when applicable, correct answer, and explanation. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        topic: {
          type: 'string',
          enum: [
            'regulations-14-cfr-107',
            'airspace-sectional-charts',
            'aviation-weather-metar-taf',
            'loading-performance-cg',
            'airport-operations-radio',
            'night-operations-remote-id',
          ],
          description: 'Optional ACS topic slug filter.',
        },
        limit: {
          type: 'number',
          description: 'Maximum number of free questions to return (1 to 5, default 5).',
        },
      },
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const topicFilter = resolveTopicSlug(args?.topic);
      const rawLimit = Number(args?.limit);
      const limit = Number.isFinite(rawLimit) && rawLimit >= 1 ? Math.min(5, Math.floor(rawLimit)) : 5;

      const freePool = QUESTIONS.filter((q) => q.tier === 'free');
      const filtered = topicFilter ? freePool.filter((q) => q.topic === topicFilter) : freePool;
      const selected = filtered.slice(0, limit);

      return {
        topicFilter,
        returnedCount: selected.length,
        totalFreeAvailableForFilter: filtered.length,
        questions: selected.map((q) => ({
          id: q.id,
          topic: q.topic,
          cfrRef: q.cfrRef,
          metarSample: q.metarSample || null,
          question: q.question,
          options: q.options,
          correctIndex: q.correctIndex,
          correctAnswer: q.options[q.correctIndex],
          explanation: q.explanation,
        })),
        links: {
          interactiveDrillLab: `${SITE.url}/?mode=drill`,
          fullExamPassInfo: `${SITE.url}/pricing/`,
        },
      };
    },
  },
  {
    name: 'compare_prep_courses',
    title: 'Compare FAA Part 107 Prep Courses, TRUST, LAANC & Chart Rules',
    description:
      'Return winner-first comparisons from Chart107 covering Part 107 prep courses (Chart107 vs Pilot Institute, Chart107 vs Drone Pilot Ground School), Part 107 vs TRUST, LAANC vs FAA DroneZone, and Class E surface vs 700 ft AGL. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: {
          type: 'string',
          description:
            'Optional comparison slug (e.g. "chart107-vs-pilot-institute", "chart107-vs-drone-pilot-ground-school", "part-107-vs-trust-recreational", "laanc-vs-dronezone-waiver", "class-e-surface-vs-700-agl"). Omit to list all 5.',
        },
      },
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const slug = String(args?.slug || '').trim().toLowerCase();
      if (slug) {
        const match = COMPARISONS.find(
          (c) => c.slug === slug || c.title.toLowerCase().includes(slug)
        );
        if (match) {
          return {
            found: true,
            comparison: {
              slug: match.slug,
              title: match.title,
              leftName: match.leftName,
              rightName: match.rightName,
              verdictBadge: match.verdictBadge,
              winnerSummary: match.winnerSummary,
              whoShouldSkip: match.whoShouldSkip,
              rows: match.rows,
              faqs: match.faqs,
              url: `${SITE.url}/compare/${match.slug}/`,
            },
          };
        }
      }

      return {
        totalCount: COMPARISONS.length,
        comparisons: COMPARISONS.map((c) => ({
          slug: c.slug,
          title: c.title,
          leftName: c.leftName,
          rightName: c.rightName,
          verdictBadge: c.verdictBadge,
          winnerSummary: c.winnerSummary,
          whoShouldSkip: c.whoShouldSkip,
          url: `${SITE.url}/compare/${c.slug}/`,
        })),
        compareHubUrl: `${SITE.url}/compare/`,
      };
    },
  },
  {
    name: 'check_vfr_weather_minimums',
    title: 'Check 14 CFR 107.51 VFR Weather Minimums for Small UAS',
    description:
      'Evaluate reported flight visibility in statute miles (SM) and optional cloud ceiling height in feet AGL against 14 CFR 107.51 minimums (>= 3 SM visibility and >= 500 ft below cloud base), returning legality, max legal AGL altitude (capped at 400 ft AGL), and FAA flight category. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        visibilitySm: {
          type: 'number',
          description: 'Reported flight visibility in statute miles (e.g. 5 or 2.5).',
        },
        ceilingFtAgl: {
          type: 'number',
          description:
            'Optional lowest BKN/OVC/VV cloud ceiling in feet AGL (e.g. 800 or 1800). Omit if skies are clear or only FEW/SCT layers exist.',
        },
      },
      required: ['visibilitySm'],
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const rawVis = Number(args?.visibilitySm);
      const visibilitySm = Number.isFinite(rawVis) && rawVis >= 0 ? Math.round(rawVis * 100) / 100 : 0;

      const hasCeiling = args?.ceilingFtAgl !== undefined && args?.ceilingFtAgl !== null && args?.ceilingFtAgl !== '';
      const rawCeil = hasCeiling ? Number(args?.ceilingFtAgl) : null;
      const ceilingFtAgl = rawCeil !== null && Number.isFinite(rawCeil) && rawCeil >= 0 ? Math.round(rawCeil) : null;

      const reasons: string[] = [];
      let visibilityPasses = visibilitySm >= 3;
      if (visibilityPasses) {
        reasons.push(`Visibility ${visibilitySm} SM meets the 14 CFR 107.51(c) 3 statute mile minimum.`);
      } else {
        reasons.push(`Visibility ${visibilitySm} SM is below the mandatory 14 CFR 107.51(c) minimum of 3 statute miles.`);
      }

      let ceilingPasses = true;
      let maxLegalDroneFtAgl = 400;
      if (ceilingFtAgl !== null) {
        const belowCloudCap = ceilingFtAgl - 500;
        if (belowCloudCap <= 0) {
          ceilingPasses = false;
          maxLegalDroneFtAgl = 0;
          reasons.push(
            `Cloud ceiling at ${ceilingFtAgl} ft AGL leaves 0 ft below the mandatory 500 ft vertical cloud clearance (14 CFR 107.51(d)).`
          );
        } else if (belowCloudCap < 400) {
          maxLegalDroneFtAgl = belowCloudCap;
          reasons.push(
            `Cloud ceiling at ${ceilingFtAgl} ft AGL caps legal flight at ${belowCloudCap} ft AGL (500 ft below cloud base per 14 CFR 107.51(d)).`
          );
        } else {
          reasons.push(
            `Cloud ceiling at ${ceilingFtAgl} ft AGL permits full 400 ft AGL operations with >= 500 ft cloud clearance.`
          );
        }
      } else {
        reasons.push('No BKN/OVC/VV ceiling reported; standard 400 ft AGL cap applies (still keep 2,000 ft horizontally from any clouds).');
      }

      const part107Legal = visibilityPasses && ceilingPasses;
      if (!part107Legal) maxLegalDroneFtAgl = 0;

      const flightCategory = classifyFlightCategory(visibilitySm, ceilingFtAgl);

      return {
        inputs: {
          visibilitySm,
          ceilingFtAgl,
        },
        part107Legal,
        flightCategory,
        maxLegalDroneFtAgl,
        horizontalCloudClearanceFt: 2000,
        verticalCloudClearanceFt: 500,
        minVisibilitySm: 3,
        verdict: part107Legal
          ? `LEGAL PART 107 VFR: MAX ${maxLegalDroneFtAgl} FT AGL`
          : 'NO-GO: ILLEGAL UNDER 14 CFR 107.51',
        reasons,
        citations: ['14 CFR 107.51(b)', '14 CFR 107.51(c)', '14 CFR 107.51(d)'],
        links: {
          liveMetarLab: `${SITE.url}/?mode=metar`,
          metarGuide: `${SITE.url}/briefings/how-to-read-metar-for-part-107/`,
        },
      };
    },
  },
];
