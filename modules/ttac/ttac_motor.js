/* SPARTACO — Motor aritmético exacto T-TAC v1.1 (identidades T-TAC-01 … T-TAC-16)
   Todo en BigInt. Sin coordenadas gráficas, sin punto flotante, sin tablas de coordenadas.
   Convención: cubo de lado B, origen L:  n = L + x + B·y + B²·z ,  0 ≤ x,y,z < B. */
(function (root) {
  'use strict';
  var big = BigInt;
  function mod(a, m) { var r = a % m; return r < 0n ? r + m : r; }          // residuo no negativo
  function fdiv(a, b) { var q = a / b; return (a % b !== 0n && ((a < 0n) !== (b < 0n))) ? q - 1n : q; }   // ⌊a/b⌋
  function cdiv(a, b) { return -fdiv(-a, b); }                              // ⌈a/b⌉
  function gcd(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { var t = a % b; a = b; b = t; } return a; }
  function egcd(a, b) { var x0 = 1n, y0 = 0n, x1 = 0n, y1 = 1n; while (b) { var q = a / b, t = a - q * b; a = b; b = t; t = x0 - q * x1; x0 = x1; x1 = t; t = y0 - q * y1; y0 = y1; y1 = t; } return [a, x0, y0]; }
  function inv(a, m) { var r = egcd(mod(a, m), m); if (r[0] !== 1n) return null; return mod(r[1], m); }   // a⁻¹ mod m, o null
  var T = {};

  /* ==============================================================================
   *  T-TAC-01 — VOLUMETRIC ADDRESSING
   * ==============================================================================
   * REFERENCE:     Chapter 4, Sections 4.1–4.7
   *
   * ==============================================================================
   *  I. MATHEMATICAL FOUNDATION
   * ==============================================================================
   *
   *     n = L + x + B*y + B²*z
   *
   * Every integer within the arithmetic domain corresponds
   * to exactly one position in the discrete cubic structure.
   *
   * ==============================================================================
   *  II. DOMAIN AND PRECONDITIONS
   * ==============================================================================
   *
   *     B >= 1, B ∈ Z
   *     L ∈ Z
   *     0 <= x,y,z < B
   *
   *     D_B = [L, L + B³ - 1] ∩ Z
   *
   * ==============================================================================
   *  III. DIRECT AND INVERSE TRANSFORMATIONS
   * ==============================================================================
   *
   *     s = n - L
   *
   *     n = L + x + B*y + B²*z
   *
   *     x = s mod B
   *     y = floor(s/B) mod B
   *     z = floor(s/B²)
   *
   * ==============================================================================
   *  IV. IMPLEMENTATION
   * ==============================================================================
   *
   *     [01] T.dir        Direct volumetric addressing.
   *     [02] T.inv        Inverse volumetric addressing.
   *     [03] T.enDominio  Arithmetic domain membership.
   *
   * ==============================================================================
   *  V. MATHEMATICAL INVARIANTS
   * ==============================================================================
   *
   *     [01] Arithmetic identity conservation.
   *     [02] Uniqueness of spatial coordinates.
   *     [03] Exact reversibility.
   *     [04] Cardinality conservation: |D_B| = B³.
   *
   * ==============================================================================
   *  VI. VERIFICATION CONTRACT
   * ==============================================================================
   *
   * For every n within D_B:
   *
   *     T.dir(L,B,T.inv(L,B,n)) = n
   *
   * For every admissible coordinate triple:
   *
   *     T.inv(L,B,T.dir(L,B,x,y,z)) = (x,y,z)
   *
   * All arithmetic operations must preserve exact integer identity.
   * No floating-point arithmetic or coordinate lookup tables
   * are required by the mathematical transformation.
   *
   * ==============================================================================
   */
  /* T-TAC-01  Direccionamiento volumétrico:  n = L + x + B·y + B²·z  y su inversa por división euclidiana. */
  T.gcd = gcd;
  T.dir = function (L, B, x, y, z) { return L + x + B * y + B * B * z; };
  T.inv = function (L, B, n) { var k = n - L; return { x: mod(k, B), y: mod(fdiv(k, B), B), z: fdiv(k, B * B) }; };
  T.enDominio = function (L, B, n) { return n >= L && n <= L + B * B * B - 1n; };

  /* ==============================================================================
   *  T-TAC-02 — QUADRATIC DECOMPOSITION
   * ==============================================================================
   * REFERENCE:           Chapter 5, Sections 5.1–5.8
   * DEPENDENCY:          T-TAC-01
   *
   * ==============================================================================
   *  I. MATHEMATICAL FOUNDATION
   * ==============================================================================
   *
   *     B³ = Σ_{k=0}^{B−1} B²
   *
   * The discrete cubic domain decomposes exactly into B
   * pairwise disjoint quadratic sections along any fixed axis.
   *
   * Each axial or discrete diagonal section contains exactly
   * B² arithmetic positions.
   *
   * ==============================================================================
   *  II. DOMAIN AND PRECONDITIONS
   * ==============================================================================
   *
   *     B ∈ Z, B >= 1
   *     k ∈ Z, 0 <= k < B
   *
   *     C_B = {0, ..., B−1}³
   *     D_B = [L, L + B³ − 1] ∩ Z
   *
   * Every section is a subset of the finite cubic domain
   * established by T-TAC-01.
   *
   * ==============================================================================
   *  III. SECTION FAMILIES
   * ==============================================================================
   *
   *     [01] HORIZONTAL    z = k    |S_z(k)| = B²
   *     [02] VERTICAL X    x = k    |S_x(k)| = B²
   *     [03] VERTICAL Y    y = k    |S_y(k)| = B²
   *     [04] DIAGONAL XY   x = y    |S_xy|   = B²
   *     [05] DIAGONAL XZ   x = z    |S_xz|   = B²
   *     [06] DIAGONAL YZ   y = z    |S_yz|   = B²
   *
   * For each fixed axis, the B sections are pairwise disjoint
   * and their union exhausts the cubic domain.
   *
   * Diagonal sections preserve quadratic cardinality through
   * equality constraints between two coordinates.
   *
   * The diagonal sections are not asserted to be mutually
   * disjoint or to constitute a partition of the cube.
   *
   * ==============================================================================
   *  IV. ARITHMETIC IMPLEMENTATION
   * ==============================================================================
   *
   *     [01] T.cardSeccion  Exact quadratic cardinality.
   *     [02] T.enSeccion    Exact section membership.
   *     [03] T.enDominio    Arithmetic domain validation.
   *     [04] T.inv          Inverse volumetric addressing.
   *
   * Section membership is determined from the exact arithmetic
   * coordinates recovered through T-TAC-01.
   *
   * Cardinality is obtained directly from B² without enumerating
   * the B³ positions of the cubic domain.
   *
   * ==============================================================================
   *  V. MATHEMATICAL INVARIANTS
   * ==============================================================================
   *
   *     [01] Arithmetic identity conservation.
   *     [02] Exact quadratic cardinality.
   *     [03] Disjointness of sections along a fixed axis.
   *     [04] Exhaustiveness of each axial decomposition.
   *     [05] Exact diagonal membership.
   *
   * Section cardinality is independent of graphical projection,
   * Euclidean appearance, resolution and physical capacity.
   *
   * ==============================================================================
   *  VI. VERIFICATION CONTRACT
   * ==============================================================================
   *
   *     T.cardSeccion(B) = B²
   *
   * For every admissible section S:
   *
   *     |S| = B²
   *
   * For each axis a ∈ {x, y, z}:
   *
   *     S_a(i) ∩ S_a(j) = ∅, if i ≠ j
   *
   *     ⋃_{k=0}^{B−1} S_a(k) = C_B
   *
   *     Σ_{k=0}^{B−1} |S_a(k)| = B³
   *
   * An integer outside the arithmetic domain cannot belong
   * to any section of that domain.
   *
   * ==============================================================================
   *  VII. THEOREM CO-COUPLING
   * ==============================================================================
   *
   *     T-TAC-01   Exact volumetric addressing.
   *     T-TAC-09   Cubic-toroidal structural correspondence.
   *     T-TAC-16   Prime incidence within discrete sections.
   *
   * Under T-TAC-09, each horizontal cubic section corresponds
   * to a block of B consecutive rows of the discrete toroid.
   *
   * ==============================================================================
   */
  /* T-TAC-02  B³ = Σ_{k=0}^{B−1} B²  ;  cada sección (plano o diagonal discreta) contiene exactamente B² posiciones.
     Se da la pertenencia a una sección por eje (plano_eje = valor) y a las diagonales x=y, x=z, y=z. */
  T.cardSeccion = function (B) { return B * B; };
  T.enSeccion = function (L, B, n, tipo, k) {
    if (!T.enDominio(L, B, n)) return false;            /* n ∈ S ⇒ n ∈ D: una sección solo contiene elementos del cubo */
    var c = T.inv(L, B, n);
    switch (tipo) { case 'z': return c.z === k; case 'y': return c.y === k; case 'x': return c.x === k;
      case 'xy': return c.x === c.y; case 'xz': return c.x === c.z; case 'yz': return c.y === c.z; }
    throw new Error('sección desconocida');
  };

  /* ==============================================================================
   *  T-TAC-03 — CUBIC BOUNDARY
   * ==============================================================================
   *
   * PROJECT:             OMEGA 337 / SPARTACO SECURITY
   * THEORY:              CO-COUPLED TOROIDAL ARITHMETIC THEORY
   * THEOREM ID:          T-TAC-03
   * AUTHOR:              Ilver Villasmil
   * REFERENCE:           Chapter 6, Sections 6.1–6.8
   * DEPENDENCY:          T-TAC-01
   *
   * ==============================================================================
   *  I. MATHEMATICAL FOUNDATION
   * ==============================================================================
   *
   *     V(B) = B³
   *     I(B) = (B−2)³
   *     S(B) = B³ − (B−2)³
   *     S(B) = 6B² − 12B + 8
   *
   * The cubic boundary is the exact complement of the strict
   * interior within the discrete cubic domain.
   *
   * Every position belongs either to the strict interior or
   * to the boundary, without omission or duplication.
   *
   * ==============================================================================
   *  II. DOMAIN AND PRECONDITIONS
   * ==============================================================================
   *
   *     B ∈ Z, B >= 2
   *
   *     C_B = {0, ..., B−1}³
   *
   * Strict interior:
   *
   *     1 <= x,y,z <= B−2
   *
   * Boundary:
   *
   *     x ∈ {0,B−1} OR
   *     y ∈ {0,B−1} OR
   *     z ∈ {0,B−1}
   *
   * Degenerate case:
   *
   *     B = 1  =>  V(1) = 1, I(1) = 0, S(1) = 1
   *
   * ==============================================================================
   *  III. STRUCTURAL DECOMPOSITION
   * ==============================================================================
   *
   *     C_B = I_B ∪ S_B
   *     I_B ∩ S_B = ∅
   *
   *     |C_B| = |I_B| + |S_B|
   *
   *     B³ = I(B) + S(B)
   *
   * The interior and boundary constitute a disjoint and
   * exhaustive partition of the cubic domain.
   *
   * ==============================================================================
   *  IV. INCLUSION-EXCLUSION AND EXACT CARDINALITY
   * ==============================================================================
   *
   *     [01] Six faces:       +6B²
   *     [02] Twelve edges:    −12B
   *     [03] Eight vertices:  +8
   *
   *     S(B) = 6B² − 12B + 8
   *
   * Each edge is shared by two adjacent faces.
   * Each vertex is shared by three faces.
   * Opposite faces are disjoint for B >= 2.
   *
   * The corrective terms eliminate the duplication produced
   * by the independent summation of face cardinalities.
   *
   * Every boundary position is counted exactly once.
   *
   * ==============================================================================
   *  V. ARITHMETIC IMPLEMENTATION
   * ==============================================================================
   *
   *     [01] T.interior         Strict interior cardinality.
   *     [02] T.frontera         Boundary by complementation.
   *     [03] T.fronteraCerrada  Boundary by closed expression.
   *     [04] T.esFrontera       Exact boundary membership.
   *     [05] T.enDominio        Arithmetic domain validation.
   *     [06] T.inv              Inverse volumetric addressing.
   *
   * Cardinality is determined directly through exact integer
   * operations, without enumerating the cubic domain.
   *
   * Boundary membership is determined from the arithmetic
   * coordinates established by T-TAC-01.
   *
   * ==============================================================================
   *  VI. MATHEMATICAL INVARIANTS
   * ==============================================================================
   *
   *     [01] Arithmetic identity conservation.
   *     [02] Exact boundary cardinality.
   *     [03] Exact interior cardinality.
   *     [04] Disjointness of boundary and interior.
   *     [05] Conservation of total cubic population.
   *     [06] Absence of duplicated boundary positions.
   *
   *     V(B) = I(B) + S(B)
   *
   * These relations are independent of graphical projection,
   * camera position, rendering resolution and physical capacity.
   *
   * ==============================================================================
   *  VII. VERIFICATION CONTRACT
   * ==============================================================================
   *
   * For every admissible B >= 2:
   *
   *     T.interior(B) = (B−2)³
   *
   *     T.frontera(B) = B³ − T.interior(B)
   *
   *     T.fronteraCerrada(B) = 6B² − 12B + 8
   *
   *     T.frontera(B) = T.fronteraCerrada(B)
   *
   *     T.interior(B) + T.frontera(B) = B³
   *
   * For every n within the arithmetic domain:
   *
   *     T.esFrontera(L,B,n) = true
   *
   * if and only if at least one of its arithmetic coordinates
   * equals zero or B−1.
   *
   * An integer outside the arithmetic domain cannot belong
   * to its cubic boundary.
   *
   * The degenerate case B = 1 must preserve one boundary
   * position and zero interior positions.
   *
   * ==============================================================================
   *  VIII. THEOREM CO-COUPLING
   * ==============================================================================
   *
   *     T-TAC-01   Exact volumetric addressing.
   *     T-TAC-02   Quadratic section cardinality.
   *     T-TAC-04   Concentric cubic layers.
   *
   * For an odd cubic dimension B = 2r+1, with r >= 1:
   *
   *     S(2r+1) = 24r² + 2
   *
   * The cubic boundary constitutes the outermost concentric
   * layer established by T-TAC-04.
   *
   * The central position at r = 0 constitutes a single
   * position and is treated separately.
   *
   * ==============================================================================
   */
  /* T-TAC-03  Frontera cúbica (B ≥ 2):  I(B) = (B−2)³ ;  S(B) = B³ − (B−2)³ = 6B² − 12B + 8. */
  T.interior = function (B) { return B < 2n ? 0n : (B - 2n) ** 3n; };
  T.frontera = function (B) { return B ** 3n - T.interior(B); };
  T.fronteraCerrada = function (B) { return B < 2n ? B ** 3n : 6n * B * B - 12n * B + 8n; };
  T.esFrontera = function (L, B, n) { if (!T.enDominio(L, B, n)) return false; var c = T.inv(L, B, n), u = B - 1n; return c.x === 0n || c.x === u || c.y === 0n || c.y === u || c.z === 0n || c.z === u; };


  /* ==============================================================================
   *  T-TAC-04 — CONCENTRIC LAYERS
   * REFERENCE:           Chapter 7, Sections 7.1–7.8
   * DEPENDENCIES:        T-TAC-01, T-TAC-03
   *
   * ==============================================================================
   *  I. MATHEMATICAL FOUNDATION
   * ==============================================================================
   *
   *     B = 2r + 1
   *
   *     C = (r,r,r)
   *
   *     k = max(|x−r|, |y−r|, |z−r|)
   *
   * The discrete cube of odd dimension possesses a unique
   * central position and admits an exact decomposition into
   * concentric cubic layers.
   *
   * Each layer is determined by a constant discrete distance
   * from the central position.
   *
   * ==============================================================================
   *  II. DOMAIN AND PRECONDITIONS
   * ==============================================================================
   *
   *     r ∈ Z, r >= 0
   *     B = 2r + 1
   *
   *     C_B = {0, ..., B−1}³
   *
   *     0 <= x,y,z < B
   *     0 <= k <= r
   *
   * The layer cardinality formula applies for 1 <= k <= r.
   *
   * The central position constitutes the degenerate layer:
   *
   *     k = 0  =>  S_0 = 1
   *
   * Even cubic dimensions are outside the domain of this
   * theorem because they possess no unique central position.
   *
   * ==============================================================================
   *  III. EXACT LAYER CARDINALITY
   * ==============================================================================
   *
   * Let Q_k denote the concentric cubic region of radius k:
   *
   *     Q_k = {(x,y,z) ∈ C_B :
   *            max(|x−r|, |y−r|, |z−r|) <= k}
   *
   *     |Q_k| = (2k+1)³
   *
   * For k >= 1, the layer A_k is defined by:
   *
   *     A_k = Q_k \ Q_(k−1)
   *
   * Consequently:
   *
   *     S_k = |A_k|
   *
   *     S_k = (2k+1)³ − (2k−1)³
   *
   *     S_k = 24k² + 2
   *
   * The cardinality of each concentric layer is determined
   * directly without enumerating its arithmetic positions.
   *
   * ==============================================================================
   *  IV. TELESCOPIC DECOMPOSITION AND VOLUME CONSERVATION
   * ==============================================================================
   *
   *     A_0 = {(r,r,r)}
   *
   *     A_i ∩ A_j = ∅, if i ≠ j
   *
   *     C_B = ⋃_{k=0}^{r} A_k
   *
   *     B³ = Σ_{k=0}^{r} S_k
   *
   *     B³ = 1 + Σ_{k=1}^{r}(24k²+2)
   *
   * The differences between consecutive concentric volumes
   * form an exact telescopic sum:
   *
   *     1 + Σ_{k=1}^{r}[(2k+1)³ − (2k−1)³]
   *
   *         = (2r+1)³
   *
   * Every arithmetic position belongs to exactly one layer.
   *
   * The decomposition preserves the complete cubic population
   * without omission or duplication.
   *
   * ==============================================================================
   *  V. ARITHMETIC IMPLEMENTATION
   * ==============================================================================
   *
   *     [01] T.capa       Exact layer cardinality.
   *     [02] T.capaDe     Exact layer membership.
   *     [03] T.enDominio  Arithmetic domain validation.
   *     [04] T.inv        Inverse volumetric addressing.
   *
   * T.capa determines the cardinality directly through exact
   * integer operations:
   *
   *     k = 0  =>  S_k = 1
   *     k >= 1 =>  S_k = 24k² + 2
   *
   * T.capaDe recovers the arithmetic coordinates through
   * T-TAC-01 and determines their maximum absolute deviation
   * from the unique central position.
   *
   * Neither operation requires enumeration of the cubic volume,
   * graphical coordinates or coordinate lookup tables.
   *
   * ==============================================================================
   *  VI. MATHEMATICAL INVARIANTS
   * ==============================================================================
   *
   *     [01] Arithmetic identity conservation.
   *     [02] Uniqueness of the central position.
   *     [03] Uniqueness of layer membership.
   *     [04] Exact quadratic layer cardinality.
   *     [05] Pairwise disjointness of concentric layers.
   *     [06] Exhaustiveness of the layer decomposition.
   *     [07] Conservation of the complete cubic population.
   *     [08] Layer invariance under central reflection.
   *
   * These invariants are independent of graphical projection,
   * rendering resolution, camera position and physical capacity.
   *
   * ==============================================================================
   *  VII. VERIFICATION CONTRACT
   * ==============================================================================
   *
   *     T.capa(0) = 1
   *
   * For every admissible layer radius k >= 1:
   *
   *     T.capa(k) = 24k² + 2
   *
   *     T.capa(k) = (2k+1)³ − (2k−1)³
   *
   * For every admissible odd dimension B = 2r+1:
   *
   *     Σ_{k=0}^{r} T.capa(k) = B³
   *
   * For every n within the arithmetic domain:
   *
   *     0 <= T.capaDe(L,B,n) <= r
   *
   * The central arithmetic identity satisfies:
   *
   *     n_c = L + (B³−1)/2
   *
   *     T.capaDe(L,B,n_c) = 0
   *
   * The outermost layer satisfies:
   *
   *     T.capa(r) = T.frontera(B)
   *
   *     T.capaDe(L,B,n) = r
   *
   * if and only if n belongs to the cubic boundary.
   *
   * For every integer outside the arithmetic domain:
   *
   *     T.capaDe(L,B,n) = null
   *
   * The caller must respect the odd-dimension precondition
   * and supply a non-negative integer layer radius.
   *
   * ==============================================================================
   *  VIII. THEOREM CO-COUPLING
   * ==============================================================================
   *
   *     T-TAC-01   Exact volumetric addressing.
   *     T-TAC-03   Cubic boundary and strict interior.
   *     T-TAC-06   Central symmetry.
   *
   * T-TAC-04 generalizes the cubic boundary of T-TAC-03
   * to every admissible concentric radius.
   *
   *     S_k = T.frontera(2k+1)
   *
   * Under the central reflection established by T-TAC-06:
   *
   *     x' = 2r−x
   *     y' = 2r−y
   *     z' = 2r−z
   *
   *     n' = 2L + B³ − 1 − n
   *
   * Absolute deviations from the centre remain invariant:
   *
   *     |x'−r| = |x−r|
   *     |y'−r| = |y−r|
   *     |z'−r| = |z−r|
   *
   * Therefore:
   *
   *     T.capaDe(L,B,n') = T.capaDe(L,B,n)
   *
   * Central reflection preserves concentric layer membership.
   *
   * ==============================================================================
   */
  /* T-TAC-04  Capas concéntricas (B = 2r+1 impar):  S_k = (2k+1)³ − (2k−1)³ = 24k² + 2 (k ≥ 1), S_0 = 1 ;
     (2r+1)³ = 1 + Σ_{k=1}^{r} (24k²+2).  Capa de n = máx(|x−r|,|y−r|,|z−r|). */
  T.capa = function (k) { return k === 0n ? 1n : 24n * k * k + 2n; };
  T.capaDe = function (L, B, n) { if (!T.enDominio(L, B, n)) return null; var r = (B - 1n) / 2n, c = T.inv(L, B, n), a = function (v) { v -= r; return v < 0n ? -v : v; }, m = a(c.x); if (a(c.y) > m) m = a(c.y); if (a(c.z) > m) m = a(c.z); return m; };

  /* ==============================================================================
   *  T-TAC-05 — RECURSIVE CUBIC GROWTH
   * ==============================================================================
   *
   * REFERENCE:           Chapter 8
   * DEPENDENCY:          T-TAC-01
   *
   * ==============================================================================
   *  I. MATHEMATICAL FOUNDATION
   * ==============================================================================
   *
   *     B_0 = p
   *
   *     B_(k+1) = B_k³
   *
   *     B_k = p^(3^k)
   *
   * The volume of each cubic generation becomes the lateral
   * dimension of the subsequent generation.
   *
   * Recursive cubic growth is governed by an exact arithmetic
   * law independent of its geometric or physical manifestation.
   *
   * ==============================================================================
   *  II. DOMAIN AND PRECONDITIONS
   * ==============================================================================
   *
   *     p ∈ Z, p >= 2
   *     k ∈ Z, k >= 0
   *
   *     B_k ∈ Z, B_k >= 2
   *
   * The initial dimension p is an integer parameter.
   * Primality is not a precondition of this theorem.
   *
   * The generation index k identifies the number of recursive
   * cubic transformations applied to the initial dimension.
   *
   * ==============================================================================
   *  III. RECURSIVE AND CLOSED FORMULATIONS
   * ==============================================================================
   *
   * Recursive formulation:
   *
   *     B_0 = p
   *     B_1 = p³
   *     B_2 = p^9
   *     B_3 = p^27
   *     B_4 = p^81
   *
   * Closed formulation:
   *
   *     B_k = p^(3^k)
   *
   * Inductive conservation:
   *
   *     B_(k+1) = B_k³
   *
   *             = (p^(3^k))³
   *
   *             = p^(3 * 3^k)
   *
   *             = p^(3^(k+1))
   *
   * Both formulations determine the same exact integer
   * dimension for every admissible generation.
   *
   * ==============================================================================
   *  IV. GENERATIONAL VOLUME CONSERVATION
   * ==============================================================================
   *
   * Let V_k denote the volume of generation k:
   *
   *     V_k = B_k³
   *
   *         = p^(3^(k+1))
   *
   * Therefore:
   *
   *     V_k = B_(k+1)
   *
   * The cardinality of one cubic generation determines
   * the lateral dimension of the next generation.
   *
   * The growth modifies the cardinality of the domain
   * without modifying the volumetric addressing law.
   *
   * ==============================================================================
   *  V. ARITHMETIC IMPLEMENTATION
   * ==============================================================================
   *
   *     [01] T.crecimiento
   *
   *          Evaluates the recursive formulation through
   *          successive exact cubic exponentiations.
   *
   *          B_(k+1) = B_k³
   *
   *     [02] T.crecimientoCerrado
   *
   *          Evaluates the closed formulation through
   *          exact integer exponentiation.
   *
   *          B_k = p^(3^k)
   *
   * Both implementations preserve the dimension as BigInt.
   *
   * Neither implementation requires enumeration of the
   * arithmetic domain, allocation of cubic positions,
   * graphical coordinates or coordinate lookup tables.
   *
   * The closed formulation eliminates the explicit loop
   * over successive cubic generations.
   *
   * This does not eliminate the computational and physical
   * cost of arbitrary-precision integer exponentiation.
   *
   * ==============================================================================
   *  VI. MATHEMATICAL INVARIANTS
   * ==============================================================================
   *
   *     [01] Exact initial dimension.
   *     [02] Deterministic generational growth.
   *     [03] Recursive and closed-form equivalence.
   *     [04] Exact integer dimension conservation.
   *     [05] Volume-to-dimension correspondence.
   *     [06] Strict monotonic growth for p >= 2.
   *     [07] Invariance of volumetric addressing.
   *
   *     B_(k+1) = B_k³ > B_k
   *
   * The mathematical growth law is independent of rendering
   * resolution, graphical capacity and available hardware.
   *
   * ==============================================================================
   *  VII. VERIFICATION CONTRACT
   * ==============================================================================
   *
   * For every admissible initial dimension p:
   *
   *     T.crecimiento(p,0) = p
   *
   *     T.crecimientoCerrado(p,0) = p
   *
   * For every admissible generation k:
   *
   *     T.crecimiento(p,k) = T.crecimientoCerrado(p,k)
   *
   *     T.crecimiento(p,k+1) = T.crecimiento(p,k)³
   *
   *     T.crecimientoCerrado(p,k) = p^(3^k)
   *
   * Reference sequence:
   *
   *     p = 3
   *
   *     B_0 = 3
   *     B_1 = 27
   *     B_2 = 19683
   *     B_3 = 7625597484987
   *
   * The caller must supply an admissible initial dimension
   * and a non-negative integer generation index.
   *
   * A successful computation must preserve the complete
   * integer result without rounding or truncation.
   *
   * ==============================================================================
   *  VIII. THEOREM CO-COUPLING
   * ==============================================================================
   *
   *     T-TAC-01   Volumetric addressing.
   *     T-TAC-21   Conservative toroidal extension.
   *
   * T-TAC-05 recursively applies the cubic cardinality
   * established by T-TAC-01:
   *
   *     |C_(B_k)| = B_k³ = B_(k+1)
   *
   * The resulting arithmetic growth establishes the need
   * to distinguish mathematical domain cardinality from
   * physical representational capacity.
   *
   * T-TAC-21 provides the conservative extension mechanism
   * through which finite geometric resources can address
   * an unbounded arithmetic domain.
   *
   * Mathematical growth does not impose an obligation
   * to materialize every position of the generated domain.
   *
   * Physical execution limits do not redefine the theorem
   * or restrict the mathematical validity of its growth law.
   *
   * ==============================================================================
   */
  /* T-TAC-05  Crecimiento cúbico recursivo:  B₀ = p, B_{k+1} = B_k³  ⇒  B_k = p^(3^k). */
  T.crecimiento = function (p, k) { var b = p; for (var i = 0; i < k; i++) b = b ** 3n; return b; };
  T.crecimientoCerrado = function (p, k) { return p ** (3n ** big(k)); };
 
  /* ==============================================================================
   *  T-TAC-06 — CENTRAL SYMMETRY
   * ==============================================================================
   *
   * REFERENCE:           Chapter 9, Sections 9.1–9.10
   * DEPENDENCY:          T-TAC-01
   *
   * ==============================================================================
   *  I. MATHEMATICAL FOUNDATION
   * ==============================================================================
   *
   *     n = L + x + B*y + B²*z
   *
   * Central coordinate reflection:
   *
   *     x' = B−1−x
   *     y' = B−1−y
   *     z' = B−1−z
   *
   * Direct arithmetic reflection:
   *
   *     n' = 2L + B³ − 1 − n
   *
   * Conservation of the symmetric sum:
   *
   *     n + n' = 2L + B³ − 1
   *
   * Every admissible arithmetic identity determines exactly
   * one centrally reflected identity within the same domain.
   *
   * The reflected identity is determined by mathematics,
   * independently of its graphical manifestation.
   *
   * ==============================================================================
   *  II. DOMAIN AND PRECONDITIONS
   * ==============================================================================
   *
   *     B ∈ Z, B >= 1
   *
   *     C_B = {0, ..., B−1}³
   *
   *     D_B = [L, L+B³−1] ∩ Z
   *
   *     n ∈ D_B
   *
   *     0 <= x,y,z < B
   *
   * Central reflection is valid for both odd and even
   * cubic dimensions.
   *
   * Odd dimension is required exclusively for the existence
   * of a unique discrete central position.
   *
   * All arithmetic parameters supplied to the implementation
   * must preserve exact integer identity as BigInt.
   *
   * ==============================================================================
   *  III. EXACT ARITHMETIC DERIVATION
   * ==============================================================================
   *
   * Substitution into the volumetric addressing identity:
   *
   *     n' = L + (B−1−x)
   *            + B*(B−1−y)
   *            + B²*(B−1−z)
   *
   * Rearrangement:
   *
   *     n' = L + (B−1)*(1+B+B²)
   *            − (x+B*y+B²*z)
   *
   * Since:
   *
   *     (B−1)*(1+B+B²) = B³−1
   *
   *     x+B*y+B²*z = n−L
   *
   * Therefore:
   *
   *     n' = L + B³−1 − (n−L)
   *
   *     n' = 2L+B³−1−n
   *
   * The reflected arithmetic identity is recovered directly,
   * without reconstructing its spatial coordinates.
   *
   * ==============================================================================
   *  IV. INVOLUTION AND DOMAIN CONSERVATION
   * ==============================================================================
   *
   * Define the symmetric constant:
   *
   *     A = 2L+B³−1
   *
   * Define the reflection:
   *
   *     σ(n) = A−n
   *
   * Applying the same transformation twice:
   *
   *     σ(σ(n)) = A−(A−n)
   *
   *             = n
   *
   * Consequently:
   *
   *     σ : D_B -> D_B
   *
   *     σ⁻¹ = σ
   *
   * The reflection is bijective and involutive.
   *
   * Domain endpoints are exchanged exactly:
   *
   *     σ(L)       = L+B³−1
   *
   *     σ(L+B³−1)  = L
   *
   * No arithmetic position is omitted, duplicated or
   * transported outside the defined domain.
   *
   * ==============================================================================
   *  V. CENTRAL POSITION AND PARITY
   * ==============================================================================
   *
   * A fixed position satisfies:
   *
   *     σ(n_c) = n_c
   *
   *     2n_c = 2L+B³−1
   *
   *     n_c = L+(B³−1)/2
   *
   * ODD DIMENSION:
   *
   *     B mod 2 = 1
   *
   *     r = (B−1)/2
   *
   *     C = (r,r,r)
   *
   *     n_c = L+(B³−1)/2
   *
   * Exactly one arithmetic identity is fixed by reflection.
   *
   * EVEN DIMENSION:
   *
   *     B mod 2 = 0
   *
   *     C = ((B−1)/2,(B−1)/2,(B−1)/2)
   *
   * The geometric centre lies among eight discrete positions
   * whose coordinates belong to:
   *
   *     {B/2−1, B/2}³
   *
   * No individual arithmetic identity is fixed by reflection.
   *
   * The absence of a unique discrete central identity does
   * not imply the absence of geometric central symmetry.
   *
   * ==============================================================================
   *  VI. ARITHMETIC IMPLEMENTATION
   * ==============================================================================
   *
   *     [01] T.simetrico
   *
   *          Direct arithmetic reflection:
   *
   *          n' = 2L+B³−1−n
   *
   *          Returns the exact reflected integer as BigInt.
   *
   *          Does not require coordinate reconstruction,
   *          domain enumeration or graphical information.
   *
   *     [02] T.centro
   *
   *          Exact discrete central identity:
   *
   *          B odd  => L+(B³−1)/2
   *
   *          B even => null
   *
   *          The null result denotes the absence of a unique
   *          discrete central identity for even dimensions.
   *
   *          It does not denote computational failure or
   *          absence of geometric symmetry.
   *
   * Both functions operate directly on exact integer
   * parameters without floating-point arithmetic.
   *
   * ==============================================================================
   *  VII. MATHEMATICAL INVARIANTS
   * ==============================================================================
   *
   *     [01] Deterministic reflected identity.
   *     [02] Conservation of arithmetic domain membership.
   *     [03] Conservation of total domain cardinality.
   *     [04] Bijective correspondence.
   *     [05] Exact involutive reversibility.
   *     [06] Constant symmetric sum.
   *     [07] Unique fixed position for odd dimensions.
   *     [08] Absence of fixed positions for even dimensions.
   *     [09] Conservation of concentric layer membership
   *          within the domain of T-TAC-04.
   *
   *     n + σ(n) = 2L+B³−1
   *
   *     σ(σ(n)) = n
   *
   * These invariants are independent of graphical projection,
   * camera orientation, resolution and physical capacity.
   *
   * ==============================================================================
   *  VIII. MODULAR CONSERVATION
   * ==============================================================================
   *
   * From the symmetric sum:
   *
   *     n' = 2L+B³−1−n
   *
   * Reduction modulo B gives:
   *
   *     n' ≡ 2L−1−n (mod B)
   *
   * For every prime modulus p:
   *
   *     p | n
   *
   * if and only if:
   *
   *     n' ≡ 2L+B³−1 (mod p)
   *
   * In particular, if:
   *
   *     2L+B³−1 ≡ 0 (mod p)
   *
   * then:
   *
   *     p | n  <=>  p | n'
   *
   * Divisibility conservation is conditional upon the
   * corresponding modular relation.
   *
   * Central symmetry alone does not establish conservation
   * of primality, compositeness or least prime factor.
   *
   * ==============================================================================
   *  IX. VERIFICATION CONTRACT
   * ==============================================================================
   *
   * For every admissible n ∈ D_B:
   *
   *     s = T.simetrico(L,B,n)
   *
   *     T.enDominio(L,B,s) = true
   *
   *     n+s = 2L+B³−1
   *
   *     T.simetrico(L,B,s) = n
   *
   * Coordinate correspondence:
   *
   *     a = T.inv(L,B,n)
   *     b = T.inv(L,B,s)
   *
   *     a.x+b.x = B−1
   *     a.y+b.y = B−1
   *     a.z+b.z = B−1
   *
   * For odd dimensions:
   *
   *     c = T.centro(L,B)
   *
   *     T.simetrico(L,B,c) = c
   *
   *     2c = 2L+B³−1
   *
   *     T.simetrico(L,B,n) = n  <=>  n = c
   *
   * For even dimensions:
   *
   *     T.centro(L,B) = null
   *
   *     T.simetrico(L,B,n) != n
   *
   * Degenerate dimension:
   *
   *     B = 1
   *
   *     T.centro(L,1) = L
   *
   *     T.simetrico(L,1,L) = L
   *
   * The caller must supply admissible integer parameters
   * and ensure that the reflected input belongs to D_B.
   *
   * ==============================================================================
   *  X. THEOREM CO-COUPLING
   * ==============================================================================
   *
   *     T-TAC-01   Exact volumetric addressing.
   *     T-TAC-04   Concentric cubic layers.
   *     T-TAC-07   Volumetric prime incidence.
   *
   * T-TAC-01 establishes the arithmetic correspondence
   * from which central reflection is derived.
   *
   * For odd dimensions, T-TAC-04 establishes the layer
   * determined by:
   *
   *     k = max(|x−r|,|y−r|,|z−r|)
   *
   * Central reflection preserves these absolute deviations.
   *
   * Consequently:
   *
   *     T.capaDe(L,B,n) = T.capaDe(L,B,σ(n))
   *
   * T-TAC-07 establishes the modular incidence relations
   * transported between reflected arithmetic positions.
   *
   * Reflection determines the corresponding identity.
   * Arithmetic relations determine its numerical properties.
   *
   * Geometry manifests these relations without redefining them.
   *
   * ==============================================================================
   */
  T.simetrico = function (L, B, n) { return 2n * L + B ** 3n - 1n - n; };
  T.centro = function (L, B) { return (B % 2n === 1n) ? L + (B ** 3n - 1n) / 2n : null; };


  /* ==============================================================================
   *  T-TAC-07 — VOLUMETRIC PRIME INCIDENCE
   * ==============================================================================
   *
   * REFERENCE:           Chapter 10, Sections 10.1–10.10
   * DEPENDENCY:          T-TAC-01
   *
   * ==============================================================================
   *  I. MATHEMATICAL FOUNDATION
   * ==============================================================================
   *
   *     n = L + x + B*y + B²*z
   *
   *     p | n  <=>  x+B*y+B²*z ≡ −L (mod p)
   *
   * The arithmetic incidence of a prime within the discrete
   * cubic domain is determined by an exact modular relation.
   *
   * Every incident position is determined by this congruence,
   * without requiring individual divisibility tests over
   * the complete arithmetic domain.
   *
   * ==============================================================================
   *  II. DOMAIN AND PRECONDITIONS
   * ==============================================================================
   *
   *     p ∈ P
   *     B ∈ Z, B >= 1
   *
   *     D_B = [L, L+B³−1] ∩ Z
   *
   *     0 <= x,y,z < B
   *
   * All arithmetic parameters must preserve exact integer
   * identity throughout the computation.
   *
   * The primality of p is a premise of T-TAC-07.
   * These incidence functions do not certify primality.
   *
   * The underlying congruence remains valid for every
   * positive integer modulus, including composite moduli.
   *
   * ==============================================================================
   *  III. CANONICAL ROW RESIDUE
   * ==============================================================================
   *
   * For each fixed pair (y,z), define:
   *
   *     A_yz = L+B*y+B²*z
   *
   *     r_p = (−A_yz) mod p
   *
   * Therefore:
   *
   *     r_p = (−L−B*y−B²*z) mod p
   *
   *     0 <= r_p < p
   *
   * The incidence condition reduces to:
   *
   *     x ≡ r_p (mod p)
   *
   * A single canonical residue determines every incident
   * position within the corresponding row.
   *
   * The residue must be non-negative, independently of
   * the sign of the intermediate arithmetic expression.
   *
   * ==============================================================================
   *  IV. EXACT INCIDENT POSITION GENERATION
   * ==============================================================================
   *
   *     x = r_p+k*p
   *
   *     k ∈ Z, k >= 0
   *     x < B
   *
   * If r_p >= B, the row contains no incident positions.
   *
   * Otherwise:
   *
   *     0 <= k <= floor((B−1−r_p)/p)
   *
   * Consecutive incident positions satisfy:
   *
   *     x_(k+1) − x_k = p
   *
   * Every generated position satisfies the original
   * divisibility relation:
   *
   *     p | (L+x+B*y+B²*z)
   *
   * Conversely, every position satisfying that relation
   * belongs to the generated arithmetic progression.
   *
   * The progression is exact, ordered, exhaustive and
   * free of duplicated positions.
   *
   * ==============================================================================
   *  V. EXACT ROW CARDINALITY
   * ==============================================================================
   *
   *     N_p(y,z) = 0, if r_p >= B
   *
   *     N_p(y,z) = floor((B−1−r_p)/p)+1,
   *                if r_p < B
   *
   * The cardinality is determined directly from the residue
   * and the row dimension.
   *
   * Counting incidences does not require generating or
   * storing their individual positions.
   *
   * For the complete cubic domain:
   *
   *     N_p(C_B) = Σ_z Σ_y N_p(y,z)
   *
   *              = A_p(L,L+B³−1)
   *
   * By T-TAC-12:
   *
   *     A_p(L,U) = floor(U/p)−floor((L−1)/p)
   *
   * Consequently, total volumetric incidence can be
   * determined without enumerating the B² rows.
   *
   * ==============================================================================
   *  VI. RESIDUE TRANSPORT AND STRUCTURAL INVARIANCE
   * ==============================================================================
   *
   * Between consecutive admissible rows:
   *
   *     r_p(y+1,z) ≡ r_p(y,z)−B (mod p)
   *
   * Between consecutive admissible layers:
   *
   *     r_p(y,z+1) ≡ r_p(y,z)−B² (mod p)
   *
   * These relations determine the transport of the
   * incidence structure throughout the cubic domain.
   *
   * By T-TAC-22.3, if p | B:
   *
   *     B   ≡ 0 (mod p)
   *     B²  ≡ 0 (mod p)
   *
   * Therefore:
   *
   *     r_p(y,z) = (−L) mod p
   *
   *     p | n  <=>  x ≡ −L (mod p)
   *
   * The row residue becomes independent of y and z.
   *
   * Under this condition:
   *
   *     N_p(C_B) = B² * N_p(0,0)
   *
   * The volumetric incidence relation admits an exact
   * one-dimensional structural reduction.
   *
   * ==============================================================================
   *  VII. ARITHMETIC IMPLEMENTATION
   * ==============================================================================
   *
   *     [01] T.residuoFila
   *
   *          Determines the canonical non-negative residue:
   *
   *          r_p = (−L−B*y−B²*z) mod p
   *
   *          Uses exact BigInt arithmetic and canonical mod.
   *
   *     [02] T.contarFila
   *
   *          Determines the exact incidence cardinality
   *          without enumerating the incident positions.
   *
   *          Returns zero when r_p >= B.
   *
   *          Otherwise evaluates:
   *
   *          (B−1−r_p)/p + 1
   *
   *          Integer division equals mathematical floor
   *          because the numerator is non-negative and
   *          the divisor is strictly positive.
   *
   *     [03] T.incidenciaFila
   *
   *          Materializes the ordered arithmetic progression:
   *
   *          r_p, r_p+p, r_p+2p, ...
   *
   *          Stops before reaching the exclusive bound B.
   *
   *          Returns an array containing the incident
   *          coordinates as BigInt values.
   *
   *          Its execution and storage requirements depend
   *          on the number of materialized incidences.
   *
   *     [04] T.divide
   *
   *          Evaluates the individual incidence predicate:
   *
   *          (L+x+B*y+B²*z) mod p = 0
   *
   *          Uses the exact volumetric addressing established
   *          by T-TAC-01.
   *
   *          Returns a Boolean divisibility result.
   *
   * ==============================================================================
   *  VIII. MATHEMATICAL INVARIANTS
   * ==============================================================================
   *
   *     [01] Exact arithmetic identity.
   *     [02] Canonical non-negative modular residue.
   *     [03] Deterministic incidence membership.
   *     [04] Constant progression step p.
   *     [05] Exact row incidence cardinality.
   *     [06] Exhaustiveness of the generated progression.
   *     [07] Absence of duplicated incident positions.
   *     [08] Conservation of total volumetric incidence.
   *     [09] Modular residue transport between rows.
   *     [10] Modular residue transport between layers.
   *     [11] Structural invariance whenever p | B.
   *
   * These invariants are independent of graphical projection,
   * rendering resolution and physical representational capacity.
   *
   * ==============================================================================
   *  IX. INCIDENCE AND ARITHMETIC CLASSIFICATION
   * ==============================================================================
   *
   * Divisibility incidence is not equivalent to membership
   * in a composite family.
   *
   *     p | n
   *
   * does not imply:
   *
   *     n ∈ F_p
   *
   * In particular, n = p satisfies the incidence relation
   * without being composite.
   *
   * Composite-family membership additionally requires:
   *
   *     n >= p²
   *
   *     spf(n) = p
   *
   * Equivalently, under T-TAC-11:
   *
   *     n = p*k, k >= p
   *
   *     gcd(k,W_p) = 1
   *
   * T-TAC-07 determines divisibility incidence.
   * T-PART determines least-prime-factor family membership.
   *
   * The incidence predicate must not be interpreted as
   * an independent primality certification mechanism.
   *
   * ==============================================================================
   *  X. VERIFICATION CONTRACT
   * ==============================================================================
   *
   * For every admissible pair (y,z):
   *
   *     r = T.residuoFila(L,B,p,y,z)
   *
   *     0 <= r < p
   *
   *     (L+r+B*y+B²*z) mod p = 0
   *
   * Let:
   *
   *     A = T.incidenciaFila(L,B,p,y,z)
   *
   *     N = T.contarFila(L,B,p,y,z)
   *
   * Then:
   *
   *     BigInt(A.length) = N
   *
   * If r >= B:
   *
   *     N = 0
   *     A.length = 0
   *
   * Otherwise:
   *
   *     A[0] = r
   *
   * For every admissible array index i:
   *
   *     A[i] = r+BigInt(i)*p
   *
   *     0 <= A[i] < B
   *
   *     T.divide(L,B,p,A[i],y,z) = true
   *
   * For every admissible coordinate x:
   *
   *     T.divide(L,B,p,x,y,z) = true
   *
   * if and only if:
   *
   *     x ≡ r (mod p)
   *
   * The total row cardinalities must satisfy:
   *
   *     Σ_z Σ_y T.contarFila(L,B,p,y,z)
   *
   *         = T.multiplos(p,L,L+B³−1)
   *
   * The caller must respect all arithmetic preconditions.
   *
   * ==============================================================================
   *  XI. EXECUTION AND MATERIALIZATION CONTRACT
   * ==============================================================================
   *
   * Residue determination, cardinality calculation and
   * explicit position generation are distinct operations.
   *
   * Counting does not require materialization.
   *
   * Explicit generation requires storage proportional
   * to the number of generated positions.
   *
   * T.incidenciaFila currently materializes the complete
   * progression in an array and does not expose a
   * resumable cursor or an internal admission mechanism.
   *
   * Physical execution must therefore distinguish between
   * the mathematical existence of the progression and
   * the capacity required to materialize it.
   *
   * Under T-TAC-22.7, an available exact residue must not
   * be recomputed unnecessarily when its determining
   * arithmetic parameters remain invariant.
   *
   * Physical limitations do not modify the incidence
   * relation or the arithmetic properties of any integer.
   *
   * ==============================================================================
   *  XII. THEOREM CO-COUPLING
   * ==============================================================================
   *
   *     T-TAC-01     Volumetric addressing.
   *     T-TAC-08     Modular orientation.
   *     T-TAC-11     Composite-family periodicity.
   *     T-TAC-12     Exact modular occupation.
   *     T-TAC-15     Intersection of prime incidences.
   *     T-TAC-16     Prime incidence within sections.
   *     T-TAC-22.3   Structural modular invariance.
   *     T-TAC-22.7   Mathematical non-reiteration.
   *     T-PART       Disjoint arithmetic partition.
   *
   * T-TAC-07 determines the exact incidence positions.
   * T-TAC-08 characterizes their modular orientation.
   * T-TAC-12 determines their total occupation.
   * T-TAC-15 determines their intersections.
   * T-TAC-16 restricts incidence to discrete sections.
   *
   * T-TAC-22.3 reduces the dimensionality of the relation
   * whenever its modular invariance conditions are satisfied.
   *
   * Arithmetic determines the incidence.
   * Geometry manifests its spatial organization.
   * Computation exploits its mathematical invariance.
   *
   * ==============================================================================
   */
  /* T-TAC-07  Incidencia prima volumétrica:  p | n  ⇔  x + B·y + B²·z ≡ −L (mod p).
     Por fila (y,z):  r_p = (−L − B·y − B²·z) mod p ;  x = r_p + k·p < B. */
  T.residuoFila = function (L, B, p, y, z) { return mod(-L - B * y - B * B * z, p); };
  T.contarFila = function (L, B, p, y, z) { var r = T.residuoFila(L, B, p, y, z); return r >= B ? 0n : (B - 1n - r) / p + 1n; };
  T.incidenciaFila = function (L, B, p, y, z) { var r = T.residuoFila(L, B, p, y, z), out = []; for (var x = r; x < B; x += p) out.push(x); return out; };
  T.divide = function (L, B, p, x, y, z) { return mod(T.dir(L, B, x, y, z), p) === 0n; };


  /* ==============================================================================
   *  T-TAC-08 — MODULAR ORIENTATION
   * ==============================================================================
   *
   * REFERENCE:           Chapter 11, Sections 11.1–11.8
   * DEPENDENCIES:        T-TAC-01, T-TAC-07
   *
   * ==============================================================================
   *  I. MATHEMATICAL FOUNDATION
   * ==============================================================================
   *
   *     n = L + x + B*y + B²*z
   *
   * By T-TAC-07:
   *
   *     p | n  <=>  x+B*y+B²*z ≡ −L (mod p)
   *
   * Define the canonical modular coefficients:
   *
   *     b   = B mod p
   *     b2  = b² mod p
   *     rhs = (−L) mod p
   *
   * Consequently:
   *
   *     p | n  <=>  x+b*y+b2*z ≡ rhs (mod p)
   *
   * The spatial orientation of prime incidence is determined
   * by the residue of the cubic dimension modulo p.
   *
   * Changing the cubic dimension may change the geometric
   * organization of incidence without changing the identity
   * or divisibility of any given integer.
   *
   * ==============================================================================
   *  II. DOMAIN AND PRECONDITIONS
   * ==============================================================================
   *
   *     p ∈ P
   *     L ∈ Z
   *     B ∈ Z, B >= 1
   *
   *     C_B = {0, ..., B−1}³
   *
   *     D_B = [L,L+B³−1] ∩ Z
   *
   *     0 <= x,y,z < B
   *
   *     0 <= b   < p
   *     0 <= b2  < p
   *     0 <= rhs < p
   *
   * The primality of p is a premise of T-TAC-08.
   *
   * The coefficient reduction itself remains arithmetically
   * valid for every strictly positive integer modulus.
   *
   * The implementation determines modular orientation.
   * It does not certify the primality of the supplied modulus.
   *
   * All arithmetic parameters must preserve exact integer
   * identity as BigInt.
   *
   * ==============================================================================
   *  III. EXACT MODULAR COEFFICIENT REDUCTION
   * ==============================================================================
   *
   *     B ≡ b (mod p)
   *
   *     B² ≡ b² ≡ b2 (mod p)
   *
   *     −L ≡ rhs (mod p)
   *
   * Therefore:
   *
   *     x+B*y+B²*z ≡ −L (mod p)
   *
   * if and only if:
   *
   *     x+b*y+b2*z ≡ rhs (mod p)
   *
   * Reduction of the coefficients preserves the complete
   * solution set of the original incidence relation.
   *
   * No approximation, geometric transformation or
   * enumeration of arithmetic positions is required.
   *
   * ==============================================================================
   *  IV. MODULAR ORIENTATION CLASSES
   * ==============================================================================
   *
   * [01] PARALLEL PLANES
   *
   *      b  = 0
   *      b2 = 0
   *
   *      x ≡ rhs (mod p)
   *
   *      The solution set consists of discrete planes:
   *
   *          x = c, c ≡ rhs (mod p)
   *
   *      These planes are parallel to the face x = 0.
   *
   *      Incidence is independent of y and z.
   *
   *      Implementation label:
   *
   *          'planos paralelos'
   *
   * [02] DIAGONAL PLANES
   *
   *      b  = 1
   *      b2 = 1
   *
   *      x+y+z ≡ rhs (mod p)
   *
   *      The solution set consists of discrete planes:
   *
   *          x+y+z = c, c ≡ rhs (mod p)
   *
   *      These planes are orthogonal to the main diagonal
   *      of the cubic coordinate system.
   *
   *      Implementation label:
   *
   *          'planos diagonales'
   *
   * [03] ALTERNATE DIAGONAL PLANES
   *
   *      p > 2
   *      b  = p−1
   *      b2 = 1
   *
   *      Since p−1 ≡ −1 (mod p):
   *
   *          x−y+z ≡ rhs (mod p)
   *
   *      The solution set consists of discrete planes:
   *
   *          x−y+z = c, c ≡ rhs (mod p)
   *
   *      Implementation label:
   *
   *          'planos diagonales alternos'
   *
   * [04] WEIGHTED MODULAR ORIENTATION
   *
   *      b ∉ {0,1,p−1}
   *
   *      x+b*y+b2*z ≡ rhs (mod p)
   *
   *      The incidence relation retains its reduced
   *      modular coefficient vector:
   *
   *          (1,b,b2)
   *
   *      Implementation label:
   *
   *          'orientación modular ponderada'
   *
   * These classes classify the modular incidence relation,
   * not the arithmetic classification of its integers.
   *
   * ==============================================================================
   *  V. DEGENERATE MODULAR CASE: p = 2
   * ==============================================================================
   *
   *     −1 ≡ 1 (mod 2)
   *
   * Consequently:
   *
   *     x−y+z ≡ x+y+z (mod 2)
   *
   * The diagonal and alternate diagonal classes coincide.
   *
   * For p = 2, only two distinct orientation classes exist:
   *
   *     b = 0  =>  Parallel planes.
   *     b = 1  =>  Diagonal planes.
   *
   * The implementation resolves this equivalence
   * deterministically by selecting the diagonal class.
   *
   * The alternate diagonal branch is restricted to p > 2.
   *
   * ==============================================================================
   *  VI. STRUCTURAL DIMENSIONAL REDUCTION
   * ==============================================================================
   *
   *     p | B  <=>  b = 0
   *
   * Consequently:
   *
   *     b2 = 0
   *
   *     x+b*y+b2*z ≡ rhs (mod p)
   *
   * reduces exactly to:
   *
   *     x ≡ rhs (mod p)
   *
   * Therefore:
   *
   *     p | n  <=>  p | (L+x)
   *
   * The three-dimensional incidence relation becomes
   * independent of both transverse coordinates.
   *
   * This is the single-prime structural reduction
   * established by T-TAC-22.3.
   *
   * The reduction concerns the arithmetic relation itself.
   * It is not an approximation or graphical simplification.
   *
   * ==============================================================================
   *  VII. MODULAR INVARIANCE
   * ==============================================================================
   *
   * For two admissible dimensions B and B':
   *
   *     B' ≡ B (mod p)
   *
   * implies:
   *
   *     b'  = b
   *     b2' = b2
   *
   * Consequently, the modular orientation class is preserved.
   *
   * For two admissible origins L and L':
   *
   *     L' ≡ L (mod p)
   *
   * implies:
   *
   *     rhs' = rhs
   *
   * If both congruences hold, the complete reduced modular
   * equation is preserved for the same modulus p.
   *
   * This does not imply equality of the finite cubic domains
   * or equality of their total incidence cardinalities.
   *
   * Orientation invariance and population conservation
   * are distinct mathematical properties.
   *
   * ==============================================================================
   *  VIII. ARITHMETIC IMPLEMENTATION
   * ==============================================================================
   *
   *     [01] T.orientacion(L,B,p)
   *
   *          Determines the canonical modular coefficients
   *          and their corresponding orientation class.
   *
   *     [02] mod(B,p)
   *
   *          Determines the canonical dimension residue b.
   *
   *     [03] mod(b*b,p)
   *
   *          Determines the reduced quadratic coefficient b2.
   *
   *          B² need not be constructed before reduction.
   *
   *     [04] mod(−L,p)
   *
   *          Determines the canonical right-hand residue rhs.
   *
   *     [05] tipo
   *
   *          Selects the orientation class through exact
   *          comparisons of the reduced dimension residue.
   *
   * The returned object contains:
   *
   *     {
   *       b:    BigInt,
   *       b2:   BigInt,
   *       rhs:  BigInt,
   *       tipo: String
   *     }
   *
   * The three BigInt fields define the reduced arithmetic
   * relation for the supplied modulus.
   *
   * The string field identifies its orientation class.
   *
   * The function does not return the incident positions,
   * their total cardinality or a primality certificate.
   *
   * ==============================================================================
   *  IX. MATHEMATICAL INVARIANTS
   * ==============================================================================
   *
   *     [01] Exact arithmetic identity conservation.
   *     [02] Canonical modular coefficient representation.
   *     [03] Equivalence of original and reduced incidence.
   *     [04] Deterministic orientation classification.
   *     [05] Preservation of the incidence solution set.
   *     [06] Exhaustiveness of the orientation classes.
   *     [07] Unambiguous classification for p = 2.
   *     [08] Dimensional reduction whenever p | B.
   *     [09] Orientation invariance under B modulo p.
   *     [10] Right-hand residue invariance under L modulo p.
   *
   * These invariants are independent of camera orientation,
   * rendering resolution and physical representational capacity.
   *
   * ==============================================================================
   *  X. VERIFICATION CONTRACT
   * ==============================================================================
   *
   * Let:
   *
   *     o = T.orientacion(L,B,p)
   *
   * For every admissible input:
   *
   *     0 <= o.b   < p
   *     0 <= o.b2  < p
   *     0 <= o.rhs < p
   *
   *     o.b   = B mod p
   *     o.b2  = B² mod p
   *     o.rhs = (−L) mod p
   *
   * For every admissible coordinate (x,y,z):
   *
   *     T.divide(L,B,p,x,y,z) = true
   *
   * if and only if:
   *
   *     (x+o.b*y+o.b2*z−o.rhs) mod p = 0
   *
   * Orientation classification:
   *
   *     o.b = 0
   *         => o.tipo = 'planos paralelos'
   *
   *     o.b = 1
   *         => o.tipo = 'planos diagonales'
   *
   *     p > 2 AND o.b = p−1
   *         => o.tipo = 'planos diagonales alternos'
   *
   *     Otherwise
   *         => o.tipo = 'orientación modular ponderada'
   *
   * For p = 2:
   *
   *     o.b = 1
   *         => o.tipo = 'planos diagonales'
   *
   * The reduced coefficient relation must preserve
   * incidence membership in both directions.
   *
   * The caller must respect the arithmetic preconditions.
   *
   * ==============================================================================
   *  XI. EXECUTION AND CONSERVATION CONTRACT
   * ==============================================================================
   *
   * Modular orientation is determined through a fixed
   * number of exact arithmetic operations and comparisons.
   *
   * Its determination does not require:
   *
   *     - Enumeration of the cubic volume.
   *     - Enumeration of its rows or layers.
   *     - Materialization of incident positions.
   *     - Coordinate lookup tables.
   *     - Graphical information.
   *
   * The physical cost of BigInt operations depends on
   * the bit length of the arithmetic operands.
   *
   * Under T-TAC-22.7, an available exact orientation
   * result remains reusable while its determining
   * modular parameters remain invariant.
   *
   * The complete reduced relation is determined by:
   *
   *     (p, B mod p, (−L) mod p)
   *
   * Changes in camera orientation or graphical projection
   * do not require recomputation of this arithmetic relation.
   *
   * The function itself does not maintain a result cache.
   *
   * Conservation and reuse of previously computed results
   * belong to the consuming execution architecture.
   *
   * ==============================================================================
   *  XII. THEOREM CO-COUPLING
   * ==============================================================================
   *
   *     T-TAC-01     Volumetric addressing.
   *     T-TAC-07     Volumetric prime incidence.
   *     T-TAC-16     Prime incidence within sections.
   *     T-TAC-22.3   Structural modular invariance.
   *     T-TAC-22.7   Mathematical non-reiteration.
   *
   * T-TAC-01 establishes the arithmetic identity.
   *
   * T-TAC-07 establishes its exact incidence relation.
   *
   * T-TAC-08 reduces the coefficients and determines
   * the modular orientation of that relation.
   *
   * The parallel class is the single-prime instance
   * of the structural reduction of T-TAC-22.3.
   *
   * The diagonal and alternate diagonal classes are
   * instances of T-TAC-16 on whole discrete sections.
   *
   * Arithmetic determines incidence.
   * Modular reduction determines its orientation.
   * Geometry manifests the resulting structure.
   *
   * ==============================================================================
   */
  /* T-TAC-08  Orientación modular según B mod p:  B≡0: x ≡ −L (planos paralelos); B≡1: x+y+z ≡ −L (diagonales);
     B≡−1: x−y+z ≡ −L (diagonales alternos); general: x + b·y + b²·z ≡ −L, b = B mod p (ponderada). */
  T.orientacion = function (L, B, p) {
    var b = mod(B, p), tipo = b === 0n ? 'planos paralelos' : b === 1n ? 'planos diagonales' : (b === p - 1n && p > 2n) ? 'planos diagonales alternos' : 'orientación modular ponderada';
    return { b: b, b2: mod(b * b, p), rhs: mod(-L, p), tipo: tipo };
  };

  /* ==============================================================================
   *  T-TAC-09 — TORUS–CUBE COUPLING
   * ==============================================================================
   *
   * REFERENCE:           Chapter 12, Sections 12.1–12.10
   * DEPENDENCY:          T-TAC-01
   *
   * ==============================================================================
   *  I. MATHEMATICAL FOUNDATION
   * ==============================================================================
   *
   * Cubic arithmetic identity:
   *
   *     n = L + x + B*y + B²*z
   *
   * Toroidal arithmetic identity:
   *
   *     n = L + u + B*v
   *
   * Domain toroid dimensions:
   *
   *     C = B
   *     H = B²
   *
   * Exact forward transformation:
   *
   *     u = x
   *     v = y+B*z
   *
   * Exact inverse transformation:
   *
   *     x = u
   *     y = v mod B
   *     z = floor(v/B)
   *
   * The discrete cube and the domain toroid constitute
   * bijectively coupled representations of the same
   * arithmetic domain.
   *
   * The transformation conserves arithmetic identity,
   * cardinality and arithmetic classification.
   *
   * ==============================================================================
   *  II. DOMAIN AND PRECONDITIONS
   * ==============================================================================
   *
   *     L ∈ Z
   *     B ∈ Z, B >= 1
   *
   * Arithmetic domain:
   *
   *     D_B = [L,L+B³−1] ∩ Z
   *
   * Cubic coordinate domain:
   *
   *     C_B = {0,...,B−1}³
   *
   *     0 <= x,y,z < B
   *
   * Toroidal coordinate domain:
   *
   *     T_B = {0,...,B−1} × {0,...,B²−1}
   *
   *     0 <= u < B
   *     0 <= v < B²
   *
   * Both coordinate domains represent exactly B³
   * arithmetic identities.
   *
   * All arithmetic parameters and coordinates supplied
   * to the implementation must preserve exact integer
   * identity as BigInt.
   *
   * ==============================================================================
   *  III. FORWARD TRANSFORMATION
   * ==============================================================================
   *
   * Define:
   *
   *     F_B : C_B -> T_B
   *
   *     F_B(x,y,z) = (x,y+B*z)
   *
   * Since:
   *
   *     0 <= x < B
   *
   *     0 <= y+B*z
   *
   *        <= (B−1)+B*(B−1)
   *
   *         = B²−1
   *
   * Consequently:
   *
   *     0 <= u < B
   *     0 <= v < B²
   *
   * Every admissible cubic position determines exactly
   * one admissible toroidal position.
   *
   * The cubic column coordinate x is preserved as u.
   *
   * The remaining coordinates y and z are coupled
   * into the single toroidal row coordinate v.
   *
   * ==============================================================================
   *  IV. INVERSE TRANSFORMATION
   * ==============================================================================
   *
   * Define:
   *
   *     G_B : T_B -> C_B
   *
   *     G_B(u,v) = (u,v mod B,floor(v/B))
   *
   * By Euclidean division:
   *
   *     v = B*floor(v/B) + (v mod B)
   *
   *     0 <= v mod B < B
   *
   * Since:
   *
   *     0 <= v < B²
   *
   * it follows that:
   *
   *     0 <= floor(v/B) < B
   *
   * Therefore:
   *
   *     x = u
   *     y = v mod B
   *     z = floor(v/B)
   *
   * determines a unique admissible cubic position.
   *
   * The inverse transformation requires no coordinate
   * lookup table or geometric reconstruction.
   *
   * ==============================================================================
   *  V. BIJECTIVITY AND EXACT REVERSIBILITY
   * ==============================================================================
   *
   * Forward transformation followed by its inverse:
   *
   *     G_B(F_B(x,y,z))
   *
   *       = G_B(x,y+B*z)
   *
   *       = (x,(y+B*z) mod B,floor((y+B*z)/B))
   *
   *       = (x,y,z)
   *
   * Inverse transformation followed by the forward map:
   *
   *     F_B(G_B(u,v))
   *
   *       = F_B(u,v mod B,floor(v/B))
   *
   *       = (u,(v mod B)+B*floor(v/B))
   *
   *       = (u,v)
   *
   * Consequently:
   *
   *     G_B = F_B^(-1)
   *
   *     G_B ∘ F_B = Id_C
   *
   *     F_B ∘ G_B = Id_T
   *
   * The transformations are mutually inverse.
   *
   * No admissible position is omitted, duplicated
   * or assigned to multiple arithmetic identities.
   *
   * ==============================================================================
   *  VI. ARITHMETIC IDENTITY CONSERVATION
   * ==============================================================================
   *
   * Substitution of the forward transformation into
   * the toroidal addressing identity gives:
   *
   *     n_T = L+u+B*v
   *
   *         = L+x+B*(y+B*z)
   *
   *         = L+x+B*y+B²*z
   *
   *         = n_C
   *
   * Therefore:
   *
   *     n_T = n_C = n
   *
   * The transformation modifies the coordinate
   * representation without modifying the integer.
   *
   * The arithmetic offset is conserved:
   *
   *     n−L = x+B*y+B²*z
   *
   *         = u+B*v
   *
   * Arithmetic identity is not generated independently
   * by either geometric representation.
   *
   * Both representations address the same integer.
   *
   * ==============================================================================
   *  VII. CARDINALITY CONSERVATION
   * ==============================================================================
   *
   * Cubic cardinality:
   *
   *     |C_B| = B³
   *
   * Domain toroid cardinality:
   *
   *     |T_B| = C*H
   *
   *           = B*B²
   *
   *           = B³
   *
   * Consequently:
   *
   *     |C_B| = |T_B| = |D_B|
   *
   * Cardinality conservation follows from the bijection,
   * not merely from equality of the cardinality formulas.
   *
   * Every arithmetic identity in D_B occurs exactly once
   * in each complete logical coordinate domain.
   *
   * Logical cardinality must not be confused with the
   * number of positions physically materialized or rendered.
   *
   * ==============================================================================
   *  VIII. ARITHMETIC CLASSIFICATION CONSERVATION
   * ==============================================================================
   *
   * Since:
   *
   *     n_C = n_T
   *
   * every arithmetic property of the represented integer
   * remains invariant under the transformation.
   *
   * For every admissible positive modulus q:
   *
   *     q | n_C  <=>  q | n_T
   *
   * For every composite-family index p:
   *
   *     n_C ∈ F_p  <=>  n_T ∈ F_p
   *
   * For primality:
   *
   *     Prime(n_C)  <=>  Prime(n_T)
   *
   * For compositeness:
   *
   *     Composite(n_C)  <=>  Composite(n_T)
   *
   * The arithmetic classification belongs to the integer,
   * not to its coordinate representation.
   *
   * Changing between cube and toroid does not constitute
   * a new arithmetic classification problem.
   *
   * The coupling does not independently establish or
   * certify the primality of an integer.
   *
   * An available exact arithmetic result remains valid
   * for the same identity in either representation.
   *
   * An unresolved computational classification remains
   * unresolved until sufficient evidence is obtained.
   *
   * ==============================================================================
   *  IX. LAYER-TO-BAND CORRESPONDENCE
   * ==============================================================================
   *
   * For a fixed admissible cubic layer:
   *
   *     z = k
   *
   *     0 <= k < B
   *
   * the toroidal row coordinate becomes:
   *
   *     v = y+B*k
   *
   * Since:
   *
   *     0 <= y < B
   *
   * the corresponding toroidal band is:
   *
   *     k*B <= v < (k+1)*B
   *
   * Each horizontal cubic layer becomes exactly B
   * consecutive rows of the domain toroid.
   *
   * Column correspondence is preserved:
   *
   *     u = x
   *
   * Cardinality of each complete band:
   *
   *     B columns * B rows = B²
   *
   * By T-TAC-02, this equals the cardinality of the
   * corresponding horizontal cubic section.
   *
   * The B disjoint cubic layers correspond to B
   * disjoint and exhaustive toroidal row bands.
   *
   * ==============================================================================
   *  X. DOMAIN TOROID AND GENERATOR TOROID
   * ==============================================================================
   *
   * DOMAIN TOROID:
   *
   *     C = B
   *     H = B²
   *
   *     Cardinality = B³
   *
   * Represents every arithmetic identity of D_B.
   *
   * The bijection established by T-TAC-09 applies
   * to this toroidal modality.
   *
   * GENERATOR TOROID:
   *
   * Represents the known prime identities of an interval.
   *
   * Its correspondence with the cube is established
   * through shared arithmetic identities.
   *
   * It is not the complete domain toroid and must not
   * be assigned the domain toroid cardinality B³.
   *
   * T-TAC-09 does not establish a bijection between
   * the complete cubic domain and the generator toroid.
   *
   * The two toroidal modalities must remain distinct.
   *
   * ==============================================================================
   *  XI. ARITHMETIC IMPLEMENTATION
   * ==============================================================================
   *
   *     [01] T.aToroide(L,B,n)
   *
   *          Recovers the exact cubic coordinates through:
   *
   *              c = T.inv(L,B,n)
   *
   *          Applies the forward coupling:
   *
   *              u = c.x
   *              v = c.y+B*c.z
   *
   *          Returns:
   *
   *              { u: BigInt, v: BigInt }
   *
   *     [02] T.deToroide(L,B,u,v)
   *
   *          Recovers the arithmetic identity directly:
   *
   *              n = L+u+B*v
   *
   *          Returns the exact integer as BigInt.
   *
   *          Cubic coordinate reconstruction is not
   *          required to recover the arithmetic identity.
   *
   *     [03] T.deToroideCoord(B,u,v)
   *
   *          Recovers the cubic coordinates through:
   *
   *              x = u
   *              y = mod(v,B)
   *              z = fdiv(v,B)
   *
   *          Returns:
   *
   *              { x: BigInt, y: BigInt, z: BigInt }
   *
   *     [04] T.inv
   *
   *          Supplies exact inverse volumetric addressing
   *          according to T-TAC-01.
   *
   *     [05] mod
   *
   *          Supplies the canonical Euclidean remainder.
   *
   *     [06] fdiv
   *
   *          Supplies exact mathematical floor division.
   *
   * All arithmetic transformations operate independently
   * of graphical coordinates and floating-point geometry.
   *
   * ==============================================================================
   *  XII. MATHEMATICAL INVARIANTS
   * ==============================================================================
   *
   *     [01] Exact arithmetic identity conservation.
   *     [02] Conservation of arithmetic offset.
   *     [03] Exact cubic-to-toroidal correspondence.
   *     [04] Exact toroidal-to-cubic correspondence.
   *     [05] Bijectivity.
   *     [06] Mutual inverse transformations.
   *     [07] Conservation of logical cardinality.
   *     [08] Conservation of arithmetic classification.
   *     [09] Conservation of divisibility relations.
   *     [10] Conservation of composite-family membership.
   *     [11] Preservation of column correspondence.
   *     [12] Exact layer-to-band correspondence.
   *     [13] Absence of omitted or duplicated identities.
   *
   * These invariants are independent of camera orientation,
   * graphical projection, rendering resolution and physical
   * representational capacity.
   *
   * ==============================================================================
   *  XIII. VERIFICATION CONTRACT
   * ==============================================================================
   *
   * For every admissible arithmetic identity n:
   *
   *     c = T.inv(L,B,n)
   *
   *     t = T.aToroide(L,B,n)
   *
   * The forward transformation must satisfy:
   *
   *     t.u = c.x
   *
   *     t.v = c.y+B*c.z
   *
   *     0 <= t.u < B
   *
   *     0 <= t.v < B²
   *
   * Arithmetic identity round trip:
   *
   *     T.deToroide(L,B,t.u,t.v) = n
   *
   * Cubic coordinate round trip:
   *
   *     c' = T.deToroideCoord(B,t.u,t.v)
   *
   *     c'.x = c.x
   *     c'.y = c.y
   *     c'.z = c.z
   *
   * Independent toroidal coordinate round trip:
   *
   *     n' = T.deToroide(L,B,u,v)
   *
   *     t' = T.aToroide(L,B,n')
   *
   *     t'.u = u
   *     t'.v = v
   *
   * Domain endpoint correspondence:
   *
   *     T.aToroide(L,B,L)
   *
   *         = (0,0)
   *
   *     T.aToroide(L,B,L+B³−1)
   *
   *         = (B−1,B²−1)
   *
   * Degenerate dimension:
   *
   *     B = 1
   *
   *     C = H = 1
   *
   *     T.aToroide(L,1,L) = (0,0)
   *
   *     T.deToroide(L,1,0,0) = L
   *
   *     T.deToroideCoord(1,0,0) = (0,0,0)
   *
   * The caller must ensure arithmetic domain membership
   * and admissible coordinate bounds.
   *
   * The current functions do not independently reject
   * every input outside their mathematical domain.
   *
   * ==============================================================================
   *  XIV. EXECUTION AND CONSERVATION CONTRACT
   * ==============================================================================
   *
   * The coordinate coupling is determined through exact
   * integer multiplication, addition and Euclidean division.
   *
   * The transformation does not require:
   *
   *     - Enumeration of the arithmetic domain.
   *     - Coordinate lookup tables.
   *     - Materialization of cubic positions.
   *     - Materialization of toroidal positions.
   *     - Graphical projection.
   *     - Reclassification of arithmetic identities.
   *
   * The number of arithmetic operations is independent
   * of the logical domain cardinality.
   *
   * The physical cost of those operations depends on
   * the bit length of the arithmetic operands.
   *
   * Under T-TAC-22.7, available exact arithmetic results
   * remain reusable when their determining inputs
   * remain invariant.
   *
   * Switching between cubic and toroidal representations
   * must not invalidate a conserved arithmetic result
   * solely because its geometric coordinates change.
   *
   * Arithmetic classification and coordinate projection
   * constitute distinct computational responsibilities.
   *
   * The coupling functions do not implement graphical
   * resource admission, result caching or certification.
   *
   * These responsibilities belong to the corresponding
   * consuming architectural components.
   *
   * ==============================================================================
   *  XV. THEOREM CO-COUPLING
   * ==============================================================================
   *
   *     T-TAC-01     Volumetric addressing.
   *     T-TAC-02     Quadratic section decomposition.
   *     T-TAC-07     Volumetric prime incidence.
   *     T-TAC-10     Orbital closure.
   *     T-TAC-21.5   Extension to every cycle.
   *     T-TAC-22.1   Plane–cube–toroid co-coupling.
   *     T-TAC-22.7   Mathematical non-reiteration.
   *     T-RNAVE      Reversible arithmetic navigation.
   *
   * T-TAC-09 factors the volumetric addressing of
   * T-TAC-01 through a discrete toroidal surface.
   *
   * T-TAC-10 establishes orbital relations over
   * the toroidal arithmetic domain.
   *
   * T-TAC-21.5 extends the coupling to every
   * admissible arithmetic cycle.
   *
   * T-TAC-22.1 integrates plane, cube and toroid
   * through their common arithmetic identity.
   *
   * T-TAC-22.7 establishes the reuse of available
   * exact results under invariant determining inputs.
   *
   * T-RNAVE exploits the reversible correspondence
   * between arithmetic identity and representation.
   *
   * One arithmetic identity.
   * Multiple coupled coordinate representations.
   * Exact reversible correspondence.
   * No loss of arithmetic information.
   *
   * ==============================================================================
   */
  /* T-TAC-09  Acoplamiento toroide–cubo:  C = B, H = B² ;  u = x, v = y + B·z ;  x = u, y = v mod B, z = ⌊v/B⌋. */
  T.aToroide = function (L, B, n) { var c = T.inv(L, B, n); return { u: c.x, v: c.y + B * c.z }; };
  T.deToroide = function (L, B, u, v) { return L + u + B * v; };         // n = L + u + B·v  (misma identidad)
  T.deToroideCoord = function (B, u, v) { return { x: u, y: mod(v, B), z: fdiv(v, B) }; };

  /* T-TAC-10  Cierre orbital (capacidad M, paso q):  D = gcd(M,q) órbitas disjuntas de longitud T = M/gcd(M,q) ; T·q ≡ 0 (mod M). */
  T.orbitas = function (M, q) { var d = gcd(M, q); return { D: d, T: M / d, cierra: mod((M / d) * q, M) === 0n }; };

  /* T-TAC-11  Periodicidad factorial:  W_q = ∏_{p<q} p ;  F_q = { q·k : k ≥ q, gcd(k, W_q) = 1 } ;  P_q = q·W_q ;  O_q = φ(W_q). */
  function primosHasta(n) { if (BigInt(n) > 9007199254740991n) return T.raci.primosHasta(n);   /* sobre 2^53−1 la conversión a Number no es exacta: se usa la ruta con origen BigInt */
    var s = [], c = new Uint8Array(Number(n) + 1), i, j, out = []; for (i = 2; i <= Number(n); i++) { if (!c[i]) { out.push(big(i)); for (j = i * i; j <= Number(n); j += i) c[j] = 1; } } return out; }
  T.primosHasta = primosHasta;
  T.primosMenores = function (q) { return primosHasta(q - 1n); };
  T.W = function (q) { return T.primosMenores(q).reduce(function (a, p) { return a * p; }, 1n); };
  T.periodo = function (q) { return q * T.W(q); };
  T.ocupacionPeriodo = function (q) { return T.primosMenores(q).reduce(function (a, p) { return a * (p - 1n); }, 1n); };

  /* T-TAC-12  Ocupación modular exacta.  A_q(L,U) = ⌊U/q⌋ − ⌊(L−1)/q⌋ (múltiplos de q en [L,U]).
     a = máx(q, ⌈L/q⌉), b = ⌊U/q⌋ ; si a ≤ b:  O_q = Σ_{d | W_q} μ(d)(⌊b/d⌋ − ⌊(a−1)/d⌋) ; si a > b: 0. */
  T.multiplos = function (q, L, U) { return fdiv(U, q) - fdiv(L - 1n, q); };
  /* ── T-RACI (Reutilización Aritmética Conservativa de Intervalos) · contrato de X_MOTORS/ttac/raci.hpp ──
     Núcleo: O = Σ_{d | W} μ(d)(⌊b/d⌋ − ⌊(a−1)/d⌋), recorrido DFS de los productos libres de cuadrados con poda determinista:
       · C(d)=0 ⇒ todo múltiplo de d tiene C=0 (los múltiplos de d' ⊂ múltiplos de d)  → rama eliminada;
       · primos en orden ASCENDENTE: d·p_i > b ⇒ d·p_j > b para todo j ≥ i  → `break` exacto (en orden descendente este `break` es incorrecto).
     Estadísticas: visited (nodos), zero (ramas con C=0), terms (términos sumados), podadas (productos > b descartados por cota). */
  var R = T.raci = {};
  R.contadores = { criba: 0 };                          /* instrumentación: nº de ejecuciones del tamiz segmentado (prueba de no reiteración) */
  var BASE = null;   /* un solo estado lógico de cobertura: frontera H y primos hasta H. Sin copias solapadas. */
  var UMBRAL_COMPACTO = 8000000n;
  var CHK = 4096;
  function raizEntera(n) {
    if (n < 2n) return n;
    var x = 1n << BigInt(Math.ceil(n.toString(2).length / 2)), s;
    while ((s = (x + n / x) >> 1n) < x) x = s;
    return x;
  }
  function crearCompacto() {
    return { compacto: true, gaps: new Uint16Array(1024), n: 0, chkI: [0], chkP: [2], prev: 0, curI: -1, curP: 0 };
  }
  function asegurarGap(st, need) {
    if (need <= st.gaps.length) return;
    var cap = st.gaps.length;
    while (cap < need) cap *= 2;
    var ng = new Uint16Array(cap); ng.set(st.gaps); st.gaps = ng;
  }
  function agregarPrimo(st, p) {
    p = Number(p);
    if (st.n === 0) {
      if (p !== 2) return;
      st.n = 1; st.prev = 2; return;
    }
    var gap = p - st.prev;
    if (gap <= 0 || gap > 65535) throw new Error('salto de primos fuera de la representación compacta p='+p+' prev='+st.prev+' n='+st.n);
    asegurarGap(st, st.n);
    st.gaps[st.n - 1] = gap;
    st.n++;
    st.prev = p;
    if ((st.n - 1) % CHK === 0) { st.chkI.push(st.n - 1); st.chkP.push(p); }
  }
  function primoEn(st, i) {
    if (i < 0 || i >= st.n) return undefined;
    if (i === 0) return 2n;
    if (st.curI === i) return BigInt(st.curP);
    if (st.curI >= 0 && i === st.curI + 1) {
      st.curP += st.gaps[st.curI];
      st.curI = i;
      return BigInt(st.curP);
    }
    var c = Math.floor(i / CHK);
    if (c >= st.chkI.length) c = st.chkI.length - 1;
    var k = st.chkI[c], p = st.chkP[c];
    while (k < i) { p += st.gaps[k]; k++; }
    st.curI = i; st.curP = p;
    return BigInt(p);
  }
  function cuentaHasta(st, Lc) {
    var lim = Number(Lc);
    if (st.n === 0) return 0;
    if (primoEn(st, st.n - 1) <= Lc) return st.n;
    var lo = 0, hi = st.n - 1;
    while (lo < hi) {
      var md = (lo + hi + 1) >> 1;
      if (primoEn(st, md) <= Lc) lo = md; else hi = md - 1;
    }
    return primoEn(st, 0) <= Lc ? lo + 1 : 0;
  }
  function vista(st, n) {
    var obj = {
      length: n,
      __interna: true,
      map: function (fn) { var out = new Array(n), i; for (i = 0; i < n; i++) out[i] = fn(primoEn(st, i), i, obj); return out; },
      filter: function (fn) { var out = [], i, v; for (i = 0; i < n; i++) { v = primoEn(st, i); if (fn(v, i, obj)) out.push(v); } return out; },
      some: function (fn) { var i; for (i = 0; i < n; i++) if (fn(primoEn(st, i), i, obj)) return true; return false; },
      slice: function (a, b) {
        a = a == null ? 0 : a; b = b == null ? n : b;
        if (a < 0) a = n + a; if (b < 0) b = n + b;
        var out = [], i; for (i = a; i < b && i < n; i++) out.push(primoEn(st, i)); return out;
      },
      forEach: function (fn) { var i; for (i = 0; i < n; i++) fn(primoEn(st, i), i, obj); }
    };
    return new Proxy(obj, {
      get: function (t, prop) {
        if (typeof prop === 'string' && /^\d+$/.test(prop)) {
          var i = Number(prop);
          return i < n ? primoEn(st, i) : undefined;
        }
        return t[prop];
      }
    });
  }
  function desdeLista(ps) {
    var st = crearCompacto(), i;
    for (i = 0; i < ps.length; i++) agregarPrimo(st, ps[i]);
    return st;
  }
  function entregar(Lc) {
    if (!BASE) return [];
    if (BASE.compacto) return vista(BASE.st, cuentaHasta(BASE.st, Lc));
    var out = [], i;
    for (i = 0; i < BASE.ps.length && BASE.ps[i] <= Lc; i++) out.push(BASE.ps[i]);
    return out;
  }
  function marcarCompacto(st, desde, hasta, marcadores, cancelado) {
    var seg = 1048576n, lo = desde + 1n, hi, n, c, i, p, first, j;
    if (lo < 2n) lo = 2n;
    while (lo <= hasta) {
      if (cancelado && cancelado()) throw new Error('RACI: cancelado');
      hi = lo + seg - 1n; if (hi > hasta) hi = hasta;
      n = Number(hi - lo + 1n);
      c = new Uint8Array(n);
      for (i = 0; i < marcadores.length; i++) {
        p = marcadores[i];
        if (p * p > hi) break;
        first = ((lo + p - 1n) / p) * p;
        if (first < p * p) first = p * p;
        if (first > hi) continue;
        for (j = Number(first - lo); j < n; j += Number(p)) c[j] = 1;
      }
      for (i = 0; i < n; i++) if (!c[i]) agregarPrimo(st, lo + BigInt(i));
      lo = hi + 1n;
    }
  }
  function marcadoresHasta(r) {
    if (!BASE) return [];
    if (!BASE.compacto) {
      var out = [], i;
      for (i = 0; i < BASE.ps.length && BASE.ps[i] <= r; i++) out.push(BASE.ps[i]);
      return out;
    }
    var n = cuentaHasta(BASE.st, r), m = new Array(n), i;
    for (i = 0; i < n; i++) m[i] = primoEn(BASE.st, i);
    return m;
  }
  function convertirSiGrande(Lc) {
    if (BASE && !BASE.compacto && Lc > UMBRAL_COMPACTO) {
      BASE = { lim: BASE.lim, compacto: true, st: desdeLista(BASE.ps) };
    }
  }
  R.primosHasta = function (lim, cancelado) {
    var Lc = BigInt(lim);
    if (BASE && Lc <= BASE.lim) {
      R.contadores.reutilizada = (R.contadores.reutilizada || 0) + 1;
      return entregar(Lc);
    }
    if (BASE && BASE.lim < 2n && Lc >= 2n) BASE = null;
    if (BASE && Lc > BASE.lim) {
      var r = raizEntera(Lc);
      if (r > BASE.lim && r < Lc) R.primosHasta(r, cancelado);
      convertirSiGrande(Lc);
      if (Lc > UMBRAL_COMPACTO && BASE && !BASE.compacto) convertirSiGrande(Lc);
      if (BASE.compacto) {
        marcarCompacto(BASE.st, BASE.lim, Lc, marcadoresHasta(raizEntera(Lc)), cancelado);
        BASE.lim = Lc;
        return entregar(Lc);
      }
      var extra = marcarDesde(BASE.lim, Lc, marcadoresHasta(raizEntera(Lc)), cancelado);
      BASE.ps = BASE.ps.concat(extra);
      BASE.lim = Lc;
      if (Lc > UMBRAL_COMPACTO) { BASE = { lim: Lc, compacto: true, st: desdeLista(BASE.ps) }; }
      return entregar(Lc);
    }
    if (Lc > UMBRAL_COMPACTO) {
      var st = crearCompacto();
      var res0 = primosHastaSeg(raizEntera(Lc) < 2n ? 2n : raizEntera(Lc), cancelado);
      var i0;
      for (i0 = 0; i0 < res0.length; i0++) agregarPrimo(st, res0[i0]);
      BASE = { lim: res0.length ? res0[res0.length - 1] : 1n, compacto: true, st: st };
      if (BASE.lim < 2n) BASE.lim = 1n;
      if (Lc > BASE.lim) {
        marcarCompacto(st, BASE.lim, Lc, marcadoresHasta(raizEntera(Lc)), cancelado);
        BASE.lim = Lc;
      }
      return entregar(Lc);
    }
    var res = primosHastaSeg(lim, cancelado);
    BASE = { lim: Lc, compacto: false, ps: res.slice() };
    return res;
  };
  function marcarDesde(desde, hasta, marcadores, cancelado) {
    var out = [], seg = 1048576n, lo = desde + 1n, hi, n, c, i, p, first, j;
    if (lo < 2n) lo = 2n;
    while (lo <= hasta) {
      if (cancelado && cancelado()) throw new Error('RACI: cancelado');
      hi = lo + seg - 1n; if (hi > hasta) hi = hasta;
      n = Number(hi - lo + 1n);
      c = new Uint8Array(n);
      for (i = 0; i < marcadores.length; i++) {
        p = marcadores[i];
        if (p * p > hi) break;
        first = ((lo + p - 1n) / p) * p;
        if (first < p * p) first = p * p;
        if (first > hi) continue;
        for (j = Number(first - lo); j < n; j += Number(p)) c[j] = 1;
      }
      for (i = 0; i < n; i++) if (!c[i]) out.push(lo + BigInt(i));
      lo = hi + 1n;
    }
    return out;
  }
  function primosHastaSeg(lim, cancelado) {
    R.contadores.criba++;
    var Lm = BigInt(lim), out = [], base = [], i, j, seg = 1048576, c, p, st, r, cb;
    if (Lm < 2n) return out;
    if (Lm <= 9007199254740991n) {                       /* ruta de índices nativos exactos */
      lim = Number(Lm); var lo, hi;
      r = Math.floor(Math.sqrt(lim)); while (r * r > lim) r--; while ((r + 1) * (r + 1) <= lim) r++;   /* ⌊√lim⌋ exacta */
      cb = new Uint8Array(r + 2);
      for (i = 2; i <= r; i++) { if (!cb[i]) { base.push(i); for (j = i * i; j <= r; j += i) cb[j] = 1; } }
      for (lo = 2; lo <= lim; lo += seg) {
        if (cancelado && cancelado()) throw new Error('RACI: cancelado');
        hi = Math.min(lim, lo + seg - 1); c = new Uint8Array(hi - lo + 1);
        for (i = 0; i < base.length; i++) { p = base[i]; if (p * p > hi) break; st = Math.max(p * p, Math.ceil(lo / p) * p); for (j = st; j <= hi; j += p) c[j - lo] = 1; }
        for (i = 0; i <= hi - lo; i++) if (!c[i]) out.push(BigInt(lo + i));
      }
      return out;
    }
    /* ruta con origen BigInt (lim > 2^53−1): mismos tramos; los índices dentro del tramo son Number y el origen de cada tramo es BigInt exacto */
    var rb = (function (n) { var x = 1n << BigInt(Math.ceil(n.toString(2).length / 2)), t; while ((t = (x + n / x) >> 1n) < x) x = t; return x; })(Lm);
    if (rb > 9007199254740991n) throw new RangeError('la base de primos hasta ⌊√lim⌋ excede la representación de índices físicos; se requiere segmentar la base');
    r = Number(rb); cb = new Uint8Array(r + 2);
    for (i = 2; i <= r; i++) { if (!cb[i]) { base.push(i); for (j = i * i; j <= r; j += i) cb[j] = 1; } }
    var loB, hiB, n, bp, first, idx;
    for (loB = 2n; loB <= Lm; loB += BigInt(seg)) {
      if (cancelado && cancelado()) throw new Error('RACI: cancelado');
      hiB = loB + BigInt(seg) - 1n; if (hiB > Lm) hiB = Lm; n = Number(hiB - loB + 1n); c = new Uint8Array(n);
      for (i = 0; i < base.length; i++) {
        bp = BigInt(base[i]); if (bp * bp > hiB) break;
        first = ((loB + bp - 1n) / bp) * bp; if (first < bp * bp) first = bp * bp;
        if (first > hiB) continue; idx = Number(first - loB); p = base[i];
        for (j = idx; j < n; j += p) c[j] = 1;
      }
      for (i = 0; i < n; i++) if (!c[i]) out.push(loB + BigInt(i));
    }
    return out;
  };
  /* T-REIM (X_MOTORS): reducción estructural por invariancia. Estado S = (A,B) con A = ⌊(a−1)/d⌋, B = ⌊b/d⌋ (Ψ(d));
     F(i,A,B) = F(i+1,A,B) − F(i+1,⌊A/p_i⌋,⌊B/p_i⌋) ; F(i,A,A) = 0 ; F(r+1,A,B) = B − A ; H(a,b,W) = F(1,a−1,b).
     Implementación por capas hacia delante: estados equivalentes (misma Ψ) se FUSIONAN sumando su coeficiente entero (d₁∼d₂ ⇒ d₁m∼d₂m);
     estado con A = B → anulado (C_d = 0 ⇒ C_dm = 0); coeficiente 0 → cancelación algebraica anticipada; p_i > B (base ascendente) → saturación:
     los factores restantes no pueden dividir y el estado contribuye c·(B−A) de inmediato. Sin recursión (profundidad = nº de capas). */
  var VALIDADAS = [];
  function esPrimoElemento(pv) {
    if (pv < 2n) return false;
    if (pv === 2n || pv === 3n) return true;
    if (pv % 2n === 0n) return false;
    var r = raizEntera(pv), d;
    for (d = 3n; d <= r; d += 2n) if (pv % d === 0n) return false;
    return true;
  }
  function baseValida(ps) {
    var sig = '', iv;
    for (iv = 0; iv < ps.length; iv++) sig += String(ps[iv]) + ',';
    if (VALIDADAS.indexOf(sig) >= 0) return true;
    for (iv = 0; iv < ps.length; iv++) {
      var pv = ps[iv];
      if (typeof pv !== 'bigint' || pv < 2n || (iv > 0 && pv <= ps[iv - 1])) return false;
      if (!esPrimoElemento(pv)) return false;
    }
    VALIDADAS.push(sig);
    return true;
  }
  R.reim = function (a, b, ps) {
    var st = { estados: 1n, fusiones: 0n, anulados: 0n, cancelados: 0n, saturados: 0n, capas: 0n, anchoMax: 1n };
    if (a < 1n) return { error: 'DOMINIO_INVALIDO', stats: st };
    if (!baseValida(ps)) return { error: 'BASE_INVALIDA', stats: st };
    if (a > b) return { valor: 0n, stats: st };
    if (b <= 9007199254740991n) {                      /* vía de enteros nativos exactos (todo estado y coeficiente < 2^53): mismos pasos, sin BigInt por estado */
      var nb = Number(b), na = Number(a - 1n), nps = ps, tn = 0n, curN = new Map(), ii, pp, nxN, ent, cc, AA, BB, mapA, xa, key2;
      var safe = true, acc = 0;                           /* acumulador de contribución: se mantiene en Number mientras |acc| < 2^53 y se vuelca a BigInt antes de salir de rango */
      function ponN(m, A_, B_, c_) {
        if (A_ === B_) { st.anulados++; return; }
        var mm = m.get(B_); if (!mm) { mm = new Map(); m.set(B_, mm); }
        var x = mm.get(A_); if (x !== undefined) { mm.set(A_, x + c_); st.fusiones++; } else { mm.set(A_, c_); st.estados++; }
      }
      function vuelca() { tn += BigInt(acc); acc = 0; }
      function suma(c_, w_) { var t_ = c_ * w_; if (!Number.isSafeInteger(t_) || !Number.isSafeInteger(acc + t_)) { vuelca(); tn += BigInt(c_) * BigInt(w_); } else acc += t_; }
      ponN(curN, na, nb, 1);
      for (ii = 0; ii < nps.length && curN.size; ii++) {
        pp = Number(nps[ii]); nxN = new Map(); st.capas++; var ancho = 0;
        for (var eb of curN) { BB = eb[0]; for (var ea of eb[1]) { AA = ea[0]; cc = ea[1];
          if (cc === 0) { st.cancelados++; continue; }
          if (pp > BB) { suma(cc, BB - AA); st.saturados++; continue; }
          ponN(nxN, AA, BB, cc); ponN(nxN, Math.floor(AA / pp), Math.floor(BB / pp), -cc);
          if (!Number.isSafeInteger(Math.abs(cc) * 2)) { safe = false; } } }
        curN = nxN; for (var q2 of curN.values()) ancho += q2.size; if (BigInt(ancho) > st.anchoMax) st.anchoMax = BigInt(ancho);
        if (!safe) break;
      }
      if (safe) { for (var eb2 of curN) { for (var ea2 of eb2[1]) suma(ea2[1], eb2[0] - ea2[0]); } vuelca(); return { valor: tn, stats: st }; }
      st = { estados: 1n, fusiones: 0n, anulados: 0n, cancelados: 0n, saturados: 0n, capas: 0n, anchoMax: 1n };   /* coeficientes fuera de rango nativo: se repite por la vía BigInt exacta */
    }
    var tot = 0n, cur = new Map(), i, p, nx, it, e, k, c, A, B, A2, B2;
    cur.set((a - 1n) + ',' + b, { A: a - 1n, B: b, c: 1n });
    function pon(m, A_, B_, c_) {
      if (A_ === B_) { st.anulados++; return; }
      var key = A_ + ',' + B_, x = m.get(key);
      if (x) { x.c += c_; st.fusiones++; } else { m.set(key, { A: A_, B: B_, c: c_ }); st.estados++; }
    }
    for (i = 0; i < ps.length && cur.size; i++) {
      p = ps[i]; nx = new Map(); st.capas++;
      for (e of cur.values()) {
        c = e.c; A = e.A; B = e.B;
        if (c === 0n) { st.cancelados++; continue; }
        if (p > B) { tot += c * (B - A); st.saturados++; continue; }
        pon(nx, A, B, c); A2 = A / p; B2 = B / p; pon(nx, A2, B2, -c);
      }
      cur = nx; if (BigInt(cur.size) > st.anchoMax) st.anchoMax = BigInt(cur.size);
    }
    for (e of cur.values()) tot += e.c * (e.B - e.A);
    return { valor: tot, stats: st };
  };
  /* T-REIM §4/§6: Ψ(d) = (⌊b/d⌋, ⌊(a−1)/d⌋) y clases de equivalencia de los divisores d ∈ [d0, d1]; devuelve estados distintos, divisores nulos (C_d = 0) y las clases con ≥ 2 divisores. */
  R.psi = function (a, b, d) { return [fdiv(b, d), fdiv(a - 1n, d)]; };
  R.clasesPsi = function (a, b, d0, d1) {
    var mapa = new Map(), d, k, nulos = 0n, multi = [];
    for (d = d0; d <= d1; d++) { k = fdiv(b, d) + ',' + fdiv(a - 1n, d); if (!mapa.has(k)) mapa.set(k, { B: fdiv(b, d), A: fdiv(a - 1n, d), d0: d, d1: d, n: 0n }); var e = mapa.get(k); e.d1 = d; e.n++; if (e.A === e.B) nulos++; }
    mapa.forEach(function (e) { if (e.n >= 2n) multi.push({ A: e.A, B: e.B, d0: e.d0, d1: e.d1, n: e.n, ocupacion: e.B - e.A }); });
    return { divisores: d1 - d0 + 1n, estados: BigInt(mapa.size), nulos: nulos, clases: multi };
  };
  R.nucleo = function (a, b, ps, st) {                  /* a,b enteros BigInt; ps ascendente; st = {visited,zero,terms,podadas} (se actualiza) */
    st = st || { visited: 0n, zero: 0n, terms: 0n, podadas: 0n };
    if (a < 1n) return { error: 'DOMINIO_INVALIDO', stats: st };
    for (var iv = 0; iv < ps.length; iv++) {                  /* base: enteros ≥ 2, estrictamente ascendentes, sin divisores entre los anteriores (la poda por producto y la identidad de Möbius lo exigen) */
      var pv = ps[iv]; if (typeof pv !== 'bigint' || pv < 2n || (iv > 0 && pv <= ps[iv - 1])) return { error: 'BASE_INVALIDA', stats: st };
      for (var jv = 0; jv < iv && ps[jv] * ps[jv] <= pv; jv++) if (pv % ps[jv] === 0n) return { error: 'BASE_INVALIDA', stats: st };
    }
    if (a > b) return { valor: 0n, stats: st };
    var tot = 0n, lo = a - 1n;
    (function walk(d, start, neg) {
      st.visited++; var c = fdiv(b, d) - fdiv(lo, d);
      if (c === 0n) { st.zero++; return; }
      st.terms++; tot += neg ? -c : c;
      for (var k = start; k < ps.length; k++) { var nx = d * ps[k]; if (nx > b) { st.podadas += BigInt(ps.length - k); break; } walk(nx, k + 1, !neg); }
    })(1n, 0, false);
    return { valor: tot, stats: st };
  };
  /* family: contrato del .hpp. opts.proveedor(q)→primos < q ascendentes (por defecto: tamiz segmentado hasta min(q−1,b));
     opts.certificado(q)→bool (autoridad de primalidad delegada: OM337/certificates; sin él no se exige).
     Resultado { valor, stats } | { error: 'DOMINIO_INVALIDO'|'PRIMO_INVALIDO'|'PROVEEDOR_AUSENTE' }  (sin excepciones). */
  /* entero exacto: BigInt, Number que cumpla Number.isSafeInteger, o cadena decimal exacta; cualquier otra forma → null (sin coerción) */
  function enteroExacto(x) {
    if (typeof x === 'bigint') return x;
    if (typeof x === 'number') return Number.isSafeInteger(x) ? BigInt(x) : null;
    if (typeof x === 'string' && /^[0-9]+$/.test(x)) return BigInt(x);
    return null;
  }
  R.enteroExacto = enteroExacto;
  R.family = function (L, U, q, opts) {
    opts = opts || {}; L = enteroExacto(L); U = enteroExacto(U); q = enteroExacto(q);
    if (L === null || U === null || q === null) return { error: 'ENTRADA_NO_ENTERA' };
    if (L < 2n || U < L || q < 2n) return { error: 'DOMINIO_INVALIDO' };
    if (opts.certificado) {                                              /* autoridad delegada: su indisponibilidad es un estado, no una excepción */
      var cert; try { cert = opts.certificado(q); } catch (e) { return { error: 'CERTIFICADOR_NO_DISPONIBLE', detalle: String(e && e.message || e) }; }
      if (cert !== true) return { error: 'PRIMO_INVALIDO' };
    }
    var a = cdiv(L, q); if (a < q) a = q; var b = fdiv(U - 1n, q);      /* intervalo semiabierto [L,U) como en raci.hpp */
    if (a > b) {                                                         /* intervalo sin múltiplos admisibles: q igualmente debe ser primo (divisores primos ≤ √q, raíz entera exacta) */
      var rq = 1n; while (rq * rq <= q) rq *= 2n; var lo2 = rq / 2n, hi2 = rq; while (lo2 < hi2) { var md = (lo2 + hi2 + 1n) / 2n; if (md * md <= q) lo2 = md; else hi2 = md - 1n; }
      var pr; try { pr = R.primosHasta(lo2, opts.cancelado); } catch (e) { return { error: 'PROVEEDOR_AUSENTE', detalle: String(e && e.message || e) }; }
      for (var z = 0; z < pr.length; z++) if (q % BigInt(pr[z]) === 0n) return { error: 'PRIMO_INVALIDO' };
      return { valor: 0n, stats: { visited: 0n, zero: 0n, terms: 0n, podadas: 0n } };
    }
    /* autoridad de la base: exactamente {primos < q} (con a ≤ b: b ≥ q, luego lim = q−1). Una sola criba por llamada: la base propia del motor; un proveedor externo se contrasta con ella. */
    var lim = q - 1n < b ? q - 1n : b, ref, ps = null, k;
    try { ref = R.primosHasta(lim, opts.cancelado); } catch (e) { return { error: 'PROVEEDOR_AUSENTE', detalle: String(e && e.message || e) }; }
    if (opts.proveedor) {
      var ext; try { ext = opts.proveedor(q); } catch (e) { return { error: 'PROVEEDOR_AUSENTE', detalle: String(e && e.message || e) }; }
      if (!Array.isArray(ext)) return { error: 'PROVEEDOR_AUSENTE' };
      if (ext.length !== ref.length) return { error: 'BASE_INCOMPLETA' };
      for (k = 0; k < ext.length; k++) { var v = enteroExacto(ext[k]); if (v === null || v !== BigInt(ref[k])) return { error: 'BASE_INCOMPLETA' }; }
    }
    ps = ref;
    for (k = 0; k < ps.length; k++) if (q % BigInt(ps[k]) === 0n) return { error: 'PRIMO_INVALIDO' };   /* q primo ⇔ ningún primo < q lo divide */
    return opts.metodo === 'mobius' ? R.nucleo(a, b, ps, null) : R.reim(a, b, ps);   /* T-REIM es el núcleo prioritario; Möbius con poda queda como referencia (opts.metodo = 'mobius') */
  };
  R.update = function (viejo, saliente, entrante) {       /* O_q(J) = O_q(I) − O_q(I\J) + O_q(J\I) */
    viejo = enteroExacto(viejo); saliente = enteroExacto(saliente); entrante = enteroExacto(entrante);
    if (viejo === null || saliente === null || entrante === null) return { error: 'ENTRADA_NO_ENTERA' };
    if (saliente < 0n || entrante < 0n || viejo < saliente) return { error: 'DOMINIO_INVALIDO' };
    return { valor: viejo - saliente + entrante };
  };
  R.intervaloInclusivo = function (L, U) { return L >= U ? [0n, -1n] : [L, U - 1n]; };   /* [L,U) → [a,b] */
  T.ocupacionFamilia = function (q, L, U) {            /* O_q sobre [L,U] inclusivo; misma identidad, un solo núcleo */
    if (U < L) return 0n;   /* intervalo inclusivo vacío */ var L2 = L < 2n ? 2n : L, r = R.family(L2, (U < L2 ? L2 : U) + 1n, q, {});     /* [L,U] inclusivo → [L,U+1) */ if (r.error) throw new Error('T-RACI: ' + r.error + (r.detalle ? ' (' + r.detalle + ')' : '')); return r.valor;
  };

  /* T-TAC-13  Proyección primorial:  P_j = ∏_{i≤j} p_i ;  (n mod P_{j+1}) mod P_j = n mod P_j. */
  T.primerosN = function (n) { n = Number(n); var lim = 128; for (;;) { var ps = R.primosHasta(lim); if (ps.length >= n) return ps.slice(0, n); lim *= 2; } };   /* los n primeros primos, sin cota fija */
  T.primorial = function (j) { return T.primerosN(j).reduce(function (a, p) { return a * p; }, 1n); };
  T.proyecta = function (n, j) { j = Number(j); return mod(mod(n, T.primorial(j + 1)), T.primorial(j)) === mod(n, T.primorial(j)); };

  /* T-TAC-14  Ocupación residual:  φ(P) = ∏ (p−1) ;  ρ(P) = ∏ (p−1)/p  (se devuelve la fracción exacta φ/P). */
  T.phiPrimorial = function (j) { return T.primerosN(j).reduce(function (a, p) { return a * (p - 1n); }, 1n); };
  T.densidadPrimorial = function (j) { return { num: T.phiPrimorial(j), den: T.primorial(j) }; };

  /* T-TAC-15  Intersección modular:  p | n ∧ q | n ⇔ pq | n  (p ≠ q primos) ;  conjunto S: ∏S | n. Conteo en el cubo. */
  T.intersecta = function (n, S) { var m = S.reduce(function (a, p) { return a * p; }, 1n); return mod(n, m) === 0n; };
  T.contarInterseccion = function (L, B, S) { var m = S.reduce(function (a, p) { return a * p; }, 1n); return T.multiplos(m, L, L + B ** 3n - 1n); };

  /* T-TAC-16  Incidencia sobre secciones  n = A + α·i + β·j :  α·i + β·j ≡ −A (mod p).
     p ∤ α:  i ≡ −α⁻¹(A + β·j) (mod p).  p | α, p ∤ β:  condición solo sobre j.  p | α y p | β:  sección completa dentro/fuera según A. */
  T.seccion = function (A, al, be, p, j) {
    var a = mod(al, p), b = mod(be, p);
    if (a !== 0n) return { caso: 'i', i0: mod(-inv(a, p) * (A + be * j), p) };
    if (b !== 0n) return { caso: 'j', j0: mod(-inv(b, p) * A, p), cumple: mod(be * j + A, p) === 0n };
    return { caso: 'completa', cumple: mod(A, p) === 0n };
  };
  /* Diagonal x=y:  n = L + (B+1)·x + B²·z ;  si B ≡ −1 (mod p):  z ≡ −L (mod p). */
  T.diagonalXY = function (L, B, p) { return { A: L, alfa: B + 1n, beta: B * B, reducida: mod(B + 1n, p) === 0n && mod(B * B, p) === 1n, z0: mod(-L, p) }; };

  /* ═══ T-TAC-21 · Extensión Toroidal Conservativa (TTAC.md §T-TAC-21) ═══ */
  var X21 = T.ext = {};
  X21.E = function (L, M, n) { if (M <= 0n || n < L) return null; return { k: fdiv(n - L, M), r: mod(n - L, M) }; };            /* 𝓔_M(n) = (⌊(n−L)/M⌋, (n−L) mod M) */
  X21.Einv = function (L, M, k, r) { return L + k * M + r; };                                                                   /* 𝓔_M⁻¹(k,r) = L + kM + r */
  X21.ciclo = function (L, M, k) { return [L + k * M, L + (k + 1n) * M]; };                                                      /* I_k = [L+kM, L+(k+1)M) */
  X21.conservaModular = function (M, P) { return mod(M, P) === 0n; };                                                            /* 21.1: P | M ⇒ n_{k+1}(r) ≡ n_k(r) (mod P) */
  X21.periodoCiclos = function (M, P) { return P / gcd(M, P); };                                                                 /* 21.2: T = P / gcd(M,P) */
  X21.redim = function (L, M, Mp, n) { var e = X21.E(L, M, n), s = e.k * M + e.r; return { k: fdiv(s, Mp), r: mod(s, Mp) }; };   /* 21.3 */
  X21.bloque = function (L, K, V, j) { return [L + fdiv(j * K, V), L + fdiv((j + 1n) * K, V)]; };                                /* J_j = [L+⌊jK/V⌋, L+⌊(j+1)K/V⌋) */
  X21.bloqueDe = function (L, K, V, n) { return fdiv((n - L + 1n) * V - 1n, K); };                                               /* 21.4: j(n) = ⌊((n−L+1)V−1)/K⌋ */
  X21.cuboExt = function (L, B, n) { var s = n - L, M = B * B * B, k = fdiv(s, M), r = mod(s, M); return { k: k, x: mod(r, B), y: mod(fdiv(r, B), B), z: fdiv(r, B * B), u: mod(r, B), v: fdiv(r, B) }; };   /* 21.5: u=x, v=y+Bz */
  X21.cuboExtInv = function (L, B, k, x, y, z) { return L + k * B * B * B + x + B * y + B * B * z; };
  X21.toroExtInv = function (L, B, k, u, v) { return L + k * B * B * B + u + B * v; };
  X21.bitsIndice = function (k) { return k < 1n ? 0 : k.toString(2).length; };                                                  /* 21.6: b(k) = ⌊log₂k⌋+1 */
  /* ═══ T-TAC-22 · Coacoplamiento Representacional Multiescala (TTAC.md §T-TAC-22) ═══ */
  var X22 = T.cm = {};
  X22.plano = function (L, C, n) { var s = n - L; return { j: fdiv(s, C), c: mod(s, C) }; };                                     /* 22.1: s = c + C·j */
  X22.comunes = function (V, delta) { var d = delta < 0n ? -delta : delta; return V > d ? V - d : 0n; };                         /* 22.2: J = máx(0, V − |Δ|) */
  X22.conservan = function (V, m, delta) { return mod(delta, m) === 0n ? V : 0n; };                                              /* 22.2: R_m = V·1[m | Δ] */
  X22.reduccion = function (L, Q, x) { return mod(L + x, Q); };                                                                  /* 22.3: Q | B ⇒ n ≡ L + x (mod Q) */
  X22.ocupacionPeriodos = function (q, h) { return h * T.ocupacionPeriodo(q); };                                                 /* 22.4: |I| = hP_q ⇒ O_q = hφ(W_q) */
  X22.periodoConjunto = function (Ps) { return Ps.reduce(function (a, b) { return a / gcd(a, b) * b; }, 1n); };                   /* 22.5: Q = mcm(P_i) */
  X22.periodoMinimoConjunto = function (Ps, M) { var Q = X22.periodoConjunto(Ps); return Q / gcd(Q, M); };                        /* 22.5: T = Q / gcd(Q,M) */
  X22.palomar = function (M, P) { return cdiv(M, P); };                                                                          /* 22.6: ⌈M/P⌉ posiciones por píxel (si M > P) */
  X22.bufferBytes = function (F, W, H) { return 4n * F * W * H; };                                                               /* 22.8: M_búfer = 4FWH */

  /* Contrato de entrada de TODAS las capacidades públicas: BigInt tal cual; Number solo si Number.isSafeInteger (se convierte a BigInt exacto);
     cadena decimal exacta → BigInt; arreglos elemento a elemento; Number no entero o no seguro → TypeError('ENTRADA_NO_ENTERA'); el resto (etiquetas, objetos, funciones) sin cambios.
     Nunca hay redondeo silencioso: la aritmética interna es siempre BigInt. */
  function normaliza(x) {
    var t = typeof x, i, y, out = null;
    if (t === 'bigint') return x;
    if (t === 'number') { if (!Number.isSafeInteger(x)) throw new TypeError('ENTRADA_NO_ENTERA: ' + String(x)); return BigInt(x); }
    if (t === 'string') return /^-?[0-9]+$/.test(x) ? BigInt(x) : x;
    if (Array.isArray(x)) { for (i = 0; i < x.length; i++) { y = normaliza(x[i]); if (y !== x[i]) { if (!out) out = x.slice(); out[i] = y; } } return out || x; }
    return x;
  }
  function envolver(fn) {
    return function () {
      var a = arguments, n = a.length, i, y, args = null;
      for (i = 0; i < n; i++) { if (typeof a[i] === 'bigint') continue; y = normaliza(a[i]); if (y !== a[i]) { if (!args) args = Array.prototype.slice.call(a); args[i] = y; } }
      return fn.apply(this, args || a);
    };
  }
  function contrato(obj, excepto) { Object.keys(obj).forEach(function (k) { if (typeof obj[k] === 'function' && excepto.indexOf(k) < 0) obj[k] = envolver(obj[k]); }); }
  /* Precondiciones matemáticas de cada capacidad pública (tras normalizar a BigInt). Incumplimiento → RangeError('DOMINIO_INVALIDO: …'). */
  function pos(x) { return typeof x === 'bigint' && x > 0n; }
  function nn(x) { return typeof x === 'bigint' && x >= 0n; }
  function canon(x, m) { return typeof x === 'bigint' && x >= 0n && x < m; }
  function listaPos(S) { return Array.isArray(S) && S.length > 0 && S.every(pos); }
  var PRE = {
    T: {
      dir: [function (a) { return pos(a[1]) && canon(a[2], a[1]) && canon(a[3], a[1]) && canon(a[4], a[1]); }, 'B ≥ 1 y 0 ≤ x,y,z < B'],
      inv: [function (a) { return pos(a[1]); }, 'B ≥ 1'], enDominio: [function (a) { return pos(a[1]); }, 'B ≥ 1'],
      cardSeccion: [function (a) { return pos(a[0]); }, 'B ≥ 1'], enSeccion: [function (a) { return pos(a[1]) && ['x', 'y', 'z', 'xy', 'xz', 'yz'].indexOf(a[3]) >= 0; }, 'B ≥ 1 y tipo ∈ {x,y,z,xy,xz,yz}'],
      interior: [function (a) { return pos(a[0]); }, 'B ≥ 1'], frontera: [function (a) { return pos(a[0]); }, 'B ≥ 1'], fronteraCerrada: [function (a) { return pos(a[0]); }, 'B ≥ 1'], esFrontera: [function (a) { return pos(a[1]); }, 'B ≥ 1'],
      capa: [function (a) { return nn(a[0]); }, 'k ≥ 0'], capaDe: [function (a) { return pos(a[1]) && a[1] % 2n === 1n; }, 'B impar ≥ 1 (B = 2r+1)'],
      crecimiento: [function (a) { return nn(a[0]) && nn(a[1]); }, 'p ≥ 0 y k ≥ 0'], crecimientoCerrado: [function (a) { return nn(a[0]) && nn(a[1]); }, 'p ≥ 0 y k ≥ 0'],
      simetrico: [function (a) { return pos(a[1]); }, 'B ≥ 1'], centro: [function (a) { return pos(a[1]); }, 'B ≥ 1'],
      residuoFila: [function (a) { return pos(a[1]) && a[2] >= 2n && canon(a[3], a[1]) && canon(a[4], a[1]); }, 'B ≥ 1, p ≥ 2, 0 ≤ y,z < B'], contarFila: [function (a) { return pos(a[1]) && a[2] >= 2n && canon(a[3], a[1]) && canon(a[4], a[1]); }, 'B ≥ 1, p ≥ 2, 0 ≤ y,z < B'],
      incidenciaFila: [function (a) { return pos(a[1]) && a[2] >= 2n && canon(a[3], a[1]) && canon(a[4], a[1]); }, 'B ≥ 1, p ≥ 2, 0 ≤ y,z < B'],
      divide: [function (a) { return pos(a[1]) && a[2] >= 2n && canon(a[3], a[1]) && canon(a[4], a[1]) && canon(a[5], a[1]); }, 'B ≥ 1, p ≥ 2, 0 ≤ x,y,z < B'], orientacion: [function (a) { return pos(a[1]) && a[2] >= 2n; }, 'B ≥ 1, p ≥ 2'],
      W: [function (a) { return a[0] >= 2n; }, 'q ≥ 2'], periodo: [function (a) { return a[0] >= 2n; }, 'q ≥ 2'], ocupacionPeriodo: [function (a) { return a[0] >= 2n; }, 'q ≥ 2'],
      multiplos: [function (a) { return pos(a[0]); }, 'm ≥ 1'], primorial: [function (a) { return nn(a[0]); }, 'j ≥ 0'], proyecta: [function (a) { return nn(a[1]); }, 'j ≥ 0'],
      phiPrimorial: [function (a) { return nn(a[0]); }, 'j ≥ 0'], densidadPrimorial: [function (a) { return nn(a[0]); }, 'j ≥ 0'], primerosN: [function (a) { return nn(a[0]); }, 'n ≥ 0'],
      intersecta: [function (a) { return listaPos(a[1]); }, 'S no vacío de enteros ≥ 1'], contarInterseccion: [function (a) { return pos(a[1]) && listaPos(a[2]); }, 'B ≥ 1, S no vacío de enteros ≥ 1'],
      diagonalXY: [function (a) { return pos(a[1]) && a[2] >= 2n; }, 'B ≥ 1, p ≥ 2'], gcd: [function (a) { return typeof a[0] === 'bigint' && typeof a[1] === 'bigint'; }, 'enteros']
    },
    X21: {
      E: [function (a) { return typeof a[1] === 'bigint'; }, 'enteros'], Einv: [function (a) { return pos(a[1]) && nn(a[2]) && canon(a[3], a[1]); }, 'M ≥ 1, k ≥ 0, 0 ≤ r < M'], ciclo: [function (a) { return pos(a[1]) && nn(a[2]); }, 'M ≥ 1, k ≥ 0'],
      conservaModular: [function (a) { return pos(a[0]) && pos(a[1]); }, 'M ≥ 1, P ≥ 1'], periodoCiclos: [function (a) { return pos(a[0]) && pos(a[1]); }, 'M ≥ 1, P ≥ 1'], redim: [function (a) { return pos(a[1]) && pos(a[2]); }, 'M ≥ 1, M′ ≥ 1'],
      bloque: [function (a) { return pos(a[1]) && pos(a[2]) && canon(a[3], a[2]); }, 'K ≥ 1, V ≥ 1, 0 ≤ j < V'], bloqueDe: [function (a) { return pos(a[1]) && pos(a[2]); }, 'K ≥ 1, V ≥ 1'], cuboExt: [function (a) { return pos(a[1]); }, 'B ≥ 1'],
      cuboExtInv: [function (a) { return pos(a[1]) && nn(a[2]) && canon(a[3], a[1]) && canon(a[4], a[1]) && canon(a[5], a[1]); }, 'B ≥ 1, k ≥ 0, 0 ≤ x,y,z < B'], toroExtInv: [function (a) { return pos(a[1]) && nn(a[2]) && canon(a[3], a[1]) && canon(a[4], a[1] * a[1]); }, 'B ≥ 1, k ≥ 0, 0 ≤ u < B, 0 ≤ v < B²'],
      bitsIndice: [function (a) { return nn(a[0]); }, 'k ≥ 0']
    },
    X22: {
      plano: [function (a) { return pos(a[1]); }, 'C ≥ 1'], comunes: [function (a) { return nn(a[0]); }, 'V ≥ 0'], conservan: [function (a) { return nn(a[0]) && pos(a[1]); }, 'V ≥ 0, m ≥ 1'], reduccion: [function (a) { return pos(a[1]); }, 'Q ≥ 1'],
      ocupacionPeriodos: [function (a) { return a[0] >= 2n && nn(a[1]); }, 'q ≥ 2, h ≥ 0'], periodoConjunto: [function (a) { return listaPos(a[0]); }, 'Ps no vacío de enteros ≥ 1'], periodoMinimoConjunto: [function (a) { return listaPos(a[0]) && pos(a[1]); }, 'Ps no vacío ≥ 1, M ≥ 1'],
      palomar: [function (a) { return nn(a[0]) && pos(a[1]); }, 'M ≥ 0, P ≥ 1'], bufferBytes: [function (a) { return nn(a[0]) && nn(a[1]) && nn(a[2]); }, 'F,W,H ≥ 0']
    }
  };
  function conPre(obj, tabla, nombre) {
    Object.keys(tabla).forEach(function (k) {
      var f = obj[k], c = tabla[k][0], msg = tabla[k][1]; if (typeof f !== 'function') return;
      obj[k] = function () { if (!c(arguments)) throw new RangeError('DOMINIO_INVALIDO: ' + nombre + '.' + k + ' requiere ' + msg); return f.apply(this, arguments); };
    });
  }
  conPre(T, PRE.T, 'T'); conPre(X21, PRE.X21, 'T.ext'); conPre(X22, PRE.X22, 'T.cm');   /* capa interna: la precondición ve argumentos ya normalizados por la capa externa (contrato) */
  contrato(T, ['primosHasta', 'primosMenores']);
  contrato(R, ['family', 'primosHasta', 'enteroExacto', 'update']);   /* family y update validan por su cuenta y devuelven estados estructurados */
  contrato(X21, []); contrato(X22, []);
  T.contrato = { normaliza: normaliza, envolver: envolver };

  [R, X21, X22, T.contrato, T].forEach(Object.freeze);   /* el motor no puede ser reemplazado ni ampliado por código externo */
  if (typeof module !== 'undefined' && module.exports) module.exports = T; else root.TTAC = T;
})(typeof self !== 'undefined' ? self : this);

