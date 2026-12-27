======================================================================
                    SPARTACO SECURITY
                TECHNICAL BENCHMARK REPORT
======================================================================

SYSTEM:              SPARTACO SECURITY
MODULE:              OM337
MATHEMATICAL ENGINE: UIS OMEGA ENGINE
VERIFIER:            UIS OMEGA VERIFIER
REPORTED VERSION:    2.1.0
TEST REPOSITORY:     OMEGA_SC
ENVIRONMENT:         GitHub Codespaces
LOCAL DATE:          26/12/2026
SERVER DATE UTC:     27/12/2026
CLASSIFICATION:      Experimental benchmark
STATUS:              Documented results
                     Partial independent audit

======================================================================
1. BENCHMARK OBJECTIVE
======================================================================

Evaluate the computational and mathematical behavior of the
SPARTACO SECURITY system through module OM337, subjected to
concurrent operations of construction, certification, verification,
and persistence of large prime numbers.

The test comprises:

* Mathematical construction of prime numbers.
* Integral primality certification.
* Concurrent execution under CPU saturation.
* Management of computational resources.
* Ancestral coupling via UIS.
* Multi-ancestral construction via T-MA1 HEX.
* Canonicalization of certificates.
* SHA-256 cryptographic identification.
* Persistence and reuse of mathematical knowledge.
* Continuous monitoring of the computational environment.

OMEGA_SC is the experimental repository used to execute, record,
and preserve the benchmark evidence.

SPARTACO SECURITY is the system under evaluation.

======================================================================
2. COMPUTATIONAL ENVIRONMENT
======================================================================

+--------------------------------+-------------------------------+
| PARAMETER                      | OBSERVED VALUE                |
+--------------------------------+-------------------------------+
| Platform                       | GitHub Codespaces             |
| Operating system               | Linux                         |
| Total RAM memory               | 7942.2 MiB                    |
| Observed used memory           | 6180.5 MiB                    |
| Observed available memory      | 1761.8 MiB                    |
| SWAP memory                    | 0 MiB                         |
| Total CPU utilization          | 100 %                         |
| CPU in user mode               | 93.2 %                        |
| CPU in system mode             | 6.8 %                         |
| CPU idle                       | 0.0 %                         |
| Concurrent OM337 processes     | 8                             |
| Large-scale processes          | 2                             |
| Additional processes           | 6                             |
| Memory per large process       | Approximately 1.6 GiB         |
| Nominal monitoring interval    | 5 seconds                     |
| Cumulative visible samples     | At least 159                  |
+--------------------------------+-------------------------------+

The resource values correspond to experimental captures of the
system during concurrent execution.

They do not necessarily constitute the absolute maximum values
reached during the entire benchmark.

======================================================================
3. EXPERIMENTAL METHODOLOGY
======================================================================

The experimental procedure consists of maintaining large-scale
mathematical construction operations while incorporating new
smaller-scale operations into the same computational environment.

The purpose is to observe system behavior when several operations
simultaneously compete for available resources.

TEST PHASES:

    PHASE 1: Individual constructions.
    PHASE 2: Concurrent large-scale constructions.
    PHASE 3: Incorporation of 4500-bit operations.
    PHASE 4: Incorporation of 6099-bit operations.
    PHASE 5: Construction of six primes of different magnitudes.
    PHASE 6: Certification and registration in UIS memory.
    PHASE 7: Persistence in the remote repository.
    PHASE 8: Export of certificates.
    PHASE 9: Audit of the evidence.

During the test, an information collector is maintained that
periodically records:

    * Active processes.
    * PID identifiers.
    * CPU consumption.
    * Resident memory.
    * Number of threads.
    * Computational load.
    * Container resources.
    * Operation status.

======================================================================
4. BENCHMARK A: REPEATABILITY AT 4500 BITS
======================================================================

