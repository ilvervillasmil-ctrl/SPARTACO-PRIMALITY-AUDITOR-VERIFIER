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

   Recursos: autoridad única en core/administrador_responsabilidades.rs (T-CAS: operaciones tcas_* de core_call).
   Este bloque es el adaptador de plataforma: lee la medida cruda del entorno (sonda que toca páginas) y la comunica al core. Tiempo y energía son
   parámetros de la persona o de AARC (fijarProveedor); sin ellos son ilimitados (+∞) y no se inventan. Resultados de estas funciones son ESTIMACIONES, no disponibilidad física garantizada. */
(function (root) {
  'use strict';
  var EXACTO = typeof module !== 'undefined' && module.exports ? require('./ttac_ccac.js') : root.TTAC_CCAC;
  if (!EXACTO) throw new Error('T-CCAC: núcleo no enlazado');
  var proveedor = null, medida = null;

  /* ---------- recursos físicos ---------- */
  function sonda() {            /* sin deviceMemory: mayor asignación contigua que el entorno concede (duplicando hasta el primer RangeError, tope 2^40), como la sonda de la versión original.
                                   No se escribe la asignación: escribir cada página compromete memoria física hasta el límite de la pestaña y en iOS el sistema
                                   cierra la pestaña antes de que llegue el RangeError. */
    var n = 1048576, ult = 0;
    try { for (;;) { void new Uint8Array(n); ult = n; if (n >= 1099511627776) break; n *= 2; } } catch (e) { /* RangeError: límite hallado */ }
    return ult;
  }
  function entornoFisico() {     /* entorno en que se abre la interfaz: solo lee datos que el entorno expone; no reserva memoria */
    var nav = typeof navigator !== 'undefined' ? navigator : null, ua = nav && nav.userAgent ? String(nav.userAgent) : '';
    var tactil = !!(nav && nav.maxTouchPoints > 1), ios = /iP(hone|ad|od)/.test(ua) || (tactil && /Macintosh/.test(ua));
    var pm = typeof performance !== 'undefined' && performance.memory ? performance.memory : null;
    return { ios: ios, movil: ios || /Android|Mobile|Tablet/i.test(ua), tactil: tactil,
      wasm: typeof WebAssembly !== 'undefined' && typeof WebAssembly.Instance === 'function', worker: typeof Worker !== 'undefined',
      jsHeapSizeLimit: pm && pm.jsHeapSizeLimit > 0 ? pm.jsHeapSizeLimit : null,
      deviceMemory: nav && typeof nav.deviceMemory === 'number' ? nav.deviceMemory : null };
  }
  /* ---------- sonda de coste: datos del hardware H para el modelo de coste, medidos al inicio igual que M ----------
     El procedimiento medido es el mismo que ejecuta una parte (ventana) del recorrido: asignación de c y m,
     tamizado segmentado de la ventana con los primos base hasta √(hi), marcado de los primos menores que p y recorrido de los enteros.
     Para anchos w = 2^a (a desde la resolución del reloj, mientras las muestras quepan en la memoria medida):
       t_total(w) = tiempo mínimo de una parte completa de ancho w
       t_proc(w)  = tiempo del proceso de los w enteros (tamizado, marcado y recorrido)  →  V(p,H) = w / t_proc(w) enteros por ns
       t_aux(w)   = t_total(w) − t_proc(w)                                              →  C_aux(p,H) de preparación, transferencia y consolidación
     C_div = tiempo de preparar la división (lista de primos base y tabla de celdas); C_union = tiempo de consolidar el resultado de una parte.
     Core (tcas_coste_sonda) registra las muestras y decide k*. */
  var costeMedido = null;
  function sondaCoste() {
    var muestras = [], w = 256, mem = Math.max(0, Math.floor(entorno().mem) || 0), i, j, q, st, c = null, m = null, s = 0, tIni = performance.now();
    function primos(lim) { var c0 = new Uint8Array(lim + 1), o = [], x, y; for (x = 2; x <= lim; x++) { if (!c0[x]) { o.push(x); for (y = x * x; y <= lim; y += x) c0[y] = 1; } } return o; }
    var lo0 = 1000003n;
    function parte(w, soloProc) {   /* una parte (ventana) de ancho w: asignación de c y m, tamizado, marcado de primos menores y recorrido */
      var lo = lo0, hi = lo + BigInt(w) - 1n, lim = Math.ceil(Math.sqrt(Number(hi))) + 1, bp = primos(lim), qq = 7;
      if (!soloProc) { c = new Uint8Array(w); m = new Uint8Array(w); } else if (!c || c.length !== w) { c = new Uint8Array(w); m = new Uint8Array(w); c.fill(0); m.fill(0); }   /* el trabajo por entero empieza con c y m ya reservados */
      for (i = 0; i < bp.length; i++) { q = bp[i]; if (q * q > Number(hi)) break; st = Number((BigInt(q) - lo % BigInt(q)) % BigInt(q)); var n0 = q * q - Number(lo); if (n0 > st) st = n0 >= w ? w : n0; for (j = st; j < w; j += q) c[j] = 1; }
      var ps = bp.filter(function (x) { return x < qq; });
      for (i = 0; i < ps.length; i++) { q = ps[i]; st = Number((BigInt(q) - lo % BigInt(q)) % BigInt(q)); for (j = st; j < w; j += q) m[j] = 1; }
      s = 0; for (j = 0; j < w; j++) { if (!c[j]) s++; if (!m[j]) s++; }
      return s;
    }
    function sinRecorrido(w) {   /* la parte con c y m ya reservados, sin el recorrido que consolida */
      var lo = lo0, hi = lo + BigInt(w) - 1n, lim = Math.ceil(Math.sqrt(Number(hi))) + 1, bp = primos(lim);
      if (!c || c.length !== w) { c = new Uint8Array(w); m = new Uint8Array(w); } c.fill(0); m.fill(0);
      for (i = 0; i < bp.length; i++) { q = bp[i]; if (q * q > Number(hi)) break; st = Number((BigInt(q) - lo % BigInt(q)) % BigInt(q)); var n0 = q * q - Number(lo); if (n0 > st) st = n0 >= w ? w : n0; for (j = st; j < w; j += q) c[j] = 1; }
      var ps = bp.filter(function (x) { return x < 7; }); for (i = 0; i < ps.length; i++) { q = ps[i]; st = Number((BigInt(q) - lo % BigInt(q)) % BigInt(q)); for (j = st; j < w; j += q) m[j] = 1; }
    }
    function medir(w, soloProc, repsFijas) {   /* mínimo por parte sobre repeticiones que superan la resolución del reloj */
      var reps = repsFijas || 1, t0, dt, mejor = Infinity, r;
      for (var vuelta = 0; vuelta < (repsFijas ? 2 : 3); vuelta++) {
        if (repsFijas) { t0 = performance.now(); for (r = 0; r < reps; r++) parte(w, soloProc); dt = performance.now() - t0; }
        else do { t0 = performance.now(); for (r = 0; r < reps; r++) parte(w, soloProc); dt = performance.now() - t0; if (dt < 5) reps *= 2; } while (dt < 5 && reps < 1e7);
        if (dt / reps < mejor) mejor = dt / reps;
      }
      return mejor * 1e6;   /* ns por parte */
    }
    try {
      for (;;) {
        if (4 * w > mem / 4) break;                  /* c y m de ancho w ya no caben en la memoria medida */
        var fijo = muestras.length && (+muestras[muestras.length - 1][1]) >= 5e6 ? 1 : 0;
        var nsT = medir(w, false, fijo), nsP = Math.min(medir(w, true, fijo), nsT);
        var reps = 1, t0, dt, mejor = Infinity;
        do { t0 = performance.now(); for (var r2 = 0; r2 < reps; r2++) sinRecorrido(w); dt = performance.now() - t0; if (dt < 5) reps *= 2; } while (dt < 5 && reps < 1e7);
        mejor = dt / reps * 1e6;
        muestras.push([String(w), String(Math.round(nsT)), String(Math.round(nsP)), String(Math.round(mejor))]);
        var rs = AARC ? AARC('tcas_coste_sonda', { muestras: muestras.map(function (q) { return q.join(':'); }).join(',') }) : null;   /* medidas crudas; core deriva V, c0, C_div, C_union y decide si seguir */
        if (!rs || rs.seguir !== '1') break;
        w *= 2;
      }
    } catch (e) { /* RangeError: la muestra ya no cabe */ }
    var r = AARC ? AARC('tcas_coste_sonda', { muestras: muestras.map(function (q) { return q.join(':'); }).join(',') }) : null;
    return { muestras: muestras, respuesta: r };
  }
  function costeEntorno() { if (costeMedido === null) costeMedido = sondaCoste(); return costeMedido; }
  function entorno(remedir) {   /* adaptador: medida cruda del entorno, como la versión original: deviceMemory si el entorno lo expone; si no, la sonda de asignación */
    if (medida && !remedir) return medida;
    var gb = typeof navigator !== 'undefined' && navigator.deviceMemory;
    return (medida = gb ? { mem: gb * 1073741824, fuente: 'deviceMemory', entorno: entornoFisico() } : { mem: sonda(), fuente: 'sonda de asignación', entorno: entornoFisico() });
  }
  function remedir() { return entorno(true); }
  function fijarProveedor(f) { proveedor = typeof f === 'function' ? f : null; }   /* AARC concede: número (bytes M) u objeto { M, Me, Tmax, Emax, P } */
  function recursos() {   /* adaptador: comunica la medida (y la concesión del proveedor, si la hay) y representa lo que decide core (tcas_recursos) */
    function num(x) { return x === null || x === undefined ? NaN : Number(x); }
    var v = proveedor ? proveedor() : null, o = (v && typeof v === 'object') ? v : { M: v }, valida = true, conc = '';
    if (proveedor) {
      var pv = (typeof o.M === 'bigint' || typeof o.M === 'string' && /^[0-9]+$/.test(o.M)) ? BigInt(o.M) : num(o.M);
      if (typeof pv === 'bigint' ? pv >= 0n : (pv >= 0 && isFinite(pv))) conc = String(typeof pv === 'bigint' ? pv : Math.floor(pv));
      else { conc = '0'; valida = false; }                                                  /* proveedor presente con respuesta inválida: no se amplía la capacidad */
    }
    var med = String(Math.max(0, Math.floor(entorno().mem) || 0));
    var dem = proveedor ? { medida: med, concedida: conc } : { medida: med, concedida: '' };
    var r = AARC ? AARC('tcas_recursos', dem) : null;
    var ML = r && r.estado === 'RECURSOS' ? BigInt(r.M) : 0n, M = Number(ML);
    if (!valida) { ML = 0n; M = 0; }
    var Me = num(o.Me); Me = Me >= 0 ? Math.floor(Me) : M;                                   /* sin reserva declarada, la retención puede usar M (T-CCAC-06.1 ya descuenta S y J del numerador) */
    var Tm = o.Tmax === undefined || o.Tmax === null ? Infinity : Number(o.Tmax), Em = o.Emax === undefined || o.Emax === null ? Infinity : Number(o.Emax);
    var res={ M:M, Me:Me, Tmax:Tm, Emax:Em, P:o.P===undefined?null:o.P, valida:valida, fuente: r ? r.fuente : 'core no disponible' };
    Object.defineProperty(res,'Mlab',{value:ML});
    return res;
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
  function tcasNat(x) { try { var b = BigInt(typeof x === 'number' ? Math.max(0, Math.floor(x)) : x); return String(b < 0n ? 0n : b); } catch (e) { return '0'; } }
  function capDinamica(p) {         /* 06.1: p = { M, A, S, J, b } — adaptador: decide core (tcas_ccac) */
    var r = AARC ? AARC('tcas_ccac', { consulta: 'dinamica', M: tcasNat(p.M), A: tcasNat(p.A || 0), S: tcasNat(p.S || 0), J: tcasNat(p.J || 0), b: tcasNat(p.b) }) : null;
    return r && r.Cd !== undefined ? Number(r.Cd) : 0;
  }
  function capEstatica(Me, be) { var r = AARC ? AARC('tcas_ccac', { consulta: 'estatica', Me: tcasNat(Me), be: tcasNat(be) }) : null; return r && r.Ce !== undefined ? Number(r.Ce) : 0; }   /* 06.2 — core */
  function retencionCabe(S, Me) { var r = AARC ? AARC('tcas_ccac', { consulta: 'retencion', S: tcasNat(S), Me: tcasNat(Me) }) : null; return !!r && r.cabe === true; }   /* core */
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
  function baseBytes(sb) { var r = AARC ? AARC('tcas_capacidad', { base_hasta: String(BigInt(sb)) }) : null; return r && r.base_bytes !== undefined ? Number(r.base_bytes) : Infinity; }   /* core: tcas_capacidad */
  function baseCabe(sb, disponible) { var r = AARC ? AARC('tcas_capacidad', { base_hasta: String(BigInt(sb)), disponible: String(BigInt(Math.max(0, Math.floor(Number(disponible)) || 0))) }) : null; return !!r && r.base_cabe === true; }
  function capacidadSPF(mproc) { var r = AARC ? AARC('tcas_capacidad', mproc === undefined ? { bytes: String(Float64Array.BYTES_PER_ELEMENT) } : { bytes: String(Float64Array.BYTES_PER_ELEMENT) }) : null; return r ? Number(r.spf) : 0; }   /* core: enteros materializables en UNA etapa con SPF */

  /* ---------- aplicación al recorrido de T-TAC (cubo y toroide) ---------- */
  function acumulador(Kc) {     /* core decide el tipo entero suficiente para un recuento acotado por Kc (tcas_plan con N = 0 devuelve tipo y bytes) */
    var r = AARC ? AARC('tcas_plan', { L: '2', K: '1', G: '1', N: '0', Kc: String(BigInt(Kc)) }) : null;
    return r && r.tipo ? { tipo: r.tipo, bytes: Number(r.bytes_acum) } : { tipo: 'big', bytes: 32 };
  }
  /* ---------- AARC (core/) como autoridad del tamaño de ventana ----------
     core/administrador_responsabilidades.rs compilado tal cual a WebAssembly, con la operación «ventana» (T-VENT versión 2,
     VENT-1 … VENT-3; el comentario formal con premisas, enunciado y demostración vive en core, junto a plan_v2).
     Se lee desde el archivo del repo core/administrador_responsabilidades.wasm (servido por http); este bloque solo acopla:
     escribe la demanda JSON en la memoria del módulo, llama a core_call y lee la respuesta (core_free). Si el módulo no está disponible,
     plan() usa la misma fórmula WIN-9 en JS. */
  var ARCHIVOS_CORE = ['core/administrador_responsabilidades.wasm'];   /* módulo del core, compilado de core/administrador_responsabilidades.rs */
  /* core: el módulo WebAssembly se lee del archivo del repo core/administrador_responsabilidades.wasm (mismo mecanismo de lectura que FILES del auditor) */
  var AARC = (function () {
    try {
      if (typeof WebAssembly === 'undefined') return null;
      /* mismo mecanismo que el auditor (index.html, FILES): se lee el archivo del repo por su ruta relativa a la página */
      var baseC = (typeof document !== 'undefined' && document.baseURI) ? document.baseURI : (self.TTAC_BASE || self.location.href);
      var xr = new XMLHttpRequest(); xr.open('GET', new URL(ARCHIVOS_CORE[0], baseC).href, false); xr.overrideMimeType('text/plain; charset=x-user-defined'); xr.send(null);
      if (xr.status !== 200 && xr.status !== 0) throw new Error('No se pudo cargar ' + ARCHIVOS_CORE[0] + ' (HTTP ' + xr.status + ')');
      var rt = xr.responseText, bytes = new Uint8Array(rt.length); for (var i = 0; i < rt.length; i++) bytes[i] = rt.charCodeAt(i) & 0xff;
      var ex = new WebAssembly.Instance(new WebAssembly.Module(bytes), {}).exports, enc = new TextEncoder(), dec = new TextDecoder();
      function poner(t) { var b = enc.encode(t), p = ex.core_alloc(b.length + 1); var m = new Uint8Array(ex.memory.buffer); m.set(b, p); m[p + b.length] = 0; return [p, b.length + 1]; }
      var llamar = function (op, demanda) {
        var a = poner(op), b = poner(JSON.stringify(demanda)), r = ex.core_call(a[0], b[0]), m = new Uint8Array(ex.memory.buffer), e = r;
        while (m[e]) e++; var txt = dec.decode(m.subarray(r, e)); ex.core_free(r); ex.core_dealloc(a[0], a[1]); ex.core_dealloc(b[0], b[1]);
        return JSON.parse(txt);
      };
      return llamar('acoplamiento', {}).estado === 'ACOPLADO' ? llamar : null;
    } catch (e) { return null; }
  })();

  /* ---------- T-VENT versión 2 · tamaño de ventana por memoria (única autoridad: M concedida por T-CAS) ----------
     Adaptador de acople: la autoridad es core/ (operación «ventana» con «hi»). El texto formal de T-VENT (versión 2)
     está en core/administrador_responsabilidades.rs. Referencia:
       VENT-1  w_B = ⌈β(⌊√hi⌋)/8⌉ ; ρ = ⌈β(hi)/8⌉ ; c = ⌈β(K)/8⌉ ; b_p = w_B
       VENT-2  Mem(w) = w_B·w + ρ·(⌊w/2⌋ + 1) + L + retenido ; L = Σ_{d=1..D} (b_p·ℓ + w_B,d·ℓ) + c·ℓ ; ℓ = w
       VENT-3  X = M − L − ρ ; w_par = 2⌊X/(2w_B + ρ)⌋ ; w_impar = 2⌊(X − w_B)/(2w_B + ρ)⌋ + 1 ; w = máx(w_par, w_impar) ; exige X ≥ w_B
       VENT-5  Op_total(W_t) = Op(s_t, e_t) + C_1(2, ⌊√(e_t − 1)⌋ + 1) (operación «op_ventana» de core), reportado, nunca usado para recortar.
       P2      M ≥ Mem(1); si no, w = 0 → SUSPENDIDA con estado congelado, no cancelación.
       P5      páginas de conteos por familia fuera de la memoria del proceso, o su tamaño sumado a Mem si residen en ella.
     La ventana c y las marcas m de esta ruta son Uint8Array (1 B por entero) y los conteos se acumulan por celda:
     la reserva de VENT-2 es una cota superior de lo que la ruta ocupa. */
  function plan(K, B, G, N, U, mproc, bAcum, L0) {
    /* adaptador: comunica K, G, N, la cota por celda y la medida; core (tcas_plan) decide M, retenido, tipo del acumulador, w (VENT-3) y etapas E = ⌈K/w⌉ */
    var Kb = BigInt(K), Ub = BigInt(U), hi = Ub + 1n, lo = L0 === undefined ? hi - Kb : BigInt(L0), R = recursos();
    var planDemanda = { L: String(lo), K: String(Kb), G: String(G), N: String(N), Kc: '0' };
    if (bAcum) planDemanda.b_acum = String(bAcum);
    var o = { lo: String(lo), hi: String(hi), Tmax: R.Tmax, Emax: R.Emax, Me: R.Me, autoridad: 'core', baseNivel: !baseCabe(isqrtCeil(hi), R.M), prND: false };   /* primos base por niveles solo si la lista base no cabe en M */
    var rv = AARC ? AARC('tcas_plan', planDemanda) : null;
    if (rv && rv.estado === 'PLAN' && rv.coste_sonda === '1') { costeEntorno(); rv = AARC('tcas_plan', planDemanda); }   /* sin datos de coste medidos: medir V(p,H) y C_aux(p,H) y volver a pedir el plan */
    if (!rv || (rv.estado !== 'PLAN' && rv.estado !== 'SUSPENDIDA')) { o.wn = 0; o.wMax = 0; o.etapas = null; o.suspendida = Kb > 0n; o.ret = 0; o.mproc = 0; return o; }
    o.mproc = Number(rv.M); o.S = Number(rv.S); o.J = Number(rv.J); o.A = Number(rv.A); o.ret = Number(rv.retenido); o.tipo = rv.tipo;
    o.wB = Number(rv.w_b || 0); o.niveles = Number(rv.niveles || 0); o.mem1 = rv.mem1; if (rv.mem) o.mem = rv.mem;
    /* ancho de etapa = capacidad que admite la memoria (w_etapa, M(p,k) ≤ M_H), como la capacidad activa de la versión original; el ancho por coste k* (rv.w) no reduce la etapa */
    var wMax = BigInt(rv.w_etapa !== undefined && rv.w_etapa !== null ? rv.w_etapa : rv.w);
    if (rv.estado === 'SUSPENDIDA' || Kb === 0n || wMax < 1n) { o.wn = 0; o.wMax = 0; o.lote = '0'; o.etapas = null; o.suspendida = Kb > 0n; return o; }
    o.wMax = Number(wMax); o.lote = String(wMax); o.wn = Number(wMax < Kb ? wMax : Kb); o.etapas = BigInt(rv.etapas); o.wnTexto = rv.wn;
    return o;
  }
  function proveedorBig(mproc, mp) {   /* M exacta: Mlab si T-CAS la tiene (proveedor BigInt) y no se fuerza mproc */
    if (mproc === undefined) { var r = recursos(); if (r.Mlab !== undefined && r.valida) return BigInt(r.Mlab); }
    return BigInt(Math.max(0, Math.floor(mp) || 0));
  }
  function ventanasCCAC(A, Bp, wMax) { return EXACTO.segmentos(A, Bp, function () { return BigInt(wMax); }); }   /* recorrido por ventanas con el contrato T-CCAC-04; perezoso, memoria O(1) */
  function opVentana(s, e) { if (!AARC) return null; var r = AARC('op_ventana', { s: String(s), e: String(e) }); return r.estado === 'OP' ? r : null; }   /* VENT-5 versión 2: Op_0, niveles y Op_total */
  function ventanaDe(lo, hi, n, w) {   /* VENT-6: t(n) = ⌊(n − lo)/w⌋, [s_t, e_t) */
    if (AARC) { var r = AARC('ventana_de', { lo: String(lo), hi: String(hi), n: String(n), w: String(w) }); if (r.estado === 'VENTANA_DE') return r; }
    lo = BigInt(lo); hi = BigInt(hi); n = BigInt(n); w = BigInt(w); var t = (n - lo) / w, st = lo + t * w, et = st + w < hi ? st + w : hi; return { t: String(t), s: String(st), e: String(et) };
  }

  /* ---------- T-CAS · capacidad de la ruta del Laboratorio (autoridad única) ----------
     Intervalo [a^m, b^m): hi = b^m, lo = a^m, K = hi − lo, r = ⌈√hi⌉, nF ≤ ⌊r/2⌋+1 familias (q primo, q² < hi), nPr ≤ ⌊K/2⌋+1 primos.
     Se presupuestan la tabla de factores, las listas, la criba auxiliar y la vista. */
  // Estimación de referencias y magnitudes. JS no expone el tamaño real de sus objetos.
  function capacidadVentanaLab(hi) { var r = AARC ? AARC('tcas_lab', { consulta: 'ventana', hi: String(BigInt(hi)) }) : null; return r && r.ventana !== undefined ? BigInt(r.ventana) : 0n; }
  function costeLab(b, m, a) {
    var r = AARC ? AARC('tcas_lab', { consulta: 'coste', b: String(b), m: String(m), a: String(a) }) : null;
    if (!r || r.estado !== 'LAB') return { hi: 0n, K: 0n, spf: 0n, exacto: 0n, estimado: 0n, total: 0n };
    return { hi: BigInt(r.hi), K: BigInt(r.K), spf: BigInt(r.spf), exacto: BigInt(r.exacto), estimado: BigInt(r.estimado), total: BigInt(r.total) };
  }
  function admiteLab(a, b, m) {
    try {
      if (![a, b, m].every(Number.isSafeInteger) || a < 2 || b <= a || m < 1) return { ok: false, motivo: 'Use el conteo exacto por ventanas' };
      recursos();
      var r = AARC ? AARC('tcas_lab', { consulta: 'admite', b: String(b), m: String(m), a: String(a) }) : null;
      if (!r || r.estado !== 'LAB') return { ok: false, motivo: 'core no disponible' };
      return { ok: r.ok === true, motivo: r.motivo, concesion: BigInt(r.concesion), coste: BigInt(r.coste) };
    } catch (err) { return { ok: false, motivo: String(err) }; }
  }
  function limiteLab(m, mproc) {
    try {
      recursos();
      var r = AARC ? AARC('tcas_lab', { consulta: 'limite', m: String(m) }) : null;
      if (!r || r.disponible !== true) return { disponible: false, AMAX: 0, BMAX: 0, motivo: r ? (r.motivo || '') : 'core no disponible' };
      return { disponible: true, AMAX: Number(r.AMAX), BMAX: Number(r.BMAX), motivo: '', baseExacta: BigInt(r.base) };
    } catch (err) { return { disponible: false, AMAX: 0, BMAX: 0, motivo: String(err) }; }
  }
  function cpbLab(K, nc, libre, base) {
    var r = AARC ? AARC('tcas_lab', { consulta: 'cpb', K: String(Math.floor(K)), nc: String(nc), libre: String(Math.max(0, Math.floor(libre))), base: String(base) }) : null;
    return r && r.cpb !== null && r.cpb !== undefined ? Number(r.cpb) : null;
  }
  function ventana(bpe, mproc) { var r = AARC ? AARC('tcas_capacidad', { bytes: String(Math.max(1, Math.ceil(bpe))) }) : null; return r ? Number(r.spf) : 0; }   /* core: enteros por ventana en recorridos sin estado retenido relevante */
  function cobertura(tauMs, nsPorEntero) { return nsPorEntero > 0 ? Math.floor(tauMs * 1e6 / nsPorEntero) : null; }   /* enteros alcanzables en el tiempo τ medido */

  /* ---------- simulador de las tres capacidades (reproduce el laboratorio conceptual del texto T-CCAC) ---------- */
  function simular(q) {   /* q = { M, Me, A, b, v, tCong, Tmax, Emax, P } en bytes, elementos/s, s, s, Wh, W ; S = Me ; J = Me (consolidación = retención reservada) */
    var S = q.Me, J = q.Me, Cd = capDinamica({ M: q.M, A: q.A, S: S, J: J, b: q.b }), t = Cd / q.v + q.tCong, e = q.P * t, Cp = procesualConstante(q.Tmax, q.Emax * 3600, t, e);
    var C = acumulativaConstante(Cd, Cp);
    return { activaBytes: q.M - q.A - S - J, Cd: Cd, Ce: S, Cp: Cp, tEtapa: t, C: C, Gamma: Cd > 0 ? extension(C, Cd) : null, energiaWh: Cp * e / 3600 };
  }

  var C = { entorno: entorno, entornoFisico: entornoFisico, fijarProveedor: fijarProveedor, recursos: recursos, proceso: proceso, segmentos: segmentos, cubre: cubre, plegar: plegar,
    capDinamica: capDinamica, capEstatica: capEstatica, retencionCabe: retencionCabe, procesualConstante: procesualConstante, procesual: procesual,
    acumulativa: acumulativa, acumulativaConstante: acumulativaConstante, bitsResultado: bitsResultado, cotaBitsResultado: cotaBitsResultado,
    cotaGarantizada: cotaGarantizada, extension: extension, gamma: gamma, optimizar: optimizar,
    admiteNumber: admiteNumber, baseBytes: baseBytes, baseCabe: baseCabe, capacidadSPF: capacidadSPF, capacidadVentanaLab: capacidadVentanaLab, costeLab: costeLab, admiteLab: admiteLab, limiteLab: limiteLab, cpbLab: cpbLab, acumulador: acumulador, isqrtCeil: isqrtCeil, plan: plan, aarc: AARC, ventanasCCAC: ventanasCCAC, opVentana: opVentana, ventanaDe: ventanaDe, ventana: ventana, cobertura: cobertura, simular: simular,
    maxNumber: Number.MAX_SAFE_INTEGER, remedir: remedir,
    FORMULAS: [['T-CCAC-04', 'Segmentación conservativa'], ['T-CCAC-05', 'Congelación matemática'], ['T-CCAC-06.1', 'Capacidad dinámica'], ['T-CCAC-06.2', 'Capacidad estática'],
      ['T-CCAC-06.3', 'Capacidad procesual'], ['T-CCAC-07', 'Capacidad acumulativa'], ['T-CCAC-08', 'Crecimiento del estado congelado'], ['T-CCAC-09', 'Extensión por retención suficiente'],
      ['T-CCAC-10', 'Coeficiente de extensión'], ['T-CCAC-11', 'Distribución óptima'], ['T-CCAC-13', 'Continuidad sin frontera matemática artificial']] };
  Object.freeze(C);
  if (typeof module !== 'undefined' && module.exports) module.exports = C; else root.TTAC_CAS = C;
})(typeof self !== 'undefined' ? self : this);
