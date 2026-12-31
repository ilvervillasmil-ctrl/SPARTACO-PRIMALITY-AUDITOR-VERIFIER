# 10000 bits — 32.311 sg — 2026-12-31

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
| Construction time (ms) | 31312.9 | number | ["construccion"]["ms"] |
| Construction time (ms) | 31312.9221700000016426 | number | ["metricas"]["ms_construccion"] |
| Verification time (ms) | 992.291 | number | ["verificacion"]["ms"] |
| Verification time (ms) | 992.291085999999950218 | number | ["metricas"]["ms_verificacion"] |

> How to read: Times captured by the shell for the whole engine process.

| Measurement | Value | Source |
|---|---|---|
| Wall time (s) | 32.311 | timing.txt:wall |
| User CPU (s) | 32.272 | timing.txt:user |
| System CPU (s) | 0.036 | timing.txt:sys |

## 2. Result and Verification

**Primality of N: "PRIMO_CERTIFICADO"**

**Integral certificate: "VALIDO"**

> How to read: Verdict and fields issued by the verifier, in their original form.

| Field | Value | Type | Source |
|---|---|---|---|
| Verifier engine | "UIS_OMEGA_VERIFICADOR" | string | ["verificacion"]["engine"] |
| Version | "2.1.0" | string | ["verificacion"]["version"] |
| OK | true | boolean | ["verificacion"]["ok"] |
| N | "111..." | string | ["verificacion"]["N"] |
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
| Execution ID | prime_10000_4_tica_20261231_170305_vJI8Te | Execution directory |
| Execution date | 2026-12-31 | TIMESTAMP |
| Execution time | 17:03:05 | TIMESTAMP |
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
| Seed | 338 | 338 | number | ["metricas"]["semilla"] |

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
| N | "111..." | string | ["N"] |
| Mechanism | "TICA: TICA: cursor Rust, T-MA1" | string | ["mecanismo"] |
| Nodes | 31 | number | ["metricas"]["nodos"] |
| Edges | 33 | number | ["metricas"]["aristas"] |
| Depth | 9 | number | ["metricas"]["profundidad"] |

## 4. Coverage and Closure

> How to read: Coverage and closure values supplied by the analyzer.

| Property | Value | Type | Source |
|---|---|---|---|
| Criterion | 5 | number | ["metricas"]["cobertura"]["criterio"] |
| L (bound) | "268..." | string | ["metricas"]["cobertura"]["L"] |
| Rho | "718.../111..." | string | ["metricas"]["cobertura"]["rho"] |
| Delta | 2.69475471580790519556 | number | ["metricas"]["cobertura"]["delta"] |
| Premises verified | true | boolean | ["metricas"]["cobertura"]["premisas_verificadas"] |
| Effective closure | true | boolean | ["metricas"]["cobertura"]["cierre_efectivo"] |

## 5. Ancestral Structure

> How to read: One row per certificate node, in the recorded order. Source: ["arbol"][row][column].

