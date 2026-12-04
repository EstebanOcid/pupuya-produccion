/**
 * Pupuya — Control de Producción · Aperitivo de Huesillo
 * Proceso dividido en dos etapas reales:
 *  - Huesillos: 250 g por litro bruto antes de mermas (12,50 kg p/ 34 L finales)
 *  - Etapa 1: Maceración Hidroalcohólica (40° GL) (-16% absorción) -> 1er 50%
 *  - Etapa 2: Cocción de los mismos huesillos + azúcar (-50% agua inicial) -> 2do 50%
 *  - Ensamblaje 50/50 a 20° GL -> Filtración final -> Litros finales netos.
 *  - Exportación nativa a PDF vectorial A4 (con logo Pupuya), Impresión y Sincronización Google Sheets.
 */

const PUPUYA_PDF_LOGO_OPS = "2245 4190 m 1798 4109 1254 3856 871 3550 c 364 3146 70 2654 191 2412 c 246 2302 354 2264 508 2301 c 570 2316 584 2330 537 2330 c 486 2330 404 2373 380 2413 c 231 2656 873 3436 1548 3833 c 1917 4051 2292 4157 2597 4130 c 3181 4078 3059 3570 2295 2866 c 2050 2641 1684 2357 1483 2237 c 1476 2233 1484 2260 1499 2297 c 1823 3066 2107 3598 2240 3686 c 2276 3710 2285 3712 2315 3703 c 2358 3689 2358 3695 2319 3743 c 2245 3833 2117 3857 2039 3798 c 1857 3659 1481 2921 1235 2222 c 1177 2059 l 1111 2029 l 1018 1986 902 1948 877 1952 c 807 1962 889 2135 1045 2308 c 1098 2366 1114 2401 1073 2369 c 904 2238 775 2075 755 1969 c 733 1850 875 1802 1097 1855 c 1118 1860 l 1100 1799 l 1082 1742 1060 1646 1028 1490 c 1005 1377 1010 1153 1037 1103 c 1075 1033 1135 1003 1194 1026 c 1214 1034 1215 1050 1195 1050 c 1146 1050 1136 1194 1175 1365 c 1198 1466 1336 1896 1360 1941 c 1366 1951 1407 1978 1451 2000 c 1569 2060 1736 2160 1901 2272 c 2566 2718 3013 3205 3105 3582 c 3129 3678 3122 3843 3090 3924 c 3044 4043 2900 4147 2730 4185 c 2610 4212 2379 4214 2245 4190 c h 5957 3253 m 5934 3228 5907 3176 5886 3116 c 5880 3100 5876 3101 5840 3133 c 5767 3199 5720 3213 5657 3186 c 5539 3136 5388 2921 5302 2680 c 5147 2249 5000 2008 4921 2057 c 4860 2095 4934 2389 5091 2735 c 5165 2899 5168 2934 5111 2991 c 5067 3036 5053 3038 5016 3009 c 4967 2971 4892 2782 4824 2527 c 4786 2384 4758 2307 4696 2179 c 4560 1898 4402 1840 4454 2091 c 4484 2234 4582 2506 4660 2660 c 4711 2762 4714 2814 4670 2864 c 4618 2923 4571 2919 4529 2851 c 4500 2803 4412 2547 4374 2401 c 4285 2058 4096 1752 4015 1820 c 3960 1866 4072 2268 4219 2554 c 4279 2671 4247 2780 4152 2780 c 4122 2780 4093 2755 4070 2710 c 4041 2655 3960 2416 3935 2314 c 3848 1956 3643 1621 3562 1702 c 3511 1753 3624 2150 3771 2442 c 3813 2524 3811 2585 3768 2627 c 3710 2681 3663 2673 3626 2602 c 3594 2539 3517 2317 3481 2181 c 3394 1858 3235 1570 3143 1570 c 3106 1570 3100 1582 3100 1658 c 3100 1762 3193 2049 3301 2279 c 3358 2400 3364 2452 3327 2495 c 3247 2589 3107 2470 2871 2108 c 2836 2054 2806 2010 2805 2010 c 2803 2010 2826 2070 2856 2143 c 2926 2316 2925 2386 2850 2422 c 2767 2462 2742 2420 2616 2025 c 2536 1777 2496 1671 2437 1557 c 2284 1261 2150 1253 2221 1545 c 2256 1690 2379 2014 2427 2087 c 2468 2149 2460 2232 2409 2274 c 2358 2317 2307 2303 2272 2235 c 2242 2174 2156 1922 2125 1804 c 2034 1448 1843 1141 1762 1222 c 1713 1271 1810 1625 1955 1922 c 2020 2055 2020 2103 1958 2155 c 1885 2217 1844 2173 1754 1935 c 1645 1649 1608 1339 1669 1217 c 1748 1056 1903 1132 2038 1399 c 2085 1492 l 2091 1439 l 2116 1217 2283 1192 2411 1391 c 2428 1418 2444 1439 2445 1438 c 2447 1436 2440 1403 2431 1365 c 2421 1326 2407 1264 2400 1227 c 2386 1160 2386 1160 2346 1149 c 2068 1075 1463 867 1160 743 c 843 612 861 622 904 602 c 969 573 928 400 810 209 c 771 145 780 147 902 229 c 1272 476 1745 723 2209 910 c 2353 968 l 2347 872 l 2335 680 2374 548 2454 507 c 2491 487 2540 490 2540 512 c 2540 518 2529 546 2515 574 c 2468 671 2462 754 2492 948 c 2505 1035 2484 1021 2730 1104 c 3080 1221 3498 1335 3855 1411 c 3955 1432 4042 1472 4109 1527 c 4132 1546 4014 1528 3650 1460 c 3424 1418 3028 1330 2771 1264 c 2653 1235 2555 1212 2553 1214 c 2548 1219 2574 1321 2612 1444 c 2663 1611 2753 1787 2893 1999 c 2966 2109 3089 2280 3095 2280 c 3097 2280 3090 2254 3079 2223 c 3017 2044 2996 1930 2996 1775 c 2995 1633 2996 1622 3020 1575 c 3103 1413 3255 1495 3401 1780 c 3434 1845 l 3442 1792 l 3482 1528 3678 1571 3837 1878 c 3888 1976 l 3894 1918 l 3903 1824 3953 1750 4016 1734 c 4090 1715 4203 1831 4306 2030 c 4334 2085 l 4341 2035 l 4358 1904 4435 1833 4520 1868 c 4564 1885 4644 1962 4677 2018 c 4691 2042 4704 2059 4706 2057 c 4713 2051 4645 1822 4610 1733 c 4580 1653 l 4477 1616 l 4350 1569 4167 1482 4106 1441 c 3939 1326 3809 1136 3810 1008 c 3811 850 3995 782 4170 875 c 4321 955 4473 1149 4620 1448 c 4695 1601 l 4745 1615 l 4772 1623 4887 1648 5000 1670 c 5247 1720 5298 1732 5415 1772 c 5666 1858 5867 2006 5905 2132 c 5935 2233 5915 2236 5819 2145 c 5740 2070 5558 1975 5357 1901 c 5198 1842 4740 1701 4740 1710 c 4740 1715 4753 1749 4769 1786 c 4785 1824 4808 1889 4820 1930 c 4846 2020 4843 2016 4872 1996 c 4955 1938 5064 2018 5179 2224 c 5227 2310 l 5233 2272 l 5246 2172 5315 2107 5384 2130 c 5448 2151 5571 2292 5682 2473 c 5715 2526 5743 2570 5743 2570 c 5744 2570 5744 2541 5742 2506 c 5733 2333 5816 2208 5919 2239 c 6018 2268 6159 2484 6254 2753 c 6283 2834 6283 2860 6252 2860 c 6231 2860 6229 2856 6165 2700 c 6104 2552 6089 2522 6023 2422 c 5935 2288 5850 2269 5850 2382 c 5850 2490 5985 2890 6083 3075 c 6123 3149 6117 3206 6064 3255 c 6028 3288 5990 3287 5957 3253 c h 5813 3053 m 5837 3036 5850 3021 5847 3011 c 5800 2849 5781 2802 5714 2677 c 5543 2362 5383 2157 5350 2210 c 5281 2319 5588 3000 5735 3066 c 5774 3083 5768 3084 5813 3053 c h 4523 1533 m 4509 1498 4405 1312 4367 1255 c 4192 994 3994 852 3916 930 c 3885 961 3888 1047 3922 1122 c 4003 1297 4136 1404 4410 1511 c 4518 1554 4532 1557 4523 1533 c h f";

const DEFAULT_CLOUD_URL = 'https://script.google.com/macros/s/AKfycbzvKsCRC83LVxtrgYMjDCyhB3E6UgRDOwX4hM30ZPcFDFY-P59aH6wTkNm9AfdKXSHk/exec';
const STORAGE_KEY_CLOUD = 'pupuya_cloud_config_v1';
const STORAGE_KEY_PENDING_SYNC = 'pupuya_pending_sync_v1';
const STORAGE_KEY_PENDING_DELETES = 'pupuya_pending_deletes_v1';
const STORAGE_KEY_BATCHES = 'pupuya_batches_v4';
const STORAGE_KEY_LEGACY_V3 = 'pupuya_batches_v3';
const STORAGE_KEY_LEGACY_V2 = 'pupuya_batches_v2';
const STORAGE_KEY_LEGACY_V1 = 'pupuya_batches_v1';
const STORAGE_KEY_PARAMS = 'pupuya_recipe_params_v4';

const memoryStore = {};
let storageAvailable = true;

const SafeStorage = {
  get(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      storageAvailable = false;
      return memoryStore[key] || null;
    }
  },
  set(key, value) {
    memoryStore[key] = value;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      storageAvailable = false;
    }
  }
};

const DEFAULT_RECIPE = {
  absMaceracionPct: 16,          // 16% absorbido por huesillos en Etapa 1
  lossCoccionPct: 50,            // 50% pérdida de agua en cocción (evaporación + absorción)
  lossFiltracionPct: 800 / 42,   // 8 L sobre 42 L = 19,047619% (42 L -> 34 L finales)
  huesillosPer25Hidro: 12.5,     // 12,50 kg huesillos por cada 25 L hidro / 50 L brutos (250 g/L bruto)
  alcoholPer25Hidro: 10.42,      // 10,42 L alcohol 96% por cada 25 L de mezcla inicial 40%
  azucarPer42PreFilt: 9.0        // 9,00 kg azúcar por cada 42 L de mezcla pre-filtración
};

let recipeParams = Object.assign({}, DEFAULT_RECIPE, SafeStorage.get(STORAGE_KEY_PARAMS) || {});
let batches = SafeStorage.get(STORAGE_KEY_BATCHES)
  || SafeStorage.get(STORAGE_KEY_LEGACY_V3)
  || SafeStorage.get(STORAGE_KEY_LEGACY_V2)
  || SafeStorage.get(STORAGE_KEY_LEGACY_V1)
  || [];
let cloudConfig = Object.assign({ scriptUrl: DEFAULT_CLOUD_URL, pin: '' }, SafeStorage.get(STORAGE_KEY_CLOUD) || {});
if (!cloudConfig.scriptUrl && DEFAULT_CLOUD_URL) cloudConfig.scriptUrl = DEFAULT_CLOUD_URL;
let pendingCloudSync = Boolean(SafeStorage.get(STORAGE_KEY_PENDING_SYNC));
let pendingDeleteIds = SafeStorage.get(STORAGE_KEY_PENDING_DELETES) || [];
let cloudSyncInProgress = false;
let lastCloudSyncTime = '';
let selectedMacerationDays = 28;
let currentTankFilter = 'todos';
let pendingDeleteId = null;

function fmtNum(num, decimals = 2) {
  if (num === null || num === undefined || Number.isNaN(Number(num))) return '—';
  const fixed = Number(num).toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return decimals > 0 ? `${formattedInt},${decPart}` : formattedInt;
}