+-----------+-----------+-----------+-----------+----------------+
| EXECUTION | REAL (s)  | USER (s)  | SYS (s)   | RESULT         |
+-----------+-----------+-----------+-----------+----------------+
| A-01      |    55.274 |    16.470 |     0.370 | CERTIFIED      |
| A-02      |    55.454 |    16.581 |     0.342 | CERTIFIED      |
| A-03      |    70.860 |    16.359 |     0.332 | CERTIFIED      |
| A-04      |    67.359 |    16.200 |     0.363 | CERTIFIED      |
| A-05      |    72.778 |    16.232 |     0.340 | CERTIFIED      |
| A-06      |    73.374 |    15.900 |     0.337 | CERTIFIED      |
| A-07      |    63.257 |    16.421 |     0.320 | CERTIFIED      |
| A-08      |    61.065 |    16.440 |     0.334 | CERTIFIED      |
+-----------+-----------+-----------+-----------+----------------+

STATISTICAL SUMMARY:

+--------------------------------------+-------------------------+
| METRIC                               | RESULT                  |
+--------------------------------------+-------------------------+
| Documented operations                | 8                       |
| Certified operations                 | 8                       |
| Observed success rate                | 100 %                   |
| Reported mathematical failures       | 0                       |
| Average user CPU                     | 16.325375 s             |
| Minimum user CPU                     | 15.900 s                |
| Maximum user CPU                     | 16.581 s                |
| CPU cost range                       | 0.681 s                 |
| Minimum real time                    | 55.274 s                |
| Maximum real time                    | 73.374 s                |
| Real-time range                      | 18.100 s                |
| Relative CPU variation               | 4.28 %                  |
| Relative real-time variation         | 32.75 %                 |
+--------------------------------------+-------------------------+

Relative variations are calculated with respect to the minimum
value.

INTERPRETATION:

Real time presents a considerably greater variation than effective
CPU time.

This is compatible with competition for computational resources
among concurrent operations.

The eight executions report the same certified integer.

Therefore, this test documents computational repeatability and
result consistency, not diversity of eight primes.

======================================================================
5. BENCHMARK B: REPEATABILITY AT 6099 BITS
======================================================================

+-----------+-----------+-----------+-----------+----------------+
| EXECUTION | REAL (s)  | USER (s)  | SYS (s)   | RESULT         |
+-----------+-----------+-----------+-----------+----------------+
| B-01      |   102.267 |    26.108 |     0.375 | CERTIFIED      |
| B-02      |   112.612 |    26.418 |     0.372 | CERTIFIED      |
| B-03      |   120.181 |    26.854 |     0.376 | CERTIFIED      |
| B-04      |   122.200 |    26.890 |     0.410 | CERTIFIED      |
| B-05      |   121.001 |    26.933 |     0.375 | CERTIFIED      |
| B-06      |   118.176 |    26.831 |     0.361 | CERTIFIED      |
+-----------+-----------+-----------+-----------+----------------+

+--------------------------------------+-------------------------+
| METRIC                               | RESULT                  |
+--------------------------------------+-------------------------+
| Documented operations                | 6                       |
| Certified operations                 | 6                       |
| Observed success rate                | 100 %                   |
| Reported mathematical failures       | 0                       |
| Average user CPU                     | 26.672333 s             |
| Minimum user CPU                     | 26.108 s                |
| Maximum user CPU                     | 26.933 s                |
| CPU cost range                       | 0.825 s                 |
| Nodes per certificate                | 9                       |
+--------------------------------------+-------------------------+

INTERPRETATION:

The system maintains relative stability of effective CPU cost under
concurrency and saturation conditions.

The six executions report the same mathematical identity.

This benchmark allows evaluating repeatability at a magnitude
higher than that used in benchmark A.

======================================================================
6. BENCHMARK C: CONCURRENT MATHEMATICAL DIVERSITY
======================================================================

This test incorporates six operations of different binary
magnitudes, while simultaneously maintaining two other large-scale
operations.

+-------+-----------+-----------+-----------+------------+--------+
| BITS  | REAL (s)  | USER (s)  | SYS (s)   | VERIF (ms) | NODES  |
+-------+-----------+-----------+-----------+------------+--------+
| 6039  |    89.704 |    18.898 |     0.358 |    538.901 |      9 |
| 6049  |    87.140 |    17.394 |     0.338 |    657.232 |      9 |
| 6059  |   145.329 |    48.643 |     0.482 |    415.783 |      9 |
| 6069  |    97.306 |    21.226 |     0.391 |    782.685 |      9 |
| 6079  |    91.735 |    19.964 |     0.356 |    834.176 |      9 |
| 6089  |    71.538 |    16.798 |     0.344 |   1321.300 |      9 |
+-------+-----------+-----------+-----------+------------+--------+