| Node | N ["n"] | Type ["tipo"] | Rule ["regla"] | F ["F"] | u ["u"] | a ["a"] | Ancestors ["ancestros"] |
|---|---|---|---|---|---|---|---|
| 0 | "37" | "pinza" | "TICA: hoja (cierre de la Pinza)" | not supplied | not supplied | not supplied | not supplied |
| 1 | "1259" | "pock" | "TICA T-C1" | "37" | "34" | "2" | not supplied |
| 2 | "1422671" | "pock" | "TICA T-C1" | "1259" | "1130" | "2" | not supplied |
| 3 | "1983576113803" | "pock" | "TICA T-C1" | "1422671" | "1394262" | "2" | not supplied |
| 4 | "920..." | "pock" | "TICA T-C1" | "1983576113803" | "464185615750" | "2" | not supplied |
| 5 | "188..." | "pock" | "TICA T-C1" | "920..." | "204..." | "2" | not supplied |
| 6 | "303..." | "pock" | "TICA T-C1" | "188..." | "161..." | "2" | not supplied |
| 7 | "200..." | "pock" | "TICA T-C1" | "303..." | "660..." | "2" | not supplied |
| 8 | "304..." | "pock" | "TICA T-C1" | "200..." | "151..." | "2" | not supplied |
| 9 | "1483103" | "pock" | "TICA T-C1" | "1259" | "1178" | "2" | not supplied |
| 10 | "1243510676557" | "pock" | "TICA T-C1" | "1483103" | "838452" | "2" | not supplied |
| 11 | "996..." | "pock" | "TICA T-C1" | "1243510676557" | "801401813088" | "2" | not supplied |
| 12 | "355..." | "pock" | "TICA T-C1" | "996..." | "356..." | "2" | not supplied |
| 13 | "230..." | "pock" | "TICA T-C1" | "355..." | "649..." | "2" | not supplied |
| 14 | "167..." | "pock" | "TICA T-C1" | "230..." | "727..." | "2" | not supplied |
| 15 | "229..." | "pock" | "TICA T-C1" | "167..." | "136..." | "2" | not supplied |
| 16 | "1097849" | "pock" | "TICA T-C1" | "1259" | "872" | "2" | not supplied |
| 17 | "1160292455423" | "pock" | "TICA T-C1" | "1097849" | "1056878" | "2" | not supplied |
| 18 | "117..." | "pock" | "TICA T-C1" | "1160292455423" | "1011085050822" | "2" | not supplied |
| 19 | "258..." | "pock" | "TICA T-C1" | "117..." | "220..." | "2" | not supplied |
| 20 | "315..." | "pock" | "TICA T-C1" | "258..." | "121..." | "2" | not supplied |
| 21 | "153..." | "pock" | "TICA T-C1" | "315..." | "486..." | "2" | not supplied |
| 22 | "194..." | "pock" | "TICA T-C1" | "153..." | "126..." | "2" | not supplied |
| 23 | "1435261" | "pock" | "TICA T-C1" | "1259" | "1140" | "2" | not supplied |
| 24 | "1345399308791" | "pock" | "TICA T-C1" | "1435261" | "937390" | "2" | not supplied |
| 25 | "895..." | "pock" | "TICA T-C1" | "1345399308791" | "665273116298" | "2" | not supplied |
| 26 | "349..." | "pock" | "TICA T-C1" | "895..." | "390..." | "2" | not supplied |
| 27 | "287..." | "pock" | "TICA T-C1" | "349..." | "821..." | "2" | not supplied |
| 28 | "173..." | "pock" | "TICA T-C1" | "287..." | "602..." | "2" | not supplied |
| 29 | "197..." | "pock" | "TICA T-C1" | "173..." | "113..." | "2" | not supplied |
| 30 | "111..." | "multi_pock" | "TICA T-MA1" | not supplied | not supplied | not supplied | [{"q":"304...","a":"2"},{"q":"229...","a":"2"},{"q":"194...","a":"2"},{"q":"197...","a":"2"}] |

> How to read: Node value and dependencies supplied by the analyzer. Source: ["metricas"]["por_nodo"][row][column].

