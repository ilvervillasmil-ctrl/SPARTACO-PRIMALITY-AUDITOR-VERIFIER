# 10000 bits — 47.702 sg — 2026-12-31

## OM337 — Integral Analysis v2.1

**Interpretación integral de las métricas / Integral interpretation of metrics**

**English:** This analysis characterizes prime number construction and certification through OM337 across mathematical, computational and operational dimensions. The metrics describe prime magnitude, ancestral structure, dependency relationships, mathematical coverage, closure conditions, conservation of algebraic identities and coupling between components. Timing measurements distinguish construction, verification and complete process execution. Operation counts represent mathematical work estimated by the analyzer, while cost, capacity and administration metrics describe available resources, their restrictions, allocations and recorded utilization. Together, these metrics enable the study of the relationship between the mathematical structure of the certificate, computational cost and physical hardware capacity.

**Español:** Este análisis caracteriza la construcción y certificación de números primos mediante OM337 desde las dimensiones matemática, computacional y operativa. Las métricas describen la magnitud del primo, su estructura ancestral, las relaciones de dependencia, la cobertura matemática, las condiciones de cierre, la conservación de las identidades algebraicas y el acoplamiento entre componentes. Los tiempos distinguen la construcción, la verificación y la ejecución completa del proceso. Los contadores de operaciones representan el trabajo matemático estimado por el analizador, mientras que las métricas de coste, capacidad y administración describen los recursos disponibles, sus restricciones, asignaciones y utilización registrada. El conjunto permite estudiar la relación entre la estructura matemática del certificado, el coste computacional y la capacidad física del hardware.

**Integridad de los datos / Data integrity:** Los valores son los datos RAW originales de sus respectivas fuentes, sin cálculos adicionales ni modificaciones. / Values are the original RAW data from their respective sources, without additional calculations or modifications.

**Formato / Format:** Las cadenas conservan sus comillas; los números, booleanos y null no. Los enteros de más de 20 dígitos muestran sus tres primeros dígitos seguidos de `...`. / Strings keep their quotes; numbers, booleans and null do not. Integers longer than 20 digits show their first three digits followed by `...`.

**Trazabilidad / Traceability:** Los valores completos permanecen en certificate.json. `not supplied` indica un campo ausente; `null` es un valor nulo explícitamente registrado; `#2` identifica una clave repetida. Las rutas corresponden a certificate.json salvo indicación contraria. / Full values remain in certificate.json. `not supplied` indicates an absent field; `null` is an explicitly recorded null value; `#2` identifies a repeated key. Source paths refer to certificate.json unless otherwise specified.

---

## 1. Time and Performance

> How to read: Times recorded by the engine, each with its own source.

| Measurement | Value | Type | Source |
|---|---|---|---|
| Construction time (ms) | 46715.8 | number | ["construccion"]["ms"] |
| Construction time (ms) | 46715.8008340000014869 | number | ["metricas"]["ms_construccion"] |
| Verification time (ms) | 981.176 | number | ["verificacion"]["ms"] |
| Verification time (ms) | 981.175540999999952874 | number | ["metricas"]["ms_verificacion"] |

> How to read: Times captured by the shell for the whole engine process.

| Measurement | Value | Source |
|---|---|---|
| Wall time (s) | 47.702 | timing.txt:wall |
| User CPU (s) | 47.649 | timing.txt:user |
| System CPU (s) | 0.048 | timing.txt:sys |

## 2. Result and Verification

**Primality of N: "PRIMO_CERTIFICADO"**

**Integral certificate: "VALIDO"**

> How to read: Verdict and fields issued by the verifier, in their original form.

| Field | Value | Type | Source |
|---|---|---|---|
| Verifier engine | "UIS_OMEGA_VERIFICADOR" | string | ["verificacion"]["engine"] |
| Version | "2.1.0" | string | ["verificacion"]["version"] |
| OK | true | boolean | ["verificacion"]["ok"] |
| N | "149..." | string | ["verificacion"]["N"] |
| Bits | 10000 | number | ["verificacion"]["bits"] |
| Nodes | 31 | number | ["verificacion"]["nodos"] |
| UIS branch | "SIN_CONTEXTO" | string | ["verificacion"]["rama_uis"] |
| Generator certified | false | boolean | ["verificacion"]["generador_certificado"] |
| T-C2 relation | "NO_DECLARADA" | string | ["verificacion"]["tc2"] |
| Primality of N | "PRIMO_CERTIFICADO" | string | ["verificacion"]["primalidad_N"] |
| Divisor of N | "0" | string | ["verificacion"]["divisor_N"] |
| UIS structure | "NO_DECLARADA" | string | ["verificacion"]["estructura_UIS"] |
| Integral certificate | "VALIDO" | string | ["verificacion"]["certificado_integral"] |
| Failures | [] | array | ["verificacion"]["fallos"] |