function toInputDateStr(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function toInputTimeStr(date) {
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function parseLocalDateTime(dateStr, timeStr) {
  if (!dateStr) return new Date();
  const [y, m, d] = dateStr.split('-').map(Number);
  const [hh, mm] = (timeStr || '13:00').split(':').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, hh || 0, mm || 0, 0, 0);
}

/**
 * Suma exactamente N días calendario (28 = 4 semanas exactas, o 30 días)
 * conservando intactos hora y minutos de inicio.
 */
function addExactDaysPreservingClock(startDate, days = 28) {
  return new Date(
    startDate.getFullYear(),
    startDate.getMonth(),
    startDate.getDate() + Number(days),
    startDate.getHours(),
    startDate.getMinutes(),
    0,
    0
  );
}

function formatTime12h(date) {
  const h24 = date.getHours();
  const mins = String(date.getMinutes()).padStart(2, '0');
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 || 12;
  return `${h12}:${mins} ${suffix}`;
}

function formatTime24h(date) {
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')} hrs`;
}

function formatFullDateES(date) {
  const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return `${dias[date.getDay()]} ${date.getDate()} de ${meses[date.getMonth()]} de ${date.getFullYear()}`;
}

function formatShortDateES(date) {
  const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  return `${String(date.getDate()).padStart(2, '0')} ${meses[date.getMonth()]} ${date.getFullYear()}`;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function classifyPPM(ppm) {
  if (ppm === null || ppm === undefined || ppm === '' || Number.isNaN(Number(ppm))) {
    return { label: 'Sin lectura aún' };
  }
  const v = Number(ppm);
  if (v <= 50) return { label: `${v} PPM · Muy blanda` };
  if (v <= 150) return { label: `${v} PPM · Rango óptimo` };
  if (v <= 300) return { label: `${v} PPM · Dureza media` };
  return { label: `${v} PPM · Agua dura` };
}

/**
 * Calcula los volúmenes e insumos divididos entre Etapa 1 (Maceración 40%)
 * y Etapa 2 (Cocción de huesillos reutilizados + azúcar).
 */
function computeTwoStageRecipe(litrosFinales) {
  const filtYield = Math.max(0.1, (100 - recipeParams.lossFiltracionPct) / 100);
  const mezclaPreFiltL = litrosFinales / filtYield;
  const mermaFiltracionL = mezclaPreFiltL - litrosFinales;

  const mitadMezclaL = mezclaPreFiltL / 2.0;

  // Etapa 1: Maceración 40° GL + Huesillos (12,50 kg p/ 25 L hidro / 50 L brutos)
  const macYield = Math.max(0.1, (100 - recipeParams.absMaceracionPct) / 100);
  const maceradoNetoL = mitadMezclaL;
  const mezclaHidroInicialL = maceradoNetoL / macYield;
  const perdidaAbsorcionMacL = mezclaHidroInicialL - maceradoNetoL;

  const scale25 = mezclaHidroInicialL / 25.0;
  const alcoholL = recipeParams.alcoholPer25Hidro * scale25;
  const aguaEtapa1L = Math.max(0, mezclaHidroInicialL - alcoholL);
  const huesillosKg = recipeParams.huesillosPer25Hidro * scale25;

  // Etapa 2: Cocción (pierde 50% del agua inicial)
  const cookYield = Math.max(0.1, (100 - recipeParams.lossCoccionPct) / 100);
  const caldoFrioNetoL = mitadMezclaL;
  const aguaEtapa2L = caldoFrioNetoL / cookYield;
  const perdidaAguaCoccionL = aguaEtapa2L - caldoFrioNetoL;

  const scale42 = mezclaPreFiltL / 42.0;
  const azucarKg = recipeParams.azucarPer42PreFilt * scale42;

  const aguaTotalL = aguaEtapa1L + aguaEtapa2L;

  return {
    litrosFinales,
    mezclaPreFiltL,
    mermaFiltracionL,
    lossFiltracionPct: recipeParams.lossFiltracionPct,
    absMaceracionPct: recipeParams.absMaceracionPct,
    alcoholL,
    aguaEtapa1L,
    mezclaHidroInicialL,
    huesillosKg,
    perdidaAbsorcionMacL,
    maceradoNetoL,
    lossCoccionPct: recipeParams.lossCoccionPct,
    aguaEtapa2L,
    azucarKg,
    perdidaAguaCoccionL,
    caldoFrioNetoL,
    aguaTotalL,
    botellas750: litrosFinales / 0.75
  };
}

function normalizeBatchStages(b) {
  if (b.aguaEtapa1L !== undefined && b.aguaEtapa2L !== undefined) return b;
  const c = computeTwoStageRecipe(Number(b.litrosFinales) || 34);
  return Object.assign({}, b, {
    huesillosKg: b.huesillosKg !== undefined ? b.huesillosKg : c.huesillosKg,
    alcoholL: b.alcoholL !== undefined ? b.alcoholL : c.alcoholL,
    azucarKg: b.azucarKg !== undefined ? b.azucarKg : c.azucarKg,
    aguaEtapa1L: c.aguaEtapa1L,
    aguaEtapa2L: c.aguaEtapa2L,
    aguaTotalL: c.aguaTotalL,
    mezclaHidroInicialL: c.mezclaHidroInicialL,
    perdidaAbsorcionMacL: c.perdidaAbsorcionMacL,
    maceradoNetoL: c.maceradoNetoL,
    perdidaAguaCoccionL: c.perdidaAguaCoccionL,
    caldoFrioNetoL: c.caldoFrioNetoL,
    litrosPreFilt: c.mezclaPreFiltL,
    mermaFiltracionL: c.mermaFiltracionL,
    macerationDays: b.macerationDays || 28
  });
}

// ============================================================================
// GENERADOR NATIVO DE FICHA EN PDF 1.4 (VECTORIAL A4 CON LOGO PUPUYA)
// ============================================================================
function pdfEncodeWinAnsi(str) {
  const s = String(str ?? '');
  const bytes = [0x28];
  for (let i = 0; i < s.length; i++) {
    let c = s.charCodeAt(i);
    if (c === 0x2212 || c === 0x2013 || c === 0x2014) c = 0x2d;
    else if (c === 0x2192) { bytes.push(0x2d, 0x3e); continue; }
    else if (c === 0x2248) c = 0x7e;
    else if (c === 0x2022) c = 0x95;
    else if (c > 0xff) c = 0x3f;
    if (c === 0x28 || c === 0x29 || c === 0x5c) bytes.push(0x5c, c);
    else bytes.push(c);
  }
  bytes.push(0x29);
  return bytes;
}

function generateBatchPdfBytes(rawBatch) {
  const b = normalizeBatchStages(rawBatch);
  const start = parseLocalDateTime(b.startDate, b.startTime);
  const end = parseLocalDateTime(b.endDate, b.endTime);
  const now = new Date();
  const tankPad = String(b.tank).padStart(2, '0');
  const daysNum = b.macerationDays || 28;
  const daysLabel = daysNum === 30 ? '30 DÍAS EXACTOS' : '4 SEMANAS · 28D';
  const ppmInfo = classifyPPM(b.ppm);

  const streamBytes = [];
  function pushAscii(s) {
    for (let i = 0; i < s.length; i++) streamBytes.push(s.charCodeAt(i) & 0xff);
    streamBytes.push(0x0a);
  }
  function pushText(font, size, x, y, rgb, txt) {
    const pre = `BT /${font} ${size} Tf ${rgb[0]} ${rgb[1]} ${rgb[2]} rg 1 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)} Tm `;
    for (let i = 0; i < pre.length; i++) streamBytes.push(pre.charCodeAt(i));
    const enc = pdfEncodeWinAnsi(txt);
    for (let i = 0; i < enc.length; i++) streamBytes.push(enc[i]);
    const post = ' Tj ET\n';
    for (let i = 0; i < post.length; i++) streamBytes.push(post.charCodeAt(i));
  }
  function rectFillStroke(x, y, w, h, fillRgb, strokeRgb, lw = 0.8) {
    pushAscii(`${fillRgb[0]} ${fillRgb[1]} ${fillRgb[2]} rg ${strokeRgb[0]} ${strokeRgb[1]} ${strokeRgb[2]} RG ${lw} w ${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re B`);
  }

  const inkDark = [0.09, 0.20, 0.14];
  const inkBody = [0.22, 0.25, 0.23];
  const inkMuted = [0.38, 0.40, 0.38];
  const borderWarm = [0.82, 0.79, 0.73];
  const borderGold = [0.78, 0.63, 0.32];

  pushAscii('0.84 0.80 0.74 RG 0.9 w 26 26 543.28 789.89 re S');

  pushAscii('0.086 0.212 0.137 rg 38 726 519.28 74 re f');
  pushAscii('0.831 0.686 0.353 rg 38 726 519.28 3 re f');
  pushAscii('q 0.831 0.686 0.353 rg 0.0124 0 0 0.0124 52 736 cm ' + PUPUYA_PDF_LOGO_OPS + ' Q');

  pushText('F2', 14.5, 148, 775, [1, 1, 1], 'FICHA DE PRODUCCIÓN · APERITIVO DE HUESILLO');
  pushText('F1', 9, 148, 758, [0.85, 0.90, 0.86], 'Proceso en 2 Etapas: Maceración Hidroalcohólica (40° GL) + Cocción con Azúcar -> 20° GL');
  const pdfStatusTag = b.status === 'eliminado' ? '  |  [ELIMINADO]' : '';
  pushText('F3', 10, 148, 740, [0.93, 0.79, 0.45], `BATCH: ${b.code}  |  ESTANQUE #${tankPad}  |  META: ${fmtNum(b.litrosFinales, 2)} L${pdfStatusTag}`);

  rectFillStroke(38, 650, 252, 62, [0.97, 0.96, 0.94], borderWarm, 0.8);
  pushText('F2', 8, 50, 696, inkMuted, 'INICIO EXACTO DE MACERACIÓN (ETAPA 1)');
  pushText('F2', 10.5, 50, 679, inkDark, formatFullDateES(start));
  pushText('F3', 9.5, 50, 662, inkBody, `Hora inicio: ${formatTime12h(start)} (${formatTime24h(start)})`);

  rectFillStroke(305.28, 650, 252, 62, [0.99, 0.95, 0.88], borderGold, 1.1);
  pushText('F2', 8, 317, 696, [0.46, 0.35, 0.12], `FIN MACERACIÓN / PASAR A COCCIÓN (${daysLabel})`);
  pushText('F2', 10.5, 317, 679, inkDark, formatFullDateES(end));
  pushText('F3', 9.5, 317, 662, inkDark, `Hora exacta: ${formatTime12h(end)} (${formatTime24h(end)})`);

  const cw = 123.82, gap = 8;
  const summaryCards = [
    { title: 'HUESILLOS TOTALES', val: `${fmtNum(b.huesillosKg, 2)} kg`, sub: `${fmtNum(b.huesillosKg * 1000, 0)} g · Etapa 1`, gold: false },
    { title: 'ALCOHOL 96%', val: `${fmtNum(b.alcoholL, 2)} L`, sub: 'Etapa 1 (base 40° GL)', gold: false },
    { title: 'AZÚCAR GRANULADA', val: `${fmtNum(b.azucarKg, 2)} kg`, sub: 'Etapa 2 (Cocción)', gold: false },
    { title: 'AGUA TOTAL (E1+E2)', val: `${fmtNum(b.aguaTotalL, 2)} L`, sub: `Agua: ${b.ppm !== null ? `${b.ppm} PPM` : 's/PPM'}`, gold: true }
  ];
  summaryCards.forEach((c, idx) => {
    const cx = 38 + idx * (cw + gap);
    if (c.gold) rectFillStroke(cx, 574, cw, 62, [0.99, 0.95, 0.88], borderGold, 1.0);
    else rectFillStroke(cx, 574, cw, 62, [0.97, 0.96, 0.94], borderWarm, 0.8);
    pushText('F2', 7.5, cx + 9, 621, inkMuted, c.title);
    pushText('F3', 13, cx + 9, 601, inkDark, c.val);
    pushText('F1', 7.8, cx + 9, 584, inkMuted, c.sub);
  });

  const mermaAbs = b.perdidaAbsorcionMacL !== undefined ? b.perdidaAbsorcionMacL : (b.mezclaHidroInicialL - b.maceradoNetoL);
  const mermaCook = b.perdidaAguaCoccionL !== undefined ? b.perdidaAguaCoccionL : (b.aguaEtapa2L - b.caldoFrioNetoL);
  const mermaFilt = b.mermaFiltracionL !== undefined ? b.mermaFiltracionL : (b.litrosPreFilt - b.litrosFinales);

  rectFillStroke(38, 396, 252, 162, [0.985, 0.98, 0.965], borderWarm, 0.8);
  pushAscii('0.788 0.663 0.380 rg 38 396 4 162 re f');
  pushText('F2', 9.5, 50, 540, inkDark, 'ETAPA 1 · MACERACIÓN HIDROALCOHÓLICA (40°)');
  pushText('F1', 8.8, 50, 521, inkBody, `• Alcohol potable 96%:  ${fmtNum(b.alcoholL, 2)} L`);
  pushText('F2', 8.8, 50, 504, inkDark, `• + Agua Etapa 1 (dilución 40°):  ${fmtNum(b.aguaEtapa1L, 2)} L`);
  pushText('F1', 8.8, 50, 487, inkBody, `• = Mezcla inicial al 40° GL:  ${fmtNum(b.mezclaHidroInicialL, 2)} L`);
  pushText('F2', 8.8, 50, 470, inkDark, `• + Huesillos secos (100% lote):  ${fmtNum(b.huesillosKg, 2)} kg`);
  pushText('F1', 8.8, 50, 453, inkMuted, `• - Absorción huesillo (16%):  -${fmtNum(mermaAbs, 2)} L`);
  pushAscii('0.82 0.79 0.73 RG 0.6 w 50 438 m 278 438 l S');
  pushText('F2', 8.5, 50, 422, inkDark, 'LÍQUIDO 40° SEPARADO (1er 50%):');
  pushText('F3', 11.5, 50, 406, inkDark, `${fmtNum(b.maceradoNetoL, 2)} L`);

  rectFillStroke(305.28, 396, 252, 162, [0.985, 0.98, 0.965], borderWarm, 0.8);
  pushAscii('0.851 0.467 0.212 rg 305.28 396 4 162 re f');
  pushText('F2', 9.5, 317, 540, inkDark, 'ETAPA 2 · COCCIÓN HUESILLOS + AZÚCAR');
  pushText('F1', 8.8, 317, 521, inkBody, `• Huesillos: Reutilizados de E1 (${fmtNum(b.huesillosKg, 2)} kg)`);
  pushText('F2', 8.8, 317, 504, inkDark, `• + Agua Etapa 2 (olla cocción):  ${fmtNum(b.aguaEtapa2L, 2)} L`);
  pushText('F2', 8.8, 317, 487, inkDark, `• + Azúcar granulada en cocción:  ${fmtNum(b.azucarKg, 2)} kg`);
  pushText('F1', 8.8, 317, 470, inkMuted, `• - Evaporación + absorción (50%):  -${fmtNum(mermaCook, 2)} L`);
  pushText('F1', 8.3, 317, 453, inkMuted, '  (Enfriar caldo dulce antes de ensamblar)');
  pushAscii('0.82 0.79 0.73 RG 0.6 w 317 438 m 545 438 l S');
  pushText('F2', 8.5, 317, 422, inkDark, 'CALDO DULCE FRÍO (2do 50%):');
  pushText('F3', 11.5, 317, 406, inkDark, `${fmtNum(b.caldoFrioNetoL, 2)} L`);

  rectFillStroke(38, 306, 519.28, 76, [0.965, 0.96, 0.94], borderWarm, 0.9);
  pushText('F2', 9.5, 50, 365, inkDark, 'ETAPA 3 · ENSAMBLAJE 50/50 (20° GL) Y FILTRACIÓN FINAL');
  pushText('F1', 9, 50, 347, inkBody, `Mezcla previo a filtración: ${fmtNum(b.maceradoNetoL, 2)} L (Base 40°) + ${fmtNum(b.caldoFrioNetoL, 2)} L (Caldo frío) = ${fmtNum(b.litrosPreFilt, 2)} L a 20° GL`);
  pushText('F1', 9, 50, 331, inkMuted, `Merma estimada de filtración final: -${fmtNum(mermaFilt, 2)} L`);
  pushText('F2', 10.5, 50, 314, inkDark, `PRODUCTO FINAL NETO (20° GL):  ${fmtNum(b.litrosFinales, 2)} L   (~${Math.floor(b.litrosFinales / 0.75)} botellas de 750 cc)`);

  const realTxt = (b.evalRealLiters !== null && b.evalRealLiters !== undefined)
    ? `${fmtNum(b.evalRealLiters, 2)} L`
    : '__________ L';

  rectFillStroke(38, 152, 519.28, 140, [1, 1, 1], borderWarm, 0.8);
  pushText('F2', 9.5, 50, 274, inkDark, 'CONTROL DE CALIDAD DEL AGUA (PPM) Y EVALUACIÓN DEL LOTE');
  pushText('F1', 9, 50, 255, inkBody, `Lectura PPM agua: ${ppmInfo.label}   |   Origen agua: ${(b.waterSource || 'No especificado').slice(0, 45)}`);
  pushText('F1', 9, 50, 238, inkBody, `Evaluación posterior: ${getEvalLabel(b.evalRating)}   |   Litros reales obtenidos: ${realTxt}`);
  pushText('F1', 8.8, 50, 219, inkBody, `Notas de producción: ${(b.notes || 'Sin observaciones iniciales').slice(0, 86)}`);
  pushText('F1', 8.8, 50, 202, inkBody, `Notas de evaluación PPM: ${(b.evalNotes || 'Pendiente de registro post-filtración').slice(0, 82)}`);

  pushAscii('0.86 0.84 0.79 RG 0.6 w 50 189 m 545 189 l S');
  pushText('F2', 8.5, 50, 174, inkMuted, 'VERIFICACIÓN EN PLANTA:');
  pushText('F1', 8.4, 50, 160, inkBody, '[   ] Carga E1 (40° + Huesillos)     [   ] Separación 40°     [   ] Cocción E2 + Azúcar     [   ] Mezcla 20° y Filtrado');

  pushAscii('0.75 0.72 0.66 RG 0.7 w 38 78 m 245 78 l S');
  pushAscii('0.75 0.72 0.66 RG 0.7 w 350 78 m 557 78 l S');
  pushText('F1', 8, 38, 65, inkMuted, 'Responsable de Elaboración / Firma');
  pushText('F1', 8, 350, 65, inkMuted, 'Fecha y Hora Real de Filtración / Envasado');
  pushText('F1', 7.5, 38, 40, [0.48, 0.50, 0.48], `Pupuya · Control de Producción · Ficha emitida el ${formatShortDateES(now)} ${toInputTimeStr(now)}`);

  const out = [];
  function writeStr(s) {
    for (let i = 0; i < s.length; i++) out.push(s.charCodeAt(i) & 0xff);
  }
  function writeBytes(arr) {
    for (let i = 0; i < arr.length; i++) out.push(arr[i] & 0xff);
  }

  const xref = [0];
  function startObj(id) {
    xref[id] = out.length;
    writeStr(`${id} 0 obj\n`);
  }
  function endObj() {
    writeStr('\nendobj\n');
  }

  writeBytes([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]);
  startObj(1); writeStr('<< /Type /Catalog /Pages 2 0 R >>'); endObj();
  startObj(2); writeStr('<< /Type /Pages /Kids [3 0 R] /Count 1 >>'); endObj();
  startObj(3); writeStr('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>'); endObj();
  startObj(4); writeStr('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'); endObj();
  startObj(5); writeStr('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'); endObj();
  startObj(6); writeStr('<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold /Encoding /WinAnsiEncoding >>'); endObj();
  startObj(7);
  writeStr(`<< /Length ${streamBytes.length} >>\nstream\n`);
  writeBytes(streamBytes);
  writeStr('endstream');
  endObj();

  const xrefStart = out.length;
  writeStr(`xref\n0 ${xref.length}\n0000000000 65535 f \n`);
  for (let i = 1; i < xref.length; i++) {
    writeStr(`${String(xref[i]).padStart(10, '0')} 00000 n \n`);
  }
  writeStr(`trailer\n<< /Size ${xref.length} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`);
  return new Uint8Array(out);
}

function buildDraftBatchFromForm() {
  const raw = parseFloat(document.getElementById('input-litros-finales').value);
  const litrosFinales = !Number.isNaN(raw) && raw > 0 ? raw : 34;
  const c = computeTwoStageRecipe(litrosFinales);
  const tankNum = Number(document.getElementById('select-estanque').value) || 1;
  const dateStr = document.getElementById('input-fecha-inicio').value || toInputDateStr(new Date());
  const timeStr = document.getElementById('input-hora-inicio').value || '13:00';
  const start = parseLocalDateTime(dateStr, timeStr);
  const end = addExactDaysPreservingClock(start, selectedMacerationDays);
  const ppmRaw = document.getElementById('input-ppm').value.trim();

  return {
    code: document.getElementById('input-codigo-batch').value.trim() || generateNextBatchCode(),
    tank: tankNum,
    macerationDays: selectedMacerationDays,
    litrosFinales: c.litrosFinales,
    litrosPreFilt: c.mezclaPreFiltL,
    mermaFiltracionL: c.mermaFiltracionL,
    huesillosKg: c.huesillosKg,
    alcoholL: c.alcoholL,
    aguaEtapa1L: c.aguaEtapa1L,
    mezclaHidroInicialL: c.mezclaHidroInicialL,
    perdidaAbsorcionMacL: c.perdidaAbsorcionMacL,
    maceradoNetoL: c.maceradoNetoL,
    azucarKg: c.azucarKg,
    aguaEtapa2L: c.aguaEtapa2L,
    perdidaAguaCoccionL: c.perdidaAguaCoccionL,
    caldoFrioNetoL: c.caldoFrioNetoL,
    aguaTotalL: c.aguaTotalL,
    ppm: ppmRaw !== '' && !Number.isNaN(Number(ppmRaw)) ? Number(ppmRaw) : null,
    waterSource: document.getElementById('input-fuente-agua').value.trim(),
    startDate: toInputDateStr(start),
    startTime: toInputTimeStr(start),
    endDate: toInputDateStr(end),
    endTime: toInputTimeStr(end),
    evalRating: 'pendiente',
    evalRealLiters: null,
    evalNotes: '',
    notes: document.getElementById('input-notas-batch').value.trim()
  };
}

window.downloadBatchPDF = function downloadBatchPDF(batchId) {
  const b = batches.find(item => item.id === batchId);
  if (!b) return;
  const pdfBytes = generateBatchPdfBytes(b);
  const safeCode = String(b.code || 'Batch').replace(/[^a-zA-Z0-9_-]/g, '_');
  downloadBlob(pdfBytes, `Pupuya_Ficha_${safeCode}_Estanque_${String(b.tank).padStart(2, '0')}.pdf`, 'application/pdf');
  showToast(`Ficha PDF descargada (${b.code}).`);
};

window.downloadCurrentFormPDF = function downloadCurrentFormPDF() {
  const draft = buildDraftBatchFromForm();
  const pdfBytes = generateBatchPdfBytes(draft);
  const safeCode = String(draft.code || 'Borrador').replace(/[^a-zA-Z0-9_-]/g, '_');
  downloadBlob(pdfBytes, `Pupuya_Ficha_${safeCode}_Estanque_${String(draft.tank).padStart(2, '0')}.pdf`, 'application/pdf');
  showToast(`Ficha PDF descargada (${draft.code}).`);
};

window.printCurrentFormSheet = function printCurrentFormSheet() {
  renderPrintableBatchObject(buildDraftBatchFromForm());
  window.print();
};

function getActiveBatchByTank(tankNumber) {
  return batches.find(b => Number(b.tank) === Number(tankNumber) && b.status === 'macerando') || null;
}

function getFirstFreeTankNumber() {
  for (let i = 1; i <= 30; i++) {
    if (!getActiveBatchByTank(i)) return i;
  }
  return 1;
}

function getMacerationProgress(batch) {
  const now = new Date();
  const start = parseLocalDateTime(batch.startDate, batch.startTime);
  const end = parseLocalDateTime(batch.endDate, batch.endTime);
  const totalMs = Math.max(1, end.getTime() - start.getTime());
  const elapsedMs = now.getTime() - start.getTime();
  const daysLbl = (batch.macerationDays || 28) === 30 ? '30d' : '4 sem';

  if (batch.status === 'eliminado') {
    const stamp = batch.deletedDate ? ` (${batch.deletedDate}${batch.deletedTime ? ' ' + batch.deletedTime : ''})` : '';
    return { pct: 0, state: 'eliminado', stateLabel: `Eliminado${stamp}`, remainingText: 'Eliminado' };
  }
  if (batch.status === 'completado') {
    return { pct: 100, state: 'completado', stateLabel: 'Cocción / Filtrado completado', remainingText: 'Completado' };
  }
  if (elapsedMs < 0) {
    const hrs = Math.ceil(Math.abs(elapsedMs) / 3600000);
    return { pct: 0, state: 'programado', stateLabel: 'Programado', remainingText: `Inicia en ${hrs}h` };
  }
  if (now.getTime() >= end.getTime()) {
    return { pct: 100, state: 'listo', stateLabel: `Listo p/ cocción (${daysLbl})`, remainingText: 'Maceración cumplida' };
  }
  const pct = Math.min(99.9, Math.max(0, (elapsedMs / totalMs) * 100));
  const remMs = end.getTime() - now.getTime();
  const days = Math.floor(remMs / 86400000);
  const hours = Math.floor((remMs % 86400000) / 3600000);
  return { pct, state: 'macerando', stateLabel: 'En maceración (40°)', remainingText: `Faltan ${days}d ${hours}h` };
}

function generateNextBatchCode() {
  const year = new Date().getFullYear();
  const prefix = `PUP-${year}-`;
  let maxSeq = 0;
  batches.forEach(b => {
    if (b.code && b.code.startsWith(prefix)) {
      const seq = parseInt(b.code.slice(prefix.length), 10);
      if (!Number.isNaN(seq) && seq > maxSeq) maxSeq = seq;
    }
  });
  return `${prefix}${String(maxSeq + 1).padStart(3, '0')}`;
}

function showToast(message) {
  const toast = document.getElementById('toast-box');
  toast.textContent = message;
  toast.classList.remove('is-hidden');
  clearTimeout(window.__pupuyaToast);
  window.__pupuyaToast = setTimeout(() => toast.classList.add('is-hidden'), 3800);
}

function persistBatches() {
  SafeStorage.set(STORAGE_KEY_BATCHES, batches);
  updateCloudIndicatorUI();
}

function syncRecipeInputs() {
  document.getElementById('param-abs-mac').value = recipeParams.absMaceracionPct;
  document.getElementById('param-loss-cook').value = recipeParams.lossCoccionPct;
  document.getElementById('param-loss-filt').value = Number(recipeParams.lossFiltracionPct.toFixed(2));
  document.getElementById('param-huesillos').value = recipeParams.huesillosPer25Hidro;
  document.getElementById('param-alcohol').value = recipeParams.alcoholPer25Hidro;
  document.getElementById('param-azucar').value = recipeParams.azucarPer42PreFilt;
}

window.setQuickLiters = function setQuickLiters(val) {
  document.getElementById('input-litros-finales').value = val;
  window.recalculateForm();
};

window.setMacerationDays = function setMacerationDays(days) {
  selectedMacerationDays = Number(days) === 30 ? 30 : 28;
  document.getElementById('btn-dur-28').className = selectedMacerationDays === 28 ? 'btn btn-primary-sm' : 'btn';
  document.getElementById('btn-dur-30').className = selectedMacerationDays === 30 ? 'btn btn-primary-sm' : 'btn';
  document.getElementById('display-duration-tag').textContent = selectedMacerationDays === 28 ? '4 semanas (28 días)' : '30 días exactos';
  window.updateMacerationDates();
};

window.toggleRecipeParams = function toggleRecipeParams() {
  document.getElementById('panel-recipe-params').classList.toggle('is-hidden');
};

window.updateRecipeParams = function updateRecipeParams() {
  const absMac = parseFloat(document.getElementById('param-abs-mac').value);
  const lossCook = parseFloat(document.getElementById('param-loss-cook').value);
  const lossFilt = parseFloat(document.getElementById('param-loss-filt').value);
  const huesillos = parseFloat(document.getElementById('param-huesillos').value);
  const alcohol = parseFloat(document.getElementById('param-alcohol').value);
  const azucar = parseFloat(document.getElementById('param-azucar').value);

  if (!Number.isNaN(absMac) && absMac >= 0 && absMac < 85) recipeParams.absMaceracionPct = absMac;
  if (!Number.isNaN(lossCook) && lossCook >= 0 && lossCook < 90) recipeParams.lossCoccionPct = lossCook;
  if (!Number.isNaN(lossFilt) && lossFilt >= 0 && lossFilt < 80) {
    recipeParams.lossFiltracionPct = Math.abs(lossFilt - 19.05) < 0.01 ? (800 / 42) : lossFilt;
  }
  if (!Number.isNaN(huesillos) && huesillos >= 0) recipeParams.huesillosPer25Hidro = huesillos;
  if (!Number.isNaN(alcohol) && alcohol >= 0) recipeParams.alcoholPer25Hidro = alcohol;
  if (!Number.isNaN(azucar) && azucar >= 0) recipeParams.azucarPer42PreFilt = azucar;

  SafeStorage.set(STORAGE_KEY_PARAMS, recipeParams);
  window.recalculateForm();
  pushCloudAction({ action: 'saveParams', recipeParams });
};

window.resetDefaultRecipe = function resetDefaultRecipe() {
  const keepBridge = recipeParams && recipeParams.ovandoPackagingState
    ? { ovandoPackagingState: recipeParams.ovandoPackagingState }
    : {};
  recipeParams = Object.assign({}, DEFAULT_RECIPE, keepBridge);
  SafeStorage.set(STORAGE_KEY_PARAMS, recipeParams);
  syncRecipeInputs();
  window.recalculateForm();
  pushCloudAction({ action: 'saveParams', recipeParams });
  showToast('Parámetros restaurados a la receta original Pupuya.');
};

window.recalculateForm = function recalculateForm() {
  const raw = parseFloat(document.getElementById('input-litros-finales').value);
  const litrosFinales = !Number.isNaN(raw) && raw > 0 ? raw : 0;
  const c = computeTwoStageRecipe(litrosFinales);

  document.getElementById('header-target-liters').textContent = `${fmtNum(c.litrosFinales, 2)} L`;

  document.getElementById('out-huesillos').textContent = `${fmtNum(c.huesillosKg, 2)} kg`;
  document.getElementById('out-huesillos-sub').textContent = `${fmtNum(c.huesillosKg * 1000, 0)} g (Etapa 1)`;
  document.getElementById('out-alcohol').textContent = `${fmtNum(c.alcoholL, 2)} L`;
  document.getElementById('out-azucar').textContent = `${fmtNum(c.azucarKg, 2)} kg`;
  document.getElementById('out-agua-total').textContent = `${fmtNum(c.aguaTotalL, 2)} L`;

  document.getElementById('s1-alcohol').textContent = `${fmtNum(c.alcoholL, 2)} L`;
  document.getElementById('s1-agua').textContent = `${fmtNum(c.aguaEtapa1L, 2)} L`;
  document.getElementById('s1-mezcla-inicial').textContent = `${fmtNum(c.mezclaHidroInicialL, 2)} L`;
  document.getElementById('s1-huesillos').textContent = `${fmtNum(c.huesillosKg, 2)} kg`;
  document.getElementById('s1-abs-pct').textContent = fmtNum(c.absMaceracionPct, c.absMaceracionPct % 1 === 0 ? 0 : 1);
  document.getElementById('s1-merma-abs').textContent = `−${fmtNum(c.perdidaAbsorcionMacL, 2)} L`;
  document.getElementById('s1-liquido-neto').textContent = `${fmtNum(c.maceradoNetoL, 2)} L`;

  document.getElementById('s2-huesillos-reuso').textContent = `Mismos de E1 (${fmtNum(c.huesillosKg, 2)} kg)`;
  document.getElementById('s2-agua').textContent = `${fmtNum(c.aguaEtapa2L, 2)} L`;
  document.getElementById('s2-azucar').textContent = `${fmtNum(c.azucarKg, 2)} kg`;
  document.getElementById('s2-loss-pct').textContent = fmtNum(c.lossCoccionPct, c.lossCoccionPct % 1 === 0 ? 0 : 1);
  document.getElementById('s2-merma-agua').textContent = `−${fmtNum(c.perdidaAguaCoccionL, 2)} L`;
  document.getElementById('s2-caldo-neto').textContent = `${fmtNum(c.caldoFrioNetoL, 2)} L`;

  document.getElementById('s3-prefilt').textContent = `${fmtNum(c.mezclaPreFiltL, 2)} L (20° GL)`;
  document.getElementById('s3-filt-pct').textContent = fmtNum(c.lossFiltracionPct, 2);
  document.getElementById('s3-merma-filt').textContent = `−${fmtNum(c.mermaFiltracionL, 2)} L`;
  document.getElementById('out-litros-finales').textContent = `${fmtNum(c.litrosFinales, 2)} L`;
  document.getElementById('out-botellas-eq').textContent = `≈ ${Math.floor(c.botellas750)} botellas de 750 cc`;

  updateSummaryFooter();
};

window.updatePpmBadge = function updatePpmBadge() {
  const ppmRaw = document.getElementById('input-ppm').value.trim();
  const info = classifyPPM(ppmRaw);
  document.getElementById('ppm-live-badge').textContent = info.label;
  document.getElementById('out-agua-ppm-preview').textContent = ppmRaw !== '' ? `${ppmRaw} PPM` : 's/PPM aún';
};

window.setStartNow = function setStartNow() {
  const now = new Date();
  document.getElementById('input-fecha-inicio').value = toInputDateStr(now);
  document.getElementById('input-hora-inicio').value = toInputTimeStr(now);
  window.updateMacerationDates();
};

window.setPresetHour = function setPresetHour(hh, mm) {
  document.getElementById('input-hora-inicio').value = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  window.updateMacerationDates();
};

window.updateMacerationDates = function updateMacerationDates() {
  const dateStr = document.getElementById('input-fecha-inicio').value;
  const timeStr = document.getElementById('input-hora-inicio').value || '13:00';
  const start = parseLocalDateTime(dateStr, timeStr);
  const end = addExactDaysPreservingClock(start, selectedMacerationDays);

  document.getElementById('display-start-date').textContent = formatFullDateES(start);
  document.getElementById('display-start-time').textContent = `${formatTime12h(start)} (${formatTime24h(start)})`;
  document.getElementById('display-end-date').textContent = formatFullDateES(end);
  document.getElementById('display-end-time').textContent = `${formatTime12h(end)} (${formatTime24h(end)})`;

  updateSummaryFooter();
};

function updateSummaryFooter() {
  const tankVal = document.getElementById('select-estanque').value || '1';
  const codeVal = document.getElementById('input-codigo-batch').value.trim() || generateNextBatchCode();
  const dateStr = document.getElementById('input-fecha-inicio').value;
  const timeStr = document.getElementById('input-hora-inicio').value || '13:00';
  const end = addExactDaysPreservingClock(parseLocalDateTime(dateStr, timeStr), selectedMacerationDays);

  document.getElementById('summary-tank-code').textContent = `Estanque #${String(tankVal).padStart(2, '0')} · ${codeVal}`;
  document.getElementById('summary-end-datetime').textContent = `${formatShortDateES(end)} · ${formatTime12h(end)}`;
}

function renderTankSelectors() {
  const select = document.getElementById('select-estanque');
  const selectedNum = Number(select.value) || getFirstFreeTankNumber();
  select.innerHTML = '';

  for (let i = 1; i <= 30; i++) {
    const active = getActiveBatchByTank(i);
    const opt = document.createElement('option');
    opt.value = String(i);
    const pad = String(i).padStart(2, '0');
    opt.textContent = active
      ? `Estanque #${pad} — Ocupado (${active.code} · ${fmtNum(active.litrosFinales, 0)} L)`
      : `Estanque #${pad} — Disponible`;
    if (i === selectedNum) opt.selected = true;
    select.appendChild(opt);
  }

  const miniGrid = document.getElementById('mini-tank-grid');
  miniGrid.innerHTML = '';
  for (let i = 1; i <= 30; i++) {
    const active = getActiveBatchByTank(i);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = `mini-tank-btn-${i}`;
    btn.textContent = String(i);
    let cls = 'mini-tank-btn';
    if (Number(select.value) === i) cls += ' is-selected';
    else if (active) cls += ' is-occupied';
    btn.className = cls;
    btn.onclick = () => {
      select.value = String(i);
      renderTankSelectors();
    };
    miniGrid.appendChild(btn);
  }

  const warn = document.getElementById('tank-occupied-warning');
  const activeSel = getActiveBatchByTank(Number(select.value));
  if (activeSel) {
    const end = parseLocalDateTime(activeSel.endDate, activeSel.endTime);
    document.getElementById('tank-warning-title').textContent = `Estanque #${String(select.value).padStart(2, '0')} ocupado por ${activeSel.code}`;
    document.getElementById('tank-warning-desc').textContent = `Termina su maceración el ${formatFullDateES(end)} a las ${formatTime12h(end)}.`;
    warn.classList.remove('is-hidden');
  } else {
    warn.classList.add('is-hidden');
  }
  updateSummaryFooter();
}

window.onTankSelectChange = function onTankSelectChange() {
  renderTankSelectors();
};

window.selectFirstFreeTank = function selectFirstFreeTank() {
  document.getElementById('select-estanque').value = String(getFirstFreeTankNumber());
  renderTankSelectors();
};

window.setTankFilter = function setTankFilter(filter) {
  currentTankFilter = filter;
  ['todos', 'ocupados', 'libres'].forEach(k => {
    const btn = document.getElementById(`tank-filter-${k}`);
    btn.className = k === filter ? 'btn btn-primary-sm' : 'btn';
  });
  renderFullTanksGrid();
};

function renderFullTanksGrid() {
  const grid = document.getElementById('full-tanks-grid');
  grid.innerHTML = '';

  for (let i = 1; i <= 30; i++) {
    const rawActive = getActiveBatchByTank(i);
    const active = rawActive ? normalizeBatchStages(rawActive) : null;
    if (currentTankFilter === 'ocupados' && !active) continue;
    if (currentTankFilter === 'libres' && active) continue;

    const pad = String(i).padStart(2, '0');
    const card = document.createElement('div');
    if (!active) {
      card.className = 'tank-card';
      card.onclick = () => {
        document.getElementById('select-estanque').value = String(i);
        renderTankSelectors();
        window.switchTab('nuevo');
        showToast(`Estanque #${pad} seleccionado.`);
      };
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-family:var(--font-mono);">Estanque #${pad}</strong>
          <span class="badge">Libre</span>
        </div>
        <div style="font-size:0.8rem;color:var(--ink-secondary);">Disponible p/ Maceración 40°</div>
        <div style="font-size:0.8rem;font-weight:600;color:var(--brand-coastal);">+ Iniciar batch aquí</div>
      `;
    } else {
      const prog = getMacerationProgress(active);
      const end = parseLocalDateTime(active.endDate, active.endTime);
      card.className = `tank-card ${prog.state === 'listo' ? 'ready' : 'active'}`;
      card.onclick = () => window.openBatchModal(active.id);
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-family:var(--font-mono);">Estanque #${pad}</strong>
          <span class="badge gold">${prog.state === 'listo' ? '¡A cocción!' : `${Math.round(prog.pct)}%`}</span>
        </div>
        <div>
          <div style="font-family:var(--font-mono);font-weight:700;font-size:0.84rem;">${escapeHtml(active.code)}</div>
          <div style="font-size:0.78rem;color:var(--ink-secondary);">Base 40°: ${fmtNum(active.mezclaHidroInicialL, 1)} L · Meta: ${fmtNum(active.litrosFinales, 0)} L</div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${Math.max(5, Math.min(100, prog.pct))}%"></div></div>
        <div style="font-size:0.76rem;color:var(--ink-secondary);">
          <strong>${prog.remainingText}</strong><br/>
          Fin: ${formatShortDateES(end)} · ${formatTime12h(end)}
        </div>
      `;
    }
    grid.appendChild(card);
  }
}

window.saveNewBatch = function saveNewBatch() {
  const litrosFinales = parseFloat(document.getElementById('input-litros-finales').value);
  if (Number.isNaN(litrosFinales) || litrosFinales <= 0) {
    showToast('Ingresa los litros finales deseados (mayor a 0).');
    return;
  }

  const tankNum = Number(document.getElementById('select-estanque').value);
  const conflict = getActiveBatchByTank(tankNum);
  if (conflict) {
    showToast(`El Estanque #${String(tankNum).padStart(2, '0')} está ocupado por ${conflict.code}.`);
    return;
  }

  const dateStr = document.getElementById('input-fecha-inicio').value;
  const timeStr = document.getElementById('input-hora-inicio').value || '13:00';
  const start = parseLocalDateTime(dateStr, timeStr);
  const end = addExactDaysPreservingClock(start, selectedMacerationDays);
  const c = computeTwoStageRecipe(litrosFinales);

  const ppmRaw = document.getElementById('input-ppm').value.trim();
  const ppmVal = ppmRaw !== '' && !Number.isNaN(Number(ppmRaw)) ? Number(ppmRaw) : null;
  const now = new Date();
  const nowISO = now.toISOString();

  const batch = {
    id: `batch_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    code: document.getElementById('input-codigo-batch').value.trim() || generateNextBatchCode(),
    createdAtISO: nowISO,
    updatedAtISO: nowISO,
    createdDate: toInputDateStr(now),
    createdTime: toInputTimeStr(now),
    tank: tankNum,
    macerationDays: selectedMacerationDays,
    litrosFinales: Number(c.litrosFinales.toFixed(3)),
    litrosPreFilt: Number(c.mezclaPreFiltL.toFixed(3)),
    mermaFiltracionL: Number(c.mermaFiltracionL.toFixed(3)),
    huesillosKg: Number(c.huesillosKg.toFixed(3)),
    alcoholL: Number(c.alcoholL.toFixed(3)),
    aguaEtapa1L: Number(c.aguaEtapa1L.toFixed(3)),
    mezclaHidroInicialL: Number(c.mezclaHidroInicialL.toFixed(3)),
    perdidaAbsorcionMacL: Number(c.perdidaAbsorcionMacL.toFixed(3)),
    maceradoNetoL: Number(c.maceradoNetoL.toFixed(3)),
    azucarKg: Number(c.azucarKg.toFixed(3)),
    aguaEtapa2L: Number(c.aguaEtapa2L.toFixed(3)),
    perdidaAguaCoccionL: Number(c.perdidaAguaCoccionL.toFixed(3)),
    caldoFrioNetoL: Number(c.caldoFrioNetoL.toFixed(3)),
    aguaTotalL: Number(c.aguaTotalL.toFixed(3)),
    ppm: ppmVal,
    waterSource: document.getElementById('input-fuente-agua').value.trim(),
    startDate: toInputDateStr(start),
    startTime: toInputTimeStr(start),
    endDate: toInputDateStr(end),
    endTime: toInputTimeStr(end),
    status: 'macerando',
    evalRating: 'pendiente',
    evalRealLiters: null,
    evalNotes: '',
    notes: document.getElementById('input-notas-batch').value.trim()
  };

  batches.unshift(batch);
  persistBatches();
  pushCloudAction({ action: 'upsertBatch', batch });

  document.getElementById('input-codigo-batch').value = generateNextBatchCode();
  document.getElementById('input-notas-batch').value = '';
  window.selectFirstFreeTank();
  refreshAllViews();
  showToast(`Batch ${batch.code} guardado en Estanque #${String(tankNum).padStart(2, '0')}.`);
};

function getEvalLabel(rating) {
  if (rating === 'optimo') return 'Óptimo';
  if (rating === 'aceptable') return 'Aceptable';
  if (rating === 'observacion') return 'Con observaciones';
  return 'Pendiente';
}

window.renderHistory = function renderHistory() {
  const container = document.getElementById('history-list-container');
  const q = (document.getElementById('history-search').value || '').trim().toLowerCase();
  const statusFilter = document.getElementById('history-filter-status').value;
  const evalFilter = document.getElementById('history-filter-eval').value;

  const filtered = batches.map(normalizeBatchStages).filter(b => {
    if (statusFilter !== 'todos' && b.status !== statusFilter) return false;
    if (evalFilter !== 'todos' && (b.evalRating || 'pendiente') !== evalFilter) return false;
    if (q) {
      const hay = `${b.code} estanque ${b.tank} ${b.status || ''} ${b.ppm ?? ''} ${b.waterSource || ''} ${b.notes || ''} ${b.evalNotes || ''} ${b.deleteReason || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="subtle-panel" style="padding:28px;text-align:center;margin-top:14px;">
        <strong>${batches.length === 0 ? 'Aún no hay batches registrados' : 'Sin resultados con los filtros actuales'}</strong>
        <p style="font-size:0.84rem;color:var(--ink-secondary);margin:6px 0 0;">
          ${batches.length === 0 ? 'Guarda tu primer batch desde "1. Nuevo Batch y Etapas".' : 'Prueba limpiando los criterios de búsqueda o revisando el filtro de estado.'}
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(b => {
    const start = parseLocalDateTime(b.startDate, b.startTime);
    const end = parseLocalDateTime(b.endDate, b.endTime);
    const prog = getMacerationProgress(b);
    const pad = String(b.tank).padStart(2, '0');
    const isDeleted = b.status === 'eliminado';

    return `
      <article class="history-card${isDeleted ? ' is-deleted' : ''}">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;align-items:center;border-bottom:1px solid var(--border-light);padding-bottom:10px;">
          <div>
            <strong style="font-family:var(--font-mono);font-size:0.98rem;${isDeleted ? 'text-decoration:line-through;opacity:0.82;' : ''}">${escapeHtml(b.code)}</strong>
            <span class="badge ${isDeleted ? '' : 'gold'}" style="margin-left:6px;">Estanque #${pad}${isDeleted ? ' (liberado)' : ''}</span>
            <span class="badge ${isDeleted ? 'danger' : ''}" style="margin-left:4px;">${escapeHtml(prog.stateLabel)}</span>
            <div style="font-size:0.78rem;color:var(--ink-secondary);margin-top:4px;">
              Guardado: ${b.createdDate || b.startDate} · Agua: ${b.ppm !== null ? `${b.ppm} PPM` : 's/PPM'} · Evaluación: <strong>${getEvalLabel(b.evalRating)}</strong>
              ${isDeleted && b.deleteReason ? `<br/><span style="color:var(--status-danger);">Motivo eliminación: ${escapeHtml(b.deleteReason)}</span>` : ''}
            </div>
          </div>
          <div class="btn-row">
            <button type="button" class="btn" onclick="downloadBatchPDF('${b.id}')">Descargar PDF</button>
            <button type="button" class="btn" onclick="printBatchSheet('${b.id}')">Imprimir</button>
            ${isDeleted ? `
              <button type="button" class="btn" onclick="restoreDeletedBatch('${b.id}')">
                Restaurar lote
              </button>
            ` : `
              <button type="button" class="btn" onclick="toggleBatchStatus('${b.id}')">
                ${b.status === 'macerando' ? `Liberar #${pad}` : 'Reabrir'}
              </button>
            `}
            <button type="button" class="btn btn-primary-sm" onclick="openBatchModal('${b.id}')">
              ${isDeleted ? 'Ver Registro' : 'Evaluar PPM / Detalle'}
            </button>
          </div>
        </div>

        <div class="history-metrics">
          <div class="metric-box"><span style="color:var(--ink-secondary);display:block;">Meta Final (20°)</span><strong style="font-family:var(--font-mono);">${fmtNum(b.litrosFinales, 2)} L</strong></div>
          <div class="metric-box"><span style="color:var(--ink-secondary);display:block;">Huesillos / Azúcar</span><strong style="font-family:var(--font-mono);">${fmtNum(b.huesillosKg, 2)} / ${fmtNum(b.azucarKg, 2)} kg</strong></div>
          <div class="metric-box"><span style="color:var(--ink-secondary);display:block;">Alcohol 96%</span><strong style="font-family:var(--font-mono);">${fmtNum(b.alcoholL, 2)} L</strong></div>
          <div class="metric-box"><span style="color:var(--ink-secondary);display:block;">Agua E1 (Macer.)</span><strong style="font-family:var(--font-mono);">${fmtNum(b.aguaEtapa1L, 2)} L</strong></div>
          <div class="metric-box"><span style="color:var(--ink-secondary);display:block;">Agua E2 (Cocción)</span><strong style="font-family:var(--font-mono);">${fmtNum(b.aguaEtapa2L, 2)} L</strong></div>
          <div class="metric-box gold-panel"><span style="color:var(--ink-secondary);display:block;">Agua Total</span><strong style="font-family:var(--font-mono);">${fmtNum(b.aguaTotalL, 2)} L</strong></div>
        </div>

        <div style="font-size:0.8rem;color:var(--ink-secondary);">
          Maceración (${b.macerationDays || 28}d): <strong style="color:var(--ink-primary);font-family:var(--font-mono);">${formatFullDateES(start)} · ${formatTime12h(start)}</strong> →
          Fin exacto: <strong style="color:var(--ink-primary);font-family:var(--font-mono);">${formatFullDateES(end)} · ${formatTime12h(end)}</strong>
        </div>
      </article>
    `;
  }).join('');
};

window.toggleBatchStatus = function toggleBatchStatus(batchId) {
  const b = batches.find(item => item.id === batchId);
  if (!b || b.status === 'eliminado') return;
  if (b.status === 'macerando') {
    b.status = 'completado';
    b.updatedAtISO = new Date().toISOString();
    persistBatches();
    pushCloudAction({ action: 'upsertBatch', batch: b });
    refreshAllViews();
    showToast(`Estanque #${String(b.tank).padStart(2, '0')} liberado.`);
  } else {
    const conflict = getActiveBatchByTank(b.tank);
    if (conflict && conflict.id !== b.id) {
      showToast(`Estanque #${String(b.tank).padStart(2, '0')} ocupado por ${conflict.code}.`);
      return;
    }
    b.status = 'macerando';
    b.updatedAtISO = new Date().toISOString();
    persistBatches();
    pushCloudAction({ action: 'upsertBatch', batch: b });
    refreshAllViews();
    showToast(`Batch ${b.code} reactivado en Estanque #${String(b.tank).padStart(2, '0')}.`);
  }
};

window.openBatchModal = function openBatchModal(batchId) {
  const raw = batches.find(item => item.id === batchId);
  if (!raw) return;
  pendingDeleteId = null;
  const b = normalizeBatchStages(raw);
  const start = parseLocalDateTime(b.startDate, b.startTime);
  const end = parseLocalDateTime(b.endDate, b.endTime);
  const pad = String(b.tank).padStart(2, '0');
  const isDeleted = b.status === 'eliminado';

  document.getElementById('modal-batch-code').textContent = `${b.code} · Estanque #${pad}${isDeleted ? ' · ELIMINADO' : ''}`;
  document.getElementById('modal-batch-title').textContent = `Meta ${fmtNum(b.litrosFinales, 2)} L Finales (20° GL)`;
  document.getElementById('modal-batch-body').innerHTML = `
    ${isDeleted ? `
      <div class="lock-error" style="text-align:left;margin-bottom:14px;">
        <strong>Registro de Batch Eliminado</strong> · Eliminado el ${escapeHtml(b.deletedDate || '—')} ${escapeHtml(b.deletedTime || '')}
        ${b.deleteReason ? `<div style="font-weight:400;margin-top:3px;">Motivo: ${escapeHtml(b.deleteReason)}</div>` : ''}
      </div>
    ` : ''}

    <div class="field-grid-2" style="margin-bottom:14px;">
      <div class="subtle-panel" style="padding:12px;font-size:0.83rem;">
        <div style="color:var(--ink-secondary);">Inicio maceración (Etapa 1)</div>
        <strong>${formatFullDateES(start)}</strong>
        <div style="font-family:var(--font-mono);">${formatTime12h(start)} (${formatTime24h(start)})</div>
      </div>
      <div class="gold-panel" style="padding:12px;font-size:0.83rem;">
        <div style="color:var(--ink-secondary);">Fin maceración / Cocción (${b.macerationDays || 28}d)</div>
        <strong>${formatFullDateES(end)}</strong>
        <div style="font-family:var(--font-mono);font-weight:700;">${formatTime12h(end)} (${formatTime24h(end)})</div>
      </div>
    </div>

    <div class="field-grid-2" style="margin-bottom:14px;">
      <div class="stage-card stage-1" style="margin:0;">
        <strong style="font-size:0.84rem;">Etapa 1 · Maceración 40° GL</strong>
        <div class="stage-row"><span>Alcohol 96%:</span><strong>${fmtNum(b.alcoholL, 2)} L</strong></div>
        <div class="stage-row"><span>Agua Etapa 1:</span><strong>${fmtNum(b.aguaEtapa1L, 2)} L</strong></div>
        <div class="stage-row"><span>Huesillos (100%):</span><strong>${fmtNum(b.huesillosKg, 2)} kg</strong></div>
        <div class="stage-row total"><span>Líquido 40° (50%):</span><span>${fmtNum(b.maceradoNetoL, 2)} L</span></div>
      </div>
      <div class="stage-card stage-2" style="margin:0;">
        <strong style="font-size:0.84rem;">Etapa 2 · Cocción + Azúcar</strong>
        <div class="stage-row"><span>Agua Etapa 2:</span><strong>${fmtNum(b.aguaEtapa2L, 2)} L</strong></div>
        <div class="stage-row"><span>Azúcar granulada:</span><strong>${fmtNum(b.azucarKg, 2)} kg</strong></div>
        <div class="stage-row"><span>Agua Total (E1+E2):</span><strong>${fmtNum(b.aguaTotalL, 2)} L</strong></div>
        <div class="stage-row total"><span>Caldo frío (50%):</span><span>${fmtNum(b.caldoFrioNetoL, 2)} L</span></div>
      </div>
    </div>

    <div class="field-grid-2" style="margin-bottom:12px;">
      <div>
        <label class="field-label">PPM del Agua (mg/L)</label>
        <input id="modal-edit-ppm" type="number" class="input-control mono" value="${b.ppm !== null ? b.ppm : ''}" />
      </div>
      <div>
        <label class="field-label">Evaluación de calidad / agua</label>
        <select id="modal-edit-rating" class="select-control">
          <option value="pendiente" ${b.evalRating === 'pendiente' ? 'selected' : ''}>Pendiente de evaluar</option>
          <option value="optimo" ${b.evalRating === 'optimo' ? 'selected' : ''}>Óptimo (limpio y equilibrado)</option>
          <option value="aceptable" ${b.evalRating === 'aceptable' ? 'selected' : ''}>Aceptable</option>
          <option value="observacion" ${b.evalRating === 'observacion' ? 'selected' : ''}>Con observaciones</option>
        </select>
      </div>
    </div>

    <div style="margin-bottom:12px;">
      <label class="field-label">Litros reales obtenidos post-filtración</label>
      <input id="modal-edit-real-liters" type="number" step="0.1" class="input-control mono" value="${b.evalRealLiters ?? ''}" placeholder="Meta esperada: ${fmtNum(b.litrosFinales, 2)} L" />
    </div>

    <div style="margin-bottom:16px;">
      <label class="field-label">Notas de evaluación posterior del agua (PPM) y cocción</label>
      <textarea id="modal-edit-eval-notes" rows="2" class="textarea-control">${escapeHtml(b.evalNotes || '')}</textarea>
    </div>

    <div id="modal-delete-reason-box" class="is-hidden subtle-panel" style="padding:12px;margin-bottom:14px;">
      <label for="modal-delete-reason" class="field-label">Motivo de eliminación (opcional — el batch quedará guardado como "Eliminado" en el historial)</label>
      <input id="modal-delete-reason" type="text" class="input-control" placeholder="Ej: Prueba inicial, ajuste de carga o descarte..." />
    </div>

    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;">
      <div class="btn-row">
        <button type="button" class="btn gold-panel" onclick="downloadBatchPDF('${b.id}')">Descargar Ficha PDF</button>
        <button type="button" class="btn" onclick="printBatchSheet('${b.id}')">Imprimir Ficha</button>
        ${isDeleted ? `
          <button type="button" class="btn" onclick="restoreDeletedBatch('${b.id}'); closeBatchModal();">Restaurar Lote</button>
        ` : `
          <button type="button" id="btn-delete-batch" class="btn btn-danger" onclick="confirmDeleteBatch('${b.id}')">Eliminar</button>
        `}
      </div>
      <button type="button" class="btn btn-primary-sm" onclick="saveModalEvaluation('${b.id}')">Guardar Evaluación</button>
    </div>
  `;
  document.getElementById('batch-modal-backdrop').classList.remove('is-hidden');
};

window.closeBatchModal = function closeBatchModal() {
  pendingDeleteId = null;
  document.getElementById('batch-modal-backdrop').classList.add('is-hidden');
};

window.saveModalEvaluation = function saveModalEvaluation(batchId) {
  const b = batches.find(item => item.id === batchId);
  if (!b) return;
  const ppmRaw = document.getElementById('modal-edit-ppm').value.trim();
  b.ppm = ppmRaw !== '' && !Number.isNaN(Number(ppmRaw)) ? Number(ppmRaw) : null;
  b.evalRating = document.getElementById('modal-edit-rating').value;
  const realRaw = document.getElementById('modal-edit-real-liters').value.trim();
  b.evalRealLiters = realRaw !== '' && !Number.isNaN(Number(realRaw)) ? Number(realRaw) : null;
  b.evalNotes = document.getElementById('modal-edit-eval-notes').value.trim();
  b.updatedAtISO = new Date().toISOString();

  persistBatches();
  pushCloudAction({ action: 'upsertBatch', batch: b });
  refreshAllViews();
  window.closeBatchModal();
  showToast(`Evaluación guardada para ${b.code}.`);
};

window.confirmDeleteBatch = function confirmDeleteBatch(batchId) {
  const btn = document.getElementById('btn-delete-batch');
  const reasonBox = document.getElementById('modal-delete-reason-box');
  const reasonInput = document.getElementById('modal-delete-reason');

  if (pendingDeleteId !== batchId) {
    pendingDeleteId = batchId;
    if (reasonBox) reasonBox.classList.remove('is-hidden');
    if (reasonInput) reasonInput.focus();
    if (btn) btn.textContent = 'Confirmar Eliminar (queda en historial)';
    return;
  }

  pendingDeleteId = null;
  const b = batches.find(item => item.id === batchId);
  if (!b) return;

  const now = new Date();
  b.previousStatus = b.status !== 'eliminado' ? b.status : 'completado';
  b.status = 'eliminado';
  b.deletedAtISO = now.toISOString();
  b.deletedDate = toInputDateStr(now);
  b.deletedTime = toInputTimeStr(now);
  b.deleteReason = reasonInput ? reasonInput.value.trim() : '';
  b.updatedAtISO = now.toISOString();

  persistBatches();
  pushCloudAction({ action: 'upsertBatch', batch: b });
  refreshAllViews();
  window.closeBatchModal();
  showToast(`Batch ${b.code} marcado como Eliminado (conservado en historial y estanque liberado).`);
};

window.restoreDeletedBatch = function restoreDeletedBatch(batchId) {
  const b = batches.find(item => item.id === batchId);
  if (!b || b.status !== 'eliminado') return;

  const targetStatus = b.previousStatus === 'macerando' && !getActiveBatchByTank(b.tank)
    ? 'macerando'
    : 'completado';

  b.status = targetStatus;
  b.updatedAtISO = new Date().toISOString();

  persistBatches();
  pushCloudAction({ action: 'upsertBatch', batch: b });
  refreshAllViews();
  showToast(`Batch ${b.code} restaurado (${targetStatus === 'macerando' ? `Estanque #${String(b.tank).padStart(2, '0')}` : 'Completado'}).`);
};

function renderPrintableBatchObject(rawBatch) {
  const b = normalizeBatchStages(rawBatch);
  const start = parseLocalDateTime(b.startDate, b.startTime);
  const end = parseLocalDateTime(b.endDate, b.endTime);
  const delTag = b.status === 'eliminado' ? ' · [ELIMINADO]' : '';
  document.getElementById('printable-sheet').innerHTML = `
    <div style="border:2px solid #222;padding:24px;border-radius:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #222;padding-bottom:12px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="background:#163623;padding:8px 12px;border-radius:8px;">
            <svg viewBox="0 0 644 437" style="height:36px;width:auto;display:block;" fill="#d4af5a">
              <use href="#pupuya-wordmark"></use>
            </svg>
          </div>
          <div>
            <h2 style="margin:0;">FICHA DE PRODUCCIÓN · ESTANQUE #${String(b.tank).padStart(2, '0')}${delTag}</h2>
            <p style="margin:2px 0 0;font-size:13px;">Batch: <strong>${escapeHtml(b.code)}</strong> · Agua: <strong>${b.ppm ?? 's/r'} PPM</strong></p>
          </div>
        </div>
        <div style="text-align:right;font-size:13px;">
          <div>Meta Final (20° GL): <strong>${fmtNum(b.litrosFinales, 2)} L</strong></div>
          <div>Agua Total Proceso: <strong>${fmtNum(b.aguaTotalL, 2)} L</strong></div>
        </div>
      </div>
      <p><strong>Inicio Maceración:</strong> ${formatFullDateES(start)} a las ${formatTime12h(start)} (${formatTime24h(start)})</p>
      <p><strong>Fin Maceración / Cocción (${b.macerationDays || 28}d):</strong> ${formatFullDateES(end)} a las ${formatTime12h(end)} (${formatTime24h(end)})</p>
      <hr/>
      <p><strong>ETAPA 1 (Maceración 40°):</strong> Alcohol 96%: <strong>${fmtNum(b.alcoholL, 2)} L</strong> + Agua E1: <strong>${fmtNum(b.aguaEtapa1L, 2)} L</strong> (${fmtNum(b.mezclaHidroInicialL, 2)} L) + Huesillos: <strong>${fmtNum(b.huesillosKg, 2)} kg</strong> → Rinde <strong>${fmtNum(b.maceradoNetoL, 2)} L</strong> (50%).</p>
      <p><strong>ETAPA 2 (Cocción):</strong> Mismos huesillos (${fmtNum(b.huesillosKg, 2)} kg) + Agua E2: <strong>${fmtNum(b.aguaEtapa2L, 2)} L</strong> + Azúcar: <strong>${fmtNum(b.azucarKg, 2)} kg</strong> → Rinde <strong>${fmtNum(b.caldoFrioNetoL, 2)} L</strong> caldo frío (50%).</p>
    </div>
  `;
}

window.printBatchSheet = function printBatchSheet(batchId) {
  const raw = batches.find(item => item.id === batchId);
  if (!raw) return;
  renderPrintableBatchObject(raw);
  window.print();
};

window.exportHistoryCSV = function exportHistoryCSV() {
  if (batches.length === 0) {
    showToast('No hay batches para exportar.');
    return;
  }
  const headers = ['Codigo', 'Fecha_Registro', 'Estanque', 'Estado', 'Fecha_Eliminacion', 'Motivo_Eliminacion', 'Dias_Maceracion', 'Litros_Finales', 'Pre_Filtracion', 'Huesillos_KG', 'Alcohol_96_Lts', 'Agua_Etapa1_Lts', 'Macerado_Neto_Lts', 'Agua_Etapa2_Coccion_Lts', 'Azucar_KG', 'Caldo_Frio_Lts', 'Agua_Total_Lts', 'Agua_PPM', 'Inicio_Fecha', 'Inicio_Hora', 'Fin_Fecha', 'Fin_Hora', 'Evaluacion_PPM', 'Notas_Evaluacion'];
  const rows = batches.map(normalizeBatchStages).map(b => [
    b.code, b.createdDate || b.startDate, b.tank, b.status,
    b.status === 'eliminado' ? `${b.deletedDate || ''} ${b.deletedTime || ''}`.trim() : '',
    b.deleteReason || '',
    b.macerationDays || 28,
    b.litrosFinales, b.litrosPreFilt, b.huesillosKg, b.alcoholL,
    b.aguaEtapa1L, b.maceradoNetoL, b.aguaEtapa2L, b.azucarKg, b.caldoFrioNetoL, b.aguaTotalL,
    b.ppm ?? '', b.startDate, b.startTime, b.endDate, b.endTime, b.evalRating || 'pendiente', b.evalNotes || ''
  ].map(v => `"${String(v).replace(/"/g, '""')}"`).join(','));
  downloadBlob('\uFEFF' + [headers.join(','), ...rows].join('\n'), `pupuya_batches_etapas_${toInputDateStr(new Date())}.csv`, 'text/csv;charset=utf-8;');
};

window.exportBackupJSON = function exportBackupJSON() {
  downloadBlob(JSON.stringify({ exportedAt: new Date().toISOString(), recipeParams, batches }, null, 2), `pupuya_respaldo_${toInputDateStr(new Date())}.json`, 'application/json');
};

window.importBackupJSON = function importBackupJSON(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (Array.isArray(parsed.batches)) {
        batches = parsed.batches.map(normalizeBatchStages);
        if (parsed.recipeParams) {
          recipeParams = Object.assign({}, DEFAULT_RECIPE, parsed.recipeParams);
          SafeStorage.set(STORAGE_KEY_PARAMS, recipeParams);
          syncRecipeInputs();
        }
        persistBatches();
        refreshAllViews();
        if (getEffectiveCloudUrl()) fullCloudSync(false);
        showToast(`Importados ${batches.length} batches.`);
      }
    } catch (_) {
      showToast('Archivo JSON inválido.');
    }
  };
  reader.readAsText(file);
};

function downloadBlob(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

window.switchTab = function switchTab(tab) {
  ['nuevo', 'estanques', 'historial'].forEach(t => {
    document.getElementById(`tab-panel-${t}`).classList.toggle('is-hidden', t !== tab);
    document.getElementById(`tab-btn-${t}`).classList.toggle('is-active', t === tab);
  });
  refreshAllViews();
};

function refreshKPIs() {
  const active = batches.filter(b => b.status === 'macerando');
  const occupied = new Set(active.map(b => Number(b.tank))).size;
  const liters = active.reduce((s, b) => s + (Number(b.litrosFinales) || 0), 0);
  const ready = active.filter(b => getMacerationProgress(b).state === 'listo').length;

  document.getElementById('kpi-free-tanks').textContent = `${Math.max(0, 30 - occupied)} / 30`;
  document.getElementById('kpi-active-batches').textContent = String(active.length);
  document.getElementById('kpi-active-liters').textContent = `${fmtNum(liters, liters % 1 === 0 ? 0 : 1)} L`;
  document.getElementById('badge-total-batches').textContent = String(batches.length);

  const readyEl = document.getElementById('badge-ready-tanks');
  if (ready > 0) {
    readyEl.textContent = `${ready} listo${ready > 1 ? 's' : ''}`;
    readyEl.classList.remove('is-hidden');
  } else {
    readyEl.classList.add('is-hidden');
  }
}

function refreshAllViews() {
  refreshKPIs();
  renderTankSelectors();
  window.recalculateForm();
  renderFullTanksGrid();
  window.renderHistory();
}

// ============================================================================
// MOTOR DE SINCRONIZACIÓN EN LA NUBE (GOOGLE SHEETS / APPS SCRIPT)
// ============================================================================
let cloudPinRequired = false;

function getEffectiveCloudUrl() {
  return String((cloudConfig && cloudConfig.scriptUrl) || DEFAULT_CLOUD_URL || '').trim();
}

function updateCloudIndicatorUI() {
  const note = document.getElementById('storage-indicator');
  const btnLbl = document.getElementById('cloud-btn-label');
  const url = getEffectiveCloudUrl();

  if (!url) {
    note.textContent = storageAvailable ? `Local (${batches.length} lotes)` : `Sesión (${batches.length} lotes)`;
    btnLbl.textContent = 'Conectar Nube Google Drive';
    return;
  }
  if (cloudPinRequired) {
    note.textContent = 'Protegido con clave';
    btnLbl.textContent = '🔒 Ingresar Clave / PIN';
    return;
  }
  if (cloudSyncInProgress) {
    note.textContent = 'Sincronizando con Google Drive...';
    btnLbl.textContent = 'Sincronizando...';
    return;
  }
  if (pendingCloudSync || pendingDeleteIds.length > 0) {
    note.textContent = 'Pendiente de conexión';
    btnLbl.textContent = 'Nube (Pendiente de red)';
    return;
  }
  note.textContent = lastCloudSyncTime ? `Sincronizado ${lastCloudSyncTime}` : 'Nube conectada';
  btnLbl.textContent = 'Nube Google Drive ✓';
}

function applyServerState(data) {
  cloudPinRequired = false;
  if (data && Array.isArray(data.batches)) {
    const delSet = new Set(pendingDeleteIds);
    batches = data.batches.filter(b => !delSet.has(b.id)).map(normalizeBatchStages);
    SafeStorage.set(STORAGE_KEY_BATCHES, batches);
  }
  if (data && data.recipeParams && typeof data.recipeParams === 'object') {
    recipeParams = Object.assign({}, DEFAULT_RECIPE, data.recipeParams);
    SafeStorage.set(STORAGE_KEY_PARAMS, recipeParams);
    syncRecipeInputs();
  }
  lastCloudSyncTime = toInputTimeStr(new Date());
  refreshAllViews();
}

async function pushCloudAction(payloadObj) {
  const url = getEffectiveCloudUrl();
  if (!url) return;

  if (payloadObj.action === 'deleteBatch' && payloadObj.id) {
    if (!pendingDeleteIds.includes(payloadObj.id)) {
      pendingDeleteIds.push(payloadObj.id);
      SafeStorage.set(STORAGE_KEY_PENDING_DELETES, pendingDeleteIds);
    }
  } else {
    pendingCloudSync = true;
    SafeStorage.set(STORAGE_KEY_PENDING_SYNC, true);
  }

  cloudSyncInProgress = true;
  updateCloudIndicatorUI();

  try {
    const body = Object.assign({}, payloadObj, { pin: cloudConfig.pin || '' });
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!data || !data.ok) {
      if (data && /PIN/i.test(data.error || '')) {
        cloudPinRequired = true;
        showToast('Ingresa tu Clave / PIN de Equipo para sincronizar.');
      }
      throw new Error((data && data.error) || 'Respuesta inválida del servidor.');
    }
    if (payloadObj.action === 'deleteBatch' && payloadObj.id) {
      pendingDeleteIds = pendingDeleteIds.filter(x => x !== payloadObj.id);
      SafeStorage.set(STORAGE_KEY_PENDING_DELETES, pendingDeleteIds);
    } else {
      pendingCloudSync = false;
      SafeStorage.set(STORAGE_KEY_PENDING_SYNC, false);
    }
    cloudSyncInProgress = false;
    applyServerState(data);
    updateCloudIndicatorUI();
  } catch (err) {
    cloudSyncInProgress = false;
    updateCloudIndicatorUI();
  }
}

async function fullCloudSync(showFeedback = false) {
  const url = getEffectiveCloudUrl();
  if (!url || cloudSyncInProgress) return;

  cloudSyncInProgress = true;
  updateCloudIndicatorUI();
  const detailEl = document.getElementById('cloud-status-detail');
  if (detailEl && showFeedback) detailEl.textContent = 'Conectando con Google Sheets...';

  try {
    // Primero procesar eliminaciones pendientes
    for (const delId of [...pendingDeleteIds]) {
      const delRes = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'deleteBatch', id: delId, pin: cloudConfig.pin || '' })
      });
      const delData = await delRes.json();
      if (!delData || !delData.ok) {
        if (delData && /PIN/i.test(delData.error || '')) cloudPinRequired = true;
        throw new Error((delData && delData.error) || 'Error al sincronizar eliminación.');
      }
      pendingDeleteIds = pendingDeleteIds.filter(x => x !== delId);
      SafeStorage.set(STORAGE_KEY_PENDING_DELETES, pendingDeleteIds);
    }

    // Si hay lotes locales o cambios pendientes, hacer syncAll; de lo contrario pull rápido
    let res;
    if (pendingCloudSync || batches.length > 0) {
      res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'syncAll',
          pin: cloudConfig.pin || '',
          batches
        })
      });
    } else {
      const sep = url.includes('?') ? '&' : '?';
      res = await fetch(`${url}${sep}action=pull&pin=${encodeURIComponent(cloudConfig.pin || '')}`);
    }

    const data = await res.json();
    if (!data || !data.ok) {
      if (data && /PIN/i.test(data.error || '')) {
        cloudPinRequired = true;
      }
      throw new Error((data && data.error) || 'Error de autenticación o formato.');
    }

    pendingCloudSync = false;
    SafeStorage.set(STORAGE_KEY_PENDING_SYNC, false);
    cloudSyncInProgress = false;
    applyServerState(data);
    updateCloudIndicatorUI();

    if (detailEl && showFeedback) {
      detailEl.textContent = `Conectado correctamente · ${batches.length} batches sincronizados en Google Sheets.`;
    }
    if (showFeedback) {
      showToast(`Sincronización exitosa con Google Drive (${batches.length} batches).`);
      window.closeCloudModal();
    }
  } catch (err) {
    cloudSyncInProgress = false;
    updateCloudIndicatorUI();
    if (cloudPinRequired) {
      cloudConfig.pin = '';
      SafeStorage.set(STORAGE_KEY_CLOUD, cloudConfig);
      enforceAppLockScreen('Se requiere tu clave de acceso (PIN_EQUIPO) para continuar.');
      return;
    }
    if (detailEl && showFeedback) {
      detailEl.textContent = `No se pudo conectar: verifica que la URL termine en /exec y tenga acceso "Cualquier persona". (${err.message || 'Error de red'})`;
    }
    if (showFeedback) {
      showToast('No se pudo conectar con la URL indicada. Revisa los permisos del Apps Script.');
    }
  }
}