+--------------------------------------+-------------------------+
| METRIC                               | RESULT                  |
+--------------------------------------+-------------------------+
| Documented operations                | 6                       |
| Mathematically distinct integers     | 6                       |
| Valid integral certificates          | 6                       |
| Observed success rate                | 100 %                   |
| Reported mathematical failures       | 0                       |
| Accumulated certification nodes      | 54                      |
| Accumulated user CPU                 | 142.923 s               |
| Average user CPU                     | 23.8205 s               |
| Average real time                    | 97.125333 s             |
| Minimum verification                 | 415.783 ms              |
| Maximum verification                 | 1321.300 ms             |
| Average verification                 | 758.346167 ms           |
+--------------------------------------+-------------------------+

======================================================================
7. MATHEMATICAL FOUNDATION OF DIVERSITY
======================================================================

Let b_i be the requested binary magnitude for operation i.

    b_i = 6039 + 10i

    i = 0, 1, 2, 3, 4, 5

Each integer N_i satisfies:

    2^(b_i - 1) <= N_i < 2^b_i

Since the binary magnitudes are different:

    b_i != b_j

Then the corresponding intervals are disjoint.

Therefore:

    N_i != N_j, for all i != j

The diversity of the six integers is established by their binary
magnitudes, without the need to individually compare all their
decimal digits.

======================================================================
8. COMPUTATIONAL COST MODEL
======================================================================

The following are defined:

    T_real = elapsed clock time.

    T_user = accumulated CPU time in user mode.

    T_sys  = accumulated CPU time in system mode.

    T_CPU  = T_user + T_sys.

The effective CPU cost can be expressed as:

    T_CPU(N) = T_user(N) + T_sys(N)

The total cost of the documented operations is:

    T_CPU_total = SUM(T_CPU(N_i))

Binary magnitude is a cost variable, but it does not by itself
determine the complexity of a construction.

Cost also depends on:

    * Ancestral structure.
    * Number of candidates examined.
    * Arbitrary-precision arithmetic operations.
    * Modular exponentiations.
    * Greatest common divisor operations.
    * Filtering and sieving.
    * Availability of certified ancestors.
    * Mathematical navigation strategy.
    * Hardware capacity and speed.
    * Resource distribution among processes.

The 6059-bit case shows that two constructions of similar
magnitudes can present different costs.

No asymptotic complexity law is established from this experimental
sample.

======================================================================
9. BENCHMARK D: PERSISTENT MATHEMATICAL INVENTORY
======================================================================

Evidence file:

    OM337_CERTIFICADOS_2026-12-27_033848.zip

+---------+----------+----------+----------------------+----------+
| ID      | BITS     | NODES    | FINAL RULE           | STATUS   |
+---------+----------+----------+----------------------+----------+
| D-01    |     1000 |       11 | Multi-Pocklington    | REGISTERED |
| D-02    |     2077 |        8 | Pocklington          | REGISTERED |
| D-03    |     4002 |        9 | Pocklington          | REGISTERED |
| D-04    |     4077 |        9 | Pocklington          | REGISTERED |
| D-05    |     4500 |        9 | Pocklington          | REGISTERED |
| D-06    |     5002 |        9 | Pocklington          | REGISTERED |
| D-07    |     6039 |        9 | Pocklington          | REGISTERED |
| D-08    |     6049 |        9 | Pocklington          | REGISTERED |
| D-09    |     6059 |        9 | Pocklington          | REGISTERED |
| D-10    |     6069 |        9 | Pocklington          | REGISTERED |
| D-11    |     6079 |        9 | Pocklington          | REGISTERED |
| D-12    |     6089 |        9 | Pocklington          | REGISTERED |
| D-13    |     6099 |        9 | Pocklington          | REGISTERED |
| D-14    |    11000 |       17 | Multi-Pocklington    | REGISTERED |
| D-15    |    15002 |       10 | Pocklington          | REGISTERED |
| D-16    |    61000 |       15 | Lucas                | REGISTERED |
+---------+----------+----------+----------------------+----------+