| Node | N ["N"] | Dependencies ["dependencias"] |
|---|---|---|
| 0 | "37" | [] |
| 1 | "1259" | [0] |
| 2 | "1422671" | [1] |
| 3 | "1983576113803" | [2] |
| 4 | "920..." | [3] |
| 5 | "188..." | [4] |
| 6 | "303..." | [5] |
| 7 | "200..." | [6] |
| 8 | "304..." | [7] |
| 9 | "1483103" | [1] |
| 10 | "1243510676557" | [9] |
| 11 | "996..." | [10] |
| 12 | "355..." | [11] |
| 13 | "230..." | [12] |
| 14 | "167..." | [13] |
| 15 | "229..." | [14] |
| 16 | "1097849" | [1] |
| 17 | "1160292455423" | [16] |
| 18 | "117..." | [17] |
| 19 | "258..." | [18] |
| 20 | "315..." | [19] |
| 21 | "153..." | [20] |
| 22 | "194..." | [21] |
| 23 | "1435261" | [1] |
| 24 | "1345399308791" | [23] |
| 25 | "895..." | [24] |
| 26 | "349..." | [25] |
| 27 | "287..." | [26] |
| 28 | "173..." | [27] |
| 29 | "197..." | [28] |
| 30 | "111..." | [8,15,22,29] |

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
| 2 | "1259" | "1130" | 1 | true | 20.440170639096885417 | 10.1421070573025500564 | 10.2980625677190165239 | -19.9114032520766689668 |
| 3 | "1422671" | "1394262" | 1 | true | 40.8512408963026071203 | 20.4110702572049943805 | 20.440170639096885417 | -40.3224745233569821859 |
| 4 | "1983576113803" | "464185615750" | 1 | true | 79.6071517569991701918 | 38.7559108606965632346 | 40.8512408963026071203 | -79.0783853840542725749 |
| 5 | "920..." | "204..." | 1 | true | 157.042611263018524428 | 77.4354595060193539591 | 79.6071517569991701918 | -156.513844890073626812 |
| 6 | "188..." | "161..." | 1 | true | 313.863488516177374127 | 156.82087725315884974 | 157.042611263018524428 | -313.33472214323247651 |
| 7 | "303..." | "660..." | 1 | true | 625.526600833477819552 | 311.663112317300445481 | 313.863488516177374127 | -624.997834460532921963 |
| 8 | "200..." | "151..." | 1 | true | 1250.65143770685560409 | 625.124836873377784152 | 625.526600833477819552 | -1250.1226713339107065 |
| 9 | "1259" | "1178" | 1 | true | 20.5001873643042537097 | 10.202123823830460703 | 10.2980625677190165239 | -19.9714200186045796118 |
| 10 | "1483103" | "838452" | 1 | true | 40.1775560329741477893 | 19.6773686686687339 | 20.5001873643042537097 | -39.6487896600280899963 |
| 11 | "1243510676557" | "801401813088" | 1 | true | 79.7212908504545649108 | 39.5437348174804171978 | 40.1775560329741477893 | -79.1925244775096672939 |
| 12 | "996..." | "356..." | 1 | true | 157.959672363643732332 | 78.2383815131891671574 | 79.7212908504545649108 | -157.430905990698834715 |
| 13 | "355..." | "649..." | 1 | true | 313.467547825413389628 | 155.507875461769657033 | 157.959672363643732332 | -312.938781452468492011 |
| 14 | "230..." | "727..." | 1 | true | 625.270032791031608987 | 311.802484965618219387 | 313.467547825413389628 | -624.741266418086711398 |
| 15 | "167..." | "136..." | 1 | true | 1250.24257029856001699 | 624.972537507528408007 | 625.270032791031608987 | -1249.71380392561511941 |
| 16 | "1259" | "872" | 1 | true | 20.0662482066071712426 | 9.76818432477692635829 | 10.2980625677190165239 | -19.5374805195510452688 |
| 17 | "1097849" | "1056878" | 1 | true | 40.0776256257342386805 | 20.0113774191258240488 | 20.0662482066071712426 | -39.5488592527880976797 |
| 18 | "1160292455423" | "1011085050822" | 1 | true | 79.9566671238769423255 | 39.879041498142703652 | 40.0776256257342386805 | -79.4279007509320447086 |
| 19 | "117..." | "220..." | 1 | true | 157.500517886334475165 | 77.5438507624575328187 | 79.9566671238769423255 | -156.971751513389577548 |
| 20 | "258..." | "121..." | 1 | true | 313.917571364709167558 | 156.417053478374692282 | 157.500517886334475165 | -313.388804991764269942 |
| 21 | "315..." | "486..." | 1 | true | 625.138931937511635684 | 311.221360572802468014 | 313.917571364709167558 | -624.610165564566738094 |
| 22 | "153..." | "126..." | 1 | true | 1250.00489322524789371 | 624.865961287736258023 | 625.138931937511635684 | -1249.47612685230299612 |
| 23 | "1259" | "1140" | 1 | true | 20.4528816819510449506 | 10.1548181090521040231 | 10.2980625677190165239 | -19.9241143038262229336 |
| 24 | "1435261" | "937390" | 1 | true | 40.2911715607350305636 | 19.8382898787829132971 | 20.4528816819510449506 | -39.7624051877890606344 |
| 25 | "1345399308791" | "665273116298" | 1 | true | 79.5663273400540386193 | 39.2751557793190081633 | 40.2911715607350305636 | -79.0375609671091410025 |
| 26 | "895..." | "390..." | 1 | true | 157.937257682229474948 | 78.3709303421754362451 | 79.5663273400540386193 | -157.408491309284577331 |
| 27 | "349..." | "821..." | 1 | true | 313.784304526339335256 | 155.847046844109860267 | 157.937257682229474948 | -313.255538153394437639 |
| 28 | "287..." | "602..." | 1 | true | 625.315293277934399596 | 311.530988751595064284 | 313.784304526339335256 | -624.786526904989502007 |
| 29 | "173..." | "113..." | 1 | true | 1250.02564881344250014 | 624.710355535508100322 | 625.315293277934399596 | -1249.49688244049760255 |
| 30 | "268..." | "414..." | 1 | true | 9999.15434537240412549 | 4998.22979532829810978 | 5000.92455004410601482 | -9998.62557899945922824 |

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
| Memory | 12413575168 | 12413575168 | number | ["estado"]["capacidad"]["mem"] |
| Origin | "detectado:sistema" | "detectado:sistema" | string | ["estado"]["capacidad"]["origen"] |
| Verified | true | true | boolean | ["estado"]["capacidad"]["verificada"] |
| Nominal CPU | 8 | 8 | number | ["estado"]["capacidad"]["cpu_nominal"] |
| Nominal memory | 16779681792 | 16779681792 | number | ["estado"]["capacidad"]["mem_nominal"] |
| Causes of indetermination | [] | [] | array | ["estado"]["capacidad"]["causas_indeterminacion"] |