## 3. Identification

### 3.1. Execution Identity

> How to read: Temporal and documentary identity of the experiment.

| Parameter | Value | Source |
|---|---|---|
| Execution ID | prime_10000_4_tica_20261231_170632_w4829P | Execution directory |
| Execution date | 2026-12-31 | TIMESTAMP |
| Execution time | 17:06:32 | TIMESTAMP |
| Certificate | certificate.json | Execution directory |
| Timing evidence | timing.txt | Execution directory |
| Error evidence | stderr.txt | Execution directory |
| Analysis report | README.md | Execution directory |

### 3.2. Requested and Recorded Parameters

> How to read: What the command requested, next to what the engine recorded at the listed sources.

| Parameter | Requested (argument) | Recorded | Type | Source |
|---|---|---|---|---|
| Engine | tica | not supplied | - | ["motor"], ["metricas"]["motor"], ["construccion"]["motor"] |
| Bits | 10000 | 10000 | number | ["bits_N"] |
| Bits | 10000 | 10000 | number | ["metricas"]["bits"] |
| Ancestors | 4 | not supplied | - | ["ancestros"], ["metricas"]["ancestros"], ["construccion"]["ancestros"] |
| Seed | 345 | 345 | number | ["metricas"]["semilla"] |

> How to read: Version and calibration parameters recorded by the corresponding components.

| Parameter | Value | Type | Source |
|---|---|---|---|
| Version | not supplied | - | ["version"] |
| Version | not supplied | - | ["construccion"]["version"] |
| Version | not supplied | - | ["metricas"]["version"] |
| error_relativo | not supplied | - | ["error_relativo"] |
| error_relativo | not supplied | - | ["construccion"]["error_relativo"] |
| error_relativo | not supplied | - | ["metricas"]["error_relativo"] |

### 3.3. Constructive Origin

> How to read: Mathematical and constructive origin of the certificate, including the initial anchor, certified base, rejected bases and memory reuse, when recorded by the engine.

| Parameter | Value | Type | Source |
|---|---|---|---|
| Seed | not supplied | - | ["semilla"] |
| base | not supplied | - | ["base"] |
| bases_rechazadas | not supplied | - | ["bases_rechazadas"] |
| ancla | not supplied | - | ["ancla"] |
| bits_ancla | not supplied | - | ["bits_ancla"] |
| desde_cero | not supplied | - | ["desde_cero"] |
| base | not supplied | - | ["construccion"]["base"] |
| bases_rechazadas | not supplied | - | ["construccion"]["bases_rechazadas"] |
| ancla | not supplied | - | ["construccion"]["ancla"] |
| bits_ancla | not supplied | - | ["construccion"]["bits_ancla"] |
| Origin | not supplied | - | ["construccion"]["origen"] |
| desde_cero | not supplied | - | ["construccion"]["desde_cero"] |
| base | not supplied | - | ["metricas"]["base"] |
| ancla | not supplied | - | ["metricas"]["ancla"] |
| bits_ancla | not supplied | - | ["metricas"]["bits_ancla"] |
| Origin | not supplied | - | ["metricas"]["origen"] |

### 3.4. Certificate Identity and Structure

> How to read: Identity and structure recorded for this certificate.

| Parameter | Value | Type | Source |
|---|---|---|---|
| N | "149..." | string | ["N"] |
| Mechanism | "TICA: TICA: cursor Rust, T-MA1" | string | ["mecanismo"] |
| Nodes | 31 | number | ["metricas"]["nodos"] |
| Edges | 33 | number | ["metricas"]["aristas"] |
| Depth | 9 | number | ["metricas"]["profundidad"] |

## 4. Coverage and Closure

> How to read: Coverage and closure values supplied by the analyzer.

| Property | Value | Type | Source |
|---|---|---|---|
| Criterion | 5 | number | ["metricas"]["cobertura"]["criterio"] |
| L (bound) | "457..." | string | ["metricas"]["cobertura"]["L"] |
| Rho | "209.../149..." | string | ["metricas"]["cobertura"]["rho"] |
| Delta | 3.80964930456869888247 | number | ["metricas"]["cobertura"]["delta"] |
| Premises verified | true | boolean | ["metricas"]["cobertura"]["premisas_verificadas"] |
| Effective closure | true | boolean | ["metricas"]["cobertura"]["cierre_efectivo"] |

## 5. Ancestral Structure

