// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ▓  SPARTACO / OM337 / UIS–TANA–OMEGA /                                      ▓
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
//
// RESOURCE:             CERTIFICATE ANALYSIS (INVESTIGATION)
// Container module:     motor_om337 (OM_337)
// Resource version:     1.0 (Instrumentation read-only)
// File:                 analisis_certificados_om337.hpp
// Language:             C++23
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • NATURE OF THE MODULE
// ··───────────────────────────────────────────────────────────··
//
// Mathematical and computational investigation instrument for certificates
// built through UIS, HEX and TICA.
//
// Integrates the mathematical properties of the certificate with the
// existing computational data of CORE and TCRC.
//
// Preserves the independence between construction, certification,
// resource administration and mathematical analysis.
//
// The analyzer does not replace the constructor, the verifier,
// CORE, or the TCRC Governor.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • FUNDAMENTAL PRINCIPLE
// ··───────────────────────────────────────────────────────────··
//
// Mathematics determines admissibility.
// Hardware determines execution capacity.
// Mathematical and computational optimization determines cost.
//
// No artificial constant may govern mathematical or computational
// behavior. The following are excluded by design:
//
//   - arbitrary upper bounds on ancestors;
//   - arbitrary bit-magnitude thresholds;
//   - sentinel values;
//   - implementation-dependent numeric tolerances;
//   - pseudorandom planners;
//   - assumed cost laws (such as w = b^2).
//
// Seed, magnitude, ancestors, nodes and depth are investigation
// variables. They are never imposed as preconditions.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • SEPARATE RESPONSIBILITIES
// ··───────────────────────────────────────────────────────────··
//
// The module performs three strictly separated functions:
//
//   - MEASURE : mathematical properties of existing certificates.
//   - MODEL   : computational cost, as an explicit hypothesis.
//   - DOES NOT: plan, restrict or alter the constructor.
//
// Every metric reported here is an investigation instrument.
// Nothing computed here authorizes, forbids or modifies any
// operation of OM337.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • CONTRACT AND COMPILATION
// ··───────────────────────────────────────────────────────────··
//
//   - Dependency on GMP for arbitrary precision (mpz_class).
//   - The analyzer consumes the Certificado type defined by
//     certificacion_matematica.cpp (Nodo, Certificado).
//   - No floating point on any acceptance path.
//   - Every long double value is PLANNING or INSTRUMENTATION,
//     and is explicitly marked as such.
//   - Compilation:
//       g++ -std=c++23 -O3 analisis_certificados_om337.hpp -lgmp
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • I. MATHEMATICAL FOUNDATIONS
// ··───────────────────────────────────────────────────────────··
//
// 1. CLOSURE THEOREM BY DIVISOR EXCLUSION
//
// For N >= 2:
//
// N is prime if and only if there is no prime l dividing N
// such that l <= floor(sqrt(N)).
//
// Foundation of deterministic certification by restrictions.
//
// 2. CONSERVATION OF DIVISORS UNDER RESTRICTIONS
//
// Let D(N) be the set of prime divisors of N up to sqrt(N).
// Let M_0 be the initial set of divisor candidates.
//
// If D(N) is contained in every valid restriction R_i:
//
//     M_i = M_(i-1) intersection R_i
//
// Then:
//
//     D(N) contained in M_i
//     M_i contained in M_(i-1)
//
// If M_i is empty, N is prime.
//
// The intersection of valid restrictions preserves real divisors
// and is independent of the order of application.
//
// 3. POCKLINGTON CLOSURE
// Reference: UIS-TANA-OMEGA, section 12.2, T3-1 to T3-6.
//
// For odd N, certified prime F and:
//
//     N - 1 = u*F
//     a^(N-1) = 1 mod N
//     gcd(a^u - 1, N) = 1
//
// Every prime divisor l of N satisfies:
//
//     F | (l - 1)
//
// Classical closure:
//
//     F^2 > N
//
// Refined closure for odd F:
//
//     l >= 2*F + 1
//     (2*F + 1)^2 > N
//
// References: F-13 / F-10.
//
// 4. LUCAS CLOSURE
// Reference: UIS-TANA-OMEGA, Lemma 5.4.
//
// Under the verified premises of the Lucas criterion,
// with certified odd prime Q:
//
//     Q | (l - (D/l))
//
// where (D/l) denotes the Legendre symbol.
//
// Therefore:
//
//     l = +1 mod Q  or  l = -1 mod Q
//     l >= 2*Q - 1
//
// Sufficient closure condition:
//
//     (2*Q - 1)^2 > N
//
// 5. MULTI-ANCESTRAL COUPLING THEOREM T-MA1
// Reference: UIS-TANA-OMEGA, section 12.3, F-21 / MA-3.
//
// Let q_1,...,q_r be distinct certified odd primes,
// with r >= 2, satisfying the T-MA1 premises.
//
//     F = prod(q_i)
//
// For each ancestor:
//
//     q_i | (N - 1)
//     a_i^(N-1) = 1 mod N
//     gcd(a_i^((N-1)/q_i) - 1, N) = 1
//
// Then every prime divisor l of N satisfies:
//
//     F | (l - 1)
//     l >= F + 1
//
// Sufficient closure condition:
//
//     (F + 1)^2 > N
//
// The above bounds are consequences of their respective mathematical
// premises, not operational limits of the constructor.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • II. MAGNITUDE CONSERVATION AND ANCESTRAL COUPLING
// ··───────────────────────────────────────────────────────────··
//
// General algebraic identity:
//
//     N = u*F + sigma
//     sigma belongs to {-1,+1}
//
// For F = prod(q_i):
//
//     N = u*prod(q_i) + sigma
//
// Logarithmic identity:
//
//     log2(N) = log2(u) + sum(log2(q_i)) + epsilon
//
//     epsilon = log2(1 + sigma/(u*F))
//
// First-order approximation:
//
//     epsilon ~= sigma/(u*F*ln(2))
//
// The identity is exact for positive arguments.
// The approximation is asymptotic and does not replace the identity.
//
// Mathematical coverage:
//
//     rho = L^2/N
//     delta = 2*log2(L) - log2(N)
//
// where L is a positive lower bound of the prime divisors,
// derived from the corresponding mathematical criterion.
//
//     rho > 1  <=>  delta > 0  <=>  L^2 > N
//
// Closure requires the criterion's premises to be valid.
//
// For each node with structure F / u / sigma the analyzer records:
//
//     F       = product of direct ancestors
//     u       = (N - sigma) / F
//     epsilon = log2(1 + sigma / (u*F)) = log2(N) - log2(u*F)
//
// and checks, exactly in GMP:
//
//     N - u*F - sigma = 0
//
// The logarithmic identity
//
//     log2(N) = log2(u) + sum_j log2(q_j) + epsilon
//
// is a PLANNING identity. Acceptance is decided solely by the
// exact equality in GMP.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • III. COVERAGE AND CLOSURE BY CRITERION
// ··───────────────────────────────────────────────────────────··
//
// The lower bound L is chosen according to the criterion actually
// applied to the node, never assigned indiscriminately:
//
//   - Pocklington, classical : L = F
//   - Pocklington, 2-adic    : L = 2F + 1     (only if F is odd)
//   - Lucas, classical       : L = Q
//   - Lucas, 2-adic          : L = 2Q - 1     (only if Q is odd)
//   - T-MA1                  : L = F + 1
//   - Pinza                  : L = floor(sqrt(N)) + 1
//   - Hybrid                 : L = max(Y, floor(sqrt(N)) + 1)
//
// Two distinct flags are recorded:
//
//   cierre_matematico   : the inequality L^2 > N holds exactly
//                         in GMP.
//   premisas_verificadas: the verifier above confirmed the
//                         criterion's premises (witnesses,
//                         exhaustive sweep, etc.).
//
// Effective closure of the certificate requires both.
//
// The coverage ratio is defined as:
//
//     rho = L^2 / N
//
// and the logarithmic margin as:
//
//     delta = 2 * log2(L) - log2(N)
//
// with the equivalence rho > 1 <-> delta > 0. Near the boundary
// the sign is not trusted to floating point: it is decided by
// the exact comparison in GMP.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • IV. UIS, HEX AND TICA COUPLING IDENTITIES
// ··───────────────────────────────────────────────────────────··
//
// UIS:
//
//     N = 2*p + d
//
//     gcd(p,N-1) = gcd(p,d-1)
//     gcd(p,N+1) = gcd(p,d+1)
//
// HEX:
//
//     Q3(x,y) = x^2 - x*y + y^2
//
//     A = 1 + P*u
//     B = P*v
//
//     N = Q3(A,B)
//
//     N - 1 = P*(2*u - v + P*Q3(u,v))
//
// TICA:
//
//     N = 1 + 2*F*t
//
// These identities describe the algebraic coupling.
// They do not by themselves constitute primality certificates.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • V. DEPENDENCY GRAPH
// ··───────────────────────────────────────────────────────────··
//
// The graph G = (V, E) is derived from the existing certificate, not
// from a planned star topology.
//
// Recorded properties:
//
//   - Duplicates: the first occurrence is kept; the later one
//     is recorded as an incidence (never overwritten).
//   - Missing or out-of-order dependencies: recorded as
//     incidences, never silently omitted.
//   - External ancestors: marked as "ancestro_externo" when
//     present in external memory (not an incidence).
//   - Depth: a single convention, counted in edges from
//     any root.
//
// The number of edges m must satisfy:
//
//     m = sum_i r_i
//
// where r_i is the number of direct ancestors of node i.
// Depth h is the maximum depth across all nodes.
//
// Let A be the set of previously certified and reusable nodes.
// For fixed, finite, non-negative weights:
//
//     C(A) = sum(w(v), v belonging to V\A)
//
// Decreasing monotonicity theorem:
//
//     A contained in B  =>  C(B) <= C(A)
//
// Modular identity:
//
//     C(A) + C(B) = C(A union B) + C(A intersection B)
//
// These properties are exact under the model's premises.
// They do not depend on the weights having been empirically calibrated.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • VI. DECOMPOSED COST BY OPERATIONS
// ··───────────────────────────────────────────────────────────··
//
// Cost is not assumed to be b^2. The actual operation counters
// are recorded; the model is validated empirically:
//
//   W_i = n_mul*C_mul + n_div*C_div + n_mod*C_mod
//       + n_pow*C_pow + n_gcd*C_gcd + n_lucas*C_lucas
//       + W_mem
//
// Each cost depends on the operands, the algorithm and the hardware.
// A modular exponentiation depends on the length of the number and
// of the exponent, not only on the number's magnitude.
//
// The counters are supplied by the constructor or the administrator.
// The analyzer only aggregates them; it neither infers nor estimates them.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • VII. ADMINISTRATOR STATE
// ··───────────────────────────────────────────────────────────··
//
// The analyzer does NOT create a new administrator. It obtains from
// the existing administrator, in read-only mode, the following
// variables:
//
//   - processing units p;
//   - effective frequency;
//   - available memory and used memory;
//   - peak memory;
//   - memory bandwidth;
//   - access latency;
//   - effective speed per operation;
//   - synchronization cost;
//   - administration cost;
//   - input and output cost.
//
// The condition
//
//     M_u(t) <= M_disponible(t)
//
// describes execution viability, not mathematical admissibility
// of the candidate. Both must be kept separate.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • VIII. SEARCH COST AND CERTIFICATE COST
// ··───────────────────────────────────────────────────────────··
//
// A certificate preserves the valid construction, not all the
// work carried out to find it. Two quantities are distinguished:
//
//     W_c = W_descartado + W_aceptado
//
// and subsequently:
//
//     W_total = W_c + W_v + W_can + W_r
//
// Constructive utilization is defined as:
//
//     eta_c = W_aceptado / W_c          with 0 <= eta_c <= 1
//
// This metric allows investigating whether an ancestral configuration
// reduces wasted work, and it must not be confused with the
// verification cost of the resulting certificate.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • IX. MATHEMATICAL MODEL OF COMPUTATIONAL WORK
// ··───────────────────────────────────────────────────────────··
//
// Total work:
//
//     W = sum(w(v), v belonging to V)
//
// Weighted critical path:
//
//     S = max(sum(w(v), v belonging to P))
//
// where P traverses the paths of the dependency graph.
//
// For p equivalent execution units:
//
//     T_p >= max(W/p, S)
//
// This inequality corresponds to the ideal work–critical-path model.
// It does not establish restrictions on the resources administered by CORE.
//
// Decomposition of construction work:
//
//     W_c = W_aceptado + W_descartado
//
// Integral work model:
//
//     W_total = W_c + W_v + W_can + W_r
//
// The components must correspond to differentiated works,
// expressed in compatible units and without double counting.
//
// Weights, per-operation costs, calibrations and computational
// approximations may incorporate experimental hypotheses.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • X. SUBMODULARITY: MODULAR IDENTITY
// ··───────────────────────────────────────────────────────────··
//
// The pending cost
//
//     C(A) = sum_{v in V\A} w(v)
//
// is a MODULAR function:
//
//     C(A) + C(B) = C(A union B) + C(A intersection B)
//
// so it is also submodular. The identity is deduced algebraically;
// no repeated numeric verification is required.
//
// Per-element verification in the same order compares exactly
// without tolerance, because the weights are non-negative and the
// per-element contributions are identical on both sides.
//
// Decreasing monotonicity (A contained in B -> C(B) <= C(A))
// follows from inclusion, not from an empirical test.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • XI. CORE-TCRC COMPUTATIONAL INTEGRATION
// ··───────────────────────────────────────────────────────────··
//
// The analyzer consumes the existing native data from CORE and TCRC.
//
//     D_C = CORE data
//     D_T = TCRC data
//     D_M = OM337 mathematical data
//
// Integral model:
//
//     M = Phi(D_C, D_T, D_M)
//
// Computational information:
//
//     - Effective and nominal capacity.
//     - Assigned resources and recorded peaks.
//     - Requests, admissions, denials and completions.
//     - Computational states associated with execution.
//     - Available times, operations and records.
//
// Derived relations:
//
//     rho_cpu = U_cpu/C_cpu
//     rho_mem = U_mem/C_mem
//
//     eta_cpu = C_cpu/C_cpu_nominal
//     eta_mem = C_mem/C_mem_nominal
//
//     rho_admision = admitted/submitted
//     rho_denegacion = denied/submitted
//     rho_finalizacion = completed/admitted
//     rho_invalidas = invalid/submitted
//
// Every ratio requires a positive denominator and compatible magnitudes.
//
// The capacity assigned by TCRC is distinguished from the observed
// physical consumption, as is elapsed time from computational work.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • XII. INTEGRATION (INVESTIGATION MODEL)
// ··───────────────────────────────────────────────────────────··
//
// The mathematical model under investigation integrates the dimensions:
//
//     X = (B, s, G, q, u, sigma, R, A, H)
//
// and measures their effect on:
//
//     Y = (W_c, W_v, W_can, W_r, S, M_p, T)
//
// The relation to investigate is:
//
//     Y = Phi(X)
//
// The optimization problem is:
//
//     min_{X admissible} T(X)
//
// preserving the existing mathematical conditions:
//
//     bits(N) = B          Verificar(C) = 1
//
// The functional relation between seed and optimal configuration
// is not proven, nor is that between ancestral distribution and
// cost, nor between topology and effective parallelization, nor
// the extension of T-MA1 to the negative branch with multiple
// ancestors.
//
// While those relations are not demonstrated, the investigation
// code only measures, records and compares. It does not decide
// how the engine constructs.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ··───────────────────────────────────────────────────────────··
// • XIII. NATURE OF THE RESULTS
// ··───────────────────────────────────────────────────────────··
//
// A. Exact mathematical theorems and identities.
// B. Observed computational magnitudes.
// C. Magnitudes derived from the existing data.
// D. Experimental optimization hypotheses and models.
//
// Experimental hypotheses do not alter the validity of the theorems.
//
// The analyzer introduces no artificial restrictions, does not
// duplicate administrators and does not modify the policies of
// CORE or TCRC.
//
// Certification authority remains in verificar_certificado().
//
// OM337 dependencies:
//     Nodo, Certificado, bits(), isqrt().
//
// Computational dependencies:
//     tcrc::Gobernador, tcrc::Capacidad,
//     tcrc::Limites, tcrc::Contadores.
//
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// • v1.0: initial instrumentation. All artificial constants removed.
//   All planners removed. All closure conditions taken from the
//   criterion actually applied to the node, and validated separately
//   for mathematical closure and for verified premises.
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓

#include "tcrc.hpp"

#include <gmpxx.h>

#include <algorithm>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <functional>
#include <map>
#include <numbers>
#include <optional>
#include <set>
#include <sstream>
#include <string>
#include <utility>
#include <vector>

#if defined(__unix__) || defined(__APPLE__)
#include <unistd.h>
#endif

namespace om337_motor {
namespace analisis_certificado {

// ============================================================================
// 1. UTILIDADES NUMÉRICAS (sin centinelas)
// ============================================================================

// log2(x). nullopt si x <= 0. Precisión relativa de 53 bits sobre la magnitud.
static std::optional<long double> log2_aprox(const mpz_class& x) {
    if (x <= 0) return std::nullopt;
    signed long e = 0;
    const double m = mpz_get_d_2exp(&e, x.get_mpz_t());
    return static_cast<long double>(e) + std::log2(static_cast<long double>(m));
}

// log2 de un racional positivo num/den sin desbordar: se reescala por la
// diferencia exacta de longitudes en bits y solo el cociente residual
// (en [1/2, 2]) pasa por coma flotante.
static std::optional<long double> log2_racional(const mpq_class& r) {
    if (sgn(r) <= 0) return std::nullopt;
    const mpz_class num = r.get_num();
    const mpz_class den = r.get_den();
    const long s = static_cast<long>(mpz_sizeinbase(num.get_mpz_t(), 2))
                 - static_cast<long>(mpz_sizeinbase(den.get_mpz_t(), 2));
    mpq_class q = r;
    if (s > 0)      q /= (mpz_class(1) << static_cast<mp_bitcnt_t>(s));
    else if (s < 0) q *= (mpz_class(1) << static_cast<mp_bitcnt_t>(-s));
    return static_cast<long double>(s)
         + std::log2(static_cast<long double>(q.get_d()));
}

// ============================================================================
// 2. COBERTURA POR CRITERIO (el cierre exacto lo decide GMP)
// ============================================================================

enum class CriterioCierre {
    DESCONOCIDO,
    POCK_F13,        // F² > n
    POCK_F10,        // F impar, (2F+1)² > n   (2-ádico, Lema 5.3)
    LUCAS_Q,         // Q par
    LUCAS_2Q_MENOS1, // Q impar, ℓ ≥ 2Q−1 (Lema 5.4)
    TMA1,            // (F+1)² > N (F-21)
    PINZA,           // barrido exhaustivo hasta ⌊√n⌋
    HIBRIDO          // pinza hasta Y + congruencia
};

struct CotaCierre {
    CriterioCierre criterio = CriterioCierre::DESCONOCIDO;
    mpz_class L = 0;                 // todo divisor primo ℓ de N cumple ℓ ≥ L
    bool cierre_matematico = false;  // L² > N exacto en GMP
    bool premisas_verificadas = false;
    mpq_class rho = 0;               // L² / N exacto
    std::optional<long double> delta;// log2(L²/N)
    // El cierre efectivo exige ambas banderas.
    bool cierre_efectivo() const { return cierre_matematico && premisas_verificadas; }
};

static bool cierre_por_cobertura(const mpz_class& L, const mpz_class& N) {
    if (L <= 0 || N <= 1) return false;
    return L * L > N;
}

// No asigna premisas_verificadas: lo decide el verificador aguas arriba.
// pinza: la cobertura es el barrido mismo; su cierre es la premisa, no L.
// hibrido: L es el tramo Y declarado por el nodo (no se infla a √N+1).
static CotaCierre cota_de_nodo_raiz(
    const Nodo& nd, const mpz_class& N, bool premisas_verificadas = false)
{
    CotaCierre C;
    C.premisas_verificadas = premisas_verificadas;
    bool por_premisa = false;

    if (nd.tipo == "pock") {
        if (mpz_odd_p(nd.F.get_mpz_t())) {
            C.criterio = CriterioCierre::POCK_F10;
            C.L = 2 * nd.F + 1;
        } else {
            C.criterio = CriterioCierre::POCK_F13;
            C.L = nd.F;
        }
    } else if (nd.tipo == "lucas") {
        if (mpz_odd_p(nd.F.get_mpz_t())) {
            C.criterio = CriterioCierre::LUCAS_2Q_MENOS1;
            C.L = 2 * nd.F - 1;
        } else {
            C.criterio = CriterioCierre::LUCAS_Q;
            C.L = nd.F;
        }
    } else if (nd.tipo == "multi_pock") {
        mpz_class F = 1;
        for (const auto& a : nd.ancestros) F *= a.q;
        C.criterio = CriterioCierre::TMA1;
        C.L = F + 1;
    } else if (nd.tipo == "pinza") {
        C.criterio = CriterioCierre::PINZA;
        por_premisa = true;
    } else if (nd.tipo == "hibrido") {
        C.criterio = CriterioCierre::HIBRIDO;
        C.L = nd.Y;
    }

    C.cierre_matematico = por_premisa ? premisas_verificadas
                                      : cierre_por_cobertura(C.L, N);
    if (C.L > 0 && N > 0) {
        C.rho = mpq_class(C.L * C.L, N);
        C.rho.canonicalize();
        C.delta = log2_racional(C.rho);
    }
    return C;
}

// ============================================================================
// 3. CONSERVACIÓN DE MAGNITUD POR NODO
// ============================================================================
// N = u·F + σ (exacto). ε = log2(1 + σ/(uF)). Como |ε| ~ 2^-(B), la resta
// log2(N) − log2(uF) en coma flotante da 0; se guarda en dominio logarítmico:
//   signo(ε) = σ,   log2|ε| = −log2(uF) − log2(ln 2)   (orden principal).

struct ConservacionMagnitud {
    mpz_class N = 0, F = 0, u = 0;
    int sigma = 0;
    bool identidad_exacta = false;     // N − u·F − σ == 0 en GMP
    std::optional<long double> log2_N, log2_u, suma_log2_q;
    int signo_epsilon = 0;
    std::optional<long double> log2_abs_epsilon;
};

static std::optional<ConservacionMagnitud>
conservacion_de_nodo(const Nodo& nd) {
    ConservacionMagnitud M;
    M.N = nd.n;

    if (nd.tipo == "pock" || nd.tipo == "lucas") {
        M.F = nd.F;
        M.u = nd.u;
        M.sigma = (nd.tipo == "pock") ? +1 : -1;
        M.suma_log2_q = log2_aprox(M.F);
    } else if (nd.tipo == "multi_pock") {
        mpz_class F = 1;
        long double s = 0.0L;
        bool ok = true;
        for (const auto& a : nd.ancestros) {
            F *= a.q;
            if (auto lq = log2_aprox(a.q)) s += *lq; else ok = false;
        }
        M.F = F;
        M.u = (F > 0) ? mpz_class((nd.n - 1) / F) : mpz_class(0);
        M.sigma = +1;
        if (ok) M.suma_log2_q = s;
    } else {
        return std::nullopt;
    }

    if (M.F <= 0) return M;
    M.identidad_exacta = (M.N - M.u * M.F - M.sigma == 0);
    M.log2_N = log2_aprox(M.N);
    M.log2_u = log2_aprox(M.u);

    const mpz_class uF = M.u * M.F;
    if (uF > 0) {
        M.signo_epsilon = M.sigma;
        if (auto l = log2_aprox(uF))
            M.log2_abs_epsilon =
                -(*l) - std::log2(std::numbers::ln2_v<long double>);
    }
    return M;
}

// ----------------------------------------------------------------------------
// 3b. Coordenadas de acoplamiento (identidades exactas en GMP)
// ----------------------------------------------------------------------------
// Rojo hexagonal (T-MA1): A = 1+P·u, B = P·v, N = A²−AB+B²,
//   N−1 = P·R con R = (2u−v) + P·Q3(u,v), Q3(x,y)=x²−xy+y².
struct AcoplamientoHex { mpz_class P, u, v; };

static bool verificar_acoplamiento_hex(const mpz_class& N,
                                       const AcoplamientoHex& h) {
    auto Q3 = [](const mpz_class& x, const mpz_class& y) {
        return mpz_class(x * x - x * y + y * y);
    };
    const mpz_class A = 1 + h.P * h.u;
    const mpz_class B = h.P * h.v;
    const mpz_class R = (2 * h.u - h.v) + h.P * Q3(h.u, h.v);
    return N == Q3(A, B) && (N - 1) == h.P * R;
}

// TICA: N = 1 + 2·F·t  (D = 2F).
struct AcoplamientoTica { mpz_class F, t; };

static bool verificar_acoplamiento_tica(const mpz_class& N,
                                        const AcoplamientoTica& a) {
    return a.t >= 1 && N == 1 + 2 * a.F * a.t;
}

// Relación con el generador inmediato (F-30, F-31): N = 2p + d.
struct RelacionGenerador { mpz_class N, p; int d = 0; };

static bool verificar_relacion_generador(const RelacionGenerador& r) {
    if (r.N != 2 * r.p + r.d) return false;
    mpz_class g1, g2;
    mpz_gcd(g1.get_mpz_t(), r.p.get_mpz_t(), mpz_class(r.N - 1).get_mpz_t());
    mpz_gcd(g2.get_mpz_t(), r.p.get_mpz_t(), mpz_class(r.d - 1).get_mpz_t());
    mpz_class h1, h2;
    mpz_gcd(h1.get_mpz_t(), r.p.get_mpz_t(), mpz_class(r.N + 1).get_mpz_t());
    mpz_gcd(h2.get_mpz_t(), r.p.get_mpz_t(), mpz_class(r.d + 1).get_mpz_t());
    return g1 == g2 && h1 == h2;
}

// ============================================================================
// 4. GRAFO DE DEPENDENCIAS
// ============================================================================
// Ancestro externo: cualquier valor que el predicado dado (p. ej. una consulta
// a MemoriaUIS::certificado) declare certificado fuera del árbol.

using PredicadoMemoria = std::function<bool(const mpz_class&)>;

struct GrafoDependencias {
    std::vector<mpz_class> valores;
    std::vector<std::vector<std::size_t>> salientes, entrantes;
    std::vector<std::size_t> profundidad;
    std::size_t h = 0, m = 0, n = 0;
    std::vector<mpz_class> ancestros_externos;
    std::vector<std::string> incidencias;
};

static GrafoDependencias construir_grafo(
    const Certificado& c,
    const PredicadoMemoria& memoria_externa = nullptr,
    const std::vector<RelacionGenerador>& generadores = {})
{
    GrafoDependencias g;
    const std::size_t n = c.arbol.size();
    g.n = n;
    g.valores.reserve(n);
    g.salientes.assign(n, {});
    g.entrantes.assign(n, {});
    g.profundidad.assign(n, 0);

    std::map<mpz_class, std::size_t> idx;
    for (std::size_t i = 0; i < n; ++i) {
        g.valores.push_back(c.arbol[i].n);
        auto [it, nuevo] = idx.emplace(c.arbol[i].n, i);
        if (!nuevo) {
            std::ostringstream os;
            os << "duplicado en posicion " << i
               << " (primera aparicion en " << it->second << ")";
            g.incidencias.push_back(os.str());
        }
    }

    auto enlazar = [&](const mpz_class& q, std::size_t hacia) {
        auto it = idx.find(q);
        if (it != idx.end() && it->second < hacia) {
            auto& s = g.salientes[it->second];
            if (std::find(s.begin(), s.end(), hacia) == s.end()) {
                s.push_back(hacia);
                g.entrantes[hacia].push_back(it->second);
            }
            return;
        }
        if (memoria_externa && memoria_externa(q)) {
            g.ancestros_externos.push_back(q);
            return;
        }
        std::ostringstream os;
        os << "dependencia ausente o fuera de orden en nodo " << hacia;
        g.incidencias.push_back(os.str());
    };

    for (std::size_t i = 0; i < n; ++i) {
        const Nodo& nd = c.arbol[i];
        if (nd.tipo == "pock" || nd.tipo == "lucas") {
            if (nd.F > 0) enlazar(nd.F, i);
        } else if (nd.tipo == "multi_pock") {
            for (const auto& a : nd.ancestros) enlazar(a.q, i);
        }
        for (const auto& r : generadores)
            if (r.N == nd.n && verificar_relacion_generador(r)) enlazar(r.p, i);
    }

    for (const auto& v : g.salientes) g.m += v.size();
    for (std::size_t i = 0; i < n; ++i) {
        std::size_t d = 0;
        for (std::size_t j : g.entrantes[i]) d = std::max(d, g.profundidad[j] + 1);
        g.profundidad[i] = d;
        g.h = std::max(g.h, d);
    }
    return g;
}

// ============================================================================
// 5. COSTE POR OPERACIONES (contadores reales + costes medidos)
// ============================================================================

struct ContadoresOperaciones {
    std::uint64_t n_mul = 0, n_div = 0, n_mod = 0, n_pow = 0, n_gcd = 0,
                  n_lucas = 0, n_candidatos = 0, n_testigos = 0,
                  n_descartados = 0, w_mem = 0;
};

struct CostesEfectivos {          // segundos por operación, MEDIDOS
    long double c_mul = 0, c_div = 0, c_mod = 0, c_pow = 0, c_gcd = 0,
                c_lucas = 0, c_mem_byte = 0;
};

static long double coste_nodo(const ContadoresOperaciones& k,
                              const CostesEfectivos& c) {
    return (long double)k.n_mul * c.c_mul + (long double)k.n_div * c.c_div
         + (long double)k.n_mod * c.c_mod + (long double)k.n_pow * c.c_pow
         + (long double)k.n_gcd * c.c_gcd + (long double)k.n_lucas * c.c_lucas
         + (long double)k.w_mem * c.c_mem_byte;
}

// Contadores de verificación derivados de las condiciones del tratado
// (§12.2 pock: T3-3,T3-5,T3-6; §12.3 multi_pock por ancestro; Lucas §8).
// nullopt si el nodo no tiene un contador exacto representable.
static std::optional<ContadoresOperaciones>
contadores_verificacion(const Nodo& nd) {
    ContadoresOperaciones k;
    if (nd.tipo == "pock") {
        k.n_div = 1; k.n_pow = 2; k.n_gcd = 1; k.n_testigos = 1;
    } else if (nd.tipo == "lucas") {
        k.n_div = 1; k.n_lucas = 2; k.n_gcd = 1; k.n_testigos = 1;
    } else if (nd.tipo == "multi_pock") {
        const std::uint64_t r = nd.ancestros.size();
        k.n_mod = r; k.n_pow = 2 * r; k.n_gcd = r; k.n_testigos = r;
        k.n_mul = r;  // F = Π q_i
    } else if (nd.tipo == "pinza") {
        const mpz_class raiz = isqrt(nd.n);
        if (!raiz.fits_ulong_p()) return std::nullopt;
        k.n_mod = raiz.get_ui();
    } else {
        return std::nullopt;
    }
    return k;
}

// Calibración sobre el hardware real con operandos del propio certificado.
// `error_relativo` lo fija quien llama: se repite cada operación hasta que
// el tiempo medido supera (1/error_relativo) veces la resolución del reloj.
static CostesEfectivos calibrar_costes(const mpz_class& N,
                                       long double error_relativo)
{
    using reloj = std::chrono::steady_clock;
    auto resolucion = [] {
        auto a = reloj::now(); auto b = a;
        while (b == a) b = reloj::now();
        return std::chrono::duration<long double>(b - a).count();
    }();
    const long double objetivo = resolucion / error_relativo;

    auto medir = [&](auto&& op) -> long double {
        std::uint64_t reps = 1;
        for (;;) {
            const auto t0 = reloj::now();
            for (std::uint64_t i = 0; i < reps; ++i) op();
            const long double dt =
                std::chrono::duration<long double>(reloj::now() - t0).count();
            if (dt >= objetivo) return dt / static_cast<long double>(reps);
            reps *= 2;
        }
    };

    const mpz_class a = N - 1, b = N / 3 + 1;       // operandos de N
    const mpz_class e = N - 1;
    mpz_class r;
    CostesEfectivos c;
    c.c_mul  = medir([&] { r = a * b; });
    c.c_div  = medir([&] { mpz_tdiv_q(r.get_mpz_t(), a.get_mpz_t(), b.get_mpz_t()); });
    c.c_mod  = medir([&] { mpz_mod(r.get_mpz_t(), a.get_mpz_t(), N.get_mpz_t()); });
    c.c_pow  = medir([&] { mpz_powm(r.get_mpz_t(), b.get_mpz_t(), e.get_mpz_t(), N.get_mpz_t()); });
    c.c_gcd  = medir([&] { mpz_gcd(r.get_mpz_t(), a.get_mpz_t(), b.get_mpz_t()); });
    c.c_lucas = c.c_pow;   // U_k por doblado/suma: mismo orden que una potencia
    return c;
}

// Observador pasivo: el constructor puede llamarlo; aquí solo se acumula.
struct ObservadorConstruccion {
    ContadoresOperaciones descartados;
    std::vector<std::pair<mpz_class, ContadoresOperaciones>> aceptados;
    std::vector<std::uint64_t> semillas;