window.openCloudModal = function openCloudModal() {
  document.getElementById('input-cloud-url').value = getEffectiveCloudUrl();
  document.getElementById('input-cloud-pin').value = cloudConfig.pin || '';
  document.getElementById('cloud-status-detail').textContent = cloudPinRequired
    ? '🔒 Esta base de datos está protegida con clave (PIN_EQUIPO). Ingresa tu clave abajo para desbloquear la sincronización en este equipo.'
    : (getEffectiveCloudUrl()
      ? `Nube configurada (${lastCloudSyncTime ? `última sinc. ${lastCloudSyncTime}` : 'lista para sincronizar'}).`
      : 'Aún no has pegado la URL /exec de tu planilla.');
  document.getElementById('cloud-modal-backdrop').classList.remove('is-hidden');
  if (cloudPinRequired) {
    setTimeout(() => document.getElementById('input-cloud-pin').focus(), 80);
  }
};

window.closeCloudModal = function closeCloudModal() {
  document.getElementById('cloud-modal-backdrop').classList.add('is-hidden');
};

window.saveAndTestCloudConfig = function saveAndTestCloudConfig() {
  const url = document.getElementById('input-cloud-url').value.trim();
  const pin = document.getElementById('input-cloud-pin').value.trim();
  cloudConfig = { scriptUrl: url, pin };
  SafeStorage.set(STORAGE_KEY_CLOUD, cloudConfig);
  updateCloudIndicatorUI();
  if (!url) {
    showToast('Se desactivó la sincronización en la nube (modo local activo).');
    window.closeCloudModal();
    return;
  }
  fullCloudSync(true);
};