> How to read: One row per certificate node, in the recorded order. Source: ["arbol"][row][column].

| Node | N ["n"] | Type ["tipo"] | Rule ["regla"] | F ["F"] | u ["u"] | a ["a"] | Ancestors ["ancestros"] |
|---|---|---|---|---|---|---|---|
| 0 | "37" | "pinza" | "TICA: hoja (cierre de la Pinza)" | not supplied | not supplied | not supplied | not supplied |
| 1 | "1259" | "pock" | "TICA T-C1" | "37" | "34" | "2" | not supplied |
| 2 | "1483103" | "pock" | "TICA T-C1" | "1259" | "1178" | "2" | not supplied |
| 3 | "1690977682687" | "pock" | "TICA T-C1" | "1483103" | "1140162" | "2" | not supplied |
| 4 | "120..." | "pock" | "TICA T-C1" | "1690977682687" | "714659795946" | "2" | not supplied |
| 5 | "315..." | "pock" | "TICA T-C1" | "120..." | "261..." | "2" | not supplied |
| 6 | "295..." | "pock" | "TICA T-C1" | "315..." | "934..." | "2" | not supplied |
| 7 | "152..." | "pock" | "TICA T-C1" | "295..." | "516..." | "2" | not supplied |
| 8 | "220..." | "pock" | "TICA T-C1" | "152..." | "144..." | "2" | not supplied |
| 9 | "1551089" | "pock" | "TICA T-C1" | "1259" | "1232" | "2" | not supplied |
| 10 | "2169886650017" | "pock" | "TICA T-C1" | "1551089" | "1398944" | "2" | not supplied |
| 11 | "110..." | "pock" | "TICA T-C1" | "2169886650017" | "510679215068" | "2" | not supplied |
| 12 | "308..." | "pock" | "TICA T-C1" | "110..." | "278..." | "2" | not supplied |
| 13 | "261..." | "pock" | "TICA T-C1" | "308..." | "848..." | "2" | not supplied |
| 14 | "197..." | "pock" | "TICA T-C1" | "261..." | "754..." | "2" | not supplied |
| 15 | "299..." | "pock" | "TICA T-C1" | "197..." | "151..." | "2" | not supplied |
| 16 | "1397491" | "pock" | "TICA T-C1" | "1259" | "1110" | "2" | not supplied |
| 17 | "1578130686661" | "pock" | "TICA T-C1" | "1397491" | "1129260" | "2" | not supplied |
| 18 | "689..." | "pock" | "TICA T-C1" | "1578130686661" | "437043405768" | "2" | not supplied |
| 19 | "359..." | "pock" | "TICA T-C1" | "689..." | "521..." | "2" | not supplied |
| 20 | "225..." | "pock" | "TICA T-C1" | "359..." | "626..." | "2" | not supplied |
| 21 | "186..." | "pock" | "TICA T-C1" | "225..." | "825..." | "2" | not supplied |
| 22 | "275..." | "pock" | "TICA T-C1" | "186..." | "147..." | "2" | not supplied |
| 23 | "1377347" | "pock" | "TICA T-C1" | "1259" | "1094" | "2" | not supplied |
| 24 | "1302097024003" | "pock" | "TICA T-C1" | "1377347" | "945366" | "2" | not supplied |
| 25 | "850..." | "pock" | "TICA T-C1" | "1302097024003" | "653327933950" | "2" | not supplied |
| 26 | "311..." | "pock" | "TICA T-C1" | "850..." | "365..." | "2" | not supplied |
| 27 | "223..." | "pock" | "TICA T-C1" | "311..." | "717..." | "2" | not supplied |
| 28 | "173..." | "pock" | "TICA T-C1" | "223..." | "776..." | "2" | not supplied |
| 29 | "251..." | "pock" | "TICA T-C1" | "173..." | "144..." | "2" | not supplied |
| 30 | "149..." | "multi_pock" | "TICA T-MA1" | not supplied | not supplied | not supplied | [{"q":"220...","a":"2"},{"q":"299...","a":"2"},{"q":"275...","a":"2"},{"q":"251...","a":"2"}] |

> How to read: Node value and dependencies supplied by the analyzer. Source: ["metricas"]["por_nodo"][row][column].

