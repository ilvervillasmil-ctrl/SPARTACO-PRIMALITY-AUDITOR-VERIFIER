## OM337 — Metric Definitions

**N/D = value not available or undefined. 0 = zero value. false = negative check.**

### 1. Identification

|Field                    |Symbol    |Definition and interpretation                                                                                          |
|-------------------------|----------|-----------------------------------------------------------------------------------------------------------------------|
|`N`                      |$N$       |Full target integer whose primality is certified.                                                                      |
|`bits_N`, `metricas.bits`|$B$       |Effective binary length: $B=\lfloor\log_2 N\rfloor+1$, for $N>0$.                                                     |
|Requested bits           |$B_{obj}$ |Magnitude requested from the engine; must be distinguished from the one obtained.                                      |
|`semilla`                |$s$       |Input conditioning the search sequence.                                                                               |
|`motor`                  |$m_{otor}$|Selected engine: UIS, HEX or TICA, according to the interface.                                                         |
|`mecanismo`              |—         |Description of the construction method used; not necessarily the engine's short name.                                  |
|`ancestros`              |$a$       |Parameter requested from the engine.                                                                                  |
|`arbol`                  |$G$       |List of certificate nodes; their relationships may form a directed acyclic graph, not necessarily a tree.              |

### 2. Coverage and mathematical closure

|Field in `metricas.cobertura`|Definition                                                                                                                            |
|-----------------------------|--------------------------------------------------------------------------------------------------------------------------------------|
|`criterio`                   |Identifier of the criterion selected by the analyzer. In the reference delivery it is serialized as an integer.                       |
|`L`                          |Exclusion bound used by the criterion; exact integer, when it exists.                                                                 |
|`rho`                        |Exact rational quotient $L^2/N$, dimensionless.                                                                                       |
|`delta`                      |Approximate logarithmic margin $2\log_2 L-\log_2 N=\log_2\rho$.                                                                       |
|`premisas_verificadas`       |Verification indicator supplied to the analyzer; in the reference integration it comes from the verifier's integral result.            |
|`cierre_efectivo`            |Conjunction of the computed mathematical closure and the verified premises.                                                           |

$$\rho>1\iff L^2>N\iff\delta>0.$$

|Reference code|Criterion        |Interpretation                                                                                      |
|-------------:|-----------------|----------------------------------------------------------------------------------------------------|
|0             |DESCONOCIDO      |No criterion identified.                                                                            |
|1             |POCK_F13         |Pocklington with conservative bound $L=F$, closure $F^2>N$.                                         |
|2             |POCK_F10         |Refinement for odd F: $L=2F+1$.                                                                     |
|3             |LUCAS_Q          |Q-branch bound contemplated by the analyzer; it does not imply that the active verifier admits even Q.|
|4             |LUCAS_2Q_MENOS1  |Lucas branch with odd Q and bound $2Q-1$.                                                           |
|5             |TMA1             |Multi-ancestral coverage with $L=F+1$.                                                              |
|6             |PINZA            |Exhaustive exclusion of divisors up to the root.                                                    |
|7             |HIBRIDO          |Combination of sweep and congruence restrictions; requires its own premises.                        |

### 3. Structure and ancestral conservation

