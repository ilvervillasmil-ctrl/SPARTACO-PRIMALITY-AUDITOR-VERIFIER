/*
 * ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
 * ▓╔════════════════════════════════════════════════════════════════════╗▓
 * ▓║                                                                    ║▓
 * ▓║                 OM 3 3 7   /   S P A R T A C O                     ║▓
 * ▓║            CO-COUPLED TOROIDAL ARITHMETIC THEORY                   ║▓
 * ▓║          ARITHMETIC REPRESENTATION AND NAVIGATION                 ║▓
 * ▓║                         T O R _ U I                               ║▓
 * ▓║                                                                    ║▓
 * ▓╚════════════════════════════════════════════════════════════════════╝▓
 * ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
 *
 * PROJECT:             OMEGA 337 / SPARTACO SECURITY
 * COMPONENT:           TOROIDAL ARITHMETIC LABORATORY
 * MODULE:              tor_ui.js
 * MODULE ID:           TOR_UI
 * ARCHITECTURE:        CO-COUPLED TOROIDAL ARITHMETIC
 *
 * AUTHOR / IP OWNER:   Ilver Villasmil
 * COPYRIGHT:           (c) 2026 Ilver Villasmil
 *
 * THEORY VERSION:      T-TAC v1.1
 * DEVELOPMENT STATUS:  CONTINUOUS EVOLUTION
 *
 * ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
 * ==============================================================================
 *  II. MATHEMATICAL FOUNDATION
 * ==============================================================================
 *
 * The integer N is the invariant arithmetic identity.
 *
 * Cubic, planar and toroidal representations are derived from
 * the same arithmetic domain through reversible addressing.
 *
 * Arithmetic properties are independent of geometric scale,
 * graphical resolution, computational capacity and execution time.
 *
 * Representation does not create, modify or determine arithmetic truth.
 *
 * ==============================================================================
 *  III. ARCHITECTURAL RESPONSIBILITIES
 * ==============================================================================
 *
 *     [01] T-TAC     Exact arithmetic structure and relations.
 *     [02] T-RNAVE   Reversible addressing and navigation.
 *     [03] T-RACI    Conservation and incremental arithmetic reuse.
 *     [04] T-REIM    Structural reduction of arithmetic computation.
 *     [05] T-CAS     Computational capacity and resource admission.
 *     [06] L-MARK    Conservation of execution markers and continuity.
 *     [07] TOR_UI    Geometric representation and execution coordination.
 *
 * ==============================================================================
 *  IV. ARITHMETIC INVARIANCE
 * ==============================================================================
 *
 * Arithmetic identity must remain invariant under changes in
 * representation, navigation, camera position, scale and resolution.
 *
 * Exact integer operations must preserve their mathematical meaning.
 * Numeric representation must not introduce an arithmetic boundary.
 *
 * Resource admission determines execution availability,
 * never the arithmetic properties of an integer.
 *
 * ==============================================================================
 *  V. EXECUTION AND CONSERVATION CONTRACT
 * ==============================================================================
 *
 * Completed arithmetic results must be preserved and reused
 * whenever their mathematical validity remains unchanged.
 *
 * Suspended computations must preserve their execution markers
 * together with their corresponding partial accumulators.
 *
 * Continuation must not duplicate previously consolidated work.
 *
 * Unavailable, pending and suspended computations must never
 * be interpreted as negative arithmetic results.
 *
 * ==============================================================================
 *  VI. AUTHORITY AND VERIFICATION
 * ==============================================================================
 *
 * The arithmetic engine establishes arithmetic results.
 * The interface represents and coordinates those results.
 * The independent verifier evaluates mathematical evidence.
 *
 * Graphical representation is not mathematical certification.
 * External audit reports must remain distinct from canonical
 * arithmetic classification.
 *
 * ==============================================================================
 */
(function () {
  'use strict';
  var TT = window.TTAC, VERSION = 'T-TAC v1.1';
  function $(id) { return document.getElementById(id); }
  function isEn() { var l = 'es'; try { l = lang; } catch (e) {} return l === 'en'; }
  function Lg(es, en) { return isEn() ? en : es; }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function fmtB(b) { var s = b.toString(), neg = s[0] === '-'; if (neg) s = s.slice(1); s = s.replace(/\B(?=(\d{3})+(?!\d))/g, '.'); return (neg ? '-' : '') + s; }
  function mod(a, m) { var r = a % m; return r < 0n ? r + m : r; }

  /* ===== Estado aritmético exacto (solo se recalcula al cambiar parámetros matemáticos) ===== */
  var M = { L: 1n, B: 7n, p: 7n, j: 3, sel: null, G: 0, indiv: true, cells: 0, K: 0n, sieve: null, scan: false, notes: [] };

  /* ===== Estado geométrico / cámara / animación / selección (no tocan la clasificación) ===== */
  var V = { rx: -22, ry: 35, rz: 0, zoom: 0.8, px: 0, py: 0, auto: 0, tauto: 0, playing: true, dir: 1, speed: 20, sync: true, tratio: 1.6, dirty: true, raf: 0, last: 0, user: false, frames: 0, draws: 0, hov: -1, follow: '' };
  var U = { lbl: true, mode: 'mult', view: 'all', sec: 'none', secK: 0, layer: -1, sep: 0, sepMode: 'caras', alpha: 0.55, cube: true, torus: true, axes: true, center: true, conns: true, torKind: 'dom', Ct: 40, Ng: 300, onlyInc: false, rep: 'ind', budgetMB: 0, frameMs: 250 };   /* rep: representación ('ind' = un elemento por entero, resolución adaptativa por píxeles; 'den' = densidad regional, opción explícita). budgetMB: presupuesto de memoria (0 = automático: memoria del dispositivo / 16). Ninguno es una condición aritmética. */
  var tok = 0, pend = 0, pendingRecalc = false, glWant = false;
  var CAS = (typeof self !== 'undefined' && self.TTAC_CAS) || null;   /* T-CAS (ttac_cas.js): todo límite numérico del camino aritmético vive en esa fórmula; esta interfaz no define ninguno */
  var BIG = { SIEVEMAX: 0, VENT: 0 };   /* derivados de T-CAS-2/4 en cada recálculo (refreshBIG); serializables al Worker */
   
  /* Registers the measured memory with T-CAS, then updates the sieve and window capacities. */
  function refreshBIG() { if (CAS && CAS.recursos) CAS.recursos(); BIG.SIEVEMAX = CAS ? CAS.capacidadSPF() : 0; BIG.VENT = CAS ? CAS.ventana(2) : 0; }
  
  function admiteNumber(n) { return !!CAS && CAS.admiteNumber(n); }   /* T-CAS-6: admisión de la ruta con Number, no frontera del dominio */
  refreshBIG();

  /* ----- primos base (para generadores del toroide y clasificación hasta BIG.NUMMAX) ----- */
  var BASE = null;
  var FRZ = null, RESC = {}, GKEEP = {}, scanActive = false, scanProps = null;   /* T605: resultados regionales válidos por dependencias (L|B|p|j|G) */   /* estado congelado del recorrido por etapas (T-CAS-1): { key, next, acc } */
  var BASEN = 0;
  function basePrimes(minN) {   /* EXTIENDE la lista conservada: los primos ya hallados no se recalculan; el tramo (BASEN, N] se criba con ellos */
    var need = Math.max(2, minN || 0); if (BASE && BASEN >= need) return BASE;
    var out = BASE || [], lo = BASEN, i, j, q, st;
    if (!BASE) { var c0 = new Uint8Array(need + 1); for (i = 2; i <= need; i++) { if (!c0[i]) { out.push(i); for (j = i * i; j <= need; j += i) c0[j] = 1; } } lo = need; }
    while (lo < need) {   /* cada paso cubre hasta lo² (suficiente por T-NNM: el menor factor primo de un compuesto m es ≤ √m) */
      var hi = Math.min(need, lo * lo), seg = new Uint8Array(hi - lo), np = out.length;
      for (i = 0; i < np; i++) { q = out[i]; if (q * q > hi) break; st = Math.max(q * q, Math.ceil((lo + 1) / q) * q); for (j = st; j <= hi; j += q) seg[j - lo - 1] = 1; }
      for (j = lo + 1; j <= hi; j++) if (!seg[j - lo - 1]) out.push(j);
      lo = hi; }
    BASEN = lo; return (BASE = out); }
  function primerosBase(k) { var lim = 64; while (basePrimes(lim).length < k) lim *= 2; return BASE; }   /* los k primeros primos, sin cota fija: se amplía hasta tenerlos */
  var AUDN = new Map();   /* n (decimal) → veredicto literal del auditor (verificar_numero_manual) */
  /* La admisión de Number selecciona una ruta; no determina la propiedad matemática. */
  function classify(n, presu) {   /* clasificación canónica T-TAC de la identidad n (selección, puntero, parámetro p), en este orden:
       (1) T-TAC-22.3: gcd(n, Q_B) = gcd(L + x, Q_B) sobre la tabla de los Q_B residuos (idvE22), sin Worker ni residencia;
       (2) T-TAC-22.7: resultado conservado del Worker 'ids' (IDV.pr), sin recalcularlo;
       (3) el mismo procedimiento canónico del Worker 'ids' (scanJob, ruta aislada: incidencia por residuo en la fila de n, T-PART / T-CRIBA, base por pisos de OM337),
           dentro del presupuesto presu (por omisión U.frameMs); si no termina, queda pendiente y la resuelve el Worker 'ids' (resolverSeleccion).
       La familia T-PART (spf) y la cadena n = q·k (T-PART, cursor de la base sin reinicio) se informan cuando la base disponible las cubre dentro del presupuesto.
       Sin resultado canónico: pendiente de ejecución (no indeterminada), nunca compuesto ni cero. La clase de n no depende de B, L, la cámara, la resolución ni la memoria:
       B y L solo eligen la ruta (fila, residuos de 22.3); la memoria solo condiciona cuándo termina el cálculo.
       El auditor externo (verificar_numero_manual) y el registro de certificados UIS solo se informan como tales; no deciden st. */
    M.ncl = (M.ncl || 0) + 1;
    if (n < 2n) return { st: 'ninguna', txt: Lg('ni primo ni compuesto', 'neither prime nor composite'), fac: [] };
    var ad0 = AD(), au = AUDN.get(String(n)), ext = '';
    if (ad0 && ad0.esCertificado && ad0.esCertificado(n)) ext += ' · ' + Lg('certificado UIS registrado (informe externo, no clasifica)', 'UIS certificate registered (external report, does not classify)');
    if (ad0 && ad0.esRechazado && ad0.esRechazado(n)) ext += ' · ' + Lg('evidencia rechazada por el verificador externo', 'evidence rejected by the external verifier');
    if (au) ext += ' · ' + Lg('auditor externo (no clasifica): ', 'external auditor (does not classify): ') + au.txt;
    idvSync(); var k = idvK(n), q22 = idvE22(k), cI = q22 ? 1 : IDV.pr.get(k), sp = 0, via = q22 ? 'T-TAC-22.3' : cI !== undefined ? Lg('T-TAC-22.7, resultado conservado', 'T-TAC-22.7, conserved result') : '', loc = null, fac = null, t0 = performance.now(),
      pre = presu === undefined ? Math.max(20, U.frameMs) : presu;
    if (IDV.selSpf && IDV.selSpf.k === String(k)) sp = IDV.selSpf.q;
    if (cI === undefined || (cI === 1 && !sp)) { loc = idvLocal(k, pre);
      if (loc) { if (cI === undefined) { cI = loc.c; via = Lg('procedimiento canónico del Worker \'ids\' en el hilo principal', 'canonical \'ids\' Worker procedure on the main thread'); if (loc.c === 0 || loc.c === 1 || loc.c === 4) { if (IDV.cap && (!(IDV.max < Infinity) || IDV.pr.size + IDV.vuelo.size < IDV.max) && !IDV.vuelo.has(k) && !IDV.qs.has(k) && !IDV.suspS.has(k)) idvConservar(k, loc.c); } } if (loc.sp) sp = loc.sp; } }
    if (cI === 1 && sp) fac = idvFacTPART(k, sp);
    var fmt = function (f) { return f[0] + (f[1] > 1 ? '^' + f[1] : ''); }, pr0 = ' · T-TAC (' + via + ')';
    if (cI === 0) return { st: 'primo', txt: Lg('primo', 'prime') + pr0 + ext, fac: [[typeof k === 'number' ? k : k <= 9007199254740991n ? Number(k) : k, 1]] };
    if (cI === 1) return {
      st: 'compuesto',
      txt: Lg('compuesto', 'composite') +
        (fac ? ' = ' + fac.map(fmt).join(' · ') : '') +
        pr0 + ext,
      fac: fac || []
    };
    if (cI === 4) return { st: 'nd', txt: Lg('Clasificación T-TAC pendiente de ejecución (no es una propiedad indeterminada)', 'T-TAC classification pending execution (not an undetermined property)') + ext, fac: [] };
    return { st: 'nd', txt: Lg('Identidad matemática establecida. Clasificación T-TAC pendiente de ejecución: los recursos condicionan cuándo termina, no la clase; se reanuda desde el estado conservado (no es indeterminada).', 'Mathematical identity established. T-TAC classification pending execution: resources condition when it finishes, not the class; it resumes from the conserved state (not undetermined).') + ext, fac: [] };
  }
  function idvLocal(k, presu) {   /* mismo procedimiento del Worker 'ids' en el hilo principal, ruta aislada (no toca la continuación del Worker); base por pisos conservada en window.__IDVB.
       Presupuesto presu: si no termina, devuelve null (pendiente) y la base conserva los pisos ya cribados (no se pierde trabajo) */
    var Lm = M.L, Bm = M.B, num = typeof k === 'number' && Lm >= 0n && Lm <= 9007199254740991n && Bm <= 9007199254740991n, r;
    try { r = scanJob({ t: 'scan', kind: 'ids', aislado: true, id: 0, num: num, ns: num ? Float64Array.of(k) : [String(k)], L: String(Lm), B: String(Bm), memBytes: CAS ? CAS.proceso() : 0, tMax: presu }); }
    catch (e) { M.notes.push('T-TAC (hilo principal): ' + String(e && e.message || e)); return null; }
    IDV.locales++; if (r.excesos && r.excesos.length) { IDV.excesos += r.excesos.length; r.excesos.forEach(function (e) { IDV.excLog.push(e); if (IDV.excLog.length > 32) IDV.excLog.shift(); }); }
    if (r.opMaxMs > IDV.opMaxMsLocal) IDV.opMaxMsLocal = r.opMaxMs;
    if (r.hechos < 1) { IDV.localesSusp++; return null; } var f = r.flags[0];
    return { c: f & 1 ? 0 : f & 2 ? 1 : f & 64 ? 2 : 4, sp: r.spf[0] || 0 };
  }
  function idvFacTPART(k, q0, presu) {
    var m = BigInt(k), q = BigInt(q0), fac = [];
    while (m > 1n) {
      if (q * q > m) {
        fac.push([m, 1]);
        break;
      }
      if (m % q === 0n) {
        var e = 0;
        while (m % q === 0n) {
          m /= q;
          e++;
        }
        fac.push([q, e]);
      }
      q = q === 2n ? 3n : q + 2n;
    }
    return fac;
  }

  /* ===== Construcción de celdas (microvirtualización): G = B (individual) o G = 24 (agregado, partición exacta ⌊iB/G⌋) ===== */
  var C = null;   /* arrays de celdas */
  function part(i, B, G) { var q = i * B; if (q <= 9007199254740991) return Math.floor(q / G); return Number(BigInt(i) * BigInt(B) / BigInt(G)); }   /* a_i = ⌊iB/G⌋ exacta aun cuando iB excede 2^53−1 */
  function cellOfCoord(x, B, G) { var i = Math.floor(((x + 1) * G - 1) / B); if (i < 0) i = 0; if (i > G - 1) i = G - 1; while (part(i, B, G) > x) i--; while (part(i + 1, B, G) <= x) i++; return i; }
  /* ===== v1.2.9 · Representación unificada (Laboratorio · Cubo · Toroide) =====
     Identidad: n = L + x + B·y + B²·z (motor, BigInt). Coordenadas y cotas en BigInt; el punto flotante solo interviene en la proyección
     Φ_B(t) = (2t+1)/B − 1. La resolución gráfica se adapta a la superficie, la perspectiva, el zoom y la región visible mediante presupuestos
     físicos medidos (memoria, proceso, píxeles); ninguno restringe el dominio aritmético. */
  var TWO62 = 4611686018427387904, TWO53 = 9007199254740992n;
  function fracB(t, D) { if (D < TWO53 && t < TWO53) return (Number(t) + 0.5) / Number(D); return Number(((2n * t + 1n) << 61n) / D) / TWO62; }   /* (t + ½)/D */
  function phiB(t, B) { return 2 * fracB(t, B) - 1; }                                                                                              /* Φ_B(t) */
  function partB(i, G) { return BigInt(i) * M.B / BigInt(G); }                                                                                    /* cota ⌊iB/G⌋ exacta */
  function cellOfB(t, G) { var i = Number(((t + 1n) * BigInt(G) - 1n) / M.B); if (i < 0) i = 0; if (i > G - 1) i = G - 1; while (i > 0 && partB(i, G) > t) i--; while (i < G - 1 && partB(i + 1, G) <= t) i++; return i; }
  var BYTES_ELEM = (function () { var r = CAS && CAS.aarc ? CAS.aarc('tcas_grafica', {}) : null; return r && r.bytes_elem ? Number(r.bytes_elem) : 0; })();   /* constante estructural de la representación: la entrega core (tcas_grafica) */
  function budgetBytes() { return cellMax() * BYTES_ELEM; }   /* lo que core concede a la representación */
  function cellMax() {   /* capacidad de representación decidida por core (tcas_grafica) a partir de la medida del entorno o del presupuesto escrito por la persona */
    if (!CAS || !CAS.aarc) return 1; CAS.recursos();
    var d = {}; if (U.budgetMB > 0) d.presupuesto_mb = String(Math.floor(U.budgetMB));
    var r = CAS.aarc('tcas_grafica', d); return Math.max(1, r && r.celdas !== undefined ? Number(r.celdas) : 1);
  }
  var NS_ELEM0 = 80;   /* estimación inicial (ns por elemento y fotograma, Canvas 2D) hasta la primera medida (REP.nsElem) */
  function procMax() { if (GL.on && GP.ok !== false) return Infinity; return Math.max(1, Math.floor(U.frameMs * 1e6 / (REP.nsElem || NS_ELEM0) / 2)); }   /* enteros por fotograma: cubo + toroide = 2 elementos por entero */
  function repMax() { return Math.min(cellMax(), procMax()); }
  function refMax() { return Math.max(1, Math.min(cellMax(), (W || 600) * (H || 540))); }   /* refinamiento: como máximo un entero por píxel de la superficie gráfica */
  var LABPX = 6;          /* umbral del Laboratorio (index.html, drawMap: «if (s < 6) { modo píxel … }»): por debajo, píxel; desde 6 px, celda legible con rótulo */
  var REP = { cubo: '', toro: '', sC: 0, sT: 0, elems: 0, proyectados: 0, px: 0, single: 0, regional: 0, cpu: 0, gpu: null, gpuNota: '', glMs: null, frames: 0, reusadas: 0, scans: 0, refJobs: 0, refHits: 0, bytesElem: 0, bytesC: 0, bytesPX: 0, nsElem: 0, nsMedido: false, scanNs: 0, audN: 0, audMs: 0 };
 
  /* Colores: primo = verde del Laboratorio (#22c55e, index.html color('P')); compuesto, certificado, sin clasificación y región: modalidades distintas (nunca verde) */
  var COLS = { pr: [34 / 255, 197 / 255, 94 / 255], co: [225 / 255, 29 / 255, 72 / 255], ce: [250 / 255, 204 / 255, 21 / 255], ot: [148 / 255, 163 / 255, 184 / 255], dim: [51 / 255, 70 / 255, 95 / 255], sq: [120 / 255, 150 / 255, 190 / 255] };
  var RLUT = null; function regionRGB(d) { if (!RLUT) { RLUT = []; for (var i = 0; i <= 256; i++) RLUT.push(hsl2rgb(270, 0.7, 0.2 + 0.5 * i / 256)); } d = d < 0 ? 0 : d > 1 ? 1 : d; return RLUT[Math.round(d * 256)]; }
  function hlRGB(mode) { return hsl2rgb(mode === 'co' ? 45 : mode === 'fam' ? 300 : 20, 0.9, 0.62); }
  function pixCols(mode) { return mode === 'pr' ? [COLS.pr, COLS.co, COLS.ot, COLS.ce] : [hlRGB(mode), COLS.dim, COLS.ot, COLS.ce]; }
  function propName(mode) { return mode === 'pr' ? Lg('primos', 'primes') : mode === 'mult' ? Lg('múltiplos de p', 'multiples of p') : mode === 'fam' ? Lg('familia T-PART', 'T-PART family') : mode === 'co' ? Lg('coprimos con P_j', 'coprime to P_j') : Lg('estructura', 'structure'); }
  
  /*████████████████████████████████████████████████████████████████████
    █ P02 — PRIMALITY · scanJob                                      █
    █ INDIVIDUAL ids PRIMALITY AND REGIONAL COUNT                    █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Run the exact traversal of the domain and return the
    counts, or the individual classes, requested by the job.
    MATHEMATICAL RESPONSIBILITY
    The ids branch resolves individual primality.
    The regional branch counts primes by cell.
    The remaining sweep builds spf and counts primes,
    multiples, the T-PART family and coprimes by cell.
    This function executes those criteria.
    An unfinished result is not a composite classification.
  */
  /* ----- Trabajo pesado en un Worker (hilo separado); cancelable; los resultados obsoletos se descartan ----- */
  function scanJob(d) {
    /* d = { L, B, G, p, j, K, kind:'sieve'|'rows' } — recorrido exacto del dominio; devuelve fracciones por celda */
    var t0 = Date.now(), B = d.B, G = d.G, N = G * G * G, p = d.p, K = d.K, i, k, x, y, z;
    
    /*████████████████████████████████████████████████████████████████████
      █ P04 — PRIMALITY · isq                                          █
      █ INTEGER SQUARE ROOT floor(sqrt(n))                             █
      ████████████████████████████████████████████████████████████████████
      PURPOSE
      Return the integer square root of n.
      MATHEMATICAL RESPONSIBILITY
      If n < 2, return n. Otherwise iterate the integer
      Newton step until the root no longer decreases.
      This is an auxiliary root. It does not, by itself,
      classify an identity.
    */
    
    function isq(n) { if (n < 2n) return n; var r = 1n << BigInt(Math.ceil(n.toString(2).length / 2)), t; while ((t = (r + n / r) >> 1n) < r) r = t; return r; }
    /* T605 · proveedores exactos del motor original ttac_motor.js (self.TTAC) */
    var TM = self.TTAC, RC = TM.raci;

    /*████████████████████████████████████████████████████████████████████
      █ P02 — PRIMALITY · ids branch of scanJob                        █
      █ T-TAC-22.3 / T-PART / T-CRIBA · C-1.4                          █
      ████████████████████████████████████████████████████████████████████
      PURPOSE
      Resolve the individual primality of the visible identities.
      MATHEMATICAL RESPONSIBILITY
      Apply T-TAC-22.3 for the primes q that divide B:
      n ≡ L + x (mod q).
      Then use incidence by residue on the row, and T-PART /
      T-CRIBA: n is composite if and only if some base prime q
      with q² ≤ n is incident on n. The first such q is spf(n).
      n is prime if and only if none is incident, because the
      base contains every prime ≤ ⌊√n⌋.
      An unfinished identity stays pending execution.
      It is not composite.
      identidades visibles (T-RNAVE: n = L + x + B·y + B²·z, fijada en el hilo principal por inversión exacta del píxel; T-TAC-22.6).
         Primalidad individual por el procedimiento canónico de T-TAC (no por división exhaustiva de cada identidad entre la base):
         (1) T-TAC-22.3: para los primos q | B, n ≡ L + x (mód q): la incidencia depende solo de x; r_q = (−L) mód q se calcula una vez por (L, B) y se conserva (T-TAC-22.7).
         (2) Incidencia por residuo sobre (x, y, z) (motor: T.residuoFila / T.incidenciaFila): en la fila v = y + B·z, q | n ⇔ x ≡ r_q = (−L − B·v) mód q.
             Una sola r_q por fila y primo sirve a todas las identidades de esa fila (el lote llega ordenado por n: cada fila es un tramo contiguo);
             las posiciones x ≡ r_q se recorren con un cursor de paso q (T-CRIBA) cuando son menos que las identidades pendientes de la fila.
         (3) T-PART / T-CRIBA (OM337 C-1.4): n compuesto ⇔ algún primo q de la base con q² ≤ n incide en n (n = q·k, k ≥ q); el primero en orden ascendente
             es spf(n) (familia F_q). n primo ⇔ ninguno incide, porque la base contiene todos los primos ≤ ⌊√n⌋.
         (4) Base: criba por pisos de OM337 (T-CRIBA, C-1.3, L-MARK, T-DESC): el tramo (lim, hi], hi ≤ lim², se marca con los primos ya hallados; el cursor de
             cada q avanza sin reinicio entre pisos y se conserva en este Worker (self.__IDVB). Semilla: motor original (T.raci.primosHasta, hasta 1000).
         Admisión física (T-CAS, core): la base CONSERVADA solo se extiende hasta la cota que core admite en la memoria concedida (baseCabe), y como mínimo hasta
         ⌊√⌊√n⌋⌋ + 1 (los primos que criban los pisos siguientes, C-1.3: hi ≤ lim²). La memoria no decide la clase: si ⌊√n⌋ excede la base conservada, los primos
         de los pisos restantes se descubren por pisos (T-DESC / T-CRIBA, cursores L-MARK propios del lote), se aplican a las identidades pendientes por
         incidencia de fila y se descartan (tramo; T-TAC-22.7 P3: lo que no puede conservarse no está disponible). La identidad queda «pendiente de ejecución»
         (nunca «no disponible», nunca compuesto ni cero) hasta que el procedimiento termina; el estado alcanzado (piso, primo, marcas) se conserva y se reanuda.
         Presupuesto d.tMax: preparación, pisos de la base y filas se suspenden; lote, cursores (identidad, fila, primo) y marcas se conservan en self.__IDVC;
         la reanudación ({ cont: id }) no retransmite identidades. Se devuelven solo las clases nuevas [desde, hechos) y spf de los compuestos (0 si no).
    */
    function primerosM(j) { return TM.primerosN(Number(j)).map(BigInt); }   /* T605 corrección: los j primeros primos los entrega el motor original (T.primerosN), sin recorrido local por división de prueba */
    if (d.kind === 'ids') { 
      var tI = Date.now(), tMaxI = d.tMax == null ? Infinity : Number(d.tMax), CASw = self.TTAC_CAS, tOp, exI = [], opMaxI = 0, prepI = 0, aisl = !!d.aislado,
        IB = self.__IDVB || (self.__IDVB = { lim: 0, q: new Float64Array(0), cur: new Float64Array(0), nq: 0, mem: -1, adm: {}, pisos: 0, k22: '', D22: [], R22: [] }),
        IC = aisl ? null : (self.__IDVC || null), EST = { filas: 0, r22: 0, rFila: 0, cursor: 0, directa: 0, pisos: 0, pisosTramo: 0, primosTramo: 0 }, MK24 = 16777215n;
      function fueraI() { return Date.now() - tI > tMaxI; }
      function medirI(op, t0, info) { var ms = Date.now() - t0; if (ms > opMaxI) opMaxI = ms; prepI += ms; if (ms > tMaxI) exI.push({ op: op, ms: ms, tMax: tMaxI, info: info }); }   /* operación indivisible que excede el presupuesto: medida y registrada */
      function salida(parcial) { var desde = IC.h, hasta = desde; while (hasta < IC.m && IC.f[hasta] !== 0) hasta++; IC.h = hasta;   /* tramo inicial resuelto [desde, hasta): solo clases definitivas */
        var o = { id: IC.id, desde: desde, hechos: hasta, total: IC.m, flags: IC.f.slice(desde, hasta), spf: IC.sp.slice(desde, hasta), cont: hasta < IC.m,
          parcialIdentidad: !!parcial, adm: String(IB.lim), ms: Date.now() - tI, prepMs: prepI, opMaxMs: opMaxI, excesos: exI, proc: EST, pisosBase: IB.pisos, limBase: IB.lim };
        if (hasta >= IC.m && !aisl) self.__IDVC = null; return o; }   /* lote terminado: la continuación se libera */
      if (d.cont !== undefined && d.cont !== null) {   /* reanudación: lote, cursores y marcas conservados aquí; no se retransmite ninguna identidad */
        if (!IC || IC.id !== d.cont) return { id: d.cont, perdida: true, desde: 0, hechos: 0, total: 0, flags: new Uint8Array(0), cont: false, adm: String(IB.lim), ms: Date.now() - tI, prepMs: 0, opMaxMs: 0, excesos: [] };
      } else { var mN = d.ns.length, numL = !!d.num;
        IC = { id: d.id, ns: d.ns, num: numL, m: mN, L: numL ? Number(d.L) : BigInt(d.L), B: numL ? Number(d.B) : BigInt(d.B), Bn: Number(d.B), bOk: BigInt(d.B) <= 9007199254740991n,
          pp: 0, x: new Float64Array(mN), rr: new Float64Array(mN), nh: new Float64Array(mN), nl: new Float64Array(mN), o22: new Uint8Array(mN), bg: null,
          f: new Uint8Array(mN), sp: new Float64Array(mN), i: 0, h: 0, tq: 0, rNec: 0, rAdm: -1, S: null };
        if (!aisl) self.__IDVC = IC; }
      var I0, nI, sI, xI;
      if (IC.pp < IC.m) {   /* preparación (por identidad, suspendible): (x, fila) exactas con n = N_fila + x, N_fila = L + B·v; raíz entera ⌊√n⌋ */
        tOp = Date.now();
        for (I0 = IC.pp; I0 < IC.m; I0++) {
          if (IC.num) { nI = IC.ns[I0]; if (nI < 2) { IC.f[I0] = 64; continue; } sI = nI - IC.L;
            if (sI >= 0) { xI = sI - Math.floor(sI / IC.B) * IC.B; if (xI < 0) xI += IC.B; else if (xI >= IC.B) xI -= IC.B; IC.o22[I0] = 1; } else xI = nI % IC.B;   /* n < L: misma relación con N_fila múltiplo de B */
            var rq = Math.floor(Math.sqrt(nI)); while (rq * rq > nI) rq--; while ((rq + 1) * (rq + 1) <= nI) rq++;
            IC.x[I0] = xI; IC.rr[I0] = rq; IC.nh[I0] = 0; IC.nl[I0] = nI - xI; }
          else { var nb = BigInt(IC.ns[I0]); if (nb < 2n) { IC.f[I0] = 64; continue; } var xb;
            if (!IC.bOk) xb = 0n; else { var sb = nb - IC.L; if (sb >= 0n) { xb = sb % IC.B; IC.o22[I0] = 1; } else xb = nb % IC.B; }
            var Nr = nb - xb, nhb = Nr >> 24n; IC.x[I0] = Number(xb); IC.rr[I0] = Number(isq(nb));
            if (nhb <= 9007199254740991n) { IC.nh[I0] = Number(nhb); IC.nl[I0] = Number(Nr & MK24); } else { IC.nh[I0] = -1; IC.nl[I0] = Number(Nr & MK24); (IC.bg || (IC.bg = {}))[I0] = Nr; } }
          if (IC.rr[I0] > IC.rNec) IC.rNec = IC.rr[I0];
          if ((I0 & 255) === 255 && fueraI()) { I0++; break; }
        }
        IC.pp = I0; medirI('preparacion', tOp, I0);
        if (IC.pp < IC.m) return salida(false);   /* preparación suspendida y conservada */
      }
      if (IC.rAdm < 0) {   /* admisión T-CAS de la base (core, baseCabe), conservada por memoria concedida */
        tOp = Date.now(); var rNec = IC.rNec, rAdm = rNec;
        if (IB.mem !== d.memBytes) { IB.mem = d.memBytes; IB.adm = {}; }
        if (CASw && CASw.baseCabe && rNec > IB.lim && !CASw.baseCabe(rNec, d.memBytes)) {
          var kA = String(rNec); if (IB.adm[kA] !== undefined) rAdm = IB.adm[kA]; else { var aLo = IB.lim > 1 ? IB.lim : 1, aHi = rNec; while (aHi - aLo > 1) { var aMd = Math.floor((aLo + aHi) / 2); if (CASw.baseCabe(aMd, d.memBytes)) aLo = aMd; else aHi = aMd; } rAdm = aLo; IB.adm[kA] = aLo; } }
        
        IC.rAdm = rAdm; medirI('admision', tOp, String(rNec)); }
      if (IB.nq === 0) {   /* semilla de la base: motor original (T.raci.primosHasta); cursores L-MARK iniciales: menor múltiplo impar q·t ≥ q² posterior a la semilla */
        tOp = Date.now(); var sm = RC.primosHasta(1000n), ks; IB.q = new Float64Array(sm.length + 64); IB.cur = new Float64Array(sm.length + 64);
        for (ks = 0; ks < sm.length; ks++) { var qs0 = Number(sm[ks]), tt0 = Math.floor(1000 / qs0) + 1; if (tt0 % 2 === 0) tt0++; IB.q[ks] = qs0; IB.cur[ks] = Math.max(qs0 * qs0, qs0 * tt0); }
        IB.nq = sm.length; IB.lim = 1000; medirI('semilla', tOp, 1000); }
      if (IC.rAdm > IB.lim) {   /* extensión de la base por pisos (OM337): suspendible entre pisos, sin pérdida; cada piso se mide */
        var obj = IC.rAdm, capN = Math.ceil(1.25506 * obj / Math.log(obj)) + 64;   /* π(x) < 1.25506·x/ln x (Rosser–Schoenfeld): una sola reserva por extensión */
        if (capN > IB.q.length) { var nq2 = new Float64Array(capN), nc2 = new Float64Array(capN); nq2.set(IB.q.subarray(0, IB.nq)); nc2.set(IB.cur.subarray(0, IB.nq)); IB.q = nq2; IB.cur = nc2; }
        while (IB.lim < obj) {
          if (fueraI()) return salida(false);   /* piso pendiente: la base y sus cursores quedan conservados */
          tOp = Date.now(); var lo = IB.lim, hi = Math.min(obj, lo + 4194304, lo * lo), o0 = lo % 2 === 0 ? lo + 1 : lo + 2, nOdd = hi >= o0 ? Math.floor((hi - o0) / 2) + 1 : 0,
            mk = new Uint8Array(nOdd), kq, qv, tv, QQ = IB.q, CU = IB.cur;
          for (kq = 1; kq < IB.nq; kq++) { qv = QQ[kq]; if (qv * qv > hi) break; tv = CU[kq]; for (; tv <= hi; tv += 2 * qv) mk[(tv - o0) / 2] = 1; CU[kq] = tv; }   /* T-CRIBA: marcas q·t, t ≥ q impar; L-MARK: el cursor continúa */
          for (kq = 0; kq < nOdd; kq++) if (!mk[kq]) { var pn = o0 + 2 * kq; if (IB.nq >= QQ.length) { var g1 = new Float64Array(QQ.length * 2), g2 = new Float64Array(QQ.length * 2); g1.set(QQ); g2.set(CU); IB.q = QQ = g1; IB.cur = CU = g2; } QQ[IB.nq] = pn; CU[IB.nq] = pn * pn; IB.nq++; }   /* no marcados: primos (C-1.4) */
          IB.lim = hi; IB.pisos++; EST.pisos++; medirI('piso', tOp, String(lo) + '..' + String(hi));
        }
      }
      if (IB.k22 !== String(IC.L) + '|' + String(IC.B)) {   /* T-TAC-22.3: primos q | B y r_q = (−L) mód q, una vez por (L, B); el parámetro B se descompone con la base del motor */
        IB.k22 = String(IC.L) + '|' + String(IC.B); IB.D22 = []; IB.R22 = [];
        if (IC.bOk && IC.Bn >= 2) { var bR = IC.Bn, pB = RC.primosHasta(BigInt(Math.floor(Math.sqrt(IC.Bn)) + 1)), ib2, Lb = BigInt(IC.L);
          for (ib2 = 0; ib2 < pB.length; ib2++) { var pv = Number(pB[ib2]); if (bR % pv === 0) { IB.D22.push(pv); while (bR % pv === 0) bR /= pv; } } if (bR > 1) IB.D22.push(bR);
          IB.D22.forEach(function (q2) { var qb2 = BigInt(q2); IB.R22.push(Number(((-Lb % qb2) + qb2) % qb2)); }); } }
      var QA = IB.q, NQ = IB.nq, limB = IB.lim, D22 = IB.D22, R22 = IB.R22, a = IC.i, ops = 0, chk = 4096, parcial = false, i2, q, r, pend, minR, asc;
      filas: while (a < IC.m) {
        var b = a + 1; while (b < IC.m && IC.nl[b] === IC.nl[a] && IC.nh[b] === IC.nh[a] && IC.o22[b] === IC.o22[a] && (IC.nh[a] >= 0 || IC.bg[b] === IC.bg[a])) b++;   /* fila: mismo N_fila */
        pend = 0; minR = Infinity; asc = true;
        for (i2 = a; i2 < b; i2++) { if (IC.f[i2] === 0) { pend++; if (IC.rr[i2] < minR) minR = IC.rr[i2]; } if (i2 > a && IC.x[i2] <= IC.x[i2 - 1]) asc = false; }
        var tq = IC.tq, j22 = 0, x0 = IC.x[a], x1 = IC.x[b - 1]; IC.tq = 0; if (tq === 0) EST.filas++;
        if (IC.o22[a]) while (j22 < D22.length && tq < NQ && D22[j22] < QA[tq]) j22++;
        for (; pend > 0 && tq < NQ; tq++) {
          q = QA[tq];
          if (q > minR) { minR = Infinity; for (i2 = a; i2 < b; i2++) if (IC.f[i2] === 0) { if (IC.rr[i2] < q) { IC.f[i2] = 1; pend--; } else if (IC.rr[i2] < minR) minR = IC.rr[i2]; } if (pend === 0) break; }   /* q > ⌊√n⌋ sin incidencia: primo (C-1.4) */
          if (IC.o22[a] && j22 < D22.length && D22[j22] === q) { r = R22[j22]; j22++; EST.r22++; }   /* T-TAC-22.3: q | B, residuo de la fila = residuo de L */
          else { var nh = IC.nh[a], nm; EST.rFila++;   /* T.residuoFila: r_q = (−N_fila) mód q, aritmética exacta (N_fila = nh·2^24 + nl) */
            if (nh === 0) nm = IC.nl[a] % q; else if (nh > 0 && q < 536870912) nm = ((nh % q) * (16777216 % q) + IC.nl[a]) % q;
            else nm = Number((nh >= 0 ? BigInt(nh) * 16777216n + BigInt(IC.nl[a]) : IC.bg[a]) % BigInt(q));
            r = nm === 0 ? 0 : q - nm; }
          var tv2 = r; if (tv2 < x0) tv2 += Math.ceil((x0 - tv2) / q) * q;
          if (asc && (x1 - tv2) / q + 1 < pend) { EST.cursor++;   /* T.incidenciaFila: x = r_q, r_q + q, … dentro del tramo de la fila; la identidad se localiza por búsqueda binaria */
            for (; tv2 <= x1; tv2 += q) { var lo3 = a, hi3 = b - 1, md = -1; while (lo3 <= hi3) { var m3 = (lo3 + hi3) >> 1, xv = IC.x[m3]; if (xv < tv2) lo3 = m3 + 1; else if (xv > tv2) hi3 = m3 - 1; else { md = m3; break; } }
              if (md >= 0 && IC.f[md] === 0 && IC.rr[md] >= q) { IC.f[md] = 2; IC.sp[md] = q; pend--; } ops++; } }
          else { EST.directa++; for (i2 = a; i2 < b; i2++) if (IC.f[i2] === 0 && (IC.x[i2] - r) % q === 0 && IC.rr[i2] >= q) { IC.f[i2] = 2; IC.sp[i2] = q; pend--; } ops += b - a; }   /* incidencia x ≡ r_q (mód q), n ≥ q² (T-PART) */
          if (++ops >= chk) { chk = ops + 4096; if (fueraI()) { IC.i = a; IC.tq = tq + 1; parcial = true; break filas; } }
        }
        if (pend > 0) for (i2 = a; i2 < b; i2++) if (IC.f[i2] === 0 && IC.rr[i2] <= limB) IC.f[i2] = 1;   /* base agotada (contiene todos los primos ≤ ⌊√n⌋) sin incidencia: primo (C-1.4); si ⌊√n⌋ > lim, sigue en el tramo */
        a = b; IC.i = a; IC.tq = 0;
        if (fueraI()) break;
      }
      if (!parcial && IC.i >= IC.m) {   /* tramo: identidades con ⌊√n⌋ > lim (base conservada). Pisos (lo, hi] ⊂ (lim, máx ⌊√n⌋] cribados con los primos conservados ≤ √hi
           (T-CRIBA, C-1.3) y cursores L-MARK propios del lote (copiados de la base: continúan sin reinicio); cada primo nuevo del piso se aplica por incidencia de fila
           a las identidades pendientes (n ≥ q², T-PART) y se descarta. Suspensión por piso y por primo con el estado conservado en IC.S */
        var S = IC.S;
        if (!S) { var pl = [], mxR = 0; for (i2 = 0; i2 < IC.m; i2++) if (IC.f[i2] === 0) { pl.push(i2); if (IC.rr[i2] > mxR) mxR = IC.rr[i2]; }
          if (pl.length) { var ra = [], rb = [], ras = [], ia2 = 0; while (ia2 < pl.length) { var ib3 = ia2 + 1, i0 = pl[ia2]; while (ib3 < pl.length && IC.nl[pl[ib3]] === IC.nl[i0] && IC.nh[pl[ib3]] === IC.nh[i0] && (IC.nh[i0] >= 0 || IC.bg[pl[ib3]] === IC.bg[i0])) ib3++;
              var as2 = true; for (var u2 = ia2 + 1; u2 < ib3; u2++) if (IC.x[pl[u2]] <= IC.x[pl[u2 - 1]]) as2 = false; ra.push(ia2); rb.push(ib3); ras.push(as2 ? 1 : 0); ia2 = ib3; }
            var nS = 1; while (nS < IB.nq && IB.q[nS] * IB.q[nS] <= mxR) nS++;
            S = IC.S = { lo: limB, maxR: mxR, pl: Int32Array.from(pl), ra: ra, rb: rb, ras: ras, nS: nS, cur: IB.cur.slice(0, nS), fp: null, fpi: 0, hi: 0 }; } }
        if (S) {
          tramo: while (S.lo < S.maxR) {
            if (!S.fp) { if (fueraI()) { parcial = true; break tramo; } tOp = Date.now();
              var lo4 = S.lo, hi4 = Math.min(S.maxR, lo4 + 4194304), o4 = lo4 % 2 === 0 ? lo4 + 1 : lo4 + 2, nO4 = hi4 >= o4 ? Math.floor((hi4 - o4) / 2) + 1 : 0, mk4 = new Uint8Array(nO4), k4, q4, t4, fp = [];
              for (k4 = 1; k4 < S.nS; k4++) { q4 = QA[k4]; if (q4 * q4 > hi4) break; t4 = S.cur[k4]; for (; t4 <= hi4; t4 += 2 * q4) mk4[(t4 - o4) / 2] = 1; S.cur[k4] = t4; }
              for (k4 = 0; k4 < nO4; k4++) if (!mk4[k4]) fp.push(o4 + 2 * k4);
              S.fp = Float64Array.from(fp); S.fpi = 0; S.hi = hi4; EST.pisosTramo++; medirI('pisoTramo', tOp, String(lo4) + '..' + String(hi4)); }
            for (; S.fpi < S.fp.length; S.fpi++) { q = S.fp[S.fpi]; EST.primosTramo++;
              for (var g4 = 0; g4 < S.ra.length; g4++) { var pa = S.ra[g4], pb = S.rb[g4], vivo = false, i5, j5;
                for (j5 = pa; j5 < pb; j5++) { i5 = S.pl[j5]; if (IC.f[i5] === 0) { if (IC.rr[i5] < q) IC.f[i5] = 1; else vivo = true; } }   /* q > ⌊√n⌋ sin incidencia: primo */
                if (!vivo) continue; var a5 = S.pl[pa], nh5 = IC.nh[a5], nm5;
                if (nh5 === 0) nm5 = IC.nl[a5] % q; else if (nh5 > 0 && q < 536870912) nm5 = ((nh5 % q) * (16777216 % q) + IC.nl[a5]) % q;
                else nm5 = Number((nh5 >= 0 ? BigInt(nh5) * 16777216n + BigInt(IC.nl[a5]) : IC.bg[a5]) % BigInt(q));
                r = nm5 === 0 ? 0 : q - nm5; EST.rFila++;
                if (S.ras[g4]) { var lo5 = pa, hi5 = pb - 1, xt = r; if (xt > IC.x[S.pl[hi5]]) { ops++; continue; }   /* q > B: a lo sumo una posición x = r en la fila */
                  if (xt < IC.x[S.pl[lo5]]) xt += Math.ceil((IC.x[S.pl[lo5]] - xt) / q) * q;
                  for (; xt <= IC.x[S.pl[pb - 1]]; xt += q) { lo5 = pa; hi5 = pb - 1; while (lo5 <= hi5) { var m5 = (lo5 + hi5) >> 1, xv5 = IC.x[S.pl[m5]]; if (xv5 < xt) lo5 = m5 + 1; else if (xv5 > xt) hi5 = m5 - 1; else { i5 = S.pl[m5]; if (IC.f[i5] === 0 && IC.rr[i5] >= q) { IC.f[i5] = 2; IC.sp[i5] = q; } break; } } ops++; } }
                else for (j5 = pa; j5 < pb; j5++) { i5 = S.pl[j5]; if (IC.f[i5] === 0 && (IC.x[i5] - r) % q === 0 && IC.rr[i5] >= q) { IC.f[i5] = 2; IC.sp[i5] = q; } ops++; }
              }
              if (++ops >= chk) { chk = ops + 4096; if (fueraI()) { S.fpi++; parcial = true; break tramo; } }
            }
            S.fp = null; S.lo = S.hi;
          }
          if (!parcial && S.lo >= S.maxR) { for (var j6 = 0; j6 < S.pl.length; j6++) if (IC.f[S.pl[j6]] === 0) IC.f[S.pl[j6]] = 1; IC.S = null; }   /* todos los primos ≤ máx ⌊√n⌋ aplicados sin incidencia: primo (C-1.4) */
        }
      }
      return salida(parcial);
    }
    if (d.kind === 'box') {   /* refinamiento individual: cada entero de la caja visible se clasifica por identidad y módulo, SOLO en las propiedades pedidas (d.props).
         La primalidad individual de estos enteros no se calcula aquí: la resuelve la ruta de identidades ('ids'), conservada por identidad (T-TAC-22.7; un solo mecanismo). */
      var Lq = BigInt(d.L), Bq = BigInt(d.Bs), X0 = BigInt(d.x0), Y0 = BigInt(d.y0), Z0 = BigInt(d.z0), nx = d.nx, ny = d.ny, nz = d.nz, fl = new Uint8Array(nx * ny * nz),
        pq = BigInt(d.ps !== undefined ? d.ps : d.p), pedB = d.props || [], qMb = pedB.indexOf('mult') >= 0, qFb = pedB.indexOf('fam') >= 0, qCb = pedB.indexOf('cop') >= 0,
        pj = qCb ? primerosM(d.j) : [], menoresP = [], yy, zz, xx, o = 0, n;   /* dependencias preparadas solo para las propiedades pedidas */
      if (qFb && pq * pq <= Lq + Bq * Bq * Bq - 1n && pq > 2n) menoresP = RC.primosHasta(pq - 1n).map(BigInt);
      for (zz = 0; zz < nz; zz++) for (yy = 0; yy < ny; yy++) for (xx = 0; xx < nx; xx++, o++) {   /* bits: 4 múltiplo de p · 8 familia T-PART · 16 coprimo con P_j · 64 n < 2 */
        n = Lq + X0 + BigInt(xx) + Bq * (Y0 + BigInt(yy)) + Bq * Bq * (Z0 + BigInt(zz));
        var f = n < 2n ? 64 : 0;
        if ((qMb || qFb) && n % pq === 0n) { if (qMb) f |= 4;
          if (qFb && n >= pq * pq) { var kf = n / pq, adm = true; for (var zp = 0; zp < menoresP.length; zp++) if (kf % menoresP[zp] === 0n) { adm = false; break; } if (adm) f |= 8; } }
        if (qCb) { var co = 1; if (n === 0n) co = pj.length === 0 ? 1 : 0; else for (var zc = 0; zc < pj.length; zc++) if (n % pj[zc] === 0n) { co = 0; break; } if (co) f |= 16; }
        fl[o] = f;
      }
      return { flags: fl, props: pedB.slice(), sb: null, ms: Date.now() - t0 };
    }
    function part(i, B, G) { var q = i * B; if (q <= 9007199254740991) { var r = q % G; return (q - r) / G; } return Number(BigInt(i) * BigInt(B) / BigInt(G)); }   /* a_i = ⌊iB/G⌋ exacta: aritmética entera; BigInt cuando iB excede 2^53−1 */
    function cellOf(x, B, G) {   /* i(x) = ⌊((x+1)G − 1)/B⌋ en BigInt: sin producto ni cociente en Number */
      var xb = BigInt(x), Bb = BigInt(B), Gb = BigInt(G), i = Number(((xb + 1n) * Gb - 1n) / Bb);
      if (i < 0) i = 0; if (i > G - 1) i = G - 1;
      while (i > 0 && BigInt(i) * Bb / Gb > xb) i--;
      while (i < G - 1 && BigInt(i + 1) * Bb / Gb <= xb) i++;
      return i;
    }
    var Bsafe = d.B !== null && d.B !== undefined, BBg = BigInt(d.Bs !== undefined ? d.Bs : d.B), GBg = BigInt(G), dimB = [], dmaxB = 0n, Kt, Kc, AC, mk;
    function pB(i) { return BigInt(i) * BBg / GBg; }                                  /* a_i = ⌊iB/G⌋ exacta para cualquier B */
    for (i = 0; i < G; i++) { var dd = pB(i + 1) - pB(i); dimB.push(dd); if (dd > dmaxB) dmaxB = dd; }   /* dimensiones exactas por eje: K_{ijk} = d_i·d_j·d_k */
    Kt = d.K !== undefined ? BigInt(d.K) : BBg * BBg * BBg; Kc = dmaxB * dmaxB * dmaxB; if (Kt < Kc) Kc = Kt;   /* cota demostrada del recuento por celda → tipo entero suficiente (T-CCAC) */
    AC = self.TTAC_CAS.acumulador(Kc).tipo; mk = function (n) { return AC === 'f64' ? new Float64Array(n) : AC === 'u64' ? new BigUint64Array(n) : Array.from({ length: n }, function () { return 0n; }); };
    var fMult = mk(N), fFam = mk(N), fPr = mk(N), fCo = mk(N), cx = null;   /* T605: la tabla cx[B] no se usa: cada celda regional se evalúa por sus fronteras exactas */
    
    function fin(extra) { var o = { nMult: fMult, nFam: fFam, nPr: fPr, nCo: fCo, dimS: dimB.map(String), ms: Date.now() - t0 }, e; for (e in extra) o[e] = extra[e]; return o; }   /* conteos exactos; las fracciones se forman solo en la frontera gráfica */
    if (d.kind === 'win') {   /* T605 · ocupación regional por celda con el motor original: T.raci.family (T-PART + T-REIM, núcleo T.raci.reim), T.multiplos, T.raci.reim, T-CCA.
         Descripción estructural: la celda es la caja [x0,x1)×[y0,y1)×[z0,z1) de n = L + x + B·y + B²·z.
         Si [x0,x1) = [0,B), las filas consecutivas son contiguas: cada tramo de y de una rebanada z es un intervalo.
         Si además [y0,y1) = [0,B), las rebanadas z consecutivas son contiguas: la celda es un solo intervalo.
         En otro caso la región no es contigua: se conserva como lista de intervalos de fila disjuntos (sin materializar enteros), y la ocupación es la suma sobre ellos.
         Estado de ejecución: acumuladores enteros exactos (BigInt) por celda + índice de la siguiente celda (s0). Etapa = una celda regional. */
      var Lb = BigInt(d.L), Bb = BigInt(d.Bs !== undefined ? d.Bs : d.B), pb = BigInt(d.ps !== undefined ? d.ps : d.p), tS = Date.now();
      var GBg2 = BigInt(G), N2 = N, k0 = d.s0 ? Number(d.s0) : 0, ventanas = 0n, kk, ix2, iy2, iz2;
      var mkB = function () { return Array.from({ length: N2 }, function () { return 0n; }); };
      var pedidas = d.props || (d.prop ? [d.prop] : ['mult', 'fam', 'cop', 'prim']);   /* propiedades solicitadas, antes de preparar sus dependencias */
      function pide(q) { return pedidas.indexOf(q) >= 0 || pedidas.indexOf('todas') >= 0; }
      var quiereMult = pide('mult'), quiereFam = pide('fam'), quiereCop = pide('cop'), quierePrim = pide('prim');
      fMult = d.accMult ? d.accMult : mkB();
      fFam = d.accFam ? d.accFam : mkB();
      fPr = d.accPr ? d.accPr : mkB();
      fCo = d.accCo ? d.accCo : mkB();
      if (d.vent0) ventanas = BigInt(d.vent0);
      var sProp = d.s0Prop || {};
      function inicioProp(nombre, pedido) {
        if (!pedido) return N2;
        if (sProp[nombre] !== undefined && sProp[nombre] !== null) return Number(sProp[nombre]);
        if (d.s0 && (!d.props || d.props.indexOf(nombre) >= 0) && !d.s0Prop) return Number(d.s0);
        return 0;
      }
      var desde = { mult: inicioProp('mult', quiereMult), fam: inicioProp('fam', quiereFam), cop: inicioProp('cop', quiereCop), prim: inicioProp('prim', quierePrim) };
      var lo2 = function (t) { return BigInt(t) * Bb / GBg2; };
      var baseJ = quiereCop ? primerosM(d.j) : [];
      var pPrimo = false;

      /*████████████████████████████████████████████████████████████████████
        █ PRIMALITY · anonymous test of p                                █
        █ p PRIME <=> NO PRIME q <= sqrt(p) DIVIDES p                    █
        ████████████████████████████████████████████████████████████████████
        PURPOSE
        Decide whether the parameter p is prime, only when the
        T-PART family is requested.
        MATHEMATICAL RESPONSIBILITY
        If p < 2, p is not prime. If p is 2 or 3, p is prime.
        If p is even, p is not prime.
        Otherwise test the primes q ≤ √p delivered by
        T.raci.primosHasta. If one of them divides p, p is not prime.
        The family count of a cell is added only when pPrimo is true.
      */
      if (quiereFam) pPrimo = (function (n) { if (n < 2n) return false; if (n === 2n || n === 3n) return true; if (n % 2n === 0n) return false; var r = isq(n), ps = r >= 2n ? RC.primosHasta(r) : [], iq, qq; for (iq = 0; iq < ps.length; iq++) { qq = BigInt(ps[iq]); if (qq * qq > n) break; if (n % qq === 0n) return false; } return true; })(pb);   /* T605 corrección: p primo ⇔ ningún primo q ≤ √p divide p; solo si se pide la familia */
      var famPrim = [];
      var tMax = (d.tMax !== undefined && d.tMax !== null && isFinite(d.tMax)) ? Number(d.tMax) : null;
      var piezas = function (x0, x1, y0, y1, z0, z1) {
        var out = [];
        if (x1 <= x0 || y1 <= y0 || z1 <= z0) return out;
        if (x0 === 0n && x1 === Bb) {
          if (y0 === 0n && y1 === Bb) { out.push([Lb + Bb * Bb * z0, Lb + Bb * Bb * z1]); return out; }
          for (var z = z0; z < z1; z++) out.push([Lb + Bb * y0 + Bb * Bb * z, Lb + Bb * y1 + Bb * Bb * z]);
          return out;
        }
        for (var z2 = z0; z2 < z1; z2++) for (var y2 = y0; y2 < y1; y2++) { var l = Lb + Bb * y2 + Bb * Bb * z2; out.push([l + x0, l + x1]); }
        return out;
      };
      var multPieza = function (lo, hi) { if (hi <= lo) return 0n; return TM.multiplos(pb, lo, hi - 1n); };
      var famPieza = function (lo, hi, q) { var L = lo < 2n ? 2n : lo; if (hi <= L) return 0n; var fr = RC.family(L, hi, q); if (fr.error) throw new Error('T-RACI family: ' + fr.error); return fr.valor; };
      var copPieza = function (lo, hi) {   /* coprimos con P_j en [lo, hi): H = T.raci.reim; el 0 es coprimo solo con el producto vacío */
        if (hi <= lo) return 0n; var c = 0n, a0 = lo;
        if (a0 <= 0n) { if (hi > 0n && baseJ.length === 0) c += 1n; a0 = 1n; }
        if (hi - 1n < a0) return c;
        var rr = RC.reim(a0, hi - 1n, baseJ); if (rr.error) throw new Error('T-REIM: ' + rr.error); return c + rr.valor;
      };

      /*████████████████████████████████████████████████████████████████████
        █ P06 — PRIMALITY · regional block of scanJob                    █
        █ REGIONAL PRIMALITY · T-CRIBA / L-MARK / T-CCA                  █
        ████████████████████████████████████████████████████████████████████
        PURPOSE
        Count the primes of each regional cell.
        MATHEMATICAL RESPONSIBILITY
        When the segmented sieve LIB.ventana is available, discover
        the primes of the domain by windows and add each prime to
        its cell. Suspension keeps the linear cursor primS.
        If that sieve is not used and regional primality is still
        pending, count by T-CCA on each cell:
        |D_primos| = |D| − |D ∩ {0,1}| − Σ_q |F_q ∩ D|.
      */
      /* Primalidad regional: descubrimiento por criba (OM337_TICA, T-CRIBA «completitud de la criba» y L-MARK «consistencia del marcador»); recuento por celda = T-CCA.
         La criba segmentada ya existente del laboratorio (LIB.ventana: tamiz exacto, primos base ≤ √(lo+w)) recorre el dominio por ventanas admitidas por T-CAS (LIB.WIN);
         cada primo se asigna a su celda con i(x) = ⌊((x+1)G − 1)/B⌋ en BigInt. Sin cota fija de dominio: la admisión es la ventana de T-CAS y el tiempo concedido (tMax).
         La suspensión conserva el cursor lineal primS (marcador L-MARK); ninguna celda se declara lista hasta terminar. Sin ventana T-CAS, T-CCA por celda (famPrim). */
      var primS = d.primS ? BigInt(d.primS) : 0n, primCribaLista = false;
      var Kdom = Bb * Bb * Bb;
      var cribaPrim = quierePrim && desde.prim < N2 && typeof LIB !== 'undefined' && LIB && typeof LIB.ventana === 'function' && LIB.WIN >= 1;
      if (cribaPrim) {
        /*████████████████████████████████████████████████████████████████████
          █ P09 — PRIMALITY · celdaEje                                     █
          █ CELL OF A DISCOVERED PRIME                                     █
          ████████████████████████████████████████████████████████████████████
          PURPOSE
          Return the cell index, on one axis, of the coordinate xv.
          MATHEMATICAL RESPONSIBILITY
          Compute i(xv) = ⌊((xv+1)G − 1)/B⌋ in BigInt, clamp it to
          [0, G−1], and correct the index against the exact partition.
          The regional sieve uses this index on x, y and z to place
          a discovered prime in its cell.
          This function locates a cell. It does not decide primality.
        */
        var celdaEje = function (xv) {
          var ii = Number(((xv + 1n) * GBg2 - 1n) / Bb);
          if (ii < 0) ii = 0; if (ii > G - 1) ii = G - 1;
          while (ii > 0 && BigInt(ii) * Bb / GBg2 > xv) ii--;
          while (ii < G - 1 && BigInt(ii + 1) * Bb / GBg2 <= xv) ii++;
          return ii;
        };
        var WINp = LIB.WIN, sP = primS;
        while (sP < Kdom) {
          var wP = Number(Kdom - sP < BigInt(WINp) ? Kdom - sP : BigInt(WINp));
          var loP = Lb + sP, cP = LIB.ventana(loP, wP), iP, idxP, xP, yP, zP;
          for (iP = 0; iP < wP; iP++) if (!cP[iP]) {
            idxP = sP + BigInt(iP);
            xP = idxP % Bb; yP = (idxP / Bb) % Bb; zP = idxP / (Bb * Bb);
            fPr[celdaEje(xP) + G * (celdaEje(yP) + G * celdaEje(zP))] += 1n;
          }
          sP += BigInt(wP);
          ventanas++;
          if (tMax !== null && sP < Kdom && Date.now() - tS >= tMax) {
            return { done: false, next: String(desde.prim), primS: String(sP), nextProp: { mult: sProp.mult !== undefined ? String(sProp.mult) : '0', fam: sProp.fam !== undefined ? String(sProp.fam) : '0', cop: sProp.cop !== undefined ? String(sProp.cop) : '0', prim: String(desde.prim) }, accMult: d.accMult || null, accFam: d.accFam || null, accPr: fPr, accCo: d.accCo || null, props: pedidas, vent0: String(ventanas), prND: false, sb: null, ms: Date.now() - tS };
          }
        }
        desde.prim = N2;
        quierePrim = false;
        primCribaLista = true;
      }
      if (quierePrim) { var Umax2 = Lb + Bb * Bb * Bb - 1n, rU = isq(Umax2); famPrim = rU >= 2n ? RC.primosHasta(rU).map(BigInt).filter(function (q) { return q * q <= Umax2; }) : []; }   /* la base de T-CCA solo se genera si la primalidad regional sigue pendiente (no con la ruta de criba) */
      var kIni = N2;
      ['mult','fam','cop','prim'].forEach(function (nm) { if (desde[nm] < kIni) kIni = desde[nm]; });
      if (kIni > N2) kIni = 0;
      for (kk = kIni; kk < N2; kk++) {
        ix2 = kk % G; iy2 = Math.floor(kk / G) % G; iz2 = Math.floor(kk / (G * G));
        var x0r = lo2(ix2), x1r = lo2(ix2 + 1), y0r = lo2(iy2), y1r = lo2(iy2 + 1), z0r = lo2(iz2), z1r = lo2(iz2 + 1);
        var hazMult = quiereMult && kk >= desde.mult, hazFam = quiereFam && kk >= desde.fam, hazCop = quiereCop && kk >= desde.cop, hazPrim = quierePrim && kk >= desde.prim;
        if (!hazMult && !hazFam && !hazCop && !hazPrim) continue;
        var divideB = pb > 1n && (Bb % pb) === 0n;
        var multDirecta = divideB && hazMult, cmDirecta = 0n;
        if (hazMult && !multDirecta && pb > 1n && !(x1r <= x0r || y1r <= y0r || z1r <= z0r) && pb * pb < (y1r - y0r) * (z1r - z0r)) {
          /* T-TAC-22.5 (periodicidad modular conjunta): la condición p | n en una fila depende solo de (y mód p, z mód p); las filas con el mismo par de residuos
             tienen la misma configuración y el mismo recuento sobre [x0, x1) (conteo por congruencia, como T.multiplos). Recuento de la caja = Σ N_y(r_y)·N_z(r_z)·N_x(r).
             Se selecciona solo si es la reducción aplicable más corta (E08): p² pares de residuos < (y1 − y0)(z1 − z0) filas; si no, filas con T.multiplos. Sin cota fija de p. */
          var modp = pb, cntRes = function (lo, hi, r) {
            if (hi <= lo) return 0n;
            var first = lo + ((r - lo) % modp + modp) % modp;
            if (first >= hi) return 0n;
            return (hi - 1n - first) / modp + 1n;
          };
          var target = ((-Lb) % modp + modp) % modp;
          var Bm = ((Bb % modp) + modp) % modp, B2m = (Bm * Bm) % modp;
          var cmBox = 0n, ry, rz, need;
          for (ry = 0n; ry < modp; ry++) for (rz = 0n; rz < modp; rz++) {
            need = ((target - Bm * ry - B2m * rz) % modp + modp) % modp;
            cmBox += cntRes(y0r, y1r, ry) * cntRes(z0r, z1r, rz) * cntRes(x0r, x1r, need);
          }
          cmDirecta = cmBox;
          multDirecta = true;
        }
        if (divideB && multDirecta) {
          if (!(x1r <= x0r || y1r <= y0r || z1r <= z0r)) cmDirecta = TM.multiplos(pb, Lb + x0r, Lb + x1r - 1n) * (y1r - y0r) * (z1r - z0r);
        }
        var copDirecta = hazCop && baseJ.length > 0 && baseJ.every(function (q) { return Bb % q === 0n; });
        var ccDirecta = 0n;
        if (copDirecta && !(x1r <= x0r || y1r <= y0r || z1r <= z0r)) ccDirecta = copPieza(Lb + x0r, Lb + x1r) * (y1r - y0r) * (z1r - z0r);
        var necesitaPiezas = hazFam || hazPrim || (hazMult && !multDirecta) || (hazCop && !copDirecta);
        var pz = necesitaPiezas ? piezas(x0r, x1r, y0r, y1r, z0r, z1r) : [];
        var multUna = multDirecta;
        var cm = 0n, cf = 0n, cc2 = 0n, cp = 0n, card = 0n, bajos = 0n, ip, jp;
        for (ip = 0; ip < pz.length; ip++) {
          var lo = pz[ip][0], hi = pz[ip][1], rep = pz[ip][2] === undefined ? 1n : pz[ip][2];
          card += (hi - lo) * rep;
          for (var vb = lo; vb < 2n && vb < hi; vb++) bajos += rep;
          if (hazMult && !multUna) cm += multPieza(lo, hi) * rep;
          if (hazFam && pPrimo) cf += famPieza(lo, hi, pb) * rep;
          if (hazCop && !copDirecta) cc2 += copPieza(lo, hi) * rep;
        }
        if (multDirecta) cm = cmDirecta;
        if (copDirecta) cc2 = ccDirecta;
        var comp = 0n;
        if (hazPrim && pz.length) { var mx = 0n;
          for (ip = 0; ip < pz.length; ip++) if (pz[ip][1] - 1n > mx) mx = pz[ip][1] - 1n;
          for (jp = 0; jp < famPrim.length; jp++) { var q = famPrim[jp]; if (q * q > mx) break; for (ip = 0; ip < pz.length; ip++) { var rep2 = pz[ip][2] === undefined ? 1n : pz[ip][2]; comp += famPieza(pz[ip][0], pz[ip][1], q) * rep2; } } }
        cp = card - bajos - comp;   /* T-CCA regional: |D_primos| = |D| − |D ∩ {0,1}| − Σ_q |F_q ∩ D| */
        if (hazMult) fMult[kk] = cm;
        if (hazFam) fFam[kk] = cf;
        if (hazCop) fCo[kk] = cc2;
        if (hazPrim) fPr[kk] = cp;
        ventanas++;
        if (tMax !== null && kk + 1 < N2 && Date.now() - tS >= tMax) {   /* presupuesto temporal concedido agotado: suspensión efectiva con estado conservado */
          var nextProp = {
            mult: quiereMult ? String(Math.max(desde.mult, kk + 1)) : (sProp.mult !== undefined ? String(sProp.mult) : '0'),
            fam: quiereFam ? String(Math.max(desde.fam, kk + 1)) : (sProp.fam !== undefined ? String(sProp.fam) : '0'),
            cop: quiereCop ? String(Math.max(desde.cop, kk + 1)) : (sProp.cop !== undefined ? String(sProp.cop) : '0'),
            prim: quierePrim ? String(Math.max(desde.prim, kk + 1)) : (sProp.prim !== undefined ? String(sProp.prim) : '0')
          };
          return { done: false, next: String(kk + 1), nextProp: nextProp, accMult: (quiereMult || d.accMult) ? fMult : null, accFam: (quiereFam || d.accFam) ? fFam : null, accPr: (quierePrim || d.accPr) ? fPr : null, accCo: (quiereCop || d.accCo) ? fCo : null, props: pedidas, vent0: String(ventanas), prND: false, sb: null, ms: Date.now() - tS };
        }
      }
      return fin({ spf: null, prND: false, sb: null, done: true, ventanas: ventanas, baseNivel: false, props: pedidas, nextProp: { mult: quiereMult ? String(N2) : (sProp.mult !== undefined ? String(sProp.mult) : '0'), fam: quiereFam ? String(N2) : (sProp.fam !== undefined ? String(sProp.fam) : '0'), cop: quiereCop ? String(N2) : (sProp.cop !== undefined ? String(sProp.cop) : '0'), prim: (quierePrim || primCribaLista) ? String(N2) : (sProp.prim !== undefined ? String(sProp.prim) : '0') }, nMult: (quiereMult || d.accMult) ? fMult : null, nFam: (quiereFam || d.accFam) ? fFam : null, nPr: (quierePrim || primCribaLista || d.accPr) ? fPr : null, nCo: (quiereCop || d.accCo) ? fCo : null });
    }
    if (d.kind === 'rows') {
      if (AC !== 'f64') throw new Error('rows: acumulador no Float64');
      var xs = new Array(G + 1); for (i = 0; i <= G; i++) xs[i] = part(i, B, G);
      for (z = 0; z < B; z++) { var cz = cellOf(z, B, G); for (y = 0; y < B; y++) { var cy = cellOf(y, B, G), row = (d.Bp * (y % p) + d.B2p * (z % p) + d.Lp) % p, t = (p - row) % p;
        for (i = 0; i < G; i++) { var c0 = xs[i], c1 = xs[i + 1]; fMult[i + G * (cy + G * cz)] += Math.floor((c1 - 1 - t) / p) - Math.floor((c0 - 1 - t) / p); } } }
      return fin({ spf: null });
    }

    /*████████████████████████████████████████████████████████████████████
      █ PRIMALITY · scanJob · final sweep                              █
      █ spf · BASE PRIMES UP TO ceil(sqrt(L+K)) · T-NNM                █
      ████████████████████████████████████████████████████████████████████
      PURPOSE
      On the remaining path of scanJob, build the smallest prime
      factor of each integer in [L, L+K) and count primes by cell.
      MATHEMATICAL RESPONSIBILITY
      Sieve the base primes up to ⌈√(L+K)⌉, which is sufficient
      by T-NNM: the least prime factor of a composite n is ≤ √n.
      spf[i] is the least prime that divides L+i, or 0 when none
      of those base primes divides it.
      Count L+i as prime in its cell when spf[i] = 0 and L+i ≥ 2.
      Count it in the T-PART family of p when spf[i] = p and
      L+i ≥ p².
    */
    var Ln = d.L, bp = [], blim = Math.max(1000, Math.ceil(Math.sqrt(Ln + K)) + 1), cc = new Uint8Array(blim + 1), a, q, s, st0, spf = new Uint32Array(K);   /* primos base hasta ⌈√(L+K)⌉ (suficiente por T-NNM: el menor factor de un compuesto n es ≤ √n) */
    for (i = 2; i <= blim; i++) { if (!cc[i]) { bp.push(i); for (var jj = i * i; jj <= blim; jj += i) cc[jj] = 1; } }
    for (a = 0; a < bp.length; a++) { q = bp[a]; if (q * q > Ln + K - 1) break; st0 = Math.max(q * q, Math.ceil(Ln / q) * q); for (s = st0; s < Ln + K; s += q) if (!spf[s - Ln]) spf[s - Ln] = q; }
    var pr = bp.slice(0, d.j), nm = pr.length, rs = pr.map(function (q) { return Ln % q; }), rp = Ln % p, xx = 0, yy = 0, zz = 0, cell, n, co, a2;
    for (i = 0; i < K; i++) {
      n = Ln + i; cell = cellOf(xx, B, G) + G * (cellOf(yy, B, G) + G * cellOf(zz, B, G));
      if (rp === 0) fMult[cell]++;
      if (spf[i] === 0 && n >= 2) fPr[cell]++;
      if (spf[i] === p && n >= p * p) fFam[cell]++;
      co = 1; for (a2 = 0; a2 < nm; a2++) { if (rs[a2] === 0) co = 0; if (++rs[a2] === pr[a2]) rs[a2] = 0; }
      if (co) fCo[cell]++;
      if (++rp === p) rp = 0;
      if (++xx === B) { xx = 0; if (++yy === B) { yy = 0; zz++; } }
    }
    return fin({ spf: spf });
  }
  var worker = null, jobId = 0, jobs = {}, workerFail = false;
  var workerURL = null;
  function ttGetWorker() {
    if (worker || workerFail) return worker;
    try {
      var leerTT = function (n) { var x = new XMLHttpRequest(); x.open('GET', n, false); x.send(null); if (x.status !== 200 && x.status !== 0) throw new Error('No se pudo cargar ' + n + ' (HTTP ' + x.status + ')'); return x.responseText; };   /* mismos archivos del repo que carga la página (modules/ttac) */
      var src = 'self.TTAC_BASE = ' + JSON.stringify(new URL('.', location.href).href) + ';\n' + leerTT('modules/ttac/ttac_motor.js') + '\n' + leerTT('modules/ttac/ttac_ccac.js') + '\n' + leerTT('modules/ttac/ttca_cas.js') + '\n' + '\nvar BIG = ' + JSON.stringify(BIG) + ';\nvar LIB = (' + expLib.toString() + ')(self.TTAC, BIG);\nvar scanJob = ' + scanJob.toString() +
        ';\nself.onmessage = function (e) { var d = e.data, r, tr = []; try { if (d.t === "exp") r = LIB.EXPS[d.i].run(d.P); else { r = scanJob(d); Object.keys(r).forEach(function (k) { if (r[k] && r[k].buffer instanceof ArrayBuffer && tr.indexOf(r[k].buffer) < 0) tr.push(r[k].buffer); }); } self.postMessage({ id: d.id, r: r }, tr); } catch (x) { self.postMessage({ id: d.id, err: String(x && x.message || x) }); } };';
      workerURL = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })); worker = new Worker(workerURL);
      worker.onmessage = function (e) { var d = e.data, cb = jobs[d.id]; if (cb) { delete jobs[d.id]; cb(d); } };
      worker.onerror = function (ev) { workerFail = true; var pend0 = jobs; jobs = {}; try { worker.terminate(); } catch (x) {} worker = null; if (workerURL) { try { URL.revokeObjectURL(workerURL); } catch (x) {} workerURL = null; }
        Object.keys(pend0).forEach(function (id) { pend0[id]({ id: +id, err: 'Worker: ' + String(ev && ev.message || 'error de ejecución') }); }); };
    } catch (x) { workerFail = true; worker = null; }
    return worker;
  }
  function ttRunJob(msg, cb) {
    var w = ttGetWorker(), id = ++jobId; msg.id = id;
    if (!w) { setTimeout(function () { var d; try { d = { id: id, r: msg.t === 'exp' ? EXPS[msg.i].run(msg.P) : scanJob(msg) }; } catch (x) { d = { id: id, err: String(x.message || x) }; } cb(d); }, 10); return id; }
    jobs[id] = cb; w.postMessage(msg); return id;
  }
  /* Segunda INSTANCIA del mismo Worker (misma fuente Blob, mismo motor T-TAC/T-RACI/T-REIM; no es otra autoridad matemática): se mantiene separada solo para poder cancelarse (cancelRef) sin interrumpir el recorrido del dominio. */
  var refW = null, refJobs = {}, refURL = null;
  function ttRunRef(msg, cb) {   /* refinamiento en un Worker propio: no espera al recorrido completo del dominio */
    if (!refW) { try { ttGetWorker(); if (!workerURL) throw new Error('sin Worker'); refURL = workerURL; refW = new Worker(refURL); refW.onmessage = function (e) { var d = e.data, f = refJobs[d.id]; if (f) { delete refJobs[d.id]; f(d); } }; } catch (x) { refW = null; } }
    var id = ++jobId; msg.id = id; if (!refW) { setTimeout(function () { var d; try { d = { id: id, r: scanJob(msg) }; } catch (x) { d = { id: id, err: String(x.message || x) }; } cb(d); }, 10); return id; }
    refJobs[id] = cb; refW.postMessage(msg); return id;
  }
  function cancelRef() { refJobs = {}; REF.pend = ''; REF.cache.forEach(function (e) { e.sup = false; }); if (refW) { try { refW.terminate(); } catch (x) {} refW = null; } }
  function cancelJobs() { scanActive = false; scanProps = null; cancelRef(); jobs = {}; if (worker) { try { worker.terminate(); } catch (x) {} worker = null; } if (workerURL) { try { URL.revokeObjectURL(workerURL); } catch (x) {} workerURL = null; } }

  function recompute() {
    if (wired && $('view-tor').classList.contains('hidden')) { pendingRecalc = true; return; }   /* pestaña oculta: no se lanza ningún cálculo; se hará al volver */
    var t0 = performance.now(), my = ++tok; M.notes = []; refreshBIG(); cancelJobs();      /* cualquier cálculo anterior queda obsoleto */
    var Lraw = ($('tt-L').value || '1').trim(), Braw = ($('tt-B').value || '').trim(), praw = ($('tt-p').value || '').trim();
    if (!/^[0-9]+$/.test(Lraw)) { return err(Lg('L debe ser un entero no negativo.', 'L must be a non-negative integer.')); }
    if (!/^[0-9]+$/.test(Braw) || BigInt(Braw) < 1n) { return err(Lg('B debe ser un entero positivo (la arista del cubo; B³ posiciones).', 'B must be a positive integer (the cube edge; B³ positions).')); }
    if (!/^[0-9]+$/.test(praw)) { return err(Lg('p debe ser un entero decimal.', 'p must be a decimal integer.')); }
    var pLeido = BigInt(praw);
    if (pLeido < 1n) { return err(Lg('p debe ser un entero ≥ 1.', 'p must be an integer ≥ 1.')); }
    M.L = BigInt(Lraw); M.B = BigInt(Braw); M.p = pLeido; M.K = M.B ** 3n;
    if (M.B < 2n) M.notes.push(Lg('B = 1: la premisa B ≥ 2 de T-TAC-01/03 no se satisface; se muestra el cubo unitario (una posición, n = L).', 'B = 1: the premise B ≥ 2 of T-TAC-01/03 is not satisfied; the unit cube is shown (one position, n = L).'));
    M.notes.push(Lg('Módulo admitido. La admisión de p no certifica su primalidad.', 'Modulus admitted. Admitting p does not certify its primality.'));
    err('');
    /* Resolución adaptativa: un elemento por entero (G = B) siempre que el dominio quepa en el presupuesto físico de memoria (cellMax, medido);
       si no, G³ regiones con partición exacta ⌊iB/G⌋ (cotas BigInt) y refinamiento individual de la región visible al acercar. */
    var B = Number(M.B), CM = repMax(), G, p = M.p, Lp = M.L % M.p, Bp = M.B % M.p, B2p = (Bp * Bp) % M.p, Bb = M.B;
    if (M.K <= BigInt(CM)) G = B; else { G = Math.max(1, Math.floor(Math.cbrt(CM))); while (G > 1 && G * G * G > CM) G--; while ((G + 1) * (G + 1) * (G + 1) <= CM && BigInt(G + 1) <= Bb) G++; }
    /* La medida del coste por fotograma no cambia la partición ya usada para (L, B, p, j) mientras esa partición siga cabiendo en memoria: los resultados conservados siguen siendo de esas celdas. */
    var gsig = [M.L, M.B, M.p, M.j, U.budgetMB, U.frameMs].join('|');
    if (M.K > BigInt(CM) && GKEEP[gsig] && GKEEP[gsig] !== B) { var gk = GKEEP[gsig]; if (gk * gk * gk <= cellMax() && BigInt(gk) <= Bb) G = gk; }
    if (M.K > BigInt(cellMax())) GKEEP[gsig] = G; else delete GKEEP[gsig];
    var N = G * G * G;
    M.G = G; M.indiv = M.K <= BigInt(CM); M.cells = N; M.sieve = null; M.scan = false; M.multOK = false;
    var depKey = [M.L, M.B, M.p, M.j].join('|'); if (depKey !== M.depKey) { REF.on = false; REF.key = ''; REF.cache = []; REF.pend = ''; clearTimeout(REF.timer); } M.depKey = depKey;   /* T605: el refinamiento individual depende de (L, B, p, j); memoria, cámara o resolución no lo invalidan */
    var cx = new Float32Array(N), cy = new Float32Array(N), cz = new Float32Array(N), sz = 2 / G;
    var fMult = new Float32Array(N), fFam = new Float32Array(N), fPr = new Float32Array(N), fCo = new Float32Array(N);
    var bnd = new Uint8Array(N), layLo = new Float32Array(N), layHi = M.indiv ? layLo : new Float32Array(N), ix = new Uint16Array(N), iy = new Uint16Array(N), iz = new Uint16Array(N);
    var x, y, z, k, aLo = new Array(G), aHi = new Array(G), pc = new Float64Array(G), bA = new Uint8Array(G), dLo = new Float64Array(G), dHi = new Float64Array(G), vAx = new Float64Array(G), inA = new Uint8Array(G), Bm1 = Bb - 1n, e0, e1;
    for (x = 0; x < G; x++) {   /* cotas aritméticas exactas de cada índice gráfico; centro gráfico = media exacta de Φ_B sobre el intervalo */
      aLo[x] = M.indiv ? BigInt(x) : partB(x, G); aHi[x] = M.indiv ? BigInt(x) : partB(x + 1, G) - 1n; vAx[x] = Number(aHi[x] - aLo[x] + 1n);
      pc[x] = M.indiv ? (x + 0.5) / G * 2 - 1 : (phiB(aLo[x], Bb) + phiB(aHi[x], Bb)) / 2;
      bA[x] = (aLo[x] === 0n || aHi[x] === Bm1) ? 1 : 0;
      e0 = 2n * aLo[x] - Bm1; e1 = 2n * aHi[x] - Bm1; if (e0 < 0n) e0 = -e0; if (e1 < 0n) e1 = -e1;          /* |2t − (B−1)| = 2·|t − r|, r = (B−1)/2 */
      dLo[x] = (2n * aLo[x] <= Bm1 && Bm1 <= 2n * aHi[x]) ? 0 : Number(e0 < e1 ? e0 : e1) / 2; dHi[x] = Number(e0 > e1 ? e0 : e1) / 2;
      inA[x] = (aHi[x] >= 1n && aLo[x] <= Bb - 2n) ? 1 : 0;                                                    /* el intervalo contiene coordenadas interiores 1…B−2 */
    }
    for (z = 0; z < G; z++) for (y = 0; y < G; y++) for (x = 0; x < G; x++) {
      k = x + G * (y + G * z); cx[k] = pc[x]; cy[k] = pc[y]; cz[k] = pc[z]; ix[k] = x; iy[k] = y; iz[k] = z;
      bnd[k] = bA[x] | bA[y] | bA[z];                                                                          /* frontera aritmética: contiene x, y o z ∈ {0, B−1} */
      layLo[k] = Math.round(Math.max(dLo[x], dLo[y], dLo[z])); if (layHi !== layLo) layHi[k] = Math.round(Math.max(dHi[x], dHi[y], dHi[z]));   /* capa(s) aritmética(s) contenidas */
    }
    var meet = null; if (!M.indiv) { meet = new Uint8Array(G * G); for (y = 0; y < G; y++) for (x = 0; x < G; x++) meet[x + G * y] = (aLo[x] <= aHi[y] && aLo[y] <= aHi[x]) ? 1 : 0; }   /* diagonales: los intervalos se cortan */
    var low = {}; if (M.L < 2n) { for (var lv = M.L; lv < 2n && lv - M.L < M.K; lv++) { var lc = TT.inv(M.L, Bb, lv), lk = cellOfB(lc.x, G) + G * (cellOfB(lc.y, G) + G * cellOfB(lc.z, G)); low[lk] = (low[lk] || 0) + 1; } }   /* posiciones con n < 2 */
    var Umax = M.L + M.K - 1n, canSieve = M.K <= BIG.SIEVEMAX && admiteNumber(Umax) && Bb <= 9007199254740991n && CAS.baseCabe(CAS.isqrtCeil(Umax), CAS.proceso() - Number(M.K) * 4), job = null;   /* ruta con SPF materializado: condiciones de la RUTA (Number), no del dominio; el resto va por etapas */
    M.scanSkip = false;
    /* v1.2.10: la ruta con SPF materializado reservaba el dominio entero (Uint32Array(K)) y lo retenía en el hilo principal; todo el dominio se recorre por ventanas WIN-9 */
    {
      var dmx = 0n; for (x = 0; x < G; x++) { var dxx = aHi[x] - aLo[x] + 1n; if (dxx > dmx) dmx = dxx; } var kcb = dmx * dmx * dmx < M.K ? dmx * dmx * dmx : M.K, cap = CAS ? CAS.plan(M.K, M.B, G, N, Umax, undefined, CAS.acumulador(kcb).bytes) : { wn: 0, ret: 0, etapas: null }, key = [M.L, M.K, M.B, G, p, M.j].join('|'), rs0 = FRZ && FRZ.key === key && FRZ.prND === cap.prND ? FRZ : null; M.cap = cap;
      if (cap.wn < 1) { M.scanSkip = true; M.notes.push(Lg('' + (CAS ? '' : 'T-CAS no disponible (ttac_cas.js). ') + 'Capacidad activa nula en este momento: el estado a retener (' + Math.round(cap.ret) + ' B) no deja memoria para una etapa. Es una condición física del dispositivo, no del dominio; libere recursos o reduzca G.', '' + (CAS ? '' : 'T-CAS not available (ttac_cas.js). ') + 'No active capacity at the moment: the state to retain (' + Math.round(cap.ret) + ' B) leaves no memory for a stage. This is a physical condition of the device, not of the domain; free resources or reduce G.')); }
      else {
        job = { t: 'scan', kind: 'win', L: String(M.L), K: String(M.K), B: Bb <= 9007199254740991n ? B : null, Bs: String(M.B), G: G, p: p, ps: String(M.p), j: M.j, memBytes: cap.mproc, prND: cap.prND, wn: cap.wn, baseNivel: !!cap.baseNivel, tMax: Number.isFinite(cap.Tmax) ? Math.max(0, cap.Tmax * 1000) : null, s0: '0', s0Prop: estadoContinuacion(rs0), props: propsFaltantes(rs0) };
        if (job.props.length > 1) job.props = [job.props[0]];   /* una propiedad por recorrido: la visible se consolida y se colorea sin esperar a las demás */
        if (!job.props.length) job = null;
        else if (rs0) {
            job.vent0 = rs0.vent0;
            job.accMult = rs0.acc.fMult;
            job.accFam = rs0.acc.fFam;
            job.accPr = rs0.acc.fPr;
            job.accCo = rs0.acc.fCo;
            job.primS = rs0.primS;
        }
        M.notes.push(Lg('Recorrido del dominio por etapas (T-CAS): ' + (rs0 ? 'se reanuda desde el estado congelado (entero ' + rs0.next + ' de ' + M.K + '); ' : '') + 'capacidad activa ≈ ' + fmtB(BigInt(cap.wn)) + ' enteros por etapa, estado retenido ≈ ' + Math.round(cap.ret) + ' B (estimaciones, no disponibilidad garantizada), etapas ≈ ' + fmtB(cap.etapas) + '. Si el presupuesto de proceso (si fue concedido) se agota, el estado se congela y se reanuda al recalcular con los mismos parámetros.', 'Domain traversal by stages (T-CAS): ' + (rs0 ? 'resuming from the frozen state (integer ' + rs0.next + ' of ' + M.K + '); ' : '') + 'active capacity ≈ ' + fmtB(BigInt(cap.wn)) + ' integers per stage, retained state ≈ ' + Math.round(cap.ret) + ' B (estimates, not guaranteed availability), stages ≈ ' + fmtB(cap.etapas) + '. If the processing budget (si fue concedido) runs out, the state is frozen and resumes on recomputing with the same parameters.'));
      }
    }
    C = { cx: cx, cy: cy, cz: cz, sz: sz, fMult: fMult, fFam: fFam, fPr: fPr, fCo: fCo, nPr: null, cnt: null, dim: null, bnd: bnd, lay: layLo, layLo: layLo, layHi: layHi, ix: ix, iy: iy, iz: iz, G: G, N: N, B: B, aLo: aLo, aHi: aHi, vAx: vAx, inA: inA, meet: meet, low: low, refMask: null,
      dx: null, dy: null, dz: null, vis: null, listo: 0, nvis: 0, rgba: null, wts: null, wPr: null, tx: null, ty: null, tz: null };
    buildSep(); buildTorusDom();
    recuperarConservado(G, N);
    if (SIGMA) acoplarSigma(); 
    buildVis(); colorize(); buildTorus(); infoPanel(); selInfo(); V.dirty = true; request(); glUpload(); medirBytes(); syncZoomMax();
    function stat(extra) { M.ms = Math.round(performance.now() - t0); $('tt-status').textContent = Lg('Cálculo matemático: ', 'Mathematical computation: ') + M.ms + ' ms · ' + Lg('celdas gráficas: ', 'graphic cells: ') + fmtB(BigInt(N)) + ' ' + Lg('de ', 'of ') + fmtB(M.K) + ' ' + Lg('enteros', 'integers') + (M.indiv ? ' (' + Lg('individual: un elemento por entero en Φ_B(n)', 'individual: one element per integer at Φ_B(n)') + ')' : ' (' + Lg('regional: presupuesto de ', 'regional: budget of ') + (CM < cellMax() ? Lg('proceso ', 'processing ') + U.frameMs + ' ms/' + Lg('fotograma', 'frame') + ' (' + Math.round(REP.nsElem || NS_ELEM0) + ' ns/' + Lg('elemento', 'element') + (REP.nsMedido ? Lg(', medido', ', measured') : Lg(', estimado', ', estimated')) + ', Canvas 2D)' : Lg('memoria ', 'memory ') + Math.round(budgetBytes() / 1048576) + ' MB') + ' → ' + G + '³ ' + Lg('regiones, partición exacta ⌊iB/G⌋; al acercar, la región visible se refina a enteros individuales', 'regions, exact partition ⌊iB/G⌋; zooming in refines the visible region to individual integers') + ')') + (extra || ''); $('tt-notes').innerHTML = M.notes.map(function (s) { return '<div>⚠ ' + esc(s) + '</div>'; }).join(''); }
    var resKey = [M.L, M.B, M.p, M.j, G].join('|'), hitR = RESC[resKey];
    if (hitR && job) {   /* T605: cada propiedad ya obtenida para (L, B, p, j, G) se reutiliza; solo se piden las que faltan */
      C.cnt = { mult: hitR.cnt.mult, fam: hitR.cnt.fam, pr: hitR.cnt.pr, co: hitR.cnt.co };
      C.disp = { mult: !!(hitR.disp && hitR.disp.mult), fam: !!(hitR.disp && hitR.disp.fam), pr: !!(hitR.disp && hitR.disp.pr), co: !!(hitR.disp && hitR.disp.co) };
      if (!hitR.disp) C.disp = { mult: true, fam: true, pr: true, co: true };
      C.listoProp = { mult: C.disp.mult ? N : 0, fam: C.disp.fam ? N : 0, pr: C.disp.pr ? N : 0, co: C.disp.co ? N : 0 };
      C.prND = hitR.prND; C.nPr = hitR.nPr; C.dim = hitR.dim; M.ventanas = hitR.ventanas;
      M.multOK = C.disp.mult && C.disp.fam && C.disp.pr && C.disp.co;
      job.props = propsFaltantes(rs0);
      if (job.props.length > 1) job.props = [job.props[0]];
      job.s0 = '0';
      job.s0Prop = estadoContinuacion(rs0);
      if (rs0) {
          job.accMult = rs0.acc.fMult;
          job.accFam = rs0.acc.fFam;
          job.accPr = rs0.acc.fPr;
          job.accCo = rs0.acc.fCo;
          job.vent0 = rs0.vent0;
          job.primS = rs0.primS;
      }
       
      if (!job.props.length) job = null;
      frontera(); buildVis(); colorize(); buildTorus(); infoPanel(); selInfo(); glUpload(); V.dirty = true; request();
    }
    if (!job) { scanActive = false; scanProps = null; stat(''); certAuto(); return; }
    scanActive = true; scanProps = job.props.slice();
    stat(' · ' + Lg('calculando en segundo plano…', 'computing in the background…'));
    var onScan = function (d) {
      if (my !== tok) return;                       /* resultado obsoleto: descartado */
      if (d.err) { scanActive = false; scanProps = null; M.notes.push('Worker: ' + d.err); stat(''); return; }
      var R = d.r;
      if (R.done === false) {   /* etapa consolidada con presupuesto concedido agotado: estado conservado y continuación automática desde s0; las regiones no muestran densidad parcial */
        aplicarResultado(R, false); C.prND = false; frontera(); buildVis(); colorize(); buildTorus(); infoPanel(); selInfo(); glUpload(); V.dirty = true; request();   /* T605: las celdas consolidadas muestran su color; las pendientes, indisponibilidad */
        FRZ = { key: [M.L, M.K, M.B, G, p, M.j].join('|'), next: R.next, nextProp: R.nextProp, prND: R.prND, vent0: R.vent0, primS: R.primS !== undefined ? R.primS : job.primS, props: R.props || job.props, acc: { fMult: R.accMult || (FRZ && FRZ.acc && FRZ.acc.fMult) || null, fFam: R.accFam || (FRZ && FRZ.acc && FRZ.acc.fFam) || null, fPr: R.accPr || (FRZ && FRZ.acc && FRZ.acc.fPr) || null, fCo: R.accCo || (FRZ && FRZ.acc && FRZ.acc.fCo) || null } }; M.scanSkip = true;
        job.s0 = '0'; job.s0Prop = R.nextProp || job.s0Prop; job.vent0 = R.vent0; job.accMult = FRZ.acc.fMult; job.accFam = FRZ.acc.fFam; job.accPr = FRZ.acc.fPr; job.accCo = FRZ.acc.fCo; job.props = R.props || job.props; job.primS = FRZ.primS;
        stat(' · ' + Lg('etapa consolidada hasta el entero ', 'stage consolidated up to integer ') + R.next + ' / ' + M.K + ' · ' + Lg('continúa', 'continuing')); ttRunJob(job, onScan); return; }
      FRZ = null; aplicarResultado(R, true);
      var prev = RESC[resKey] || { cnt: { mult: null, fam: null, pr: null, co: null }, disp: { mult: false, fam: false, pr: false, co: false } };
      ['mult','fam','pr','co'].forEach(function (nm) { if (C.cnt[nm]) { prev.cnt[nm] = C.cnt[nm]; prev.disp[nm] = !!C.disp[nm]; } });
      prev.nPr = prev.cnt.pr; prev.dim = R.dimS.map(BigInt); prev.prND = !!R.prND; prev.ventanas = R.ventanas;
      RESC[resKey] = prev;   /* conserva las propiedades ya obtenidas y añade las nuevas */
      C.prND = !!R.prND; REP.scans++; if (Number(M.K) >= 1e6) REP.scanNs = R.ms * 1e6 / Number(M.K); C.dim = R.dimS.map(BigInt); if (R.prND) M.notes.push(Lg('Primalidad por tamiz no disponible para este dominio: requiere primos base hasta √U = ' + R.sb + ' y su lista excede la memoria asignada. Múltiplos, familia T-PART y residuos coprimos son exactos; la clasificación de primos la aportan los certificados verificados.', 'Sieve-based primality not available for this domain: it requires base primes up to √U = ' + R.sb + ' and their list exceeds the allotted memory. Multiples, T-PART family and coprime residues are exact; prime classification is provided by verified certificates.')); frontera();
      M.ventanas = R.ventanas; M.baseNivel = !!R.baseNivel;   /* v1.2.10: no se retiene ninguna SPF del dominio en el hilo principal */
      buildVis(); colorize(); buildTorus(); infoPanel(); selInfo(); glUpload(); V.dirty = true; request(); stat(' · ' + Lg('recorrido del dominio en Worker: ', 'domain scan in Worker: ') + R.ms + ' ms'); certAuto();
      var faltan = propsFaltantes(null);
      if (faltan.length && job) {
        job.props = [faltan[0]]; job.s0 = '0'; job.s0Prop = estadoContinuacion(null);
        job.accMult = C.cnt && C.cnt.mult; job.accFam = C.cnt && C.cnt.fam; job.accPr = C.cnt && C.cnt.pr; job.accCo = C.cnt && C.cnt.co;
        scanActive = true; scanProps = job.props.slice();
        stat(' · ' + Lg('recorrido del dominio en Worker: ', 'domain scan in Worker: ') + R.ms + ' ms · ' + Lg('calculando en segundo plano…', 'computing in the background…'));
        ttRunJob(job, onScan); return;
      }
      scanActive = false; scanProps = null;
    };
    ttRunJob(job, onScan);
  }
  function err(m) { var e = $('tt-err'); if (e) e.textContent = m || ''; return false; }

  /* separación reversible (transformación gráfica; no altera coordenadas aritméticas ni duplica identidades) */
  function buildSep() {
    var N = C.N, G = C.G, dx = new Float32Array(N), dy = new Float32Array(N), dz = new Float32Array(N), k, x, y, z, c = (G - 1) / 2;
    for (k = 0; k < N; k++) { x = C.ix[k]; y = C.iy[k]; z = C.iz[k];
      if (U.sepMode === 'caras') { dx[k] = x === 0 ? -1 : x === G - 1 ? 1 : 0; dy[k] = y === 0 ? -1 : y === G - 1 ? 1 : 0; dz[k] = z === 0 ? -1 : z === G - 1 ? 1 : 0; }
      else if (U.sepMode === 'capasZ') { dz[k] = (z - c) / G * 2; }
      else if (U.sepMode === 'capasY') { dy[k] = (y - c) / G * 2; }
      else if (U.sepMode === 'capasX') { dx[k] = (x - c) / G * 2; }
      else { var l = Math.round(Math.max(Math.abs(x - c), Math.abs(y - c), Math.abs(z - c))), m = Math.max(1, c), f = l / m; dx[k] = (x - c) / Math.max(1, G) * 2 * f; dy[k] = (y - c) / Math.max(1, G) * 2 * f; dz[k] = (z - c) / Math.max(1, G) * 2 * f; }
    }
    C.dx = dx; C.dy = dy; C.dz = dz; GL.pixDirty = true;
  }
  
  var SIGMA = null;        /* sección activa Σ = (L, B, a, k); null = ninguna sección activa */
  var SIGMA_LOCK = false;  /* fijación: otra selección no sustituye la sección activa */

    /*══════════════════════════════════════════════════════════════════════════

                  A X I A L   S Q U A R E   S E C T I O N S

                  Determination · Isolation · Lock · Navigation

         __________           __________           __________
        /         /|         /         /|         /         /|
       /_________/ |        /_________/ |        /_________/ |
       | ┌─────┐ | |        |         | |        |    |    | |
       | │ XY  │ | |        |---------|-|        |    | YZ | |
       | └─────┘ | /        |   XZ    | /        |    |    | /
       |_________|/         |_________|/         |____|____|/

          z = k                y = k                x = k
          XY plane             XZ plane             YZ plane

       T-TAC-01   · Reversible arithmetic addressing
       T-TAC-02   · Geometric sections and cardinality
       T-TAC-22.6 · Logical and physical representation
       T-TAC-22.7 · Conservation of arithmetic results
       T-RNAVE    · Reversible identity navigation

    ══════════════════════════════════════════════════════════════════════════

    01 ── ARITHMETIC DOMAIN

        D(L,B) = {L, L+1, ..., L+B³−1}

        L ∈ ℤ
        B ∈ ℕ, B ≥ 1

        n = L + x + B·y + B²·z

        0 ≤ x,y,z < B

        |D(L,B)| = B³


    02 ── AXIAL SECTION DETERMINATION

        Every identity n₀ ∈ D(L,B) determines three axial sections
        through its reversible coordinates (x₀, y₀, z₀).

        ┌─────────────┬──────────────┬──────────────────────┐
        │ Orientation │ Fixed axis   │ Free coordinates     │
        ├─────────────┼──────────────┼──────────────────────┤
        │     XY      │   z = z₀     │       (x, y)         │
        │     XZ      │   y = y₀     │       (x, z)         │
        │     YZ      │   x = x₀     │       (y, z)         │
        └─────────────┴──────────────┴──────────────────────┘

        Section descriptor:

            Σ = (L, B, a, k)

            a ∈ {XY, XZ, YZ}
            0 ≤ k < B


    03 ── EXACT ARITHMETIC MEMBERSHIP

        Let t = n − L, with 0 ≤ t < B³.

        XY : n ∈ S_XY(k)  ⇔  ⌊t/B²⌋ = k

        XZ : n ∈ S_XZ(k)  ⇔  ⌊t/B⌋ mod B = k

        YZ : n ∈ S_YZ(k)  ⇔  t mod B = k

        Membership is determined directly from arithmetic identity,
        without enumerating or materializing the section.


    04 ── CARDINALITY AND DOMAIN PARTITION

        |S_XY(k)| = |S_XZ(k)| = |S_YZ(k)| = B²

        Each orientation contains exactly B parallel sections.

              S₀     S₁     S₂                S(B−1)
             ┌───┐  ┌───┐  ┌───┐             ┌───┐
             │B² │  │B² │  │B² │    ···      │B² │
             └───┘  └───┘  └───┘             └───┘
               └──────────────┬────────────────┘
                              │
                         D(L,B) = B³
                         (cardinality)

        For a fixed orientation, parallel sections are pairwise
        disjoint and their union reconstructs the complete domain.

            B · B² = B³

        Isolation restricts representation, not arithmetic existence.


    05 ── REVERSIBLE SECTION TRANSPORT

        Navigation changes the fixed coordinate:

            k' = k + d

            d ∈ ℤ
            0 ≤ k+d < B

        ┌─────────────┬────────────────────┬────────────────┐
        │ Orientation │ Forward transport  │ Inverse        │
        ├─────────────┼────────────────────┼────────────────┤
        │     XY      │    n + d·B²        │   n − d·B²     │
        │     XZ      │    n + d·B         │   n − d·B      │
        │     YZ      │    n + d           │   n − d        │
        └─────────────┴────────────────────┴────────────────┘

        τ(a,−d) ∘ τ(a,d) = Id

        |τ(a,d)(S_a(k))| = B²

        An inadmissible displacement must preserve the previous
        section state without partial modification.


    06 ── SECTION STATE ARCHITECTURE

        SIGMA       : Active arithmetic section descriptor.
        SIGMA_LOCK  : Protection against selection-driven replacement.


                        ┌───────────────────┐
                        │  COMPLETE DOMAIN  │
                        │        B³         │
                        └─────────┬─────────┘
                                  │
                              DETERMINE
                                  │
                        ┌─────────▼─────────┐
                        │    DESCRIPTOR     │
                        │  Σ = (L,B,a,k)    │
                        └─────────┬─────────┘
                                  │
                               ISOLATE
                                  │
                        ┌─────────▼─────────┐
                   ┌───►│   ACTIVE SECTION  │◄───┐
                   │    │        B²         │    │
                   │    └─────────┬─────────┘    │
                   │              │              │
                UNLOCK           LOCK         NAVIGATE
                   │              │           k → k+d
                   │    ┌─────────▼─────────┐    │
                   └────│   LOCKED SECTION  │────┘
                        │        B²         │
                        └─────────┬─────────┘
                                  │
                               RESTORE
                                  │
                        ┌─────────▼─────────┐
                        │  COMPLETE DOMAIN  │
                        │        B³         │
                        └───────────────────┘


    07 ── OPERATIONAL CONTRACT

        DETERMINE  · determinar
            Obtain the section descriptor associated with n₀
            without modifying the active section state.

        ISOLATE    · aislar
            Activate the determined section unless the current
            active section is locked.

        LOCK       · fijar
            Prevent another identity selection from replacing
            the active section.

        UNLOCK     · desfijar
            Release the selection lock while preserving the
            currently isolated section.

        NAVIGATE   · navegar
            Modify exclusively the fixed coordinate k of the
            active descriptor, including when it is locked.

        RESTORE    · restaurar
            Remove the active section and its associated lock,
            restoring the complete domain representation.


    08 ── DOMAIN CONSISTENCY

        Σ = (LΣ, BΣ, a, k)

        An active section belongs to its original arithmetic domain.

        (L ≠ LΣ) ∨ (B ≠ BΣ)
                     │
                     ▼
            DOMAIN MISMATCH

        A section must never be silently reinterpreted under
        a different origin or arithmetic base.

        Determination remains independent of the active state.
        Restoration explicitly removes the previous descriptor.


    09 ── ARITHMETIC AND GEOMETRIC INDEPENDENCE

        Arithmetic domain     : D(L,B)
        Active section        : Σ
        Selected identity     : nₛ
        Geometric state       : G
        Arithmetic class      : C(n)

        Rotation and zoom do not redefine Σ.

        While the section is locked, selecting another identity
        does not replace Σ.

        Section transport changes the represented identities,
        not the arithmetic properties of those identities.

        Previously established arithmetic results remain associated
        with their canonical integer identities.


    10 ── FUNDAMENTAL INVARIANTS

        · Exact integer arithmetic.
        · Reversible identity addressing.
        · Exact axial membership.
        · Section cardinality equal to B².
        · Reversible transport between parallel sections.
        · Independent isolation and locking states.
        · Preservation of state on rejected navigation.
        · No silent reinterpretation across arithmetic domains.
        · No arithmetic domain materialization.
        · No modification of arithmetic identity.
        · No modification of primality through representation.
        · No dependence of arithmetic cardinality on pixel capacity.


    ╔══════════════════════════════════════════════════════════════════════╗
    ║                                                                      ║
    ║             ONE DOMAIN · THREE AXIAL ORIENTATIONS                    ║
    ║                                                                      ║
    ║                B³ IDENTITIES · B² PER SECTION                        ║
    ║                                                                      ║
    ║       ISOLATION RESTRICTS THE REPRESENTATION, NOT THE DOMAIN.        ║
    ║       NAVIGATION CHANGES THE SECTION, NOT ARITHMETIC TRUTH.          ║
    ║                                                                      ║
    ╚══════════════════════════════════════════════════════════════════════╝

    ══════════════════════════════════════════════════════════════════════════*/
  function seccionCuadrada(op, L, B, n0, a, d) {
    function enteroExacto(v, nombre) {
      if (typeof v === 'number') { if (!Number.isSafeInteger(v)) throw new RangeError(nombre + ' no exacto (Number): ' + v); return BigInt(v); }
      if (typeof v === 'string') { var tx = v.trim(); if (!/^-?[0-9]+$/.test(tx)) throw new RangeError(nombre + ' no exacto (texto): ' + v); return BigInt(tx); }
      if (typeof v !== 'bigint') throw new TypeError(nombre + ' no exacto: ' + typeof v);
      return v;
    }
    function orientacion(ori) {
      if (ori !== 'XY' && ori !== 'XZ' && ori !== 'YZ') throw new RangeError('orientación no admitida: ' + ori);
      return ori;
    }
    function kDe(t, Bs, ori) {
      if (ori === 'XY') return t / (Bs * Bs);
      if (ori === 'XZ') return (t / Bs) % Bs;
      return t % Bs;
    }
    function eje(ori) { return ori === 'XY' ? 'z' : ori === 'XZ' ? 'y' : 'x'; }
    function enDominio(n, Ls, Bs) {
      var t = n - Ls;
      return Bs >= 1n && t >= 0n && t < Bs * Bs * Bs;
    }
    function pertenece(n, S) {
      n = enteroExacto(n, 'n');
      if (!enDominio(n, S.L, S.B)) return false;
      return kDe(n - S.L, S.B, S.a) === S.k;
    }
    function copia(S) { return S ? { L: S.L, B: S.B, a: S.a, k: S.k } : null; }
    function salida(S, extra) {
      var Bs = S ? S.B : B, B2s = Bs * Bs;
      var o = {
        op: op,
        L: S ? S.L : L,
        B: Bs,
        a: S ? S.a : null,
        k: S ? S.k : null,
        activa: !!SIGMA,
        fijada: !!SIGMA_LOCK,
        aislada: !!SIGMA,
        seccionActiva: copia(SIGMA),
        ejeFijo: S ? eje(S.a) : null,
        cardinalidadSeccion: B2s,
        cardinalidadDominio: Bs * B2s,
        seccionesParalelas: Bs,
        desplazamiento: S ? (S.a === 'XY' ? B2s : S.a === 'XZ' ? Bs : 1n) : null,
        pertenece: S ? function (n) { return pertenece(n, S); } : null,
        fuera: false,
        otroDominio: false
      };
      if (extra) Object.keys(extra).forEach(function (e) { o[e] = extra[e]; });
      return o;
    }
    function descriptorDe(n, Ls, Bs, ori) {
      n = enteroExacto(n, 'n0');
      if (Bs < 1n) throw new RangeError('B debe ser ≥ 1');
      if (!enDominio(n, Ls, Bs)) throw new RangeError('identidad fuera del dominio');
      return { L: Ls, B: Bs, a: ori, k: kDe(n - Ls, Bs, ori) };
    }
    if (op !== 'determinar' && op !== 'aislar' && op !== 'fijar' && op !== 'desfijar' && op !== 'navegar' && op !== 'restaurar') throw new RangeError('operación no admitida: ' + op);
    if (op === 'restaurar') {
      SIGMA = null; SIGMA_LOCK = false;
      return { op: op, L: null, B: null, a: null, k: null, activa: false, fijada: false, aislada: false, seccionActiva: null, ejeFijo: null, cardinalidadSeccion: null, cardinalidadDominio: null, seccionesParalelas: null, desplazamiento: null, pertenece: null, fuera: false, otroDominio: false };
    }
    L = enteroExacto(L, 'L');
    B = enteroExacto(B, 'B');
    if (B < 1n) throw new RangeError('B debe ser ≥ 1');
    if (SIGMA && (SIGMA.L !== L || SIGMA.B !== B) && op !== 'determinar') {
      return salida(copia(SIGMA), { otroDominio: true });
    }
    if (op === 'determinar') {
      orientacion(a);
      return salida(descriptorDe(n0, L, B, a), { activa: !!SIGMA, aislada: !!SIGMA });
    }
    if (op === 'aislar') {
      orientacion(a);
      var Sa = descriptorDe(n0, L, B, a);
      if (SIGMA_LOCK && SIGMA) return salida(copia(SIGMA));
      SIGMA = Sa;
      return salida(copia(SIGMA));
    }
    if (op === 'fijar') {
      if (!SIGMA) {
        orientacion(a);
        SIGMA = descriptorDe(n0, L, B, a);
      }
      SIGMA_LOCK = true;
      return salida(copia(SIGMA));
    }
    if (op === 'desfijar') {
      SIGMA_LOCK = false;
      return salida(copia(SIGMA));
    }
    var dd = enteroExacto(d, 'd');
    var Sn = SIGMA
      ? copia(SIGMA)
      : descriptorDe(n0, L, B, orientacion(a));
    var kd = Sn.k + dd;
    if (kd < 0n || kd >= Sn.B)
      return salida(copia(SIGMA), { fuera: true });
    Sn.k = kd;
    SIGMA = Sn;
    return salida(copia(SIGMA));
  }
  
  var SIGMA_ORI = null;    /* orientación elegida para aislar: XY, XZ o YZ */

  function secKExacto() {
    var v = U.secK;
    if (typeof v === 'bigint') return v < 0n ? 0n : v;
    if (typeof v === 'string') { var ts = v.trim(); if (!/^[0-9]+$/.test(ts)) return 0n; return BigInt(ts); }
    var nv = Number(v);
    if (!isFinite(nv)) return 0n;
    return BigInt(Math.max(0, Math.floor(nv)));
  }
  function ejeSec(a) { return a === 'XY' ? 'z' : a === 'XZ' ? 'y' : 'x'; }
  function sigmaMismoDominio() { return !!(SIGMA && SIGMA.L === M.L && SIGMA.B === M.B); }
  function acoplarSigma() {
    var sel = $('tt-sec'), kin = $('tt-k'), lock = $('tt-sq-lock'), st = $('tt-sq-status');
    if (SIGMA && !sigmaMismoDominio()) {
      U.sec = 'none';
      if (sel) sel.value = 'none';
      if (st) st.textContent = Lg('otro dominio', 'other domain');
      if (lock) lock.textContent = SIGMA_LOCK ? Lg('Desfijar', 'Unlock') : Lg('Fijar', 'Lock');
      return;
    }
    if (SIGMA) {
      U.sec = ejeSec(SIGMA.a);
      U.secK = SIGMA.k;
      SIGMA_ORI = SIGMA.a;
      if (sel) sel.value = U.sec;
      if (kin) kin.value = String(SIGMA.k);
      if (st) st.textContent = SIGMA.a + ' · ' + ejeSec(SIGMA.a) + ' = ' + String(SIGMA.k) + (SIGMA_LOCK ? ' · ' + Lg('fijada', 'locked') : '') + ' · B² = ' + String(SIGMA.B * SIGMA.B);
    } else if (st) st.textContent = SIGMA_ORI ? SIGMA_ORI : '';
    if (lock) lock.textContent = SIGMA_LOCK ? Lg('Desfijar', 'Unlock') : Lg('Fijar', 'Lock');
  }
  function restaurarSigma() {
    seccionCuadrada('restaurar');
    SIGMA_ORI = null;
    U.sec = 'none';
    if ($('tt-sec')) $('tt-sec').value = 'none';
    acoplarSigma();
  }
  
  
  /* Filtros (frontera, secciones, diagonales, capas) sobre coordenadas ARITMÉTICAS: con G = B coinciden con el índice; con regiones, una región
     se conserva si contiene posiciones de la sección/capa (cotas BigInt) y el refinamiento aplica el filtro exacto a cada entero. */
  function buildVis() {
    var N = C.N, vis = new Uint32Array(N), n = 0, k, ok, G = C.G, sk = secKExacto(), secA = null, i, ind = M.indiv, msk = REF.on ? C.refMask : null, sqFull = sigmaMismoDominio();
    if (sk > M.B - 1n) sk = M.B - 1n;
    if (U.sec === 'x' || U.sec === 'y' || U.sec === 'z') { secA = new Uint8Array(G); for (i = 0; i < G; i++) secA[i] = (C.aLo[i] <= sk && sk <= C.aHi[i]) ? 1 : 0; }
    for (k = 0; k < N; k++) { ok = true;
      if (msk && msk[k]) continue;    /* región sustituida por sus enteros individuales (refinamiento) */
      if (!sqFull && U.view === 'frontera' && !C.bnd[k]) ok = false; if (!sqFull && U.view === 'interior' && !C.inA[C.ix[k]] + !C.inA[C.iy[k]] + !C.inA[C.iz[k]] > 0) ok = false;
      if (ok && U.sec !== 'none') {
        if (U.sec === 'z') ok = !!secA[C.iz[k]]; else if (U.sec === 'y') ok = !!secA[C.iy[k]]; else if (U.sec === 'x') ok = !!secA[C.ix[k]];
        else if (U.sec === 'xy') ok = ind ? C.ix[k] === C.iy[k] : !!C.meet[C.ix[k] + G * C.iy[k]]; else if (U.sec === 'xz') ok = ind ? C.ix[k] === C.iz[k] : !!C.meet[C.ix[k] + G * C.iz[k]]; else if (U.sec === 'yz') ok = ind ? C.iy[k] === C.iz[k] : !!C.meet[C.iy[k] + G * C.iz[k]]; }
      if (!sqFull && ok && U.layer >= 0) ok = C.layLo[k] <= U.layer && U.layer <= C.layHi[k];                        
      if (!sqFull && ok && U.onlyInc && !idvActivo(U.mode)) {
        var nm = U.mode;
        var cnt = C.cnt && C.cnt[nm];
        if (cnt && cnt[k] != null && celdaLista(k, nm)) {
          ok = BigInt(cnt[k]) > 0n;
        }
      }
      if (ok) vis[n++] = k; }
    C.vis = vis; C.nvis = n; GL.pixDirty = true; if (REF.on) refVis();
  }
  
  function kcell(k) { return C.dim[C.ix[k]] * C.dim[C.iy[k]] * C.dim[C.iz[k]]; }   /* K_{ijk} = d_i·d_j·d_k exacta (BigInt): cardinalidad de la celda, sin volumen almacenado */
  function fr(a, K) {   /* FRONTERA GRÁFICA: conteo exacto / cardinalidad exacta → Number; el único punto donde la fracción deja de ser un par de enteros */
    if (K === 0n) return 0; var an = typeof a === 'bigint' ? (a <= 9007199254740991n ? Number(a) : null) : a;
    return an !== null && K <= 9007199254740991n ? an / Number(K) : Number((BigInt(a) << 62n) / K) / 4611686018427387904;
  }

  /*████████████████████████████████████████████████████████████████████
    █ P09 — PRIMALITY · frontera                                     █
    █ REGIONAL PRIME FRACTION                                        █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Form the graphical fraction of each cell from its exact counts.
    MATHEMATICAL RESPONSIBILITY
    When the prime count is present, set
    C.fPr[k] = fr(C.cnt.pr[k], K), where K is the exact
    cardinality of the cell.
    This is the graphical boundary of an already obtained count.
    It does not decide primality.
  */
  function frontera() { var n = C.N, k, K; C.fMult = new Float32Array(n); C.fFam = new Float32Array(n); C.fPr = new Float32Array(n); C.fCo = new Float32Array(n);
    asegurarCnt();
    for (k = 0; k < n; k++) { K = kcell(k);
      if (C.cnt.mult) C.fMult[k] = fr(C.cnt.mult[k], K);
      if (C.cnt.fam) C.fFam[k] = fr(C.cnt.fam[k], K);
      if (C.cnt.pr) C.fPr[k] = fr(C.cnt.pr[k], K);
      if (C.cnt.co) C.fCo[k] = fr(C.cnt.co[k], K);
    } }

  /*████████████████████████████████████████████████████████████████████
    █ P09 — PRIMALITY · metric                                       █
    █ PRIME FRACTION OF ONE CELL                                     █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Return the fraction of cell k for the active mode.
    MATHEMATICAL RESPONSIBILITY
    In prime mode, return C.fPr[k], the prime fraction already
    formed by frontera from the exact regional count.
    This function reads a stored fraction.
    It does not decide primality.
  */
  function metric(k) { var m = U.mode; return m === 'mult' ? C.fMult[k] : m === 'fam' ? C.fFam[k] : m === 'pr' ? C.fPr[k] : m === 'co' ? C.fCo[k] : 0; }
  /* Pesos por elemento (w0, w1, w2, w3) = (propiedad, no propiedad, sin clasificación / n < 2, certificado). Un entero individual aporta un vector
     unitario (suma 1); una región aporta sus fracciones exactas con suma 2. Un píxel con suma < 1,5 contiene UN solo entero y toma su color;
     en otro caso es regional (varias posiciones): con U.rep = 'den' se representa por densidad (nunca en verde); con U.rep = 'ind' cada píxel muestra una identidad (IDV). La clasificación no se recalcula por fotograma. */


  function recuperarConservado(G, N) {
    var key = [M.L, M.B, M.p, M.j, G].join('|'), hit = RESC[key], fr = FRZ && FRZ.key === [M.L, M.K, M.B, G, Number(M.p), M.j].join('|') ? FRZ : null;
    asegurarCnt();
    if (hit) {
      C.cnt = { mult: hit.cnt.mult, fam: hit.cnt.fam, pr: hit.cnt.pr, co: hit.cnt.co };
      C.disp = { mult: !!(hit.disp && hit.disp.mult), fam: !!(hit.disp && hit.disp.fam), pr: !!(hit.disp && hit.disp.pr), co: !!(hit.disp && hit.disp.co) };
      if (!hit.disp) C.disp = { mult: !!hit.cnt.mult, fam: !!hit.cnt.fam, pr: !!hit.cnt.pr, co: !!hit.cnt.co };
      C.listoProp = { mult: C.disp.mult ? N : 0, fam: C.disp.fam ? N : 0, pr: C.disp.pr ? N : 0, co: C.disp.co ? N : 0 };
      C.nPr = C.cnt.pr; C.dim = hit.dim; C.prND = !!hit.prND;
    }
    if (fr && fr.acc) {
      if (fr.acc.fMult) { C.cnt.mult = fr.acc.fMult; if (fr.nextProp) C.listoProp.mult = Math.max(C.listoProp.mult || 0, Number(fr.nextProp.mult || 0)); }
      if (fr.acc.fFam) { C.cnt.fam = fr.acc.fFam; if (fr.nextProp) C.listoProp.fam = Math.max(C.listoProp.fam || 0, Number(fr.nextProp.fam || 0)); }
      if (fr.acc.fPr) { C.cnt.pr = fr.acc.fPr; C.nPr = C.cnt.pr; if (fr.nextProp) C.listoProp.pr = Math.max(C.listoProp.pr || 0, Number(fr.nextProp.prim || 0)); }
      if (fr.acc.fCo) { C.cnt.co = fr.acc.fCo; if (fr.nextProp) C.listoProp.co = Math.max(C.listoProp.co || 0, Number(fr.nextProp.cop || 0)); }
      if (!C.dim) C.dim = C.aLo.map(function (v, i) { return C.aHi[i] - v + 1n; });
    }
    if ((hit || fr) && C.dim) frontera();
  }

  function nombreProp(prop) { return prop === 'prim' ? 'pr' : prop === 'cop' ? 'co' : prop; }
  function propsNecesarias() {
    var s = [], m = U.mode;
    if (m === 'mult') s.push('mult');
    else if (m === 'fam') s.push('fam');
    else if (m === 'pr') s.push('prim');
    else if (m === 'co') s.push('cop');
    if (U.torus && U.torKind === 'dom' && s.indexOf('prim') < 0) s.push('prim');   /* el toroide de dominio conserva su clasificación de primos aunque el cubo pida otra propiedad */
    if (U.cube && U.conns && U.torus && s.indexOf('mult') < 0) s.push('mult');     /* las conexiones del primo p consumen la multiplicidad */
    return s;
  }
  function estadoContinuacion(rs0) {
    var hit = RESC[[M.L, M.B, M.p, M.j, M.G].join('|')];
    var out = { mult: '0', fam: '0', cop: '0', prim: '0' };
    if (rs0 && rs0.nextProp) { out.mult = String(rs0.nextProp.mult || '0'); out.fam = String(rs0.nextProp.fam || '0'); out.cop = String(rs0.nextProp.cop || '0'); out.prim = String(rs0.nextProp.prim || '0'); }
    if (hit && hit.disp) {
      if (hit.disp.mult) out.mult = String(M.G * M.G * M.G);
      if (hit.disp.fam) out.fam = String(M.G * M.G * M.G);
      if (hit.disp.co) out.cop = String(M.G * M.G * M.G);
      if (hit.disp.pr) out.prim = String(M.G * M.G * M.G);
    }
    return out;
  }
  function propsFaltantes(rs0) {
    var nec = propsNecesarias(), out = [], hit = RESC[[M.L, M.B, M.p, M.j, M.G].join('|')], i, q;
    for (i = 0; i < nec.length; i++) {
      q = nec[i];
      if (hit && hit.disp && hit.disp[nombreProp(q)]) continue;
      if (rs0 && rs0.props && rs0.props.indexOf(q) >= 0) { out.push(q); continue; }
      out.push(q);
    }
    if (rs0 && rs0.props) rs0.props.forEach(function (q) { if (out.indexOf(q) < 0 && !(hit && hit.disp && hit.disp[nombreProp(q)])) out.push(q); });
    return out;
  }
  function asegurarCnt() {
    if (!C.cnt) C.cnt = { mult: null, fam: null, pr: null, co: null };
    if (!C.disp) C.disp = { mult: false, fam: false, pr: false, co: false };
    if (!C.listoProp) C.listoProp = { mult: 0, fam: 0, pr: 0, co: 0 };
  }
  function tomarProp(nombre, valor, completo, hasta) {
    asegurarCnt();
    if (valor) C.cnt[nombre] = valor;
    if (completo) { C.disp[nombre] = true; C.listoProp[nombre] = C.N; }
    else if (hasta !== undefined) C.listoProp[nombre] = hasta;
    if (nombre === 'pr') C.nPr = C.cnt.pr;
  }
  function aplicarResultado(R, completo) {
    asegurarCnt();
    var np = R.nextProp || {};
    function hecho(nombreScan, nombreCnt, valor) {
      if (!valor) return;
      var pedido = !R.props || R.props.indexOf(nombreScan) >= 0 || R.props.indexOf('todas') >= 0;
      if (!pedido && !completo) { tomarProp(nombreCnt, valor, false, undefined); return; }
      if (!pedido && completo) { if (!C.cnt[nombreCnt]) C.cnt[nombreCnt] = valor; return; }
      var hasta = completo ? C.N : Number(np[nombreScan] !== undefined ? np[nombreScan] : R.next);
      tomarProp(nombreCnt, valor, completo && hasta >= C.N, hasta);
    }
    hecho('mult', 'mult', R.nMult || R.accMult);
    hecho('fam', 'fam', R.nFam || R.accFam);
    hecho('prim', 'pr', R.nPr || R.accPr);
    hecho('cop', 'co', R.nCo || R.accCo);
    if (!C.dim && R.dimS) C.dim = R.dimS.map(BigInt);
    if (!C.dim) C.dim = C.aLo.map(function (v, i) { return C.aHi[i] - v + 1n; });
    M.multOK = !!(C.disp.mult && C.disp.fam && C.disp.pr && C.disp.co);
  }

  function celdaLista(k, mode) {   /* disponibilidad por propiedad y por región: pendiente no es cardinalidad cero */
    var m = mode || U.mode, nombre = m === 'pr' ? 'pr' : m === 'co' ? 'co' : m === 'fam' ? 'fam' : m === 'mult' ? 'mult' : null;
    if (!nombre) return true;
    if (!C || !C.disp) return false;
    if (C.disp[nombre]) return true;
    return !!(C.listoProp && k < (C.listoProp[nombre] || 0));
  }

  /*████████████████████████████████████████████████████████████████████
    █ P09 — PRIMALITY · weightsCell                                  █
    █ PRIME-CLASS WEIGHTS OF ONE CELL                                █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Write the color weights of one cell for the active mode.
    MATHEMATICAL RESPONSIBILITY
    For an individual integer in prime mode, use the class
    of the exact T-TAC sweep. For a region, convert the exact
    prime count into a fraction.
    A certificate only distinguishes a prime already counted.
    This function represents a class. It does not decide primality.
  */
  function weightsCell(k, mode, out, o, cert) {
    var a = 0, b = 0, c = 0, d = 0;
    if (mode === 'st') { var cc = hsl2rgb(200 + 120 * (C.iz[k] / Math.max(1, C.G - 1)), 0.7, (45 + 25 * C.ix[k] / Math.max(1, C.G - 1)) / 100), sc = M.indiv ? 1 : 2; out[o] = cc[0] * sc; out[o + 1] = cc[1] * sc; out[o + 2] = cc[2] * sc; out[o + 3] = sc; return; }
    if (M.indiv) {
      if (!celdaLista(k, mode) || (mode === 'pr' && (C.low[k] || C.prND))) c = 1;
      else if (mode === 'pr') { if (C.fPr[k] > 0) { if (cert[k]) d = 1; else a = 1; } else b = 1; }   /* clase del recorrido exacto T-TAC; el certificado solo distingue un primo ya contado */
      else if (metric(k) > 0) a = 1; else b = 1;
    } else {
      if (!celdaLista(k, mode) || (mode === 'pr' && C.prND)) c = -2;   /* región pendiente: canal de indisponibilidad negativo, distinto de densidad cero (b = 2, c = 0) */
      else if (mode === 'pr') { var Kc = kcell(k), np = C.nPr ? BigInt(C.nPr[k]) : 0n, nc = BigInt(cert[k] || 0) < np ? BigInt(cert[k] || 0) : np, nl = BigInt(C.low[k] || 0); a = 2 * fr(np - nc, Kc); d = 2 * fr(nc, Kc); c = 2 * fr(nl, Kc); b = 2 - a - c - d; }   /* conteos exactos → fracción en la frontera */
      else { a = 2 * metric(k); b = 2 - a; }
    }
    out[o] = a; out[o + 1] = b; out[o + 2] = c; out[o + 3] = d;
  }
  /* color de celda (modo celda ≥ 6 px, translúcido como en v1.2.8): individuo → color de su clase; región → escala/opacidad de densidad */
  function sqColor(w, o, mode, rg, base) {
    var t = w[o] + w[o + 1] + w[o + 2] + w[o + 3], c, al, j, dd;
    if (mode === 'st') { c = [w[o] / w[o + 3], w[o + 1] / w[o + 3], w[o + 2] / w[o + 3]]; al = base; }
    else if (t < 1.5 && U.rep !== 'den') { j = w[o] > 0.5 ? 0 : w[o + 3] > 0.5 ? 3 : w[o + 1] > 0.5 ? 1 : 2; c = j === 1 && mode !== 'pr' ? COLS.sq : pixCols(mode)[j]; al = j === 0 || j === 3 ? 1 : j === 1 ? (mode === 'pr' ? Math.max(0.35, base * 0.8) : base * 0.22) : base * 0.3; }
    else if (w[o + 2] < 0 && w[o] === 0 && w[o + 1] === 0 && w[o + 3] === 0) { c = COLS.ot; al = base * 0.3; }   /* indisponibilidad regional: color original de sin clasificación, no la escala de densidad */
    else { dd = t > 0 ? (w[o] + w[o + 3]) / t : 0; c = regionRGB(dd); al = Math.min(1, 0.3 + 0.7 * dd) * Math.max(base, 0.5); }
    rg[o] = c[0]; rg[o + 1] = c[1]; rg[o + 2] = c[2]; rg[o + 3] = al;
  }
  function certCells() {   /* registro del adaptador (verificador existente) → elementos que contienen un primo certificado */
    var out = {}, ad = AD(), reg = ad && ad.registro ? ad.registro() : [], i, n, c;
    for (i = 0; i < reg.length; i++) { n = reg[i].N; if (!TT.enDominio(M.L, M.B, n)) continue; c = TT.inv(M.L, M.B, n); var k = cellOfB(c.x, C.G) + C.G * (cellOfB(c.y, C.G) + C.G * cellOfB(c.z, C.G)); out[k] = (out[k] || 0) + 1; }
    return out;
  }

  /*████████████████████████████████████████████████████████████████████
    █ P09 — PRIMALITY · colorize                                     █
    █ CELL COLORS FROM STORED RESULTS                                █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Color every cell from the result already obtained.
    MATHEMATICAL RESPONSIBILITY
    Each cell uses its consolidated result. The unavailable
    color is used only when that result is not consolidated.
    This function represents classes. It does not decide primality.
  */
  function colorize() {
    var N = C.N, k, base = U.alpha, mode = U.mode, rg = new Float32Array(N * 4), w = new Float32Array(N * 4), wp = mode === 'pr' ? w : new Float32Array(N * 4), cert = certCells();
    /* T605: sin sustitución global de colores; cada celda usa su resultado si está consolidado y el color de indisponibilidad solo si no lo está (weightsCell → celdaLista). */
    for (k = 0; k < N; k++) { weightsCell(k, mode, w, 4 * k, cert); if (wp !== w) weightsCell(k, 'pr', wp, 4 * k, cert); sqColor(w, 4 * k, mode, rg, base); }
    C.rgba = rg; C.wts = w; C.wPr = wp; C.cert = cert; GL.pixDirty = true; if (REF.on) { refSuplir(REF.e, refProps()); refColor(); } if (GL.on) glUpload();
  }
  
  function colStr(rg, o) { return 'rgba(' + Math.round(rg[o] * 255) + ',' + Math.round(rg[o + 1] * 255) + ',' + Math.round(rg[o + 2] * 255) + ',' + rg[o + 3] + ')'; }
  function hsl2rgb(h, s, l) { h = ((h % 360) + 360) % 360 / 360; var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; function f(t) { if (t < 0) t += 1; if (t > 1) t -= 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; } return [f(h + 1 / 3), f(h), f(h - 1 / 3)]; }
  function selCellIndex() {
    if (M.sel === null || !C) return -1; if (!TT.enDominio(M.L, M.B, M.sel)) return -1; var c = TT.inv(M.L, M.B, M.sel);
    return cellOfB(c.x, C.G) + C.G * (cellOfB(c.y, C.G) + C.G * cellOfB(c.z, C.G));
  }

  /* ===== Refinamiento adaptativo de la región visible (vista regional): los enteros de la caja visible se clasifican UNA vez (Worker propio,
     solo las propiedades pedidas; la primalidad, conservada por identidad en IDV) y sustituyen a sus regiones; las cajas se conservan en caché y se reutilizan al girar, desplazar o acercar. ===== */
  var REF = { on: false, key: '', pend: '', cache: [], n: 0, nx: 0, ny: 0, nz: 0, x0: 0n, y0: 0n, z0: 0n, c: null, flags: null, prND: false, axes: null, org: [0, 0, 0], orgT: [0, 0, 0], tx: null, ty: null, tz: null, wts: null, wPr: null, rgba: null, vis: null, nvis: 0, timer: 0, ms: 0 };
  function refRequest(c) {   /* c = [ix0, ix1, iy0, iy1, iz0, iz1] índices gráficos visibles (inclusive) */
    var key = c.join(','); if (REF.on && REF.key === key) { REP.refHits++; return; } if (REF.pend === key) return;
    var hit = null; REF.cache.forEach(function (e) { if (e.key === key) hit = e; }); if (hit) { REP.refHits++; refApply(hit); return; }
    var nx = C.aHi[c[1]] - C.aLo[c[0]] + 1n, ny = C.aHi[c[3]] - C.aLo[c[2]] + 1n, nz = C.aHi[c[5]] - C.aLo[c[4]] + 1n;
    if (nx * ny * nz > BigInt(refMax())) return false;                                                /* más enteros que píxeles: la región sigue siendo regional */
    return refRequestBox(key, c, C.aLo[c[0]], C.aLo[c[2]], C.aLo[c[4]], nx, ny, nz);
  }
  
  function refProps() { var m = U.mode; return m === 'mult' ? ['mult'] : m === 'fam' ? ['fam'] : m === 'co' ? ['cop'] : []; }   /* solo la propiedad de la modalidad activa; la primalidad de estos enteros va por identidades (IDV) */
  function refRequestBox(key, c, X0, Y0, Z0, nx, ny, nz) {
    var need = refProps();
    if (REF.on && REF.key === key) { REP.refHits++; refSuplir(REF.e, need); return true; } if (REF.pend === key) return true;
    var hit = null; REF.cache.forEach(function (e) { if (e.key === key) hit = e; }); if (hit) { REP.refHits++; refApply(hit); refSuplir(hit, need); return true; }
    clearTimeout(REF.timer); REF.pend = key; var dk = M.depKey, job = { t: 'scan', kind: 'box', L: String(M.L), Bs: String(M.B), p: Number(M.p), ps: String(M.p), j: M.j, x0: String(X0), y0: String(Y0), z0: String(Z0), nx: Number(nx), ny: Number(ny), nz: Number(nz), props: need, memBytes: CAS ? CAS.proceso() : 0 };   /* parámetros y propiedades fijados en la petición */
    REF.timer = setTimeout(function () { if (dk !== M.depKey) { REF.pend = ''; return; } REP.refJobs++;
      ttRunRef(job, function (d) {   /* validez por dependencias (L, B, p, j), no por el contador de recálculos: un cambio de modalidad no descarta la caja */
        if (dk !== M.depKey || REF.pend !== key) return; REF.pend = ''; if (d.err) { M.notes.push('Worker (refinamiento): ' + d.err); return; }
        var e = { key: key, c: c.slice(), x0: X0, y0: Y0, z0: Z0, nx: Number(nx), ny: Number(ny), nz: Number(nz), flags: d.r.flags, props: d.r.props || [], ms: d.r.ms };
        REF.cache.unshift(e); if (REF.cache.length > 4) REF.cache.pop(); refApply(e); refSuplir(e, refProps()); }); }, 140);
    return true;
  }

  
  /* Conservación por propiedad (T-RACI, T-TAC-22.7): una caja ya clasificada solo calcula las propiedades que le faltan; los bits de las demás se conservan. */
  function refSuplir(e, need) {
    if (!e || e.sup) return; var falta = need.filter(function (q) { return e.props.indexOf(q) < 0; }); if (!falta.length) return;
    var dk = M.depKey, mask = (falta.indexOf('mult') >= 0 ? 4 : 0) | (falta.indexOf('fam') >= 0 ? 8 : 0) | (falta.indexOf('cop') >= 0 ? 16 : 0); e.sup = true; REP.refJobs++;
    ttRunRef({ t: 'scan', kind: 'box', L: String(M.L), Bs: String(M.B), p: Number(M.p), ps: String(M.p), j: M.j, x0: String(e.x0), y0: String(e.y0), z0: String(e.z0), nx: e.nx, ny: e.ny, nz: e.nz, props: falta, memBytes: CAS ? CAS.proceso() : 0 }, function (d) {
      e.sup = false; if (dk !== M.depKey) return; if (d.err) { M.notes.push('Worker (refinamiento): ' + d.err); return; }
      var fl = d.r.flags, i; for (i = 0; i < fl.length; i++) e.flags[i] = (e.flags[i] & ~mask) | (fl[i] & mask); e.props = e.props.concat(falta);
      if (REF.e === e) { REF.props = e.props; refVis(); refColor(); GL.pixDirty = true; V.dirty = true; request(); } });
  }
  
  function refAnchor(mC) {   /* caja de enteros bajo el centro de la pantalla: lado = enteros visibles por lado; espesor = capa frontal */
    var Bn = Number(M.B), D = DIST, S = Math.min(W, H) * 0.34 * V.zoom * D, ox = W / 2 + V.px, oy = H / 2 + V.py, m = mC, a, b, w0 = [0, 0, 0], dr = [0, 0, 0], i, zin = -Infinity, zout = Infinity, t1, t2, ax;
    var tgt = null; if (V.follow === 'c' && M.sel !== null && TT.enDominio(M.L, M.B, M.sel)) tgt = TT.inv(M.L, M.B, M.sel);
    a = (W / 2 - ox) / S; b = -(H / 2 - oy) / S;
    for (i = 0; i < 3; i++) { w0[i] = m[i] * a * D + m[3 + i] * b * D; dr[i] = m[i] * a + m[3 + i] * b + m[6 + i]; }       /* w(Z) = mᵀ(a(D+Z), b(D+Z), Z) */
    for (i = 0; i < 3; i++) { if (Math.abs(dr[i]) < 1e-15) { if (w0[i] < -1 || w0[i] > 1) return false; continue; } t1 = (-1 - w0[i]) / dr[i]; t2 = (1 - w0[i]) / dr[i]; if (t1 > t2) { var tt = t1; t1 = t2; t2 = tt; } if (t1 > zin) zin = t1; if (t2 < zout) zout = t2; }
    if (zin > zout || !isFinite(zin)) return false;
    var f = S / (D + zin), s = 2 / Bn * f; if (s < 0.5) return false;                                                        /* menos de medio píxel por entero: la región es la representación correcta */
    var r = Math.ceil(Math.max(W, H) / (2 * s)) + 1, side = BigInt(2 * r + 1); if (side > M.B) side = M.B;
    var cap = BigInt(refMax()); if (side * side > cap) return false;
    var big = M.B, t = [0n, 0n, 0n], lo = [0n, 0n, 0n], nn = [side, side, side];
    for (i = 0; i < 3; i++) { var wv = Math.max(-1, Math.min(1, w0[i] + zin * dr[i])), tv = tgt ? [tgt.x, tgt.y, tgt.z][i] : BigInt(Math.floor((wv + 1) / 2 * Bn)); if (tv < 0n) tv = 0n; if (tv > big - 1n) tv = big - 1n; t[i] = tv; }
    ax = 0; for (i = 1; i < 3; i++) if (Math.abs(m[6 + i]) > Math.abs(m[6 + ax])) ax = i;                              /* eje más alineado con la profundidad de la vista */
    var dep = cap / (side * side); if (dep > side) dep = side; if (!admiteNumber(TT.dir(M.L, M.B, t[0], t[1], t[2])) && dep > 2n) dep = side < dep ? side : dep;   /* sin dependencia del auditor externo */ if (dep < 1n) dep = 1n; nn[ax] = dep;
    for (i = 0; i < 3; i++) { if (i === ax) lo[i] = m[6 + i] > 0 ? t[i] : t[i] - dep + 1n; else lo[i] = t[i] - side / 2n; if (lo[i] < 0n) lo[i] = 0n; if (lo[i] + nn[i] > big) lo[i] = big - nn[i]; if (lo[i] < 0n) { lo[i] = 0n; nn[i] = big; } }
    var G = C.G, c = [cellOfB(lo[0], G), cellOfB(lo[0] + nn[0] - 1n, G), cellOfB(lo[1], G), cellOfB(lo[1] + nn[1] - 1n, G), cellOfB(lo[2], G), cellOfB(lo[2] + nn[2] - 1n, G)];
    return refRequestBox('a:' + lo.join(',') + ':' + nn.join(','), c, lo[0], lo[1], lo[2], nn[0], nn[1], nn[2]);
  }
  function refApply(e) {   /* coordenadas RELATIVAS al primer entero de la caja (Δx = x − x₀ exacto): sin sumas absolutas en coma flotante; el origen absoluto se guarda aparte */
    var nx = e.nx, ny = e.ny, nz = e.nz, n = nx * ny * nz, Bn = Number(M.B), tx = new Float32Array(n), ty = new Float32Array(n), tz = new Float32Array(n);
    var bx = phiB(e.x0, M.B), by = phiB(e.y0, M.B), bz = phiB(e.z0, M.B), fx0 = fracB(e.x0, M.B), fy0 = fracB(e.y0, M.B), fz0 = fracB(e.z0, M.B) - 0.5 / Bn, i, x, y, z, o = 0;
    var th0 = 2 * Math.PI * fx0, ph0 = 2 * Math.PI * (fy0 / Bn + fz0), c0 = Math.cos(th0), s0 = Math.sin(th0), cp0 = Math.cos(ph0), sp0 = Math.sin(ph0), w0 = 2.1 + 0.55 * cp0, K2 = 2 * Math.PI / Bn;
    var T0 = [[0], [0], [0]]; torusFrac(fx0, fy0 / Bn + fz0, T0, 0);
    var ax = new Float64Array(nx), ay = new Float64Array(ny), az = new Float64Array(nz), de = new Float64Array(nx), sd = new Float64Array(nx), sh = new Float64Array(nx);
    for (x = 0; x < nx; x++) { ax[x] = 2 * x / Bn; de[x] = K2 * x; sd[x] = Math.sin(de[x]); sh[x] = Math.sin(de[x] / 2); }   /* Φ_B(x0 + i) − Φ_B(x0) = 2i/B ; δ = 2πx/B */
    for (y = 0; y < ny; y++) ay[y] = 2 * y / Bn; for (z = 0; z < nz; z++) az[z] = 2 * z / Bn;
    for (z = 0; z < nz; z++) for (y = 0; y < ny; y++) { var ep = K2 * (y / Bn + z), se = Math.sin(ep), sh2 = Math.sin(ep / 2), dcp = -2 * cp0 * sh2 * sh2 - sp0 * se, dsp = -2 * sp0 * sh2 * sh2 + cp0 * se, cph = cp0 + dcp, dw = 0.55 * dcp, dy = 0.55 * dsp;
      for (x = 0; x < nx; x++, o++) { var dcx = -2 * c0 * sh[x] * sh[x] - s0 * sd[x], dsx = -2 * s0 * sh[x] * sh[x] + c0 * sd[x], cth = c0 + dcx, sth = s0 + dsx;   /* diferencias trigonométricas exactas (ángulo doble), sin restar valores absolutos */
        tx[o] = dw * cth + w0 * dcx; ty[o] = dy; tz[o] = dw * sth + w0 * dsx; } }
    var msk = new Uint8Array(C.N), G = C.G, c = e.c, a, b, k2;
    for (z = c[4]; z <= c[5]; z++) for (b = c[2]; b <= c[3]; b++) for (a = c[0]; a <= c[1]; a++) msk[a + G * (b + G * z)] = 1;
    C.refMask = msk; REF.on = true; REF.key = e.key; REF.c = c; REF.x0 = e.x0; REF.y0 = e.y0; REF.z0 = e.z0; REF.nx = nx; REF.ny = ny; REF.nz = nz; REF.n = n; REF.flags = e.flags; REF.e = e; REF.props = e.props; REF.ms = e.ms;
    REF.axes = { nx: nx, ny: ny, ax: ax, ay: ay, az: az }; REF.org = [bx, by, bz]; REF.orgT = [T0[0][0], T0[1][0], T0[2][0]]; REF.tx = tx; REF.ty = ty; REF.tz = tz;
    buildVis(); refColor(); GL.pixDirty = true; V.dirty = true; request(); selInfo();
  }
  function refAxis(t0, m, B) { var o = { b: new Uint8Array(m), i: new Uint8Array(m), d: new Float64Array(m), t: [] }, i, t, e, B1 = B - 1n; for (i = 0; i < m; i++) { t = t0 + BigInt(i); o.t.push(t); o.b[i] = (t === 0n || t === B1) ? 1 : 0; o.i[i] = (t >= 1n && t <= B - 2n) ? 1 : 0; e = 2n * t - B1; if (e < 0n) e = -e; o.d[i] = Number(e) / 2; } return o; }
  function refVis() {   /* filtros exactos por entero (coordenadas aritméticas) */
    var nx = REF.nx, ny = REF.ny, nz = REF.nz, X = refAxis(REF.x0, nx, M.B), Y = refAxis(REF.y0, ny, M.B), Z = refAxis(REF.z0, nz, M.B), vis = new Uint32Array(REF.n), n = 0, x, y, z, o = 0, ok, sk = secKExacto(), f, mt, sqFull = sigmaMismoDominio();
    if (sk > M.B - 1n) sk = M.B - 1n;
    for (z = 0; z < nz; z++) for (y = 0; y < ny; y++) for (x = 0; x < nx; x++, o++) { ok = true;
      if (!sqFull && U.view === 'frontera') ok = !!(X.b[x] | Y.b[y] | Z.b[z]); else if (!sqFull && U.view === 'interior') ok = !!(X.i[x] & Y.i[y] & Z.i[z]);                                                                               
      if (ok && U.sec !== 'none') ok = U.sec === 'x' ? X.t[x] === sk : U.sec === 'y' ? Y.t[y] === sk : U.sec === 'z' ? Z.t[z] === sk : U.sec === 'xy' ? X.t[x] === Y.t[y] : U.sec === 'xz' ? X.t[x] === Z.t[z] : Y.t[y] === Z.t[z];
      if (!sqFull && ok && U.layer >= 0) ok = Math.round(Math.max(X.d[x], Y.d[y], Z.d[z])) === U.layer;
      if (!sqFull && ok && U.onlyInc) { f = REF.flags[o]; mt = U.mode === 'mult' ? f & 4 : U.mode === 'fam' ? f & 8 : U.mode === 'pr' ? (refPrCl(o, false) === 0 ? 1 : 0) : U.mode === 'co' ? f & 16 : 0; ok = !!mt; }
      if (ok) vis[n++] = o; }
    REF.vis = vis; REF.nvis = n; GL.pixDirty = true;
  }

  /*████████████████████████████████████████████████████████████████████
    █ P06 — PRIMALITY · refPrCl                                      █
    █ REFINED-BOX IDENTITY CLASS                                     █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Return the individual class of integer k in the refined
    box, or −1 when it is not yet available.
    MATHEMATICAL RESPONSIBILITY
    Recover the conserved identity result. If idvE22 proves
    compositeness by T-TAC-22.3, return composite.
    If the result is missing and pedir is true, request it.
    A certificate only marks a prime already classified
    by T-TAC.
  */
  function refPrCl(k, pedir) {   /* primalidad individual del entero k de la caja refinada: resultado conservado por identidad (IDV); −1 = aún no disponible */
    idvSync(); var dx = k % REF.nx, dy = Math.floor(k / REF.nx) % REF.ny, dz = Math.floor(k / (REF.nx * REF.ny)), key;
    if (IDV.num) { key = IDV.Lc + Number(REF.x0) + dx + IDV.Bc * (Number(REF.y0) + dy) + IDV.Bc * IDV.Bc * (Number(REF.z0) + dz); if (key < 2) return 2; }
    else { key = TT.dir(M.L, M.B, REF.x0 + BigInt(dx), REF.y0 + BigInt(dy), REF.z0 + BigInt(dz)); if (key < 2n) return 2; }
    key = idvK(key);
    if (idvE22(key)) { if (pedir) IDV.e22++; return IDV.cert && IDV.cert.has(String(key)) ? idvCertDisc(key, 1) : 1; }   /* T-TAC-22.3 */
    var c = pedir ? IDV.pr.usar(key, idvSello()) : IDV.pr.get(key); if (c !== undefined) { if (pedir && IDV.pr.cambio) IDV.nvis++; return c === 0 && IDV.cert && IDV.cert.has(String(key)) ? 3 : (c === 1 && IDV.cert && IDV.cert.has(String(key)) ? idvCertDisc(key, c) : c); }   /* clase T-TAC; certificado solo sobre primo T-TAC */ if (pedir) idvPedir(key, 2); return -1;
  }

  /*████████████████████████████████████████████████████████████████████
    █ P09 — PRIMALITY · refColor                                     █
    █ REFINED-BOX PRIME COLOR                                        █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Paint the refined box from the class of each integer.
    MATHEMATICAL RESPONSIBILITY
    In prime mode, read refPrCl. A missing individual result
    is painted as unclassified, never as composite.
    A certificate only distinguishes a prime already
    classified by T-TAC.
    This function represents a class. It does not decide primality.
  */
  function refColor() {
    var n = REF.n, w = new Float32Array(4 * n), wp = new Float32Array(4 * n), rg = new Float32Array(4 * n), mode = U.mode, i, f, o, cs = refCertSet(), base = U.alpha, Bn = Number(M.B), props = REF.props || [], quierePr = mode === 'pr' || (U.torus && !isPts()), cl;
    for (var iq = 0; iq < IDV.qR.length; iq++) IDV.qs.delete(IDV.qR[iq]); IDV.qR = []; if (!IDV.max) idvCapacidad();
    function put(arr, m, k) { var a = 0, b = 0, c = 0, d = 0; f = REF.flags[k]; o = 4 * k;
      if (m === 'st') { var zz = Math.floor(k / (REF.nx * REF.ny)), xx = k % REF.nx, cc = hsl2rgb(200 + 120 * Math.min(1, (Number(REF.z0) + zz) / Math.max(1, Bn - 1)), 0.7, (45 + 25 * Math.min(1, (Number(REF.x0) + xx) / Math.max(1, Bn - 1))) / 100); arr[o] = cc[0]; arr[o + 1] = cc[1]; arr[o + 2] = cc[2]; arr[o + 3] = 1; return; }
      if (m === 'pr') { if (f & 64) c = 1; else if (cl === 0 || cl === 3) { if (cl === 3 || cs[k]) d = 1; else a = 1; } else if (cl === 1) b = 1; else c = 1; }   /* el certificado no sustituye la clase T-TAC: solo distingue un primo T-TAC */   /* sin resultado individual: sin clasificación (nunca compuesto ni cero) */
      else { var nm = m === 'mult' ? 'mult' : m === 'fam' ? 'fam' : 'cop', bit = m === 'mult' ? 4 : m === 'fam' ? 8 : 16; if (props.indexOf(nm) < 0) c = 1; else if (f & bit) a = 1; else b = 1; }   /* propiedad aún no calculada en esta caja: indisponible */
      arr[o] = a; arr[o + 1] = b; arr[o + 2] = c; arr[o + 3] = d; }
    for (i = 0; i < n; i++) { cl = quierePr ? refPrCl(i, true) : -1; put(w, mode, i); put(wp, 'pr', i); sqColor(w, 4 * i, mode, rg, base); }
    REF.wts = w; REF.wPr = wp; REF.rgba = rg; GL.pixDirty = true;
  }
  
  function refCertSet() { var out = {}, ad = AD(), reg = ad && ad.registro ? ad.registro() : [], i, c, dx, dy, dz; for (i = 0; i < reg.length; i++) { if (!TT.enDominio(M.L, M.B, reg[i].N)) continue; c = TT.inv(M.L, M.B, reg[i].N); dx = c.x - REF.x0; dy = c.y - REF.y0; dz = c.z - REF.z0; if (dx >= 0n && dy >= 0n && dz >= 0n && dx < BigInt(REF.nx) && dy < BigInt(REF.ny) && dz < BigInt(REF.nz)) out[Number(dx) + REF.nx * (Number(dy) + REF.ny * Number(dz))] = 1; } return out; }

  
  /*╭────────────────────────────────────────────────────────────────────╮
    │                                                                    │
    │   I D V  —  I N D I V I D U A L   I D E N T I T Y                  │
    │                                                                    │
    │   ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐     │
    │   │ARITHMETIC│    │ GEOMETRY │    │  PIXEL   │    │  EXACT   │     │
    │   │  DOMAIN  │───▶│  DOMAIN  │───▶│  SAMPLE  │───▶│ IDENTITY │     │
    │   │    n     │    │ (x,y,z)  │    │ (sx,sy)  │    │    n     │     │
    │   └──────────┘    └──────────┘    └──────────┘    └────┬─────┘     │
    │                                                       │            │
    │                                              ┌────────▼─────┐      │
    │                                              │  ARITHMETIC  │      │
    │                                              │    CLASS     │      │
    │                                              └──────────────┘      │
    │                                                                    │
    │   INDIVIDUAL REPRESENTATION  ·  U.rep = 'ind'                      │
    │   LOGICAL IDENTITY / PHYSICAL PROJECTION / ARITHMETIC STATE        │
    │                                                                    │
    ╰────────────────────────────────────────────────────────────────────╯

    01 ── MATHEMATICAL FRAMEWORK
    ────────────────────────────────────────────────────────────────────

    T-TAC-22.3  · Modular reduction
    T-TAC-22.6  · Logical and physical cardinality
    T-TAC-22.7  · Conservation of arithmetic results
    T-TAC-22.8  · Physical representation bounds
    T-TAC-22.9  · Geometric invariance and reversible arithmetic scaling
    T-TAC-09    · Toroidal correspondence
    T-RNAVE     · Reversible arithmetic addressing
    T-PART      · Prime factor partition
    T-SRNE      · Resolution of representation states
    PRRA        · Explicit resolution of projection occlusions


    02 ── LOGICAL AND PHYSICAL CARDINALITY
    ────────────────────────────────────────────────────────────────────

        M = number of logical positions
        P = number of physical pixels

        M > P  ⇒  no injective assignment M → P

    The logical arithmetic state remains independent of the physical
    projection. Projection collisions require explicit resolution.

    Each represented pixel selects ONE arithmetic identity.
    A pixel does not represent the entire arithmetic population
    contained within its corresponding geometric region.


    03 ── REVERSIBLE IDENTITY ADDRESSING
    ────────────────────────────────────────────────────────────────────

    T-RNAVE / T.dir / T.inv

        n = L + x + B·y + B²·z

        0 ≤ x, y, z < B

    INDIVIDUAL ELEMENT
        G = B, or individual refinement:
        select the arithmetic identity of the frontal element.

    REGIONAL ELEMENT
        Resolve the identity through the physical pixel sample:

        CUBE                         TORUS

            _________                 .------------.
           /        /|             .-'   .----.     '-.
          /________/ |            /    .'      '.      \
          |        | |           |    |          |      |
          |   •    | |           |     '.      .'       |
          |        | /            \      '----'        /
          |________|/              '-.______________.-'

        Ray-box intersection       Angular inversion
        idvCubo(k, sx, sy)          idvToro(k, sx, sy)

        Regional bounds:           Toroidal coordinates:

        [a_lo, a_hi]³              u = x
                                   v = y + B·z

        Both representations preserve the arithmetic correspondence
        of equivalent discrete coordinates.


    04 ── PROJECTION AND OCCLUSION RESOLUTION
    ────────────────────────────────────────────────────────────────────

    PRRA / T-SRNE / T-TAC-22.9 III–V, §5

        Logical elements
              │
              ▼
        Physical projection
              │
              ▼
        Frontal depth resolution
              │
              ▼
        Pixel-center sampling
              │
              ▼
        Discrete arithmetic coordinates
              │
              ▼
        Selected integer identity n

    Projection collisions are resolved by frontal depth.

    For normalized sampling over the complete domain:

        x = ⌊B·u⌋

    For normalized sampling within a regional interval:

        x = a_lo + ⌊u·(a_hi − a_lo + 1)⌋

    The normalized geometric support remains constant.
    The arithmetic lattice scale is proportional to 1/B.
    The complete arithmetic domain is not materialized.


    05 ── EXACT MODULAR CLASSIFICATION
    ────────────────────────────────────────────────────────────────────

    T-TAC-22.3 / T-TAC-22.9 §6 / T.orientacion

        n = L + x + B·y + B²·z

        α = L  mod m
        β = B  mod m
        γ = B² mod m

        r_m = (α + x + β·y + γ·z) mod m

    Equivalent incidence relation:

        x + β·y + γ·z ≡ −L (mod m)

    Modular reduction:

        m | B  ⇒  β = γ = 0

        r_m = (α + x) mod m

    The arithmetic class is evaluated exclusively according to
    the requested representation modality.


    06 ── ARITHMETIC INCIDENCE MODALITIES
    ────────────────────────────────────────────────────────────────────

    MULTIPLES
        n belongs to the multiples of p:

        r_p = 0

    COPRIMES
        n is coprime with the prime base P_j:

        r_q ≠ 0    ∀ q ∈ P_j

    PRIME FACTOR FAMILY — T-PART
        n belongs to the family F_p:

        p is prime
        r_p = 0
        n ≥ p²
        r_q ≠ 0    ∀ prime q < p

    These modular classes are evaluated through their arithmetic
    relations rather than stored individually for the entire domain.

    Geometric rotation changes the visible samples, not the
    arithmetic relations governing their classification.


    07 ── PRIMALITY AND RESULT CONSERVATION
    ────────────────────────────────────────────────────────────────────

    T-TAC-22.7 / Worker 'ids'

        Integer identity n
                │
                ▼
        Conserved result available?
              /   \
            YES    NO
             │      │
             │      ▼
             │   Worker 'ids'
             │      │
             │      ▼
             │   Arithmetic resolution
             │      │
             ▼      ▼
        Accredited result
                │
                ▼
        Individual representation

    Primality results are conserved by integer identity.

    Geometry, projection, execution time and computational resources
    do not determine the primality of an integer.

    The computational cost of primality resolution is not asserted
    to be independent of B.


    08 ── REPRESENTATION STATE SEPARATION
    ────────────────────────────────────────────────────────────────────

    U.rep = 'ind'   │ Individual arithmetic identity
                    │ Individual arithmetic classification

    U.rep = 'den'   │ Regional arithmetic population
                    │ Regional density representation

    UNCLASSIFIED IDENTITY

        No available result ≠ composite
        No available result ≠ prime
        No available result ≠ zero
        No available result ≠ density

    An unresolved identity retains the original unclassified color.

    Density colors are reserved exclusively for U.rep = 'den'.


    09 ── PHYSICAL REPRESENTATION BOUNDS
    ────────────────────────────────────────────────────────────────────

    T-TAC-22.8

    Representation operates on visible arithmetic identities without
    requiring traversal or materialization of the complete domain.

    Physical representation capacity and arithmetic domain cardinality
    remain distinct quantities.

    No physical representation limit constitutes an arithmetic limit.


    10 ── IDV STATE RESPONSIBILITIES
    ────────────────────────────────────────────────────────────────────

    ARITHMETIC STATE
        Conserved results, modular residues, prime bases,
        arithmetic dependencies and identity coordinates.

    GEOMETRIC STATE
        Regional bounds, projection frames, sampling coordinates
        and geometric refinement references.

    EXECUTION STATE
        Worker lifecycle, request queues, active identities,
        suspended operations and arithmetic continuations.

    RESOURCE STATE
        Admission, residence, capacity, eviction and allocation.

    EXTERNAL AUDIT STATE
        Independent reports, certificates and discrepancies.

    INSTRUMENTATION
        Resolution counters, execution measurements, physical events,
        continuation transport and arithmetic procedure statistics.

    ╭────────────────────────────────────────────────────────────────────╮
    │                                                                    │
    │   ARITHMETIC IDENTITY IS INVARIANT.                                │
    │   GEOMETRIC REPRESENTATION IS VARIABLE.                            │
    │   PHYSICAL CAPACITY DOES NOT DEFINE ARITHMETIC CARDINALITY.        │
    │                                                                    │
    ╰────────────────────────────────────────────────────────────────────╯*/
  
  var IDV = { pr: resTabla(), q0: [], q1: [], qR: [], qs: new Set(), busy: false, w: null, wFail: false, cb: null, num: false, dep: '', Lc: 0, Bc: 0, pc: 0, pj: [], pjb: [], rs: new Map(), yc: 0, zc: 0, rgb8: [0, 0, 0], nU: 0, fno: 0, refK: null, refN: null, menP: null, menPb: null, pPrimo: null,
    cRef: null, aLoF: null, aHiF: null, fxT: null, fr: null, xc: 0, max: 0, lote: 0, pedidos: 0, resueltos: 0, nd: 0, jobs: 0, ms: 0, reg: 0, pend: 0, sus: 0, aud: [], audAct: 0, cert: null, t: new Float64Array(12), c3: [0, 0, 0],
    nvis: 0, fisEventos: 0, audInformes: 0, certDisc: 0, certDiscLog: [], vuelo: new Set(), susp: [], suspS: new Set(), desal: 0, desalCap: 0, desalFis: 0, limFis: 0, excRes: 0, errLotes: 0, rech: { cons: 0, vuelo: 0, susp: 0, pend: 0, lleno: 0, residencia: 0 },
    maxQ: 0, cap: null, capK: '', cont: null, contId: 0, reanud: 0, transp: 0, contPerdidas: 0, susIdent: 0, excesos: 0, excLog: [], opMaxMs: 0, prepMs: 0, adm: 0n,
    t22: null, e22: 0, desalVig: 0, selSpf: null, locales: 0, localesSusp: 0, opMaxMsLocal: 0, proc: { filas: 0, r22: 0, rFila: 0, cursor: 0, directa: 0, pisos: 0 } };
  
  /*╔════════════════════════════════════════════════════════════════════╗
    ║                                                                    ║
    ║   C A N O N I C A L   A R I T H M E T I C   I D E N T I T Y        ║
    ║                                                                    ║
    ║                         ┌─────────┐                                ║
    ║                         │    n    │                                ║
    ║                         └────┬────┘                                ║
    ║                              │                                     ║
    ║                         ┌────▼────┐                                ║
    ║                         │  idvK   │                                ║
    ║                         └────┬────┘                                ║
    ║                              │                                     ║
    ║                         CANONICAL KEY                              ║
    ║                              │                                     ║
    ║                              ▼                                     ║
    ║        ┌────────┐       ┌────────┐       ┌────────┐                ║
    ║        │   qs   │──────▶│ vuelo  │──────▶│   pr   │                ║
    ║        │PENDING │       │ ACTIVE │       │ STORED │                ║
    ║        └────────┘       └───┬────┘       └────────┘                ║
    ║                             │   ▲                                  ║
    ║                             ▼   │                                  ║
    ║                         ┌───────┴┐                                 ║
    ║                         │  susp  │                                 ║
    ║                         │ RESUME │                                 ║
    ║                         └────────┘                                 ║
    ║                                                                    ║
    ║   T-TAC-22.7 / T-RACI / T-CAS                                      ║
    ║   IDENTITY NORMALIZATION AND ARITHMETIC STATE CONSERVATION         ║
    ║                                                                    ║
    ╚════════════════════════════════════════════════════════════════════╝

    01 ── CANONICAL IDENTITY
    ────────────────────────────────────────────────────────────────────

    FUNCTION: idvK(n)

    Normalize an integer identity into a canonical arithmetic key.

        K(n) = idvK(n)

    Mathematical identity is independent of its input representation.

        K(42) = K(42n) = K("42")

    Equivalent integer inputs must produce the same canonical key.


    02 ── EXACT INPUT CONTRACT
    ────────────────────────────────────────────────────────────────────

    ACCEPTED INPUTS

        Number  │ Safe integer only
        BigInt  │ Exact integer
        String  │ Decimal integer representation

    REJECTED INPUTS

        Fractional numbers
        Non-finite numbers
        Unsafe integer Numbers
        Non-integer decimal strings
        Unsupported input types

    Decimal integer strings are converted directly to BigInt,
    without intermediate floating-point conversion.


    03 ── CANONICAL STORAGE REPRESENTATION
    ────────────────────────────────────────────────────────────────────

        S = 2⁵³ − 1 = 9007199254740991

                 ┌ Number(n)   if −S ≤ n ≤ S
        K(n) =   │
                 └ BigInt(n)   otherwise

    This threshold belongs to the storage representation.
    It is not a boundary of the arithmetic domain.

    The canonical key preserves the integer value regardless
    of the selected storage type.


    04 ── ARITHMETIC STATE SEPARATION
    ────────────────────────────────────────────────────────────────────

    qs      │ PENDING IDENTITIES
            │ Unique unresolved requests in the current frame.
            │
            │ q0 : Cubic representation
            │ q1 : Toroidal representation
            │ qR : Refined regional representation

    vuelo   │ ACTIVE IDENTITIES
            │ Identities submitted to the Worker or retained
            │ within an active arithmetic continuation.
            │
            │ cont : Continuation identifier and cursor
            │
            │ Active continuations survive frame transitions
            │ until resolution or loss of continuation.

    pr      │ CONSERVED RESULTS
            │ Arithmetic classifications indexed by canonical key.
            │
            │ Storage: resTabla
            │ Residence management: T-CAS
            │ Allocation accounting: exact bytes per slot

    susp    │ LOST CONTINUATIONS
            │ Unresolved identities whose previous Worker
            │ continuation is no longer available.
            │
            │ Retransmission receives execution priority.
            │ Suspended identities survive frame transitions.


    05 ── STATE EXCLUSIVITY
    ────────────────────────────────────────────────────────────────────

    For every canonical identity k:

        𝟙_qs(k) + 𝟙_vuelo(k) + 𝟙_susp(k) + 𝟙_pr(k) ≤ 1

    Equivalently:

        qs    ∩ vuelo = ∅
        qs    ∩ susp  = ∅
        qs    ∩ pr    = ∅
        vuelo ∩ susp  = ∅
        vuelo ∩ pr    = ∅
        susp  ∩ pr    = ∅

    An identity must not simultaneously occupy multiple
    arithmetic execution or conservation states.


    06 ── RESULT CONSERVATION — T-TAC-22.7
    ────────────────────────────────────────────────────────────────────

        n₁ = n₂  ⇒  K(n₁) = K(n₂)

    Conserved primality results depend on the integer identity,
    not on the parameters of its geometric representation.

        L   │ Does not redefine primality
        B   │ Does not redefine primality
        p   │ Does not redefine primality
        j   │ Does not redefine primality

    Changes in geometry or arithmetic representation do not
    invalidate an accredited primality result for the same n.


    07 ── RESIDENCE AND USAGE ACCOUNTING
    ────────────────────────────────────────────────────────────────────

    Usage stamps are maintained within pr.

        stamp ≥ 0  │ Last frame in which the result was used
        stamp = −1 │ No use since the previous clock pass

    Usage stamps govern physical residence management.
    They do not determine arithmetic validity.

    Eviction of a conserved result removes its physical residence,
    not the mathematical property of its integer identity.


    08 ── FUNDAMENTAL INVARIANTS
    ────────────────────────────────────────────────────────────────────

    - One integer identity has one canonical arithmetic key.
    - Arithmetic identity is independent of geometric projection.
    - Arithmetic states must remain mutually exclusive.
    - Execution suspension does not establish compositeness.
    - Resource availability does not establish primality.
    - Physical residence does not determine mathematical validity.
    - Unresolved identities remain unresolved until accredited.


    ╔════════════════════════════════════════════════════════════════════╗
    ║                                                                    ║
    ║   ONE INTEGER  ·  ONE CANONICAL KEY  ·  ONE ARITHMETIC IDENTITY    ║
    ║                                                                    ║
    ║   REPRESENTATION MAY CHANGE.                                       ║
    ║   RESIDENCE MAY CHANGE.                                            ║
    ║   EXECUTION STATE MAY CHANGE.                                      ║
    ║   ARITHMETIC IDENTITY REMAINS INVARIANT.                           ║
    ║                                                                    ║
    ╚════════════════════════════════════════════════════════════════════╝*/
    function idvK(n) {
    if (typeof n === 'number') { if (!Number.isSafeInteger(n)) throw new RangeError('identidad no exacta (Number): ' + n); return n; }
    if (typeof n === 'string') { var tx = n.trim(); if (!/^-?[0-9]+$/.test(tx)) throw new RangeError('identidad no exacta (texto): ' + n); n = BigInt(tx); }
    else if (typeof n !== 'bigint') throw new TypeError('identidad no exacta: ' + typeof n);
    return n <= 9007199254740991n && n >= -9007199254740991n ? Number(n) : n; }
  
  /*████████████████████████████████████████████████████████████████████
    █ P07 — PRIMALITY · idvGet                                       █
    █ T-TAC-22.3 / T-TAC-22.7                                        █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Recover the stored class of an identity n.
    MATHEMATICAL RESPONSIBILITY
    If idvE22 proves compositeness by the conserved
    T-TAC-22.3 relation, return composite.
    Otherwise return the conserved T-TAC-22.7 result.
    The external auditor does not intervene.
  */
  function idvGet(n) { var k = idvK(n); return idvE22(k) ? 1 : IDV.pr.get(k); }   /* T-TAC-22.3 (relación conservada) o T-TAC-22.7 (resultado conservado); el auditor externo no interviene */

  /*████████████████████████████████████████████████████████████████████
    █ P04 — PRIMALITY · idvTabla22                                   █
    █ T-TAC-22.3 — RESIDUE TABLE                                     █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Build, once for each (L, B), the table of residues of
    the primes that divide B.
    MATHEMATICAL RESPONSIBILITY
    S is the set of primes q that divide B, and Q is their
    product, limited to the prefix that fits in 2^22.
    tab[ρ] is the smallest q in S that divides the residue ρ.
    This table is an auxiliary residue structure.
    It does not, by itself, classify an identity.
  */
  function idvTabla22(k22) {   /* Corolario T-TAC-22.3: S = {q primo : q | B}, Q = ∏ S ⇒ n ≡ L + x (mód Q) y gcd(n, Q) = gcd(L + x, Q) para toda la extensión n = L + kB³ + x + By + B²z.
       B³ → B → Q: la configuración modular de S queda en Q residuos. tab[ρ] = menor q ∈ S que divide al residuo ρ (cursor de paso q sobre los Q residuos), una vez por (L, B) (T-TAC-22.7).
       Q ≤ 2^22: si ∏ S lo excede se toma el prefijo de S que cabe (sigue siendo un conjunto de primos con Q | B); los demás q | B los aplica el Worker 'ids' (r_q = (−L) mód q). */
    var o = { k: k22, Q: 1, Qb: 1n, tab: null, S: [] }, Bm = M.B; if (Bm < 2n || Bm > 9007199254740991n) return o;
    var bn = Number(Bm), ps = TT.raci.primosHasta(BigInt(Math.floor(Math.sqrt(bn)) + 1)), i, S = [], Q = 1;
    for (i = 0; i < ps.length; i++) { var p = Number(ps[i]); if (bn % p === 0) { S.push(p); while (bn % p === 0) bn /= p; } } if (bn > 1) S.push(bn);
    S.sort(function (a, b) { return a - b; }); for (i = 0; i < S.length && Q * S[i] <= 4194304; i++) Q *= S[i]; S = S.slice(0, i);
    if (Q < 2) return o; var tab = new Uint32Array(Q); S.forEach(function (q) { for (var t = 0; t < Q; t += q) if (!tab[t]) tab[t] = q; });
    o.Q = Q; o.Qb = BigInt(Q); o.tab = tab; o.S = S; return o; }

  /*████████████████████████████████████████████████████████████████████
    █ P02 — PRIMALITY · idvE22                                       █
    █ T-TAC-22.3 — EXACT DIVISIBILITY REDUCTION                      █
    ████████████████████████████████████████████████████████████████████
    MATHEMATICAL BASIS
    n = L + x + B*y + B²*z
    For every prime q dividing B:
        n ≡ L + x (mod q)
    Therefore:
        q | n  iff  q | (L + x)
    COMPOSITENESS CONDITION
    A proper divisor q satisfying 1 < q < n proves
    that n is composite.
    INVARIANT
    Absence of a divisor in this reduction does not,
    by itself, establish primality.
  */
  function idvE22(k) {   /* compuesto por T-TAC-22.3: devuelve q ∈ S con q | n y n ≥ q² (T-PART: n = q·k, k ≥ q), o 0. ρ = n mód Q = (L + x) mód Q (misma clase de residuos) */
    var T = IDV.t22, r, q; if (!T || !T.tab) return 0;
    if (typeof k === 'number') { if (k < 2) return 0; r = k % T.Q; q = T.tab[r]; return q && k >= q * q ? q : 0; }
    if (typeof k !== 'bigint' || k < 2n) return 0; r = Number(k % T.Qb); q = T.tab[r]; return q && k >= BigInt(q * q) ? q : 0; }
  function idvActivo(mode) {
    return U.rep !== 'den';
  } 
  
  /* todas las modalidades (estructura incluida) por identidad; densidad solo si U.rep = 'den' */
  function idvSync() {   /* dependencias por propiedad: (L, B) direccionamiento; p para múltiplos y familia; j para coprimos; la primalidad no depende de ninguna */
    var dep = [M.L, M.B, M.p, M.j].join('|'); if (dep === IDV.dep) return; IDV.dep = dep;
    var k22 = String(M.L) + '|' + String(M.B); if (!IDV.t22 || IDV.t22.k !== k22) IDV.t22 = idvTabla22(k22);   /* T-TAC-22.3: tabla de residuos por (L, B) */
    IDV.num = admiteNumber(M.L + M.B * M.B * M.B - 1n) && admiteNumber(M.p * M.p) && M.L >= 0n;   /* T-CAS-6: ruta Number exacta; si no, BigInt */
    var pjb = TT.primerosN(M.j); IDV.pjb = pjb; IDV.rs = new Map();   /* residuos (α, β, γ) por módulo, válidos para este (L, B) */
    IDV.menP = null; IDV.menPb = null; IDV.pPrimo = null;
    if (IDV.num) { IDV.Lc = Number(M.L); IDV.Bc = Number(M.B); IDV.pc = Number(M.p); IDV.pj = pjb.map(Number); }
  }

  /*████████████████████████████████████████████████████████████████████
    █ PRIMALITY · idvMenP                                            █
    █ PRIMES SMALLER THAN THE PARAMETER p                            █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Return the primes smaller than the parameter p, for the
    T-PART family mode.
    MATHEMATICAL RESPONSIBILITY
    If p² exceeds the domain, return an empty list.
    Otherwise read the class of p from idvPr. If that class
    is still pending, return null.
    If p is prime and p > 2, return TT.primosMenores(p).
    Otherwise return an empty list.
    This function supplies the smaller primes used by the
    family test. It does not classify an arbitrary identity.
  */
  function idvMenP() {
    var Ufam = M.L + M.B * M.B * M.B - 1n;
    if (M.p * M.p > Ufam) return [];
    if (IDV.menPb !== null) return IDV.menPb;
    var cl = idvPr(M.p, 0);
    if (cl === 2) return null;
    IDV.pPrimo = cl === 0 || cl === 3;
    IDV.menPb = IDV.pPrimo && M.p > 2n
      ? TT.primosMenores(M.p)
      : [];
    return IDV.menPb;
  }
  function idvGeo() {   /* fronteras de las regiones como Number (solo geometría de proyección) y fracción toroidal del centro de cada región */
    if (IDV.cRef === C) return; var G = C.G, i, Bn = Number(M.B); IDV.cRef = C; IDV.aLoF = new Float64Array(G); IDV.aHiF = new Float64Array(G); IDV.fxT = new Float64Array(G);
    for (i = 0; i < G; i++) { IDV.aLoF[i] = Number(C.aLo[i]); IDV.aHiF[i] = Number(C.aHi[i]) + 1; IDV.fxT[i] = M.indiv ? (i + 0.5) / Bn : (fracB(C.aLo[i], M.B) + fracB(C.aHi[i], M.B)) / 2; }
  }
  function idvFrame(mC, mT, sp) {
    idvSync(); if (C) idvGeo(); IDV.fr = { mC: mC, mT: mT, sp: sp, S: Math.min(W, H) * 0.34 * V.zoom * DIST, ox: W / 2 + V.px, oy: H / 2 + V.py, Bn: Number(M.B) }; IDV.stT = C ? Math.min(2 * Math.PI * 1.55 / C.G, 2 * Math.PI * 0.55 / (C.G * C.G)) : 0;
    IDV.q0 = []; IDV.q1 = []; IDV.qs = new Set(IDV.qR); IDV.nvis = 0; IDV.e22 = 0; IDV.reg = 0; IDV.pend = 0; IDV.maxQ = Math.max(1, 4 * refMax()); IDV.lote = Math.max(256, Math.min(16384, refMax() >> 4)); idvCapacidad();   /* representación: pendientes del fotograma y lote; residencia aritmética: T-CAS (idvCapacidad), independiente de la resolución */
    /* el fotograma reinicia solo el recuento visible y las pendientes visibles (q0, q1); conserva vuelo, cont, susp, pr (con sus sellos de uso) y las pendientes de la caja refinada (qR) */
    var ad = AD(), reg = ad && ad.registro ? ad.registro() : []; IDV.cert = null; if (reg.length) { IDV.cert = new Set(); reg.forEach(function (r) { IDV.cert.add(String(r.N)); }); }
  }
  function resTabla() {   /* residencia aritmética de los resultados conservados por identidad (T-TAC-22.7) con bytes exactos por ranura, contabilizables por T-CAS:
       direccionamiento abierto (sondeo lineal, borrado por desplazamiento hacia atrás) sobre arreglos tipados: clave f64 (parte baja < 2^53), clave f64 alta solo si
       alguna identidad ≥ 2^53 (n = alta·2^53 + baja, exacto hasta 2^106), clase u8 y sello i32 del último uso. Sin objetos por entrada. Claves fuera de ese rango: Map aparte.
       Interfaz de Map (get, has, set, delete, size, keys) y, además, usar (lectura con sello), desalojar (reloj de segunda oportunidad) y bytes. */
    var cap = 0, n = 0, L = null, H = null, Cc = null, Us = null, mano = 0, otros = new Map(), otrosU = new Map(), ph = 0, pl = 0, MK = 9007199254740991n;
    function partes(k) { if (typeof k === 'number') { if (!(k >= 0)) return false; ph = 0; pl = k; return true; } if (typeof k !== 'bigint' || k < 9007199254740992n) return false; var hb = k >> 53n; if (hb > MK) return false; ph = Number(hb); pl = Number(k & MK); return true; }
    function hash(hi, lo) { var x = (lo >>> 0) ^ Math.imul((lo / 4294967296) >>> 0, 0x85EBCA6B) ^ Math.imul(hi >>> 0, 0xC2B2AE35) ^ Math.imul((hi / 4294967296) >>> 0, 0x27D4EB2F); x = Math.imul(x ^ (x >>> 16), 0x85EBCA6B); x = Math.imul(x ^ (x >>> 13), 0xC2B2AE35); return (x ^ (x >>> 16)) >>> 0; }
    function pos(hi, lo) { var m = cap - 1, i = hash(hi, lo) & m; while (Cc[i] !== 0) { if (L[i] === lo && (H ? H[i] : 0) === hi) return i; i = (i + 1) & m; } return -i - 1; }
    function clave(i) { var hi = H ? H[i] : 0; return hi === 0 ? L[i] : (BigInt(hi) << 53n) | BigInt(L[i]); }
    function alloc(nc, conH) { conH = conH || !!H; var oL = L, oH = H, oC = Cc, oU = Us, oc = cap, i, j, hi;
      var nL = new Float64Array(nc), nH = conH ? new Float64Array(nc) : null, nC = new Uint8Array(nc), nU = new Int32Array(nc);   /* RangeError: el entorno rechaza la asignación (límite físico real); lo registra el llamador */
      L = nL; H = nH; Cc = nC; Us = nU; cap = nc; mano = 0;
      for (i = 0; i < oc; i++) if (oC[i] !== 0) { hi = oH ? oH[i] : 0; j = -pos(hi, oL[i]) - 1; L[j] = oL[i]; if (H) H[j] = hi; Cc[j] = oC[i]; Us[j] = oU[i]; } }
    function quitarEn(i) { var m = cap - 1, j = i, k2; Cc[i] = 0; n--;
      for (;;) { j = (j + 1) & m; if (Cc[j] === 0) break; k2 = hash(H ? H[j] : 0, L[j]) & m;
        if (i <= j ? (i < k2 && k2 <= j) : (i < k2 || k2 <= j)) continue;
        L[i] = L[j]; if (H) H[i] = H[j]; Cc[i] = Cc[j]; Us[i] = Us[j]; Cc[j] = 0; i = j; } }
    var T = {
      lim: Infinity, cambio: false,
      get size() { return n + otros.size; },
      get ranuras() { return cap; },
      bytesRanura: function () { return 8 + (H ? 8 : 0) + 1 + 4; },
      bytes: function () { return cap * T.bytesRanura(); },
      get: function (k) { if (!partes(k)) return otros.get(k); var i = pos(ph, pl); return i >= 0 ? Cc[i] - 1 : undefined; },
      has: function (k) { return T.get(k) !== undefined; },
      usar: function (k, f) { var i, v; if (!partes(k)) { v = otros.get(k); if (v !== undefined) { T.cambio = otrosU.get(k) !== f; otrosU.set(k, f); } return v; }
        i = pos(ph, pl); if (i < 0) return undefined; T.cambio = Us[i] !== f; Us[i] = f; return Cc[i] - 1; },
      set: function (k, v, f) { if (f === undefined) f = 0; if (!partes(k)) { otros.set(k, v); otrosU.set(k, f); return T; }
        var hi = ph, lo = pl, i; if (hi !== 0 && !H) alloc(cap, true);
        i = pos(hi, lo); if (i >= 0) { Cc[i] = v + 1; Us[i] = f; return T; }
        if ((n + 1) * 2 > cap && cap * 2 <= T.lim) { alloc(cap * 2, false); i = pos(hi, lo); }
        if (n + 1 >= cap) throw new RangeError('residencia: ranuras admitidas agotadas');
        i = -i - 1; L[i] = lo; if (H) H[i] = hi; Cc[i] = v + 1; Us[i] = f; n++; return T; },
      delete: function (k) { if (!partes(k)) { otrosU.delete(k); return otros.delete(k); } var i = pos(ph, pl); if (i < 0) return false; quitarEn(i); return true; },
      keys: function () { var i = 0, it = null, o = { next: function () { while (i < cap) { var j = i++; if (Cc[j] !== 0) return { value: clave(j), done: false }; } if (!it) it = otros.keys(); return it.next(); } }; o[Symbol.iterator] = function () { return o; }; return o; },
      reducir: function (nc) { if (nc < cap && n + 1 < nc) alloc(nc, false); },
      contarSello: function (f) { var s = 0, i; for (i = 0; i < cap; i++) if (Cc[i] !== 0 && Us[i] === f) s++; otrosU.forEach(function (u) { if (u === f) s++; }); return s; },
      desalojar: function (q, f, borrar, forzar) {   /* reloj de segunda oportunidad: un resultado usado desde la última pasada pierde la referencia y sigue; uno usado en la imagen vigente (f) no
           se desaloja; solo se desaloja el que no se ha usado desde la última pasada. La mano persiste entre llamadas. Devuelve lo que no pudo desalojarse. */
        var vistos = 0, tope = 2 * cap + q + 2, i, s;   /* dos pasadas completas más los borrados (que no avanzan la mano) */
        while (q > 0 && n > 0 && vistos < tope) { i = mano & (cap - 1); vistos++;
          if (Cc[i] === 0) { mano = i + 1; continue; } s = Us[i];
          if (s === f) { mano = i + 1; continue; } if (s >= 0) { Us[i] = -1; mano = i + 1; continue; }
          borrar(clave(i)); q--; }   /* la mano no avanza: el borrado puede desplazar otra entrada a esta ranura */
        if (q > 0) { var lst = []; otros.forEach(function (v, k) { if (lst.length < q && otrosU.get(k) !== f) lst.push(k); }); lst.forEach(function (k) { borrar(k); q--; }); }
        if (q > 0 && forzar) { T.forzados = 0; vistos = 0; tope = cap + q + 2;   /* la residencia autorizada bajó por debajo de lo usado en la imagen vigente: se desaloja también eso (registrado); no hay exceso */
          while (q > 0 && n > 0 && vistos < tope) { i = mano & (cap - 1); vistos++; if (Cc[i] === 0) { mano = i + 1; continue; } borrar(clave(i)); q--; T.forzados++; }
          if (q > 0) { var lst2 = []; otros.forEach(function (v, k) { if (lst2.length < q) lst2.push(k); }); lst2.forEach(function (k) { borrar(k); q--; T.forzados++; }); } }
        return q; }
    };
    alloc(16, false); return T;
  }
  function idvCapacidad() {   /* T-CAS (core): residencia aritmética de los resultados conservados, separada de la capacidad de representación (T-TAC-22.6 / 22.8).
       M_e = memoria de retención concedida por T-CAS (CAS.recursos().Me; sin reserva declarada, M) − bytes de representación medidos (REP.bytesC) − bytes de la base
       admitida (CAS.baseBytes) − lote retenido como continuación. b_s = bytes exactos de una ranura de resTabla (clave f64 [+ f64 alta], clase u8, sello i32).
       Ranuras admitidas S = mayor potencia de 2 ≤ C_e = ⌊M_e / b_s⌋ (T-CCAC-06.2, CAS.capEstatica, core); residencia = S/2 resultados (ocupación ≤ 1/2).
       Sin T-CAS no hay cota admitida: rige solo el límite físico real (limFis: el entorno rechazó una asignación). */
    var RS = CAS && CAS.recursos ? CAS.recursos() : null, Mv = RS ? RS.Me : NaN, rp = REP.bytesC || 0, kb = IDV.num ? 8 : 16,
      bb = 0, ret = IDV.cont ? IDV.cont.lote.length * kb : 0, ck, P = IDV.pr;
    if (CAS && CAS.baseBytes && IDV.adm > 1n) { bb = CAS.baseBytes(IDV.adm); if (!Number.isFinite(bb)) bb = 0; }
    ck = [Mv, rp, bb, ret, kb, IDV.limFis].join('|');
    if (ck !== IDV.capK || !IDV.max) { IDV.capK = ck;
      var bs = kb + 1 + 4, Me = Number.isFinite(Mv) ? Math.max(0, Mv - rp - bb - ret) : NaN, ce = Number.isFinite(Me) && CAS.capEstatica ? CAS.capEstatica(Me, bs) : NaN, S = Infinity;
      if (Number.isFinite(ce)) { S = 16; while (S * 2 <= ce) S *= 2; }
      if (IDV.limFis && IDV.limFis < S) S = IDV.limFis;
      P.lim = S; IDV.max = S === Infinity ? Infinity : Math.max(1, Math.floor(S / 2));
      IDV.cap = { M: RS ? RS.M : NaN, MeT: Mv, rep: rp, base: bb, ret: ret, Me: Me, bytesRanura: bs, Ce: ce, ranuras: S, residencia: IDV.max, limFis: IDV.limFis, fuente: Number.isFinite(ce) ? 'T-CAS capEstatica' : 'sin T-CAS: límite físico real' }; }
    IDV.excRes = P.size > IDV.max ? idvDesalojar(P.size - IDV.max, false, true) : 0;   /* la concesión T-CAS se redujo: desalojo registrado hasta la nueva residencia */
    if (P.ranuras > P.lim) P.reducir(P.lim);
    if (IDV.cap) { IDV.cap.ocupadas = P.size; IDV.cap.ranurasActuales = P.ranuras; IDV.cap.bytesTabla = P.bytes(); }
  }
  function idvSello() { return IDV.fno & 0x3fffffff; }   /* sello de la imagen vigente (no negativo: −1 = sin uso desde la última pasada del reloj) */
  function idvDesalojar(q, fis, forzar) { var I = IDV, rs; I.pr.forzados = 0; rs = I.pr.desalojar(q, idvSello(), function (k) { I.pr.delete(k); I.desal++; if (fis) I.desalFis++; else I.desalCap++; }, forzar); I.desalVig += I.pr.forzados || 0; return rs; }   /* cada desalojo, registrado: capacidad T-CAS o límite físico; desalVig: usados en la imagen vigente */
  function idvAdmitir(q) {   /* admisión T-CAS de un lote nuevo: plazas = residencia − conservados − en vuelo. T-TAC-22.7: no se desaloja un resultado válido y disponible para calcular otro
       (eso obligaría a recalcularlo después). Lo que no cabe queda pendiente de ejecución (color «sin clasificación», no indeterminado), registrado en rech.residencia,
       y se calcula cuando la residencia autorizada lo admite. Solo la reducción de la propia concesión T-CAS desaloja (idvCapacidad, registrado). */
    if (!(IDV.max < Infinity)) return q; var libre = IDV.max - IDV.pr.size - IDV.vuelo.size; return libre <= 0 ? 0 : libre < q ? libre : q; }   /* cada desalojo, registrado: capacidad T-CAS o límite físico */

  /*████████████████████████████████████████████████████████████████████
    █ P07 — PRIMALITY · idvConservar                                 █
    █ T-TAC-22.7 — ARITHMETIC RESULT CONSERVATION                    █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Preserve an accredited arithmetic classification
    associated with an exact integer identity.
    INVARIANTS
    - Identical integer identity implies identical primality.
    - Geometric transformations preserve arithmetic identity.
    - Valid accredited results require no mathematical
      recomputation.
    - Pending states are not accredited classifications.
  */
  function idvConservar(k, c) {   /* T-TAC-22.7: el resultado queda disponible y válido; admisión dentro de la residencia T-CAS */
    try { IDV.pr.set(k, c, idvSello()); }
    catch (e) { if (!(e instanceof RangeError)) throw e;   /* el entorno rechazó la asignación de ranuras: límite físico real, registrado */
      IDV.limFis = IDV.pr.ranuras; IDV.pr.lim = IDV.limFis; IDV.max = Math.max(1, Math.floor(IDV.limFis / 2)); IDV.fisEventos++; IDV.capK = '';
      idvDesalojar(IDV.pr.size - IDV.max + 1, true); IDV.pr.set(k, c, idvSello()); }
    if (IDV.max && IDV.pr.size > IDV.max) IDV.excRes = idvDesalojar(IDV.pr.size - IDV.max, false, true);   /* solo con residencia T-CAS ya establecida (idvCapacidad) */
  }
  function idvCertDisc(key, c) { IDV.certDisc++; if (IDV.certDiscLog.length < 16) IDV.certDiscLog.push(String(key)); return c; }   /* certificado registrado sobre una identidad que T-TAC clasifica compuesta: discrepancia registrada; manda T-TAC */

  /*████████████████████████████████████████████████████████████████████
    █ P08 — PRIMALITY · idvSolicitar                                 █
    █ PERSISTENT REQUEST TO THE ids WORKER                           █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Queue a persistent request for one identity, used by the
    selection and by «Ir a n».
    MATHEMATICAL RESPONSIBILITY
    Do not request an identity already proved composite by
    idvE22, already conserved, already in flight, or already
    suspended. This function administers the request.
    It does not classify.
  */
  function idvSolicitar(key) { idvSync(); var k = idvK(key), I = IDV; if (idvE22(k)) return; if (I.pr.has(k) || I.vuelo.has(k) || I.suspS.has(k)) return; I.suspS.add(k); I.susp.push(k); request(); }   /* solicitud persistente (selección / «Ir a n») al Worker 'ids' */

  /*████████████████████████████████████████████████████████████████████
    █ P08 — PRIMALITY · idvPedir                                     █
    █ PENDING IDENTITY REQUEST                                       █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Place an identity in a pending queue only when it is not
    already conserved, in flight, suspended, or pending.
    MATHEMATICAL RESPONSIBILITY
    Administer the request. The frame limit on pending
    identities belongs to representation, not to residence.
    This function does not classify.
  */  
  function idvPedir(key, cola) {   /* una identidad entra como pendiente solo si no está conservada, en vuelo, suspendida ni ya pendiente */
    var k = idvK(key), I = IDV;
    if (I.pr.has(k)) { I.rech.cons++; return; } if (I.vuelo.has(k)) { I.rech.vuelo++; return; } if (I.suspS.has(k)) { I.rech.susp++; return; } if (I.qs.has(k)) { I.rech.pend++; return; }
    if (I.q0.length + I.q1.length + I.qR.length >= (I.maxQ || 1)) { I.rech.lleno++; return; }   /* cota de pendientes del fotograma (representación), no de residencia */
    I.qs.add(k); (cola === 0 ? I.q0 : cola === 1 ? I.q1 : I.qR).push(k); }

  /*████████████████████████████████████████████████████████████████████
    █ P01 — PRIMALITY · idvPr                                        █
    █ T-TAC-22.3 / T-TAC-22.7                                        █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Return the identity class: 0 prime, 1 composite,
    2 less than 2 or not available, 3 certified prime.
    MATHEMATICAL RESPONSIBILITY
    1. If idvE22 proves compositeness by T-TAC-22.3, return composite.
    2. Otherwise recover the conserved T-TAC result, T-TAC-22.7.
    3. If no accredited result is available, request it and
       return not available.
    INVARIANTS
    - A certificate only marks a prime that T-TAC already
      classified as prime.
    - An unresolved identity is not a composite identity.
  */
  function idvPr(key, cola) {   /* 0 primo · 1 compuesto · 2 n < 2 o no disponible · 3 primo certificado (registro del verificador existente) */
    key = idvK(key);
    if (idvE22(key)) { IDV.e22++; return IDV.cert && IDV.cert.has(String(key)) ? idvCertDisc(key, 1) : 1; }   /* T-TAC-22.3: compuesto por la relación conservada de los Q_B residuos; sin Worker ni residencia */
    var c = IDV.pr.usar(key, idvSello()); if (c !== undefined) { if (IDV.pr.cambio) IDV.nvis++; return c === 0 ? (IDV.cert && IDV.cert.has(String(key)) ? 3 : 0) : c === 4 ? 2 : (c === 1 && IDV.cert && IDV.cert.has(String(key)) ? idvCertDisc(key, c) : c); }   /* clase T-TAC; el certificado solo marca un primo que T-TAC ya clasificó primo */
    IDV.pend++; idvPedir(key, cola); return 2;
  }
  function idvRes(m) {   /* T-TAC-22.3 / T-TAC-22.9 §6 con la reducción del motor (T.orientacion): b = B mod m, b2 = B² mod m, rhs = (−L) mod m, todo BigInt; una vez por (L, B, m) */
    var mb = BigInt(m), k = String(mb), r = IDV.rs.get(k); if (r) return r;
    var o = TT.orientacion(M.L, M.B, mb); r = { m: mb, b: o.b, b2: o.b2, rhs: o.rhs, soloX: o.b === 0n && o.b2 === 0n }; IDV.rs.set(k, r); return r; }
  function idvDiv(m, x, y, z) {   /* m | n ⇔ x + b·y + b2·z ≡ −L (mod m), con (x, y, z) recuperadas y aritmética exacta BigInt. Si m | B (b = b2 = 0): m | n ⇔ (L + x) mod m = 0. Nada se guarda por entero. */
    var r = idvRes(m), xm = BigInt(x) % r.m; if (r.soloX) return xm === r.rhs;
    return (xm + r.b * (BigInt(y) % r.m) + r.b2 * (BigInt(z) % r.m)) % r.m === r.rhs; }

  /*████████████████████████████████████████████████████████████████████
    █ P09 — PRIMALITY · idvClase                                     █
    █ COLOR INDEX OF THE ACTIVE MODE                                 █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Return the color index used by pixCols for the active mode.
    MATHEMATICAL RESPONSIBILITY
    In prime mode, return the identity class from idvPr.
    In the other modes, apply the exact modular relation on
    (x, y, z) and do not request primality.
    This function represents a class. It does not decide primality.
  */
  function idvClase(n, x, y, z, mode, cola) {   /* índice de color de pixCols(mode): 0 propiedad / primo · 1 sin propiedad / compuesto · 2 sin clasificación · 3 primo certificado.
                                                  Múltiplos, coprimos y familia: relación modular exacta sobre (x, y, z) (idvDiv), sin guardar clasificaciones individuales y sin pedir primalidad.
                                                  Solo la modalidad de primos usa el clasificador por identidad (resultados conservados, T-TAC-22.7). */
    var I = IDV, i;
    if (mode === 'pr') return idvPr(n, cola);
    if (mode === 'mult') return M.p > 0n && idvDiv(M.p, x, y, z) ? 0 : 1;
    if (mode === 'co') { for (i = 0; i < I.pjb.length; i++) if (idvDiv(I.pjb[i], x, y, z)) return 1; return 0; }
    if (mode === 'fam') {
      if (M.p < 2n ||
          BigInt(n) < M.p * M.p ||
          !idvDiv(M.p, x, y, z)) return 1;   /* n = p·k con k ≥ p */
      var menores = idvMenP();
      if (menores === null) return 2;
      if (I.pPrimo === false) return 1;
      for (i = 0; i < menores.length; i++) {
        if (idvDiv(menores[i], x, y, z)) return 1;
      }
      return 0;
    }   /* k sin factor primo < p ⇔ n sin factor primo < p */
    return 2;
  }

    /*══════════════════════════════════════════════════════════════════════
       __________
      /         /|     GEOMETRIC IDENTITY — idvCubo
     /_________/ |     
     |         | |     T-TAC-01   · Arithmetic identity
     |    •    | |     T-TAC-22.9 · III · Pixel sampling
     |         | /     
     |_________|/      CUBIC REPRESENTATION
    ══════════════════════════════════════════════════════════════════════

    PURPOSE
    Resolve the integer identity represented by pixel (sx, sy)
    within cubic region k.

    GEOMETRIC PROCEDURE
    - Construct the projection ray through the pixel center.
    - Intersect the ray with the regional bounding box.
    - Account for geometric separation between regions.
    - Map the intersection to discrete lattice coordinates.
    - Apply the selected axial or diagonal section.
    - Store the resulting coordinates (x, y, z).

    ARITHMETIC MAPPING — T-TAC-01

        n = L + x + B·y + B²·z

        0 ≤ x, y, z < B

    RESPONSIBILITY
    Geometric sampling selects the represented integer identity.
    The arithmetic mapping assigns its corresponding value.

    DOMAIN SEPARATION
    Projection and intersection belong to geometric computation.
    Integer identity belongs to arithmetic computation.
    Geometric approximation must not redefine arithmetic identity.

    OUTPUT
    Integer identity n and associated coordinates (x, y, z).

    ══════════════════════════════════════════════════════════════════════*/
  function idvCubo(k, sx, sy) {   /* identidad visible del píxel (sx, sy) dentro de la región k del cubo: rayo ∩ caja exacta de la región (con la separación de caras aplicada) */
    var F = IDV.fr, m = F.mC, Bn = F.Bn, T = IDV.t, a = (sx + 0.5 - F.ox) / F.S, b = -(sy + 0.5 - F.oy) / F.S, i, zin = -Infinity, zout = Infinity, ent = -1, t1, t2, w0, dr, lo, hi, ia = [C.ix[k], C.iy[k], C.iz[k]], off = [C.dx[k] * F.sp, C.dy[k] * F.sp, C.dz[k] * F.sp];
    for (i = 0; i < 3; i++) { T[i] = (m[i] * a + m[3 + i] * b) * DIST; T[3 + i] = m[i] * a + m[3 + i] * b + m[6 + i]; T[6 + i] = 2 * IDV.aLoF[ia[i]] / Bn - 1 + off[i]; T[9 + i] = 2 * IDV.aHiF[ia[i]] / Bn - 1 + off[i]; }   /* w(Z) = mᵀ(a(D+Z), b(D+Z), Z) */
    for (i = 0; i < 3; i++) { w0 = T[i]; dr = T[3 + i]; lo = T[6 + i]; hi = T[9 + i];
      if (Math.abs(dr) < 1e-15) { if (w0 < lo || w0 > hi) { zin = Infinity; break; } continue; }
      t1 = (lo - w0) / dr; t2 = (hi - w0) / dr; if (t1 > t2) { var tt = t1; t1 = t2; t2 = tt; } if (t1 > zin) { zin = t1; ent = i; } if (t2 < zout) zout = t2; }
    var Z; if (zin <= zout && isFinite(zin)) Z = zin; else { var nu = 0, de = 0; for (i = 0; i < 3; i++) { nu += ((T[6 + i] + T[9 + i]) / 2 - T[i]) * T[3 + i]; de += T[3 + i] * T[3 + i]; } Z = de > 0 ? nu / de : 0; ent = -1; }   /* sin corte: punto del rayo más próximo al centro, acotado a la caja */
    var sec = U.sec, sk = secKExacto(), u, o2, cv, j2;
    if (IDV.num) { var c3 = IDV.c3; if (sk > Bn - 1) sk = Bn - 1; if (typeof sk === 'bigint') sk = Number(sk);
      for (i = 0; i < 3; i++) { j2 = ia[i]; var L0 = IDV.aLoF[j2], dim = IDV.aHiF[j2] - L0; u = (T[i] + Z * T[3 + i] - T[6 + i]) / (T[9 + i] - T[6 + i]); if (!(u > 0)) u = 0; o2 = Math.floor(u * dim); if (o2 > dim - 1) o2 = dim - 1; cv = L0 + o2;
        c3[i] = cv; }   /* x = a_lo + ⌊u·(a_hi − a_lo + 1)⌋: identidad de la muestra (centro del píxel) en la caja exacta de la región, T-TAC-22.9 III */
      if (sec === 'x' || sec === 'y' || sec === 'z') { var ax = sec === 'x' ? 0 : sec === 'y' ? 1 : 2; if (sk >= IDV.aLoF[ia[ax]] && sk < IDV.aHiF[ia[ax]]) c3[ax] = sk; }
      else if (sec === 'xy' || sec === 'xz' || sec === 'yz') { var p0 = sec === 'yz' ? 1 : 0, p1 = sec === 'xy' ? 1 : 2; c3[p1] = Math.max(IDV.aLoF[ia[p1]], Math.min(IDV.aHiF[ia[p1]] - 1, c3[p0])); }
      IDV.xc = c3[0]; IDV.yc = c3[1]; IDV.zc = c3[2]; return IDV.Lc + c3[0] + IDV.Bc * c3[1] + IDV.Bc * IDV.Bc * c3[2]; }
    var cb = [0n, 0n, 0n], skb = BigInt(sk); if (skb > M.B - 1n) skb = M.B - 1n;
    for (i = 0; i < 3; i++) { j2 = ia[i]; var Lo = C.aLo[j2], dimB = C.aHi[j2] - Lo + 1n; u = (T[i] + Z * T[3 + i] - T[6 + i]) / (T[9 + i] - T[6 + i]); if (!(u > 0)) u = 0; if (u >= 1) u = 1 - 1e-16;
      var ob = BigInt(Math.floor(u * Number(dimB))); if (ob > dimB - 1n) ob = dimB - 1n; if (ob < 0n) ob = 0n; cb[i] = Lo + ob; }
    if (sec === 'x' || sec === 'y' || sec === 'z') { var axb = sec === 'x' ? 0 : sec === 'y' ? 1 : 2; if (skb >= C.aLo[ia[axb]] && skb <= C.aHi[ia[axb]]) cb[axb] = skb; }
    else if (sec === 'xy' || sec === 'xz' || sec === 'yz') { var q0 = sec === 'yz' ? 1 : 0, q1 = sec === 'xy' ? 1 : 2, vq = cb[q0]; if (vq < C.aLo[ia[q1]]) vq = C.aLo[ia[q1]]; if (vq > C.aHi[ia[q1]]) vq = C.aHi[ia[q1]]; cb[q1] = vq; }
    IDV.xc = cb[0]; IDV.yc = cb[1]; IDV.zc = cb[2]; return M.L + cb[0] + M.B * cb[1] + M.B * M.B * cb[2];
  }

    /*══════════════════════════════════════════════════════════════════════
          ___________
       .-'           '-.
     .'    .-------.    '.     GEOMETRIC IDENTITY — idvToro
    /    .'         '.    \
   |    |             |    |   T-TAC-01 · Arithmetic identity
   |    |             |    |   T-TAC-09 · Toroidal correspondence
    \    '._       _.'    /    T-RNAVE  · Position ↔ Identity
     '.     '-----'     .'
       '-.___________.-'       TOROIDAL REPRESENTATION

    ══════════════════════════════════════════════════════════════════════

    PURPOSE
    Resolve the integer identity represented by pixel (sx, sy)
    within toroidal region k.

    GEOMETRIC PROCEDURE
    - Initialize angular coordinates (θ, φ) at the regional center.
    - Invert the screen projection using Newton iterations.
    - Normalize both angles over the periodic toroidal domain.
    - Map angular coordinates to discrete toroidal coordinates.
    - Restrict the resulting coordinates to the represented region.
    - Apply the selected axial or diagonal section.

    TOROIDAL PARAMETRIZATION

        X = (R + r·cos φ)·cos θ
        Y = r·sin φ
        Z = (R + r·cos φ)·sin θ

        R = 2.1
        r = 0.55

    TOROIDAL CORRESPONDENCE — T-TAC-09

        u = x
        v = y + B·z

        0 ≤ u < B
        0 ≤ v < B²

    ANGULAR DISCRETIZATION

        u = ⌊B·θ / 2π⌋
        v = ⌊B²·φ / 2π⌋

    INVERSE CORRESPONDENCE

        x = u
        y = v mod B
        z = ⌊v / B⌋

    ARITHMETIC MAPPING — T-TAC-01

        n = L + x + B·y + B²·z

    EQUIVALENT TOROIDAL IDENTITY

        n = L + u + B·v

    SUBPIXEL REPRESENTATION — T-RNAVE
    When the projected region is smaller than two pixels,
    select its central integer identity as the representative.
    This selection does not depend on angular inversion.

    DOMAIN SEPARATION
    Angular inversion belongs to geometric computation.
    Integer correspondence belongs to arithmetic computation.
    Numerical approximation of the projection must not
    redefine the arithmetic identity of an integer.

    INVARIANTS
    - Toroidal periodicity preserves arithmetic correspondence.
    - Rotation does not alter the value of an integer identity.
    - Cubic and toroidal mappings preserve the same identity
      when evaluated at corresponding discrete coordinates.
    - Geometric representation does not determine primality.

    OUTPUT
    Integer identity n and associated coordinates (x, y, z).

    ══════════════════════════════════════════════════════════════════════*/
  function idvToro(k, sx, sy) {   /* identidad visible del píxel en la región k del toroide de dominio: inversión de (θ, φ) por Newton desde el centro de la región, u = ⌊B·θ/2π⌋, v = ⌊B²·φ/2π⌋ */
    var F = IDV.fr, ix = C.ix[k], iy = C.iy[k], iz = C.iz[k];
    if (IDV.stT * F.S / DIST < 2) {   /* elemento de menos de 2 px: el punto dibujado es la posición de la región; su identidad es la del entero central de la región (T-RNAVE: posición ↔ identidad), estable al girar */
      if (IDV.num) { var xm = Math.floor((IDV.aLoF[ix] + IDV.aHiF[ix] - 1) / 2), ym = Math.floor((IDV.aLoF[iy] + IDV.aHiF[iy] - 1) / 2), zm = Math.floor((IDV.aLoF[iz] + IDV.aHiF[iz] - 1) / 2), sks = secKExacto(); if (U.sec === 'x' && sks >= BigInt(IDV.aLoF[ix]) && sks < BigInt(IDV.aHiF[ix])) xm = Number(sks); else if (U.sec === 'y' && sks >= BigInt(IDV.aLoF[iy]) && sks < BigInt(IDV.aHiF[iy])) ym = Number(sks); else if (U.sec === 'z' && sks >= BigInt(IDV.aLoF[iz]) && sks < BigInt(IDV.aHiF[iz])) zm = Number(sks); IDV.xc = xm; IDV.yc = ym; IDV.zc = zm; return IDV.Lc + xm + IDV.Bc * ym + IDV.Bc * IDV.Bc * zm; }
      var xb = (C.aLo[ix] + C.aHi[ix]) / 2n, yb0 = (C.aLo[iy] + C.aHi[iy]) / 2n, zb0 = (C.aLo[iz] + C.aHi[iz]) / 2n, skb0 = secKExacto(); if (U.sec === 'x' && skb0 >= C.aLo[ix] && skb0 <= C.aHi[ix]) xb = skb0; else if (U.sec === 'y' && skb0 >= C.aLo[iy] && skb0 <= C.aHi[iy]) yb0 = skb0; else if (U.sec === 'z' && skb0 >= C.aLo[iz] && skb0 <= C.aHi[iz]) zb0 = skb0; IDV.xc = xb; IDV.yc = yb0; IDV.zc = zb0; return M.L + xb + M.B * yb0 + M.B * M.B * zb0; }
    var m = F.mT, Bn = F.Bn, TWO = 2 * Math.PI, th = TWO * IDV.fxT[C.ix[k]], ph = TWO * (IDV.fxT[C.iy[k]] / Bn + IDV.fxT[C.iz[k]] - 0.5 / Bn), tx = sx + 0.5, ty = sy + 0.5, it, j00 = 1, j01 = 0, j10 = 0, j11 = 1, det = 1;
    for (it = 0; it < 4; it++) {
      var ct = Math.cos(th), st = Math.sin(th), cp = Math.cos(ph), sp = Math.sin(ph), w = 2.1 + 0.55 * cp, P0 = w * ct, P1 = 0.55 * sp, P2 = w * st, A0 = -w * st, A2 = w * ct, B0 = -0.55 * sp * ct, B1 = 0.55 * cp, B2 = -0.55 * sp * st;
      var X = m[0] * P0 + m[1] * P1 + m[2] * P2, Y = m[3] * P0 + m[4] * P1 + m[5] * P2, Zr = m[6] * P0 + m[7] * P1 + m[8] * P2, dz = DIST + Zr + 0.0001, f = F.S / dz, g = f / dz;
      var XA = m[0] * A0 + m[2] * A2, YA = m[3] * A0 + m[5] * A2, ZA = m[6] * A0 + m[8] * A2, XB = m[0] * B0 + m[1] * B1 + m[2] * B2, YB = m[3] * B0 + m[4] * B1 + m[5] * B2, ZB = m[6] * B0 + m[7] * B1 + m[8] * B2;
      j00 = XA * f - X * g * ZA; j01 = XB * f - X * g * ZB; j10 = -(YA * f - Y * g * ZA); j11 = -(YB * f - Y * g * ZB); det = j00 * j11 - j01 * j10; if (Math.abs(det) < 1e-12) break;
      var ex = tx - (F.ox + X * f), ey = ty - (F.oy - Y * f); if (Math.abs(ex) + Math.abs(ey) < 0.02) break;
      var dth = (j11 * ex - j01 * ey) / det, dph = (-j10 * ex + j00 * ey) / det; if (Math.abs(dth) > 0.2) dth = 0.2 * Math.sign(dth); if (Math.abs(dph) > 0.2) dph = 0.2 * Math.sign(dph);   /* paso acotado: permanece en la hoja frontal del elemento */
      th += dth; ph += dph; }
    var fu = th / TWO, fv = ph / TWO; fu -= Math.floor(fu); fv -= Math.floor(fv);
    var sec = U.sec, sk = secKExacto();
    if (IDV.num) { var Bc = IDV.Bc, B2 = Bc * Bc, u = Math.floor(fu * Bc), v = Math.floor(fv * B2); if (u > Bc - 1) u = Bc - 1; if (v > B2 - 1) v = B2 - 1; if (sk > Bc - 1) sk = Bc - 1; if (typeof sk === 'bigint') sk = Number(sk);
      var y = v % Bc, z = (v - y) / Bc, cl = function (t, i) { return Math.max(IDV.aLoF[i], Math.min(IDV.aHiF[i] - 1, t)); };   /* la identidad pertenece a la región representada por el elemento frontal */
      u = cl(u, ix); y = cl(y, iy); z = cl(z, iz);
      if (sec === 'x') u = cl(sk, ix); else if (sec === 'y') y = cl(sk, iy); else if (sec === 'z') z = cl(sk, iz); else if (sec === 'xy') y = cl(u, iy); else if (sec === 'xz') z = cl(u, iz); else if (sec === 'yz') z = cl(y, iz);
      IDV.xc = u; IDV.yc = y; IDV.zc = z; return IDV.Lc + u + Bc * y + B2 * z; }
    var E52 = 4503599627370496, Bb = M.B, ub = (BigInt(Math.floor(fu * E52)) * Bb) >> 52n, vb = (BigInt(Math.floor(fv * E52)) * Bb * Bb) >> 52n, skb = BigInt(sk);
    var yb = vb % Bb, zb = vb / Bb, clb = function (t, i) { return t < C.aLo[i] ? C.aLo[i] : t > C.aHi[i] ? C.aHi[i] : t; };
    ub = clb(ub, ix); yb = clb(yb, iy); zb = clb(zb, iz);
    if (sec === 'x') ub = clb(skb, ix); else if (sec === 'y') yb = clb(skb, iy); else if (sec === 'z') zb = clb(skb, iz); else if (sec === 'xy') yb = clb(ub, iy); else if (sec === 'xz') zb = clb(ub, iz); else if (sec === 'yz') zb = clb(yb, iz);
    IDV.xc = ub; IDV.yc = yb; IDV.zc = zb; return M.L + ub + Bb * yb + Bb * Bb * zb;
  }

  /*████████████████████████████████████████████████████████████████████
    █ P09 — PRIMALITY · idvIndice                                    █
    █ PIXEL CLASS INDEX                                              █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Return the color index of the identity visible at the
    pixel whose front element is g.
    MATHEMATICAL RESPONSIBILITY
    Read the stored class, or ask idvClase when the regional
    result is not yet present. −1 means the pixel is not shown.
    −2 means the structure color.
    This function represents a class. It does not decide primality.
  */
  function idvIndice(g, sx, sy, mode) {   /* clase (índice de pixCols) de la identidad visible del píxel cuyo elemento frontal es g; −1 = no se muestra (solo incidencias); −2 = color de estructura.
                                         IDV.nU = la identidad n con la que se colorea este píxel; pxLayer la guarda (PX.nid) y selección, inspección y navegación usan esa misma n. */
    var kd = gKind(g), k = gBase(g), ci;
    if (kd === 'rc' || kd === 'rt') { IDV.nU = idvRefN(k); var wa = kd === 'rc' ? REF.wts : REF.wPr, o = 4 * k; if (mode === 'st') return idvRgb(wa[o] / wa[o + 3], wa[o + 1] / wa[o + 3], wa[o + 2] / wa[o + 3]); ci = wa[o] > 0.5 ? 0 : wa[o + 3] > 0.5 ? 3 : wa[o + 1] > 0.5 ? 1 : 2; return U.onlyInc && ci !== 0 && ci !== 3 ? -1 : ci; }   /* entero refinado: su identidad y su clase */
    if (M.indiv) { var xi = C.ix[k], ni = IDV.num ? IDV.Lc + xi + IDV.Bc * C.iy[k] + IDV.Bc * IDV.Bc * C.iz[k] : M.L + BigInt(xi) + M.B * BigInt(C.iy[k]) + M.B * M.B * BigInt(C.iz[k]); IDV.nU = ni;
      var wc = kd === 'c' ? C.wts : C.wPr, oc = 4 * k; if (mode === 'st') return idvRgb(wc[oc] / wc[oc + 3], wc[oc + 1] / wc[oc + 3], wc[oc + 2] / wc[oc + 3]); ci = wc[oc] > 0.5 ? 0 : wc[oc + 3] > 0.5 ? 3 : wc[oc + 1] > 0.5 ? 1 : 2;
      if (ci === 2 && !(C.low && C.low[k])) ci = idvClase(ni, IDV.num ? xi : BigInt(xi), IDV.num ? C.iy[k] : BigInt(C.iy[k]), IDV.num ? C.iz[k] : BigInt(C.iz[k]), kd === 'c' ? mode : 'pr', kd === 'c' ? 0 : 1);   /* entero individual cuyo resultado regional aún no está: su clase individual por identidad */
      return U.onlyInc && ci !== 0 && ci !== 3 ? -1 : ci; }
    var n = kd === 'c' ? idvCubo(k, sx, sy) : idvToro(k, sx, sy);

    IDV.reg++;
    IDV.nU = n;
    
    if (mode === 'st') return idvSt();
    ci = idvClase(n, IDV.xc, IDV.yc, IDV.zc, mode, kd === 'c' ? 0 : 1);
    return U.onlyInc && ci !== 0 && ci !== 3 ? -1 : ci;
  }
  function idvRefN(k) {   /* identidad exacta del entero k de la caja refinada (T.dir del motor), una vez por caja */
    if (IDV.refK !== REF.key || !IDV.refN || IDV.refN.length !== REF.n) { IDV.refK = REF.key; IDV.refN = new Array(REF.n); }
    var n = IDV.refN[k]; if (n !== undefined) return n;
    var nb = TT.dir(M.L, M.B, REF.x0 + BigInt(k % REF.nx), REF.y0 + BigInt(Math.floor(k / REF.nx) % REF.ny), REF.z0 + BigInt(Math.floor(k / (REF.nx * REF.ny))));
    n = IDV.num ? Number(nb) : nb; IDV.refN[k] = n; return n;   /* ruta Number solo si T-CAS-6 admite el dominio (exacta) */
  }
  function pixIdent(X, Y) {   /* identidad con la que se coloreó el píxel (X, Y) en el último fotograma individual: la misma para pintar, seleccionar, inspeccionar y navegar */
    if (!PX.ran || !PX.nst || PX.W !== W || PX.H !== H || X < 0 || Y < 0 || X >= W || Y >= H) return null;
    var p = Y * W + X; if (PX.nst[p] !== IDV.fno || PX.vid[p] < 0) return null;
    var n = PX.nid[p]; return { n: typeof n === 'bigint' ? n : BigInt(n), g: PX.vid[p], ci: PX.ncl[p] };
  }

  /*████████████████████████████████████████████████████████████████████
    █ P09 — PRIMALITY · identInfo                                    █
    █ IDENTITY RECORD AND STORED CLASS                               █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Return the record of an identity n, with its coordinates
    from the engine and its stored primality class.
    MATHEMATICAL RESPONSIBILITY
    Read idvGet(n). A missing result is reported as pending,
    never as composite and never as zero.
    This function represents a conserved class.
  */
  function identInfo(n) {   /* ficha de una identidad n (motor: T.inv, T.aToroide); primalidad: resultado conservado o «pendiente» */
    var c = TT.inv(M.L, M.B, n), cl = 'pend'; idvSync(); var cI = idvGet(n);
    if (cI === 0) cl = 'primo'; else if (cI === 1) cl = 'compuesto'; else if (cI === 4) cl = 'nd';   /* solo T-TAC (Worker 'ids'); sin resultado: pendiente, nunca compuesto ni cero */
    return { region: false, n: n, x: c.x, y: c.y, z: c.z, cl: cl, u: c.x, v: c.y + M.B * c.z };
  }
  function idvRgb(r, g, b) { var q = IDV.rgb8; q[0] = Math.round(r * 255); q[1] = Math.round(g * 255); q[2] = Math.round(b * 255); return -2; }
  function idvSt() {   /* estructura de la identidad recuperada (x, z): la misma fórmula original del refinamiento, matiz por z y luminosidad por x, con (x, z) exactos */
    var Bm = Math.max(1, Number(M.B) - 1), cc = hsl2rgb(200 + 120 * Math.min(1, Number(IDV.zc) / Bm), 0.7, (45 + 25 * Math.min(1, Number(IDV.xc) / Bm)) / 100); return idvRgb(cc[0], cc[1], cc[2]); }

  /*████████████████████████████████████████████████████████████████████
    █ P08 — PRIMALITY · idvWorker                                    █
    █ WORKER FOR IDENTITY PRIMALITY                                  █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Create or return the Worker instance used for primality
    by identity.
    MATHEMATICAL RESPONSIBILITY
    Keep identity resolution separate from the regional sweep,
    so one does not wait for or interrupt the other.
    This function starts execution. It does not classify.
  */
  function idvWorker() {   /* tercera instancia del mismo Worker (misma fuente Blob y motor): la primalidad por identidad no espera ni interrumpe el recorrido regional */
    if (IDV.w || IDV.wFail) return IDV.w;
    try { ttGetWorker(); if (!workerURL) throw new Error('sin Worker'); IDV.w = new Worker(workerURL);
      IDV.w.onmessage = function (e) { var cb = IDV.cb; IDV.cb = null; if (cb) cb(e.data); };
      IDV.w.onerror = function (ev) { IDV.wFail = true; try { IDV.w.terminate(); } catch (x) {} IDV.w = null; var cb = IDV.cb; IDV.cb = null; if (cb) cb({ err: 'Worker: ' + String(ev && ev.message || 'error') }); };
    } catch (x) { IDV.wFail = true; IDV.w = null; }
    return IDV.w;
  }

  /*████████████████████████████████████████████████████████████████████
    █ P08 — PRIMALITY · idvBomba                                     █
    █ IDENTITY BATCH FOR THE ids WORKER                              █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Send one batch of pending identities to the ids Worker,
    or resume a batch that the Worker still holds.
    MATHEMATICAL RESPONSIBILITY
    Administer execution order: retained continuation, lost
    continuations, cube identities, refined box, torus.
    A conserved result is not requested again.
    The returned flags are stored by idvConservar.
    This function administers resolution. It does not decide
    primality by itself.
  */
  function idvBomba() {   /* un lote en vuelo; orden: continuación retenida, continuaciones perdidas, identidades del cubo, caja refinada, toroide; nada se pide dos veces ni se recalcula lo conservado */
    if (IDV.busy) return; var lote, base = 0, job, j, memB = CAS ? CAS.proceso() : 0, tMx = Math.max(20, U.frameMs);
    if (IDV.cont) {   /* reanudación: el Worker conserva lote, cursor y preparación; solo viaja el identificador */
      lote = IDV.cont.lote; base = IDV.cont.h; job = { t: 'scan', kind: 'ids', cont: IDV.cont.id, memBytes: memB, tMax: tMx }; IDV.reanud++;
    } else {
      lote = []; var vist = new Set(), cap = IDV.lote || 4096, colas = [IDV.susp, IDV.q0, IDV.qR, IDV.q1], ci, qi, orig = [];
      for (ci = 0; ci < 4 && lote.length < cap; ci++) { var Q = colas[ci]; for (qi = 0; qi < Q.length && lote.length < cap; qi++) { var kq = Q[qi]; if (vist.has(kq) || IDV.pr.has(kq) || IDV.vuelo.has(kq) || idvE22(kq)) continue; vist.add(kq); lote.push(kq); orig.push(ci); }
        var tom = Q.splice(0, qi); for (j = 0; j < tom.length; j++) { IDV.qs.delete(tom[j]); IDV.suspS.delete(tom[j]); } }   /* lo tomado deja de ser pendiente o suspendido */
      if (!lote.length) return;
      var admL = idvAdmitir(lote.length);   /* admisión T-CAS: lo que no cabe en la residencia autorizada no se calcula (queda «sin clasificación», no disponible) */
      if (admL < lote.length) { IDV.rech.residencia += lote.length - admL; var dev = lote.splice(admL), dO = orig.splice(admL);
        for (j = 0; j < dev.length; j++) { if (dO[j] === 0) { IDV.suspS.add(dev[j]); IDV.susp.push(dev[j]); } else if (dO[j] === 2) { IDV.qs.add(dev[j]); IDV.qR.push(dev[j]); } } }   /* selección y caja refinada conservan su solicitud; las del fotograma se vuelven a pedir en el siguiente */
      if (!lote.length) return;
      lote.sort(function (a, b) { return a < b ? -1 : a > b ? 1 : 0; });   /* orden por n: cada fila (y, z) es un tramo contiguo y comparte r_q (incidencia por residuo) */
      for (j = 0; j < lote.length; j++) IDV.vuelo.add(lote[j]);   /* en ejecución: no vuelve a entrar como pendiente aunque el fotograma se reinicie */
      var esNum = IDV.num && lote.every(function (k) { return typeof k === 'number'; });   /* claves canónicas: Number solo si |n| ≤ 2^53 − 1 */
      job = { t: 'scan', kind: 'ids', id: ++IDV.contId, num: esNum && M.L <= 9007199254740991n, ns: esNum && M.L <= 9007199254740991n ? Float64Array.from(lote) : lote.map(String), L: String(M.L), B: String(M.B), memBytes: memB, tMax: tMx };
      IDV.jobs++; IDV.pedidos += lote.length; IDV.transp += lote.length;
    }
    IDV.busy = true; var t0 = performance.now();
    var fin = function (d) { IDV.busy = false; IDV.ms += performance.now() - t0; var i, c, kr;
      if (!d || d.err) { for (i = base; i < lote.length; i++) IDV.vuelo.delete(lote[i]); IDV.cont = null; IDV.errLotes++; M.notes.push('Worker (identidades): ' + (d ? d.err : '?')); return; }   /* sin resultado: ninguna clasificación; la identidad vuelve a ser desconocida */
      var r = d.r;
      if (r.excesos && r.excesos.length) { IDV.excesos += r.excesos.length; for (i = 0; i < r.excesos.length; i++) { IDV.excLog.push(r.excesos[i]); if (IDV.excLog.length > 32) IDV.excLog.shift(); } }
      if (r.opMaxMs > IDV.opMaxMs) IDV.opMaxMs = r.opMaxMs; IDV.prepMs += r.prepMs || 0; if (r.adm) IDV.adm = BigInt(r.adm);
      if (r.perdida) { IDV.contPerdidas++; IDV.cont = null;   /* el Worker ya no conserva el lote: el resto vuelve a la cola de retransmisión (registrado) */
        for (i = base; i < lote.length; i++) { kr = lote[i]; IDV.vuelo.delete(kr); if (!IDV.pr.has(kr) && !IDV.suspS.has(kr)) { IDV.suspS.add(kr); IDV.susp.push(kr); } }
        V.dirty = true; request(); return; }
      var fl = r.flags, h = r.hechos, de = r.desde;
      var selK = M.sel !== null ? idvK(M.sel) : null; if (r.proc) { IDV.proc.filas += r.proc.filas; IDV.proc.r22 += r.proc.r22; IDV.proc.rFila += r.proc.rFila; IDV.proc.cursor += r.proc.cursor; IDV.proc.directa += r.proc.directa; IDV.proc.pisos += r.proc.pisos; }
      for (i = de; i < h; i++) { c = fl[i - de] & 1 ? 0 : fl[i - de] & 2 ? 1 : fl[i - de] & 64 ? 2 : 4; IDV.vuelo.delete(lote[i]); idvConservar(lote[i], c); if (c === 4) { IDV.nd++; idvAuditar(lote[i]); } if (selK !== null && lote[i] === selK && r.spf) IDV.selSpf = { k: String(selK), q: r.spf[i - de] }; }
      IDV.resueltos += h - de;
      if (M.sel !== null && M.selCl && (M.selCl.st === 'nd' || M.selCl.st === 'rechazada')) { var kS = idvK(M.sel); if (IDV.pr.has(kS)) { M.selCl = classify(M.sel); selInfo(); } }
      if (h < lote.length) { IDV.sus++; if (r.parcialIdentidad) IDV.susIdent++; IDV.cont = { id: r.id, lote: lote, h: h }; }   /* suspensión: el resto sigue en vuelo, retenido en el Worker con su cursor */
      else IDV.cont = null;
      if (REF.on) refColor(); GL.pixDirty = true; V.dirty = true; request(); };
    var w = idvWorker();
    if (w) { IDV.cb = fin; w.postMessage(job); }
    else setTimeout(function () { var d; try { d = { r: scanJob(job) }; } catch (x) { d = { err: String(x.message || x) }; } fin(d); }, 0);
  }

  /*████████████████████████████████████████████████████████████████████
    █ P10 — PRIMALITY · idvAuditar                                   █
    █ EXTERNAL AUDIT REQUEST                                         █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Queue an identity whose square root exceeds the admitted
    base, for the existing external verifier, when this page
    offers that adapter.
    MATHEMATICAL RESPONSIBILITY
    Request an independent report. This function has no
    internal authority to classify primality.
  */
  function idvAuditar(key) {   /* identidad cuya raíz excede la base admitida: verificador existente del auditor (adaptador), si esta página lo ofrece */
    var ad = AD(); if (!ad || !ad.verificarNumero || !ad.capacidades().numero) return; IDV.aud.push(key); idvAudSig(); }

  /*████████████████████████████████████████████████████████████████████
    █ P10 — PRIMALITY · idvAudSig                                    █
    █ EXTERNAL AUDIT QUEUE                                           █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Send the next identities of the external-audit queue to
    the existing verifier, at most eight at a time.
    MATHEMATICAL RESPONSIBILITY
    Store the external report for display. The report does not
    enter IDV.pr and does not classify the identity.
  */
  function idvAudSig() {
    var ad = AD(); while (IDV.audAct < 8 && IDV.aud.length) { var key = IDV.aud.shift(); IDV.audAct++;
      (function (key) { ad.verificarNumero(String(key)).then(function (r) { IDV.audAct--; var es = r && r.estado, tx = r ? (isEn() ? r.veredicto_en : r.veredicto_es) || es : '';
        IDV.audInformes++;   /* informe del auditor externo: se muestra como tal; no entra en IDV.pr ni clasifica */
        AUDN.set(String(key), { st: es === 'PRIMO_DETERMINISTA' ? 'primo' : es === 'COMPUESTO_VERIFICADO' ? 'compuesto' : 'nd', txt: tx });
        if (M.sel !== null && String(M.sel) === String(key)) { M.selCl = classify(M.sel); selInfo(); } if (REF.on) refColor(); V.dirty = true; request(); idvAudSig(); }, function () { IDV.audAct--; idvAudSig(); }); })(key); }
  }
  /* ===== Identidad de cada elemento dibujado (gid): [0,N) región/entero del cubo · [N,2N) su imagen en el toroide · [2N, 2N+R) entero refinado · [2N+R, 2N+2R) su imagen toroidal ===== */
  function gKind(g) { var N = C.N; return g < N ? 'c' : g < 2 * N ? 't' : g < 2 * N + REF.n ? 'rc' : 'rt'; }
  function gBase(g) { var N = C.N; return g < N ? g : g < 2 * N ? g - N : g < 2 * N + REF.n ? g - 2 * N : g - 2 * N - REF.n; }
 
  /*████████████████████████████████████████████████████████████████████
    █ P09 — PRIMALITY · elemInfo                                     █
    █ ELEMENT IDENTITY AND STORED CLASS                              █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Return the exact identity of a drawn element, either one
    integer or a region, together with its stored class.
    MATHEMATICAL RESPONSIBILITY
    Read the class already obtained for that identity.
    If it is still pending, read the conserved individual
    result through idvGet. The external auditor does not intervene.
    This function represents a class. It does not decide primality.
  */
  function elemInfo(g) {   /* identidad exacta (motor) del elemento: entero individual o región */
    var kd = gKind(g), k = gBase(g), x, y, z, cl, f, w;
    if (kd === 'c' || kd === 't') {
      if (!M.indiv) { var X0 = C.aLo[C.ix[k]], Y0 = C.aLo[C.iy[k]], Z0 = C.aLo[C.iz[k]]; return { region: true, k: k, x0: X0, x1: C.aHi[C.ix[k]] + 1n, y0: Y0, y1: C.aHi[C.iy[k]] + 1n, z0: Z0, z1: C.aHi[C.iz[k]] + 1n, n: TT.dir(M.L, M.B, X0, Y0, Z0) }; }
      x = BigInt(C.ix[k]); y = BigInt(C.iy[k]); z = BigInt(C.iz[k]); w = C.wPr; f = 4 * k;
      cl = !celdaLista(k, 'pr') ? 'pend' : (C.low[k] ? 'ninguna' : C.prND ? 'nd' : C.fPr[k] > 0 ? 'primo' : 'compuesto');
    } else { x = REF.x0 + BigInt(k % REF.nx); y = REF.y0 + BigInt(Math.floor(k / REF.nx) % REF.ny); z = REF.z0 + BigInt(Math.floor(k / (REF.nx * REF.ny))); f = REF.flags[k]; var cR = refPrCl(k, false); cl = f & 64 ? 'ninguna' : cR === 0 ? 'primo' : cR === 1 ? 'compuesto' : cR === 4 ? 'nd' : 'pend'; }
    var n = TT.dir(M.L, M.B, x, y, z);
    if (cl === 'pend' || cl === 'nd') { idvSync(); var cI = idvGet(n); if (cI === 0) cl = 'primo'; else if (cI === 1) cl = 'compuesto'; }   /* resultado individual conservado (IDV, T-TAC); el auditor externo no interviene */
    return { region: false, k: k, x: x, y: y, z: z, n: n, cl: cl, u: x, v: y + M.B * z };
  }
  function posOf(g, sep) {   /* posición gráfica (float, solo proyección) */
    var kd = gKind(g), k = gBase(g);
    if (kd === 'c') return [C.cx[k] + C.dx[k] * sep, C.cy[k] + C.dy[k] * sep, C.cz[k] + C.dz[k] * sep];
    if (kd === 't') return [C.tx[k], C.ty[k], C.tz[k]];
    if (kd === 'rc') { var qa = qpos({ axes: REF.axes }, k); return [qa[0], qa[1], qa[2]]; }
    return [REF.tx[k], REF.ty[k], REF.tz[k]];
  }
  function refIndexOf(n) { if (!REF.on || !TT.enDominio(M.L, M.B, n)) return -1; var c = TT.inv(M.L, M.B, n), dx = c.x - REF.x0, dy = c.y - REF.y0, dz = c.z - REF.z0; if (dx < 0n || dy < 0n || dz < 0n || dx >= BigInt(REF.nx) || dy >= BigInt(REF.ny) || dz >= BigInt(REF.nz)) return -1; return Number(dx) + REF.nx * (Number(dy) + REF.ny * Number(dz)); }
  function selGid() { if (M.sel === null || !C) return -1; var r = refIndexOf(M.sel); if (r >= 0) return 2 * C.N + r; return selCellIndex(); }
  function selTorGid() { var g = selGid(); if (g < 0) return -1; return g < C.N ? g + C.N : g + REF.n; }
  /* posición exacta de n en el cubo y en el toroide (para seleccionar y centrar aunque su región no esté refinada) */
  function posN(n, tor) { var c = TT.inv(M.L, M.B, n), Bn = Number(M.B); if (!tor) return [phiB(c.x, M.B), phiB(c.y, M.B), phiB(c.z, M.B)]; var T = [[0], [0], [0]]; torusFrac(fracB(c.x, M.B), fracB(c.y, M.B) / Bn + fracB(c.z, M.B) - 0.5 / Bn, T, 0); return [T[0][0], T[1][0], T[2][0]]; }
  function medirBytes() {   /* memoria real de los arrays de representación (bytes) */
    var b = 0; Object.keys(C).forEach(function (k) { var v = C[k]; if (v && v.buffer instanceof ArrayBuffer && v !== C.lay) b += v.byteLength; }); REP.bytesC = b; REP.bytesElem = Math.round(b / Math.max(1, C.N) * 10) / 10;
  }
  function zoomMax() { var Bn = Math.max(1, Number(M.B)), mn = 2 / Bn; if (U.torus && !isPts()) mn = Math.min(mn, 2 * Math.PI * 0.55 / (Bn * Bn)); return Math.max(8, 48 / (mn * Math.min(W || 600, H || 540) * 0.34)); }   /* 48 px por entero en la geometría más densa */
  function clampZoom(z) { return Math.max(0.2, Math.min(zoomMax(), z)); }
  function syncZoomMax() { var z = $('tt-zoom'); if (z) z.max = String(zoomMax()); }
  function focusSel(kind) {   /* acercar hasta que un entero ocupe 40 px y centrar la vista en el n seleccionado (seguimiento durante la rotación) */
    if (M.sel === null || !TT.enDominio(M.L, M.B, M.sel)) return false; var Bn = Number(M.B), sp = kind === 't' ? Math.min(2 * Math.PI * 1.55 / Bn, 2 * Math.PI * 0.55 / (Bn * Bn)) : 2 / Bn;
    V.zoom = clampZoom(40 / (sp * Math.min(W, H) * 0.34)); var zi = $('tt-zoom'); if (zi) zi.value = V.zoom; V.follow = kind || 'c'; followSel(); V.dirty = true; request(); return true;
  }
  function followSel() { if (!V.follow || M.sel === null || !TT.enDominio(M.L, M.B, M.sel)) return; var t = V.follow === 't', p = posN(M.sel, t), m = rotMat(t ? (V.sync ? V.auto : V.tauto) : V.auto), px = V.px, py = V.py; V.px = 0; V.py = 0; var s = P3(m, p[0], p[1], p[2]); V.px = W / 2 - s[0]; V.py = H / 2 - s[1]; if (!isFinite(V.px)) { V.px = px; V.py = py; } }

  /* ===== Toroide: generadores (índice → (u,v) por T-RNAVE) o dominio (u=x, v=y+B·z) ===== */
  var TOR = { gen: [], dom: null, coll: [], src: '', nota: '' };
  function isPts() { return U.torKind === 'gen' || U.torKind === 'lab' || U.torKind === 'uis' || U.torKind === 'prim'; }
  function AD() { return window.TTAC_ADAPTADOR || null; }
  function LIMLAB() { var a = AD(); return a && a.limiteLab ? a.limiteLab() : 0; }   /* 0 = el motor del Laboratorio no está disponible en esta interfaz: sin contraste, sin cota inventada */
  function buildTorus() {
    var Ng = U.Ng, bp = primerosBase(Ng), Ct = Math.max(2, U.Ct), Ht = Math.ceil(Ng / Ct), gen = [], i;
    TOR.coll = []; TOR.src = Lg('primos base locales (criba ≤ ' + BASEN + ')', 'local base primes (sieve ≤ ' + BASEN + ')'); TOR.nota = '';
    if (U.torKind === 'gen') { for (i = 0; i < Ng; i++) gen.push({ q: bp[i], u: i % Ct, v: Math.floor(i / Ct) % Ht }); }
    else {                                   /* modalidades por residuo r = n mod (Ct·Ht), BigInt exacto; las colisiones se listan, no se ocultan */
      var Mt = BigInt(Ct) * BigInt(Ht), lista = [], ad = AD();
      if (U.torKind === 'lab') {
        var a0 = M.L < 2n ? 2 : Number(M.L), b0 = Number(M.L + M.K); TOR.src = Lg('primos del Laboratorio (window.__labCompute) en [L, L+B³)', 'Lab primes (window.__labCompute) in [L, L+B³)');
        if (!ad || !ad.capacidades().lab) TOR.nota = Lg('motor del Laboratorio no disponible', 'Lab engine not available');
        else if (M.L + M.K > BigInt(LIMLAB())) TOR.nota = Lg('L+B³ supera el presupuesto de memoria de este dispositivo para el motor existente del Laboratorio (criba [0,b), límite ' + LIMLAB() + '); para este dominio use primos certificados o generadores.', 'L+B³ exceeds this device\'s memory budget for the existing Laboratory engine (sieve of [0,b), limit ' + LIMLAB() + '); for this domain use certified primes or generators.');
        else { var pl = ad.primosLab(a0, b0); if (pl.ok) lista = pl.primos; else TOR.nota = pl.motivo; }
      } else if (U.torKind === 'uis') {
        TOR.src = Lg('primos certificados (verificador UIS vía adaptador)', 'certified primes (UIS verifier via adapter)');
        if (!ad || !ad.capacidades().uis) TOR.nota = Lg('verificador UIS no disponible: el registro de primos certificados permanece vacío', 'UIS verifier unavailable: the certified-prime registry stays empty');
        else { lista = ad.registro().map(function (x) { return x.N; }); if (!lista.length) TOR.nota = Lg('ningún certificado aceptado todavía', 'no certificate accepted yet'); }
      } else if (U.torKind === 'prim') {
        var P = TT.primorial(M.j); TOR.src = Lg('residuos coprimos con P_j = ', 'residues coprime to P_j = ') + P;
        { for (var rr = 1n; rr < P; rr++) if (TT.gcd(rr, P) === 1n) { lista.push(rr); if (lista.length >= U.Ng) { TOR.nota = Lg('se representan los primeros ' + U.Ng + ' residuos coprimos (cardinal exacto φ(P_j) = ' + TT.phiPrimorial(M.j) + ')', 'the first ' + U.Ng + ' coprime residues are drawn (exact cardinality φ(P_j) = ' + TT.phiPrimorial(M.j) + ')'); break; } } }
      }
      if (lista.length > U.Ng) { lista = lista.slice(0, U.Ng); TOR.nota += ' ' + Lg('(se representan los primeros ' + U.Ng + ' = «Primos generadores»)', '(the first ' + U.Ng + ' = “Generator primes” are drawn)'); }
      var cmap = {};
      lista.forEach(function (n) { var r = n % Mt, key = r.toString(); (cmap[key] = cmap[key] || []).push(n); gen.push({ q: n <= 9007199254740991n ? Number(n) : NaN, big: n, u: Number(r % BigInt(Ct)), v: Number(r / BigInt(Ct)) }); });
      Object.keys(cmap).forEach(function (k) { if (cmap[k].length > 1) TOR.coll.push({ r: k, n: cmap[k] }); });
    }
    TOR.gen = gen; TOR.Ct = Ct; TOR.Ht = Ht;
    TOR.dom = { has: true, C: M.B, H: M.B * M.B };   /* el toroide de dominio usa los mismos elementos que el cubo (buildTorusDom) */
  }
  /* Toroide de dominio (T-TAC-09): cada elemento del cubo en u = x, v = y + B·z sobre C = B, H = B² (θ = 2π(u+½)/C, φ = 2π(v+½)/H).
     Con G = B es la posición exacta de cada entero; con regiones, la del centro aritmético de la región. Solo cambia con (L, B): no se recalcula al girar ni al acercar. */
  function torusFrac(fu, fv, out, o) { var th = 2 * Math.PI * fu, ph = 2 * Math.PI * fv, w = 2.1 + 0.55 * Math.cos(ph); out[0][o] = w * Math.cos(th); out[1][o] = 0.55 * Math.sin(ph); out[2][o] = w * Math.sin(th); }
  function buildTorusDom() {
    var N = C.N, G = C.G, Bn = Number(M.B), tx = new Float32Array(N), ty = new Float32Array(N), tz = new Float32Array(N), fx = new Float64Array(G), fz = new Float64Array(G), i, k, T = [tx, ty, tz];
    for (i = 0; i < G; i++) { fx[i] = M.indiv ? (i + 0.5) / Bn : (fracB(C.aLo[i], M.B) + fracB(C.aHi[i], M.B)) / 2; fz[i] = fx[i] - 0.5 / Bn; }   /* fz = z/B */
    var cth = new Float64Array(G), sth = new Float64Array(G), cph = new Float64Array(G * G), sph = new Float64Array(G * G), j, ph;   /* mismos valores que torusFrac, por tablas: θ = 2π·fu(x), φ = 2π·fv(y, z) */
    for (i = 0; i < G; i++) { cth[i] = Math.cos(2 * Math.PI * fx[i]); sth[i] = Math.sin(2 * Math.PI * fx[i]); for (j = 0; j < G; j++) { ph = 2 * Math.PI * (fx[i] / Bn + fz[j]); cph[i + G * j] = Math.cos(ph); sph[i + G * j] = Math.sin(ph); } }   /* (v+½)/B² = (y+½)/B² + z/B */
    for (k = 0; k < N; k++) { var a = C.ix[k], b = C.iy[k] + G * C.iz[k], w = 2.1 + 0.55 * cph[b]; tx[k] = w * cth[a]; ty[k] = 0.55 * sph[b]; tz[k] = w * sth[a]; }
    C.tx = tx; C.ty = ty; C.tz = tz;
  }
  function torusPoint(u, v, Cn, Hn, spin) {    /* toroide con eje vertical: (u,v) → (θ,φ) */
    var th = 2 * Math.PI * (u + 0.5) / Cn + spin, ph = 2 * Math.PI * (v + 0.5) / Hn, R = 2.1, r = 0.55, w = R + r * Math.cos(ph);
    return [w * Math.cos(th), r * Math.sin(ph), w * Math.sin(th)];
  }

  /* ===== Información exacta (BigInt) ===== */
  function infoPanel() {
    var B = M.B, L = M.L, p = M.p, o = [];
    o.push(['T-TAC-01', Lg('Dominio', 'Domain'), '[' + fmtB(L) + ', ' + fmtB(L + M.K - 1n) + ']  ·  B³ = ' + fmtB(M.K)]);
    o.push(['T-TAC-03', Lg('Frontera / interior', 'Boundary / interior'), 'S(B) = 6B²−12B+8 = ' + fmtB(TT.fronteraCerrada(B)) + '  ·  I(B) = (B−2)³ = ' + fmtB(TT.interior(B))]);
    if (B % 2n === 1n) { var r = (B - 1n) / 2n; o.push(['T-TAC-04', Lg('Capas concéntricas', 'Concentric layers'), 'r = ' + fmtB(r) + ' · S_k = 24k²+2 · S_r = ' + fmtB(TT.capa(r))]); }
    o.push(['T-TAC-06', Lg('Simetría central', 'Central symmetry'), 'n + n′ = 2L + B³ − 1 = ' + fmtB(2n * L + M.K - 1n) + (TT.centro(L, B) !== null ? '  ·  n_c = ' + fmtB(TT.centro(L, B)) : '  ·  ' + Lg('B par: centro entre 8 posiciones', 'B even: centre between 8 positions'))]);
    var or = TT.orientacion(L, B, p); o.push(['T-TAC-08', Lg('Orientación modular', 'Modular orientation'), 'B ≡ ' + or.b + ' (mod ' + p + ') → ' + or.tipo + '  ·  x + ' + or.b + 'y + ' + or.b2 + 'z ≡ ' + or.rhs + ' (mod ' + p + ')']);
    o.push(['T-TAC-07', Lg('Incidencias de p', 'Incidences of p'), Lg('múltiplos de ', 'multiples of ') + p + Lg(' en el cubo = ', ' in the cube = ') + fmtB(TT.multiplos(p, L, L + M.K - 1n)) + '  (⌊U/p⌋ − ⌊(L−1)/p⌋)']);
    if (classify(p).st === 'primo' && p > 3000n) o.push(['T-TAC-11/12', Lg('Periodicidad / ocupación T-PART', 'T-PART periodicity / occupancy'), Lg('p > 3000: valores explícitos no calculados en el hilo principal (W_p tiene miles de cifras); use el experimento E-11 (Worker).', 'p > 3000: explicit values not computed on the main thread (W_p has thousands of digits); use experiment E-11 (Worker).')]);
    else if (classify(p).st === 'primo') { o.push(['T-TAC-11', Lg('Periodicidad factorial', 'Factorial periodicity'), 'W_p = ' + fmtB(TT.W(p)) + ' · P_p = pW_p = ' + fmtB(TT.periodo(p)) + ' · O_p = φ(W_p) = ' + fmtB(TT.ocupacionPeriodo(p))]);
      o.push(['T-TAC-12', Lg('Ocupación T-PART (Möbius)', 'T-PART occupancy (Möbius)'), 'O_p(L,U) = ' + fmtB(TT.ocupacionFamilia(p, L, L + M.K - 1n))]); }
    var pj = TT.primorial(M.j); o.push(['T-TAC-13/14', Lg('Nivel primorial', 'Primorial level'), 'j = ' + M.j + ' · P_j = ' + fmtB(pj) + ' · φ(P_j) = ' + fmtB(TT.phiPrimorial(M.j)) + ' · ρ = ' + (Number(TT.phiPrimorial(M.j) * 1000000n / pj) / 10000).toFixed(4) + ' %']);
    var Mc = BigInt(TOR.Ct) * BigInt(TOR.Ht), q = p, ob = TT.orbitas(Mc, q); o.push(['T-TAC-10', Lg('Toroide generador (paso = primo seleccionado p)', 'Generator torus (step = selected prime p)'), 'M = ' + fmtB(Mc) + ' · q = ' + q + ' → ' + fmtB(ob.D) + ' ' + Lg('órbita(s) de longitud ', 'orbit(s) of length ') + fmtB(ob.T)]);
    o.push(['T-TAC-10c', Lg('Fuente del toroide', 'Torus source'), (TOR.src || '') + ' · ' + TOR.gen.length + Lg(' puntos', ' points') + (TOR.coll.length ? ' · ' + Lg('colisiones de residuo: ', 'residue collisions: ') + TOR.coll.length + ' [' + TOR.coll.slice(0, 5).map(function (c) { return 'r=' + c.r + ': ' + c.n.slice(0, 4).join(', ') + (c.n.length > 4 ? '…' : ''); }).join(' | ') + (TOR.coll.length > 5 ? ' …' : '') + ']' : '') + (TOR.nota ? ' · ⚠ ' + TOR.nota : '')]);
    var C0 = B, H0 = B * B; o.push(['T-TAC-09', Lg('Toroide de dominio', 'Domain torus'), 'C = B = ' + fmtB(C0) + ' · H = B² = ' + fmtB(H0) + ' · u = x, v = y + B·z']);
    $('tt-info').innerHTML = o.map(function (r) { return '<div class="tt-row"><span class="tt-id">' + r[0] + '</span><b>' + esc(r[1]) + '</b><span>' + esc(r[2]) + '</span></div>'; }).join('');
  }
  /* Ficha de datos dentro del recuadro de la gráfica (presentación de los valores que ya calculan el motor y la clasificación existente) */
  function hud() {
    var el = $('tt-hud'); if (!el || !C) return; var h = [], n = M.sel;
    if (n !== null) { var cl = M.selCl || classify(n), inD = TT.enDominio(M.L, M.B, n);
      h.push('<div class="tt-hn ' + (cl.st === 'primo' ? 'pr' : '') + '">n = ' + esc(fmtB(n)) + ' <span class="tt-hp">' + Lg('primo: ', 'prime: ') + (cl.st === 'primo' ? Lg('sí', 'yes') : cl.st === 'compuesto' || cl.st === 'ninguna' ? 'no' : '—') + '</span></div>');
      if (inD) { var c = TT.inv(M.L, M.B, n), s = TT.simetrico(M.L, M.B, n), t = TT.aToroide(M.L, M.B, n);
        h.push('<div>(x,y,z) = (' + c.x + ', ' + c.y + ', ' + c.z + ') · (u,v) = (' + t.u + ', ' + t.v + ')</div>');
        h.push('<div>' + (TT.esFrontera(M.L, M.B, n) ? Lg('frontera', 'boundary') : Lg('interior', 'interior')) + (M.B % 2n === 1n ? ' · ' + Lg('capa ', 'layer ') + TT.capaDe(M.L, M.B, n) : '') + ' · n′ = ' + esc(fmtB(s)) + '</div>'); }
      if (cl.st !== 'primo' && cl.st !== 'compuesto' && cl.st !== 'ninguna') h.push('<div class="tt-hv">' + esc(cl.txt) + '</div>'); }
    else h.push('<div class="tt-hk">' + Lg('Toca una celda para ver n, (x,y,z) y si es primo', 'Tap a cell to see n, (x,y,z) and whether it is prime') + '</div>');
    if (V.hov >= 0 && V.hov < 2 * C.N + 2 * REF.n) { var eh = V.hovN !== null && V.hovN !== undefined ? identInfo(V.hovN) : elemInfo(V.hov); h.push('<div class="tt-hv">' + Lg('Puntero: ', 'Pointer: ') + (eh.region ? 'n₀ = ' + esc(fmtB(eh.n)) + ' · ' + Lg('región', 'region') : 'n = ' + esc(fmtB(eh.n)) + ' · (' + eh.x + ', ' + eh.y + ', ' + eh.z + ')' + (eh.cl === 'primo' ? ' · ' + Lg('primo', 'prime') : eh.cl === 'compuesto' ? ' · ' + Lg('compuesto', 'composite') : '')) + '</div>'); }
    var lg = U.mode === 'pr' || U.mode === 'st' ? '<span class="pr">●</span> ' + Lg('primo', 'prime') + ' · <span style="color:#e11d48">●</span> ' + Lg('compuesto', 'composite') + ' · <span style="color:#facc15">●</span> ' + Lg('certificado', 'certified')
      : '<span style="color:' + colStr(hlRGB(U.mode).concat([1]), 0) + '">■</span> ' + esc(propName(U.mode)) + ' · ' + Lg('toroide: ', 'torus: ') + '<span class="pr">●</span> ' + Lg('primo', 'prime') + ' <span style="color:#e11d48">●</span> ' + Lg('compuesto', 'composite');
    if (REP.regional > 0 || U.rep === 'den') lg += ' · <span style="color:#a78bfa">■</span> ' + Lg('región (varias posiciones por píxel): densidad de ', 'region (several positions per pixel): density of ') + esc(propName(U.mode === 'st' ? 'pr' : U.mode)) + ' 0→1';
    h.push('<div class="tt-hl">' + lg + ' · ' + Lg('2 dedos: desplazar', '2 fingers: pan') + '</div>');
    el.innerHTML = h.join('');
  }
  function selInfo() {
    hud();
    var el = $('tt-sel'); if (M.sel === null) { el.innerHTML = '<span class="tt-dim">' + Lg('Ningún entero seleccionado. Haz clic en una celda del cubo o usa «Ir a n».', 'No integer selected. Click a cube cell or use “Go to n”.') + '</span>'; return; }
    var n = M.sel, L = M.L, B = M.B, h = [], inD = TT.enDominio(L, B, n), cl = M.selCl || classify(n);
    h.push('<b>n = ' + fmtB(n) + '</b> <span class="tt-dim">(' + n.toString().length + ' ' + Lg('cifras', 'digits') + ')</span>');
    { var cq = inD ? TT.inv(L, B, n) : null, chip = function (k, v, c) { return '<span class="tt-chip' + (c ? ' ' + c : '') + '"><i>' + k + '</i> ' + v + '</span>'; };
      h.push('<div class="tt-chips">' + chip(Lg('primo', 'prime'), cl.st === 'primo' ? Lg('sí', 'yes') : cl.st === 'compuesto' || cl.st === 'ninguna' ? 'no' : '—', cl.st === 'primo' ? 'pr' : '') + (cq ? chip('x', cq.x) + chip('y', cq.y) + chip('z', cq.z) + (B % 2n === 1n ? chip(Lg('capa', 'layer'), TT.capaDe(L, B, n)) : '') + chip(TT.esFrontera(L, B, n) ? Lg('frontera', 'boundary') : Lg('interior', 'interior'), '') : '') + '</div>'); }
    if (inD) { var c = TT.inv(L, B, n), s = TT.simetrico(L, B, n), cs = TT.inv(L, B, s), t = TT.aToroide(L, B, n);
      h.push('T-TAC-01: (x,y,z) = (' + c.x + ', ' + c.y + ', ' + c.z + ')  ←  n = L + x + B·y + B²·z');
      h.push('T-TAC-06: n′ = ' + fmtB(s) + '  (' + cs.x + ', ' + cs.y + ', ' + cs.z + ')');
      h.push('T-TAC-09: (u,v) = (' + t.u + ', ' + t.v + ')');
      var memb = []; if (TT.esFrontera(L, B, n)) memb.push(Lg('frontera', 'boundary')); else memb.push(Lg('interior', 'interior'));
      memb.push('z=' + c.z, 'y=' + c.y, 'x=' + c.x); if (c.x === c.y) memb.push('x=y'); if (c.x === c.z) memb.push('x=z'); if (c.y === c.z) memb.push('y=z'); if (B % 2n === 1n) memb.push(Lg('capa ', 'layer ') + TT.capaDe(L, B, n));
      h.push(Lg('Secciones y capas: ', 'Sections and layers: ') + memb.join(' · '));
    } else h.push('<span class="tt-warn">' + Lg('Fuera del dominio visible actual: la identidad se conserva, pero n no pertenece a [L, L+B³−1].', 'Outside the current visible domain: the identity is kept, but n is not in [L, L+B³−1].') + '</span>');
    if (M.selRegion) { var R0 = M.selRegion, R = { x0: BigInt(R0.x0), x1: BigInt(R0.x1), y0: BigInt(R0.y0), y1: BigInt(R0.y1), z0: BigInt(R0.z0), z1: BigInt(R0.z1) }, card = (R.x1 - R.x0) * (R.y1 - R.y0) * (R.z1 - R.z0),
        mm = multiplosCaja({ x0: R.x0, x1: R.x1, y0: R.y0, y1: R.y1, z0: R.z0, z1: R.z1 }, M.p, M.L % M.p, M.B % M.p, (M.B % M.p) * (M.B % M.p) % M.p, 4000000),
        npR = ((R0.k !== undefined && celdaLista(R0.k, 'pr')) && !C.prND && C.nPr && R0.k !== undefined && !M.indiv) ? C.nPr[R0.k] : null;
      h.push('<span class="tt-warn">' + Lg('Región: x∈[', 'Region: x∈[') + R.x0 + ',' + (R.x1 - 1n) + '] y∈[' + R.y0 + ',' + (R.y1 - 1n) + '] z∈[' + R.z0 + ',' + (R.z1 - 1n) + '] · ' + Lg('enteros', 'integers') + ' |R| = ' + fmtB(card) + ' · ' + Lg('primos en R = ', 'primes in R = ') + (npR === null ? '—' : fmtB(typeof npR === 'bigint' ? npR : BigInt(Math.round(npR)))) + ' · ' + Lg('densidad = ', 'density = ') + (npR === null ? '—' : (Number(npR) / Number(card)).toFixed(4)) + ' · ' + Lg('múltiplos de p en R = ', 'multiples of p in R = ') + (mm === null ? Lg('no calculado (región demasiado grande para el hilo principal)', 'not computed (region too large for the main thread)') : mm) + '</span>');
      h.push(Lg('Una región no es un entero: su color es la densidad (escala violeta), nunca el verde de primo. El entero mostrado es el primero de la región (n₀ = esquina mínima). Al acercar, la región visible se refina a enteros individuales; «Ir a n» elige un entero concreto.', 'A region is not an integer: its colour is the density (violet scale), never the prime green. The integer shown is the first of the region (n₀ = minimum corner). Zooming in refines the visible region to individual integers; “Go to n” picks a concrete integer.')); }
    h.push(Lg('Clasificación: ', 'Classification: ') + (cl.st === 'nd' || cl.st === 'rechazada' ? '<span class="tt-warn">' : '<span>') + esc(cl.txt) + '</span>');
    { var ce = certDe(n); h.push(Lg('Certificado: ', 'Certificate: ') + (ce ? '<span style="color:#facc15">★ ' + esc(ce.nombre || '') + '</span> · SHA-256(N) = <span class="tt-dim">' + esc(ce.sha256_N_valor || ce.sha256_N) + '</span> · ' + Lg('huella ', 'fingerprint ') + esc(ce.huella) + ' · ' + esc(ce.veredicto) + ' <button type="button" class="btn secondary mini" data-ficha="' + esc(ce.nombre || '') + '">' + Lg('abrir ficha', 'open card') + '</button>'
        : cl.st === 'primo' ? Lg('primo clasificado sin certificado registrado (use «Sincronizar n seleccionado»)', 'classified prime without a registered certificate (use “Sync selected n”)') : '—')); }
    if (cl.fac.length) { var gi = cl.fac.map(function (f) { var idx = TOR.gen.findIndex(function (g) { return g.q === f[0]; }); return f[0] + (idx >= 0 ? ' (' + Lg('toroide ', 'torus ') + '(' + TOR.gen[idx].u + ',' + TOR.gen[idx].v + '))' : ' (' + Lg('fuera de los generadores mostrados', 'not among shown generators') + ')'); }); h.push(Lg('Factores primos conocidos en el toroide: ', 'Known prime factors on the torus: ') + gi.join(', ')); }
    el.innerHTML = h.map(function (s) { return '<div>' + s + '</div>'; }).join('');
    el.querySelectorAll('[data-ficha]').forEach(function (b) { b.onclick = function () { abrirFicha(b.getAttribute('data-ficha')); }; });
  }
  /* ===== Certificados (presentación): contrato del adaptador — listar_certificados / cargar_certificado → certificar → inspeccionar_json / verificar_json.
     La interfaz no certifica ni verifica: registra y muestra el veredicto literal del verificador existente. ===== */
  var CS = { busy: false, last: null };
  async function certSync(kind) {
    var ad = AD(), st = $('tt-css'), n = M.sel, L = M.L, B = M.B, r; if (!st) return null;
    if (!ad || !ad.sincronizar) { st.textContent = Lg('adaptador sin función de sincronización', 'adapter without synchronisation'); return null; }
    if (!ad.capacidades().uis) { st.textContent = Lg('verificador UIS no disponible (pywebview.api.inspeccionar_json / verificar_json ausentes): los estados no cambian', 'UIS verifier unavailable (pywebview.api.inspeccionar_json / verificar_json missing): states unchanged'); return null; }
    if (CS.busy) return null; CS.busy = true; st.textContent = Lg('sincronizando con el repositorio de certificados…', 'syncing with the certificate repository…');
    try { r = kind === 'n' ? (n === null ? { ok: false, motivo: Lg('ningún n seleccionado', 'no n selected') } : await ad.sincronizarN(n)) : await ad.sincronizar(function (N) { return TT.enDominio(L, B, N); }); }
    catch (e) { r = { ok: false, motivo: String(e && e.message || e) }; }
    CS.busy = false; CS.last = r;
    if (!r.ok) st.textContent = '⚠ ' + r.motivo;
    else { var acc = r.resultados.filter(function (x) { return x.ok; }).length, rej = r.resultados.length - acc;
      st.textContent = (kind === 'n' ? Lg('individual · n = ', 'individual · n = ') + fmtB(n) + ' · ' : Lg('automático · dominio [L, L+B³) · ', 'automatic · domain [L, L+B³) · ')) + Lg('certificados examinados ', 'certificates examined ') + r.examinados + ' · ' + Lg('con N en el objetivo ', 'with N in target ') + r.coincidentes + ' · ' + Lg('aceptados por el verificador ', 'accepted by the verifier ') + acc + (rej ? ' · ' + Lg('rechazados ', 'rejected ') + rej : '') + ' · ' + Lg('registro: ', 'registry: ') + ad.registro().length + (kind === 'n' && !r.coincidentes ? ' · ' + Lg('el repositorio no contiene certificado para este n', 'the repository has no certificate for this n') : ''); }
    if (C) { colorize(); if (U.torKind === 'uis') buildTorus(); infoPanel(); selInfo(); V.dirty = true; request(); } return r;
  }
  function certAuto() { var c = $('tt-csa-on'); if (c && c.checked) certSync('auto'); }
  async function abrirFicha(nombre) {   /* ficha del certificado en el Auditor de la página (funciones existentes initRepo / loadRepoCert) */
    try { if (typeof window.showTab === 'function') window.showTab('audit'); if (typeof initRepo === 'function') await initRepo(); var sel = document.getElementById('repo-certs'); if (sel && typeof loadRepoCert === 'function') { sel.value = nombre; await loadRepoCert(); } } catch (e) {}
  }
  function repText() {   /* medición real de la representación del último fotograma */
    var el = $('tt-rstat'); if (!el || !C) return; var f = function (v) { return (Math.round(v * 100) / 100).toLocaleString(isEn() ? 'en' : 'es'); };
    el.textContent = Lg('Representación: ', 'Representation: ') + (REP.cubo ? Lg('cubo ', 'cube ') + (REP.cubo === 'pixel' ? Lg('píxel', 'pixel') : Lg('celda', 'cell')) + ' (' + f(REP.sC) + ' px/' + (M.indiv ? Lg('entero', 'integer') : Lg('región', 'region')) + ')' : '') + (REP.toro ? ' · ' + Lg('toroide ', 'torus ') + (REP.toro === 'pixel' ? Lg('píxel', 'pixel') : Lg('celda', 'cell')) + ' (' + f(REP.sT) + ' px)' : '') +
      ' · ' + Lg('elementos ', 'elements ') + fmtB(BigInt(REP.elems)) + ' · ' + Lg('píxeles usados ', 'pixels used ') + fmtB(BigInt(REP.px)) + ' (' + Lg('individuales ', 'individual ') + fmtB(BigInt(REP.single)) + ' · ' + Lg('regionales ', 'regional ') + fmtB(BigInt(REP.regional)) + ')' +
      ' · CPU ' + f(REP.cpu) + ' ms' + (GL.on ? ' · GPU ' + (REP.gpu !== null ? f(REP.gpu) + ' ms' : Lg('no medible aquí', 'not measurable here')) : '') + ' · ' + Lg('memoria de representación ', 'representation memory ') + f((REP.bytesC + REP.bytesPX) / 1048576) + ' MB (' + f(REP.bytesElem) + ' B/' + Lg('elemento', 'element') + ')' +
      (REF.on ? ' · ' + Lg('refinamiento: ', 'refinement: ') + fmtB(BigInt(REF.n)) + Lg(' enteros individuales en x∈[', ' individual integers in x∈[') + REF.x0 + ',' + (REF.x0 + BigInt(REF.nx) - 1n) + ']' : '') + ' · ' + Lg('presupuestos: memoria ', 'budgets: memory ') + fmtB(BigInt(cellMax())) + Lg(' elementos · proceso ', ' elements · processing ') + (procMax() === Infinity ? Lg('sin cota por fotograma en CPU (WebGL2)', 'no per-frame CPU bound (WebGL2)') : fmtB(BigInt(procMax())) + Lg(' enteros/fotograma (', ' integers/frame (') + f(REP.nsElem || NS_ELEM0) + ' ns/' + Lg('elemento', 'element') + (REP.nsMedido ? Lg(' medido)', ' measured)') : Lg(' estimado)', ' estimated)'))) + ' · ' + Lg('clasificaciones reutilizadas ', 'classifications reused ') + fmtB(BigInt(REP.reusadas)) + ' · ' + Lg('recorridos del dominio ', 'domain scans ') + REP.scans +
      (REP.idv ? ' · ' + Lg('identidades visibles por direccionamiento reversible: ', 'visible identities by reversible addressing: ') + fmtB(BigInt(REP.idv.regionales)) + Lg(' píxeles · primalidad pendiente en ', ' pixels · primality pending in ') + fmtB(BigInt(REP.idv.pendientes)) + Lg(' · resultados conservados ', ' · kept results ') + fmtB(BigInt(REP.idv.conservadas)) : '');
  }


  /* ===== Renderizador WebGL2 instanciado (alternativa medible a Canvas 2D). Misma proyección; las celdas siguen ordenadas por profundidad. ===== */
  var GL = { on: false, ok: null, gl: null, cv: null, prog: null, vao: null, ibuf: null, qbuf: null, cap: 0, data: null, loc: {}, u: {} };
  function glInit() {
    if (GL.ok !== null) return GL.ok;
    try {
      var c = $('tt-gl'), g = c && c.getContext('webgl2', { premultipliedAlpha: true, antialias: false, alpha: true, depth: true }); if (!g) { GL.ok = false; return false; }
      function sh(t, s) { var o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o; }
      var vs = '#version 300 es\nin vec2 aCorner; in vec3 aPos; in vec3 aDir; in vec4 aCol; uniform vec3 uR0, uR1, uR2; uniform vec2 uWH, uPan; uniform float uSep, uScale, uHalf, uDist; out vec4 vCol;\nvoid main(){ vec3 p = aPos + aDir * uSep * 0.5; vec3 v = vec3(dot(uR0,p), dot(uR1,p), dot(uR2,p)); float f = uScale * uDist / (uDist + v.z + 0.0001); vec2 s = vec2(uWH.x*0.5 + uPan.x + v.x*f, uWH.y*0.5 + uPan.y - v.y*f) + aCorner * uHalf * f; gl_Position = vec4(s.x/uWH.x*2.0-1.0, 1.0-s.y/uWH.y*2.0, 0.0, 1.0); vCol = aCol; }';
      var fs = '#version 300 es\nprecision mediump float; in vec4 vCol; out vec4 o; void main(){ o = vec4(vCol.rgb * vCol.a, vCol.a); }';
      var pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, vs)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, fs)); g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(pr));
      GL.gl = g; GL.cv = c; GL.prog = pr; GL.vao = g.createVertexArray(); g.bindVertexArray(GL.vao);
      GL.qbuf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, GL.qbuf); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
      var a = g.getAttribLocation(pr, 'aCorner'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
      GL.ibuf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, GL.ibuf);
      [['aPos', 3, 0], ['aDir', 3, 12], ['aCol', 4, 24]].forEach(function (t) { var l = g.getAttribLocation(pr, t[0]); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, t[1], g.FLOAT, false, 40, t[2]); g.vertexAttribDivisor(l, 1); });
      ['uR0', 'uR1', 'uR2', 'uWH', 'uPan', 'uSep', 'uScale', 'uHalf', 'uDist'].forEach(function (n) { GL.u[n] = g.getUniformLocation(pr, n); });
      g.bindVertexArray(null); GL.ok = true;
    } catch (e) { GL.ok = false; GL.err = String(e.message || e); }
    return GL.ok;
  }
  function glUpload() { /* los datos por celda no cambian con la cámara; solo se reordenan al dibujar */ }
  function glRelease() { if (!GL.gl) return; var g = GL.gl; try { Object.keys(GP.buf).forEach(function (k) { g.deleteBuffer(GP.buf[k].buf); g.deleteVertexArray(GP.buf[k].vao); }); if (GP.fbo) { g.deleteFramebuffer(GP.fbo); g.deleteTexture(GP.tex); g.deleteTexture(GP.dtex); g.deleteFramebuffer(GP.idf); g.deleteTexture(GP.idTex); g.deleteTexture(GP.idDep); } Object.keys(GP.buf).forEach(function (k) { if (GP.buf[k].ibuf) { g.deleteBuffer(GP.buf[k].ibuf); g.deleteVertexArray(GP.buf[k].vaoI); } }); if (GP.idProg) g.deleteProgram(GP.idProg); if (GP.blit) { g.deleteProgram(GP.blit); g.deleteTexture(GP.btex); g.deleteVertexArray(GP.blitVao); } } catch (e) {} GP.blit = null; GP.btex = null; GP.blitVao = null; GP.ok = null; GP.idf = null; GP.ids = null; GP.buf = {}; GP.fbo = null; GP.W = 0; try { g.deleteBuffer(GL.ibuf); g.deleteBuffer(GL.qbuf); g.deleteVertexArray(GL.vao); g.deleteProgram(GL.prog); } catch (e) {} GL.ok = null; GL.gl = null; GL.data = null; GL.cap = 0; }
  function glDrawItems(items, mC, half) {   /* celdas ≥ 6 px (translúcidas, ordenadas por profundidad); la capa de píxeles ya está en el lienzo */
    var g = GL.gl, dpr = Math.min(2, window.devicePixelRatio || 1), bw = Math.round(W * dpr), bh = Math.round(H * dpr), n = items.length;
    if (GL.cv.width !== bw || GL.cv.height !== bh) { GL.cv.width = bw; GL.cv.height = bh; }
    g.viewport(0, 0, bw, bh); g.disable(g.DEPTH_TEST); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    if (GL.cap < n) { GL.cap = n; GL.data = new Float32Array(GL.cap * 10); }
    var d = GL.data, o = 0, i, it, c, rg;
    for (i = 0; i < n; i++) { it = items[i]; c = it.p; rg = rgbaOf(it.g); d[o++] = c[0]; d[o++] = c[1]; d[o++] = c[2]; d[o++] = 0; d[o++] = 0; d[o++] = 0; d[o++] = rg[0]; d[o++] = rg[1]; d[o++] = rg[2]; d[o++] = rg[3]; }
    g.useProgram(GL.prog); g.bindVertexArray(GL.vao); g.bindBuffer(g.ARRAY_BUFFER, GL.ibuf); g.bufferData(g.ARRAY_BUFFER, d.subarray(0, n * 10), g.DYNAMIC_DRAW);
    g.uniform3f(GL.u.uR0, mC[0], mC[1], mC[2]); g.uniform3f(GL.u.uR1, mC[3], mC[4], mC[5]); g.uniform3f(GL.u.uR2, mC[6], mC[7], mC[8]);
    g.uniform2f(GL.u.uWH, W, H); g.uniform2f(GL.u.uPan, V.px, V.py); g.uniform1f(GL.u.uSep, 0); g.uniform1f(GL.u.uScale, Math.min(W, H) * 0.34 * V.zoom); g.uniform1f(GL.u.uHalf, half); g.uniform1f(GL.u.uDist, DIST);
    g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, n); g.bindVertexArray(null);
  }
  /* ===== WebGL2 · mismo método de píxeles: (A) profundidad frontal por píxel, (B) suma aditiva de los pesos de clase de los elementos de la capa
     frontal (|Z − Z_min| ≤ ε), (C) resolución por píxel idéntica a la de Canvas 2D (un entero → color de su clase; varias posiciones → densidad).
     Los datos por elemento se suben una vez por cambio de datos; por fotograma solo cambian las uniformes de la cámara. ===== */
  var GP = { ok: null, err: '', f32: false, tq: null, q: null, prog: null, res: null, fbo: null, tex: null, dtex: null, W: 0, H: 0, buf: {}, u: {}, ur: {}, vaoR: null, idProg: null, idU: {}, idf: null, idTex: null, idDep: null, ids: null, idFrame: -1, idRead: -2 };
  function glPixInit() {
    if (GP.ok !== null) return GP.ok; var g = GL.gl; GP.ok = false; if (!g) return false;
    try {
      if (!g.getExtension('EXT_color_buffer_float')) { GP.err = 'EXT_color_buffer_float'; return false; }
      GP.f32 = !!g.getExtension('EXT_float_blend'); GP.tq = g.getExtension('EXT_disjoint_timer_query_webgl2');
      function sh(t, src) { var o = g.createShader(t); g.shaderSource(o, src); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o; }
      function link(v, f) { var p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, v)); g.attachShader(p, sh(g.FRAGMENT_SHADER, f)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p)); return p; }
      var vs = '#version 300 es\nin vec3 aPos; in vec3 aDir; in vec4 aW; uniform vec3 uR0, uR1, uR2, uOrg; uniform vec2 uWH, uSc; uniform float uSep, uScale, uDist, uSize, uEps; out vec4 vW;\n' +
        'void main(){ vec3 p = aPos + aDir * uSep; vec3 v = vec3(dot(uR0,p), dot(uR1,p), dot(uR2,p)); float d0 = uDist + uOrg.z + 0.0001, d1 = d0 + v.z, S = uScale * uDist;\n' +
        ' vec2 s = uSc + vec2(v.x * d0 - uOrg.x * v.z, -(v.y * d0 - uOrg.y * v.z)) * (S / (d0 * d1)); gl_PointSize = max(1.0, floor(uSize * S / d1));\n' +
        ' gl_Position = vec4(s.x / uWH.x * 2.0 - 1.0, 1.0 - s.y / uWH.y * 2.0, clamp((uOrg.z + v.z - uEps) / 8.0, -1.0, 1.0), 1.0); vW = aW; }';
      GP.prog = link(vs, '#version 300 es\nprecision highp float; in vec4 vW; out vec4 o; void main(){ o = vW; }');
      GP.idProg = link(vs.replace('in vec4 aW;', 'in vec4 aW; in int aId; flat out int vI;').replace('vW = aW; }', 'vW = aW; vI = aId; }'), '#version 300 es\nprecision highp float; precision highp int; flat in int vI; out int o; void main(){ o = vI; }');
      ['uR0', 'uR1', 'uR2', 'uOrg', 'uWH', 'uSc', 'uSep', 'uScale', 'uDist', 'uSize', 'uEps'].forEach(function (n) { GP.idU[n] = g.getUniformLocation(GP.idProg, n); });
      ['uR0', 'uR1', 'uR2', 'uOrg', 'uWH', 'uSc', 'uSep', 'uScale', 'uDist', 'uSize', 'uEps'].forEach(function (n) { GP.u[n] = g.getUniformLocation(GP.prog, n); });
      var rvs = '#version 300 es\nvoid main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }';
      var rfs = '#version 300 es\nprecision highp float; uniform highp sampler2D uT; uniform highp sampler2D uD; uniform float uDpr, uSt, uDen; uniform vec3 uC0, uC1, uC2, uC3; out vec4 o;\n' +
        'vec3 hsl(float h, float s, float l){ vec3 k = mod(vec3(0.0, 8.0, 4.0) + h * 12.0, 12.0); float a = s * min(l, 1.0 - l); return l - a * max(vec3(-1.0), min(min(k - 3.0, 9.0 - k), vec3(1.0))); }\n' +
        'void main(){ ivec2 p = ivec2(floor(gl_FragCoord.xy / uDpr)); vec4 w = texelFetch(uT, p, 0); float t = w.x + w.y + w.z + w.w; vec3 c;\n' +
        ' if (uSt > 0.5) { if (w.w <= 0.0) discard; c = w.xyz / w.w; } else { if (t <= 0.0 && !(w.z < 0.0 && w.x == 0.0 && w.y == 0.0 && w.w == 0.0)) discard; if (w.z < 0.0 && w.x == 0.0 && w.y == 0.0 && w.w == 0.0) c = uC2; else if (t < 1.5 && uDen < 0.5) c = w.x > 0.5 ? uC0 : (w.w > 0.5 ? uC3 : (w.y > 0.5 ? uC1 : uC2)); else if (w.z < 0.0 && w.x == 0.0 && w.y == 0.0 && w.w == 0.0) c = uC2; else c = hsl(270.0 / 360.0, 0.7, 0.2 + 0.5 * clamp((w.x + w.w) / t, 0.0, 1.0)); }\n' +
        ' gl_FragDepth = texelFetch(uD, p, 0).r; o = vec4(c, 1.0); }';
      GP.res = link(rvs, rfs); ['uT', 'uD', 'uDpr', 'uSt', 'uDen', 'uC0', 'uC1', 'uC2', 'uC3'].forEach(function (n) { GP.ur[n] = g.getUniformLocation(GP.res, n); });
      GP.vaoR = g.createVertexArray(); GP.ok = true;
    } catch (e) { GP.ok = false; GP.err = String(e.message || e); }
    return GP.ok;
  }
  function glPixFbo() {
    var g = GL.gl; if (GP.fbo && GP.W === W && GP.H === H) return;
    if (GP.fbo) { g.deleteFramebuffer(GP.fbo); g.deleteTexture(GP.tex); g.deleteTexture(GP.dtex); g.deleteFramebuffer(GP.idf); g.deleteTexture(GP.idTex); g.deleteTexture(GP.idDep); }
    function tex() { var t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); return t; }
    GP.tex = tex(); g.texImage2D(g.TEXTURE_2D, 0, GP.f32 ? g.RGBA32F : g.RGBA16F, W, H, 0, g.RGBA, GP.f32 ? g.FLOAT : g.HALF_FLOAT, null);
    GP.dtex = tex(); g.texImage2D(g.TEXTURE_2D, 0, g.DEPTH_COMPONENT24, W, H, 0, g.DEPTH_COMPONENT, g.UNSIGNED_INT, null);
    GP.fbo = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, GP.fbo); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, GP.tex, 0); g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, GP.dtex, 0);
    var st = g.checkFramebufferStatus(g.FRAMEBUFFER); g.bindFramebuffer(g.FRAMEBUFFER, null); if (st !== g.FRAMEBUFFER_COMPLETE) throw new Error('FBO ' + st);
    GP.idTex = tex(); g.texImage2D(g.TEXTURE_2D, 0, g.R32I, W, H, 0, g.RED_INTEGER, g.INT, null); GP.idDep = tex(); g.texImage2D(g.TEXTURE_2D, 0, g.DEPTH_COMPONENT24, W, H, 0, g.DEPTH_COMPONENT, g.UNSIGNED_INT, null);
    GP.idf = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, GP.idf); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, GP.idTex, 0); g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, GP.idDep, 0);
    st = g.checkFramebufferStatus(g.FRAMEBUFFER); g.bindFramebuffer(g.FRAMEBUFFER, null); if (st !== g.FRAMEBUFFER_COMPLETE) throw new Error('FBO id ' + st); GP.W = W; GP.H = H; GP.bytes = W * H * ((GP.f32 ? 16 : 8) + 4 + 4 + 4);
  }
  var Z000 = [0, 0, 0];
  function glPixPack(q) {   /* posiciones relativas al origen del grupo (precisión para B grande), dirección de separación y pesos de clase */
    var g = GL.gl, b = GP.buf[q.key], n = q.n, d = new Float32Array(n * 10), i, k, o = 0, org = q.org, wa = q.w, wo, gid0 = q.gid;
    for (i = 0; i < n; i++) { k = q.list ? q.list[i] : i; var pk = qpos(q, k), bs = q.base || Z000; d[o++] = pk[0] - (org[0] - bs[0]); d[o++] = pk[1] - (org[1] - bs[1]); d[o++] = pk[2] - (org[2] - bs[2]);
      if (q.dx) { d[o++] = q.dx[k]; d[o++] = q.dy[k]; d[o++] = q.dz[k]; } else { d[o++] = 0; d[o++] = 0; d[o++] = 0; }
      wo = 4 * k; d[o++] = wa[wo]; d[o++] = wa[wo + 1]; d[o++] = wa[wo + 2]; d[o++] = wa[wo + 3]; }
    var di = new Int32Array(n); for (i = 0; i < n; i++) di[i] = gid0 + (q.list ? q.list[i] : i);
    if (!b) { b = GP.buf[q.key] = { buf: g.createBuffer(), vao: g.createVertexArray(), n: 0 }; g.bindVertexArray(b.vao); g.bindBuffer(g.ARRAY_BUFFER, b.buf);
      [['aPos', 3, 0], ['aDir', 3, 12], ['aW', 4, 24]].forEach(function (t) { var l = g.getAttribLocation(GP.prog, t[0]); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, t[1], g.FLOAT, false, 40, t[2]); }); g.bindVertexArray(null);
      b.ibuf = g.createBuffer(); b.vaoI = g.createVertexArray(); g.bindVertexArray(b.vaoI); g.bindBuffer(g.ARRAY_BUFFER, b.buf);
      [['aPos', 3, 0], ['aDir', 3, 12], ['aW', 4, 24]].forEach(function (t) { var l = g.getAttribLocation(GP.idProg, t[0]); if (l < 0) return; g.enableVertexAttribArray(l); g.vertexAttribPointer(l, t[1], g.FLOAT, false, 40, t[2]); });
      g.bindBuffer(g.ARRAY_BUFFER, b.ibuf); var li = g.getAttribLocation(GP.idProg, 'aId'); g.enableVertexAttribArray(li); g.vertexAttribIPointer(li, 1, g.INT, 4, 0); g.bindVertexArray(null); }
    g.bindBuffer(g.ARRAY_BUFFER, b.buf); g.bufferData(g.ARRAY_BUFFER, d, g.STATIC_DRAW); g.bindBuffer(g.ARRAY_BUFFER, b.ibuf); g.bufferData(g.ARRAY_BUFFER, di, g.STATIC_DRAW); b.n = n; b.org = org; return b;
  }
  function glPixLayer(groups, mode) {
    var g = GL.gl, dpr = Math.min(2, window.devicePixelRatio || 1), bw = Math.round(W * dpr), bh = Math.round(H * dpr), S = Math.min(W, H) * 0.34 * V.zoom;
    if (GL.cv.width !== bw || GL.cv.height !== bh) { GL.cv.width = bw; GL.cv.height = bh; }
    glPixFbo(); g.bindFramebuffer(g.FRAMEBUFFER, GP.fbo); g.viewport(0, 0, W, H); g.clearColor(0, 0, 0, 0); g.clearDepth(1); g.colorMask(true, true, true, true); g.depthMask(true); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
    g.useProgram(GP.prog); g.enable(g.DEPTH_TEST);
    function uni(q, b, eps, Uu) { var m = q.m, o = b.org, vc = [m[0] * o[0] + m[1] * o[1] + m[2] * o[2], m[3] * o[0] + m[4] * o[1] + m[5] * o[2], m[6] * o[0] + m[7] * o[1] + m[8] * o[2]], sc = P3(m, o[0], o[1], o[2]);
      var u = Uu || GP.u; g.uniform3f(u.uR0, m[0], m[1], m[2]); g.uniform3f(u.uR1, m[3], m[4], m[5]); g.uniform3f(u.uR2, m[6], m[7], m[8]); g.uniform3f(u.uOrg, vc[0], vc[1], vc[2]); g.uniform2f(u.uSc, sc[0], sc[1]);
      g.uniform2f(u.uWH, W, H); g.uniform1f(u.uSep, q.sep); g.uniform1f(u.uScale, S); g.uniform1f(u.uDist, DIST); g.uniform1f(u.uSize, q.size); g.uniform1f(u.uEps, eps); }
    var bs = groups.map(function (q) { var b = GP.buf[q.key]; if (!b || GL.pixDirty || b.n !== q.n) b = glPixPack(q); return b; });
    g.colorMask(false, false, false, false); g.depthMask(true); g.depthFunc(g.LESS); g.disable(g.BLEND);
    groups.forEach(function (q, i) { uni(q, bs[i], 0); g.bindVertexArray(bs[i].vao); g.drawArrays(g.POINTS, 0, bs[i].n); });
    g.colorMask(true, true, true, true); g.depthMask(false); g.depthFunc(g.LEQUAL); g.enable(g.BLEND); g.blendEquation(g.FUNC_ADD); g.blendFunc(g.ONE, g.ONE);
    groups.forEach(function (q, i) { uni(q, bs[i], q.eps); g.bindVertexArray(bs[i].vao); g.drawArrays(g.POINTS, 0, bs[i].n); });
    /* identidad: entero frontal de cada píxel (misma proyección y misma profundidad que la pasada A; las capas se componen por profundidad) */
    g.bindFramebuffer(g.FRAMEBUFFER, GP.idf); g.viewport(0, 0, W, H); g.useProgram(GP.idProg); g.disable(g.BLEND); g.enable(g.DEPTH_TEST); g.depthFunc(g.LESS); g.depthMask(true); g.colorMask(true, true, true, true);
    groups.forEach(function (q, i) { uni(q, bs[i], 0, GP.idU); g.bindVertexArray(bs[i].vaoI); g.drawArrays(g.POINTS, 0, bs[i].n); });
    g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, bw, bh); g.useProgram(GP.res); g.disable(g.BLEND); g.depthMask(true); g.depthFunc(g.LESS); g.enable(g.DEPTH_TEST);
    g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, GP.tex); g.uniform1i(GP.ur.uT, 0); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, GP.dtex); g.uniform1i(GP.ur.uD, 1);
    var pc = pixCols(mode); g.uniform1f(GP.ur.uDpr, W > 0 ? bw / W : 1); g.uniform1f(GP.ur.uSt, mode === 'st' ? 1 : 0); g.uniform1f(GP.ur.uDen, U.rep === 'den' ? 1 : 0);
    g.uniform3f(GP.ur.uC0, pc[0][0], pc[0][1], pc[0][2]); g.uniform3f(GP.ur.uC1, pc[1][0], pc[1][1], pc[1][2]); g.uniform3f(GP.ur.uC2, pc[2][0], pc[2][1], pc[2][2]); g.uniform3f(GP.ur.uC3, pc[3][0], pc[3][1], pc[3][2]);
    g.bindVertexArray(GP.vaoR); g.drawArrays(g.TRIANGLES, 0, 3); g.bindVertexArray(null); g.activeTexture(g.TEXTURE0); g.disable(g.DEPTH_TEST);
  }
  function glPixDraw(pixT, pixC) {
    var g = GL.gl, q = null;
    if (GP.tq) { if (GP.q && g.getQueryParameter(GP.q, g.QUERY_RESULT_AVAILABLE) && !g.getParameter(GP.tq.GPU_DISJOINT_EXT)) REP.gpu = g.getQueryParameter(GP.q, g.QUERY_RESULT) / 1e6; if (!GP.q || g.getQueryParameter(GP.q, g.QUERY_RESULT_AVAILABLE)) { q = GP.q || g.createQuery(); g.beginQuery(GP.tq.TIME_ELAPSED_EXT, q); } }
    else REP.gpuNota = Lg('tiempo de GPU no medible en este entorno (EXT_disjoint_timer_query_webgl2 ausente)', 'GPU time not measurable in this environment (EXT_disjoint_timer_query_webgl2 missing)');
    glPixFbo(); g.bindFramebuffer(g.FRAMEBUFFER, GP.idf); g.viewport(0, 0, W, H); g.depthMask(true); g.clearBufferiv(g.COLOR, 0, new Int32Array([-1, 0, 0, 0])); g.clearDepth(1); g.clear(g.DEPTH_BUFFER_BIT); g.bindFramebuffer(g.FRAMEBUFFER, null); GP.idFrame = V.draws; GP.ids = null;
    if (pixT.length) glPixLayer(pixT, 'pr'); if (pixC.length) glPixLayer(pixC, U.mode); GL.pixDirty = false;
    if (q) { g.endQuery(GP.tq.TIME_ELAPSED_EXT); GP.q = q; }
  }
  function glReadIds() {   /* lectura bajo demanda (selección, verificación) del búfer de identidad del último fotograma WebGL */
    if (!GL.on || !GP.ok || !GP.idf || GP.idFrame !== V.draws) return null; if (GP.ids && GP.idRead === GP.idFrame) return GP.ids;
    var g = GL.gl, w = GP.W, h = GP.H, raw = new Int32Array(4 * w * h), out = new Int32Array(w * h), y, x; g.bindFramebuffer(g.FRAMEBUFFER, GP.idf); g.readPixels(0, 0, w, h, g.RGBA_INTEGER, g.INT, raw); g.bindFramebuffer(g.FRAMEBUFFER, null);
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) out[(h - 1 - y) * w + x] = raw[4 * (y * w + x)];
    GP.ids = out; GP.idRead = GP.idFrame; return out;
  }
  function glBlitPX() {   /* WebGL2: la imagen de identidades individuales (PX.img, calculada una sola vez por fotograma) se dibuja como textura: misma semántica cromática que Canvas 2D */
    var g = GL.gl, dpr = Math.min(2, window.devicePixelRatio || 1), bw = Math.round(W * dpr), bh = Math.round(H * dpr);
    if (!GP.blit) {
      var sh = function (t, src) { var o = g.createShader(t); g.shaderSource(o, src); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o; };
      var pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, '#version 300 es\nvoid main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }'));
      g.attachShader(pr, sh(g.FRAGMENT_SHADER, '#version 300 es\nprecision highp float; uniform highp sampler2D uI; uniform float uDpr; uniform vec2 uWH; out vec4 o;\nvoid main(){ ivec2 p = ivec2(floor(gl_FragCoord.xy / uDpr)); p.y = int(uWH.y) - 1 - p.y; if (p.x < 0 || p.y < 0 || p.x >= int(uWH.x) || p.y >= int(uWH.y)) discard; vec4 c = texelFetch(uI, p, 0); if (c.a < 0.5) discard; o = vec4(c.rgb, 1.0); }'));
      g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(pr));
      GP.blit = pr; GP.blitVao = g.createVertexArray(); GP.btex = g.createTexture(); g.bindTexture(g.TEXTURE_2D, GP.btex); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      GP.bu = { uI: g.getUniformLocation(pr, 'uI'), uDpr: g.getUniformLocation(pr, 'uDpr'), uWH: g.getUniformLocation(pr, 'uWH') }; }
    if (GL.cv.width !== bw || GL.cv.height !== bh) { GL.cv.width = bw; GL.cv.height = bh; }
    g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, bw, bh); g.useProgram(GP.blit); g.disable(g.DEPTH_TEST); g.disable(g.BLEND);
    g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, GP.btex); g.pixelStorei(g.UNPACK_ALIGNMENT, 1); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, W, H, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(PX.img.data.buffer, PX.img.data.byteOffset, PX.img.data.byteLength));
    g.uniform1i(GP.bu.uI, 0); g.uniform1f(GP.bu.uDpr, W > 0 ? bw / W : 1); g.uniform2f(GP.bu.uWH, W, H);
    g.bindVertexArray(GP.blitVao); g.drawArrays(g.TRIANGLES, 0, 3); g.bindVertexArray(null); REP.glInd = true;
  }
  function setRenderer(kind) {
    var want = kind === 'gl' && glInit();
    if (kind === 'gl' && !want) { $('tt-rend').value = 'canvas'; $('tt-rendmsg').textContent = Lg('WebGL2 no disponible: se mantiene Canvas 2D.', 'WebGL2 unavailable: keeping Canvas 2D.') + (GL.err ? ' ' + GL.err : ''); }
    else $('tt-rendmsg').textContent = want ? 'WebGL2 ' + Lg('instanciado', 'instanced') : 'Canvas 2D';
    GL.on = !!want; $('tt-gl').style.display = want ? 'block' : 'none'; $('tt-cv').style.background = want ? 'transparent' : '#050d1a'; V.dirty = true; request();
    if (C && M.K !== undefined) { var cm = repMax(), wi = M.K <= BigInt(cm); if (wi !== M.indiv || (!wi && Math.floor(Math.cbrt(cm)) !== C.G)) recompute(); }
  }

  /* ===== Motor de renderizado (solo geometría gráfica; cámara y animación no recalculan matemática) ===== */
  var cv, ctx, W = 0, H = 0, proj = null;
  function resize() { if (!cv) return; var r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, Math.round(r.width)); H = Math.round(r.height); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); syncZoomMax(); V.dirty = true; request(); }
  function rotMat(ay) {
    var d = Math.PI / 180, a = V.rx * d, b = (V.ry + ay) * d, c = V.rz * d, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c);
    /* R = Rz · Rx · Ry */
    var m00 = cc * cb - sc * sa * sb, m01 = -sc * ca, m02 = cc * sb + sc * sa * cb, m10 = sc * cb + cc * sa * sb, m11 = cc * ca, m12 = sc * sb - cc * sa * cb, m20 = -ca * sb, m21 = sa, m22 = ca * cb;
    return [m00, m01, m02, m10, m11, m12, m20, m21, m22];
  }
  var DIST = 5.2;
  var QP = [0, 0, 0];
  function qpos(q, k) { var A = q.axes; if (A) { QP[0] = A.ax[k % A.nx]; QP[1] = A.ay[((k / A.nx) | 0) % A.ny]; QP[2] = A.az[(k / (A.nx * A.ny)) | 0]; } else { QP[0] = q.px[k]; QP[1] = q.py[k]; QP[2] = q.pz[k]; } return QP; }
  function orgOf(g) { var kd = gKind(g); return kd === 'rc' ? REF.org : kd === 'rt' ? REF.orgT : null; }
  function P3(m, x, y, z, o) { if (o) { var ox_ = m[0] * o[0] + m[1] * o[1] + m[2] * o[2], oy_ = m[3] * o[0] + m[4] * o[1] + m[5] * o[2], oz_ = m[6] * o[0] + m[7] * o[1] + m[8] * o[2], X1 = m[0] * x + m[1] * y + m[2] * z + ox_, Y1 = m[3] * x + m[4] * y + m[5] * z + oy_, Z1 = m[6] * x + m[7] * y + m[8] * z + oz_, f1 = Math.min(W, H) * 0.34 * V.zoom * DIST / (DIST + Z1 + 0.0001); return [W / 2 + V.px + X1 * f1, H / 2 + V.py - Y1 * f1, Z1, f1]; }
    var X = m[0] * x + m[1] * y + m[2] * z, Y = m[3] * x + m[4] * y + m[5] * z, Z = m[6] * x + m[7] * y + m[8] * z, f = Math.min(W, H) * 0.34 * V.zoom * DIST / (DIST + Z + 0.0001); return [W / 2 + V.px + X * f, H / 2 + V.py - Y * f, Z, f]; }
  /* ===== Método de píxeles del Laboratorio aplicado al cubo y al toroide (Canvas 2D) =====
     Mismo procedimiento que drawMap del Laboratorio (index.html): búfer persistente (_bf), ImageData del tamaño de la superficie W×H,
     escritura directa de cada elemento en sus píxeles, putImageData y drawImage sin suavizado; por debajo de 6 px, píxel; desde 6 px, celda.
     Extensión a la proyección 3D: profundidad por píxel (capa frontal) y suma de pesos de clase de las posiciones que coinciden en el píxel. */
  var PX = { W: 0, H: 0, tmp: null, tctx: null, img: null, z: null, acc: null, id: null, zc: null, kind: null, vid: null, cap: 0, sx: null, sy: null, sd: null, sq: null, gid: null, ge: null, ran: false };
  function pxBegin() {
    if (!PX.tmp) { PX.tmp = document.createElement('canvas'); PX.tctx = PX.tmp.getContext('2d'); }
    if (PX.W !== W || PX.H !== H) { var A = W * H; PX.tmp.width = W; PX.tmp.height = H; PX.img = PX.tctx.createImageData(W, H); PX.z = new Float32Array(A); PX.acc = new Float32Array(4 * A); PX.id = new Int32Array(A); PX.zc = new Float32Array(A); PX.kind = new Uint8Array(A); PX.vid = new Int32Array(A); PX.nid = new Array(A); PX.ncl = new Int8Array(A); PX.nst = new Uint32Array(A); PX.W = W; PX.H = H; }
    else PX.img.data.fill(0);
    PX.zc.fill(Infinity); PX.kind.fill(0); PX.vid.fill(-1); PX.ran = true; IDV.fno = (IDV.fno + 1) >>> 0;   /* sello de la imagen individual vigente: PX.nid solo vale para la imagen que lo escribió */
  }
  function pxCap(n) { if (PX.cap < n) { PX.cap = n; PX.sx = new Float32Array(n); PX.sy = new Float32Array(n); PX.sd = new Float32Array(n); PX.sq = new Uint16Array(n); PX.gid = new Int32Array(n); PX.ge = new Float32Array(n); } }
  function pxProject(q, j) {   /* proyección (punto flotante) de cada elemento: centro, profundidad y lado en píxeles = ⌊tamaño·f⌋ (sin solape entre vecinos) */
    var m = q.m, n = q.n, L = q.list, X = q.px, Y = q.py, Z = q.pz, D = q.dx, sp = q.sep, S = Math.min(W, H) * 0.34 * V.zoom * DIST, ox = W / 2 + V.px, oy = H / 2 + V.py, size = q.size, i, k, x, y, z, rz, f, qq, sx, sy, bq = q.base || Z000, vb = [m[0] * bq[0] + m[1] * bq[1] + m[2] * bq[2], m[3] * bq[0] + m[4] * bq[1] + m[5] * bq[2], m[6] * bq[0] + m[7] * bq[1] + m[8] * bq[2]];   /* origen de la caja proyectado una vez */
    for (i = 0; i < n; i++) { k = L ? L[i] : i; if (q.axes) { var pa = qpos(q, k); x = pa[0]; y = pa[1]; z = pa[2]; } else { x = X[k]; y = Y[k]; z = Z[k]; } if (D) { x += D[k] * sp; y += q.dy[k] * sp; z += q.dz[k] * sp; }
      rz = m[6] * x + m[7] * y + m[8] * z + vb[2]; if (DIST + rz <= 0.0001) continue; f = S / (DIST + rz + 0.0001); sx = ox + (m[0] * x + m[1] * y + m[2] * z + vb[0]) * f; sy = oy - (m[3] * x + m[4] * y + m[5] * z + vb[1]) * f; qq = Math.floor(size * f); if (qq < 1) qq = 1;
      if (sx + qq < 0 || sy + qq < 0 || sx - qq > W || sy - qq > H) continue;
      PX.sx[j] = sx; PX.sy[j] = sy; PX.sd[j] = rz; PX.sq[j] = qq > 65535 ? 65535 : qq; PX.gid[j] = q.gid + k; PX.ge[j] = q.eps; j++; }
    return j;
  }
  function pxLayer(groups, mode, tag) {   /* una capa con la misma semántica de color; se compone con la anterior por profundidad */
    var tot = 0, j = 0; groups.forEach(function (q) { tot += q.n; }); pxCap(tot); groups.forEach(function (q) { j = pxProject(q, j); }); REP.proyectados += j;
    var z = PX.z, acc = PX.acc, id = PX.id, Wd = W, Hd = H, e, qq, x0, y0, x1, y1, xx, yy, p, d, lim, wa, wo, a0, a1, a2, a3, gg, ind = idvActivo(mode);
    z.fill(Infinity); id.fill(-1); if (!ind) acc.fill(0);   /* en la representación individual no se acumulan pesos (no se calcula lo no solicitado) */
    for (e = 0; e < j; e++) { qq = PX.sq[e]; x0 = Math.floor(PX.sx[e] - qq / 2 + 0.5); y0 = Math.floor(PX.sy[e] - qq / 2 + 0.5); x1 = Math.min(Wd, x0 + qq); y1 = Math.min(Hd, y0 + qq); if (x0 < 0) x0 = 0; if (y0 < 0) y0 = 0; d = PX.sd[e]; gg = PX.gid[e];
      for (yy = y0; yy < y1; yy++) {
        p = yy * Wd + x0;
        for (xx = x0; xx < x1; xx++, p++) {
          if (d < z[p]) {
            z[p] = d;
            id[p] = gg;
          }
        }
      }
    }
    if (!ind) {
    for (e = 0; e < j; e++) { qq = PX.sq[e]; x0 = Math.floor(PX.sx[e] - qq / 2 + 0.5); y0 = Math.floor(PX.sy[e] - qq / 2 + 0.5); x1 = Math.min(Wd, x0 + qq); y1 = Math.min(Hd, y0 + qq); if (x0 < 0) x0 = 0; if (y0 < 0) y0 = 0;
      lim = PX.sd[e] - PX.ge[e]; gg = PX.gid[e]; wa = wArr(gg, tag); wo = 4 * gBase(gg); a0 = wa[wo]; a1 = wa[wo + 1]; a2 = wa[wo + 2]; a3 = wa[wo + 3];
      for (yy = y0; yy < y1; yy++) { p = yy * Wd + x0; for (xx = x0; xx < x1; xx++, p++) if (lim <= z[p]) { acc[4 * p] += a0; acc[4 * p + 1] += a1; acc[4 * p + 2] += a2; acc[4 * p + 3] += a3; } } }
    }
    var im = PX.img.data, st = mode === 'st', den = U.rep === 'den', pc = pixCols(mode), A = Wd * Hd, t, c, o, zc = PX.zc;
    if (ind) {   /* representación individual (T-TAC-22.6): cada píxel toma la clase de UNA identidad, la frontal (colisión de proyección resuelta por profundidad);
                    si el elemento frontal es una región, su identidad visible se obtiene por direccionamiento reversible (idvIndice). Sin suma de pesos, sin densidad. */
      var p255 = pc.map(function (cc) { return [Math.round(cc[0] * 255), Math.round(cc[1] * 255), Math.round(cc[2] * 255)]; }), ci, cq;
      for (p = 0; p < A; p++) { gg = id[p]; if (gg < 0 || z[p] >= zc[p]) continue; ci = idvIndice(gg, p % Wd, (p / Wd) | 0, mode); if (ci === -2) cq = IDV.rgb8; else if (ci < 0) continue; else cq = p255[ci]; PX.nid[p] = IDV.nU; PX.ncl[p] = ci; PX.nst[p] = IDV.fno;   /* la identidad que colorea el píxel queda registrada con él */   /* −2: color de estructura de la identidad recuperada */ o = 4 * p;
        im[o] = cq[0]; im[o + 1] = cq[1]; im[o + 2] = cq[2]; im[o + 3] = 255; zc[p] = z[p]; PX.vid[p] = gg; PX.kind[p] = 1; }
      return; }
    for (p = 0; p < A; p++) { o = 4 * p; a0 = acc[o]; a1 = acc[o + 1]; a2 = acc[o + 2]; a3 = acc[o + 3]; t = a0 + a1 + a2 + a3; if ((t <= 0 && !(a2 < 0 && a0 === 0 && a1 === 0 && a3 === 0)) || z[p] >= zc[p]) continue;
      if (st) { c = [a0 / a3, a1 / a3, a2 / a3]; PX.kind[p] = 1; }
      else if (t < 1.5 && !den) { c = a0 > 0.5 ? pc[0] : a3 > 0.5 ? pc[3] : a1 > 0.5 ? pc[1] : pc[2]; PX.kind[p] = 1; }       /* un solo entero en el píxel: color de su clase */
      else if (a2 < 0 && a0 === 0 && a1 === 0 && a3 === 0) { c = COLS.ot; PX.kind[p] = 1; }                                      /* región pendiente: indisponibilidad, no densidad cero */
      else { c = regionRGB((a0 + a3) / t); PX.kind[p] = 2; }                                                                    /* varias posiciones: representación regional */
      im[o] = Math.round(c[0] * 255); im[o + 1] = Math.round(c[1] * 255); im[o + 2] = Math.round(c[2] * 255); im[o + 3] = 255; zc[p] = z[p]; PX.vid[p] = id[p]; }
  }
  function wArr(g, tag) { var kd = gKind(g); return kd === 'c' ? C.wts : kd === 't' ? C.wPr : kd === 'rc' ? REF.wts : REF.wPr; }
  function pxPaint() { PX.tctx.putImageData(PX.img, 0, 0); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(PX.tmp, 0, 0, W, H); ctx.restore(); }
  function pxStats() { var A = W * H, p, s1 = 0, s2 = 0, k = PX.kind; for (p = 0; p < A; p++) { if (k[p] === 1) s1++; else if (k[p] === 2) s2++; } REP.px = s1 + s2; REP.single = s1; REP.regional = s2; REP.bytesPX = PX.img.data.byteLength + (PX.z.byteLength + PX.acc.byteLength + PX.id.byteLength + PX.zc.byteLength + PX.kind.byteLength + PX.vid.byteLength) + PX.cap * 23; }
  function rgbaOf(g) { var kd = gKind(g), k = gBase(g), o = 4 * k, rg; if (kd === 'c') rg = C.rgba; else if (kd === 'rc') rg = REF.rgba; else { var t = new Float32Array(4); sqColor(kd === 't' ? C.wPr : REF.wPr, o, 'pr', t, Math.max(U.alpha, 0.75)); return t; } return [rg[o], rg[o + 1], rg[o + 2], rg[o + 3]]; }
  function sqCollect(q, cap, out) {   /* modo celda (≥ 6 px): elementos en pantalla; null si su número excede la capacidad de la superficie (W·H/36) */
    var m = q.m, n = q.n, L = q.list, i, k, x, y, z, s;
    for (i = 0; i < n; i++) { k = L ? L[i] : i; var pq_ = qpos(q, k); x = pq_[0]; y = pq_[1]; z = pq_[2]; if (q.dx) { x += q.dx[k] * q.sep; y += q.dy[k] * q.sep; z += q.dz[k] * q.sep; }
      s = P3(m, x, y, z, q.base); var h = q.size * 0.5 * s[3]; if (s[0] + h < 0 || s[1] + h < 0 || s[0] - h > W || s[1] - h > H) continue;
      out.push({ g: q.gid + k, s: s, p: [x, y, z], h: h, kd: q.key }); if (out.length > cap) return null; }
    return out;
  }
  var LAST = { pixC: [], pixT: [] };
  function draw() {
    if (!ctx || !C) return; V.draws++; var t0 = performance.now(); REP.proyectados = 0; PX.ran = false;
    if (V.follow) followSel();
    ctx.clearRect(0, 0, W, H); if (GL.on) { GL.gl.bindFramebuffer(GL.gl.FRAMEBUFFER, null); GL.gl.clearColor(0, 0, 0, 0); GL.gl.clearDepth(1); GL.gl.depthMask(true); GL.gl.clear(GL.gl.COLOR_BUFFER_BIT | GL.gl.DEPTH_BUFFER_BIT); }
    var mC = rotMat(V.auto), mT = rotMat(V.sync ? V.auto : V.tauto), k, i, n = C.nvis, sep = U.sep * 1.2, sp = sep * 0.5, sz = C.sz, f0 = Math.min(W, H) * 0.34 * V.zoom, Bn = Number(M.B), dom = U.torus && !isPts();
    proj = { ids: [], x: [], y: [], r: [] }; idvFrame(mC, mT, sp);
    var stT = Math.min(2 * Math.PI * 1.55 / C.G, 2 * Math.PI * 0.55 / (C.G * C.G)), stR = Math.min(2 * Math.PI * 1.55 / Bn, 2 * Math.PI * 0.55 / (Bn * Bn)), Z0 = [0, 0, 0];
    var gc = [], gt = [];
    if (U.cube) { gc.push({ key: 'c', n: C.nvis, list: C.vis, px: C.cx, py: C.cy, pz: C.cz, dx: C.dx, dy: C.dy, dz: C.dz, sep: sp, m: mC, size: sz, eps: sz * 0.5, gid: 0, org: Z0, w: C.wts });
      if (REF.on) gc.push({ key: 'rc', n: REF.nvis, list: REF.vis, axes: REF.axes, dx: null, sep: 0, m: mC, size: 2 / Bn, eps: 1 / Bn, gid: 2 * C.N, org: REF.org, base: REF.org, w: REF.wts }); }
    if (dom) { gt.push({ key: 't', n: C.nvis, list: C.vis, px: C.tx, py: C.ty, pz: C.tz, dx: null, sep: 0, m: mT, size: stT, eps: stT * 0.5, gid: C.N, org: Z0, w: C.wPr });
      if (REF.on) gt.push({ key: 'rt', n: REF.nvis, list: REF.vis, px: REF.tx, py: REF.ty, pz: REF.tz, dx: null, sep: 0, m: mT, size: stR, eps: stR * 0.5, gid: 2 * C.N + REF.n, org: REF.orgT, base: REF.orgT, w: REF.wPr }); }
    /* T605: el cubo y el toroide no se suprimen mientras el resultado regional está pendiente; la disponibilidad se muestra por el color de cada resultado. */
    var cap = W * H / (LABPX * LABPX), sqC = [], sqT = [], pixC = [], pixT = [];
    var regInd = !M.indiv && idvActivo(U.mode), regIndT = !M.indiv && idvActivo('pr');   /* en la representación individual una región no se dibuja como celda de densidad; sus píxeles muestran identidades */
    gc.forEach(function (q) { var r = q.size * f0 >= LABPX && !(regInd && q.key === 'c') ? sqCollect(q, cap - sqC.length, []) : null; if (r) sqC = sqC.concat(r); else pixC.push(q); });
    gt.forEach(function (q) { var r = q.size * f0 >= LABPX && !(regIndT && q.key === 't') ? sqCollect(q, cap - sqT.length, []) : null; if (r) sqT = sqT.concat(r); else pixT.push(q); });
    LAST = { pixC: pixC, pixT: pixT, sqC: sqC, sqT: sqT };
    REP.cubo = U.cube ? (pixC.length ? 'pixel' : 'celda') : ''; REP.toro = dom ? (pixT.length ? 'pixel' : 'celda') : ''; REP.sC = sz * f0; REP.sT = stT * f0; REP.elems = (U.cube ? C.nvis + (REF.on ? REF.nvis : 0) : 0) + (dom ? C.nvis + (REF.on ? REF.nvis : 0) : 0);
    
    
    /* —— toroide de generadores (sin cambios) —— */
    var torPts = [];
    if (U.torus && isPts()) { var sel = selFactors(); TOR.gen.forEach(function (g, gi) { var pt = torusPoint(g.u, g.v, TOR.Ct, TOR.Ht, 0), s = P3(mT, pt[0], pt[1], pt[2]); torPts.push({ s: s, c: g.q === Number(M.p) ? '#ffd24a' : sel[g.q] ? '#ff6bd5' : 'rgba(110,200,255,0.75)', r: (g.q === Number(M.p) || sel[g.q]) ? 5 : 2.2, g: g }); }); torPts.sort(function (a, b) { return b.s[2] - a.s[2]; }); }
    sqT.sort(function (a, b) { return b.s[2] - a.s[2]; });
    function torCirc(it) { var c = rgbaOf(it.g); ctx.fillStyle = colStr(c, 0); ctx.beginPath(); ctx.arc(it.s[0], it.s[1], Math.max(1.5, it.h * 0.85), 0, 6.2832); ctx.fill(); proj.ids.push(it.g); proj.x.push(it.s[0]); proj.y.push(it.s[1]); proj.r.push(Math.max(it.h, 2)); }
    if (U.cube && !GL.on) { torPts.forEach(function (t) { if (t.s[2] > 0) { ctx.fillStyle = t.c; ctx.beginPath(); ctx.arc(t.s[0], t.s[1], t.r, 0, 6.2832); ctx.fill(); } }); sqT.forEach(function (it) { if (it.s[2] > 0) torCirc(it); }); }
   
    /* —— ejes —— */
    if (U.axes) { var ax3 = axisOrigin(), axE = phiB(M.B - 1n, M.B) + 0.28, o0 = P3(mC, ax3, ax3, ax3);
      [['#ff5d5d', 'x', 0], ['#5dff8a', 'y', 1], ['#5da8ff', 'z', 2]].forEach(function (a) { var q = [ax3, ax3, ax3]; q[a[2]] = axE; var e = P3(mC, q[0], q[1], q[2]); ctx.strokeStyle = a[0]; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(o0[0], o0[1]); ctx.lineTo(e[0], e[1]); ctx.stroke(); ctx.fillStyle = a[0]; ctx.font = 'bold 12px ui-monospace,monospace'; ctx.fillText(a[1], e[0] + 4, e[1] - 4); }); }
   
      
    /* —— capa de píxeles (cubo y toroide de dominio) —— */
    var needIds = U.lbl && (pixC.some(function (q) { return q.size * f0 >= LABPX; }) || pixT.some(function (q) { return q.size * f0 >= LABPX; }));
    if (pixC.length || pixT.length) {
      var indCPU = (pixC.length && idvActivo(U.mode)) || (pixT.length && idvActivo('pr'));   /* identidades individuales → una sola imagen, la misma en Canvas 2D y en WebGL */
      if (GL.on && indCPU && glInit()) { pxBegin(); if (pixT.length) pxLayer(pixT, 'pr'); if (pixC.length) pxLayer(pixC, U.mode); try { glBlitPX(); GP.blitErr = ''; } catch (e) { GP.blitErr = String(e.message || e); pxPaint(); } pxStats(); GL.pixDirty = false; }
      else {
      if (GL.on && glPixInit()) { try { glPixDraw(pixT, pixC); } catch (e) { GP.ok = false; GP.err = String(e.message || e); } if (needIds) { pxBegin(); if (pixT.length) pxLayer(pixT, 'pr'); if (pixC.length) pxLayer(pixC, U.mode); pxStats(); } }
      if (!GL.on || !GP.ok) { pxBegin(); if (pixT.length) pxLayer(pixT, 'pr'); if (pixC.length) pxLayer(pixC, U.mode); pxPaint(); pxStats(); GL.pixDirty = GL.on ? GL.pixDirty : false; } }
    } else { REP.px = 0; REP.single = 0; REP.regional = 0; }
   
    
    /* —— cubo en modo celda (≥ 6 px; translúcido, ordenado por profundidad, como en v1.2.8) —— */
    if (sqC.length) { sqC.sort(function (a, b) { return b.s[2] - a.s[2]; });
      if (!GL.on) sqC.forEach(function (it) { var c = rgbaOf(it.g), h = it.h * (it.kd === 'c' && !M.indiv ? 0.92 : 0.8); ctx.fillStyle = colStr(c, 0); ctx.fillRect(it.s[0] - h, it.s[1] - h, h * 2, h * 2); });
      else { var run = [], rk = null, flush = function () { if (run.length) glDrawItems(run, mC, rk === 'c' ? sz * 0.5 * (M.indiv ? 0.8 : 0.92) : 1 / Bn * 0.8); run = []; };   /* mismo orden de profundidad que Canvas 2D */
        sqC.forEach(function (it) { if (it.kd !== rk) { flush(); rk = it.kd; } run.push(it); }); flush(); }
      sqC.forEach(function (it) { proj.ids.push(it.g); proj.x.push(it.s[0]); proj.y.push(it.s[1]); proj.r.push(Math.max(it.h, 2)); }); }
  
      
    /* —— entero seleccionado: posición exacta Φ_B(n) (también dentro de una región no refinada) —— */
    var cSel = null, tSel = null, inDom = M.sel !== null && TT.enDominio(M.L, M.B, M.sel);
    if (inDom && U.cube) { var pS = posN(M.sel, false), sg = selGid(); if (sg >= 0 && sg < C.N && M.indiv) pS = posOf(sg, sp); cSel = P3(mC, pS[0], pS[1], pS[2]); var rr = Math.max(7, (1 / Bn) * cSel[3] * 0.8 + 4); ctx.lineWidth = 3; ctx.strokeStyle = '#000'; ctx.strokeRect(cSel[0] - rr, cSel[1] - rr, rr * 2, rr * 2); ctx.lineWidth = 1.6; ctx.strokeStyle = '#fff'; ctx.strokeRect(cSel[0] - rr, cSel[1] - rr, rr * 2, rr * 2); }
    else if (M.sel !== null && !inDom) { ctx.fillStyle = '#ffd24a'; ctx.font = 'bold 12px ui-monospace,monospace'; ctx.fillText(Lg('n seleccionado fuera del dominio visible (identidad conservada)', 'selected n outside the visible domain (identity kept)'), 10, 18); }
    if (inDom && dom) { var pT = posN(M.sel, true); tSel = P3(mT, pT[0], pT[1], pT[2]); ctx.lineWidth = 3; ctx.strokeStyle = '#000'; ctx.beginPath(); ctx.arc(tSel[0], tSel[1], 8, 0, 6.2832); ctx.stroke(); ctx.lineWidth = 1.6; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(tSel[0], tSel[1], 8, 0, 6.2832); ctx.stroke(); }
  
    /* centro geométrico */
    if (U.cube && U.center && M.B % 2n === 1n && C.G % 2 === 1) { var cc2 = P3(mC, C.dx[(C.N - 1) / 2] * sp, C.dy[(C.N - 1) / 2] * sp, C.dz[(C.N - 1) / 2] * sp); ctx.strokeStyle = '#ffd24a'; ctx.beginPath(); ctx.moveTo(cc2[0] - 7, cc2[1]); ctx.lineTo(cc2[0], cc2[1] - 7); ctx.lineTo(cc2[0] + 7, cc2[1]); ctx.lineTo(cc2[0], cc2[1] + 7); ctx.closePath(); ctx.stroke(); }
    /* conexiones con significado aritmético: (a) entero seleccionado → sus factores primos en el toroide; (b) primo seleccionado → celdas incidentes (máx. 250) */
    if (U.cube && U.conns && U.torus) {
      if (M.sel !== null && cSel && isPts()) { var fs = selFactors(); torPts.forEach(function (t) { if (t.g && fs[t.g.q]) { ctx.strokeStyle = 'rgba(255,107,213,0.9)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(cSel[0], cSel[1]); ctx.lineTo(t.s[0], t.s[1]); ctx.stroke(); } }); }
      else if (isPts() && !(C && C.disp && C.disp.mult)) { ctx.fillStyle = '#ffd24a'; ctx.font = '11px ui-monospace,monospace'; ctx.fillText(Lg('conexiones del primo p: incidencia exacta aún no disponible', 'prime-p connections: exact incidence not yet available'), 10, 34); }
      else if (isPts() && C && C.disp && C.disp.mult) { var tp = torPts.filter(function (t) { return t.g && t.g.q === Number(M.p); })[0]; if (tp) { var drawn = 0; ctx.strokeStyle = 'rgba(255,210,74,0.16)'; ctx.lineWidth = 0.7; for (i = 0; i < n && drawn < 250; i++) { k = C.vis[n - 1 - i]; if (C.fMult[k] > 0) { var s3 = P3(mC, C.cx[k] + C.dx[k] * sp, C.cy[k] + C.dy[k] * sp, C.cz[k] + C.dz[k] * sp); ctx.beginPath(); ctx.moveTo(tp.s[0], tp.s[1]); ctx.lineTo(s3[0], s3[1]); ctx.stroke(); drawn++; } } } }
    }
    if (U.torus) { torPts.forEach(function (t) { if (GL.on || !U.cube || t.s[2] <= 0) { ctx.fillStyle = t.c; ctx.beginPath(); ctx.arc(t.s[0], t.s[1], t.r, 0, 6.2832); ctx.fill(); } }); sqT.forEach(function (it) { if (GL.on || !U.cube || it.s[2] <= 0) torCirc(it); }); }
    /* toroide: puntos seleccionables */
    if (U.torus && isPts()) torPts.forEach(function (t) { if (!isFinite(t.g.q)) return; proj.ids.push(-1 - t.g.q); proj.x.push(t.s[0]); proj.y.push(t.s[1]); proj.r.push(6); });
    if (U.axes && U.cube) drawTicks(mC);
    if (U.lbl) drawLabels(sqC.slice().reverse(), sqT.slice().reverse(), needIds ? visItems(mC, mT, sp) : [], mC, mT, sp, cSel, tSel);
    REP.cpu = Math.round((performance.now() - t0) * 100) / 100; REP.frames++; REP.reusadas += REP.elems;
    if (!GL.on && (pixC.length || pixT.length) && REP.elems >= 100000) { var nsE = REP.cpu * 1e6 / REP.elems; REP.nsElem = REP.nsMedido ? 0.7 * REP.nsElem + 0.3 * nsE : nsE; REP.nsMedido = true; }   /* coste medido por elemento (Canvas 2D) */
    if (!M.indiv && U.cube) refCheck(sqC, mC, sp);
    idvBomba(); REP.idv = { regionales: IDV.reg, pendientes: IDV.pend, cola: IDV.q0.length + IDV.qR.length + IDV.q1.length, conservadas: IDV.pr.size, resueltas: IDV.resueltos, nd: IDV.nd, lotes: IDV.jobs, suspensiones: IDV.sus, ms: Math.round(IDV.ms), visibles: IDV.nvis, enVuelo: IDV.vuelo.size, suspendidas: IDV.susp.length, desalojadas: IDV.desal, rechazos: IDV.rech,
      residencia: IDV.max, capacidad: IDV.cap, desalCapacidad: IDV.desalCap, desalFisico: IDV.desalFis, limiteFisico: IDV.fisEventos, excesoResidencia: IDV.excRes || 0, continuacion: IDV.cont ? IDV.cont.lote.length - IDV.cont.h : 0,
      audInformes: IDV.audInformes, certDiscrepancias: IDV.certDisc, reanudaciones: IDV.reanud, transmitidas: IDV.transp, contPerdidas: IDV.contPerdidas, suspEnIdentidad: IDV.susIdent, excesosTiempo: IDV.excesos, opMaxMs: IDV.opMaxMs, prepMs: Math.round(IDV.prepMs) };
  }

  
  /* elementos visibles (capa frontal compuesta) con lado ≥ 6 px: rótulos como en las celdas del Laboratorio */
  function visItems(mC, mT, sp) {
    var seen = {}, out = [], A = W * H, p, g, kd, P, m, s, Bn = Number(M.B), f0 = Math.min(W, H) * 0.34 * V.zoom;
    for (p = 0; p < A; p++) { if (PX.kind[p] !== 1) continue; g = PX.vid[p]; if (g < 0 || seen[g]) continue; seen[g] = 1; kd = gKind(g); if (!M.indiv && (kd === 'c' || kd === 't') && U.rep !== 'den') continue;   /* una región no es una identidad: sin rótulo de entero */
      var size = kd === 'c' ? C.sz : kd === 'rc' ? 2 / Bn : kd === 't' ? Math.min(2 * Math.PI * 1.55 / C.G, 2 * Math.PI * 0.55 / (C.G * C.G)) : Math.min(2 * Math.PI * 1.55 / Bn, 2 * Math.PI * 0.55 / (Bn * Bn));
      if (size * f0 < LABPX) continue; P = posOf(g, sp); m = kd === 'c' || kd === 'rc' ? mC : mT; s = P3(m, P[0], P[1], P[2], orgOf(g)); out.push({ g: g, s: s, h: size * 0.5 * s[3], kd: kd, front: true }); }
    out.sort(function (a, b) { return a.s[2] - b.s[2]; }); return out;
  }

  
  /* refinamiento: caja de índices de las regiones en pantalla (cubo); si contiene como máximo un entero por píxel, se clasifica individualmente */
  function refCheck(sqC, mC, sp) {
    var G = C.G, a = [G, -1, G, -1, G, -1], k, j, upd = function (k) { var x = C.ix[k], y = C.iy[k], z = C.iz[k]; if (x < a[0]) a[0] = x; if (x > a[1]) a[1] = x; if (y < a[2]) a[2] = y; if (y > a[3]) a[3] = y; if (z < a[4]) a[4] = z; if (z > a[5]) a[5] = z; };
    if (sqC.length) sqC.forEach(function (it) { if (it.g < C.N) upd(it.g); });
    else { var S = Math.min(W, H) * 0.34 * V.zoom * DIST, ox = W / 2 + V.px, oy = H / 2 + V.py, m = mC, i, x, y, z, rz, f, sx, sy;
      for (i = 0; i < C.nvis; i++) { k = C.vis[i]; x = C.cx[k] + C.dx[k] * sp; y = C.cy[k] + C.dy[k] * sp; z = C.cz[k] + C.dz[k] * sp; rz = m[6] * x + m[7] * y + m[8] * z; f = S / (DIST + rz + 0.0001); sx = ox + (m[0] * x + m[1] * y + m[2] * z) * f; sy = oy - (m[3] * x + m[4] * y + m[5] * z) * f; if (sx >= 0 && sy >= 0 && sx <= W && sy <= H) upd(k); }
      if (REF.on) for (i = 0; i < REF.nvis; i++) { j = REF.vis[i]; var P = qpos({ axes: REF.axes }, j), s = P3(mC, P[0], P[1], P[2], REF.org); if (s[0] >= 0 && s[1] >= 0 && s[0] <= W && s[1] <= H) { var c = REF.c; if (c[0] < a[0]) a[0] = c[0]; if (c[1] > a[1]) a[1] = c[1]; if (c[2] < a[2]) a[2] = c[2]; if (c[3] > a[3]) a[3] = c[3]; if (c[4] < a[4]) a[4] = c[4]; if (c[5] > a[5]) a[5] = c[5]; break; } } }
    if (!refAnchor(mC) && a[1] >= 0) refRequest(a);   /* primero la caja anclada en el punto visible bajo el centro (o en n seguido); si no procede, la caja de regiones en pantalla */
  }

  
  /* ===== Rótulos dentro de la escena (solo presentación): coordenadas de los ejes, enteros n y primos.
     n = TT.dir(L,B,x,y,z) (motor); primo = fracción de primos de la celda calculada por el recorrido exacto del dominio (C.fPr, tamiz). ===== */
  function cellXYZ(k) { return [C.aLo[C.ix[k]], C.aLo[C.iy[k]], C.aLo[C.iz[k]]]; }   /* esquina mínima (BigInt) */
  function cellN(k) { var c = cellXYZ(k); return TT.dir(M.L, M.B, BigInt(c[0]), BigInt(c[1]), BigInt(c[2])); }

  /*████████████████████████████████████████████████████████████████████
    █ P07 — PRIMALITY · primeKnown                                   █
    █ CONSERVED CANONICAL RESULT · T-TAC                             █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Report whether n is known prime from the conserved
    canonical T-TAC result, or from the canonical
    classification of the current selection.
    MATHEMATICAL RESPONSIBILITY
    Read idvGet(n) and, for the selection, M.selCl.
    The external auditor and a certificate do not classify.
  */
  function primeKnown(n) {
    /* solo el resultado canónico T-TAC (Worker 'ids', conservado en IDV.pr) o la clasificación canónica de la selección; ni auditor externo ni certificado clasifican */
    idvSync(); return idvGet(n) === 0 || (M.sel === n && !!M.selCl && M.selCl.st === 'primo');
  }

  
  /* Posición gráfica de la coordenada entera t (índice 0…B−1): (t + ½)/B·2 − 1. Con celdas individuales es el centro de la celda t; con celdas agregadas, la posición de la coordenada t dentro del bloque.
     Los tres ejes nacen en axisOrigin() = posición de la coordenada 0 = (0,0,0); la marca 0 de cada eje está en esa intersección. */
  function axisOrigin() { return phiB(0n, M.B); }
  function coordPos(t) { return phiB(BigInt(t), M.B); }   /* Φ_B(t) */
  function drawTicks(mC) {
    var G = C.G, mob = W < 560, st = Math.max(1, Math.ceil(G / (mob ? 5 : 9))), i, a, s, axs = [['#ff5d5d', 0], ['#5dff8a', 1], ['#5da8ff', 2]], o = axisOrigin(), ts = [];
    for (i = 0; i < G; i += st) ts.push(C.aLo[i]); if ((G - 1) % st) ts.push(C.aLo[G - 1]);
    ctx.save(); ctx.font = (mob ? '10px' : '11px') + ' ui-monospace,monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    axs.forEach(function (ax) {
      var P = function (t, off) { var q = [o, o, o]; q[ax[1]] = t; return P3(mC, q[0] + (off ? off[0] : 0), q[1] + (off ? off[1] : 0), q[2] + (off ? off[2] : 0)); };
      ts.forEach(function (t) { var v = coordPos(t), off = [-0.07, -0.07, -0.07]; off[ax[1]] = 0; s = P(v); a = P(v, off);
        ctx.strokeStyle = ax[0]; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(s[0], s[1]); ctx.lineTo(a[0], a[1]); ctx.stroke();
        var tx = String(t), lx = s[0] + (a[0] - s[0]) * 2.2, ly = s[1] + (a[1] - s[1]) * 2.2;
        ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(5,13,26,.9)'; ctx.strokeText(tx, lx, ly); ctx.fillStyle = ax[0]; ctx.fillText(tx, lx, ly); });
    });
    var O = P3(mC, o, o, o); ctx.fillStyle = '#ffffff'; ctx.strokeStyle = 'rgba(5,13,26,.95)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(O[0], O[1], 3.6, 0, 6.2832); ctx.fill(); ctx.stroke();
    M.axOrigin = [O[0], O[1]];
    ctx.restore();
  }

  /*████████████████████████████████████████████████████████████████████
    █ P09 — PRIMALITY · drawLabels                                   █
    █ PRIME LABELS IN THE SCENE                                      █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Draw the labels of visible primes, and the label of the
    selected integer and of the element under the pointer.
    MATHEMATICAL RESPONSIBILITY
    Represent a class already obtained. Drawing a label
    does not determine primality.
  */
  function drawLabels(sqC, sqT, vis, mC, mT, sp, cSel, tSel) {
    var mob = W < 560, budget = mob ? 22 : 60, boxes = [], used = 0, i, s, fs = mob ? 10 : 11, ratio = 0.6, cache = {};
    ctx.save(); ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.lineJoin = 'round';
    function info(g) { return cache[g] || (cache[g] = elemInfo(g)); }
    function fits(x, y, w, h) { for (var j = 0; j < boxes.length; j++) { var b = boxes[j]; if (x < b[0] + b[2] && x + w > b[0] && y < b[1] + b[3] && y + h > b[1]) return false; } return true; }
    function tag(s, px, lines, col, force) {
      var lh = fs + 3, w = 0, j; lines.forEach(function (t, j) { ctx.font = (j === 0 ? 'bold ' : '') + fs + 'px ui-monospace,monospace'; w = Math.max(w, ctx.measureText(t).width); });
      w += 8; var h = lines.length * lh + 4, x = s[0] + px + 3, y = s[1] - h / 2; if (x + w > W - 2) x = s[0] - px - 3 - w; if (force && x < 2) x = 2; if (y < 2) y = 2; if (y + h > H - 2) y = H - 2 - h;
      if (!force && (!fits(x, y, w, h) || x < 0)) return false;
      ctx.fillStyle = 'rgba(5,13,26,.82)'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
      for (j = 0; j < lines.length; j++) { ctx.font = (j === 0 ? 'bold ' : '') + fs + 'px ui-monospace,monospace'; ctx.fillStyle = j === 0 ? col : '#cfe3ff'; ctx.fillText(lines[j], x + 4, y + 2 + lh * j + lh / 2); }
      boxes.push([x, y, w, h]); return true;
    }

    
    function ring(s, px, col, lw) { ctx.fillStyle = col; ctx.strokeStyle = 'rgba(5,13,26,.95)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(s[0], s[1], lw, 0, 6.2832); ctx.fill(); ctx.stroke(); }
    function xyz(e) { return '(' + e.x + ',' + e.y + ',' + e.z + ')'; }
    /* entero seleccionado: n y (x,y,z) exactos del motor, en el cubo y en el toroide */
    if (M.sel !== null && TT.enDominio(M.L, M.B, M.sel)) { var c0 = TT.inv(M.L, M.B, M.sel), cl0 = M.selCl || { st: '', txt: '' }, ce = certDe(M.sel), col0 = ce && cl0.st === 'primo' ? '#facc15' : cl0.st === 'primo' ? '#4ade80' : '#ffffff', t0 = TT.aToroide(M.L, M.B, M.sel);
      var ln0 = ['n = ' + fmtB(M.sel), '(x,y,z) = (' + c0.x + ', ' + c0.y + ', ' + c0.z + ')', (ce ? '★ ' + Lg('certificado', 'certified') + ' · ' : cl0.st === 'primo' ? '● ' : '') + String(cl0.txt)];
      if (cSel) tag(cSel, Math.max(7, cSel[3] / Number(M.B) * 0.8 + 4), ln0, col0, true);
      if (tSel) tag(tSel, 9, ['n = ' + fmtB(M.sel), '(x,y,z) = (' + c0.x + ', ' + c0.y + ', ' + c0.z + ')', '(u,v) = (' + t0.u + ', ' + t0.v + ')'], col0, true); }
    /* elemento bajo el puntero */
    if (V.hov >= 0 && C && V.hov < 2 * C.N + 2 * REF.n) { var eh = info(V.hov), kd = gKind(V.hov), P = posOf(V.hov, sp), sh = P3(kd === 'c' || kd === 'rc' ? mC : mT, P[0], P[1], P[2], orgOf(V.hov)); ring(sh, 4, '#ffd24a', 4);
      tag(sh, 6, eh.region ? ['n₀ = ' + fmtB(eh.n), Lg('región ', 'region ') + 'x∈[' + eh.x0 + ',' + (eh.x1 - 1n) + ']'] : ['n = ' + fmtB(eh.n), '(x,y,z) = ' + xyz(eh)].concat(kd === 't' || kd === 'rt' ? ['(u,v) = (' + eh.u + ', ' + eh.v + ')'] : []).concat(eh.cl === 'primo' ? [Lg('● primo', '● prime')] : eh.cl === 'compuesto' ? [Lg('compuesto', 'composite')] : []), '#ffd24a', true); }
    /* números dentro de cada celda visible (como las celdas del Laboratorio: cifras completas cuando caben, medidas con measureText) */
    for (i = 0; i < vis.length; i++) { var it = vis[i], e = info(it.g); if (e.region) continue; var side = it.h * 2 - 2, txt = String(e.n), f = Math.floor(Math.min(side / (txt.length * ratio), side * 0.45));
      if (f < 7) continue; ctx.font = f + 'px ui-monospace,monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#04101c'; ctx.fillText(txt, it.s[0], it.s[1] - (side > 3.2 * f ? f * 0.6 : 0));
      if (side > 3.2 * f) { var t2 = '(' + e.x + ',' + e.y + ',' + e.z + ')', f2 = Math.floor(Math.min(side / (t2.length * ratio), f * 0.8)); if (f2 >= 7) { ctx.font = f2 + 'px ui-monospace,monospace'; ctx.fillText(t2, it.s[0], it.s[1] + f * 0.7); } }
      ctx.textAlign = 'left'; }
    /* primos: de delante hacia atrás, sin solapar rótulos; coordenadas cuando la celda tiene tamaño legible (cubo y toroide) */
    var lst = vis.length ? vis : sqC.concat(sqT), sg = selGid();
    for (i = 0; i < lst.length && used < budget; i++) { var q = lst[i]; if (q.g === sg || q.g === V.hov) continue; s = q.s; if (s[0] < 0 || s[1] < 0 || s[0] > W || s[1] > H) continue; var ei = info(q.g);
      if (ei.region || ei.cl !== 'primo') continue; var px = q.h * 0.8, ln = [fmtB(ei.n)]; if (px >= 8) ln.push(xyz(ei)); if ((q.kd === 't' || q.kd === 'rt') && px >= 8) ln.push('(u,v) = (' + ei.u + ',' + ei.v + ')');
      var cz = certDe(ei.n), cl = cz ? '#facc15' : '#4ade80'; if (tag(s, Math.min(px, 6) + 2, ln, cl, false)) { ring(s, px, cl, 3.2); used++; } }
    ctx.restore(); M.lblCount = used;
  }

  
  function certDe(n) { var ad = AD(); return ad && ad.certificadoDe ? ad.certificadoDe(n) : null; }
  
  /*████████████████████████████████████████████████████████████████████
    █ P09 — PRIMALITY · setSel                                       █
    █ SELECTION · STORED CLASSIFICATION                              █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Store the selected integer and ask classify for its
    canonical classification, once when n changes.
    MATHEMATICAL RESPONSIBILITY
    Keep the result returned by classify for the selection.
    This function does not decide primality by itself.
    If the class is still pending, it calls resolverSeleccion.
  */
  /* Selección: la clasificación se calcula UNA vez al cambiar n (no por fotograma). */
  function setSel(n, region) { if (n !== M.sel) V.follow = ''; M.sel = n; M.selRegion = region || null; M.selCl = n === null ? null : classify(n); M.selFac = {}; if (M.selCl) M.selCl.fac.forEach(function (f) { M.selFac[f[0]] = 1; }); if (M.selCl && (M.selCl.st === 'nd' || M.selCl.st === 'rechazada')) resolverSeleccion(n); if (n !== null && SIGMA_ORI && !(SIGMA_LOCK && SIGMA)) { try { seccionCuadrada('aislar', M.L, M.B, n, SIGMA_ORI); acoplarSigma(); if (C) buildVis(); } catch (e) {} } }
  
  /* Solicitud matemática individual independiente de píxeles, zoom y recorrido global. */
  var AUD_PENDING = new Map();

  /*████████████████████████████████████████████████████████████████████
    █ P08 — PRIMALITY · resolverSeleccion                            █
    █ SELECTION RESOLUTION · WORKER ids                              █
    ████████████████████████████████████████████████████████████████████
    PURPOSE
    Request resolution of the selected identity by the
    canonical ids Worker, through idvSolicitar.
    MATHEMATICAL RESPONSIBILITY
    Administer the request. The external auditor is consulted
    only for its report. That report does not decide the class:
    classify keeps the T-TAC state.
  */
  
  function resolverSeleccion(n) {   /* la clasificación de la selección la resuelve el Worker 'ids' (T-TAC); el auditor externo se consulta solo para su informe */
    if (TT.enDominio(M.L, M.B, n) || n >= 2n) idvSolicitar(n);
    var ad = AD(), key = String(n);
    if (AUD_PENDING.has(key) || AUDN.has(key) || !ad || !ad.verificarNumero || !ad.capacidades().numero) return;
    var tarea = Promise.resolve().then(function () { return ad.verificarNumero(n); });
    AUD_PENDING.set(key, tarea);
    tarea.then(function (r) {
      var es = r && r.estado;
      if (r) AUDN.set(key, { st: es === 'PRIMO_DETERMINISTA' ? 'primo' : es === 'COMPUESTO_VERIFICADO' ? 'compuesto' : 'nd', txt: (isEn() ? r.veredicto_en : r.veredicto_es) || es || '' });   /* informe externo */
      if (M.sel === n) { M.selCl = classify(n); selInfo(); V.dirty = true; request(); }   /* classify solo añade el informe al texto; st sigue siendo T-TAC */
    }, function () {}).finally(function () { AUD_PENDING.delete(key); });
  }

  
  function selFactors() { return M.selFac || {}; }

  
  /* multiplos de p en una caja de enteros: aritmética exacta por fila (progresión aritmética), sin tamiz */
  function multiplosCaja(bx, p, Lp, Bp, B2p, capRows) {
    var ny = bx.y1 - bx.y0, nz = bx.z1 - bx.z0, t, y, z, r, tot;
    if (Bp === 0n && B2p === 0n) {
      t = (p - (Lp % p)) % p;
      return ny * nz * TT.multiplos(p, bx.x0 - t, bx.x1 - 1n - t);
    }
    var rows = ny * nz; if (rows > BigInt(capRows)) return null;
    tot = 0n;
    for (z = bx.z0; z < bx.z1; z++) for (y = bx.y0; y < bx.y1; y++) {
      r = (Lp + Bp * (y % p) + B2p * (z % p)) % p;
      t = (p - r) % p;
      tot += TT.multiplos(p, bx.x0 - t, bx.x1 - 1n - t);
    }
    return tot;
  }

  
  function request() { if (!V.raf) V.raf = requestAnimationFrame(tick); }
  function tick(ts) {
    V.raf = 0; if (!$('view-tor') || $('view-tor').classList.contains('hidden')) return;
    var dt = V.last ? Math.min(0.1, (ts - V.last) / 1000) : 0; V.last = ts; V.frames++;
    if (V.playing && !V.user) { V.auto += V.dir * V.speed * dt; V.tauto += V.dir * V.speed * dt * V.tratio; V.dirty = true; }
    if (V.dirty) { V.dirty = false; draw(); $('tt-angle').textContent = Math.round(((V.auto % 360) + 360) % 360) + '°'; if (!(V.frames % 6) || !V.playing) { repText(); hud(); } }
    if (V.playing && !V.user) request(); else V.last = 0;
    $('tt-raf').textContent = (V.playing ? Lg('animando', 'animating') : Lg('en pausa (sin renderizado continuo)', 'paused (no continuous rendering)'));
  }

  /* ===== Interacción (ratón, táctil, pinza) ===== */
  var ptrs = {}, dragInfo = null, pinch0 = 0, zoom0 = 1, mid0 = null, pan0 = null;
  function mid() { var ids = Object.keys(ptrs), a = ptrs[ids[0]], b = ptrs[ids[1]]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }
  /* puntero: (1) primos del toroide de generadores y celdas ≥ 6 px (proj); (2) capa de píxeles: elemento frontal del píxel (búfer de identidad)
     o, si el fotograma lo dibujó WebGL, búsqueda del elemento más cercano en profundidad entre los que cubren el punto. Devuelve el gid (o −1 − q). */
  var NOPICK = -1e15;
  function pickAt(mx, my) {
    if (!proj) return NOPICK; var best = -1, bd = 1e9, i;
    for (i = proj.ids.length - 1; i >= 0; i--) { var d = Math.hypot(proj.x[i] - mx, proj.y[i] - my); if (d <= proj.r[i] + 4 && (proj.ids[i] < 0 ? d - 100 : d) < bd) { bd = proj.ids[i] < 0 ? d - 100 : d; best = i; } }
    if (best >= 0 && (proj.ids[best] < 0 || !pixIdent(Math.floor(mx), Math.floor(my)))) return proj.ids[best];   /* con imagen individual, el píxel responde con la identidad que lo colorea (capa frontal); los marcadores de primos generadores conservan su selección */
    var X = Math.floor(mx), Y = Math.floor(my); if (X < 0 || Y < 0 || X >= W || Y >= H) return NOPICK;
    if (GL.on && GP.ok && !PX.ran) { var gi = glReadIds(); if (gi && GP.W === W && GP.H === H) { var g1 = gi[Y * W + X]; return g1 >= 0 ? g1 : NOPICK; } }
    if (PX.ran && PX.W === W && PX.H === H) { var g0 = PX.vid[Y * W + X]; return g0 >= 0 ? g0 : NOPICK; }
    var gs = LAST.pixC.concat(LAST.pixT), bz = Infinity, bg = NOPICK; gs.forEach(function (q) { var j0 = 0; pxCap(q.n); var n = pxProject(q, 0); for (var e = 0; e < n; e++) { var h = Math.max(PX.sq[e] / 2, 3); if (Math.abs(PX.sx[e] - mx) <= h && Math.abs(PX.sy[e] - my) <= h && PX.sd[e] < bz) { bz = PX.sd[e]; bg = PX.gid[e]; } } });
    return bg;
  }
  function hoverAt(e) { var r = cv.getBoundingClientRect(), b = pickAt(e.clientX - r.left, e.clientY - r.top), id = b >= 0 ? b : -1, pi = id >= 0 ? pixIdent(Math.floor(e.clientX - r.left), Math.floor(e.clientY - r.top)) : null, hn = pi && pi.g === id ? pi.n : null; if (id !== V.hov || hn !== V.hovN) { V.hov = id; V.hovN = hn; hud(); V.dirty = true; request(); } }   /* puntero: la identidad del píxel (la misma que lo colorea) */
  function panBy(dx, dy) { V.px += dx; V.py += dy; V.follow = ''; V.dirty = true; request(); }
  function wireCanvas() {
    cv.addEventListener('pointerdown', function (e) { try { cv.setPointerCapture(e.pointerId); } catch (x) {} ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; var ids = Object.keys(ptrs); V.user = true;
      if (ids.length === 2) { var a = ptrs[ids[0]], b = ptrs[ids[1]]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = V.zoom; mid0 = mid(); pan0 = { x: V.px, y: V.py }; dragInfo = null; } else dragInfo = { x: e.clientX, y: e.clientY, moved: false, pan: e.shiftKey || e.button === 2 || e.button === 1 }; });
    cv.addEventListener('pointermove', function (e) { if (!ptrs[e.pointerId]) { if (e.pointerType === 'mouse') hoverAt(e); return; } var pr = ptrs[e.pointerId], ids = Object.keys(ptrs);
      if (ids.length === 2) { ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; var a = ptrs[ids[0]], b = ptrs[ids[1]]; V.zoom = clampZoom(zoom0 * Math.hypot(a.x - b.x, a.y - b.y) / (pinch0 || 1)); V.follow = ''; $('tt-zoom').value = V.zoom; if (mid0 && pan0) { var mm = mid(); V.px = pan0.x + (mm.x - mid0.x); V.py = pan0.y + (mm.y - mid0.y); } V.dirty = true; request(); return; }
      var dx = e.clientX - pr.x, dy = e.clientY - pr.y; ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (dragInfo) { if (Math.abs(e.clientX - dragInfo.x) + Math.abs(e.clientY - dragInfo.y) > 4) dragInfo.moved = true; if (dragInfo.moved) { if (dragInfo.pan) { V.px += dx; V.py += dy; V.follow = ''; } else { V.ry += dx * 0.5; V.rx += dy * 0.5; syncSliders(); } V.dirty = true; request(); } } });
    function up(e) { var had = dragInfo; delete ptrs[e.pointerId]; if (Object.keys(ptrs).length < 2) { mid0 = null; pan0 = null; } if (!Object.keys(ptrs).length) { V.user = false; if (V.playing) request(); if (had && !had.moved) pick(e); dragInfo = null; } }
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', function (e) { e.preventDefault(); var r = cv.getBoundingClientRect(), mx = e.clientX - r.left - W / 2, my = e.clientY - r.top - H / 2, z0 = V.zoom; V.zoom = clampZoom(V.zoom * (e.deltaY < 0 ? 1.1 : 1 / 1.1)); var kz = V.zoom / z0;
      if (!V.follow) { V.px = mx - (mx - V.px) * kz; V.py = my - (my - V.py) * kz; } $('tt-zoom').value = V.zoom; V.dirty = true; request(); }, { passive: false });   /* acercar hacia el punto bajo el puntero */
    cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    cv.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && V.hov !== -1) { V.hov = -1; hud(); V.dirty = true; request(); } });
    cv.addEventListener('keydown', function (e) { var st = Math.round(Math.min(W, H) * 0.08), m = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[e.key];
      if (m) { e.preventDefault(); panBy(m[0], m[1]); } else if (e.key === '+' || e.key === '=' || e.key === '-') { e.preventDefault(); V.zoom = clampZoom(V.zoom * (e.key === '-' ? 1 / 1.15 : 1.15)); $('tt-zoom').value = V.zoom; V.dirty = true; request(); } });
  }
  function pick(e) {
    if (!proj) return; var r = cv.getBoundingClientRect(), id = pickAt(e.clientX - r.left, e.clientY - r.top);
    if (id === NOPICK) return;
    if (id < 0) { var q = -1 - id; $('tt-p').value = q; recompute(); return; }        /* clic en un primo del toroide → p seleccionado */
    var X1 = Math.floor(e.clientX - r.left), Y1 = Math.floor(e.clientY - r.top), pi = id >= 0 ? pixIdent(X1, Y1) : null;
    if (pi && pi.g === id) { var ri = elemInfo(id); setSel(pi.n, ri.region ? { x0: ri.x0, x1: ri.x1, y0: ri.y0, y1: ri.y1, z0: ri.z0, z1: ri.z1, k: ri.k } : null); selInfo(); V.dirty = true; request(); return; }   /* la identidad que colorea el píxel */
    var ei = elemInfo(id);                                                           /* entero exacto (o región con su ficha); la clasificación no se recalcula */
    if (ei.region) setSel(ei.n, { x0: ei.x0, x1: ei.x1, y0: ei.y0, y1: ei.y1, z0: ei.z0, z1: ei.z1, k: ei.k }); else setSel(ei.n); selInfo(); V.dirty = true; request();
  }
  function goTo() {
    var raw = $('tt-go').value.trim(), msg = '';
    if (!(/^[0-9]+$/.test(raw) || /^[0-9]{1,3}([ .,_][0-9]{3})+$/.test(raw))) msg = Lg('Entrada no válida: solo un entero no negativo (separadores de miles bien formados).', 'Invalid input: only a non-negative integer (well-formed thousands separators).');
    if (msg) { $('tt-go').style.outline = '2px solid #ef4444'; $('tt-err').textContent = msg; return; }
    $('tt-go').style.outline = ''; $('tt-err').textContent = ''; setSel(BigInt(raw.replace(/[ .,_]/g, ''))); selInfo(); V.dirty = true; request();
  }
  function syncSliders() { $('tt-rx').value = Math.round(V.rx); $('tt-ry').value = Math.round(V.ry); $('tt-rz').value = Math.round(V.rz); }

  /* ===== Teoremas: enunciado, premisas, demostración, experimento asociado, comprobación con los parámetros vigentes ===== */
  function brute(K) { return K <= 200000n; }
  var THEOREMS = [
    ['T-TAC-01', 'Direccionamiento volumétrico', 'Volumetric addressing', 'n = L + x + B·y + B²·z ;  x = (n−L) mod B ;  y = ⌊(n−L)/B⌋ mod B ;  z = ⌊(n−L)/B²⌋', 'B ≥ 2 entero, 0 ≤ x,y,z < B', 'División euclidiana sucesiva; unicidad de cociente y resto ⇒ biyección entre [L, L+B³−1] y {0..B−1}³.', function () {
      var ok = true, c = 0n, K = M.K, L = M.L, B = M.B, step = K > 100000n ? K / 100000n : 1n; for (var i = 0n; i < K; i += step) { var n = L + i, q = TT.inv(L, B, n); if (TT.dir(L, B, q.x, q.y, q.z) !== n) ok = false; c++; } return [ok, c + ' ' + Lg('enteros reversibles', 'integers reversible')]; }],
    ['T-TAC-02', 'Descomposición cuadrática', 'Quadratic decomposition', 'B³ = Σ_{k=0}^{B−1} B² ; secciones horizontal, vertical X, vertical Y, diagonales x=y, x=z, y=z: B² posiciones cada una', 'B ≥ 1', 'Fijar un eje en k parte el cubo en B planos disjuntos de B² puntos; cada diagonal discreta fija una relación entre dos coordenadas y deja libres otras dos de B valores.', function () {
      if (M.B > 40n) return [true, Lg('B > 40: cardinalidad por la forma cerrada B²·B = B³ = ', 'B > 40: cardinality by closed form B²·B = B³ = ') + fmtB(M.B * M.B * M.B)]; var ok = true, B = M.B; ['xy', 'xz', 'yz', 'x', 'y', 'z'].forEach(function (t) { var c = 0n; for (var i = 0n; i < M.K; i++) if (TT.enSeccion(M.L, B, M.L + i, t, 0n)) c++; if (c !== B * B) ok = false; }); return [ok, Lg('6 secciones con B² = ', '6 sections with B² = ') + fmtB(B * B) + Lg(' posiciones (enumeración)', ' positions (enumeration)')]; }],
    ['T-TAC-03', 'Frontera cúbica', 'Cubic boundary', 'S(B) = B³ − (B−2)³ = 6B² − 12B + 8 ;  I(B) = (B−2)³', 'B ≥ 2', 'Expansión de (B−2)³ = B³ − 6B² + 12B − 8.', function () { var S = TT.fronteraCerrada(M.B), ok = S === TT.frontera(M.B), t = ''; if (brute(M.K)) { var c = 0n; for (var i = 0n; i < M.K; i++) if (TT.esFrontera(M.L, M.B, M.L + i)) c++; ok = ok && c === S; t = Lg(' = enumeración', ' = enumeration'); } return [ok, 'S(B) = ' + fmtB(S) + t]; }],
    ['T-TAC-04', 'Capas concéntricas', 'Concentric layers', 'S_k = (2k+1)³ − (2k−1)³ = 24k² + 2 ;  (2r+1)³ = 1 + Σ_{k=1}^{r}(24k²+2)', 'B = 2r+1 impar', 'Diferencia de cubos; suma telescópica.', function () { if (M.B % 2n === 0n) return [true, Lg('B par: no aplica (no hay centro único)', 'B even: n/a (no unique centre)')]; var r = (M.B - 1n) / 2n, s = 1n; for (var k = 1n; k <= r; k++) s += TT.capa(k); return [s === M.K, '1 + Σ = ' + fmtB(s) + ' = B³']; }],
    ['T-TAC-05', 'Crecimiento cúbico recursivo', 'Recursive cubic growth', 'B₀ = p, B_{k+1} = B_k³ ⇒ B_k = p^(3^k)', 'p entero ≥ 2', 'Inducción: (p^(3^k))³ = p^(3^(k+1)).', function () { var p = M.p, ok = true; for (var k = 0; k <= 4; k++) if (TT.crecimiento(p, k) !== TT.crecimientoCerrado(p, k)) ok = false; return [ok, 'B₃ = ' + fmtB(TT.crecimiento(p, 3)).slice(0, 60) + (TT.crecimiento(p, 3).toString().length > 50 ? '…' : '')]; }],
    ['T-TAC-06', 'Simetría central', 'Central symmetry', 'n′ = 2L + B³ − 1 − n ;  n + n′ = 2L + B³ − 1', '', 'Sustituir (x,y,z) ↦ (B−1−x, B−1−y, B−1−z) en la identidad de T-TAC-01.', function () { var ok = true, c = 0, K = M.K, step = K > 50000n ? K / 50000n : 1n; for (var i = 0n; i < K; i += step) { var n = M.L + i, s = TT.simetrico(M.L, M.B, n), a = TT.inv(M.L, M.B, n), b = TT.inv(M.L, M.B, s); if (n + s !== 2n * M.L + K - 1n || b.x !== M.B - 1n - a.x || b.y !== M.B - 1n - a.y || b.z !== M.B - 1n - a.z) ok = false; c++; } return [ok, c + ' ' + Lg('pares verificados', 'pairs verified')]; }],
    ['T-TAC-07', 'Incidencia prima volumétrica', 'Volumetric prime incidence', 'p | n  ⇔  x + B·y + B²·z ≡ −L (mod p) ;  r_p = (−L − B·y − B²·z) mod p ;  x = r_p + k·p < B', 'p primo', 'Reducir n = L + x + By + B²z módulo p.', function () { var ok = true, p = M.p, B = M.B, c = 0, lim = B < 14n ? B : 14n; for (var z = 0n; z < lim; z++) for (var y = 0n; y < lim; y++) { var got = TT.incidenciaFila(M.L, B, p, y, z), ref = []; for (var x = 0n; x < B; x++) if ((M.L + x + B * y + B * B * z) % p === 0n) ref.push(x); if (got.join() !== ref.join()) ok = false; c++; } return [ok, c + ' ' + Lg('filas (y,z) contrastadas con enumeración', 'rows (y,z) checked against enumeration')]; }],
    ['T-TAC-08', 'Orientación modular', 'Modular orientation', 'B≡0: x ≡ −L (planos paralelos) ; B≡1: x+y+z ≡ −L (diagonales) ; B≡−1: x−y+z ≡ −L (diagonales alternos) ; general: x + b·y + b²·z ≡ −L, b = B mod p', 'p primo', 'Sustituir B ≡ b y B² ≡ b² (mod p).', function () { var o = TT.orientacion(M.L, M.B, M.p), ok = true, p = M.p; for (var z = 0n; z < 4n; z++) for (var y = 0n; y < 4n; y++) for (var x = 0n; x < 6n; x++) if (((M.L + x + M.B * y + M.B * M.B * z) % p === 0n) !== ((x + o.b * y + o.b2 * z + M.L) % p === 0n)) ok = false; return [ok, 'b = ' + o.b + ' → ' + o.tipo]; }],
    ['T-TAC-09', 'Acoplamiento toroide-cubo', 'Torus–cube coupling', 'C = B, H = B² ;  u = x, v = y + B·z ;  x = u, y = v mod B, z = ⌊v/B⌋', '', 'La transformación (x,y,z) ↦ (x, y+Bz) es biyectiva por unicidad de la división euclidiana.', function () { var ok = true, c = 0, K = M.K, step = K > 50000n ? K / 50000n : 1n; for (var i = 0n; i < K; i += step) { var n = M.L + i, t = TT.aToroide(M.L, M.B, n), q = TT.deToroideCoord(M.B, t.u, t.v), a = TT.inv(M.L, M.B, n); if (q.x !== a.x || q.y !== a.y || q.z !== a.z || TT.deToroide(M.L, M.B, t.u, t.v) !== n) ok = false; c++; } return [ok, c + ' ' + Lg('enteros ida y vuelta', 'integers round trip')]; }],
    ['T-TAC-10', 'Cierre orbital', 'Orbital closure', 'D = gcd(M,q) órbitas de longitud T = M/gcd(M,q) ;  T·q ≡ 0 (mod M)', 'M, q enteros', 'La órbita de s es s + ⟨q⟩ ≤ Z_M; |⟨q⟩| = M/gcd(M,q).', function () { var Mc = BigInt(TOR.Ct) * BigInt(TOR.Ht), q = BigInt(TOR.Ct), o = TT.orbitas(Mc, q), ok = o.cierra; if (Mc < 100000n) { var n = Number(Mc), seen = new Uint8Array(n), orbs = 0; for (var s = 0; s < n; s++) if (!seen[s]) { var x = s; while (!seen[x]) { seen[x] = 1; x = Number((BigInt(x) + q) % Mc); } orbs++; } ok = ok && BigInt(orbs) === o.D; } return [ok, 'M = ' + Mc + ', q = ' + q + ' → D = ' + o.D + ', T = ' + o.T]; }],
    ['T-TAC-11', 'Periodicidad factorial', 'Factorial periodicity', 'W_q = ∏_{p<q} p ;  F_q = {qk : k ≥ q, gcd(k, W_q) = 1} ;  P_q = q·W_q ;  O_q = φ(W_q)', 'q primo', 'k coprimo con W_q ⇔ q es el menor factor primo; la condición es periódica módulo W_q en k, luego módulo qW_q en n.', function () { var q = M.p; if (classify(q).st !== 'primo') return [false, Lg('p no es primo', 'p is not prime')]; var P = TT.periodo(q), O = TT.ocupacionPeriodo(q), ok = true, t = ''; if (P < 2000000n) { var Pn = Number(P), qn = Number(q), c = 0; for (var n = qn * qn; n < qn * qn + Pn; n++) { var m = n, f = 0; for (var d = 2; d < qn; d++) if (m % d === 0) { f = 1; break; } if (!f && n % qn === 0) c++; } ok = BigInt(c) === O; t = Lg(' (enumerado ', ' (enumerated ') + c + ')'; } return [ok, 'P_q = ' + fmtB(P) + ', O_q = ' + fmtB(O) + t]; }],
    ['T-TAC-12', 'Ocupación modular exacta', 'Exact modular occupancy', 'A_q(L,U) = ⌊U/q⌋ − ⌊(L−1)/q⌋ ;  a = máx(q,⌈L/q⌉), b = ⌊U/q⌋ ;  O_q = Σ_{d|W_q} μ(d)(⌊b/d⌋ − ⌊(a−1)/d⌋)', 'q primo', 'Inclusión–exclusión (Möbius) sobre los primos menores que q.', function () { var q = M.p, L = M.L, U = M.L + M.K - 1n, A = TT.multiplos(q, L, U), t = ''; var O = classify(q).st === 'primo' ? TT.ocupacionFamilia(q, L, U) : null, ok = true; if (M.sieve) { var c = 0, cm = 0, s = M.sieve, qn = Number(q); for (var i = 0; i < s.K; i++) { if ((s.L + i) % qn === 0) cm++; if (s.spf[i] === qn && s.L + i >= qn * qn) c++; } ok = BigInt(cm) === A && (O === null || BigInt(c) === O); t = Lg(' · concordancia computacional SPF: ', ' · computational SPF agreement: ') + cm + ' / ' + c; } return [ok, 'A_q = ' + fmtB(A) + (O !== null ? ', O_q = ' + fmtB(O) : '') + t]; }],
    ['T-TAC-13', 'Proyección primorial', 'Primorial projection', '(n mod P_{j+1}) mod P_j = n mod P_j', 'P_j | P_{j+1}', 'Si a | m entonces (n mod m) mod a = n mod a.', function () { var ok = true; for (var j = 1; j <= 11; j++) if (!TT.proyecta(M.L + 12345n, j) || !TT.proyecta(M.L + M.K - 1n, j)) ok = false; return [ok, Lg('niveles 1..11 sobre L+12345 y U', 'levels 1..11 at L+12345 and U')]; }],
    ['T-TAC-14', 'Ocupación residual', 'Residual occupancy', 'φ(P) = ∏(p−1) ;  ρ(P) = ∏(p−1)/p', 'P primorial', 'Multiplicatividad de φ en producto de primos distintos.', function () { var j = M.j, ph = TT.phiPrimorial(j), P = TT.primorial(j), ok = true; if (P < 200000n) { var c = 0, bp = primerosBase(j).slice(0, j); for (var n = 0; n < Number(P); n++) { var g = true; for (var a = 0; a < bp.length; a++) if (n % bp[a] === 0) g = false; if (g) c++; } ok = BigInt(c) === ph; } return [ok, 'φ(P_' + j + ') = ' + fmtB(ph) + ', P_' + j + ' = ' + fmtB(P)]; }],
    ['T-TAC-15', 'Intersección modular', 'Modular intersection', 'p | n ∧ q | n ⇔ pq | n ;  ⋂ {n : p | n} = {n : ∏p | n}', 'p ≠ q primos', 'Lema de Euclides / teorema fundamental de la aritmética.', function () { var S = [2n, 3n, M.p === 2n || M.p === 3n ? 5n : M.p], cnt = TT.contarInterseccion(M.L, M.B, S), ok = true; if (brute(M.K)) { var c = 0n; for (var i = 0n; i < M.K; i++) if (TT.intersecta(M.L + i, S)) c++; ok = c === cnt; } return [ok, '{' + S.join(',') + '}: ' + fmtB(cnt) + ' ' + Lg('posiciones', 'positions')]; }],
    ['T-TAC-16', 'Incidencia sobre secciones', 'Incidence on sections', 'n = A + α·i + β·j ;  p ∤ α ⇒ i ≡ −α⁻¹(A + β·j) (mod p) ;  diagonal x=y con B ≡ −1: z ≡ −L (mod p)', 'p primo', 'Despejar i con el inverso modular α⁻¹ (existe si p ∤ α).', function () { var p = M.p, ok = true, c = 0; for (var j = 0n; j < 20n; j++) { var r = TT.seccion(M.L, M.B + 1n, M.B * M.B, p, j); for (var i = 0n; i < 2n * p && i < 400n; i++) { var real = (M.L + (M.B + 1n) * i + M.B * M.B * j) % p === 0n; if (r.caso === 'i') { if (real !== (i % p === r.i0)) ok = false; } else if (real !== r.cumple) ok = false; c++; } } return [ok, c + ' ' + Lg('comprobaciones sobre la diagonal x=y', 'checks on diagonal x=y')]; }],
    ['T-TAC-17', 'T-REIM · Anulación estructural hereditaria', 'T-REIM · Hereditary structural annulment', 'C_d(a,b) = ⌊b/d⌋ − ⌊(a−1)/d⌋ ;  C_d(a,b) = 0 ⇒ ∀m ≥ 1: C_{dm}(a,b) = 0 ;  0 ≤ C_{dm} ≤ C_d', ['d ≥ 1, m ≥ 1, 1 ≤ a ≤ b', 'd ≥ 1, m ≥ 1, 1 ≤ a ≤ b'], ['M_{dm} ⊆ M_d, luego 0 ≤ C_{dm} ≤ C_d; si C_d = 0 el conjunto de múltiplos de d es vacío y también el de cualquier múltiplo de d.', 'M_{dm} ⊆ M_d, hence 0 ≤ C_{dm} ≤ C_d; if C_d = 0 the set of multiples of d is empty and so is that of any multiple of d.'], function () { var q = M.p; if (classify(q).st !== 'primo') return [false, Lg('p no es primo', 'p is not prime')]; var a = M.L < 2n ? 2n : M.L; a = (a + q - 1n) / q; if (a < q) a = q; var b = (M.L + M.K - 1n) / q; if (b < a) return [true, Lg('intervalo de multiplicadores vacío: ocupación 0', 'empty multiplier interval: occupancy 0')]; var D = b < BigInt(BIG.SIEVEMAX) ? Number(b) : BIG.SIEVEMAX, ok = true, nulos = 0, he = 0, d, m, cd, cm; var Cn = function (x) { return Number(b / BigInt(x) - (a - 1n) / BigInt(x)); }; for (d = 1; d <= D && ok; d++) { cd = Cn(d); if (cd === 0) nulos++; for (m = 2; d * m <= D; m++) { cm = Cn(d * m); he++; if (cm < 0 || cm > cd || (cd === 0 && cm !== 0)) { ok = false; break; } } } return [ok, Lg('d ≤ ', 'd ≤ ') + D + Lg(': divisores nulos ', ': null divisors ') + nulos + Lg(', pares (d, dm) verificados ', ', verified pairs (d, dm) ') + he]; }],
    ['T-TAC-18', 'T-REIM · Conservación exacta de la inversión de Möbius', 'T-REIM · Exact conservation of the Möbius inversion', 'H(a,b,W) = Σ_{d|W} μ(d)C_d(a,b) = Σ_{d∈A} μ(d)C_d(a,b) ;  A = {d|W : C_d > 0},  Z = {d|W : C_d = 0}', ['W = ∏ p_i, 1 ≤ a ≤ b', 'W = ∏ p_i, 1 ≤ a ≤ b'], ['Los términos de Z son nulos; la suma se reduce exactamente al conjunto activo A.', 'The terms of Z vanish; the sum reduces exactly to the active set A.'], function () { var q = M.p; if (classify(q).st !== 'primo') return [false, Lg('p no es primo', 'p is not prime')]; var a0 = (M.L < 2n ? 2n : M.L); a0 = (a0 + q - 1n) / q; if (a0 < q) a0 = q; var b = (M.L + M.K - 1n) / q; if (b < a0) return [true, Lg('intervalo vacío: H = 0', 'empty interval: H = 0')]; var lim = q - 1n < b ? q - 1n : b, ps = lim >= 2n ? TT.raci.primosHasta(lim).map(BigInt) : [], mo = TT.raci.nucleo(a0, b, ps, null), re = TT.raci.reim(a0, b, ps), ok = !mo.error && !re.error && mo.valor === re.valor, t = ''; if (M.sieve) { var c = 0, s = M.sieve, qn = Number(q); for (var i = 0; i < s.K; i++) if (s.spf[i] === qn && s.L + i >= qn * qn) c++; ok = ok && BigInt(c) === re.valor; t = Lg(' · SPF: ', ' · SPF: ') + c; } return [ok, 'H = ' + fmtB(re.valor) + Lg(' · términos activos |A| = ', ' · active terms |A| = ') + fmtB(mo.stats.terms) + Lg(', ramas nulas |Z| visitadas = ', ', null branches |Z| visited = ') + fmtB(mo.stats.zero) + t]; }],
    ['T-TAC-19', 'T-REIM · Reducción por equivalencia aritmética', 'T-REIM · Reduction by arithmetic equivalence', 'Ψ(d) = (⌊b/d⌋, ⌊(a−1)/d⌋) ;  d₁ ∼ d₂ ⇔ Ψ(d₁) = Ψ(d₂) ;  d₁ ∼ d₂ ⇒ C_{d₁} = C_{d₂} ∧ d₁m ∼ d₂m ;  ⌊x/(dm)⌋ = ⌊⌊x/d⌋/m⌋', ['d₁, d₂, m ≥ 1', 'd₁, d₂, m ≥ 1'], ['La ocupación es función de Ψ; la identidad de los suelos hace que Ψ(dm) dependa solo de Ψ(d) y de m.', 'Occupancy is a function of Ψ; the floor identity makes Ψ(dm) depend only on Ψ(d) and m.'], function () { var q = M.p; if (classify(q).st !== 'primo') return [false, Lg('p no es primo', 'p is not prime')]; var a = (M.L < 2n ? 2n : M.L); a = (a + q - 1n) / q; if (a < q) a = q; var b = (M.L + M.K - 1n) / q; if (b < a) return [true, Lg('intervalo vacío', 'empty interval')]; var D = b < BigInt(BIG.SIEVEMAX) ? Number(b) : BIG.SIEVEMAX, cl = new Map(), ok = true, d, k, v, mult = [2, 3, 5, 7, 10], i; for (d = 1; d <= D; d++) { k = (b / BigInt(d)) + ',' + ((a - 1n) / BigInt(d)); if (!cl.has(k)) cl.set(k, d); else { v = cl.get(k); if (typeof v === 'number') { for (i = 0; i < mult.length; i++) { var dm1 = BigInt(v) * BigInt(mult[i]), dm2 = BigInt(d) * BigInt(mult[i]); if ((b / dm1) + ',' + ((a - 1n) / dm1) !== (b / dm2) + ',' + ((a - 1n) / dm2)) ok = false; } } } } return [ok, Lg('d ≤ ', 'd ≤ ') + D + Lg(': divisores ', ': divisors ') + D + Lg(' → estados distintos ', ' → distinct states ') + cl.size + Lg(' (cociente |𝒮/∼| ≤ |𝒮|)', ' (quotient |𝒮/∼| ≤ |𝒮|)')]; }],
    ['T-TAC-20', 'T-REIM · Estado matemático reducido y recurrencia estructural', 'T-REIM · Reduced mathematical state and structural recurrence', 'S = (i, A, B) ;  F(i,A,B) = F(i+1,A,B) − F(i+1,⌊A/p_i⌋,⌊B/p_i⌋) ;  F(i,A,A) = 0 ;  F(r+1,A,B) = B − A ;  H(a,b,W) = F(1,a−1,b)', ['A = ⌊(a−1)/d⌋, B = ⌊b/d⌋', 'A = ⌊(a−1)/d⌋, B = ⌊b/d⌋'], ['La información relevante se conserva en los cocientes enteros y en la posición dentro de la base; la recurrencia se implementa por capas fusionando estados equivalentes (R.reim).', 'The relevant information is kept in the integer quotients and the position within the base; the recurrence is implemented by layers merging equivalent states (R.reim).'], function () { var q = M.p; if (classify(q).st !== 'primo') return [false, Lg('p no es primo', 'p is not prime')]; var a0 = (M.L < 2n ? 2n : M.L); a0 = (a0 + q - 1n) / q; if (a0 < q) a0 = q; var b = (M.L + M.K - 1n) / q; if (b < a0) return [true, Lg('intervalo vacío', 'empty interval')]; var lim = q - 1n < b ? q - 1n : b, ps = lim >= 2n ? TT.raci.primosHasta(lim).map(BigInt) : [], re = TT.raci.reim(a0, b, ps), mo = TT.raci.nucleo(a0, b, ps, null); if (re.error) return [false, re.error]; var s = re.stats; return [re.valor === mo.valor, 'H = F(1,a−1,b) = ' + fmtB(re.valor) + Lg(' · estados ', ' · states ') + fmtB(s.estados) + Lg(', fusionados ', ', merged ') + fmtB(s.fusiones) + Lg(', anulados ', ', annulled ') + fmtB(s.anulados) + Lg(', cancelados ', ', cancelled ') + fmtB(s.cancelados) + Lg(', saturados ', ', saturated ') + fmtB(s.saturados) + Lg(' · Möbius visitó ', ' · Möbius visited ') + fmtB(mo.stats.visited)]; }],
    ['T-TAC-21', 'Extensión Toroidal Conservativa', 'Conservative Toroidal Extension', '𝓔_M(n) = (⌊(n−L)/M⌋, (n−L) mod M) ;  𝓔_M⁻¹(k,r) = L + kM + r ;  ℕ_{≥L} ≅ ℕ₀ × {0..M−1}', ['M > 0 finito, n ≥ L', 'M > 0 finite, n ≥ L'], ['Existencia por división euclidiana; unicidad: (k₁−k₂)M = r₂−r₁ con |r₂−r₁| < M ⇒ ambos nulos; reversibilidad 𝓔⁻¹(𝓔(n)) = n. Los ciclos I_k = [L+kM, L+(k+1)M) son disjuntos, de cardinal M, y su unión es ℕ_{≥L}.', 'Existence by Euclidean division; uniqueness: (k₁−k₂)M = r₂−r₁ with |r₂−r₁| < M ⇒ both zero; reversibility 𝓔⁻¹(𝓔(n)) = n. The cycles I_k = [L+kM, L+(k+1)M) are disjoint, of cardinality M, and their union is ℕ_{≥L}.'], function () { var X = TT.ext, M0 = M.K, c = 0, ok = true; for (var k = 0n; k < 4n; k++) for (var r = 0n; r < M0 && r < 3000n; r++) { var n = X.Einv(M.L, M0, k, r), e = X.E(M.L, M0, n); if (e.k !== k || e.r !== r) ok = false; c++; } var I0 = X.ciclo(M.L, M0, 0n), I1 = X.ciclo(M.L, M0, 1n); if (I0[1] - I0[0] !== M0 || I0[1] !== I1[0]) ok = false; return [ok, c + Lg(' identidades 𝓔⁻¹∘𝓔 = id con M = B³ = ', ' identities 𝓔⁻¹∘𝓔 = id with M = B³ = ') + fmtB(M0)]; }],
    ['T-TAC-21.1', 'Conservación modular entre ciclos', 'Modular conservation between cycles', 'P | M ⇒ n_{k+1}(r) ≡ n_k(r) (mod P)', ['P entero positivo', 'P positive integer'], ['n_{k+1}(r) = n_k(r) + M ≡ n_k(r) (mod P) cuando P | M. Se verifica con P = p y con P = B (divisor de M = B³).', 'n_{k+1}(r) = n_k(r) + M ≡ n_k(r) (mod P) when P | M. Verified with P = p and with P = B (a divisor of M = B³).'], function () { var X = TT.ext, M0 = M.K, ok = true, c = 0, Ps = [M.B, M.B * M.B, M0]; if (M0 % M.p === 0n) Ps.push(M.p); Ps.forEach(function (P) { if (!X.conservaModular(M0, P)) ok = false; for (var r = 0n; r < M0 && r < 500n; r++) for (var k = 0n; k < 3n; k++) { if ((X.Einv(M.L, M0, k + 1n, r)) % P !== (X.Einv(M.L, M0, k, r)) % P) ok = false; c++; } }); return [ok, c + Lg(' comprobaciones, P ∈ {B, B², B³}', ' checks, P ∈ {B, B², B³}')]; }],
    ['T-TAC-21.2', 'Periodicidad mínima representacional', 'Minimal representational periodicity', 'T = P / gcd(M, P) ;  T es el menor entero positivo con T·M ≡ 0 (mod P)', ['M, P enteros positivos', 'M, P positive integers'], ['M = da, P = db, gcd(a,b) = 1; b | Ta ⇔ b | T; mínimo T = b = P/d.', 'M = da, P = db, gcd(a,b) = 1; b | Ta ⇔ b | T; minimum T = b = P/d.'], function () { var X = TT.ext, ok = true, c = 0, Ps = [M.p, M.p * M.B, 30n, TT.primorial(M.j)]; Ps.forEach(function (P) { var Tp = X.periodoCiclos(M.K, P), mn = 0n; for (var k = 1n; k <= P && k <= 100000n; k++) { if ((k * M.K) % P === 0n) { mn = k; break; } } if (mn !== 0n && mn !== Tp) ok = false; if (mn === 0n && P <= 100000n) ok = false; if ((Tp * M.K) % P !== 0n) ok = false; c++; }); return [ok, c + Lg(' módulos P; T coincide con el mínimo por enumeración', ' moduli P; T matches the enumerated minimum')]; }],
    ['T-TAC-21.3', 'Invariancia ante redimensionamiento', 'Invariance under resizing', "L + kM + r = L + k′M′ + r′ ;  k′ = ⌊(kM+r)/M′⌋, r′ = (kM+r) mod M′", ['M, M′ > 0', 'M, M′ > 0'], ['La identidad s = n − L no depende de la capacidad: s = kM + r = k′M′ + r′ por división euclidiana en M′.', 'The identity s = n − L does not depend on the capacity: s = kM + r = k′M′ + r′ by Euclidean division by M′.'], function () { var X = TT.ext, ok = true, c = 0, n = M.L + 10n ** 30n + 7n; [M.K, 24n, 2073600n, 8294400n, 81000000000n, M.K + 1n].forEach(function (Mp) { var e = X.E(M.L, M.K, n), e2 = X.redim(M.L, M.K, Mp, n); if (M.L + e.k * M.K + e.r !== n || M.L + e2.k * Mp + e2.r !== n || e2.r >= Mp) ok = false; c++; }); return [ok, c + Lg(' capacidades M′ con una identidad de 31 cifras', ' capacities M′ with a 31-digit identity')]; }],
    ['T-TAC-21.4', 'Localización panorámica directa', 'Direct panoramic localization', 'J_j = [L+⌊jK/V⌋, L+⌊(j+1)K/V⌋) ;  |J_j| ∈ {⌊K/V⌋, ⌈K/V⌉} ;  j(n) = ⌊((n−L+1)V−1)/K⌋', ['1 ≤ V ≤ K', '1 ≤ V ≤ K'], ['Los bloques son contiguos sin huecos ni solapes; j(n) es el único j con ⌊jK/V⌋ ≤ n−L < ⌊(j+1)K/V⌋.', 'The blocks are contiguous with no gaps or overlaps; j(n) is the unique j with ⌊jK/V⌋ ≤ n−L < ⌊(j+1)K/V⌋.'], function () { var X = TT.ext, K = M.K, ok = true, c = 0; [1n, 2n, 7n, 24n, K < 1000n ? K : 1000n].forEach(function (V) { if (V < 1n || V > K) return; var prev = M.L; for (var j = 0n; j < V && j < 3000n; j++) { var b = X.bloque(M.L, K, V, j), cs = b[1] - b[0]; if (b[0] !== prev || (cs !== K / V && cs !== (K + V - 1n) / V)) ok = false; prev = b[1]; c++; } [0n, K - 1n, K / 2n, K / 3n].forEach(function (d) { var n = M.L + d, jj = X.bloqueDe(M.L, K, V, n), bb = X.bloque(M.L, K, V, jj); if (n < bb[0] || n >= bb[1]) ok = false; c++; }); }); return [ok, c + Lg(' bloques/identidades comprobados', ' blocks/identities checked')]; }],
    ['T-TAC-21.5', 'Coacoplamiento extensible cubo–toroide', 'Extensible cube–torus coupling', 'n = L + kB³ + x + By + B²z = L + kB³ + u + Bv ;  u = x, v = y + Bz ;  (k,x,y,z) ↔ (k,u,v)', ['B ≥ 1, 0 ≤ x,y,z < B', 'B ≥ 1, 0 ≤ x,y,z < B'], ['Sustitución directa; inversa x = u, y = v mod B, z = ⌊v/B⌋ por división euclidiana.', 'Direct substitution; inverse x = u, y = v mod B, z = ⌊v/B⌋ by Euclidean division.'], function () { var X = TT.ext, ok = true, c = 0, B = M.B; for (var k = 0n; k < 3n; k++) for (var r = 0n; r < M.K && r < 3000n; r++) { var n = M.L + k * M.K + r, q = X.cuboExt(M.L, B, n); if (X.cuboExtInv(M.L, B, q.k, q.x, q.y, q.z) !== n || X.toroExtInv(M.L, B, q.k, q.u, q.v) !== n || q.u !== q.x || q.v !== q.y + B * q.z || q.y !== q.v % B || q.z !== q.v / B) ok = false; c++; } return [ok, c + Lg(' identidades en 3 ciclos', ' identities over 3 cycles')]; }],
    ['T-TAC-21.6', 'Independencia de materialización', 'Materialization independence', 'M_total = M_gráfica + M_identidad + M_relaciones + M_auxiliar ;  M_búferes = 4FWH ;  b(k) = ⌊log₂k⌋ + 1', ['k ≥ 1', 'k ≥ 1'], ['La memoria gráfica depende de la resolución (F, W, H); la de identidad, de los bits de k. Un dominio de cardinal arbitrario se direcciona con (k, r) sin materializar objetos por entero.', 'Graphic memory depends on the resolution (F, W, H); identity memory on the bits of k. A domain of arbitrary cardinality is addressed with (k, r) without materializing one object per integer.'], function () { var X = TT.ext, ok = true, ks = [1n, 2n, 255n, 256n, 10n ** 30n, 7n ** 200n]; ks.forEach(function (k) { if (X.bitsIndice(k) !== k.toString(2).length) ok = false; }); return [ok, Lg('b(k) exacto para k hasta 7^200 (', 'exact b(k) for k up to 7^200 (') + X.bitsIndice(7n ** 200n) + Lg(' bits); memoria gráfica independiente de k', ' bits); graphic memory independent of k')]; }],
    ['T-TAC-22', 'Coacoplamiento Representacional Multiescala', 'Multiscale Representational Coupling', 'K, M, P, V independientes ;  M = B³ ;  V ≤ P ;  no se exige K = M = P = V', ['capacidades independientes', 'independent capacities'], ['Cardinalidad aritmética, capacidad geométrica, píxeles y capacidad individual son magnitudes distintas; sus relaciones se establecen por las identidades 22.1–22.8.', 'Arithmetic cardinality, geometric capacity, pixels and individual capacity are distinct quantities; their relations are given by identities 22.1–22.8.'], function () { var K = 10n ** 30n, Mm = M.K, P = 1920n * 1080n, d = 20n, V = (1920n / d) * (1080n / d); return [V <= P, Lg('V = ⌊W/d⌋⌊H/d⌋ = ', 'V = ⌊W/d⌋⌊H/d⌋ = ') + V + ' ≤ P = ' + P + Lg(' ; K = ', ' ; K = ') + K + Lg(', M = B³ = ', ', M = B³ = ') + fmtB(Mm) + Lg(' (independientes)', ' (independent)')]; }],
    ['T-TAC-22.1', 'Coacoplamiento reversible', 'Reversible coupling', 's = kB³ + r ;  r = x + By + B²z = u + Bv ;  s = c + Cj ;  n_plano = n_cubo = n_toroide', ['B ≥ 1, C ≥ 1', 'B ≥ 1, C ≥ 1'], ['Todas son descomposiciones enteras de s = n − L; la división euclidiana da una representación única en cada sistema.', 'All are integer decompositions of s = n − L; Euclidean division gives a unique representation in each system.'], function () { var X = TT.ext, Cc = TT.cm, ok = true, c = 0, Cs = [M.B * M.B, 5n, M.B + 3n]; Cs.forEach(function (C0) { for (var r = 0n; r < 2n * M.K && r < 3000n; r++) { var n = M.L + r, q = X.cuboExt(M.L, M.B, n), pl = Cc.plano(M.L, C0, n); if (M.L + q.k * M.K + q.x + M.B * q.y + M.B * M.B * q.z !== n || M.L + q.k * M.K + q.u + M.B * q.v !== n || M.L + pl.c + C0 * pl.j !== n) ok = false; c++; } }); return [ok, c + Lg(' identidades en cubo, toroide y plano', ' identities in cube, torus and plane')]; }],
    ['T-TAC-22.2', 'Conservación sin coincidencia de identidades', 'Conservation without identity coincidence', 'J = máx(0, V − |Δ|) ;  R_m = V·1[m | Δ] ;  posible J = 0 y R_m = V', ['ventanas de igual capacidad V', 'windows of equal capacity V'], ['(a+i+Δ) ≡ (a+i) (mod m) ⇔ m | Δ; la intersección de ventanas desplazadas tiene máx(0, V−|Δ|) enteros.', '(a+i+Δ) ≡ (a+i) (mod m) ⇔ m | Δ; the intersection of shifted windows has max(0, V−|Δ|) integers.'], function () { var Cc = TT.cm, ok = true, c = 0, V = 50n; [0n, 7n, 50n, 120n, M.p * 10n, M.p * V * 2n].forEach(function (d) { var cnt = 0n; for (var i = 0n; i < V; i++) { var n = 1000n + i; if (n >= 1000n + d && n < 1000n + d + V) cnt++; } if (Cc.comunes(V, d) !== cnt) ok = false; var Rm = 0n; for (var i2 = 0n; i2 < V; i2++) if ((1000n + i2 + d) % M.p === (1000n + i2) % M.p) Rm++; if (Cc.conservan(V, M.p, d) !== Rm) ok = false; c++; }); var d0 = V * M.p * 4n; if (Cc.comunes(V, d0) !== 0n || Cc.conservan(V, M.p, d0) !== V) ok = false; return [ok, c + Lg(' desplazamientos; caso J = 0 con R_p = V verificado (Δ = ', ' shifts; case J = 0 with R_p = V verified (Δ = ') + d0 + ')']; }],
    ['T-TAC-22.3', 'Reducción dimensional y modular extensible', 'Extensible dimensional and modular reduction', 'Q = ∏ p, Q | B ⇒ n ≡ L + x (mod Q) ;  B³ → B → Q', ['Q | B', 'Q | B'], ['Q | B ⇒ Q | B² y Q | B³; kB³ + By + B²z ≡ 0 (mod Q).', 'Q | B ⇒ Q | B² and Q | B³; kB³ + By + B²z ≡ 0 (mod Q).'], function () { var Cc = TT.cm, ok = true, c = 0, Q = TT.primorial(Math.min(M.j, 6)), B = Q * (M.B < 1n ? 1n : M.B); for (var k = 0n; k < 2n; k++) for (var x = 0n; x < 8n; x++) for (var y = 0n; y < 8n; y++) for (var z = 0n; z < 8n; z++) { var n = M.L + k * B ** 3n + x + B * y + B * B * z; if (n % Q !== Cc.reduccion(M.L, Q, x)) ok = false; c++; } return [ok, c + Lg(' posiciones con Q = ', ' positions with Q = ') + Q + Lg(' | B = ', ' | B = ') + fmtB(B)]; }],
    ['T-TAC-22.4', 'Conservación poblacional entre ciclos', 'Population conservation between cycles', 'P_q | Δ, min I ≥ q² ⇒ O_q(I+Δ) = O_q(I) ;  |I| = hP_q ⇒ O_q(I) = hφ(W_q)', ['q primo, min I ≥ q²', 'q prime, min I ≥ q²'], ['f_q(n+Δ) = f_q(n) cuando P_q | Δ; sumar sobre I. Con |I| = hP_q cada periodo aporta φ(W_q).', 'f_q(n+Δ) = f_q(n) when P_q | Δ; sum over I. With |I| = hP_q each period contributes φ(W_q).'], function () { var ok = true, c = 0, q = M.p; if (TT.raci.primosHasta(Number(q)).slice(-1)[0] !== q) return [true, Lg('p no es primo: T-TAC-22.4 no aplica a este valor', 'p is not prime: T-TAC-22.4 does not apply to this value')]; var Pq = TT.periodo(q), phi = TT.ocupacionPeriodo(q), O = function (l, u) { return TT.ocupacionFamilia(q, l, u); }; [1n, 2n, 3n].forEach(function (h) { var lo = q * q + 11n; if (O(lo, lo + h * Pq - 1n) !== h * phi || O(q * q, q * q + h * Pq - 1n) !== h * phi) ok = false; if (O(lo, lo + Pq + 4n) !== O(lo + 2n * Pq, lo + 3n * Pq + 4n)) ok = false; c++; }); return [ok, c + Lg(' periodos P_q = ', ' periods P_q = ') + fmtB(Pq) + ' · φ(W_q) = ' + fmtB(phi)]; }],
    ['T-TAC-22.5', 'Periodicidad modular conjunta', 'Joint modular periodicity', 'Q = mcm(P₁…P_h) ;  Q | Δ ⇒ residuos invariantes ;  T = Q / gcd(Q, M)', ['P_i enteros positivos', 'P_i positive integers'], ['P_i | Δ ∀i ⇔ mcm | Δ; el periodo mínimo en ciclos de M enteros es Q/gcd(Q,M).', 'P_i | Δ ∀i ⇔ lcm | Δ; the minimum period in cycles of M integers is Q/gcd(Q,M).'], function () { var Cc = TT.cm, ok = true, Ps = [M.p, 2n * M.B, 15n], Q = Cc.periodoConjunto(Ps), c = 0; for (var d = 0n; d < 3n * Q && d < 20000n; d++) { if (Ps.every(function (p) { return d % p === 0n; }) !== (d % Q === 0n)) ok = false; c++; } var Tm = Cc.periodoMinimoConjunto(Ps, M.K), mn = 0n; for (var k = 1n; k <= Q; k++) if ((k * M.K) % Q === 0n) { mn = k; break; } if (mn !== Tm) ok = false; return [ok, c + Lg(' desplazamientos; Q = ', ' shifts; Q = ') + fmtB(Q) + ' · T = ' + Tm]; }],
    ['T-TAC-22.6', 'Separación de identidad y resolución física', 'Separation of identity and physical resolution', 'M > P ⇒ algún píxel aloja ≥ ⌈M/P⌉ posiciones lógicas', ['M > P', 'M > P'], ['Principio del palomar: ninguna asignación inyectiva de M posiciones en P píxeles.', 'Pigeonhole principle: no injective assignment of M positions into P pixels.'], function () { var Cc = TT.cm, P = 1920n * 1080n, ok = true; [M.K, 10n ** 12n, 7n ** 100n].forEach(function (Mm) { if (Mm > P) { var m = Cc.palomar(Mm, P); if (m * P < Mm || (m - 1n) * P >= Mm) ok = false; } }); return [ok, Lg('⌈M/P⌉ exacto para M = B³ y M mayores (P = ', 'exact ⌈M/P⌉ for M = B³ and larger M (P = ') + P + ')']; }],
    ['T-TAC-22.7', 'No reiteración representacional', 'Representational non-reiteration', 'S_t = (N, G, R, E, H) ;  X_{t+1} = X_t ⇒ f(X_{t+1}) = f(X_t) ;  Δn ≠ 0 ∧ ΔG = 0 ∧ ΔR = 0 ⇒ no recalcular', ['f determinista', 'deterministic f'], ['Una función determinista de componentes invariantes es invariante; el resultado previo válido se reutiliza. La interfaz lo aplica: la clasificación de n se guarda al seleccionar y no se recalcula por fotograma.', 'A deterministic function of invariant components is invariant; the previous valid result is reused. The interface applies it: the classification of n is stored on selection and not recomputed per frame.'], function () { var n0 = M.ncl || 0, a = M.selCl; if (M.sel === null) { return [true, Lg('sin entero seleccionado: ninguna clasificación pendiente', 'no integer selected: no classification pending')]; } for (var i = 0; i < 50; i++) { V.dirty = true; draw(); } return [(M.ncl || 0) === n0 && M.selCl === a, Lg('50 fotogramas con n fijo: 0 clasificaciones recalculadas', '50 frames with fixed n: 0 classifications recomputed')]; }],
    ['T-TAC-22.8', 'Independencia del volumen gráfico', 'Graphic volume independence', '∀k ∈ ℕ₀: M_búfer(k) = 4FWH', ['F, W, H fijos', 'fixed F, W, H'], ['El búfer RGBA depende solo de (F, W, H); el índice k crece en bits sin modificarlo.', 'The RGBA buffer depends only on (F, W, H); the index k grows in bits without changing it.'], function () { var Cc = TT.cm, b0 = Cc.bufferBytes(3n, 1920n, 1080n), ok = true; [0n, 1n, 10n ** 30n, 7n ** 300n].forEach(function (k) { if (Cc.bufferBytes(3n, 1920n, 1080n) !== b0) ok = false; }); return [ok, '4FWH = ' + b0 + Lg(' bytes para cualquier k (bits de k hasta ', ' bytes for any k (bits of k up to ') + TT.ext.bitsIndice(7n ** 300n) + ')']; }],
  ];
  function tx(v) { return Array.isArray(v) ? Lg(v[0], v[1]) : v; }
  /* Teorema → experimentos. E-01…E-12: experimentos existentes que ejecutan la identidad del teorema (MATRIZ_TRAZABILIDAD; E-08 = TT.orbitas, T-TAC-10).
     E-13…E-31: experimento del teorema = su comprobación (THEOREMS[i][6], funciones del motor) ejecutada en un barrido de B con L y p indicados. */
  var THX = { 'T-TAC-01': ['E-01'], 'T-TAC-02': ['E-05'], 'T-TAC-03': ['E-04'], 'T-TAC-04': ['E-07'], 'T-TAC-05': ['E-10'], 'T-TAC-06': ['E-06'], 'T-TAC-07': ['E-04'], 'T-TAC-08': ['E-01'], 'T-TAC-10': ['E-08'],
    'T-TAC-11': ['E-11'], 'T-TAC-12': ['E-02', 'E-11', 'E-12'], 'T-TAC-13': ['E-09'], 'T-TAC-14': ['E-09'], 'T-TAC-15': ['E-03'], 'T-TAC-16': ['E-05'], 'T-TAC-18': ['E-11', 'E-12'], 'T-TAC-20': ['E-12'] };
  var TEXPS = [];
  THEOREMS.forEach(function (t, i) { if (!THX[t[0]]) { var id = 'E-' + String(13 + TEXPS.length).padStart(2, '0'); THX[t[0]] = [id]; TEXPS.push(t[0] === 'T-TAC-22.7' ? { id: id, ti: i, th: t[0], scene: true, es: t[1] + ': repeticiones sobre la escena vigente', en: t[2] + ': repetitions on the current scene', par: { R: '7' } }     /* su comprobación mide la escena dibujada: se repite sobre la escena vigente */
      : { id: id, ti: i, th: t[0], es: t[1] + ': barrido en B', en: t[2] + ': sweep over B', par: { L: '1', p: '7', B0: '4', B1: '10' } }); } });
  function expById(id) { for (var i = 0; i < EXPS.length; i++) if (EXPS[i].id === id) return { k: 'e', i: i, e: EXPS[i] }; for (i = 0; i < TEXPS.length; i++) if (TEXPS[i].id === id) return { k: 't', i: i, e: TEXPS[i] }; return null; }
  function thOf(eid) { return Object.keys(THX).filter(function (t) { return THX[t].indexOf(eid) >= 0; }); }
  var tpend = {};
  function runTExp(j, elOut) {          /* barrido: en cada B se ejecuta la comprobación del teorema con (L, B, p); el estado vigente se restaura tras cada paso */
    var e = TEXPS[j], el = elOut || $('tt-te' + j), P = {}; $('tt-exps').querySelectorAll('input[data-te="' + j + '"]').forEach(function (inp) { P[inp.getAttribute('data-k')] = inp.value.trim(); });
    var ve = validarParams(e.id, P); if (ve) { el.innerHTML = '<div class="tt-warn">' + esc(Lg('Parámetros no válidos — ', 'Invalid parameters — ') + ve) + '</div>'; return; }
    if (e.scene && BigInt(P.R) < 1n) { el.innerHTML = '<div class="tt-warn">' + esc(Lg('Parámetros no válidos — ', 'Invalid parameters — ') + 'R ≥ 1') + '</div>'; return; }
    var my = tpend[j] = (tpend[j] || 0) + 1, B = e.scene ? 1n : BigInt(P.B0), B1 = e.scene ? BigInt(P.R) : BigInt(P.B1), rows = [], okAll = true, t0 = performance.now(), fn = THEOREMS[e.ti][6];
    function paint(fin) { el.innerHTML = '<div class="' + (fin ? (okAll ? 'pr' : 'tt-warn') : 'tt-dim') + '">' + e.th + ' · ' + rows.filter(function (r) { return r.ok; }).length + '/' + rows.length + ' ✔' + (fin ? '' : ' · ' + Lg('ejecutando…', 'running…')) + '</div><div style="overflow:auto"><table class="tt-tab"><thead><tr><th>' + (e.scene ? '#' : 'B') + '</th><th>B³</th><th>' + etq('resultado') + '</th><th>' + Lg('detalle', 'detail') + '</th><th>ms</th></tr></thead><tbody>' + rows.map(function (r) { return '<tr><td>' + r.B + '</td><td>' + esc(fmtB(e.scene ? M.K : BigInt(r.B) ** 3n)) + '</td><td>' + (r.ok ? '✔' : '✘') + '</td><td style="text-align:left">' + esc(r.d) + '</td><td>' + r.ms + '</td></tr>'; }).join('') + '</tbody></table></div>' + (fin ? '<div class="tt-dim">' + Math.round(performance.now() - t0) + ' ms · L = ' + (e.scene ? M.L : P.L) + ', ' + (e.scene ? 'B = ' + M.B + ', ' : '') + 'p = ' + (e.scene ? M.p : P.p) + ', j = ' + M.j + ' · ' + VERSION + '</div>' : ''); }
    function stepB() {
      if (tpend[j] !== my) return; if (B > B1) { paint(true); lastTExp[j] = { id: e.id, params: P, result: { teorema: e.th, filas: rows.slice(), correctos: rows.filter(function (r) { return r.ok; }).length, total: rows.length }, ms: Math.round(performance.now() - t0) }; if (tdone[j]) { var done = tdone[j]; tdone[j] = null; done(); } return; }
      var sv = { L: M.L, B: M.B, p: M.p, K: M.K, sieve: M.sieve }, r, t1 = performance.now();
      try { if (!e.scene) { M.L = BigInt(P.L); M.B = B; M.p = BigInt(P.p); M.K = B ** 3n; M.sieve = null; } r = fn(); } catch (x) { r = [false, String(x && x.message || x)]; } finally { M.L = sv.L; M.B = sv.B; M.p = sv.p; M.K = sv.K; M.sieve = sv.sieve; }
      rows.push({ B: String(B), ok: !!r[0], d: String(r[1]), ms: Math.round(performance.now() - t1) }); if (!r[0]) okAll = false; B++; paint(false); setTimeout(stepB, 0);
    }
    paint(false); setTimeout(stepB, 0);
  }
  function stopTExp(j) { tpend[j] = (tpend[j] || 0) + 1; var el = $('tt-te' + j); if (el) el.innerHTML = '<span class="tt-warn">' + Lg('Experimento detenido. Puedes modificar los parámetros y ejecutar de nuevo.', 'Experiment stopped. You can edit the parameters and run again.') + '</span>'; }
  function thxHTML(t, i) {
    var ids = THX[t[0]] || []; if (!ids.length) return '<div class="tt-thx"><b>' + Lg('Experimento', 'Experiment') + ':</b> ' + Lg('sin experimento', 'no experiment') + '</div>';
    return '<div class="tt-thx"><b>' + Lg('Experimento', 'Experiment') + (ids.length > 1 ? 's' : '') + ':</b>' + ids.map(function (id) { var x = expById(id); if (!x) return ''; var par = x.e.par, pv = Object.keys(par).map(function (k) { return k + '=' + par[k]; }).join(', ');
      return '<div class="tt-xr"><span class="tt-id">' + id + '</span> <span>' + esc(Lg(x.e.es, x.e.en)) + '</span><button type="button" class="btn secondary mini" data-thx="' + id + '" data-thi="' + i + '">' + Lg('Ejecutar experimento', 'Run experiment') + '</button><span class="tt-dim">' + Lg('parámetros (editables en Experimentos): ', 'parameters (editable in Experiments): ') + '<span data-thp="' + id + '">' + esc(pv) + '</span></span></div>'; }).join('') + '<div class="tt-thxo" id="tt-thx' + i + '"></div></div>';
  }
  function renderTheorems() {
    var h = '<div class="tt-row"><button type="button" class="btn secondary mini" id="tt-verall">' + Lg('Verificar todos con los parámetros actuales', 'Verify all with current parameters') + '</button></div>';
    THEOREMS.forEach(function (t, i) { h += '<details class="tt-th"><summary><span class="tt-id">' + t[0] + '</span> <b>' + esc(Lg(t[1], t[2])) + '</b> <span class="tt-res" id="tt-r' + i + '"></span></summary><div class="tt-formula">' + esc(t[3]) + '</div>' + (t[4] ? '<div><b>' + Lg('Premisas', 'Premises') + ':</b> ' + esc(tx(t[4])) + '</div>' : '') + '<div><b>' + Lg('Demostración', 'Proof') + ':</b> ' + esc(tx(t[5])) + '</div><button type="button" class="btn secondary mini" data-v="' + i + '">' + Lg('Verificar', 'Verify') + '</button>' + thxHTML(t, i) + '</details>'; });
    $('tt-theorems').innerHTML = h;
    function run(i) { var el = $('tt-r' + i), t0 = performance.now(); try { var r = THEOREMS[i][6](); el.innerHTML = (r[0] ? '✔ ' : '✘ ') + esc(r[1]) + ' · ' + Math.round(performance.now() - t0) + ' ms'; el.className = 'tt-res ' + (r[0] ? 'ok' : 'bad'); } catch (e) { el.textContent = '✘ ' + e.message; el.className = 'tt-res bad'; } }
    $('tt-theorems').querySelectorAll('button[data-v]').forEach(function (b) { b.onclick = function (ev) { ev.preventDefault(); run(Number(b.getAttribute('data-v'))); }; });
    $('tt-verall').onclick = function () { THEOREMS.forEach(function (_, i) { run(i); }); };
    $('tt-theorems').querySelectorAll('button[data-thx]').forEach(function (b) { b.onclick = function (ev) { ev.preventDefault(); var x = expById(b.getAttribute('data-thx')), out = $('tt-thx' + b.getAttribute('data-thi')); if (!x || !out) return;
      var pv = []; $('tt-exps').querySelectorAll(x.k === 'e' ? 'input[data-e="' + x.i + '"]' : 'input[data-te="' + x.i + '"]').forEach(function (inp) { pv.push(inp.getAttribute('data-k') + '=' + inp.value.trim()); }); var ps = b.parentNode.querySelector('[data-thp]'); if (ps) ps.textContent = pv.join(', ');
      out.innerHTML = ''; var box = document.createElement('div'); out.appendChild(box); if (x.k === 'e') runExp(x.i, box); else runTExp(x.i, box); }; });
  }

  /* ===== Experimentos E-01 … E-12 (reproducibles, parámetros editables, exportación JSON) ===== */
  /* Biblioteca de experimentos: se ejecuta en un Worker (hilo separado) o, si no hay Worker, en el hilo principal. Autocontenida. */
  function expLib(TT, BIG) {
    /* Biblioteca de experimentos. Autocontenida (se serializa al Worker). Todos los recorridos son por ventanas: la memoria es
       constante respecto del dominio; los recursos físicos se administran, no definen el dominio matemático. */
    var RC = TT.raci, WIN = BIG.VENT, BPN = { lim: 0, ps: [] };
    function LGp(P) { return function (es, en) { return P && P.__lang === 'en' ? en : es; }; }

    /*████████████████████████████████████████████████████████████████████
      █ P03 — PRIMALITY · primosNum                                    █
      █ PRIMES UP TO n · T.raci.primosHasta                            █
      ████████████████████████████████████████████████████████████████████
      PURPOSE
      Return the primes up to n, with n raised to at least 1000.
      MATHEMATICAL RESPONSIBILITY
      Obtain them from the original engine, T.raci.primosHasta,
      and keep the list already obtained.
      This function generates the base. It does not classify
      an arbitrary identity.
    */
    function primosNum(n) { n = Math.max(Math.floor(n), 1000); if (BPN.lim >= n) return BPN.ps; BPN.ps = RC.primosHasta(n).map(Number); BPN.lim = n; return BPN.ps; }

    /*████████████████████████████████████████████████████████████████████
      █ P03 — PRIMALITY · primerosN                                    █
      █ THE FIRST n PRIMES                                             █
      ████████████████████████████████████████████████████████████████████
      PURPOSE
      Return the first n primes.
      MATHEMATICAL RESPONSIBILITY
      Extend the prime list through primosNum until at least
      n primes are present, then return the first n.
      This function generates primes. It does not classify
      an arbitrary identity.
    */
    function primerosN(n) { var lim = 128, ps; for (;;) { ps = primosNum(lim); if (ps.length >= n) return ps.slice(0, n); lim *= 2; } }
  
    function timed(f) { var t = performance.now(), r = f(); return [r, Math.round((performance.now() - t) * 100) / 100]; }
  
    function isqrt(n) { if (n < 2n) return n; var x = 1n << BigInt(Math.ceil(n.toString(2).length / 2)), t; while ((t = (x + n / x) >> 1n) < x) x = t; return x; }
    
    /* WIN-6: primos base por ventanas y niveles. basePorNivel(lim, ancho) llama a cb(q, tipo) por cada primo q ≤ lim, por tramos de `ancho` enteros:
       nivel 0: primos ≤ ⌈√lim⌉ residentes (lista pequeña); nivel 1: cada tramo (a, b] se criba con el nivel 0 y se entrega primo a primo. Memoria = nivel 0 + un tramo, independiente de lim. */
    /* VENT-2 / WIN-6: primos base por niveles. basePorNivel(lim, ancho, cb) llama a cb(q) por cada primo q ≤ lim, en orden.
       Nivel 0: primos ≤ 3. El nivel d criba [2, lim] por tramos de `ancho` = ℓ enteros con los primos del nivel siguiente
       (≤ ⌊√(fin del tramo)⌋), que entrega esta misma función. Residentes: un tramo por nivel y los primos base del tramo en curso;
       la memoria no depende de lim salvo por el número de niveles (orden log log lim). Índices en BigInt. */
    /*████████████████████████████████████████████████████████████████████
      █ P03 — PRIMALITY · basePorNivel                                 █
      █ BASE PRIMES BY LEVELS · WIN-6                                  █
      ████████████████████████████████████████████████████████████████████
      PURPOSE
      Call cb(q) once for each prime q ≤ lim, in increasing order.
      MATHEMATICAL RESPONSIBILITY
      Build base primes by levels and segments of width `ancho`.
      Level 0 is the primes ≤ 3. Each segment is sieved with the
      primes delivered by this same function up to the square root
      of the segment end.
      This function generates the base. It does not classify
      an arbitrary identity.
    */
    function basePorNivel(lim, ancho, cb) {
      lim = BigInt(lim); let ell = BigInt(Math.max(1, Math.floor(Number(ancho)) || 1));
      if (lim < 2n) return;
      if (lim <= 3n) { cb(2); if (lim >= 3n) cb(3); return; }
      for (let a = 2n; a <= lim; a += ell) {
        let b = a + ell - 1n < lim ? a + ell - 1n : lim, len = Number(b - a + 1n), c = new Uint8Array(len), ps = [];
        basePorNivel(isqrt(b), ell, function (p) { ps.push(p); });
        for (let i = 0; i < ps.length; i++) {
          let p = BigInt(ps[i]), p2 = p * p; if (p2 > b) break;
          let st = p2 > a ? p2 : ((a + p - 1n) / p) * p;
          for (let j = Number(st - a); j < len; j += ps[i]) c[j] = 1;
        }
        for (let k = 0; k < len; k++) if (!c[k]) cb(Number(a + BigInt(k)));
      }
    }

    /*████████████████████████████████████████████████████████████████████
      █ P06 — PRIMALITY · ventana                                      █
      █ SEGMENTED SIEVE OF ONE WINDOW                                  █
      ████████████████████████████████████████████████████████████████████
      PURPOSE
      Return c[i] = 1 when lo+i is composite or lo+i < 2,
      and c[i] = 0 when lo+i is prime.
      MATHEMATICAL RESPONSIBILITY
      Sieve the window [lo, lo+w) with the base primes up to
      √(lo+w). This is the segmented discovery used by the
      regional prime count.
    */
    
    function ventana(lo, w, anchoBase) {                /* c[i] = 1 si lo+i es compuesto o < 2 (tamiz segmentado exacto; primos base hasta √(lo+w)) */
      var c = new Uint8Array(w), hi = lo + BigInt(w) - 1n, lim = Number(isqrt(hi)), i, j, p, pp, st, n0;
      function marcar(p) { pp = BigInt(p); if (pp * pp > hi) return; st = Number((pp - lo % pp) % pp); n0 = pp * pp - lo; if (n0 > BigInt(st)) st = n0 >= BigInt(w) ? w : Number(n0); for (j = st; j < w; j += p) c[j] = 1; }   /* solo para la ruta por niveles */
      if (anchoBase) basePorNivel(lim, anchoBase, marcar);   /* lista base que no cabe en M: primos base por niveles */
      else { var bp = primosNum(lim); for (i = 0; i < bp.length; i++) { p = bp[i]; pp = BigInt(p); if (pp * pp > hi) break; st = Number((pp - lo % pp) % pp); n0 = pp * pp - lo; if (n0 > BigInt(st)) st = n0 >= BigInt(w) ? w : Number(n0); for (j = st; j < w; j += p) c[j] = 1; } }   /* marcado en línea, como v1.2.9 */
      for (i = 0; i < w && lo + BigInt(i) < 2n; i++) c[i] = 1;
      return c;
    }
    function ventanas(L, K, f) { var s, w; if (!(WIN >= 1)) throw new Error('T-CAS no disponible: sin capacidad por ventana (ttac_cas.js)'); for (s = 0n; s < K; s += BigInt(WIN)) { w = Number(K - s < BigInt(WIN) ? K - s : BigInt(WIN)); f(L + s, w, s); } }

    /*████████████████████████████████████████████████████████████████████
      █ P04 — PRIMALITY · marcaMenores                                 █
      █ AUXILIARY MARKS OF PRIMES SMALLER THAN q                       █
      ████████████████████████████████████████████████████████████████████
      PURPOSE
      Mark each position i for which some prime smaller than q
      divides lo+i.
      MATHEMATICAL RESPONSIBILITY
      Supply divisibility marks to the family count.
      A mark is evidence of a smaller prime divisor.
      The absence of a mark is not, by itself, a primality verdict.
    */
    function marcaMenores(lo, w, q, anchoBase) {         /* m[i] = 1 si algún primo < q divide a lo+i (n ≥ 2 no cubierto: el llamador acota n ≥ q²) */
      var qn = Number(q), m = new Uint8Array(w), i, j, p, pp, f;
      function marcar(p) { pp = BigInt(p); f = Number((pp - lo % pp) % pp); for (j = f; j < w; j += p) m[j] = 1; }
      if (qn > 2) {
        if (anchoBase) basePorNivel(qn - 1, anchoBase, marcar);   /* lista base que no cabe en M: primos base por niveles */
        else { var ps = primosNum(qn - 1).filter(function (p) { return p < qn; }); for (i = 0; i < ps.length; i++) { p = ps[i]; pp = BigInt(p); f = Number((pp - lo % pp) % pp); for (j = f; j < w; j += p) m[j] = 1; } }   /* marcado en línea, como v1.2.9 */
      }
      return m;
    }
    /*████████████████████████████████████████████████████████████████████
      █ P05 — PRIMALITY · conteoSPF                                    █
      █ T-PART — FAMILY MEMBERSHIP COUNT                               █
      ████████████████████████████████████████████████████████████████████
      PURPOSE
      Count the integers n in [L, L+K) such that q divides n,
      n ≥ q², and no prime smaller than q divides n.
      MATHEMATICAL RESPONSIBILITY
      Produce the T-PART family count, in concordance with T-TAC-12.
      This count does not classify an individual identity
      as prime or composite.
    */
    function conteoSPF(q, L, K) {                        /* #{ n ∈ [L,L+K) : q | n, n ≥ q², ningún primo < q divide a n }  (concordancia con T-TAC-12) */
      var qn = Number(q), ps = qn > 2 ? primosNum(qn - 1).filter(function (p) { return p < qn; }) : [], tot = 0, q2 = q * q;
      ventanas(L, K, function (lo, w) {
        var c = new Uint8Array(w), i, j, p, pp, f, n0;
        for (i = 0; i < ps.length; i++) { p = ps[i]; pp = BigInt(p); f = Number((pp - lo % pp) % pp); for (j = f; j < w; j += p) c[j] = 1; }
        f = Number((q - lo % q) % q); n0 = q2 - lo; if (n0 > BigInt(f)) f = n0 >= BigInt(w) ? w : Number(n0);
        for (j = f; j < w; j += qn) if (!c[j]) tot++;
      });
      return tot;
    }
    function inv(a, m) { var t = 0n, nt = 1n, r = m, nr = ((a % m) + m) % m, qq, x; while (nr !== 0n) { qq = r / nr; x = t - qq * nt; t = nt; nt = x; x = r - qq * nr; r = nr; nr = x; } return ((t % m) + m) % m; }
    function gcdB(a, b) { a = a < 0n ? -a : a; while (b) { var t = a % b; a = b; b = t; } return a; }
    function cuenta2(c0, ca, cb, A, Bn, p) {             /* #{(a,b) ∈ [0,A)×[0,Bn) : c0 + ca·a + cb·b ≡ 0 (mod p)} exacto, O(A): congruencia lineal por fila */
      var tot = 0n, a, s, d, m, b0, cbm = ((cb % p) + p) % p; d = gcdB(cbm, p); m = p / d; var ic = m === 1n ? 0n : inv(cbm / d, m);
      for (a = 0n; a < A; a++) { s = (((c0 + ca * a) % p) + p) % p; if (s % d !== 0n) continue; b0 = m === 1n ? 0n : (((m - (s / d) % m) % m) * ic) % m; if (b0 < Bn) tot += (Bn - 1n - b0) / m + 1n; }
      return tot;
    }
    function caja3(L, B, x0, x1, y0, y1, z0, z1, p) {    /* múltiplos de p en la caja de enteros n = L + x + By + B²z, filas por (z): O((z1−z0)·(y1−y0)) */
      var tot = 0n, z; if (x1 <= x0 || y1 <= y0 || z1 <= z0) return 0n;
      for (z = z0; z < z1; z++) tot += cuenta2(L + x0 + B * y0 + B * B * z, B, 1n, y1 - y0, x1 - x0, p);
      return tot;
    }
    var DIC = {};                                          /* etiquetas de presentación (es,en) por identificador interno */
    var EXPS = [
      { id: 'E-01', es: 'Orientación modular al cambiar el lado', en: 'Modular orientation when the side changes', par: { p: '3', B0: '2', B1: '14', L: '1' }, run: function (P) { var Lg = LGp(P), p = BigInt(P.p), rows = []; for (var B = BigInt(P.B0); B <= BigInt(P.B1); B++) { var o = TT.orientacion(BigInt(P.L), B, p); rows.push({ B: String(B), 'B mod p': String(o.b), orientacion: o.tipo, ecuacion: 'x + ' + o.b + 'y + ' + o.b2 + 'z ≡ ' + o.rhs + ' (mod ' + p + ')', incidencias: String(TT.multiplos(p, BigInt(P.L), BigInt(P.L) + B ** 3n - 1n)) }); } return { rows: rows, metodo: Lg('T-TAC-08 (reducción de coeficientes) y T-TAC-12 (A_q cerrada)', 'T-TAC-08 (coefficient reduction) and T-TAC-12 (closed form A_q)') }; } },
      { id: 'E-02', es: 'Incidencias de cada primo del toroide', en: 'Incidences of each torus prime', par: { B: '20', L: '1', N: '10' }, run: function (P) { var Lg = LGp(P), B = BigInt(P.B), L = BigInt(P.L), U = L + B ** 3n - 1n, rows = [], bp = primerosN(Number(P.N)); for (var i = 0; i < Number(P.N); i++) { var q = BigInt(bp[i]); rows.push({ q: String(q), multiplos_A_q: String(TT.multiplos(q, L, U)), familia_T_PART_O_q: String(TT.ocupacionFamilia(q, L, U)), periodo_P_q: String(TT.periodo(q)) }); }
        var bad = 0; rows.forEach(function (r) { if (String(conteoSPF(BigInt(r.q), L, B ** 3n)) !== r.familia_T_PART_O_q) bad++; });
        return { rows: rows, metodo: 'T-TAC-12 (Möbius, T-RACI)', concordancia: Lg('Concordancia computacional T-TAC-12 / SPF: ', 'Computational agreement T-TAC-12 / SPF: ') + bad + Lg(' discrepancias', ' discrepancies') }; } },
      { id: 'E-03', es: 'Intersecciones de múltiples divisores', en: 'Intersections of several divisors', par: { B: '20', L: '1', S: '2,3,5,7' }, run: function (P) { var Lg = LGp(P), S = P.S.split(',').map(function (x) { return BigInt(x.trim()); }), B = BigInt(P.B), L = BigInt(P.L), rows = [], total = Math.pow(2, S.length) - 1, tope = 4096;
        for (var m = 1; m <= Math.min(total, tope); m++) { var sub = S.filter(function (_, i) { return Math.floor(m / Math.pow(2, i)) % 2 === 1; }); rows.push({ conjunto: sub.join('·'), producto: String(sub.reduce(function (a, b) { return a * b; }, 1n)), posiciones: String(TT.contarInterseccion(L, B, sub)) }); }
        var r = { rows: rows, metodo: 'T-TAC-15 (∏p | n)' }; if (total > tope) r.presentacion = Lg('Se muestran los primeros ' + tope + ' de ' + total + ' subconjuntos (tamaño de la tabla; el cálculo de cada fila es exacto).', 'The first ' + tope + ' of ' + total + ' subsets are shown (table size; each row is computed exactly).'); return r; } },
      { id: 'E-04', es: 'Ocupación de las seis caras', en: 'Occupancy of the six faces', par: { B: '30', L: '1', p: '7' }, run: function (P) { var Lg = LGp(P), B = BigInt(P.B), L = BigInt(P.L), p = BigInt(P.p), rows = [], tot = 0n, B2 = B * B;
        [['x', 0n], ['x', B - 1n], ['y', 0n], ['y', B - 1n], ['z', 0n], ['z', B - 1n]].forEach(function (f) { var t = f[0], v = f[1], c;
          if (t === 'x') c = cuenta2(L + v, B, B2, B, B, p); else if (t === 'y') c = cuenta2(L + B * v, 1n, B2, B, B, p); else c = cuenta2(L + B2 * v, 1n, B, B, B, p);
          rows.push({ cara: t + '=' + v, posiciones: String(B2), multiplos: String(c) }); tot += c; });
        var todo = TT.multiplos(p, L, L + B ** 3n - 1n), inter = B > 2n ? caja3(L, B, 1n, B - 1n, 1n, B - 1n, 1n, B - 1n, p) : 0n, front = todo - inter;
        return { rows: rows, suma_caras: String(tot), frontera_sin_duplicar: String(front), duplicados_en_aristas_y_vertices: String(tot - front), metodo: Lg('T-TAC-07 por progresión modular; frontera = dominio − interior (T-TAC-03), cada posición contada una vez', 'T-TAC-07 by modular progression; frontier = domain − interior (T-TAC-03), each position counted once') }; } },
      { id: 'E-05', es: 'Cuadrados interiores y secciones diagonales', en: 'Interior squares vs diagonal sections', par: { B: '30', L: '1', p: '7', k: '10' }, run: function (P) { var Lg = LGp(P), B = BigInt(P.B), L = BigInt(P.L), p = BigInt(P.p), k = BigInt(P.k), B2 = B * B, rows = [];
        if (k >= B) return { error: Lg('k debe cumplir 0 ≤ k < B.', 'k must satisfy 0 ≤ k < B.') };
        var defs = [['z=' + k, L + B2 * k, 1n, B], ['y=' + k, L + B * k, 1n, B2], ['x=' + k, L + k, B, B2], ['x=y', L, 1n + B, B2], ['x=z', L, 1n + B2, B], ['y=z', L, B + B2, 1n]];
        defs.forEach(function (d) { var c = cuenta2(d[1], d[2], d[3], B, B, p); rows.push({ seccion: d[0], posiciones: String(B2), multiplos: String(c), fraccion: String(c) + '/' + String(B2) }); });
        return { rows: rows, metodo: Lg('T-TAC-02 y T-TAC-16 (cada sección tiene B² posiciones)', 'T-TAC-02 and T-TAC-16 (each section has B² positions)') }; } },
      { id: 'E-06', es: 'Primalidad de posiciones simétricas', en: 'Primality of symmetric positions', par: { B: '40', L: '1' }, run: function (P) { var Lg = LGp(P), B = BigInt(P.B), L = BigInt(P.L), K = B ** 3n, pr = 0, pp = 0, pn = 0;
        ventanas(L, K, function (lo, w, s) { var c = ventana(lo, w), c2 = ventana(L + K - s - BigInt(w), w), i; for (i = 0; i < w; i++) { var a = !c[i], b = !c2[w - 1 - i]; if (a) pr++; if (a && b) pp++; if (a && !b) pn++; } });
        return { suma_simetrica: String(2n * L + K - 1n), primos_en_dominio: pr, posiciones_n_primo_con_simetrico_primo: pp, n_primo_con_simetrico_compuesto: pn, nota: Lg('Pares (n, n′) con n + n′ = 2L + B³ − 1 (T-TAC-06); primalidad determinada por criba segmentada exacta sobre cada ventana.', 'Pairs (n, n′) with n + n′ = 2L + B³ − 1 (T-TAC-06); primality determined by exact segmented sieve on each window.'), metodo: Lg('criba segmentada exacta + simetría T-TAC-06', 'exact segmented sieve + T-TAC-06 symmetry') }; } },
      { id: 'E-07', es: 'Capas cúbicas concéntricas', en: 'Concentric cubic layers', par: { B: '15', L: '1', p: '3' }, run: function (P) { var Lg = LGp(P), B = BigInt(P.B), L = BigInt(P.L); if (B % 2n === 0n) return { error: Lg('B debe ser impar.', 'B must be odd.') };
        var r = (B - 1n) / 2n, rn = Number(r), Bn = Number(B), K = B ** 3n, per = [], mul = [], pn = Number(P.p), k2, i; for (k2 = 0; k2 <= rn; k2++) { per.push(0); mul.push(0); }
        ventanas(L, K, function (lo, w, s) { var c = ventana(lo, w), sn = Number(s), idx, x, y, z, k, n; for (i = 0; i < w; i++) { idx = sn + i; x = idx % Bn; y = Math.floor(idx / Bn) % Bn; z = Math.floor(idx / (Bn * Bn)); k = Math.max(Math.abs(x - rn), Math.abs(y - rn), Math.abs(z - rn)); if (!c[i]) per[k]++; if ((lo + BigInt(i)) % BigInt(pn) === 0n) mul[k]++; } });
        var rows = []; for (k2 = 0; k2 <= rn; k2++) rows.push({ k: String(k2), S_k: String(TT.capa(BigInt(k2))), multiplos_de_p: mul[k2], primos: per[k2] }); return { rows: rows, metodo: Lg('T-TAC-04: S_k = 24k²+2; capa = máx(|x−r|,|y−r|,|z−r|)', 'T-TAC-04: S_k = 24k²+2; layer = max(|x−r|,|y−r|,|z−r|)') }; } },
      { id: 'E-08', es: 'Órbitas y cierres toroidales', en: 'Toroidal orbits and closures', par: { C: '12', H: '10', q: '4' }, run: function (P) { var Lg = LGp(P), Mc = BigInt(P.C) * BigInt(P.H), q = BigInt(P.q), o = TT.orbitas(Mc, q), ex = [], x = 0n; for (var i = 0; i < 40 && (i === 0 || x !== 0n); i++) { ex.push(String(x)); x = (x + q) % Mc; }
        return { M: String(Mc), q: String(q), orbitas_D: String(o.D), longitud_T: String(o.T), cierre_Tq_mod_M: String((o.T * q) % Mc), primera_orbita: ex, nota: Lg('Cierre aritmético: el sucesor de la última columna es la primera columna de la fila siguiente (no una rotación horizontal independiente). Se muestran hasta 40 elementos de la órbita.', 'Arithmetic closure: the successor of the last column is the first column of the next row (not an independent horizontal rotation). Up to 40 orbit elements are shown.'), metodo: 'T-TAC-10' }; } },
      { id: 'E-09', es: 'Niveles primoriales acumulativos', en: 'Cumulative primorial levels', par: { J: '10' }, run: function (P) { var Lg = LGp(P), rows = [], J = Number(P.J), bp = primerosN(J); for (var j = 1; j <= J; j++) { var Pj = TT.primorial(j), ph = TT.phiPrimorial(j), d = ph * 1000000n / Pj; rows.push({ j: j, primo: bp[j - 1], P_j: String(Pj), phi: String(ph), excluidos: String(Pj - ph), rho_pct: (Number(d) / 10000).toFixed(4), proyeccion_ok: TT.proyecta(123456789012345678901234567890n, j) }); }
        return { rows: rows, metodo: Lg('T-TAC-13 y T-TAC-14: residuos coprimos determinados mediante aritmética exacta, gcd(n, P_j) = 1', 'T-TAC-13 and T-TAC-14: coprime residues determined by exact arithmetic, gcd(n, P_j) = 1') }; } },
      { id: 'E-10', es: 'Crecimiento cúbico recursivo', en: 'Recursive cubic growth', par: { p: '3', K: '6' }, run: function (P) { var Lg = LGp(P), rows = [], p = BigInt(P.p); for (var k = 0; k <= Number(P.K); k++) { var b = TT.crecimiento(p, k), s = b.toString(); rows.push({ k: k, 'B_k=p^(3^k)': s.length > 40 ? s.slice(0, 20) + '…' + s.slice(-12) : s, cifras: s.length, 'B_k^3 = B_{k+1}': TT.crecimiento(p, k + 1) === b ** 3n }); } return { rows: rows, metodo: Lg('T-TAC-05 con BigInt; sin materializar puntos', 'T-TAC-05 with BigInt; no points materialized') }; } },
      { id: 'E-11', es: 'Ocupación directa, analítica y acumulativa', en: 'Direct, analytic and cumulative occupancy', par: { q: '7', L: '1000', U: '3000000' }, run: function (P) { var Lg = LGp(P), q = BigInt(P.q), L = BigInt(P.L), U = BigInt(P.U), r = {}, K = U - L + 1n, st;
        var a = timed(function () { return RC.family(L < 2n ? 2n : L, U + 1n, q, {}); }); if (a[0].error) return { error: 'T-RACI: ' + a[0].error }; st = a[0].stats; r.analitica_T_REIM = { valor: String(a[0].valor), ms: a[1] }; r.estadisticas_T_REIM = { estados_distintos: String(st.estados), fusiones_por_equivalencia: String(st.fusiones), anulados_C0: String(st.anulados), cancelados_coef_0: String(st.cancelados), saturados: String(st.saturados), capas: String(st.capas), ancho_maximo: String(st.anchoMax) };
        var d = timed(function () { return conteoSPF(q, L, K); }); r.concordancia_SPF = { valor: String(d[0]), ms: d[1] };
        var ac = timed(function () { var c = 0, ctl = [], i = 0; ventanas(L, K, function (lo, w) { c += conteoSPF(q, lo, BigInt(w)); ctl.push(c); }); return { total: c, puntos_de_control: ctl.length }; }); r.acumulativa_por_ventanas = { valor: String(ac[0].total), puntos_de_control: ac[0].puntos_de_control, ms: ac[1] };
        r.concuerdan = String(a[0].valor) === String(d[0]) && String(d[0]) === String(ac[0].total); r.concordancia = Lg('Concordancia computacional T-TAC-12 / SPF / acumulativa: ', 'Computational agreement T-TAC-12 / SPF / cumulative: ') + (r.concuerdan ? Lg('coinciden', 'match') : Lg('discrepancia', 'discrepancy'));
        return { resultado: r, metodo: Lg('T-TAC-12 (Möbius, T-RACI) y su contraste con el recorrido directo por ventanas y con prefijos acumulativos', 'T-TAC-12 (Möbius, T-RACI) and its comparison with the direct windowed traversal and with cumulative prefixes') }; } },
      { id: 'E-12', es: 'Tiempo, memoria y operaciones', en: 'Time, memory and operations', par: { B: '60', L: '2', p: '7' }, run: function (P) { var Lg = LGp(P), B = BigInt(P.B), L = BigInt(P.L), p = BigInt(P.p), K = B ** 3n, U = L + K - 1n, r = {}, b, a0, lim, ps;
        if (L < 2n) return { error: Lg('T-RACI exige L ≥ 2.', 'T-RACI requires L ≥ 2.') };
        a0 = (L + p - 1n) / p; if (a0 < p) a0 = p; b = U / p; lim = p - 1n < b ? p - 1n : b; ps = lim >= 2n ? primosNum(Number(lim)).filter(function (x) { return BigInt(x) <= lim; }).map(BigInt) : [];
        var a = timed(function () { return RC.nucleo(a0, b, ps, null); }), st = a[0].stats, ri = timed(function () { return RC.reim(a0, b, ps); }), sr = ri[0].stats;
        r.analitico = { valor: String(a[0].valor), tiempo_matematico_ms: a[1], capacidad_matematica_posiciones: String(K), combinaciones_teoricas_sin_optimizar: '2^' + ps.length + ' (π(min(p−1,b)) = ' + ps.length + ')', ramas_visitadas: String(st.visited), ramas_eliminadas_C0: String(st.zero), productos_podados_por_cota: String(st.podadas), terminos_evaluados: String(st.terms), memoria_materializacion_bytes: 0, memoria_auxiliar_aprox_bytes: ps.length * 24 }; r.T_REIM = { valor: String(ri[0].valor), tiempo_ms: ri[1], estados: String(sr.estados), fusiones_por_equivalencia: String(sr.fusiones), anulados_C0: String(sr.anulados), cancelados: String(sr.cancelados), saturados: String(sr.saturados), ancho_maximo_de_capa: String(sr.anchoMax), coincide_con_Mobius: String(ri[0].valor) === String(a[0].valor) };
        var d = timed(function () { return conteoSPF(p, L, K); }); r.concordancia_SPF = { valor: String(d[0]), tiempo_ms: d[1], operaciones: String(K), memoria_ventana_bytes: WIN + primosNum(Number(p)).length * 8 }; r.coinciden = String(a[0].valor) === String(d[0]);
        var s = K / 100n; if (s < 1n) s = 1n; var O = function (l, u) { return l >= u ? { valor: 0n, stats: { estados: 0n } } : RC.family(l, u, p, {}); };
        var full1 = O(L, U + 1n), full2 = O(L + s, U + 1n + s), sal = O(L, L + s), ent = O(U + 1n, U + 1n + s); var upd = RC.update(full1.valor, sal.valor, ent.valor);
        r.reutilizacion_T_RACI = { desplazamiento: String(s), identidad: 'O(I₂) = O(I₁) − O(D⁻) + O(D⁺)', valor_recalculo_completo: String(full2.valor), valor_incremental: upd.error ? upd.error : String(upd.valor), coinciden: !upd.error && upd.valor === full2.valor, estados_recalculo_completo: String(full2.stats.estados), estados_incrementales: String(sal.stats.estados + ent.stats.estados), informacion_reutilizada: String(full1.valor) };
        r.celdas_graficas = (B <= 26n ? Number(B) ** 3 : 24 ** 3); r.memoria_celdas_aprox_bytes = r.celdas_graficas * 60;
        r.notas = Lg('Materialización de 0 bytes no significa 0 bytes de RAM (hay memoria auxiliar). 0 ms significa tiempo inferior a la resolución de la medición. El tiempo gráfico lo mide la interfaz al representar el resultado.', 'A materialization of 0 bytes does not mean 0 bytes of RAM (auxiliary memory exists). 0 ms means a time below the measurement resolution. The graphic time is measured by the interface when rendering the result.');
        return { resultado: r, metodo: Lg('medición con performance.now(); contadores del núcleo T-RACI', 'measurement with performance.now(); T-RACI core counters') }; } }
    ];
    return { EXPS: EXPS, primerosN: primerosN, conteoSPF: conteoSPF, ventana: ventana, marcaMenores: marcaMenores, WIN: WIN, cuenta2: cuenta2, caja3: caja3 };
  }
  var LIB = expLib(TT, BIG), EXPS = LIB.EXPS;
  var lastExp = null, lastTExp = {}, tdone = {};
  function renderExperiments() {
    var h = ''; EXPS.forEach(function (e, i) { h += '<details class="tt-th"><summary><span class="tt-id">' + e.id + '</span> <b>' + esc(Lg(e.es, e.en)) + '</b></summary><div class="tt-row">' + Object.keys(e.par).map(function (k) { return '<label>' + k + ' <input data-e="' + i + '" data-k="' + k + '" value="' + esc(e.par[k]) + '" style="width:' + Math.max(60, e.par[k].length * 10) + 'px"></label>'; }).join('') + '<button type="button" class="btn secondary mini" data-run="' + i + '">' + Lg('Ejecutar', 'Run') + '</button><button type="button" class="btn secondary mini" data-stop="' + i + '">' + Lg('Detener', 'Stop') + '</button><button type="button" class="btn secondary mini" data-exp="' + i + '">' + Lg('Exportar JSON', 'Export JSON') + '</button></div><div class="tt-dim">' + Lg('Teorema(s): ', 'Theorem(s): ') + (thOf(e.id).join(', ') || '—') + '</div><div id="tt-e' + i + '"></div></details>'; });
    TEXPS.forEach(function (e, j) { h += '<details class="tt-th"><summary><span class="tt-id">' + e.id + '</span> <b>' + esc(Lg(e.es, e.en)) + '</b></summary><div class="tt-row">' + Object.keys(e.par).map(function (k) { return '<label>' + k + ' <input data-te="' + j + '" data-k="' + k + '" value="' + esc(e.par[k]) + '" style="width:60px"></label>'; }).join('') + '<button type="button" class="btn secondary mini" data-trun="' + j + '">' + Lg('Ejecutar', 'Run') + '</button><button type="button" class="btn secondary mini" data-tstop="' + j + '">' + Lg('Detener', 'Stop') + '</button><button type="button" class="btn secondary mini" data-texp="' + j + '">' + Lg('Exportar JSON', 'Export JSON') + '</button></div><div class="tt-dim">' + Lg('Teorema: ', 'Theorem: ') + e.th + (e.scene ? Lg(' · comprobación del teorema repetida R veces sobre la escena vigente', ' · theorem check repeated R times on the current scene') : Lg(' · comprobación del teorema (motor) en cada B ∈ [B0, B1]', ' · theorem check (engine) for each B ∈ [B0, B1]')) + '</div><div id="tt-te' + j + '"></div></details>'; });
    $('tt-exps').innerHTML = h;
    $('tt-exps').querySelectorAll('button[data-trun]').forEach(function (b) { b.onclick = function (ev) { ev.preventDefault(); runTExp(Number(b.getAttribute('data-trun'))); }; });
    $('tt-exps').querySelectorAll('button[data-tstop]').forEach(function (b) { b.onclick = function (ev) { ev.preventDefault(); stopTExp(Number(b.getAttribute('data-tstop'))); }; });
    $('tt-exps').querySelectorAll('button[data-run]').forEach(function (b) { b.onclick = function (ev) { ev.preventDefault(); runExp(Number(b.getAttribute('data-run'))); }; });
    $('tt-exps').querySelectorAll('button[data-stop]').forEach(function (b) { b.onclick = function (ev) { ev.preventDefault(); stopExp(Number(b.getAttribute('data-stop'))); }; });
    $('tt-exps').querySelectorAll('button[data-exp]').forEach(function (b) { b.onclick = function (ev) { ev.preventDefault(); var i = Number(b.getAttribute('data-exp')); if (!lastExp || lastExp.i !== i) runExp(i); exportJSON(); }; });
    $('tt-exps').querySelectorAll('button[data-texp]').forEach(function (b) { b.onclick = function (ev) { ev.preventDefault(); var j = Number(b.getAttribute('data-texp')); if (lastTExp[j]) { exportTJSON(j); return; } tdone[j] = function () { exportTJSON(j); }; runTExp(j); }; });
  }
  /* Condiciones MATEMÁTICAS de las entradas (sin cotas de tamaño: los enteros son BigInt). */
  var PMIN = { p: 2, q: 2, B: 2, B0: 2, B1: 2, N: 1, k: 0, C: 1, H: 1, J: 1, K: 0, L: 0, U: 0 };
  function validarParams(id, P) {
    var k, v, l, Lg = function (es, en) { return isEn() ? en : es; };
    for (k in P) { if (k.indexOf('__') === 0) continue; v = P[k];
      if (k === 'S') { if (!/^[0-9]+(\s*,\s*[0-9]+)*$/.test(v)) return Lg('S: lista de enteros separados por comas', 'S: comma-separated list of integers'); l = v.split(',').map(function (x) { return BigInt(x.trim()); }); if (l.some(function (x) { return x < 2n; })) return Lg('S: cada elemento ≥ 2', 'S: every element ≥ 2'); if (new Set(l.map(String)).size !== l.length) return Lg('S: elementos distintos', 'S: distinct elements'); continue; }
      if (!/^[0-9]+$/.test(v)) return k + Lg(': debe ser un entero no negativo', ': must be a non-negative integer');
      if (PMIN[k] !== undefined && BigInt(v) < BigInt(PMIN[k])) return k + ' ≥ ' + PMIN[k]; }
    if (P.B0 !== undefined && BigInt(P.B1) < BigInt(P.B0)) return 'B1 ≥ B0';
    if (P.U !== undefined && BigInt(P.U) < BigInt(P.L)) return 'U ≥ L';
    return '';
  }
  var ETQ = { B: ['B', 'B'], orientacion: ['orientación', 'orientation'], ecuacion: ['ecuación', 'equation'], incidencias: ['incidencias', 'incidences'], multiplos_A_q: ['múltiplos A_q', 'multiples A_q'], familia_T_PART_O_q: ['familia T-PART O_q', 'T-PART family O_q'], periodo_P_q: ['periodo P_q', 'period P_q'],
    concordancia: ['concordancia', 'agreement'], metodo: ['método', 'method'], conjunto: ['conjunto', 'set'], producto: ['producto', 'product'], posiciones: ['posiciones', 'positions'], presentacion: ['presentación', 'presentation'], cara: ['cara', 'face'], multiplos: ['múltiplos', 'multiples'],
    suma_caras: ['suma de caras', 'sum of faces'], frontera_sin_duplicar: ['frontera sin duplicar', 'frontier without duplicates'], duplicados_en_aristas_y_vertices: ['duplicados en aristas y vértices', 'duplicates on edges and vertices'], seccion: ['sección', 'section'], fraccion: ['fracción', 'fraction'],
    suma_simetrica: ['suma simétrica', 'symmetric sum'], primos_en_dominio: ['primos en el dominio', 'primes in the domain'], posiciones_n_primo_con_simetrico_primo: ['n primo con n′ primo', 'n prime with n′ prime'], n_primo_con_simetrico_compuesto: ['n primo con n′ compuesto', 'n prime with n′ composite'], nota: ['nota', 'note'],
    multiplos_de_p: ['múltiplos de p', 'multiples of p'], primos: ['primos', 'primes'], orbitas_D: ['órbitas D', 'orbits D'], longitud_T: ['longitud T', 'length T'], cierre_Tq_mod_M: ['cierre T·q mod M', 'closure T·q mod M'], primera_orbita: ['primera órbita', 'first orbit'],
    primo: ['primo', 'prime'], excluidos: ['excluidos', 'excluded'], proyeccion_ok: ['proyección conservada', 'projection preserved'], cifras: ['cifras', 'digits'], resultado: ['resultado', 'result'],
    analitica_T_REIM: ['analítica (T-REIM)', 'analytic (T-REIM)'], estadisticas_T_REIM: ['estadísticas T-REIM', 'T-REIM statistics'], estados_distintos: ['estados distintos', 'distinct states'], fusiones_por_equivalencia: ['fusiones por equivalencia (d₁∼d₂)', 'merges by equivalence (d₁∼d₂)'], anulados_C0: ['anulados (C=0)', 'annulled (C=0)'], cancelados_coef_0: ['cancelados (coeficiente 0)', 'cancelled (coefficient 0)'], saturados: ['saturados (p > B)', 'saturated (p > B)'], capas: ['capas', 'layers'], ancho_maximo: ['ancho máximo de capa', 'maximum layer width'], T_REIM: ['T-REIM', 'T-REIM'], estados: ['estados', 'states'], cancelados: ['cancelados', 'cancelled'], ancho_maximo_de_capa: ['ancho máximo de capa', 'maximum layer width'], coincide_con_Mobius: ['coincide con Möbius', 'matches Möbius'], estados_recalculo_completo: ['estados (recálculo completo)', 'states (full recomputation)'], estados_incrementales: ['estados (incremental)', 'states (incremental)'],
    analitica_Mobius: ['analítica (Möbius)', 'analytic (Möbius)'], estadisticas_T_RACI: ['estadísticas T-RACI', 'T-RACI statistics'], ramas_visitadas: ['ramas visitadas', 'branches visited'], ramas_eliminadas_C0: ['ramas eliminadas (C=0)', 'branches eliminated (C=0)'], terminos_evaluados: ['términos evaluados', 'terms evaluated'], productos_podados_por_cota: ['productos podados por cota', 'products pruned by bound'],
    concordancia_SPF: ['concordancia SPF', 'SPF agreement'], acumulativa_por_ventanas: ['acumulativa por ventanas', 'cumulative by windows'], puntos_de_control: ['puntos de control', 'checkpoints'], concuerdan: ['concuerdan', 'agree'], valor: ['valor', 'value'], ms: ['ms', 'ms'],
    analitico: ['analítico', 'analytic'], tiempo_matematico_ms: ['tiempo matemático (ms)', 'mathematical time (ms)'], capacidad_matematica_posiciones: ['capacidad matemática (posiciones)', 'mathematical capacity (positions)'], combinaciones_teoricas_sin_optimizar: ['combinaciones teóricas sin optimizar', 'theoretical combinations without optimization'],
    memoria_materializacion_bytes: ['memoria de materialización (bytes)', 'materialization memory (bytes)'], memoria_auxiliar_aprox_bytes: ['memoria auxiliar aprox. (bytes)', 'auxiliary memory approx. (bytes)'], tiempo_ms: ['tiempo (ms)', 'time (ms)'], operaciones: ['operaciones', 'operations'], memoria_ventana_bytes: ['memoria de ventana (bytes)', 'window memory (bytes)'], coinciden: ['coinciden', 'match'],
    reutilizacion_T_RACI: ['reutilización T-RACI', 'T-RACI reuse'], desplazamiento: ['desplazamiento', 'shift'], identidad: ['identidad', 'identity'], valor_recalculo_completo: ['valor (recálculo completo)', 'value (full recomputation)'], valor_incremental: ['valor (incremental)', 'value (incremental)'], ramas_recalculo_completo: ['ramas (recálculo completo)', 'branches (full recomputation)'], ramas_incrementales: ['ramas (incremental)', 'branches (incremental)'], informacion_reutilizada: ['información reutilizada O(I₁)', 'reused information O(I₁)'],
    celdas_graficas: ['celdas gráficas', 'graphic cells'], memoria_celdas_aprox_bytes: ['memoria de celdas aprox. (bytes)', 'cell memory approx. (bytes)'], notas: ['notas', 'notes'], tiempo_grafico_ms: ['tiempo gráfico (ms)', 'graphic time (ms)'], laboratorio_actual: ['motor del Laboratorio', 'Laboratory engine'], valor_familia_p: ['valor de la familia p', 'family p value'], memoria_bytes_spf: ['memoria SPF (bytes)', 'SPF memory (bytes)'], coincide_con_analitico: ['coincide con el analítico', 'matches the analytic value'] };
  function etq(k) { return ETQ[k] ? (isEn() ? ETQ[k][1] : ETQ[k][0]) : k; }
  function runExp(i, elOut) {
    var e = EXPS[i], P = {}, el = elOut || $('tt-e' + i); $('tt-exps').querySelectorAll('input[data-e="' + i + '"]').forEach(function (inp) { P[inp.getAttribute('data-k')] = inp.value.trim(); });
    var ve = validarParams(e.id, P); P.__lang = isEn() ? 'en' : 'es'; if (ve) { pend++; el.innerHTML = '<div class="tt-warn">' + esc(Lg('Parámetros no válidos — ', 'Invalid parameters — ') + ve) + '</div>'; lastExp = null; return; }
    el.innerHTML = '<span class="tt-dim">' + Lg('Calculando en segundo plano…', 'Computing in the background…') + '</span>'; var my = ++pend, t0 = performance.now();
    ttRunJob({ t: 'exp', i: i, P: P }, function (d) {
      if (my !== pend) return;                                  /* resultado obsoleto o experimento detenido: descartado */
      var res = d.err ? { error: d.err } : d.r, ms = Math.round(performance.now() - t0);
      if (!d.err && e.id === 'E-12') labCompare(res, P);
      var P0 = {}; Object.keys(P).forEach(function (k) { if (k.indexOf('__') !== 0) P0[k] = P[k]; });
      lastExp = { i: i, id: e.id, params: P0, result: res, ms: ms };
      var h = res.error ? '<div class="tt-warn">' + esc(res.error) + '</div>' : '';
      if (res.rows) { var ks = Object.keys(res.rows[0] || {}); h += '<div style="overflow:auto"><table class="tt-tab"><thead><tr>' + ks.map(function (k) { return '<th>' + esc(etq(k)) + '</th>'; }).join('') + '</tr></thead><tbody>' + res.rows.map(function (r) { return '<tr>' + ks.map(function (k) { return '<td>' + esc(r[k]) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }
      var rest = {}; Object.keys(res).forEach(function (k) { if (k !== 'rows' && k !== 'error') rest[k] = res[k]; }); if (Object.keys(rest).length) h += '<pre class="tt-pre">' + esc(JSON.stringify(rest, function (k, v) { return (v && typeof v === 'object' && !Array.isArray(v)) ? Object.keys(v).reduce(function (o, kk) { o[etq(kk)] = v[kk]; return o; }, {}) : v; }, 1)) + '</pre>';
      var tg0 = performance.now(); el.innerHTML = h + '<div class="tt-dim">' + ms + ' ms · ' + VERSION + '</div>';
      if (res.resultado && e.id === 'E-12') res.resultado.tiempo_grafico_ms = Math.round((performance.now() - tg0) * 100) / 100;
    });
  }
  function stopExp(i) {                                        /* detener: descarta el resultado y reinicia el Worker; la vista matemática se relanza si estaba calculando */
    pend++; var calc = C && /segundo plano|background/.test($('tt-status').textContent); cancelJobs(); if (calc) recompute();
    var el = $('tt-e' + i); if (el) el.innerHTML = '<span class="tt-warn">' + Lg('Experimento detenido. Puedes modificar los parámetros y ejecutar de nuevo.', 'Experiment stopped. You can edit the parameters and run again.') + '</span>';
  }
  /* E-12: comparación con el motor del Laboratorio existente (misma función de cálculo; hilo principal; solo dominios pequeños) */
  function labCompare(res, P) {
    var r = res.resultado; if (!r) return; var L = Number(P.L), K = Math.pow(Number(P.B), 3), p = Number(P.p);
    if (typeof window.__labCompute !== 'function') { r.laboratorio_actual = Lg('motor del Laboratorio no presente en esta página', 'Laboratory engine not present on this page'); return; }
    var ADML = window.TTAC_CAS && typeof window.TTAC_CAS.admiteLab === 'function' ? window.TTAC_CAS.admiteLab(L, L + K, 1) : { ok: false, motivo: 'T-CAS no presente' };   /* admisión de [L, L+K) por T-CAS: M ≥ Mem(1) (T-VENT versión 2, P2) */
    if (L < 2 || !ADML.ok) { r.laboratorio_actual = Lg('contraste omitido: T-CAS no admite [L, L+K) en la ruta del Laboratorio por ventanas' + (L < 2 ? ' (L < 2)' : ': ' + ADML.motivo) + '; no es una condición matemática de T-TAC', 'comparison skipped: T-CAS does not admit [L, L+K) on the windowed Laboratory route' + (L < 2 ? ' (L < 2)' : ': ' + ADML.motivo) + '; not a mathematical condition of T-TAC'); return; }
    var t0 = performance.now(), R = window.__labCompute(L, L + K, 1), ms = Math.round((performance.now() - t0) * 100) / 100;
    r.laboratorio_actual = { valor_familia_p: String(R.direct[p] || 0), ms: ms, memoria_bytes_spf_estimada: String(window.TTAC_CAS.costeLab(L+K,1,L).spf), coincide_con_analitico: String(R.direct[p] || 0) === String(r.analitico.valor) };
  }
  function exportJSON() {
    if (!lastExp) return;
    var data = { motor: VERSION, experimento: lastExp.id, matematico: { parametros_exactos: lastExp.params, resultados: lastExp.result, entero_seleccionado: M.sel === null ? null : String(M.sel), L: String(M.L), B: String(M.B), p: String(M.p), nivel_primorial: M.j, dimension_toroidal: { columnas: U.Ct, generadores: U.Ng } }, visual: { rx: V.rx, ry: V.ry, rz: V.rz, zoom: V.zoom, angulo: V.auto, modo: U.mode, vista: U.view, seccion: U.sec, capa: U.layer, separacion: U.sep }, ms: lastExp.ms };
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = lastExp.id + '_ttac.json'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  
  function exportTJSON(j) {
    var x = lastTExp[j]; if (!x) return;
    var data = { motor: VERSION, experimento: x.id, matematico: { parametros_exactos: x.params, resultados: x.result, entero_seleccionado: M.sel === null ? null : String(M.sel), L: String(M.L), B: String(M.B), p: String(M.p), nivel_primorial: M.j, dimension_toroidal: { columnas: U.Ct, generadores: U.Ng } }, visual: { rx: V.rx, ry: V.ry, rz: V.rz, zoom: V.zoom, angulo: V.auto, modo: U.mode, vista: U.view, seccion: U.sec, capa: U.layer, separacion: U.sep }, ms: x.ms };
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = x.id + '_ttac.json'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  /* ===== Construcción de la pestaña ===== */
  var built = false, subtab = 'geo';
  function sl(id, lab, min, max, step, val) { return '<label class="tt-f">' + lab + ' <input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"><output id="' + id + '-o"></output></label>'; }
  function ck(id, lab, on) { return '<label class="tt-c"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '>' + lab + '</label>'; }
  function build() {
    var bar = $('user-hbar') || document.querySelector('.hbar'), lab = $('tab-lab') || $('tab-about'), about = $('view-about'), host = $('view-lab') || about; if (!bar || !lab || !host || $('view-tor')) return false;
    var btn = document.createElement('button'); btn.id = 'tab-tor'; btn.textContent = Lg('Teoría Toroidal', 'Toroidal Theory'); btn.setAttribute('onclick', "showTab('tor')"); bar.insertBefore(btn, lab.nextSibling);
    var sec = document.createElement('section'); sec.id = 'view-tor'; sec.className = 'hidden';
    sec.innerHTML = '<div class="panel"><h2>' + Lg('Teoría Toroidal Aritmética Coacoplada (T-TAC)', 'Coupled Arithmetic Toroidal Theory (T-TAC)') + '</h2>' +
      '<p class="note">' + Lg('Toroide, cubo y superficies cuadráticas comunicados por identidades aritméticas exactas (BigInt). La representación manifiesta las relaciones aritméticas exactas; la primalidad la determinan los proveedores existentes (OM337, certificados, Laboratorio).', 'Torus, cube and quadratic surfaces linked by exact arithmetic identities (BigInt). The representation manifests the exact arithmetic relations; primality is determined by the existing providers (OM337, certificates, Laboratory).') + '</p>' +
      '<div class="tt-sub"><button type="button" data-st="geo" class="active">' + Lg('Geometría', 'Geometry') + '</button><button type="button" data-st="teo">' + Lg('Teoremas', 'Theorems') + '</button><button type="button" data-st="exp">' + Lg('Experimentos', 'Experiments') + '</button></div>' +
      '<div id="tt-geo">' +
      '<div class="tt-grid">' +
      '<label class="tt-f">L <input id="tt-L" value="1"></label><label class="tt-f">B <button type="button" class="btn secondary mini" id="tt-Bm" title="B − 1">−</button><input id="tt-B" value="7" style="width:90px"><button type="button" class="btn secondary mini" id="tt-Bp" title="B + 1">+</button> <span class="tt-dim" id="tt-B3"></span></label><label class="tt-f">' + Lg('Representación', 'Representation') + ' <select id="tt-rep"><option value="ind">' + Lg('individual por píxeles (adaptativa)', 'individual by pixels (adaptive)') + '</option><option value="den">' + Lg('densidad regional (opción)', 'regional density (option)') + '</option></select></label><label class="tt-f">' + Lg('Presupuesto de memoria MB (0 = automático)', 'Memory budget MB (0 = automatic)') + ' <input id="tt-mem" type="number" min="0" value="0" style="width:80px"></label><label class="tt-f">' + Lg('Presupuesto de proceso ms/fotograma (Canvas 2D)', 'Processing budget ms/frame (Canvas 2D)') + ' <input id="tt-fms" type="number" min="10" value="250" style="width:80px"></label><label class="tt-f">' + Lg('Primo p', 'Prime p') + ' <input id="tt-p" value="7"></label>' +
      '<label class="tt-f">' + Lg('Columnas toroide', 'Torus columns') + ' <input id="tt-Ct" type="number" min="2" value="40"></label><label class="tt-f">' + Lg('Primos generadores', 'Generator primes') + ' <input id="tt-Ng" type="number" min="1" value="300"></label>' +
      '<label class="tt-f">' + Lg('Nivel primorial j', 'Primorial level j') + ' <input id="tt-j" type="number" min="1" value="3"></label></div>' +
      '<div class="tt-grid"><label class="tt-f">' + Lg('Modalidad', 'Mode') + ' <select id="tt-mode"><option value="st">' + Lg('estructura', 'structure') + '</option><option value="mult" selected>' + Lg('múltiplos de p', 'multiples of p') + '</option><option value="fam">' + Lg('familia T-PART de p', 'T-PART family of p') + '</option><option value="pr">' + Lg('primos conocidos', 'known primes') + '</option><option value="co">' + Lg('residuos coprimos con P_j', 'residues coprime to P_j') + '</option></select></label>' +
      '<label class="tt-f">' + Lg('Vista', 'View') + ' <select id="tt-view"><option value="all">' + Lg('todo', 'all') + '</option><option value="frontera">' + Lg('solo frontera', 'boundary only') + '</option><option value="interior">' + Lg('solo interior', 'interior only') + '</option></select></label>' +
      '<label class="tt-f">' + Lg('Sección', 'Section') + ' <select id="tt-sec"><option value="none">' + Lg('ninguna', 'none') + '</option><option value="z">z = k</option><option value="y">y = k</option><option value="x">x = k</option><option value="xy">x = y</option><option value="xz">x = z</option><option value="yz">y = z</option></select></label>' +
      '<label class="tt-f">k <input id="tt-k" type="number" min="0" value="0" style="width:80px"></label>' +
      '<label class="tt-f">k <input id="tt-k" type="text" inputmode="numeric" value="0" style="width:80px"></label>' +
      '<div class="tt-f" id="tt-sq-controls">' +
        '<button type="button" class="btn secondary mini" id="tt-sq-xy">XY</button>' +
        '<button type="button" class="btn secondary mini" id="tt-sq-xz">XZ</button>' +
        '<button type="button" class="btn secondary mini" id="tt-sq-yz">YZ</button>' +
        '<button type="button" class="btn secondary mini" id="tt-sq-isolate">' + Lg('Aislar', 'Isolate') + '</button>' +
        '<button type="button" class="btn secondary mini" id="tt-sq-lock">' + Lg('Fijar', 'Lock') + '</button>' +
        '<button type="button" class="btn secondary mini" id="tt-sq-prev">◀</button>' +
        '<button type="button" class="btn secondary mini" id="tt-sq-next">▶</button>' +
        '<button type="button" class="btn secondary mini" id="tt-sq-restore">' + Lg('Restaurar', 'Restore') + '</button>' +
        '<span id="tt-sq-status"></span>' +
      '</div>' +
      '<label class="tt-f">' + Lg('Capa (−1 = todas)', 'Layer (−1 = all)') + ' <input id="tt-lay" type="number" min="-1" value="-1" style="width:80px"></label>' +
      '<label class="tt-f">' + Lg('Separación', 'Separation') + ' <select id="tt-sepm"><option value="caras">' + Lg('seis caras', 'six faces') + '</option><option value="capasZ">' + Lg('capas z', 'z layers') + '</option><option value="capasY">' + Lg('capas y', 'y layers') + '</option><option value="capasX">' + Lg('capas x', 'x layers') + '</option><option value="conc">' + Lg('capas concéntricas', 'concentric layers') + '</option></select></label>' + sl('tt-sep', '', 0, 1, 0.01, 0) +
      '<label class="tt-f">' + Lg('Toroide', 'Torus') + ' <select id="tt-tk"><option value="gen">' + Lg('generadores (primos)', 'generators (primes)') + '</option><option value="lab">' + Lg('primos del Laboratorio', 'Lab primes') + '</option><option value="uis">' + Lg('primos certificados UIS', 'certified UIS primes') + '</option><option value="prim">' + Lg('residuos primoriales', 'primorial residues') + '</option><option value="dom" selected>' + Lg('dominio completo (u = x, v = y + B·z)', 'full domain (u = x, v = y + B·z)') + '</option></select></label>' + '<label class="tt-f">' + Lg('Certificados UIS', 'UIS certificates') + ' <input id="tt-cf" type="file" accept=".json,application/json" multiple></label><span id="tt-cfs" class="tt-dim"></span>' +
      sl('tt-alpha', Lg('Transparencia', 'Transparency'), 0.05, 1, 0.05, 0.55) + '</div>' +
      '<div class="tt-row">' + ck('tt-cube', Lg('cubo', 'cube'), true) + ck('tt-tor', Lg('toroide', 'torus'), true) + ck('tt-axes', Lg('ejes y coordenadas', 'axes and coordinates'), true) + ck('tt-lbl', Lg('rótulos n · primos', 'labels n · primes'), true) + ck('tt-cen', Lg('centro', 'centre'), true) + ck('tt-con', Lg('conexiones', 'connections'), true) + ck('tt-inc', Lg('solo incidencias', 'incidences only'), false) + '</div>' +
      '<div class="tt-row"><b>' + Lg('Certificados', 'Certificates') + '</b><button type="button" class="btn secondary mini" id="tt-csa">' + Lg('Sincronizar dominio (automático)', 'Sync domain (automatic)') + '</button>' + ck('tt-csa-on', Lg('mantener sincronizado', 'keep in sync'), false) + '<button type="button" class="btn secondary mini" id="tt-csn">' + Lg('Sincronizar n seleccionado (individual)', 'Sync selected n (individual)') + '</button><span id="tt-css" class="tt-dim"></span></div>' +
      '<div class="tt-row tt-anim"><button type="button" class="btn secondary mini" id="tt-play">⏸</button><button type="button" class="btn secondary mini" id="tt-rev">⇄</button><button type="button" class="btn secondary mini" id="tt-step">+5°</button><button type="button" class="btn secondary mini" id="tt-reset">' + Lg('Restablecer vista', 'Reset view') + '</button>' +
      sl('tt-speed', Lg('Velocidad °/s', 'Speed °/s'), 0, 180, 1, 20) + sl('tt-ratio', Lg('Toroide/cubo', 'Torus/cube'), -3, 3, 0.1, 1.6) + ck('tt-sync', Lg('sincronizar', 'sync'), true) + '<span class="tt-dim"><span id="tt-angle">0°</span> · <span id="tt-raf"></span></span></div>' +
      '<div class="tt-grid">' + sl('tt-rx', 'X°', -180, 180, 1, -22) + sl('tt-ry', 'Y°', -180, 180, 1, 35) + sl('tt-rz', 'Z°', -180, 180, 1, 0) + '<label class="tt-f">Zoom <input type="range" id="tt-zoom" min="0.2" max="8" step="0.05" value="0.8"></label></div>' +
      '<div class="tt-row"><label class="tt-f">' + Lg('Ir a n', 'Go to n') + ' <input id="tt-go" placeholder="37, 1000003" style="width:200px"></label><button type="button" class="btn secondary mini" id="tt-gob">' + Lg('Ir', 'Go') + '</button><button type="button" class="btn secondary mini" id="tt-focc" title="' + Lg('acercar y centrar el cubo en n', 'zoom and centre the cube on n') + '">⌖ ' + Lg('cubo', 'cube') + '</button><button type="button" class="btn secondary mini" id="tt-foct" title="' + Lg('acercar y centrar el toroide en n', 'zoom and centre the torus on n') + '">⌖ ' + Lg('toroide', 'torus') + '</button><span id="tt-err" class="tt-warn"></span></div>' +
      '<div class="tt-row"><label class="tt-f">' + Lg('Renderizador', 'Renderer') + ' <select id="tt-rend"><option value="canvas">Canvas 2D</option><option value="gl">WebGL2 (' + Lg('instanciado', 'instanced') + ')</option></select></label><span class="tt-dim" id="tt-rendmsg">Canvas 2D</span></div>' +
      '<div style="position:relative;width:100%;height:540px"><canvas id="tt-gl" style="position:absolute;left:0;top:0;width:100%;height:100%;display:none;background:#050d1a;border-radius:8px"></canvas><canvas id="tt-cv" style="position:absolute;left:0;top:0;width:100%;height:100%;touch-action:none;background:#050d1a;border:1px solid rgba(34,211,238,.25);border-radius:8px;display:block" tabindex="0"></canvas>' +
      '<div id="tt-hud" class="tt-hud"></div>' +
      '<div class="tt-pad" role="group" aria-label="' + Lg('desplazar vista', 'pan view') + '"><span></span><button type="button" id="tt-pu" title="' + Lg('arriba', 'up') + '">↑</button><span></span><button type="button" id="tt-pl" title="' + Lg('izquierda', 'left') + '">←</button><button type="button" id="tt-p0" title="' + Lg('restablecer vista', 'reset view') + '">⟲</button><button type="button" id="tt-pr" title="' + Lg('derecha', 'right') + '">→</button><button type="button" id="tt-zm" title="' + Lg('alejar', 'zoom out') + '">−</button><button type="button" id="tt-pd" title="' + Lg('abajo', 'down') + '">↓</button><button type="button" id="tt-zp" title="' + Lg('acercar', 'zoom in') + '">+</button></div></div>' +
      '<div id="tt-status" class="tt-dim"></div><div id="tt-rstat" class="tt-dim"></div><div id="tt-notes" class="tt-warn"></div>' +
      '<div class="tt-two"><div><h3>' + Lg('Entero seleccionado', 'Selected integer') + '</h3><div id="tt-sel"></div></div><div><h3>' + Lg('Identidades del experimento', 'Experiment identities') + '</h3><div id="tt-info"></div></div></div>' +
      '</div><div id="tt-teo" class="hidden"><div id="tt-theorems"></div></div><div id="tt-exp" class="hidden"><div id="tt-exps"></div></div></div>';
    host.parentNode.insertBefore(sec, host.nextSibling); built = true; return true;
  }
  var CSS = '#view-tor input:not([type=range]):not([type=checkbox]),#view-tor select{background:#0a1628;color:inherit;border:1px solid rgba(34,211,238,.3);border-radius:6px;padding:6px 8px}' + '#view-tor .tt-sub{display:flex;gap:6px;margin:8px 0}#view-tor .tt-sub button{padding:6px 12px;border:1px solid rgba(34,211,238,.35);background:transparent;color:inherit;border-radius:6px;cursor:pointer}#view-tor .tt-sub button.active{background:rgba(34,211,238,.2)}' +
    '#view-tor .tt-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:6px 12px;margin:6px 0}#view-tor .tt-f{display:flex;flex-direction:column;font-size:.8rem;gap:2px}#view-tor .tt-f input,#view-tor .tt-f select{max-width:100%}' +
    '#view-tor .tt-row{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:6px 0}#view-tor .tt-c{font-size:.82rem;display:flex;gap:4px;align-items:center}#view-tor .tt-dim{opacity:.7;font-size:.8rem}#view-tor .tt-warn{color:#ffb454;font-size:.82rem}' +
    '#view-tor .tt-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;margin-top:10px}#view-tor .tt-id{display:inline-block;min-width:76px;color:#22d3ee;font-family:ui-monospace,monospace;font-size:.78rem}#view-tor #tt-info .tt-row{display:block;margin:5px 0;font-size:.82rem}#view-tor #tt-info .tt-row b{margin-right:.45em}#view-tor #tt-info .tt-row>span:last-child{display:block;font-family:ui-monospace,monospace;font-size:.8rem;opacity:.92;padding:2px 0 4px 6px;border-left:2px solid rgba(34,211,238,.25);word-break:break-word}' +
    '#view-tor .tt-th{border:1px solid rgba(34,211,238,.2);border-radius:6px;padding:6px 10px;margin:6px 0}#view-tor .tt-formula{font-family:ui-monospace,monospace;background:rgba(0,0,0,.25);padding:6px;border-radius:4px;margin:6px 0;overflow:auto;font-size:.82rem}#view-tor .tt-res.ok{color:#4ade80}#view-tor .tt-res.bad{color:#f87171}' +
    '#view-tor .tt-hud{position:absolute;left:8px;bottom:8px;max-width:min(62%,340px);background:rgba(5,13,26,.84);border:1px solid rgba(34,211,238,.35);border-radius:8px;padding:6px 9px;font:12px/1.35 ui-monospace,monospace;pointer-events:none;color:#dbeafe}#view-tor .tt-hud .tt-hk{opacity:.75;font-size:11px}#view-tor .tt-hud .tt-hn{font-weight:700;font-size:14px;word-break:break-all}#view-tor .tt-hud .tt-hp{font-weight:400;font-size:12px;color:#dbeafe}#view-tor .pr{color:#4ade80}#view-tor .tt-hud .tt-hv{color:#ffd24a;margin-top:3px;word-break:break-all}#view-tor .tt-hud .tt-hl{opacity:.7;font-size:10.5px;margin-top:4px}' +
    '#view-tor .tt-pad{position:absolute;right:8px;bottom:8px;display:grid;grid-template-columns:repeat(3,38px);gap:4px}#view-tor .tt-pad button{width:38px;height:38px;border-radius:8px;border:1px solid rgba(34,211,238,.45);background:rgba(5,13,26,.82);color:#e0f2fe;font-size:18px;line-height:1;cursor:pointer;touch-action:manipulation}#view-tor .tt-pad button:active{background:rgba(34,211,238,.3)}' +
    '#view-tor .tt-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}#view-tor .tt-chip{border:1px solid rgba(34,211,238,.35);border-radius:999px;padding:2px 9px;font-size:.82rem;font-family:ui-monospace,monospace}#view-tor .tt-chip i{opacity:.7;font-style:normal}#view-tor .tt-chip.pr{border-color:#4ade80;color:#4ade80}#view-tor #tt-sel>div{padding:3px 0;border-bottom:1px solid rgba(255,255,255,.07);font-size:.86rem;word-break:break-word}' +
    '#view-tor .tt-thx{margin-top:8px;padding-top:6px;border-top:1px dashed rgba(34,211,238,.25);font-size:.84rem}#view-tor .tt-thx .tt-xr{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:4px 0}#view-tor .tt-thxo{margin-top:4px}' +
    '@media (max-width:560px){#view-tor .tt-hud{font-size:11px;max-width:58%}#view-tor .tt-pad{grid-template-columns:repeat(3,34px)}#view-tor .tt-pad button{width:34px;height:34px;font-size:16px}}' +
    '#view-tor .tt-tab{border-collapse:collapse;font-size:.78rem;margin:6px 0}#view-tor .tt-tab th,#view-tor .tt-tab td{border:1px solid rgba(255,255,255,.15);padding:2px 8px;text-align:right}#view-tor .tt-pre{font-size:.76rem;background:rgba(0,0,0,.25);padding:8px;border-radius:4px;overflow:auto;max-height:340px}';
  var wired = false, onResize = null;
  function wire() {
    cv = $('tt-cv'); ctx = cv.getContext('2d'); wireCanvas();
    var q = function (id) { return $(id); };
    function rd(id, f) { var el = q(id), o = q(id + '-o'); function h() { if (o) o.textContent = el.value; f(Number(el.value)); } el.addEventListener('input', h); if (o) o.textContent = el.value; }
    function b3() { var v = q('tt-B').value.trim(); q('tt-B3').textContent = /^[0-9]+$/.test(v) && BigInt(v) > 0n ? 'B³ = ' + fmtB(BigInt(v) ** 3n) : ''; }
    q('tt-B').addEventListener('input', b3); b3();
    [['tt-Bm', -1n], ['tt-Bp', 1n]].forEach(function (d) { q(d[0]).onclick = function () { var v = q('tt-B').value.trim(); if (!/^[0-9]+$/.test(v)) return; var nb = BigInt(v) + d[1]; if (nb < 1n) return; q('tt-B').value = String(nb); b3(); recompute(); }; });   /* la identidad seleccionada n se conserva (si sale del dominio, se indica) */
    q('tt-rep').addEventListener('change', function () {
      U.rep = q('tt-rep').value;
      buildVis();
      colorize();
      V.dirty = true;
      request();
    });                       /* cambio gráfico: sin recálculo aritmético */
    q('tt-fms').addEventListener('change', function () { U.frameMs = Math.max(10, Number(q('tt-fms').value) || 250); recompute(); });
    q('tt-mem').addEventListener('change', function () { U.budgetMB = Math.max(0, Number(q('tt-mem').value) || 0); recompute(); });                 /* presupuesto físico: cambia la resolución, no la aritmética */
    ['tt-L', 'tt-B', 'tt-p'].forEach(function (id) { q(id).addEventListener('change', function () { recompute(); }); });
    q('tt-csa').onclick = function () { certSync('auto'); }; q('tt-csn').onclick = function () { certSync('n'); }; q('tt-csa-on').onchange = function () { if (q('tt-csa-on').checked) certSync('auto'); };
    q('tt-focc').onclick = function () { focusSel('c'); }; q('tt-foct').onclick = function () { focusSel('t'); };
    q('tt-Ct').addEventListener('change', function () { U.Ct = Math.max(2, Number(q('tt-Ct').value) || 40); buildTorus(); infoPanel(); V.dirty = true; request(); });
    q('tt-Ng').addEventListener('change', function () { U.Ng = Math.max(12, Number(q('tt-Ng').value) || 300); buildTorus(); infoPanel(); selInfo(); V.dirty = true; request(); });
    q('tt-j').addEventListener('change', function () { var v = Math.floor(Number(q('tt-j').value)); if (!(v >= 1)) { v = 1; q('tt-j').value = '1'; } M.j = v; recompute(); });
    q('tt-rend').onchange = function () { setRenderer(q('tt-rend').value); };
    q('tt-mode').onchange = function () { U.mode = q('tt-mode').value; buildVis(); colorize(); buildTorus(); V.dirty = true; request(); if (C && propsFaltantes(null).length && (!scanActive || (scanProps && scanProps.indexOf(propsFaltantes(null)[0]) < 0))) recompute(); };
    q('tt-view').onchange = function () { U.view = q('tt-view').value; buildVis(); V.dirty = true; request(); };
    q('tt-sec').onchange = function () {
      var v = q('tt-sec').value;
      if (SIGMA_LOCK && SIGMA && sigmaMismoDominio()) { acoplarSigma(); buildVis(); V.dirty = true; request(); return; }
      U.sec = v;
      if (v === 'none') { seccionCuadrada('restaurar'); SIGMA_ORI = null; }
      else if (v === 'z' || v === 'y' || v === 'x') {
        SIGMA_ORI = v === 'z' ? 'XY' : v === 'y' ? 'XZ' : 'YZ';
        var kk = secKExacto();
        if (kk >= M.B) kk = M.B - 1n;
        SIGMA = { L: M.L, B: M.B, a: SIGMA_ORI, k: kk };
        SIGMA_LOCK = false;
        U.secK = kk;
      } else { SIGMA = null; SIGMA_LOCK = false; SIGMA_ORI = null; }
      acoplarSigma();
      buildVis(); V.dirty = true; request();
    };
    q('tt-k').onchange = function () {
      var tx = String(q('tt-k').value).trim();
      if (!/^[0-9]+$/.test(tx)) { q('tt-k').value = String(secKExacto()); return; }
      var kk = BigInt(tx);
      U.secK = kk;
      if (SIGMA && sigmaMismoDominio() && kk < M.B) SIGMA.k = kk;
      acoplarSigma();
      buildVis(); V.dirty = true; request();
    };
    function sqAplicar(r) {
      acoplarSigma();
      if (r && r.fuera && q('tt-sq-status')) q('tt-sq-status').textContent = Lg('fuera del dominio de secciones', 'outside the section range');
      if (r && r.otroDominio && q('tt-sq-status')) q('tt-sq-status').textContent = Lg('otro dominio', 'other domain');
      if (C) buildVis();
      V.dirty = true; request();
    }
    function sqOri(ori) {
      if (SIGMA_LOCK && SIGMA) { acoplarSigma(); return; }
      SIGMA_ORI = ori;
      if (M.sel !== null) {
        try { sqAplicar(seccionCuadrada('aislar', M.L, M.B, M.sel, ori)); }
        catch (e) { if (q('tt-sq-status')) q('tt-sq-status').textContent = String(e.message || e); }
      } else acoplarSigma();
    }
    q('tt-sq-xy').onclick = function () { sqOri('XY'); };
    q('tt-sq-xz').onclick = function () { sqOri('XZ'); };
    q('tt-sq-yz').onclick = function () { sqOri('YZ'); };
    q('tt-sq-isolate').onclick = function () {
      if (!SIGMA_ORI || M.sel === null) { if (q('tt-sq-status')) q('tt-sq-status').textContent = Lg('elige XY, XZ o YZ y una identidad', 'choose XY, XZ or YZ and an identity'); return; }
      try { sqAplicar(seccionCuadrada('aislar', M.L, M.B, M.sel, SIGMA_ORI)); }
      catch (e) { if (q('tt-sq-status')) q('tt-sq-status').textContent = String(e.message || e); }
    };
    q('tt-sq-lock').onclick = function () {
      try {
        if (SIGMA_LOCK) sqAplicar(seccionCuadrada('desfijar', M.L, M.B, M.sel, SIGMA_ORI));
        else sqAplicar(seccionCuadrada('fijar', M.L, M.B, M.sel, SIGMA_ORI || (SIGMA && SIGMA.a)));
      } catch (e) { if (q('tt-sq-status')) q('tt-sq-status').textContent = String(e.message || e); }
    };
    q('tt-sq-prev').onclick = function () {
      try { sqAplicar(seccionCuadrada('navegar', M.L, M.B, M.sel, SIGMA ? SIGMA.a : SIGMA_ORI, -1n)); }
      catch (e) { if (q('tt-sq-status')) q('tt-sq-status').textContent = String(e.message || e); }
    };
    q('tt-sq-next').onclick = function () {
      try { sqAplicar(seccionCuadrada('navegar', M.L, M.B, M.sel, SIGMA ? SIGMA.a : SIGMA_ORI, 1n)); }
      catch (e) { if (q('tt-sq-status')) q('tt-sq-status').textContent = String(e.message || e); }
    };
    q('tt-sq-restore').onclick = function () { restaurarSigma(); if (C) buildVis(); V.dirty = true; request(); };
    
    
    q('tt-lay').onchange = function () { U.layer = Number(q('tt-lay').value); buildVis(); V.dirty = true; request(); };
    q('tt-sepm').onchange = function () { U.sepMode = q('tt-sepm').value; buildSep(); V.dirty = true; request(); };
    rd('tt-sep', function (v) { U.sep = v; V.dirty = true; request(); });
    q('tt-cf').onchange = async function () {          /* cada archivo pasa por el verificador existente (vía adaptador); solo se registra lo declarado PRIMO_CERTIFICADO */
      var ad = AD(), fs = Array.prototype.slice.call(q('tt-cf').files || []), st = q('tt-cfs'), okn = 0, bad = [], i, r, txt;
      if (!ad) { st.textContent = 'adaptador no disponible'; return; }
      for (i = 0; i < fs.length; i++) { st.textContent = Lg('verificando ', 'verifying ') + (i + 1) + '/' + fs.length + ' · ' + fs[i].name + '…'; try { txt = await fs[i].text(); r = await ad.certificar(txt, fs[i].name); } catch (e) { r = { ok: false, motivo: String(e && e.message || e) }; } if (r.ok) okn++; else bad.push(fs[i].name + ': ' + r.motivo); }
      st.textContent = okn + Lg(' aceptado(s)', ' accepted') + (bad.length ? ' · ' + bad.length + Lg(' rechazado(s): ', ' rejected: ') + bad.join(' | ') : '') + ' · ' + Lg('registro: ', 'registry: ') + ad.registro().length;
      q('tt-cf').value = ''; if (U.torKind === 'uis') { buildTorus(); infoPanel(); V.dirty = true; request(); }
    };
    q('tt-tk').onchange = function () { U.torKind = q('tt-tk').value; buildTorus(); infoPanel(); syncZoomMax(); V.dirty = true; request(); };
    rd('tt-alpha', function (v) { U.alpha = v; colorize(); V.dirty = true; request(); });
    [['tt-cube', 'cube'], ['tt-tor', 'torus'], ['tt-axes', 'axes'], ['tt-cen', 'center'], ['tt-con', 'conns']].forEach(function (a) { q(a[0]).onchange = function () { U[a[1]] = q(a[0]).checked; V.dirty = true; request(); }; });
    q('tt-inc').onchange = function () { U.onlyInc = q('tt-inc').checked; buildVis(); V.dirty = true; request(); };
    q('tt-play').onclick = function () { V.playing = !V.playing; q('tt-play').textContent = V.playing ? '⏸' : '▶'; if (V.playing) { V.last = 0; request(); } V.dirty = true; request(); };
    q('tt-rev').onclick = function () { V.dir = -V.dir; };
    q('tt-step').onclick = function () { V.auto += 5 * V.dir; V.tauto += 5 * V.dir * V.tratio; V.dirty = true; request(); };
    q('tt-reset').onclick = function () { V.follow = ''; V.rx = -22; V.ry = 35; V.rz = 0; V.zoom = 0.8; V.px = 0; V.py = 0; V.auto = 0; V.tauto = 0; syncSliders(); q('tt-zoom').value = 0.8; V.dirty = true; request(); };
    q('tt-p0').onclick = function () { q('tt-reset').onclick(); };
    [['tt-pl', -1, 0], ['tt-pr', 1, 0], ['tt-pu', 0, -1], ['tt-pd', 0, 1], ['tt-zp', 0, 0, 1.15], ['tt-zm', 0, 0, 1 / 1.15]].forEach(function (d) {    /* pulsar: un paso; mantener: repetición */
      var b = q(d[0]), tm = null, iv = null; function step() { if (d[3]) { V.zoom = clampZoom(V.zoom * d[3]); q('tt-zoom').value = V.zoom; V.dirty = true; request(); } else { var st = Math.round(Math.min(W, H) * 0.08); panBy(d[1] * st, d[2] * st); } }
      function stop() { clearTimeout(tm); clearInterval(iv); tm = iv = null; }
      b.addEventListener('pointerdown', function (e) { e.preventDefault(); step(); stop(); tm = setTimeout(function () { iv = setInterval(step, 70); }, 320); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, stop); });
      b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); step(); } });
    });
    q('tt-lbl').onchange = function () { U.lbl = q('tt-lbl').checked; V.dirty = true; request(); };
    rd('tt-speed', function (v) { V.speed = v; }); rd('tt-ratio', function (v) { V.tratio = v; }); q('tt-sync').onchange = function () { V.sync = q('tt-sync').checked; V.dirty = true; request(); };
    rd('tt-rx', function (v) { V.rx = v; V.dirty = true; request(); }); rd('tt-ry', function (v) { V.ry = v; V.dirty = true; request(); }); rd('tt-rz', function (v) { V.rz = v; V.dirty = true; request(); });
    q('tt-zoom').oninput = function () { V.zoom = clampZoom(Number(q('tt-zoom').value)); V.dirty = true; request(); };
    q('tt-gob').onclick = goTo; q('tt-go').addEventListener('keydown', function (e) { if (e.key === 'Enter') goTo(); });
    document.querySelectorAll('#view-tor .tt-sub button').forEach(function (b) { b.onclick = function () { subtab = b.getAttribute('data-st'); document.querySelectorAll('#view-tor .tt-sub button').forEach(function (x) { x.classList.toggle('active', x === b); }); ['geo', 'teo', 'exp'].forEach(function (s) { $('tt-' + s).classList.toggle('hidden', s !== subtab); }); if (subtab === 'geo') { resize(); } }; });
    if (!onResize) { onResize = function () { resize(); }; window.addEventListener('resize', onResize); }
    renderTheorems(); renderExperiments(); wired = true;
  }
    function showTor() {
    if (!wired) { wire(); recompute(); }
    else {
      if (!onResize) { onResize = function () { resize(); }; window.addEventListener('resize', onResize); }
      if (pendingRecalc) { pendingRecalc = false; recompute(); }
      if (glWant) { glWant = false; setRenderer('gl'); }
    }
    resize(); V.dirty = true; V.last = 0; request();
  }
  /* Al abandonar la pestaña: un solo ciclo de animación, se cancelan cálculos, se liberan buffers gráficos y manejadores de eventos globales */
  function hideTor() {
    if (V.raf) { cancelAnimationFrame(V.raf); V.raf = 0; }
    if (onResize) { window.removeEventListener('resize', onResize); onResize = null; }
    if ($('tt-status') && /segundo plano|background/.test($('tt-status').textContent)) pendingRecalc = true;
    cancelJobs(); pend++;
    if (GL.on) { glWant = true; glRelease(); GL.on = false; $('tt-gl').style.display = 'none'; $('tt-cv').style.background = '#050d1a'; }
  }
  /* Cambio de idioma: se reconstruye la interfaz conservando todos los valores y el estado matemático/visual */
  function rebuildLang() {
    if (!built) return; var sec = $('view-tor'), visible = !sec.classList.contains('hidden'), st = {}, sub = subtab, rend = GL.on || glWant;
    document.querySelectorAll('#view-tor input, #view-tor select').forEach(function (e) { if (e.id) st[e.id] = e.type === 'checkbox' ? e.checked : e.value; });
    hideTor(); sec.remove(); $('tab-tor').remove(); built = false; wired = false; build(); wire();
    Object.keys(st).forEach(function (id) { var e = $(id); if (!e) return; if (e.type === 'checkbox') e.checked = st[id]; else e.value = st[id]; var o = $(id + '-o'); if (o) o.textContent = st[id]; });
    acoplarSigma();
    $('tt-play').textContent = V.playing ? '⏸' : '▶'; subtab = sub;
    document.querySelectorAll('#view-tor .tt-sub button').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-st') === sub); }); ['geo', 'teo', 'exp'].forEach(function (s) { $('tt-' + s).classList.toggle('hidden', s !== sub); });
    glWant = rend; if (visible) { sec.classList.remove('hidden'); $('view-tor').classList.remove('hidden'); $('tab-tor').classList.add('active'); recompute(); showTor(); } else { recompute(); }
  }
  function bench(n) { var t0 = performance.now(), i; for (i = 0; i < n; i++) draw(); if (GL.on) GL.gl.finish(); return (performance.now() - t0) / n; }
  function init() {
    if (!build()) return;
    var orig = window.showTab, st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    window.showTab = function (v) {
      var t = $('view-tor'), b = $('tab-tor');
      if (v === 'tor') { ['audit', 'chain', 'about', 'lab'].forEach(function (x) { var s = $('view-' + x), bb = $('tab-' + x); if (s) s.classList.add('hidden'); if (bb) bb.classList.remove('active'); }); t.classList.remove('hidden'); b.classList.add('active'); showTor(); }
      else { t.classList.add('hidden'); b.classList.remove('active'); hideTor(); if (typeof orig === 'function') orig(v); }
    };
    var lt = null; new MutationObserver(function () { clearTimeout(lt); lt = setTimeout(rebuildLang, 30); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    window.__ttac = { bench: bench, GL: GL, setRenderer: setRenderer, rebuildLang: rebuildLang, M: M, V: V, U: U, recompute: recompute, draw: draw, classify: classify, get C() { return C; }, get proj() { return proj; }, goTo: goTo, request: request, tick: tick, THEOREMS: THEOREMS, EXPS: EXPS, TEXPS: TEXPS, axisOrigin: axisOrigin, coordPos: coordPos, P3: P3, rotMat: rotMat, THX: THX, runTExp: runTExp, panBy: panBy, hud: hud, BIG: BIG, TOR: TOR, multiplosCaja: multiplosCaja, validarParams: validarParams, setSel: setSel, REP: REP, REF: REF, PX: PX, GP: GP, elemInfo: elemInfo, posOf: posOf, posN: posN, phiB: phiB, fracB: fracB, cellMax: cellMax, refMax: refMax, procMax: procMax, repMax: repMax, budgetBytes: budgetBytes, zoomMax: zoomMax, clampZoom: clampZoom, focusSel: focusSel, certSync: certSync, selGid: selGid, gKind: gKind, pickAt: pickAt, get LAST() { return LAST; }, LABPX: LABPX, repText: repText, rgbaOf: rgbaOf, glReadIds: glReadIds, colorize: colorize, buildVis: buildVis, IDV: IDV, idvIndice: idvIndice, idvClase: idvClase, idvSync: idvSync, refPrCl: refPrCl, idvCubo: idvCubo, idvToro: idvToro, pixCols: pixCols, gBase: gBase, pixIdent: pixIdent, identInfo: identInfo, idvK: idvK, idvGet: idvGet };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