+--------------------------------------+-------------------------+
| METRIC                               | RESULT                  |
+--------------------------------------+-------------------------+
| JSON files                           | 17                      |
| Mathematically distinct identities   | 16                      |
| Alternative certificate              | 1                       |
| Minimum magnitude                    | 1000 bits               |
| Maximum magnitude                    | 61000 bits              |
| ZIP file size                        | 112726 bytes            |
| Internal ZIP integrity               | CORRECT                 |
+--------------------------------------+-------------------------+

The additional file corresponds to an alternative certification
structure for the 5002-bit integer.

The number of certification files must not be confused with the
number of mathematically distinct integers.

======================================================================
10. MATHEMATICAL MILESTONE: 61000 BITS
======================================================================

+--------------------------------------+-------------------------+
| PARAMETER                            | VALUE                   |
+--------------------------------------+-------------------------+
| Binary magnitude                     | 61000 bits              |
| Approximate decimal magnitude        | 18363 digits            |
| Certificate nodes                    | 15                      |
| Final node rule                      | Lucas                   |
| Representation                       | Full integer            |
| Storage format                       | Canonical JSON          |
| Identifier                           | SHA-256                 |
| Persistence                          | UIS memory              |
+--------------------------------------+-------------------------+

The registered integer satisfies:

    2^60999 <= N < 2^61000

The number of decimal digits is determined by:

    D(N) = floor(log10(N)) + 1

The stored structure uses different mathematical certification
mechanisms.

The certificate allows preserving the evidence associated with the
integer without storing all candidates examined during its
construction.

The number of nodes does not by itself represent the total
arithmetic cost of certification.

======================================================================
11. EVIDENCE OF MULTI-ANCESTRAL COUPLING
======================================================================

The 1000-bit and 11000-bit certificates contain structural evidence
of the T-MA1 HEX mechanism through multi_pock nodes.

The general formulation of the coupling uses:

    F = P * PRODUCT(q_j)

Where:

    P   = main ancestor.
    q_j = additional certified ancestors.
    F   = ancestral product.

The hexagonal quadratic form is expressed as:

    Q3(A,B) = A^2 - A*B + B^2

The construction establishes:

    N = Q3(A,B)

Ancestral compatibility requires:

    F | (N - 1)

The closure condition used by the mechanism is:

    N < (F + 1)^2

These relations must be complemented with the arithmetic conditions
and witnesses required by the corresponding certification theorem.

The presence of the mechanism in the certificates constitutes
structural evidence of the implemented coupling.

A hexagonal construction is not automatically attributed to all
stored certificates.

======================================================================
12. MATHEMATICAL PERSISTENCE ARCHITECTURE
======================================================================

              +--------------------------------+
              |        SPARTACO SECURITY       |
              +---------------+----------------+
                              |
                              v
              +--------------------------------+
              |          MODULE OM337          |
              +---------------+----------------+
                              |
                              v
              +--------------------------------+
              |    MATHEMATICAL CONSTRUCTION   |
              +---------------+----------------+
                              |
                              v
              +--------------------------------+
              |     INTEGRAL CERTIFICATION     |
              +---------------+----------------+
                              |
                              v
              +--------------------------------+
              |    MATHEMATICAL VERIFICATION   |
              +---------------+----------------+
                              |
                              v
              +--------------------------------+
              | CANONICALIZATION AND HASH ID   |
              +---------------+----------------+
                              |
                              v
              +--------------------------------+
              |           UIS MEMORY           |
              +---------------+----------------+
                              |
                 +------------+------------+
                 |                         |
                 v                         v
    +------------------------+  +------------------------+
    | MATHEMATICAL DECISION  |  | COMPATIBLE ANCESTRAL   |
    | ON INTEGERS            |  | REUSE                  |
    +------------------------+  +------------------------+
                                           |
                                           v
                                +------------------------+
                                | NEW MATHEMATICAL       |
                                | CONSTRUCTIONS          |
                                +------------------------+