| Node | N ["N"] | Dependencies ["dependencias"] |
|---|---|---|
| 0 | "37" | [] |
| 1 | "1259" | [0] |
| 2 | "1483103" | [1] |
| 3 | "1690977682687" | [2] |
| 4 | "120..." | [3] |
| 5 | "315..." | [4] |
| 6 | "295..." | [5] |
| 7 | "152..." | [6] |
| 8 | "220..." | [7] |
| 9 | "1551089" | [1] |
| 10 | "2169886650017" | [9] |
| 11 | "110..." | [10] |
| 12 | "308..." | [11] |
| 13 | "261..." | [12] |
| 14 | "197..." | [13] |
| 15 | "299..." | [14] |
| 16 | "1397491" | [1] |
| 17 | "1578130686661" | [16] |
| 18 | "689..." | [17] |
| 19 | "359..." | [18] |
| 20 | "225..." | [19] |
| 21 | "186..." | [20] |
| 22 | "275..." | [21] |
| 23 | "1377347" | [1] |
| 24 | "1302097024003" | [23] |
| 25 | "850..." | [24] |
| 26 | "311..." | [25] |
| 27 | "223..." | [26] |
| 28 | "173..." | [27] |
| 29 | "251..." | [28] |
| 30 | "149..." | [8,15,22,29] |

> How to read: External ancestors and incidences recorded by the analyzer's dependency graph.

| Field | Value | Type | Source |
|---|---|---|---|
| External ancestors | not supplied | - | ["metricas"]["ancestros_externos"] |
| Incidences | not supplied | - | ["metricas"]["incidencias"] |

## 6. Conservation and Coupling

> How to read: Conservation values per node. Source: ["metricas"]["por_nodo"][row]["conservacion"].

| Node | F ["F"] | u ["u"] | sigma ["sigma"] | Exact identity ["identidad_exacta"] | log2_N ["log2_N"] | log2_u ["log2_u"] | Sum log2 q ["suma_log2_q"] | log2 abs epsilon (approx.) ["log2_abs_epsilon_aprox"] |
|---|---|---|---|---|---|---|---|---|
| 1 | "37" | "34" | 1 | true | 10.2980625677190165239 | 5.08746284125033940843 | 5.20945336562894978187 | -9.76814983393439157603 |
| 2 | "1259" | "1178" | 1 | true | 20.5001873643042537097 | 10.202123823830460703 | 10.2980625677190165239 | -19.9714200186045796118 |
| 3 | "1483103" | "1140162" | 1 | true | 40.6209947580122960435 | 20.1208073937071891604 | 20.5001873643042537097 | -40.0922283850665452584 |
| 4 | "1690977682687" | "714659795946" | 1 | true | 79.9994604317692942705 | 39.3784656737569983623 | 40.6209947580122960435 | -79.4706940588243966536 |
| 5 | "120..." | "261..." | 1 | true | 157.789512798162842408 | 77.7900523663935480889 | 79.9994604317692942705 | -157.260746425217944791 |
| 6 | "315..." | "934..." | 1 | true | 313.822005514010095972 | 156.032492715847253426 | 157.789512798162842408 | -313.293239141065198355 |
| 7 | "295..." | "516..." | 1 | true | 625.129238242006745552 | 311.30723272799664969 | 313.822005514010095972 | -624.600471869061847963 |
| 8 | "152..." | "144..." | 1 | true | 1250.18677670818131265 | 625.057538466174566982 | 625.129238242006745552 | -1249.65801033523641506 |
| 9 | "1259" | "1232" | 1 | true | 20.5648500385317292757 | 10.2667865406949013639 | 10.2980625677190165239 | -20.0360827354690202735 |
| 10 | "1551089" | "1398944" | 1 | true | 40.9807568201524394062 | 20.4159067816200452596 | 20.5648500385317292757 | -40.4519904472068769219 |
| 11 | "2169886650017" | "510679215068" | 1 | true | 79.8743832056570311068 | 38.893626385504591815 | 40.9807568201524394062 | -79.3456168327121334899 |
| 12 | "110..." | "278..." | 1 | true | 157.755480071561892216 | 77.8810968659048611096 | 79.8743832056570311068 | -157.226713698616994599 |
| 13 | "308..." | "848..." | 1 | true | 313.649530083086775234 | 155.894050011524882837 | 157.755480071561892216 | -313.120763710141877617 |
| 14 | "261..." | "754..." | 1 | true | 625.504214879750757405 | 311.85468479666398206 | 313.649530083086775234 | -624.975448506805859816 |
| 15 | "197..." | "151..." | 1 | true | 1250.6268948387751333 | 625.122679959024375673 | 625.504214879750757405 | -1250.09812846583023571 |
| 16 | "1259" | "1110" | 1 | true | 20.4144075613034245015 | 10.1163439612374683116 | 10.2980625677190165239 | -19.8856401560115872221 |
| 17 | "1397491" | "1129260" | 1 | true | 40.521353820039567848 | 20.1069462587352291646 | 20.4144075613034245015 | -39.9925874470937560527 |
| 18 | "1578130686661" | "437043405768" | 1 | true | 79.1903394345480809088 | 38.6689856145085131232 | 40.521353820039567848 | -78.661573061603183292 |
| 19 | "689..." | "521..." | 1 | true | 157.978331734484152588 | 78.7879922999360714567 | 79.1903394345480809088 | -157.449565361539254971 |
| 20 | "359..." | "626..." | 1 | true | 313.43489079146374196 | 155.456559056979589414 | 157.978331734484152588 | -312.906124418518844343 |
| 21 | "225..." | "825..." | 1 | true | 625.419621961630952278 | 311.98473117016721029 | 313.43489079146374196 | -624.890855588686054689 |
| 22 | "186..." | "147..." | 1 | true | 1250.50669030463832809 | 625.087068343007375426 | 625.419621961630952278 | -1249.9779239316934305 |
| 23 | "1259" | "1094" | 1 | true | 20.3934606379568171743 | 10.0953970227925565609 | 10.2980625677190165239 | -19.8646932175666754705 |
| 24 | "1377347" | "945366" | 1 | true | 40.2439740916317603599 | 19.8505134536738352072 | 20.3934606379568171743 | -39.7152077186857547682 |
| 25 | "1302097024003" | "653327933950" | 1 | true | 79.492990460895740959 | 39.2490163692639806095 | 40.2439740916317603599 | -78.9642240879508433421 |
| 26 | "850..." | "365..." | 1 | true | 157.768551207743472908 | 78.2755607468477319286 | 79.492990460895740959 | -157.239784834798575291 |
| 27 | "311..." | "717..." | 1 | true | 313.42119600800484483 | 155.652644800261371727 | 157.768551207743472908 | -312.892429635059947213 |
| 28 | "223..." | "776..." | 1 | true | 625.318170745229776786 | 311.896974737224932067 | 313.42119600800484483 | -624.789404372284879197 |
| 29 | "173..." | "144..." | 1 | true | 1250.37625149653062517 | 625.058080751300848055 | 625.318170745229776786 | -1249.84748512358572758 |
| 30 | "457..." | "326..." | 1 | true | 9999.5835773916821001 | 4997.88696404355670078 | 5001.69661334812539888 | -9999.05481101873720284 |

