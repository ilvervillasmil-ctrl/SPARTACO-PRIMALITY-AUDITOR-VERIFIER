
/* SPARTACO — T-CCAC · Teorema de Capacidad Computacional Acumulativa Conservativa (módulo propio; no modifica el motor T-TAC ni el de certificación)
   Autor: Ilver Villasmil · VPSI-SPARTACO SECURITY-OMEGA · 2026.  Fórmulas tomadas de su texto T-CCAC (secciones 04 – 11 y 13).
   Principio: la capacidad física determina cuánto se procesa a la vez, no la extensión del dominio matemático.
   Todo límite numérico de la interfaz de T-TAC vive AQUÍ, como fórmula declarada; la interfaz no contiene ninguno.

   Variables:  M_k memoria concedida a la etapa k · A_k memoria auxiliar · S_k = bytes(Q_k) estado congelado, Q_k = (R_k, P_k, V_k) · J_k memoria de consolidación
               b_k bytes por elemento activo · M_e memoria reservada para retención · T_max tiempo · E_max energía · t_k, e_k duración y energía de la etapa k
               D = [A, B) ∩ ℤ dominio · I_k = [s_k, s_{k+1}) ∩ ℤ segmento · ⊕ operador asociativo con neutro e · F operación sobre el dominio · R_k resultado consolidado

   T-CCAC-04  Segmentación conservativa      s_0 = A ;  s_{k+1} = min(B, s_k + c_k) ;  c_k ≥ 1 ;  D = ⨆_{k=0}^{m−1} I_k ;  Σ_{k<m} |I_k| = B − A
   T-CCAC-05  Congelación matemática         R_0 = e ;  R_{k+1} = R_k ⊕ C_k ;  C_k = F(I_k) ;  R_m = ⊕_{k<m} F(I_k) = F(D)   (orden conservado si ⊕ no es conmutativo)
   T-CCAC-06.1 Capacidad dinámica            A_k + S_k + W_k(n) + J_k(n) ≤ M_k ;  W_k(n) = b_k·n ;  C_d(k) = ⌊ (M_k − A_k − S_k − J_k) / b_k ⌋   (numerador ≥ 0, b_k > 0)
   T-CCAC-06.2 Capacidad estática            S_k ≤ M_e ;  C_e = ⌊ M_e / b_e ⌋   (estados de tamaño constante b_e)
   T-CCAC-06.3 Capacidad procesual           C_p = máx{ K : T(K) ≤ T_max, E(K) ≤ E_max, S_k ≤ M_e, M_pico,k ≤ M_k  ∀k<K } ,  T(K) = Σ t_k ,  E(K) = Σ e_k
   T-CCAC-07  Capacidad acumulativa          C_CCAC = Σ_{k<C_p} n_k ,  0 ≤ n_k ≤ C_d(k) ;   si C_d es constante y se usa completa: C_CCAC = C_d · C_p
   T-CCAC-08  Crecimiento del estado         0 ≤ a_i ≤ 2^b − 1 ;  R_N = Σ_{i≤N} a_i ;  L_R(N) = ⌈ log₂( N(2^b − 1) + 1 ) ⌉ ≤ b + ⌈ log₂ N ⌉
   T-CCAC-09  Extensión por retención        W(c) + s + A + J ≤ M ;  K = mín( ⌊T_max / t⌋ , ⌊E_max / e⌋ ) ;  C_CCAC ≥ c · K
   T-CCAC-10  Coeficiente de extensión       Γ_CCAC = C_CCAC / C_simultánea ;  Γ_t = T_referencia / T_CCAC ;  Γ_E = E_referencia / E_CCAC
   T-CCAC-11  Distribución óptima            máx_{ {n_k} } Σ_{k<K} n_k  sujeto a  A_k + S_k + W_k(n_k) + J_k(n_k) ≤ M_k ,  Σ t_k(n_k) ≤ T_max ,  Σ e_k(n_k) ≤ E_max ,  S_k ≤ M_e ,  R_{k+1} = R_k ⊕ F(I_k)
   T-CCAC-13  Continuidad sin frontera       Σ_{k} c_k = +∞  ⇒  ⋃_k I_k = [A, +∞) ∩ ℤ
   Condición de RUTA (no es un teorema de T-CCAC): n admitido por la ruta con Number ⇔ n ≤ 2⁵³ − 1  (x mod q exacto en coma flotante). No es frontera del dominio: los n mayores usan BigInt / auditor.

   Recursos: la memoria se mide (deviceMemory, o sonda de asignación). Hasta que AARC conceda otra cantidad, M = M_total / FRACCION_AUTO. Tiempo y energía son
   parámetros de la persona o de AARC (fijarProveedor); sin ellos son ilimitados (+∞) y no se inventan. Resultados de estas funciones son ESTIMACIONES, no disponibilidad física garantizada. */