window.manualCloudPull = function manualCloudPull() {
  if (!getEffectiveCloudUrl()) {
    showToast('Primero pega la URL /exec de tu Google Apps Script.');
    return;
  }
  fullCloudSync(true);
};

window.copyAppsScriptCode = function copyAppsScriptCode() {
  const code = `const SHEET_BATCHES = 'Batches';
const SHEET_PARAMS = 'Parametros';
const BATCH_HEADERS = ['ID_Unico','Codigo_Batch','Fecha_Registro','Hora_Registro','Estanque','Estado','Dias_Maceracion','Litros_Finales_20GL','Mezcla_PreFiltracion_20GL','Huesillos_Totales_KG','Alcohol_96_Lts','Agua_Etapa1_Maceracion_Lts','Mezcla_Hidro40_Inicial_Lts','Macerado_Neto_40GL_Lts','Agua_Etapa2_Coccion_Lts','Azucar_Coccion_KG','Caldo_Frio_Neto_Lts','Agua_Total_Proceso_Lts','Agua_PPM','Origen_Agua','Inicio_Maceracion_Fecha','Inicio_Maceracion_Hora','Fin_Maceracion_Fecha','Fin_Maceracion_Hora','Evaluacion_PPM','Litros_Reales_Obtenidos','Notas_Evaluacion','Notas_Batch','Actualizado_ISO','Datos_JSON'];

function ensureSheets_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let shB = ss.getSheetByName(SHEET_BATCHES);
  if (!shB) { shB = ss.insertSheet(SHEET_BATCHES); shB.appendRow(BATCH_HEADERS); shB.setFrozenRows(1); }
  else if (shB.getLastRow() === 0) { shB.appendRow(BATCH_HEADERS); shB.setFrozenRows(1); }
  let shP = ss.getSheetByName(SHEET_PARAMS);
  if (!shP) { shP = ss.insertSheet(SHEET_PARAMS); shP.getRange(1,1,3,2).setValues([['Clave','Valor'],['PIN_EQUIPO',''],['RECIPE_PARAMS_JSON','']]); shP.setFrozenRows(1); }
  return { shB, shP };
}
function verifyPin_(shP, pin) {
  const lr = shP.getLastRow(); if (lr < 2) return true;
  const rows = shP.getRange(2,1,lr-1,2).getValues();
  for (let i=0;i<rows.length;i++) {
    if (String(rows[i][0]).trim()==='PIN_EQUIPO') {
      const exp = String(rows[i][1]||'').trim();
      return !exp || String(pin||'').trim()===exp;
    }
  }
  return true;
}
function readRecipeParams_(shP) {
  const lr = shP.getLastRow(); if (lr < 2) return null;
  const rows = shP.getRange(2,1,lr-1,2).getValues();
  for (let i=0;i<rows.length;i++) {
    if (String(rows[i][0]).trim()==='RECIPE_PARAMS_JSON' && rows[i][1]) {
      try { return JSON.parse(String(rows[i][1])); } catch(_) { return null; }
    }
  }
  return null;
}
function writeRecipeParams_(shP, rp) {
  if (!rp) return;
  const lr = Math.max(1, shP.getLastRow());
  const rows = lr>=2 ? shP.getRange(2,1,lr-1,2).getValues() : [];
  for (let i=0;i<rows.length;i++) {
    if (String(rows[i][0]).trim()==='RECIPE_PARAMS_JSON') { shP.getRange(i+2,2).setValue(JSON.stringify(rp)); return; }
  }
  shP.appendRow(['RECIPE_PARAMS_JSON', JSON.stringify(rp)]);
}
function fmtDate_(v){ return (v && Object.prototype.toString.call(v)==='[object Date]' && !isNaN(v.getTime())) ? Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd') : String(v||'').trim(); }
function fmtTime_(v){ return (v && Object.prototype.toString.call(v)==='[object Date]' && !isNaN(v.getTime())) ? Utilities.formatDate(v, Session.getScriptTimeZone(), 'HH:mm') : String(v||'').trim(); }
function readAllBatches_(shB) {
  const lr = shB.getLastRow(); if (lr < 2) return [];
  const data = shB.getRange(2,1,lr-1,BATCH_HEADERS.length).getValues();
  const out = [];
  for (let i=0;i<data.length;i++) {
    const r = data[i]; const id = String(r[0]||'').trim(); if (!id) continue;
    let base = {}; if (r[29]) { try { base = JSON.parse(String(r[29])); } catch(_){} }
    const numOrNull = v => (v===''||v===null||v===undefined||isNaN(Number(v))) ? null : Number(v);
    out.push(Object.assign({}, base, {
      id, code: String(r[1]||base.code||''), createdDate: fmtDate_(r[2])||base.createdDate||'', createdTime: fmtTime_(r[3])||base.createdTime||'',
      tank: Number(r[4]||base.tank||1), status: String(r[5]||base.status||'macerando'), macerationDays: Number(r[6]||base.macerationDays||28),
      litrosFinales: Number(r[7]||base.litrosFinales||34), litrosPreFilt: Number(r[8]||base.litrosPreFilt||42),
      huesillosKg: Number(r[9]||base.huesillosKg||12.5), alcoholL: Number(r[10]||base.alcoholL||10.42),
      aguaEtapa1L: Number(r[11]||base.aguaEtapa1L||14.58), mezclaHidroInicialL: Number(r[12]||base.mezclaHidroInicialL||25),
      maceradoNetoL: Number(r[13]||base.maceradoNetoL||21), aguaEtapa2L: Number(r[14]||base.aguaEtapa2L||42),
      azucarKg: Number(r[15]||base.azucarKg||9), caldoFrioNetoL: Number(r[16]||base.caldoFrioNetoL||21),
      aguaTotalL: Number(r[17]||base.aguaTotalL||56.58), ppm: numOrNull(r[18]!==''?r[18]:base.ppm),
      waterSource: String(r[19]!==''?r[19]:(base.waterSource||'')), startDate: fmtDate_(r[20])||base.startDate||'',
      startTime: fmtTime_(r[21])||base.startTime||'13:00', endDate: fmtDate_(r[22])||base.endDate||'',
      endTime: fmtTime_(r[23])||base.endTime||'13:00', evalRating: String(r[24]||base.evalRating||'pendiente'),
      evalRealLiters: numOrNull(r[25]!==''?r[25]:base.evalRealLiters), evalNotes: String(r[26]!==''?r[26]:(base.evalNotes||'')),
      notes: String(r[27]!==''?r[27]:(base.notes||'')), updatedAtISO: String(r[28]||base.updatedAtISO||'')
    }));
  }
  return out;
}
function batchToRow_(b) {
  const upd = b.updatedAtISO || new Date().toISOString();
  const cp = Object.assign({}, b, { updatedAtISO: upd });
  return [String(b.id||''),String(b.code||''),"'"+String(b.createdDate||''),"'"+String(b.createdTime||''),Number(b.tank||1),String(b.status||'macerando'),Number(b.macerationDays||28),Number(b.litrosFinales||0),Number(b.litrosPreFilt||0),Number(b.huesillosKg||0),Number(b.alcoholL||0),Number(b.aguaEtapa1L||0),Number(b.mezclaHidroInicialL||0),Number(b.maceradoNetoL||0),Number(b.aguaEtapa2L||0),Number(b.azucarKg||0),Number(b.caldoFrioNetoL||0),Number(b.aguaTotalL||0),b.ppm!==null&&b.ppm!==undefined?Number(b.ppm):'',String(b.waterSource||''),"'"+String(b.startDate||''),"'"+String(b.startTime||''),"'"+String(b.endDate||''),"'"+String(b.endTime||''),String(b.evalRating||'pendiente'),b.evalRealLiters!==null&&b.evalRealLiters!==undefined?Number(b.evalRealLiters):'',String(b.evalNotes||''),String(b.notes||''),upd,JSON.stringify(cp)];
}
function upsertBatchRow_(shB, b) {
  const lr = shB.getLastRow();
  if (lr >= 2) {
    const ids = shB.getRange(2,1,lr-1,1).getValues();
    for (let i=0;i<ids.length;i++) {
      if (String(ids[i][0]).trim()===String(b.id).trim()) { shB.getRange(i+2,1,1,BATCH_HEADERS.length).setValues([batchToRow_(b)]); return; }
    }
  }
  shB.insertRowBefore(2); shB.getRange(2,1,1,BATCH_HEADERS.length).setValues([batchToRow_(b)]);
}
function deleteBatchRow_(shB, id) {
  const lr = shB.getLastRow(); if (lr < 2) return;
  const ids = shB.getRange(2,1,lr-1,1).getValues();
  for (let i=ids.length-1;i>=0;i--) { if (String(ids[i][0]).trim()===String(id).trim()) { shB.deleteRow(i+2); return; } }
}
function jsonOut_(o){ return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function doGet(e) {
  try {
    const { shB, shP } = ensureSheets_();
    if (!verifyPin_(shP, e && e.parameter ? e.parameter.pin : '')) return jsonOut_({ ok:false, error:'PIN incorrecto' });
    return jsonOut_({ ok:true, recipeParams: readRecipeParams_(shP), batches: readAllBatches_(shB) });
  } catch(err){ return jsonOut_({ ok:false, error:String(err) }); }
}
function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const { shB, shP } = ensureSheets_();
    const p = JSON.parse((e && e.postData && e.postData.contents) ? e.postData.contents : '{}');
    if (!verifyPin_(shP, p.pin)) return jsonOut_({ ok:false, error:'PIN incorrecto' });
    if (p.action==='upsertBatch' && p.batch) upsertBatchRow_(shB, p.batch);
    else if (p.action==='deleteBatch' && p.id) deleteBatchRow_(shB, p.id);
    else if (p.action==='saveParams' && p.recipeParams) writeRecipeParams_(shP, p.recipeParams);
    else if (p.action==='syncAll') {
      if (p.recipeParams) writeRecipeParams_(shP, p.recipeParams);
      const map = {}; readAllBatches_(shB).forEach(x => { map[x.id]=x; });
      (p.batches||[]).forEach(inc => { if (inc && inc.id && (!map[inc.id] || String(inc.updatedAtISO||'')>=String(map[inc.id].updatedAtISO||''))) upsertBatchRow_(shB, inc); });
    }
    return jsonOut_({ ok:true, recipeParams: readRecipeParams_(shP), batches: readAllBatches_(shB) });
  } catch(err){ return jsonOut_({ ok:false, error:String(err) }); }
  finally { lock.releaseLock(); }
}`;

  const fallbackCopy = () => {
    const ta = document.createElement('textarea');
    ta.value = code;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
    showToast('Código Apps Script copiado al portapapeles.');
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).then(() => showToast('Código Apps Script copiado al portapapeles.')).catch(fallbackCopy);
  } else {
    fallbackCopy();
  }
};