The architecture allows preserving previously certified
mathematical results and using them in future operations.

A distinction is made between:

    1. Constructing a new integer.
    2. Mathematically certifying the integer.
    3. Verifying an existing certificate.
    4. Retrieving persistent mathematical knowledge.
    5. Reusing ancestors in new constructions.

Ancestral reuse depends on the mathematical compatibility required
by each construction mechanism.

======================================================================
13. BENCHMARK E: UIS MEMORY REUSE
======================================================================

Internal values reported by the engine during the subsequent
decision on the six integers from benchmark C.

+-----------+-------------------+-------------------+------------+
| BITS      | CONSTRUCTION (ms) | REUSE (ms)        | STATUS     |
+-----------+-------------------+-------------------+------------+
| 6039      |          0.013615 |          0.168205 | VERIFIED   |
| 6049      |          0.015659 |          0.196207 | VERIFIED   |
| 6059      |          0.014958 |          0.174907 | VERIFIED   |
| 6069      |          0.013676 |          0.175758 | VERIFIED   |
| 6079      |          0.015288 |          0.176721 | VERIFIED   |
| 6089      |          0.015829 |          0.182471 | VERIFIED   |
+-----------+-------------------+-------------------+------------+

These values correspond to the internal counters of the decision
operation via UIS memory.

They do not represent the total time of a new construction nor the
integral time of an independent verification.

The system reports:

    STATUS:       CERTIFIED_PRIME
    RECORD:       ALREADY_REGISTERED_IN_MEMORY
    TRACE:        memory: VERIFIED

This behavior documents the immediate availability of previously
registered mathematical knowledge.

======================================================================
14. TRACEABILITY AND REMOTE PERSISTENCE
======================================================================

+--------------------------------------+-------------------------+
| PARAMETER                            | VALUE                   |
+--------------------------------------+-------------------------+
| Experimental repository              | OMEGA_SC                |
| Branch                               | main                    |
| Previous commit                      | f21e636                 |
| Published commit                     | 6a64c5b                 |
| Visible new certificates             | 13                      |
| Compressed Git transfer              | 33.92 KiB               |
| Push status                          | CORRECT                 |
+--------------------------------------+-------------------------+

Mathematical memory is preserved in:

    modules/om337/memoria_om337/

Git persistence allows:

    * Version control.
    * Identification of modifications.
    * Preservation of certificates.
    * Evidence recovery.
    * Distribution of mathematical knowledge.
    * Reproduction of subsequent audits.

Git transfer uses compression and deltas.

Therefore, the transferred size does not equal the total stored
mathematical memory size.

======================================================================
15. EVIDENCE INTEGRITY
======================================================================

The cryptographic identity of the integer is defined by:

    H_N = SHA256(ASCII_DECIMAL(N))

Binary magnitude is determined by:

    b(N) = floor(log2(N)) + 1

The registered canonicalization scheme is:

    OMEGA337-CANON-1

Declared algorithms:

    SHA256-ASCII-DECIMAL-v1
    OM337-JSON-SORTED-UTF8-v1

+--------------------------------------+-------------------------+
| CONTROL                              | STATUS                  |
+--------------------------------------+-------------------------+
| Internal ZIP integrity               | CORRECT                 |
| JSON file reading                    | 17/17                   |
| Binary magnitudes                    | 17/17                   |
| SHA-256 identities of integers       | 17/17                   |
| Mathematically distinct identities   | 16                      |
| Canonical hash of the trees          | PENDING                 |
| Independent witness verification     | PENDING                 |
| Full code audit                      | PENDING                 |
| Full benchmark telemetry             | PENDING                 |
+--------------------------------------+-------------------------+

The cryptographic integrity of a certificate does not replace the
mathematical proof of primality.

Both controls perform different and complementary functions.

======================================================================
16. CONSOLIDATED RESULTS
======================================================================