(function (root) {
  'use strict';
  var EXACTO = typeof module !== 'undefined' && module.exports ? require('./ttac_ccac.js') : root.TTAC_CCAC;
  if (!EXACTO) throw new Error('T-CCAC: núcleo no enlazado');
  var FRACCION_AUTO = 8;        /* M = M_total/8 mientras ningún proveedor (AARC) conceda otra cantidad: la fracción que la interfaz ya usaba para el Worker */
  var NACUM = 4;                /* acumuladores enteros por celda: múltiplos, familia, primos, coprimos */
  var BYTES_BASE = 8;           /* un Number por primo base */
  var BYTES_SPF = 4;            /* Uint32 por entero en la ruta materializada */
  var proveedor = null, medida = null;

  /* ---------- recursos físicos ---------- */
  function sonda() {            /* sin deviceMemory: mayor asignación contigua que el entorno concede (duplicando hasta el primer RangeError) */
    var n = 1048576, ult = 0;
    try { for (;;) { void new Uint8Array(n); ult = n; if (n >= 1099511627776) break; n *= 2; } } catch (e) { /* RangeError: límite hallado */ }
    return ult;
  }
  function entorno() {
    if (medida) return medida;
    var gb = typeof navigator !== 'undefined' && navigator.deviceMemory;
    return (medida = gb ? { mem: gb * 1073741824, fuente: 'deviceMemory' } : { mem: sonda(), fuente: 'sonda de asignación' });
  }
  function fijarProveedor(f) { proveedor = typeof f === 'function' ? f : null; }   /* AARC concede: número (bytes M) u objeto { M, Me, Tmax, Emax, P } */
  function recursos() {
    function num(x) { return x === null || x === undefined ? NaN : Number(x); }
    var v = proveedor ? proveedor() : null, o = (v && typeof v === 'object') ? v : { M: v }, M = num(o.M), valida = true;
    if (!proveedor) M = Math.floor(entorno().mem / FRACCION_AUTO);                           /* ausencia de proveedor: estimación del entorno */
    else if (M >= 0 && isFinite(M)) M = Math.floor(M);                                       /* concesión válida: finita y no negativa */
    else { M = 0; valida = false; }                                                          /* proveedor presente con respuesta inválida (<0, NaN, null, undefined, ±∞): no se amplía la capacidad */
    var Me = num(o.Me); Me = Me >= 0 ? Math.floor(Me) : M;                                   /* sin reserva declarada, la retención puede usar M (T-CCAC-06.1 ya descuenta S y J del numerador) */
    var Tm = o.Tmax === undefined || o.Tmax === null ? Infinity : Number(o.Tmax), Em = o.Emax === undefined || o.Emax === null ? Infinity : Number(o.Emax);
    return { M: M, Me: Me, Tmax: Tm, Emax: Em, P: o.P === undefined ? null : o.P, valida: valida };
  }
  function proceso() { return recursos().M; }

  /* ---------- T-CCAC-04 · segmentación conservativa ---------- */
  function segmentos(A, B, cfn) {   /* devuelve [lo, hi) BigInt consecutivos; cfn(k, s) = c_k ≥ 1 (BigInt o Number) */
    var out = [], s = BigInt(A), Bb = BigInt(B), k = 0, c, hi;
    while (s < Bb) { c = BigInt(cfn(k, s)); if (c < 1n) throw new Error('T-CCAC-04: c_k debe ser ≥ 1 (suspensión física, no imposibilidad matemática)'); hi = s + c < Bb ? s + c : Bb; out.push([s, hi]); s = hi; k++; }
    return out;
  }
  function cubre(A, B, lista) {     /* ⨆ I_k = [A, B): consecutivos, sin solape ni omisión; Σ|I_k| = B − A */
    var s = BigInt(A), suma = 0n, i;
    for (i = 0; i < lista.length; i++) { if (lista[i][0] !== s || lista[i][1] <= lista[i][0]) return false; suma += lista[i][1] - lista[i][0]; s = lista[i][1]; }
    return s === BigInt(B) && suma === BigInt(B) - BigInt(A);
  }

  /* ---------- T-CCAC-05 · congelación matemática ---------- */
  function plegar(e, oplus, partes) { var R = e, i; for (i = 0; i < partes.length; i++) R = oplus(R, partes[i]); return R; }   /* R_{k+1} = R_k ⊕ C_k, en orden */

  /* ---------- T-CCAC-06 · las tres capacidades ---------- */
  function capDinamica(p) {         /* 06.1: p = { M, A, S, J, b } */
    var num = p.M - p.A - p.S - p.J; if (!(p.b > 0) || num < 0) return 0; return Math.floor(num / p.b);
  }
  function capEstatica(Me, be) { return be > 0 ? Math.floor(Me / be) : 0; }           /* 06.2 */
  function retencionCabe(S, Me) { return S <= Me; }
  function procesualConstante(Tmax, Emax, t, e) {   /* 06.3 / 09 con costes constantes: K = mín(⌊T_max/t⌋, ⌊E_max/e⌋) */
    var kt = t > 0 ? Math.floor(Tmax / t) : Infinity, ke = e > 0 ? Math.floor(Emax / e) : Infinity; return Math.min(kt, ke);
  }
  function procesual(f, lim) {      /* 06.3 general: f(k) = { t, e, S, pico, M }; lim = { Tmax, Emax, Me, hasta } ; C_p = máx K con todas las condiciones ∀k<K */
    var k = 0, T = 0, E = 0, r, hasta = lim.hasta === undefined ? Infinity : lim.hasta;
    while (k < hasta) { r = f(k); T += r.t; E += r.e; if (T > lim.Tmax || E > lim.Emax || r.S > lim.Me || r.pico > r.M) break; k++; }
    return k;
  }

  /* ---------- T-CCAC-07 · capacidad acumulativa ---------- */
  function acumulativa(ns) { var s = 0n, i; for (i = 0; i < ns.length; i++) s += BigInt(ns[i]); return s; }
  function acumulativaConstante(Cd, Cp) { return EXACTO.acumulativaConstante(Cd, Cp); }

  /* ---------- T-CCAC-08 · crecimiento del estado congelado ---------- */
  function bitsResultado(N, b) {    /* ⌈log₂(N(2^b − 1) + 1)⌉ = longitud en bits de N(2^b − 1) */
    var x = BigInt(N) * ((1n << BigInt(b)) - 1n); return x === 0n ? 0 : x.toString(2).length;
  }
  function cotaBitsResultado(N, b) { var n = BigInt(N), l = n <= 1n ? 0 : (n - 1n).toString(2).length; return b + l; }   /* b + ⌈log₂ N⌉ */

  /* ---------- T-CCAC-09 / 10 ---------- */
  function cotaGarantizada(c, Tmax, t, Emax, e) { var K = procesualConstante(Tmax, Emax, t, e); return K === Infinity ? null : BigInt(c) * BigInt(K); }   /* C_CCAC ≥ c·K */
  function extension(Cccac, Csim) { return Number(Cccac) / Number(Csim); }            /* Γ_CCAC */
  function gamma(ref, propio) { return propio > 0 ? ref / propio : null; }            /* Γ_t, Γ_E */

  /* ---------- T-CCAC-11 · distribución óptima del tamaño de etapa ---------- */
  function optimizar(par) {         /* par = { Cd, t(n), e(n), Tmax, Emax }: máx n·K(n), K(n) = mín(⌊T_max/t(n)⌋, ⌊E_max/e(n)⌋), 1 ≤ n ≤ C_d. Búsqueda numérica: barrido geométrico + ascenso local (sin parámetros a mano) */
    var Cd = Math.floor(par.Cd); if (!(Cd >= 1)) return { n: 0, K: 0, cobertura: 0 };
    function val(n) { var K = procesualConstante(par.Tmax, par.Emax, par.t(n), par.e(n)); return K === Infinity ? Infinity : n * K; }
    var mejor = Cd, vm = val(Cd), n, v, paso;
    for (n = Math.floor(Cd / 2); n >= 1; n = Math.floor(n / 2)) { v = val(n); if (v > vm) { vm = v; mejor = n; } if (n === 1) break; }
    for (paso = Math.max(1, Math.floor(mejor / 2)); ; paso = Math.floor(paso / 2)) {
      var mov = true; while (mov) { mov = false; [mejor - paso, mejor + paso].forEach(function (c) { if (c >= 1 && c <= Cd) { var vc = val(c); if (vc > vm) { vm = vc; mejor = c; mov = true; } } }); }
      if (paso <= 1) break; }
    var Kb = procesualConstante(par.Tmax, par.Emax, par.t(mejor), par.e(mejor));
    return { n: mejor, K: Kb, cobertura: vm };
  }

  /* ---------- condición de ruta ---------- */
  function admiteNumber(n) { return EXACTO.admiteNumber(n); }
  function isqrtCeil(n) { n = BigInt(n); if (n < 2n) return n; var x = 1n << BigInt(Math.ceil(n.toString(2).length / 2)), t; while ((t = (x + n / x) >> 1n) < x) x = t; return x * x < n ? x + 1n : x; }   /* ⌈√n⌉ exacto en enteros */
  function baseBytes(sb) { try { return Number(EXACTO.baseBytes(typeof sb === 'bigint' ? sb : BigInt(sb))); } catch (e) { return Infinity; } }   /* cota de bytes de la base de primos hasta sb (núcleo T-CCAC); sb entero exacto */       /* 8·π̂(√U), π̂(x) = x / ln x */
  function baseCabe(sb, disponible) { return baseBytes(sb) <= disponible; }
  function capacidadSPF(mproc) { return Math.floor((mproc === undefined ? proceso() : mproc) / BYTES_SPF); }   /* enteros materializables en UNA etapa con SPF */

  /* ---------- aplicación al recorrido de T-TAC (cubo y toroide) ---------- */
  function acumulador(Kc) {     /* tipo entero suficiente para un recuento acotado por Kc (cota demostrada: cardinalidad de la celda): f64 exacto hasta 2⁵³−1 · u64 hasta 2⁶⁴−1 · big (BigInt) sin cota */
    var k = BigInt(Kc); return k <= 9007199254740991n ? { tipo: 'f64', bytes: 8 } : k <= 18446744073709551615n ? { tipo: 'u64', bytes: 8 } : { tipo: 'big', bytes: 32 };
  }
  function plan(K, B, G, N, U, mproc, bAcum) {
    /* S = NACUM·bAcum·G³ (acumuladores enteros congelados; bAcum = bytes del tipo realmente usado) · J = S (copia de consolidación: el estado vive en la interfaz y en el Worker)
       A = 8·(G+1) (fronteras de la partición) + base de primos (cota del núcleo T-CCAC, con ⌈√U⌉ entero exacto) · b = 2 (c, m) ó 1 (sin primalidad por tamiz) */
    var R = recursos(), mp = mproc === undefined ? R.M : mproc, Kb = BigInt(K), sb = isqrtCeil(BigInt(U)), S = NACUM * (bAcum || 8) * N, J = S, libre = mp - S - J, front = 8 * (G + 1);
    var prND = !baseCabe(sb, libre - front), base = prND ? 0 : baseBytes(sb), Aux = front + base, ret = Aux + S + J, b = prND ? 1 : 2;
    var Cd = Number(EXACTO.capDinamica({ M: Math.floor(mp), A: Math.ceil(Aux), S: S, J: J, b: b })), Ce = capEstatica(R.Me, S), cabeS = retencionCabe(S, R.Me);
    var o = { mproc: mp, Me: R.Me, S: S, J: J, A: Aux, ret: ret, prND: prND, Ce: Ce, retencionCabe: cabeS, Tmax: R.Tmax, Emax: R.Emax };
    if (Kb === 0n || !(Cd >= 1) || !cabeS) { o.wn = 0; o.etapas = null; return o; }
    o.wn = BigInt(Cd) > Kb ? Number(Kb) : Cd; o.etapas = (Kb + BigInt(o.wn) - 1n) / BigInt(o.wn); return o;   /* E = ⌈K / C_d⌉ */
  }

  /* ---------- T-CAS · capacidad de la ruta del Laboratorio (autoridad única) ----------
     Intervalo [a^m, b^m): hi = b^m, lo = a^m, K = hi − lo, r = ⌈√hi⌉, nF ≤ ⌊r/2⌋+1 familias (q primo, q² < hi), nPr ≤ ⌊K/2⌋+1 primos.
     Costes EXACTOS (arreglos tipados, bytes):
       spf                4·hi                       Uint32Array(hi)
       bloque de criba    min(65536, hi)             Uint8Array del recorrido por bloques de compute
       índice de familias 4·(r+1)                    Int32Array (palette.look)
       paleta RGB         3·(nF+1)                   3 × Uint8Array
       conteos            2·8·(nF+1)                 acumulador y temporal (Float64Array)
       puntos de control  8·(nF+1)  (mínimo)         Uint32Array de un solo bloque; el excedente lo asigna cpbLab con lo libre
     Costes ESTIMADOS del entorno JavaScript (arreglos de números, 8 B por elemento):
       lista de primos    8·(⌊K/2⌋+1)                cota demostrada del número de primos
       bases de criba     8·(⌊r/2⌋+1)                primos q ≤ √hi del recorrido por bloques
       transferencia      8·(⌊K/2⌋+1)                copia de la lista de primos al recibir el resultado
     No contabilizados: objetos JavaScript auxiliares (direct, ex, omegaCount, estructuras del motor), cuyo tamaño depende del motor.
     Se suman todos (sin suponer liberación intermedia). Condición de representación: hi ≤ 2^32 − 1 (valores de spf en Uint32). */
  function costeLab(b, m, a) {
    var hi = BigInt(b) ** BigInt(m), lo = BigInt(a) ** BigInt(m), K = hi - lo, r = isqrtCeil(hi), nF = r / 2n + 1n, nc = nF + 1n, pr = K / 2n + 1n;
    var exacto = BigInt(BYTES_SPF) * hi + (hi < 65536n ? hi : 65536n) + 4n * (r + 1n) + 3n * nc + 16n * nc + 8n * nc;
    var estimado = 8n * pr + 8n * (r / 2n + 1n) + 8n * pr;
    return { hi: hi, K: K, exacto: exacto, estimado: estimado, total: exacto + estimado, ancho: hi <= 4294967295n };
  }
  /* admisión de una ejecución concreta (a, b, m) con la concesión vigente: la usan __labCompute, el adaptador y el despacho al Worker */
  function admiteLab(a, b, m) {
    var M, c;
    if (!(a >= 2 && b > a && m >= 1 && Math.floor(a) === a && Math.floor(b) === b && Math.floor(m) === m)) return { ok: false, motivo: 'intervalo inadmisible: se requiere 2 ≤ a < b' };
    try { var rr = recursos(); M = rr.M; if (!rr.valida) return { ok: false, motivo: 'concesión inválida del proveedor' }; } catch (e) { return { ok: false, motivo: 'proveedor de recursos sin respuesta' }; }
    c = costeLab(b, m, a);
    if (!c.ancho) return { ok: false, motivo: 'b^m excede el ancho de 32 bits de la ruta; requiere segmentar' };
    if (c.total > BigInt(M)) return { ok: false, motivo: 'coste ' + c.total + ' B > concesión ' + M + ' B' };
    return { ok: true, motivo: '', concesion: M, coste: c.total };
  }
  function limiteLab(m, mproc) {
    var M;
    try { if (mproc === undefined) { var rr = recursos(); M = rr.valida ? rr.M : 0; } else M = mproc; } catch (e) { return { disponible: false, AMAX: 0, BMAX: 0, motivo: 'proveedor de recursos sin respuesta' }; }
    if (!(M >= 1) || !isFinite(M)) return { disponible: false, AMAX: 0, BMAX: 0, motivo: 'recursos concedidos insuficientes (' + M + ' B)' };
    var Mb = BigInt(Math.floor(M)), lo = 3, hi = 4294967296, mid, c;
    function cabe(b) { c = costeLab(b, m, 2); return c.ancho && c.total <= Mb; }
    if (!cabe(3)) return { disponible: false, AMAX: 0, BMAX: 0, motivo: 'la concesión no cubre el intervalo mínimo 2 ≤ a < b = 3' };
    while (lo < hi) { mid = Math.floor((lo + hi + 1) / 2); if (cabe(mid)) lo = mid; else hi = mid - 1; }   /* mayor b con coste ≤ M (coste monótono en b) */
    return { disponible: true, AMAX: lo - 1, BMAX: lo, motivo: '' };
  }
  // Reserva adicional a costeLab. Los Canvas se estiman a 4 B/píxel RGBA.
  // El saldo admite checkpoints opcionales sin reutilizar la reserva del cálculo.
  function planVistaLab(adm, g) {
    if (!adm.ok) return {ok:false, motivo:adm.motivo};
    var pix = g.s < 6, area = g.W * g.H;
    var tipados = (pix ? 7*g.n + 4*area : 0) + 7*Math.min(g.O, g.K);
    var superficies = 4*((g.bw + g.rw)*g.bh + (pix ? area : 0) +
                         (g.O ? g.ow*g.oh + g.O : 0));
    var extra = tipados + superficies;
    if (!Number.isSafeInteger(extra) || extra < 0)
      return {ok:false, motivo:'geometría inválida / invalid geometry'};
    var total = adm.coste + BigInt(extra), saldo = BigInt(adm.concesion) - total;
    return {ok:saldo >= 0n, tipados:tipados, superficies:superficies, total:total,
      libre:Number(saldo), motivo:total+' B / '+adm.concesion+' B'};
  }
  /* separación de los puntos de control: menor CPB ≥ base con 4·(⌈K/CPB⌉+1)·nc ≤ libre ; null si ni un bloque cabe */
  function cpbLab(K, nc, libre, base) {
    var t = Math.floor(libre / (4 * nc)) - 1; if (!(t >= 1)) return null;
    var c = Math.ceil(K / t); return Math.max(base, c, 1);
  }
  function ventana(bpe, mproc) { var mp = mproc === undefined ? proceso() : mproc; return Math.max(0, Math.floor(mp / bpe)); }   /* enteros por ventana en recorridos sin estado retenido relevante */
  function cobertura(tauMs, nsPorEntero) { return nsPorEntero > 0 ? Math.floor(tauMs * 1e6 / nsPorEntero) : null; }   /* enteros alcanzables en el tiempo τ medido */

  /* ---------- simulador de las tres capacidades (reproduce el laboratorio conceptual del texto T-CCAC) ---------- */
  function simular(q) {   /* q = { M, Me, A, b, v, tCong, Tmax, Emax, P } en bytes, elementos/s, s, s, Wh, W ; S = Me ; J = Me (consolidación = retención reservada) */
    var S = q.Me, J = q.Me, Cd = capDinamica({ M: q.M, A: q.A, S: S, J: J, b: q.b }), t = Cd / q.v + q.tCong, e = q.P * t, Cp = procesualConstante(q.Tmax, q.Emax * 3600, t, e);
    var C = acumulativaConstante(Cd, Cp);
    return { activaBytes: q.M - q.A - S - J, Cd: Cd, Ce: S, Cp: Cp, tEtapa: t, C: C, Gamma: Cd > 0 ? extension(C, Cd) : null, energiaWh: Cp * e / 3600 };
  }

  var C = { entorno: entorno, fijarProveedor: fijarProveedor, recursos: recursos, proceso: proceso, segmentos: segmentos, cubre: cubre, plegar: plegar,
    capDinamica: capDinamica, capEstatica: capEstatica, retencionCabe: retencionCabe, procesualConstante: procesualConstante, procesual: procesual,
    acumulativa: acumulativa, acumulativaConstante: acumulativaConstante, bitsResultado: bitsResultado, cotaBitsResultado: cotaBitsResultado,
    cotaGarantizada: cotaGarantizada, extension: extension, gamma: gamma, optimizar: optimizar,
    admiteNumber: admiteNumber, baseBytes: baseBytes, baseCabe: baseCabe, capacidadSPF: capacidadSPF, costeLab: costeLab, admiteLab: admiteLab, limiteLab: limiteLab, cpbLab: cpbLab, planVistaLab: planVistaLab, acumulador: acumulador, isqrtCeil: isqrtCeil, plan: plan, ventana: ventana, cobertura: cobertura, simular: simular,
    maxNumber: Number.MAX_SAFE_INTEGER, FRACCION_AUTO: FRACCION_AUTO,
    FORMULAS: [['T-CCAC-04', 'Segmentación conservativa'], ['T-CCAC-05', 'Congelación matemática'], ['T-CCAC-06.1', 'Capacidad dinámica'], ['T-CCAC-06.2', 'Capacidad estática'],
      ['T-CCAC-06.3', 'Capacidad procesual'], ['T-CCAC-07', 'Capacidad acumulativa'], ['T-CCAC-08', 'Crecimiento del estado congelado'], ['T-CCAC-09', 'Extensión por retención suficiente'],
      ['T-CCAC-10', 'Coeficiente de extensión'], ['T-CCAC-11', 'Distribución óptima'], ['T-CCAC-13', 'Continuidad sin frontera matemática artificial']] };
  Object.freeze(C);
  if (typeof module !== 'undefined' && module.exports) module.exports = C; else root.TTAC_CAS = C;
})(typeof self !== 'undefined' ? self : this);