function initInstallBanner() {
  const banner = document.getElementById('pwa-install-banner');
  const txt = document.getElementById('pwa-install-text');
  const btnInstall = document.getElementById('btn-pwa-install-now');
  const btnDismiss = document.getElementById('btn-pwa-dismiss');
  if (!banner || !txt) return;

  const isStandalone = Boolean(window.navigator.standalone)
    || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  if (isStandalone) return;
  if (SafeStorage.get('pupuya_install_dismissed_v1')) return;

  if (btnDismiss) {
    btnDismiss.onclick = () => {
      banner.classList.add('is-hidden');
      SafeStorage.set('pupuya_install_dismissed_v1', true);
    };
  }

  const ua = navigator.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  if (isIOS) {
    txt.innerHTML = '<strong>Instala Pupuya como App en tu iPhone (para que abra directo sin Safari):</strong><br/>1) En Safari toca <span class="install-inline-icon">⬆️ Compartir</span> abajo (o <span class="install-inline-icon">•••</span> → Compartir) &nbsp;·&nbsp; 2) Baja por la lista y toca <span class="install-inline-icon">＋ Agregar a inicio</span> → <strong>Agregar</strong>. Luego ábrela siempre desde el ícono <strong>Pupuya</strong> en tu pantalla.';
    banner.classList.remove('is-hidden');
    return;
  }

  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
    txt.innerHTML = '<strong>Instala la App Pupuya en este equipo:</strong> quedará con su ícono propio en tu pantalla y abrirá a pantalla completa sin navegador.';
    if (btnInstall) {
      btnInstall.classList.remove('is-hidden');
      btnInstall.onclick = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        banner.classList.add('is-hidden');
      };
    }
    banner.classList.remove('is-hidden');
  });
}