    void candidato_descartado(const ContadoresOperaciones& k) {
        descartados.n_mul += k.n_mul;  descartados.n_div += k.n_div;
        descartados.n_mod += k.n_mod;  descartados.n_pow += k.n_pow;
        descartados.n_gcd += k.n_gcd;  descartados.n_lucas += k.n_lucas;
        descartados.w_mem += k.w_mem;
        descartados.n_descartados += 1;
    }
    void nodo_aceptado(const mpz_class& n, const ContadoresOperaciones& k) {
        aceptados.emplace_back(n, k);
    }
    void semilla(std::uint64_t s) { semillas.push_back(s); }
};

// ============================================================================
// 6. VARIABLES DEL ADMINISTRADOR (solo lectura; no se crea otro)
// ============================================================================

struct EstadoAdministrador {
    std::optional<std::uint64_t> p;
    std::optional<long double> frecuencia_efectiva;
    std::optional<std::uint64_t> memoria_disponible, memoria_utilizada,
                                 pico_memoria;
    std::optional<long double> ancho_banda, latencia;
    std::optional<long double> T_a;     // administración
    std::optional<long double> T_io;    // entrada/salida
};

using ConsultorAdministrador = std::function<EstadoAdministrador()>;

// Lectura del SO para lo que el SO sí informa (unidades y memoria libre).
static EstadoAdministrador leer_hardware_sistema() {
    EstadoAdministrador a;
#if defined(_SC_NPROCESSORS_ONLN) && defined(_SC_AVPHYS_PAGES) && defined(_SC_PAGESIZE)
    const long np = sysconf(_SC_NPROCESSORS_ONLN);
    const long pg = sysconf(_SC_PAGESIZE);
    const long av = sysconf(_SC_AVPHYS_PAGES);
    if (np > 0) a.p = static_cast<std::uint64_t>(np);
    if (pg > 0 && av > 0)
        a.memoria_disponible = static_cast<std::uint64_t>(pg) * static_cast<std::uint64_t>(av);
#endif
    return a;
}

// Viabilidad de ejecución M_u ≤ M_disp (no es admisibilidad matemática).
static std::optional<bool> memoria_viable(const EstadoAdministrador& a) {
    if (!a.memoria_utilizada || !a.memoria_disponible) return std::nullopt;
    return *a.memoria_utilizada <= *a.memoria_disponible;
}

// ============================================================================
// 7. COSTE DE BÚSQUEDA Y DE CERTIFICADO
// ============================================================================

struct CosteConstruccion {
    long double W_descartado = 0, W_aceptado = 0;
    long double W_construccion() const { return W_descartado + W_aceptado; }
    std::optional<long double> aprovechamiento() const {   // η_c
        const long double c = W_construccion();
        if (c <= 0) return std::nullopt;
        return W_aceptado / c;
    }
};

struct CosteIntegral {
    long double W_c = 0, W_v = 0, W_can = 0, W_r = 0;
    long double total() const { return W_c + W_v + W_can + W_r; }
};

// ============================================================================
// 8. TRABAJO Y TRAYECTORIA CRÍTICA
// ============================================================================
// T_1 = Σ_j W_j / v_j(H) + T_a + T_io ;  T_p ≥ max(W/p, S).
// Con pesos ya en unidades de tiempo (costes medidos), W_j/v_j(H) = W_j.

struct ModeloTrabajo {
    long double W = 0, S = 0;
    std::size_t p = 1;
    long double T_secuencial = 0, T_paralelo_cota = 0;
};

static std::pair<long double, long double>
calcular_W_y_S(const GrafoDependencias& g, const std::vector<long double>& pesos)
{
    long double W = 0;
    for (long double w : pesos) W += w;
    std::vector<long double> S(g.n, 0);
    long double Smax = 0;
    for (std::size_t i = 0; i < g.n; ++i) {
        long double pred = 0;
        for (std::size_t j : g.entrantes[i]) pred = std::max(pred, S[j]);
        S[i] = pred + pesos[i];
        Smax = std::max(Smax, S[i]);
    }
    return {W, Smax};
}

// ============================================================================
// 9. SUBMODULARIDAD (identidad modular) Y MONOTONÍA
// ============================================================================
// C(A) = Σ_{v∉A} w(v) es modular: C(A)+C(B) = C(A∪B)+C(A∩B).
// Se distingue de la monotonía decreciente (A ⊆ B ⇒ C(B) ≤ C(A)).
// La comparación se hace por elemento: cada término es idéntico a ambos lados.

static long double coste_pendiente(const std::vector<long double>& pesos,
                                   const std::set<std::size_t>& disponibles) {
    long double C = 0;
    for (std::size_t i = 0; i < pesos.size(); ++i)
        if (!disponibles.count(i)) C += pesos[i];
    return C;
}

static bool verificar_identidad_modular(const std::vector<long double>& pesos,
                                        const std::set<std::size_t>& A,
                                        const std::set<std::size_t>& B) {
    for (std::size_t i = 0; i < pesos.size(); ++i) {
        const bool a = A.count(i) > 0, b = B.count(i) > 0;
        const long double w = pesos[i];
        const long double izq = (a ? 0.0L : w) + (b ? 0.0L : w);
        const long double der = ((a || b) ? 0.0L : w) + ((a && b) ? 0.0L : w);
        if (izq != der) return false;
    }
    return true;
}

static bool verificar_monotonia_decreciente(const std::vector<long double>& pesos,
                                            const std::set<std::size_t>& A,
                                            const std::set<std::size_t>& B) {
    for (const auto& x : A) if (!B.count(x)) return false;
    return coste_pendiente(pesos, B) <= coste_pendiente(pesos, A);
}

// ============================================================================
// 10. INTEGRACIÓN COMPUTACIONAL CORE–TCRC–OM337
// ============================================================================
//
// Captura del estado nativo del Gobernador de TCRC.
//
// Análisis matemático de:
//   - Capacidad computacional efectiva y nominal.
//   - Utilización y picos de recursos asignados.
//   - Admisión, denegación y finalización.
//   - Relaciones entre capacidad y utilización.
//   - Estados computacionales asociados al certificado.
//
// Reutiliza las estructuras y funciones existentes de TCRC.
// No crea administradores ni modifica políticas de ejecución.
// No establece límites ni restricciones computacionales.
// Los datos no disponibles se representan mediante std::nullopt.
//
// ============================================================================
struct DatosTCRC {
    tcrc::Capacidad capacidad;
    tcrc::Limites limites;
    tcrc::Contadores contadores;
    std::pair<std::uint64_t, std::uint64_t> uso;
    std::pair<std::uint64_t, std::uint64_t> pico;
    std::map<std::string, tcrc::Contadores> por_modulo;
    std::string estado_json;
};

static DatosTCRC consultar_tcrc(const tcrc::Gobernador& gov) {
    return {
        gov.capacidad(),
        gov.limites(),
        gov.contadores(),
        gov.uso(),
        gov.pico(),
        gov.por_modulo(),
        gov.estado_json()
    };
}

struct MetricasTCRC {
    DatosTCRC datos;
    std::optional<long double> rho_cpu, rho_mem, eta_cpu, eta_mem;
    std::optional<long double> rho_admision, rho_denegacion, rho_finalizacion, rho_invalidas;
};

static std::optional<long double> razon_tcrc(std::uint64_t num, std::uint64_t den) {
    if (den == 0) return std::nullopt;
    return static_cast<long double>(num) / static_cast<long double>(den);
}

static MetricasTCRC analizar_tcrc(const DatosTCRC& d) {
    MetricasTCRC M;
    M.datos = d;
    M.rho_cpu = razon_tcrc(d.uso.first, d.limites.cpu);
    M.rho_mem = razon_tcrc(d.uso.second, d.limites.mem);
    if (d.capacidad.cpu && d.capacidad.cpu_nominal)
        M.eta_cpu = razon_tcrc(*d.capacidad.cpu, *d.capacidad.cpu_nominal);
    if (d.capacidad.mem && d.capacidad.mem_nominal)
        M.eta_mem = razon_tcrc(*d.capacidad.mem, *d.capacidad.mem_nominal);
    M.rho_admision = razon_tcrc(d.contadores.admitidas, d.contadores.enviadas);
    M.rho_denegacion = razon_tcrc(d.contadores.denegadas, d.contadores.enviadas);
    M.rho_finalizacion = razon_tcrc(d.contadores.completadas, d.contadores.admitidas);
    M.rho_invalidas = razon_tcrc(d.contadores.invalidas, d.contadores.enviadas);
    return M;
}

static std::string metricas_tcrc_json(const MetricasTCRC& M) {
    std::ostringstream os;
    auto emitir = [&](const char* nombre, const std::optional<long double>& valor) {
        os << ",\"" << nombre << "\":";
        if (valor) os << *valor; else os << "null";
    };
    os << "{\"estado\":" << M.datos.estado_json;
    emitir("rho_cpu", M.rho_cpu);
    emitir("rho_mem", M.rho_mem);
    emitir("eta_cpu", M.eta_cpu);
    emitir("eta_mem", M.eta_mem);
    emitir("rho_admision", M.rho_admision);
    emitir("rho_denegacion", M.rho_denegacion);
    emitir("rho_finalizacion", M.rho_finalizacion);
    emitir("rho_invalidas", M.rho_invalidas);
    os << "}";
    return os.str();
}

// ============================================================================
// 10. MÉTRICAS (integración)
// ============================================================================
// Y = Φ(X), X = (B, semilla, G, q, u, σ, R, A, H). Componentes observables.

struct EntradaAnalisis {
    ConsultorAdministrador consultor_admin = nullptr;
    PredicadoMemoria memoria_externa = nullptr;
    std::optional<CostesEfectivos> costes;           // medidos (calibrar_costes)
    const ObservadorConstruccion* observador = nullptr;
    std::vector<RelacionGenerador> generadores;
    std::map<mpz_class, AcoplamientoHex> hex;        // por valor de N
    std::map<mpz_class, AcoplamientoTica> tica;      // por valor de N
    long double W_v = 0, W_can = 0, W_r = 0;
    bool certificado_verificado = false;
    std::optional<DatosTCRC> tcrc_inicio, tcrc_fin;
    std::optional<std::uint64_t> semilla;
    std::optional<long double> ms_construccion, ms_verificacion;
};

struct MetricasCertificado {
    std::size_t B = 0;
    mpz_class N = 0;
    std::size_t n = 0, m = 0, h = 0;
    CotaCierre cota;
    std::vector<std::optional<ConservacionMagnitud>> conservacion;
    std::vector<std::optional<bool>> acoplamiento_exacto;  // hex/tica por nodo
    std::vector<std::optional<ContadoresOperaciones>> contadores;
    std::optional<CostesEfectivos> costes;
    std::optional<std::vector<long double>> pesos_nodo;
    std::optional<MetricasTCRC> tcrc_inicio;
    std::optional<MetricasTCRC> tcrc_fin;
    std::optional<std::uint64_t> semilla;
    std::optional<long double> ms_construccion;
    std::optional<long double> ms_verificacion;
    CosteConstruccion coste_const;
    CosteIntegral coste_integral;
    std::optional<ModeloTrabajo> trabajo;
    bool coste_construccion_disponible = false;
    EstadoAdministrador admin;
    GrafoDependencias grafo;
};

static MetricasCertificado analizar_certificado(const Certificado& c,
                                                  const EntradaAnalisis& e = {})
{
    MetricasCertificado M;
    M.N = c.N;
    M.B = bits(c.N);
    M.semilla = e.semilla;
    M.ms_construccion = e.ms_construccion;
    M.ms_verificacion = e.ms_verificacion;
    if (e.tcrc_inicio) M.tcrc_inicio = analizar_tcrc(*e.tcrc_inicio);
    if (e.tcrc_fin) M.tcrc_fin = analizar_tcrc(*e.tcrc_fin);
    M.admin = e.consultor_admin ? e.consultor_admin() : leer_hardware_sistema();
    if (c.arbol.empty()) return M;

    M.grafo = construir_grafo(c, e.memoria_externa, e.generadores);
    M.n = M.grafo.n; M.m = M.grafo.m; M.h = M.grafo.h;

    for (const auto& nd : c.arbol)
        if (nd.n == c.N) {
            M.cota = cota_de_nodo_raiz(nd, c.N, e.certificado_verificado);
            break;
        }

    for (const auto& nd : c.arbol) {
        M.conservacion.push_back(conservacion_de_nodo(nd));
        std::optional<bool> ac;
        if (auto it = e.hex.find(nd.n); it != e.hex.end())
            ac = verificar_acoplamiento_hex(nd.n, it->second);
        else if (auto jt = e.tica.find(nd.n); jt != e.tica.end())
            ac = verificar_acoplamiento_tica(nd.n, jt->second);
        M.acoplamiento_exacto.push_back(ac);
        M.contadores.push_back(contadores_verificacion(nd));
    }

    M.costes = e.costes;
    if (e.costes) {
        std::vector<long double> w(M.n, 0.0L);
        bool completo = true;
        for (std::size_t i = 0; i < M.n; ++i) {
            if (M.contadores[i]) w[i] = coste_nodo(*M.contadores[i], *e.costes);
            else completo = false;
        }
        if (completo) M.pesos_nodo = std::move(w);
    }

    if (e.costes && e.observador) {
        M.coste_construccion_disponible = true;
        if (e.observador)
            for (const auto& a : e.observador->aceptados)
                M.coste_const.W_aceptado += coste_nodo(a.second, *e.costes);
        if (e.observador)
            M.coste_const.W_descartado =
                coste_nodo(e.observador->descartados, *e.costes);
        M.coste_integral.W_c = M.coste_const.W_construccion();
    }
    if (M.pesos_nodo) {
        for (long double w : *M.pesos_nodo) M.coste_integral.W_v += w;
        M.coste_integral.W_can = e.W_can;
        M.coste_integral.W_r = e.W_r;

        auto [W, S] = calcular_W_y_S(M.grafo, *M.pesos_nodo);
        ModeloTrabajo T;
        T.W = W; T.S = S;

        if (M.admin.p && *M.admin.p > 0)
            T.p = static_cast<std::size_t>(*M.admin.p);
        const long double Ta = M.admin.T_a.value_or(0.0L);
        const long double Tio = M.admin.T_io.value_or(0.0L);
        T.T_secuencial = W + Ta + Tio;
        T.T_paralelo_cota =
            std::max(W / static_cast<long double>(T.p), S) + Ta + Tio;
        M.trabajo = T;
    }
    return M;
}


// Shared diagnostic serializer: unknown quantities are not measured zeros.
static std::string metricas_certificado_json(const MetricasCertificado& M) {
    std::ostringstream o;
    o.precision(std::numeric_limits<long double>::max_digits10);
    auto opt = [&](const auto& v) { if(v) o << *v; else o << "null"; };
    auto boolean = [&](bool v) { o << (v ? "true" : "false"); };
    auto entero = [&](const mpz_class& v) { o << esc_json(v.get_str()); };
    o << "{\"bits\":" << M.B << ",\"semilla\":"; opt(M.semilla);
    o << ",\"nodos\":" << M.n << ",\"aristas\":" << M.m << ",\"profundidad\":" << M.h;
    o << ",\"ms_construccion\":"; opt(M.ms_construccion);
    o << ",\"ms_verificacion\":"; opt(M.ms_verificacion);
    o << ",\"cobertura\":{\"criterio\":" << static_cast<int>(M.cota.criterio) << ",\"L\":";
    if(M.cota.L > 0) entero(M.cota.L); else o << "null";
    o << ",\"rho\":"; if(M.cota.L > 0 && M.N > 0) o << esc_json(M.cota.rho.get_str()); else o << "null";
    o << ",\"delta\":"; opt(M.cota.delta);
    o << ",\"premisas_verificadas\":"; boolean(M.cota.premisas_verificadas);
    o << ",\"cierre_efectivo\":"; boolean(M.cota.cierre_efectivo()); o << "}";
    o << ",\"por_nodo\":[";
    for(std::size_t i=0;i<M.conservacion.size();++i) {
        if(i) o << ',';
        o << "{\"N\":"; entero(M.grafo.valores[i]);
        o << ",\"conservacion\":";
        if(auto& a=M.conservacion[i]; a) {
            o << "{\"F\":"; entero(a->F); o << ",\"u\":"; entero(a->u);
            o << ",\"sigma\":" << a->sigma << ",\"identidad_exacta\":"; boolean(a->identidad_exacta);
            o << ",\"log2_N\":"; opt(a->log2_N); o << ",\"log2_u\":"; opt(a->log2_u);
            o << ",\"suma_log2_q\":"; opt(a->suma_log2_q);
            o << ",\"log2_abs_epsilon_aprox\":"; opt(a->log2_abs_epsilon); o << '}';
        } else o << "null";
        o << ",\"acoplamiento_exacto\":"; if(M.acoplamiento_exacto[i]) boolean(*M.acoplamiento_exacto[i]); else o << "null";
        o << ",\"operaciones_estimadas_verificacion\":";
        if(auto& k=M.contadores[i]; k) o << "{\"mul\":" << k->n_mul << ",\"div\":" << k->n_div << ",\"mod\":" << k->n_mod << ",\"pow\":" << k->n_pow << ",\"gcd\":" << k->n_gcd << ",\"lucas\":" << k->n_lucas << '}'; else o << "null";
        o << ",\"dependencias\":["; bool primero=true; for(auto j:M.grafo.entrantes[i]) { if(!primero) o << ','; primero=false; o << j; } o << "]}";
    }
    o << "],\"administrador_SO\":{\"p\":"; opt(M.admin.p); o << ",\"memoria_libre\":"; opt(M.admin.memoria_disponible); o << '}';
    o << ",\"W_construccion\":"; if(M.coste_construccion_disponible) o << M.coste_integral.W_c; else o << "null";
    o << ",\"W_verificacion\":"; if(M.pesos_nodo) o << M.coste_integral.W_v; else o << "null";
    o << ",\"W_canonizacion\":null,\"W_registro\":null,\"trabajo\":";
    if(M.trabajo) o << "{\"W\":" << M.trabajo->W << ",\"S\":" << M.trabajo->S << '}'; else o << "null";
    o << ",\"tcrc_alcance\":\"estado_del_proceso_no_atribucion_al_motor\"";
    if(M.tcrc_inicio) o << ",\"tcrc_inicio\":" << metricas_tcrc_json(*M.tcrc_inicio);
    if(M.tcrc_fin) o << ",\"tcrc_fin\":" << metricas_tcrc_json(*M.tcrc_fin);
    o << '}'; return o.str();
}

} // namespace analisis_certificado
} // namespace om337_motor