+--------------------------------------+-------------------------+
| INDICATOR                            | RESULT                  |
+--------------------------------------+-------------------------+
| Benchmark A executions               | 8                       |
| Benchmark B executions               | 6                       |
| Benchmark C executions               | 6                       |
| Total documented executions          | 20                      |
| Reported certified executions        | 20                      |
| Observed success rate                | 100 %                   |
| Reported failures                    | 0                       |
| Maximum documented concurrency       | 8 processes             |
| Observed CPU saturation              | 100 %                   |
| SWAP memory used                     | 0 MiB                   |
| Exported certificates                | 17                      |
| Distinct exported integers           | 16                      |
| Highest registered magnitude         | 61000 bits              |
| Multi-ancestral coupling             | DOCUMENTED              |
| Mathematical persistence             | DOCUMENTED              |
| Reuse via UIS memory                 | DOCUMENTED              |
+--------------------------------------+-------------------------+

The 20 executions correspond exclusively to benchmarks A, B, and C
documented in this report.

The persistent inventory includes additional certificates from
other operations.

======================================================================
17. TECHNICAL EVALUATION
======================================================================

17.1. COMPUTATIONAL STABILITY

The system presents experimental capability to maintain concurrent
operations under CPU saturation, completing the documented
constructions without reported failures.

17.2. MATHEMATICAL CONSISTENCY

The repeated results at 4500 and 6099 bits allow observing the
consistency of the mathematical identities obtained.

17.3. MATHEMATICAL DIVERSITY

The operations at 6039, 6049, 6059, 6069, 6079, and 6089 bits
establish six distinct mathematical identities.

17.4. MATHEMATICAL SCALE

UIS memory contains a certificate associated with a 61000-bit
integer with a 15-node structure.

17.5. PERSISTENCE

The mathematical knowledge obtained is preserved through
identifiable, versionable, and reusable certificates.

17.6. COMPUTATIONAL MANAGEMENT

Monitoring documents the coexistence of operations of different
magnitudes within an environment with shared computational
resources.

17.7. KNOWLEDGE ACCUMULATION

The architecture allows a certified construction to become a
mathematical resource available for subsequent operations.

The quantitative reduction of cost through ancestral reuse must be
established with controlled comparative benchmarks.

======================================================================
18. LIMITATIONS AND PENDING CONTROLS
======================================================================

To complete the scientific validation of the system, the following
is required:

    * Independent verification of the mathematical witnesses.
    * Exact reproduction of the canonical tree hash.
    * Audit of all telemetry.
    * Comparison between empty UIS memory and accumulated memory.
    * Controlled comparison between construction mechanisms.
    * Measurement of maximum memory per operation.
    * Measurement of cost per mathematical stage.
    * Experimental determination of scalability.
    * Reproduction of the benchmark on different platforms.
    * Comparison with equivalent external implementations.

The observed results do not by themselves establish a universal
guarantee of performance, absence of failures, or superiority over
other mathematical systems.

======================================================================
19. TECHNICAL CONCLUSION
======================================================================

SPARTACO SECURITY, through its OM337 module and using OMEGA_SC as an
experimental repository, presents evidence of a mathematical
infrastructure oriented toward the construction, certification,
persistence, and reuse of large prime numbers.

The benchmark documents 20 certified executions, an observed
concurrency of eight processes, and operation under saturation of
CPU resources.

The exported evidence contains 17 certification files corresponding
to 16 distinct mathematical identities, reaching a maximum registered
magnitude of 61000 bits.

The differentiating architectural element consists of preserving
the certified mathematical result as persistent knowledge
susceptible to reuse.

The computational cost of a construction does not necessarily have
to be repeated when its result is already registered and can be
recovered or reused in accordance with the system's mathematical
conditions.

The available evidence supports the continuity of development and
the execution of an independent mathematical audit.

======================================================================

                    SPARTACO SECURITY

              MATHEMATICAL CONSTRUCTION
              INTEGRAL CERTIFICATION
              VERIFICATION
              PERSISTENCE
              ANCESTRAL REUSE

                  MODULE OM337 / UIS

            EXPERIMENTAL REPOSITORY OMEGA_SC

======================================================================
                    END OF TECHNICAL REPORT
======================================================================