const STORAGE_KEY_PIN_VERIFIED = 'pupuya_pin_verified_v1';

function showAppUnlocked() {
  const lockEl = document.getElementById('auth-lock-screen');
  const shellEl = document.getElementById('main-app-shell');
  if (lockEl) lockEl.classList.add('is-hidden');
  if (shellEl) shellEl.classList.remove('is-hidden');
  SafeStorage.set(STORAGE_KEY_PIN_VERIFIED, true);
}

function enforceAppLockScreen(errorMsg = '') {
  const lockEl = document.getElementById('auth-lock-screen');
  const shellEl = document.getElementById('main-app-shell');
  const errEl = document.getElementById('lock-error-msg');
  const batchModal = document.getElementById('batch-modal-backdrop');
  const cloudModal = document.getElementById('cloud-modal-backdrop');

  if (shellEl) shellEl.classList.add('is-hidden');
  if (batchModal) batchModal.classList.add('is-hidden');
  if (cloudModal) cloudModal.classList.add('is-hidden');
  if (lockEl) lockEl.classList.remove('is-hidden');
  SafeStorage.set(STORAGE_KEY_PIN_VERIFIED, false);

  if (errEl) {
    if (errorMsg) {
      errEl.textContent = errorMsg;
      errEl.classList.remove('is-hidden');
    } else {
      errEl.classList.add('is-hidden');
    }
  }
}