|Field                    |Symbol    |Meaning                                                                                                                             |
|-------------------------|----------|-------------------------------------------------------------------------------------------------------------------------------------|
|`nodos`                  |$n$       |Number of internal vertices represented.                                                                                             |
|`aristas`                |$m$       |Number of internal relationships recorded. Internal relationships only.                                                              |
|`profundidad`            |$h$       |Maximum length of a dependency chain, measured in edges. A leaf has depth zero.                                                      |
|`por_nodo[i].N`          |$N_i$     |Certified integer of node i.                                                                                                         |
|Node bits                |$b_i$     |Binary length of $N_i$, derivable exactly from the integer.                                                                          |
|`dependencias`           |—         |Indices of previous nodes on which the current node depends; an empty list does not rule out external dependencies.                  |
|`tipo`, `regla`          |—         |Method and rule of the node, available in the original tree when declared.                                                           |
|`conservacion.F`         |$F_i$     |Ancestral factor used; in the multi-ancestral case, the product of the recorded factors.                                            |
|`conservacion.u`         |$u_i$     |Integer multiplier of the ancestral relation.                                                                                        |
|`conservacion.sigma`     |$\sigma_i$|Sign of the relation: +1 for the Pocklington form and -1 for the corresponding Lucas form.                                          |
|`identidad_exacta`       |—         |Integer verification of $N_i=u_iF_i+\sigma_i$.                                                                                       |
|`log2_N`                 |—         |Logarithm of the node's magnitude.                                                                                                   |
|`log2_u`                 |—         |Logarithm of the positive multiplier.                                                                                                |
|`suma_log2_q`            |—         |Sum of logarithms of the ancestral factors that make up F in the model.                                                              |
|`log2_abs_epsilon_aprox` |—         |Approximation of the logarithm of the absolute value of the magnitude correction.                                                    |
|`acoplamiento_exacto`    |—         |Result of checking the specific algebraic identity supplied for HEX or TICA; null if no applicable information was provided.         |

Magnitude conservation

If $F_i=\prod_j q_{ij}$ and $u_iF_i>0$, with $N_i>0$:

$$\log_2 N_i=\log_2 u_i+\sum_j\log_2 q_{ij}+\epsilon_i,$$

$$\epsilon_i=\log_2(1+\sigma_i/(u_iF_i)).$$

For $|\sigma_i|=1$ and large $u_iF_i$, the first-order approximation is:

$$\log_2|\epsilon_i|\approx-\log_2(u_iF_i)-\log_2(\ln 2).$$

### 4. Mathematical operations

|Field  |Meaning                            |Unit       |
|-------|-----------------------------------|-----------|
|`mul`  |Multiplications                    |operations |
|`div`  |Divisions                          |operations |
|`mod`  |Remainder reductions or checks     |operations |
|`pow`  |Modular exponentiations            |operations |
|`gcd`  |Greatest common divisors           |operations |
|`lucas`|Lucas sequence evaluations         |operations |

### 5. Computational performance

|Field                      |Symbol      |Unit            |Meaning                                                                                                   |
|---------------------------|------------|----------------|----------------------------------------------------------------------------------------------------------|
|`ms_construccion`          |$T_c$       |ms              |Elapsed time measured in the construction phase.                                                          |
|`ms_verificacion`          |$T_v$       |ms              |Mathematical verification time.                                                                           |
|`construccion.ms`          |—           |ms              |Construction time in the original report.                                                                 |
|`verificacion.ms`          |—           |ms              |Verifier time in the original report.                                                                     |
|`real`                     |$T$         |s               |Wall time of the operation measured by the shell. May include pipelines and other processes depending on the command.|
|`user`                     |$T_u$       |s               |CPU time accumulated in user mode.                                                                        |
|`sys`                      |$T_s$       |s               |CPU time accumulated in kernel mode.                                                                      |
|Total CPU                  |$T_{CPU}$   |s CPU           |$T_u+T_s$.                                                                                                |
|Observed mean parallelism  |$P_{obs}$   |CPU equivalents |$T_{CPU}/T$, for $T>0$.                                                                                   |
|Relative CPU utilization   |$\eta_{obs}$|ratio or %      |$T_{CPU}/(pT)$, with p representative of the effective capacity during the interval.                      |

### 6. Work and cost model

|Field           |Symbol    |Interpretation                                                                                         |
|----------------|----------|-------------------------------------------------------------------------------------------------------|
|`W_construccion`|$W_c$     |Weighted cost of search and construction, when instrumentation and weighting exist.                    |
|`W_verificacion`|$W_v$     |Weighted cost of the verification model. It is not the observed verification time.                     |
|`W_canonizacion`|$W_{can}$ |Cost of normalizing the canonical representation. In the reference delivery: null.                     |
|`W_registro`    |$W_r$     |Cost of registration and persistence. In the reference delivery: null.                                 |
|`trabajo.W`     |$W$       |Sum of weights of the analyzed graph nodes; not necessarily the integral cost of all phases.           |
|`trabajo.S`     |$S$       |Maximum weight of a dependency chain (critical path).                                                  |

