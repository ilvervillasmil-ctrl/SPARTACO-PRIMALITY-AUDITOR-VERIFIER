/* T605 · Núcleo aritmético exacto T-TAC-20 / T-REIM / T-PART / T-CCA y extensión regional.
   Estado reducido de intervalo S = (i, A, B); estado regional S = (i, m) sobre Q_m(D) con D descripción estructural (caja del cubo).
   Toda la aritmética es BigInt. La memoria de estados pertenece a UNA base ordenada de primos (se crea con crearBase).
   Sin tamiz del dominio, sin materializar elementos, sin enumerar divisores ni productos libres de cuadrados. */
(function (root) {
  'use strict';
  function Z(x) { if (typeof x === 'bigint') return x; if (typeof x === 'number' && Number.isSafeInteger(x)) return BigInt(x); if (typeof x === 'string' && /^-?\d+$/.test(x)) return BigInt(x); throw new TypeError('T-REIM: entero exacto requerido'); }
  function fdiv(a, b) { var q = a / b; if (a % b !== 0n && (a < 0n) !== (b < 0n)) q -= 1n; return q; }   /* ⌊a/b⌋ */
  function cdiv(a, b) { return -fdiv(-a, b); }                                                          /* ⌈a/b⌉ */
  function mmod(a, m) { var r = a % m; return r < 0n ? r + (m < 0n ? -m : m) : r; }
  function gcd(a, b) { if (a < 0n) a = -a; if (b < 0n) b = -b; while (b) { var t = a % b; a = b; b = t; } return a; }
  function inverso(a, m) {            /* a⁻¹ mod m, m ≥ 1, gcd(a, m) = 1 */
    if (m === 1n) return 0n;
    var t = 0n, nt = 1n, r = m, nr = mmod(a, m);
    while (nr !== 0n) { var q = r / nr, tmp = nt; nt = t - q * nt; t = tmp; tmp = nr; nr = r - q * nr; r = tmp; }
    if (r !== 1n) throw new RangeError('T-REIM: inverso inexistente');
    return mmod(t, m);
  }
  function isqrt(n) { if (n < 2n) return n < 0n ? null : n; var r = 1n << BigInt(Math.ceil(n.toString(2).length / 2)), t; while ((t = (r + n / r) >> 1n) < r) r = t; return r; }

  /* Σ_{i=0}^{n−1} ⌊(a·i + b)/m⌋, n ≥ 0, m ≥ 1, a y b enteros cualesquiera (reducción euclídea; O(log m) pasos). */
  function floorSum(n, m, a, b) {
    n = Z(n); m = Z(m); a = Z(a); b = Z(b);
    if (n <= 0n) return 0n;
    var res = 0n, qa, qb;
    if (a < 0n || a >= m) { qa = fdiv(a, m); res += qa * n * (n - 1n) / 2n; a -= qa * m; }
    if (b < 0n || b >= m) { qb = fdiv(b, m); res += qb * n; b -= qb * m; }
    for (;;) {
      var y = fdiv(a * n + b, m);
      if (y === 0n) return res;
      var x = y * m - b;
      res += (n - cdiv(x, a)) * y;
      var nb = mmod(-x, a);
      n = y; b = nb; var t = m; m = a; a = t;
      qa = fdiv(a, m); if (qa !== 0n) { res += qa * n * (n - 1n) / 2n; a -= qa * m; }
    }
  }

  /* ===================== Base ordenada de primos con memoria propia ===================== */
  var bases = new Map();
  function esPrimoT(n) { if (n < 2n) return false; if (n % 2n === 0n) return n === 2n; for (var d = 3n; d * d <= n; d += 2n) if (n % d === 0n) return false; return true; }
  function crearBase(primos) {
    var ps = primos.map(Z), i;
    for (i = 0; i < ps.length; i++) { if (!esPrimoT(ps[i])) throw new RangeError('T-REIM: la base exige primos; recibido ' + ps[i]); if (i && ps[i] <= ps[i - 1]) throw new RangeError('T-REIM: la base debe ser estrictamente creciente'); }
    var id = ps.join(',');
    if (bases.has(id)) return bases.get(id);
    var base = { primos: ps, r: ps.length, memo: new Map(), memoReg: new Map(), estados: 0 };
    bases.set(id, base); return base;
  }
  function primerosPrimos(k) { k = Number(k); var out = [], c = 2n; while (out.length < k) { if (esPrimoT(c)) out.push(c); c++; } return out; }
  function primosHasta(lim) {   /* criba de Eratóstenes exacta; índices ≤ lim con lim representable físicamente */
    lim = Z(lim); if (lim < 2n) return [];
    if (lim > 4294967295n) throw new RangeError('T-REIM: la base de primos hasta ' + lim + ' excede la representación física de índices');
    var n = Number(lim), c = new Uint8Array(n + 1), out = [], i, j;
    for (i = 2; i <= n; i++) { if (!c[i]) { out.push(BigInt(i)); if (i * i <= n) for (j = i * i; j <= n; j += i) c[j] = 1; } }
    return out; }
  function primosMenores(q) { q = Z(q); return primosHasta(q - 1n); }

  /* ===================== T-TAC-20: F(i, A, B) sobre A < n ≤ B =====================
     F(i,A,B) = F(i+1,A,B) − F(i+1, ⌊A/p_i⌋, ⌊B/p_i⌋) ; F(i,A,A) = 0 ; F(r+1,A,B) = B − A ; p_i > B ⇒ B − A. */
  function reim(base, A, B, i) {
    A = Z(A); B = Z(B); i = i || 0;
    if (A > B) throw new RangeError('T-TAC-20: A ≤ B requerido');
    if (A === B) return 0n;
    var ps = base.primos;
    if (i >= ps.length) return B - A;
    if (ps[i] > B) return B - A;
    var key = i + '|' + A + '|' + B, hit = base.memo.get(key);
    if (hit !== undefined) return hit;
    var p = ps[i];
    var res = reim(base, A, B, i + 1) - reim(base, fdiv(A, p), fdiv(B, p), i + 1);
    base.memo.set(key, res); base.estados++;
    return res;
  }
  /* H(a, b, W) = F(1, a−1, b): enteros de [a, b] (a ≥ 1) coprimos con el producto de la base. */
  function coprimosIntervalo(base, a, b) { a = Z(a); b = Z(b); if (b < a) return 0n; return reim(base, a - 1n, b, 0); }

  /* ===================== T-PART: familia F_q en [lo, hi) =====================
     L_q = máx(q, ⌈lo/q⌉), U_q = ⌊(hi−1)/q⌋ ; |F_q ∩ [lo,hi)| = #{k : L_q ≤ k ≤ U_q, k sin divisor primo < q}. */
  function limitesFamilia(lo, hi, q) {
    lo = Z(lo); hi = Z(hi); q = Z(q);
    var lower = cdiv(lo, q), Lq = lower > q ? lower : q, Uq = fdiv(hi - 1n, q);
    return { Lq: Lq, Uq: Uq };
  }
  function familyCount(lo, hi, q, baseMenores) {
    lo = Z(lo); hi = Z(hi); q = Z(q);
    if (hi <= lo) return 0n;
    var l = limitesFamilia(lo, hi, q);
    if (l.Uq < l.Lq) return 0n;
    return reim(baseMenores, l.Lq - 1n, l.Uq, 0);
  }

  /* ===================== Proveedores individuales ===================== */
  function isMultiple(n, p) { return Z(n) % Z(p) === 0n; }
  function perteneceFamilia(n, p, menores) { n = Z(n); p = Z(p); if (n < p * p) return false; if (n % p !== 0n) return false; var k = n / p; for (var i = 0; i < menores.length; i++) if (k % Z(menores[i]) === 0n) return false; return true; }
  function esCoprimoBase(n, primos) { n = Z(n); if (n === 0n) return primos.length === 0; for (var i = 0; i < primos.length; i++) if (n % Z(primos[i]) === 0n) return false; return true; }

  /* ===================== Región cúbica: caja [x0,x1) × [y0,y1) × [z0,z1), n = L + x + B·y + B²·z ===================== */
  function caja(L, B, x0, x1, y0, y1, z0, z1) { return { L: Z(L), B: Z(B), x0: Z(x0), x1: Z(x1), y0: Z(y0), y1: Z(y1), z0: Z(z0), z1: Z(z1) }; }
  function cardCaja(c) { var nx = c.x1 - c.x0, ny = c.y1 - c.y0, nz = c.z1 - c.z0; return (nx <= 0n || ny <= 0n || nz <= 0n) ? 0n : nx * ny * nz; }
  function perteneceN(c, n) {   /* n ∈ D_caja ⇔ existe (x,y,z) en la caja con L + x + B y + B² z = n */
    var t = n - c.L; if (t < 0n) return 0n; var B = c.B, x = t % B, y = (t / B) % B, z = t / (B * B);
    return (x >= c.x0 && x < c.x1 && y >= c.y0 && y < c.y1 && z >= c.z0 && z < c.z1) ? 1n : 0n; }
  function minCaja(c) { return c.L + c.x0 + c.B * c.y0 + c.B * c.B * c.z0; }
  function maxCaja(c) { return c.L + (c.x1 - 1n) + c.B * (c.y1 - 1n) + c.B * c.B * (c.z1 - 1n); }

  /* #{ y ∈ [lo, hi) : y ≡ r (mod M) } = ⌊(hi−1−r)/M⌋ − ⌊(lo−1−r)/M⌋ */
  /* #{ n ∈ caja : m | n }, exacto y sin materializar elementos.
     d = gcd(B, m), m1 = m/d. m | n ⇒ d | (L + x) ⇒ x ≡ −L (mod d): x = xs + u·d, u = 0..A−1.
     Dividiendo por d: y ≡ −b1⁻¹·(α0 + u + c2·(z0+v)) (mod m1), con b1 = B/d, c2 = B²/d.
     El conteo por (u, v) es ⌊(y1−1−r)/m1⌋ − ⌊(y0−1−r)/m1⌋ con r el residuo; al sustituir r por su representante sin reducir,
     los términos ⌊·/m1⌋ de la reducción se cancelan y queda una suma doble de suelos, evaluada iterando la MENOR de las dos
     dimensiones (A, nz) y sumando la otra con floorSum (O(log m1)). Coste O(mín(A, nz)·log m1): no proporcional a |caja|. */
  function multCaja(c, m) {
    m = Z(m); if (m < 1n) throw new RangeError('m ≥ 1');
    var nx = c.x1 - c.x0, ny = c.y1 - c.y0, nz = c.z1 - c.z0;
    if (nx <= 0n || ny <= 0n || nz <= 0n) return 0n;
    if (m === 1n) return nx * ny * nz;
    var B = c.B, L = c.L;
    var d = gcd(B, m), m1 = m / d;
    var rx = mmod(-L, d);
    var xs = c.x0 + mmod(rx - c.x0, d);
    if (xs >= c.x1) return 0n;
    var A = fdiv(c.x1 - 1n - xs, d) + 1n;
    if (m1 === 1n) return A * ny * nz;
    var b1 = mmod(B / d, m1), binv = inverso(b1, m1), c2 = mmod(B * B / d, m1);
    var alpha0 = (L + xs) / d;
    var sU = mmod(-binv, m1), sV = mmod(-binv * c2, m1);
    var r00 = mmod(-binv * (alpha0 + c2 * c.z0), m1);
    var tot = 0n, u, v, r0, cnt;
    if (A <= nz) {
      for (u = 0n; u < A; u++) { r0 = mmod(r00 + sU * u, m1); tot += floorSum(nz, m1, -sV, c.y1 - 1n - r0) - floorSum(nz, m1, -sV, c.y0 - 1n - r0); }
    } else {
      for (v = 0n; v < nz; v++) { r0 = mmod(r00 + sV * v, m1); tot += floorSum(A, m1, -sU, c.y1 - 1n - r0) - floorSum(A, m1, -sU, c.y0 - 1n - r0); }
    }
    return tot;
  }

  /* Descomposición de caja ∩ {n ≥ T} en ≤ 3 cajas disjuntas.
     Las filas (y,z fijos) son intervalos contiguos de longitud ≤ B y están ordenadas por n; las rebanadas z también.
     A lo sumo una rebanada z* y, dentro de ella, a lo sumo una fila y* quedan cortadas por T. */
  function cajasDesde(c, T) {
    T = Z(T);
    if (cardCaja(c) === 0n) return [];
    if (T <= minCaja(c)) return [c];
    if (T > maxCaja(c)) return [];
    var B = c.B, L = c.L, out = [];
    /* mayor z con mín(rebanada z) < T */
    function minZ(z) { return L + c.x0 + B * c.y0 + B * B * z; }
    var zs = c.z0; /* búsqueda binaria del mayor z con minZ(z) < T, acotado por z1−1 */
    var lo = c.z0, hi = c.z1 - 1n;
    while (lo < hi) { var md = (lo + hi + 1n) / 2n; if (minZ(md) < T) lo = md; else hi = md - 1n; }
    zs = lo;
    if (zs + 1n < c.z1) out.push(caja(L, B, c.x0, c.x1, c.y0, c.y1, zs + 1n, c.z1));
    function minY(y) { return L + c.x0 + B * y + B * B * zs; }
    var lo2 = c.y0, hi2 = c.y1 - 1n;
    while (lo2 < hi2) { var md2 = (lo2 + hi2 + 1n) / 2n; if (minY(md2) < T) lo2 = md2; else hi2 = md2 - 1n; }
    var ys = lo2;
    if (ys + 1n < c.y1) out.push(caja(L, B, c.x0, c.x1, ys + 1n, c.y1, zs, zs + 1n));
    /* fila (ys, zs): n = base + x, x ≥ T − base */
    var base = L + B * ys + B * B * zs;
    var xstart = T - base; if (xstart < c.x0) xstart = c.x0;
    if (xstart < c.x1) out.push(caja(L, B, xstart, c.x1, ys, ys + 1n, zs, zs + 1n));
    return out;
  }

  /* ===================== Recurrencia regional F(i, D) = F(i+1, D) − F(i+1, Q_{p_i}(D)) =====================
     Estado regional: (i, m) representa D_estado = Q_m(D0) para la región base D0 (lista de cajas disjuntas).
     Q_a(Q_b(D)) = Q_{ab}(D): avanzar por p_i multiplica m por p_i.  |Q_m(D0)| = #{n ∈ D0 : m | n}.
     Terminales: D = ∅ ⇔ |Q_m(D0)| = 0 → 0 ; i = r+1 → |Q_m(D0)|. */
  function cardQm(piezas, m, T) {
    var tot = 0n, k, j, sub;
    for (k = 0; k < piezas.length; k++) {
      if (T === null) tot += multCaja(piezas[k], m);
      else { sub = cajasDesde(piezas[k], T); for (j = 0; j < sub.length; j++) tot += multCaja(sub[j], m); }
    }
    return tot;
  }
  function reimRegional(base, piezas, i, m, T, memo) {
    var card = cardQm(piezas, m, T);
    if (card === 0n) return 0n;                       /* F(i, ∅) = 0 (anulación hereditaria: Q_m(D)=∅ ⇒ Q_{dm}(D)=∅) */
    var ps = base.primos;
    if (i >= ps.length) return card;                 /* F(r+1, D) = |D| */
    var key = i + '|' + m, hit = memo.get(key);
    if (hit !== undefined) return hit;
    var res = reimRegional(base, piezas, i + 1, m, T, memo) - reimRegional(base, piezas, i + 1, m * ps[i], T, memo);
    memo.set(key, res);
    return res;
  }
  function memoRegion(base, etiqueta) { var k = 'R|' + etiqueta; if (!base.memoReg.has(k)) base.memoReg.set(k, new Map()); return base.memoReg.get(k); }

  /* ===================== Los cuatro proveedores regionales sobre una caja ===================== */
  function etiquetaCaja(c, extra) { return [c.L, c.B, c.x0, c.x1, c.y0, c.y1, c.z0, c.z1, extra || ''].join(','); }
  /* 1 · Múltiplos de p: |Q_p(D)| */
  function multRegion(c, p) { return multCaja(c, Z(p)); }
  /* 3 · Coprimos con la base: F(1, D) */
  function coprimosRegion(c, base) { return reimRegional(base, [c], 0, 1n, null, memoRegion(base, etiquetaCaja(c))); }
  /* 2 · Familia F_p: F_{𝒫<p}(1, Q_p(D ∩ [p², ∞))) = #{n ∈ D : n ≥ p², p | n, n/p sin factor primo < p} */
  function familiaRegion(c, p, baseMenores) {
    p = Z(p);
    var piezas = cajasDesde(c, p * p);
    if (!piezas.length) return 0n;
    return reimRegional(baseMenores, piezas, 0, p, null, memoRegion(baseMenores, etiquetaCaja(c, 'F' + p)));
  }
  /* 4 · Primalidad por conservación T-CCA: |D_primos| = |D| − |D_{0,1}| − Σ_{q² ≤ máx D} |F_q ∩ D| */
  function primosRegion(c, primosFamilia, basesMenores) {
    var card = cardCaja(c);
    if (card === 0n) return { primos: 0n, compuestos: 0n, menores2: 0n, familias: 0 };
    var mx = maxCaja(c), menores2 = perteneceN(c, 0n) + perteneceN(c, 1n);   /* |D_{0,1}|: pertenencia efectiva de 0 y de 1 a la caja */
    var comp = 0n, nf = 0;
    for (var k = 0; k < primosFamilia.length; k++) { var q = primosFamilia[k]; if (q * q > mx) break; comp += familiaRegion(c, q, basesMenores(q)); nf++; }
    return { primos: card - menores2 - comp, compuestos: comp, menores2: menores2, familias: nf };
  }
  /* Primos q con q² ≤ mx */
  function primosFamiliasHasta(mx) { mx = Z(mx); if (mx < 4n) return []; return primosHasta(isqrt(mx)); }

  var API = { floorSum: floorSum, crearBase: crearBase, primerosPrimos: primerosPrimos, primosHasta: primosHasta, primosMenores: primosMenores, reim: reim, coprimosIntervalo: coprimosIntervalo,
    limitesFamilia: limitesFamilia, familyCount: familyCount, isMultiple: isMultiple, perteneceFamilia: perteneceFamilia, esCoprimoBase: esCoprimoBase,
    caja: caja, cardCaja: cardCaja, minCaja: minCaja, maxCaja: maxCaja, multCaja: multCaja, cajasDesde: cajasDesde, reimRegional: reimRegional,
    multRegion: multRegion, coprimosRegion: coprimosRegion, familiaRegion: familiaRegion, primosRegion: primosRegion, primosFamiliasHasta: primosFamiliasHasta, isqrt: isqrt, fdiv: fdiv, esPrimoT: esPrimoT };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.TTAC_REIM = API;
})(typeof self !== 'undefined' ? self : globalThis);