> How to read: Conservation recorded without fields.

| Node | Conservation | Source |
|---|---|---|
| 0 | null | ["metricas"]["por_nodo"][0]["conservacion"] |

> How to read: Exact coupling per node. Source: ["metricas"]["por_nodo"][row]["acoplamiento_exacto"].

| Node | Exact coupling |
|---|---|
| 0 | null |
| 1 | null |
| 2 | null |
| 3 | null |
| 4 | null |
| 5 | null |
| 6 | null |
| 7 | null |
| 8 | null |
| 9 | null |
| 10 | null |
| 11 | null |
| 12 | null |
| 13 | null |
| 14 | null |
| 15 | null |
| 16 | null |
| 17 | null |
| 18 | null |
| 19 | null |
| 20 | null |
| 21 | null |
| 22 | null |
| 23 | null |
| 24 | null |
| 25 | null |
| 26 | null |
| 27 | null |
| 28 | null |
| 29 | null |
| 30 | null |

## 7. Operations

> How to read: Operation counts per node supplied by the analyzer. Source: ["metricas"]["por_nodo"][row]["operaciones_estimadas_verificacion"].

| Node | mul ["mul"] | div ["div"] | mod ["mod"] | pow ["pow"] | gcd ["gcd"] | lucas ["lucas"] |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 6 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 2 | 1 | 0 |
| 2 | 0 | 1 | 0 | 2 | 1 | 0 |
| 3 | 0 | 1 | 0 | 2 | 1 | 0 |
| 4 | 0 | 1 | 0 | 2 | 1 | 0 |
| 5 | 0 | 1 | 0 | 2 | 1 | 0 |
| 6 | 0 | 1 | 0 | 2 | 1 | 0 |
| 7 | 0 | 1 | 0 | 2 | 1 | 0 |
| 8 | 0 | 1 | 0 | 2 | 1 | 0 |
| 9 | 0 | 1 | 0 | 2 | 1 | 0 |
| 10 | 0 | 1 | 0 | 2 | 1 | 0 |
| 11 | 0 | 1 | 0 | 2 | 1 | 0 |
| 12 | 0 | 1 | 0 | 2 | 1 | 0 |
| 13 | 0 | 1 | 0 | 2 | 1 | 0 |
| 14 | 0 | 1 | 0 | 2 | 1 | 0 |
| 15 | 0 | 1 | 0 | 2 | 1 | 0 |
| 16 | 0 | 1 | 0 | 2 | 1 | 0 |
| 17 | 0 | 1 | 0 | 2 | 1 | 0 |
| 18 | 0 | 1 | 0 | 2 | 1 | 0 |
| 19 | 0 | 1 | 0 | 2 | 1 | 0 |
| 20 | 0 | 1 | 0 | 2 | 1 | 0 |
| 21 | 0 | 1 | 0 | 2 | 1 | 0 |
| 22 | 0 | 1 | 0 | 2 | 1 | 0 |
| 23 | 0 | 1 | 0 | 2 | 1 | 0 |
| 24 | 0 | 1 | 0 | 2 | 1 | 0 |
| 25 | 0 | 1 | 0 | 2 | 1 | 0 |
| 26 | 0 | 1 | 0 | 2 | 1 | 0 |
| 27 | 0 | 1 | 0 | 2 | 1 | 0 |
| 28 | 0 | 1 | 0 | 2 | 1 | 0 |
| 29 | 0 | 1 | 0 | 2 | 1 | 0 |
| 30 | 4 | 0 | 4 | 8 | 4 | 0 |