Weighted model: $w_i=\sum_k c_k n_{ik}$, where $n_{ik}$ counts operations of class k and $c_k$ is their unit cost. If the coefficients are expressed in seconds per operation, the result has units of modeled work seconds. The cost depends on operand magnitude, implementation and hardware. A calibration hypothesis is valid as an experimental model, without presenting it as a direct measurement.

If the phases are accounted for without duplication:

$$W_{integral}=W_c+W_v+W_{can}+W_r.$$

For a task graph with non-negative weights, p equivalent processors and the ideal execution model:

$$T_p\geq\max(W/p,S).$$

### 7. Physical and effective capacity

The following fields are found in tcrc_inicio.estado and tcrc_fin.estado:

|Field                             |Definition                                                                                       |
|----------------------------------|-------------------------------------------------------------------------------------------------|
|`tcrc`                            |Governor version.                                                                                |
|`estado_capacidad`                |Capacity determination status. VERIFICADA does not mean that OM337 has requested permissions.    |
|`capacidad.cpu_nominal`           |Nominal logical processors detected.                                                             |
|`capacidad.cpu`                   |Effective CPU capacity detected, considering recognized restrictions.                            |
|`capacidad.mem_nominal`           |Nominal memory detected, bytes.                                                                  |
|`capacidad.mem`                   |Available memory capacity determined by TCRC, bytes.                                             |
|`capacidad.origen`                |Origin of the determination.                                                                     |
|`capacidad.verificada`            |Capacity verification indicator.                                                                 |
|`capacidad.fuentes`               |Detection evidence: each entry contains `metrica`, `origen`, `estado`, `valor`.                  |
|`capacidad.causas_indeterminacion`|Reasons why a capacity may not be determined.                                                    |

In the outer object tcrc_inicio or tcrc_fin:

$$\eta_{cpu}=C_{efectiva}/C_{nominal},\qquad\eta_{mem}=M_{disponible}/M_{nominal}.$$

### 8. Restrictions and configuration

|Detection source                        |Meaning                                                                      |
|----------------------------------------|-----------------------------------------------------------------------------|
|`S.cpu_nominal`                         |Logical processors online according to sysconf.                              |
|`C.afinidad`                            |Processors allowed to the process by its affinity mask.                     |
|`S.mem_nominal`                         |MemTotal of the visible system.                                              |
|`M.MemAvailable`                        |Kernel estimate of available memory. It is not simply free memory.          |
|`cgroup`                                |Control group of the process.                                                |
|`C.cpuset_effective`                    |Effective CPU set allowed.                                                   |
|`C.cgroup_v2_cpu.max`                   |CPU quota and period; max indicates no limit in that source.                |
|`M.cgroup_v2_memory.max` / `max-current`|Group memory limit or remaining margin, according to the recorded source.   |
|`L.RLIMIT_AS`                           |Virtual address space limit.                                                 |
|`L.RLIMIT_DATA`                         |Data segment limit.                                                          |
|`L.RLIMIT_NPROC`                        |Process/thread limit according to system rules; it is not the CPU count.    |

|Field                |Unit    |Interpretation                                               |
|---------------------|--------|-------------------------------------------------------------|
|`config.reserva_mem` |bytes   |Configured administrative reserve.                           |
|`config.respaldo_cpu`|CPU     |Configured fallback value.                                   |
|`config.respaldo_mem`|bytes   |Configured fallback memory.                                  |
|`limites.cpu`        |CPU     |Maximum capacity administrable by the governor.              |
|`limites.mem`        |bytes   |Maximum administrable memory.                                |
|`limites.desconocida`|boolean |Indicator of undetermined capacity in the limits model.      |

### 9. CORE-TCRC administration