> How to read: Resources reported by the operating system.

| OS resource | Value | Type | Source |
|---|---|---|---|
| Processing units | 8 | number | ["metricas"]["administrador_SO"]["p"] |
| Free memory | 10666364928 | number | ["metricas"]["administrador_SO"]["memoria_libre"] |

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
| 3 | "M.MemAvailable" | "/proc/meminfo MemAvailable" | "MEDIDO" | "13695107072" |
| 4 | "cgroup" | "/proc/self/cgroup" | "MEDIDO" | "0::/agent/workload" |
| 5 | "C.cpuset_effective" | "/sys/fs/cgroup/agent/workload/cpuset.cpus.effective" | "NO_APLICA" | "ausente; la afinidad del proceso ya refleja el cpuset efectivo" |
| 6 | "C.cgroup_v2_cpu.max" | "/sys/fs/cgroup/agent/workload/cpu.max" | "SIN_LIMITE" | "max 100000" |
| 7 | "M.cgroup_v2_memory.max-current" | "/sys/fs/cgroup/agent/workload/memory.max" | "MEDIDO" | "15169069056 - 2755493888 = 12413575168" |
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
| 3 | "M.MemAvailable" | "/proc/meminfo MemAvailable" | "MEDIDO" | "13695107072" |
| 4 | "cgroup" | "/proc/self/cgroup" | "MEDIDO" | "0::/agent/workload" |
| 5 | "C.cpuset_effective" | "/sys/fs/cgroup/agent/workload/cpuset.cpus.effective" | "NO_APLICA" | "ausente; la afinidad del proceso ya refleja el cpuset efectivo" |
| 6 | "C.cgroup_v2_cpu.max" | "/sys/fs/cgroup/agent/workload/cpu.max" | "SIN_LIMITE" | "max 100000" |
| 7 | "M.cgroup_v2_memory.max-current" | "/sys/fs/cgroup/agent/workload/memory.max" | "MEDIDO" | "15169069056 - 2755493888 = 12413575168" |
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
| Memory reserve | 1241357516 | 1241357516 | number | ["estado"]["config"]["reserva_mem"] |
| CPU fallback | 1 | 1 | number | ["estado"]["config"]["respaldo_cpu"] |
| Memory fallback | 67108864 | 67108864 | number | ["estado"]["config"]["respaldo_mem"] |

> How to read: Limits recorded by TCRC at the start and at the end. Source paths are relative to ["metricas"]["tcrc_inicio"] and ["metricas"]["tcrc_fin"].

| Limit | Initial | Final | Type | Source |
|---|---|---|---|---|
| CPU | 8 | 8 | number | ["estado"]["limites"]["cpu"] |
| Memory | 11172217652 | 11172217652 | number | ["estado"]["limites"]["mem"] |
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
| Eta memory | 0.739798 | 0.739798 | number | ["eta_mem"] |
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