## 8. Construction Log

> How to read: The construction report as written by the engine. Source: ["construccion"]["informe"] (string).

```text
TICA: cursor Rust, T-MA1
```

## 9. Costs and Work

> How to read: Cost and work values supplied by the analyzer.

| Cost | Value | Type | Source |
|---|---|---|---|
| W construction | null | null | ["metricas"]["W_construccion"] |
| W verification | null | null | ["metricas"]["W_verificacion"] |
| W canonization | null | null | ["metricas"]["W_canonizacion"] |
| W registry | null | null | ["metricas"]["W_registro"] |
| Work | null | null | ["metricas"]["trabajo"] |

## 10. Resources and Capacity

> How to read: Capacity recorded by TCRC at the start and at the end of the run. Source paths are relative to ["metricas"]["tcrc_inicio"] and ["metricas"]["tcrc_fin"].

| Resource | Initial | Final | Type | Source |
|---|---|---|---|---|
| TCRC version | "1.0.0" | "1.0.0" | string | ["estado"]["tcrc"] |
| Capacity status | "VERIFICADA" | "VERIFICADA" | string | ["estado"]["estado_capacidad"] |
| CPU | 8 | 8 | number | ["estado"]["capacidad"]["cpu"] |
| Memory | 12401987584 | 12401987584 | number | ["estado"]["capacidad"]["mem"] |
| Origin | "detectado:sistema" | "detectado:sistema" | string | ["estado"]["capacidad"]["origen"] |
| Verified | true | true | boolean | ["estado"]["capacidad"]["verificada"] |
| Nominal CPU | 8 | 8 | number | ["estado"]["capacidad"]["cpu_nominal"] |
| Nominal memory | 16779681792 | 16779681792 | number | ["estado"]["capacidad"]["mem_nominal"] |
| Causes of indetermination | [] | [] | array | ["estado"]["capacidad"]["causas_indeterminacion"] |

> How to read: Resources reported by the operating system.

| OS resource | Value | Type | Source |
|---|---|---|---|
| Processing units | 8 | number | ["metricas"]["administrador_SO"]["p"] |
| Free memory | 10780360704 | number | ["metricas"]["administrador_SO"]["memoria_libre"] |

> How to read: Administrator state read by the analyzer; origin names the source it was read from.

| Administrator resource | Value | Type | Source |
|---|---|---|---|
| administrador | not supplied | - | ["metricas"]["administrador"] |

> How to read: Initial detection sources recorded by TCRC. Source: ["metricas"]["tcrc_inicio"]["estado"]["capacidad"]["fuentes"][row][column].