|Field in `estado.contadores`        |Symbol |Definition                                                                                                       |
|------------------------------------|-------|-----------------------------------------------------------------------------------------------------------------|
|`enviadas`                          |$E$    |Submitted requests.                                                                                              |
|`admitidas`                         |$A$    |Admitted requests.                                                                                               |
|`denegadas`                         |$D$    |Rejected requests.                                                                                               |
|`invalidas`                         |$I$    |Invalid requests.                                                                                                |
|`completadas`                       |$C$    |Permissions finalized/released according to the governor's accounting.                                          |
|`esperas`                           |—      |Wait events accounted for.                                                                                       |
|`esperas_agotadas`                  |—      |Waits whose time limit expired.                                                                                  |
|`estado.activos`                    |$V$    |Active permissions at the instant of capture.                                                                    |
|`estado.en_espera`                  |$Q$    |Pending requests at the instant of capture.                                                                      |
|`estado.por_modulo`                 |—      |Counters broken down by module identifier.                                                                       |
|`estado.uso.cpu`, `estado.uso.mem`  |—      |Resources currently assigned by permissions, CPU and bytes.                                                      |
|`estado.pico.cpu`, `estado.pico.mem`|—      |Assignment maxima recorded by the governor up to the capture; not necessarily exclusive to the run.               |

For each cumulative counter, $\Delta X=X_{fin}-X_{inicio}$ if both readings are comparable and belong to the same governor without restart. Do not replace a missing reading with zero. Active and waiting are instantaneous states, not accumulators.

Administrative coefficients

These fields are outside estado, directly inside each TCRC snapshot.

|Field             |Formula                  |Interpretation                          |
|------------------|-------------------------|----------------------------------------|
|`rho_cpu`         |assigned CPU / CPU limit |Instantaneous administrative occupancy.  |
|`rho_mem`         |assigned RAM / RAM limit |Instantaneous administrative occupancy.  |
|`rho_admision`    |$A/E$                    |Fraction of requests admitted.          |
|`rho_denegacion`  |$D/E$                    |Fraction denied.                        |
|`rho_finalizacion`|$C/A$                    |Fraction of admissions finalized.       |
|`rho_invalidas`   |$I/E$                    |Invalid fraction.                       |

### 10. Administrative invariants

The estado.invariantes object publishes the checks:

$$E=A+D+I+Q,$$

$$A=C+V.$$

|Field                                             |Interpretation                                |
|--------------------------------------------------|----------------------------------------------|
|`enviadas=admitidas+denegadas+invalidas+en_espera`|Conservation of requests.                     |
|`admitidas=completadas+activos`                   |Conservation of admissions.                   |
|`violaciones_en_admision`                         |Number of violations recorded in admission.   |

### 11. Certification

|Field in `verificacion`|Meaning                                                                                                        |
|-----------------------|---------------------------------------------------------------------------------------------------------------|
|`engine`, `version`    |Verifier identification.                                                                                       |
|`ok`                   |Integral boolean result of the verifier.                                                                       |
|`N`, `bits`, `nodos`   |Target and dimensions reported by the verifier.                                                                |
|`primalidad_N`         |Mathematical classification of the target; PRIMO_CERTIFICADO indicates an accepted proof.                      |
|`divisor_N`            |Divisor reported when identified; zero in the reference evidence means no divisor is reported.                 |
|`estructura_UIS`       |Status of the declared UIS relations, independent of primality.                                                |
|`rama_uis`             |Recognized UIS context or branch.                                                                              |
|`generador_certificado`|Certification indicator of the declared generator; false without context does not automatically invalidate N.  |
|`tc2`                  |Status of the TC2 relation check when declared.                                                                |
|`certificado_integral` |Global classification of the certificate.                                                                      |
|`fallos`               |Issues detected by the verifier.                                                                               |

Reading the coefficients

|Variable                  |Value|Meaning                                                    |
|--------------------------|-----|-----------------------------------------------------------|
|`rho`                     |> 1  |Bound L greater than the root of N.                        |
|`delta`                   |> 0  |Positive coverage margin, on a base-2 logarithmic scale.   |
|`rho_cpu`, `rho_mem`      |0    |No resource assigned in the snapshot.                      |
|`rho_cpu`, `rho_mem`      |1    |Administrative limit fully assigned.                       |
|`eta_cpu`, `eta_mem`      |1    |Detected capacity equal to nominal.                        |
|`rho_admision`            |1    |All accounted requests were admitted.                      |
|`rho_finalizacion`        |1    |All accounted admissions were finalized.                   |
|`violaciones_en_admision` |0    |No violation recorded.                                     |

Source: metricas_certificado_json serializer of OM337_acople_verificado and native TCRC state.