window.toggleLockPinVisibility = function toggleLockPinVisibility() {
  const inp = document.getElementById('input-lock-pin');
  const btn = document.getElementById('btn-toggle-pin-eye');
  if (!inp || !btn) return;
  if (inp.type === 'password') {
    inp.type = 'text';
    btn.textContent = 'Ocultar';
  } else {
    inp.type = 'password';
    btn.textContent = 'Ver';
  }
};

window.lockAppSession = function lockAppSession() {
  cloudConfig.pin = '';
  SafeStorage.set(STORAGE_KEY_CLOUD, cloudConfig);
  SafeStorage.set(STORAGE_KEY_PIN_VERIFIED, false);
  const inp = document.getElementById('input-lock-pin');
  if (inp) inp.value = '';
  enforceAppLockScreen('');
};

window.submitLockScreenPin = async function submitLockScreenPin(event) {
  if (event) event.preventDefault();
  const inp = document.getElementById('input-lock-pin');
  const btn = document.getElementById('btn-unlock-submit');
  const errEl = document.getElementById('lock-error-msg');
  const pin = inp ? inp.value.trim() : '';

  if (!pin) {
    if (errEl) {
      errEl.textContent = 'Por favor escribe tu clave de acceso.';
      errEl.classList.remove('is-hidden');
    }
    return;
  }

  const url = getEffectiveCloudUrl();
  if (!url) {
    showAppUnlocked();
    return;
  }

  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Verificando clave...';
  }
  if (errEl) errEl.classList.add('is-hidden');

  try {
    let res;
    if (batches.length > 0 || pendingCloudSync) {
      res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'syncAll',
          pin,
          batches
        })
      });
    } else {
      const sep = url.includes('?') ? '&' : '?';
      res = await fetch(`${url}${sep}action=pull&pin=${encodeURIComponent(pin)}`);
    }

    const data = await res.json();
    if (!data || !data.ok) {
      throw new Error((data && data.error) || 'Clave incorrecta.');
    }

    cloudConfig.pin = pin;
    SafeStorage.set(STORAGE_KEY_CLOUD, cloudConfig);
    cloudPinRequired = false;
    pendingCloudSync = false;
    SafeStorage.set(STORAGE_KEY_PENDING_SYNC, false);
    applyServerState(data);
    updateCloudIndicatorUI();
    if (inp) inp.value = '';
    showAppUnlocked();
    initInstallBanner();
    showToast('Acceso autorizado · Sincronizado con Google Drive.');
  } catch (err) {
    if (errEl) {
      errEl.textContent = /PIN/i.test(err.message || '')
        ? 'Clave incorrecta. Verifica el valor de PIN_EQUIPO en la pestaña Parametros de tu planilla.'
        : `No se pudo verificar (${err.message || 'revisa tu conexión a internet'}).`;
      errEl.classList.remove('is-hidden');
    }
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'Desbloquear Aplicación';
    }
  }
};