| Row | Metric ["metrica"] | Origin ["origen"] | State ["estado"] | Value ["valor"] |
|---|---|---|---|---|
| 0 | "S.cpu_nominal" | "sysconf(_SC_NPROCESSORS_ONLN)" | "MEDIDO" | "8" |
| 1 | "C.afinidad" | "sched_getaffinity" | "MEDIDO" | "8" |
| 2 | "S.mem_nominal" | "/proc/meminfo MemTotal" | "MEDIDO" | "16779681792" |
| 3 | "M.MemAvailable" | "/proc/meminfo MemAvailable" | "MEDIDO" | "13805400064" |
| 4 | "cgroup" | "/proc/self/cgroup" | "MEDIDO" | "0::/agent/workload" |
| 5 | "C.cpuset_effective" | "/sys/fs/cgroup/agent/workload/cpuset.cpus.effective" | "NO_APLICA" | "ausente; la afinidad del proceso ya refleja el cpuset efectivo" |
| 6 | "C.cgroup_v2_cpu.max" | "/sys/fs/cgroup/agent/workload/cpu.max" | "SIN_LIMITE" | "max 100000" |
| 7 | "M.cgroup_v2_memory.max-current" | "/sys/fs/cgroup/agent/workload/memory.max" | "MEDIDO" | "15169069056 - 2767081472 = 12401987584" |
| 8 | "C.cgroup_v2_cpu.max" | "/sys/fs/cgroup/agent/cpu.max" | "SIN_LIMITE" | "max 100000" |
| 9 | "M.cgroup_v2_memory.max" | "/sys/fs/cgroup/agent/memory.max" | "SIN_LIMITE" | "max" |
| 10 | "C.cgroup_v2_cpu.max" | "/sys/fs/cgroup/cpu.max" | "NO_APLICA" | "raiz de la jerarquia visible" |
| 11 | "M.cgroup_v2_memory.max" | "/sys/fs/cgroup/memory.max" | "NO_APLICA" | "raiz de la jerarquia visible" |
| 12 | "L.RLIMIT_AS" | "getrlimit(RLIMIT_AS)" | "SIN_LIMITE" | "RLIM_INFINITY" |
| 13 | "L.RLIMIT_DATA" | "getrlimit(RLIMIT_DATA)" | "SIN_LIMITE" | "RLIM_INFINITY" |
| 14 | "L.RLIMIT_NPROC" | "getrlimit(RLIMIT_NPROC)" | "MEDIDO" | "63991 (informativo)" |

> How to read: Final detection sources recorded by TCRC. Source: ["metricas"]["tcrc_fin"]["estado"]["capacidad"]["fuentes"][row][column].

| Row | Metric ["metrica"] | Origin ["origen"] | State ["estado"] | Value ["valor"] |
|---|---|---|---|---|
| 0 | "S.cpu_nominal" | "sysconf(_SC_NPROCESSORS_ONLN)" | "MEDIDO" | "8" |
| 1 | "C.afinidad" | "sched_getaffinity" | "MEDIDO" | "8" |
| 2 | "S.mem_nominal" | "/proc/meminfo MemTotal" | "MEDIDO" | "16779681792" |
| 3 | "M.MemAvailable" | "/proc/meminfo MemAvailable" | "MEDIDO" | "13805400064" |
| 4 | "cgroup" | "/proc/self/cgroup" | "MEDIDO" | "0::/agent/workload" |
| 5 | "C.cpuset_effective" | "/sys/fs/cgroup/agent/workload/cpuset.cpus.effective" | "NO_APLICA" | "ausente; la afinidad del proceso ya refleja el cpuset efectivo" |
| 6 | "C.cgroup_v2_cpu.max" | "/sys/fs/cgroup/agent/workload/cpu.max" | "SIN_LIMITE" | "max 100000" |
| 7 | "M.cgroup_v2_memory.max-current" | "/sys/fs/cgroup/agent/workload/memory.max" | "MEDIDO" | "15169069056 - 2767081472 = 12401987584" |
| 8 | "C.cgroup_v2_cpu.max" | "/sys/fs/cgroup/agent/cpu.max" | "SIN_LIMITE" | "max 100000" |
| 9 | "M.cgroup_v2_memory.max" | "/sys/fs/cgroup/agent/memory.max" | "SIN_LIMITE" | "max" |
| 10 | "C.cgroup_v2_cpu.max" | "/sys/fs/cgroup/cpu.max" | "NO_APLICA" | "raiz de la jerarquia visible" |
| 11 | "M.cgroup_v2_memory.max" | "/sys/fs/cgroup/memory.max" | "NO_APLICA" | "raiz de la jerarquia visible" |
| 12 | "L.RLIMIT_AS" | "getrlimit(RLIMIT_AS)" | "SIN_LIMITE" | "RLIM_INFINITY" |
| 13 | "L.RLIMIT_DATA" | "getrlimit(RLIMIT_DATA)" | "SIN_LIMITE" | "RLIM_INFINITY" |
| 14 | "L.RLIMIT_NPROC" | "getrlimit(RLIMIT_NPROC)" | "MEDIDO" | "63991 (informativo)" |

## 11. Restrictions and Configuration

> How to read: Configuration recorded by TCRC at the start and at the end. Source paths are relative to ["metricas"]["tcrc_inicio"] and ["metricas"]["tcrc_fin"].

| Configuration | Initial | Final | Type | Source |
|---|---|---|---|---|
| Memory reserve | 1240198758 | 1240198758 | number | ["estado"]["config"]["reserva_mem"] |
| CPU fallback | 1 | 1 | number | ["estado"]["config"]["respaldo_cpu"] |
| Memory fallback | 67108864 | 67108864 | number | ["estado"]["config"]["respaldo_mem"] |

> How to read: Limits recorded by TCRC at the start and at the end. Source paths are relative to ["metricas"]["tcrc_inicio"] and ["metricas"]["tcrc_fin"].

| Limit | Initial | Final | Type | Source |
|---|---|---|---|---|
| CPU | 8 | 8 | number | ["estado"]["limites"]["cpu"] |
| Memory | 11161788826 | 11161788826 | number | ["estado"]["limites"]["mem"] |
| Unknown | false | false | boolean | ["estado"]["limites"]["desconocida"] |

## 12. TCRC Administration

> How to read: Scope declared for the TCRC readings.

| Field | Value | Type | Source |
|---|---|---|---|
| TCRC scope | "estado_del_proceso_no_atribucion_al_motor" | string | ["metricas"]["tcrc_alcance"] |

> How to read: Counters recorded by TCRC at the start and at the end. Source paths are relative to ["metricas"]["tcrc_inicio"] and ["metricas"]["tcrc_fin"].

| Counter | Initial | Final | Type | Source |
|---|---|---|---|---|
| Submitted | 0 | 0 | number | ["estado"]["contadores"]["enviadas"] |
| Admitted | 0 | 0 | number | ["estado"]["contadores"]["admitidas"] |
| Denied | 0 | 0 | number | ["estado"]["contadores"]["denegadas"] |
| Invalid | 0 | 0 | number | ["estado"]["contadores"]["invalidas"] |
| Completed | 0 | 0 | number | ["estado"]["contadores"]["completadas"] |
| Waits | 0 | 0 | number | ["estado"]["contadores"]["esperas"] |
| Exhausted waits | 0 | 0 | number | ["estado"]["contadores"]["esperas_agotadas"] |

> How to read: Usage, peak and queue state recorded by TCRC. Source paths are relative to ["metricas"]["tcrc_inicio"] and ["metricas"]["tcrc_fin"].

| Metric | Initial | Final | Type | Source |
|---|---|---|---|---|
| Usage / CPU | 0 | 0 | number | ["estado"]["uso"]["cpu"] |
| Usage / Memory | 0 | 0 | number | ["estado"]["uso"]["mem"] |
| Peak / CPU | 0 | 0 | number | ["estado"]["pico"]["cpu"] |
| Peak / Memory | 0 | 0 | number | ["estado"]["pico"]["mem"] |
| Active | 0 | 0 | number | ["estado"]["activos"] |
| Waiting | 0 | 0 | number | ["estado"]["en_espera"] |

> How to read: Ratios and other fields supplied alongside each TCRC state. Source paths are relative to ["metricas"]["tcrc_inicio"] and ["metricas"]["tcrc_fin"].

| Metric | Initial | Final | Type | Source |
|---|---|---|---|---|
| Rho CPU | 0 | 0 | number | ["rho_cpu"] |
| Rho memory | 0 | 0 | number | ["rho_mem"] |
| Eta CPU | 1 | 1 | number | ["eta_cpu"] |
| Eta memory | 0.739107 | 0.739107 | number | ["eta_mem"] |
| Admission rho | null | null | null | ["rho_admision"] |
| Denial rho | null | null | null | ["rho_denegacion"] |
| Completion rho | null | null | null | ["rho_finalizacion"] |
| Invalid rho | null | null | null | ["rho_invalidas"] |

> How to read: Invariants recorded by TCRC. Source paths are relative to ["metricas"]["tcrc_inicio"] and ["metricas"]["tcrc_fin"].

| Invariant | Initial | Final | Type | Source |
|---|---|---|---|---|
| Submitted = admitted + denied + invalid + waiting | true | true | boolean | ["estado"]["invariantes"]["enviadas=admitidas+denegadas+invalidas+en_espera"] |
| Admitted = completed + active | true | true | boolean | ["estado"]["invariantes"]["admitidas=completadas+activos"] |
| Admission violations | 0 | 0 | number | ["estado"]["invariantes"]["violaciones_en_admision"] |

> How to read: Per-module records supplied by TCRC. Source paths are relative to ["metricas"]["tcrc_inicio"] and ["metricas"]["tcrc_fin"].

| Module | Initial | Final | Type | Source |
|---|---|---|---|---|
| Per module | {} | {} | object | ["estado"]["por_modulo"] |

---

## Evidence

- [certificate.json](certificate.json)
- [timing.txt](timing.txt)
- [stderr.txt](stderr.txt)