async function checkInitialGate() {
  const url = getEffectiveCloudUrl();
  if (!url) {
    showAppUnlocked();
    initInstallBanner();
    return;
  }

  // Si este equipo ya desbloqueó antes con su clave guardada, entra directo y valida en segundo plano
  if (cloudConfig.pin && SafeStorage.get(STORAGE_KEY_PIN_VERIFIED)) {
    showAppUnlocked();
    initInstallBanner();
    fullCloudSync(false);
    return;
  }

  // Si no tiene clave guardada, probamos silenciosamente por si PIN_EQUIPO estuviera vacío;
  // mientras tanto la pantalla permanece 100% bloqueada.
  enforceAppLockScreen('');
  const sub = document.getElementById('lock-subtitle');
  if (sub) sub.textContent = 'Verificando seguridad con Google Drive...';
  try {
    const sep = url.includes('?') ? '&' : '?';
    const res = await fetch(`${url}${sep}action=pull&pin=`);
    const data = await res.json();
    if (data && data.ok) {
      applyServerState(data);
      updateCloudIndicatorUI();
      showAppUnlocked();
      initInstallBanner();
      return;
    }
  } catch (_) {}

  if (sub) {
    sub.textContent = 'Ingresa tu clave privada (PIN_EQUIPO) para acceder al control de producción.';
  }
  const inp = document.getElementById('input-lock-pin');
  if (inp) setTimeout(() => inp.focus(), 80);
}

document.addEventListener('DOMContentLoaded', () => {
  batches = batches.map(normalizeBatchStages);
  syncRecipeInputs();
  const now = new Date();
  document.getElementById('input-fecha-inicio').value = toInputDateStr(now);
  document.getElementById('input-hora-inicio').value = '13:00';
  document.getElementById('input-codigo-batch').value = generateNextBatchCode();
  window.selectFirstFreeTank();
  window.setMacerationDays(28);
  window.updatePpmBadge();
  persistBatches();
  refreshAllViews();

  checkInitialGate();

  window.addEventListener('online', () => {
    if (getEffectiveCloudUrl() && SafeStorage.get(STORAGE_KEY_PIN_VERIFIED)) fullCloudSync(false);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && getEffectiveCloudUrl() && SafeStorage.get(STORAGE_KEY_PIN_VERIFIED)) {
      fullCloudSync(false);
    }
  });
  setInterval(() => {
    if (document.visibilityState === 'visible' && getEffectiveCloudUrl() && SafeStorage.get(STORAGE_KEY_PIN_VERIFIED)) {
      fullCloudSync(false);
    }
  }, 45000);
});

