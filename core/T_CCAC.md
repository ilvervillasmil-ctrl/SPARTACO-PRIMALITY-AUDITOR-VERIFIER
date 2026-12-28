# T-CCAC — Theorem of Conservative Cumulative Computational Capacity and Principle of Dynamic Administrative Scalability (PEAD)

**Author:** Ilver Villasmil — SPARTACO, 2026.

**Research Area:** Computational Administrative Architecture, Mathematical Conservation, Responsibility Continuity, and Multidimensional Physical Scalability.

**Architectural Framework:** AARC — Computational Responsibility Administrator.

**Experimental Framework:** Experiment Implementation.

## 01. Conceptual Foundation

The physical capacity of a computational system determines the magnitude of operations that can be materialized simultaneously, but it does not necessarily determine the overall magnitude of a computational responsibility that can be completed through conservative cumulative execution.

When a responsibility admits a mathematically valid decomposition, physical constraints can be transformed into dynamic parameters of organization, allocation, execution, consolidation, distribution, and continuity.

Mathematical responsibility and its physical materialization constitute functionally distinct entities. The former establishes the purpose of the computation; the latter provides the means required to perform it.

From this distinction, three independent and complementary authorities are established:

* **Mathematical Authority:** Determines the identity, purpose, relationships, invariants, and validity conditions of the responsibility.
* **Administrative Authority:** Determines functional allocation, simultaneously executable magnitude, admissibility, and the organization of continuity.
* **Physical Authority:** Provides and constrains the resources effectively available during execution.

The administrative authority does not modify the mathematical nature of a responsibility to satisfy physical constraints. Instead, it organizes its materialization according to mathematically authorized alternatives.

Administrative intelligence consists in transforming observable physical constraints into verifiable computational decisions without converting those constraints into arbitrary restrictions on the mathematical purpose.

## 02. Fundamental Definitions

**D-01. Computational Responsibility**

A computational responsibility is defined by the following structure:

$$
\mathcal{R} = (I, F, N, \mathcal{V}, \mathcal{H})
$$

Where:

* $I$ represents the invariant identity of the responsibility.
* $F$ represents the requested mathematical operation.
* $N$ represents the overall magnitude of the responsibility.
* $\mathcal{V}$ represents the set of authorized execution variants.
* $\mathcal{H}$ represents the conditions of validity, conservation, and completion.

The administrative authority may select elements belonging to $\mathcal{V}$, but it may not arbitrarily modify the identity, purpose, overall magnitude, or validity conditions of the responsibility.

**D-02. Multidimensional Physical Capacity**

The physical capacity of a computational system is represented by a vector of quantifiable resources:

$$
\mathbf{C}(t) = (c_1(t), c_2(t), \ldots, c_m(t))
$$

A particular representation may be expressed as:

$$
\mathbf{C}(t) = (M(t), P(t), E(t), A(t))
$$

Where $M$ represents available memory, $P$ represents concurrent processing capacity, $E$ represents available storage, and $A$ represents additional instrumental resources.

Capacity constitutes a dynamic property of the physical environment rather than a constant inherent to the mathematical responsibility.

The administrative architecture must operate on effectively observed, granted, or verified capacities.

**D-03. Physical Compatibility**

Let the demand vector of a computational transition be:

$$
\mathbf{D} = (d_1, d_2, \ldots, d_m)
$$

Compatibility between demand and capacity is established through the partial order:

$$
\boxed{\mathbf{D} \preceq \mathbf{C} \iff \forall j,\ d_j \leq c_j}
$$

Each resource must be evaluated according to its nature, unit of measurement, and effective availability.

The sufficient availability of one resource does not automatically compensate for the insufficiency of another.

**D-04. Sufficient Conservative State**

The state of a responsibility after transition $k$ is defined as:

$$
Q_k = (I, s_k, \sigma_k)
$$

Where $I$ preserves the original identity, $s_k$ represents the consolidated mathematical frontier, and $\sigma_k$ contains sufficient information to guarantee continuity.

A state is conservatively sufficient when its recovery enables the responsibility to continue while preserving the mathematical conditions required to obtain the correct overall result.

The sufficiency of $\sigma_k$ must be established by the mathematical contract of the responsibility.

The administrator may not declare a state sufficient unless its mathematical equivalence has been established.

**D-05. Comprehensive Physical Demand**

The physical demand of a transition must incorporate all resources required during its execution, consolidation, and transfer.

For memory, the following expression is established:

$$
\boxed{D_M(Q_k,n,v) = \sup_{\tau \in \mathcal{T}} \left(A(\tau)+S(\tau)+W(\tau)+J(\tau)\right)}
$$

Where $A$ represents auxiliary memory, $S$ represents the preserved state, $W$ represents active computational memory, and $J$ represents the memory required for consolidation and transfer.

The components must be accounted for without duplication.

Demand corresponds to the maximum simultaneous resource occupancy during the transition, rather than necessarily corresponding to the sum of the individual maximum values of each component.

This formulation enables temporal resource reuse to be incorporated as a legitimate property of administrative organization.

**D-06. Nature of Physical Demand**

Three categories of demand are distinguished:

$$
\underline{\mathbf{D}} \preceq \mathbf{D}_{\mathrm{actual}} \preceq \overline{\mathbf{D}}
$$

The lower demand bound represents a demonstrable minimum physical requirement.

The upper demand bound represents a certified maximum bound, when such a bound exists.

Actual demand represents the resource consumption effectively produced during execution.

Additionally, the following quantity is defined:

$$
\widehat{\mathbf{D}}
$$

It represents demand estimated through observations, analytical models, or empirical projections.

An estimate does not automatically constitute a certified upper bound.

The architecture must preserve this distinction to prevent a physical prediction from being presented as a mathematical guarantee of execution.

## 03. Fundamental Statement of T-CCAC

**Theorem of Conservative Cumulative Computational Capacity.**

Let a finite computational responsibility of magnitude $N$ be equipped with a conservative continuity contract and a set of mathematically authorized execution variants.

If, for every reachable nonterminal state, there exists an authorized transition that can be completed within the granted physical resources, preserves the identity of the responsibility, retains sufficient mathematical information, produces effective progress, and enables consolidation of the resulting state, then the responsibility can be completed through a finite sequence of conservative transitions, even when its monolithic execution is incompatible with the available simultaneous physical capacity.

Formally:

$$
\mathbf{D}_{\mathrm{global}} \npreceq \mathbf{C}
$$

does not necessarily imply computational impossibility when there exists a conservative trajectory:

$$
Q_0 \longrightarrow Q_1 \longrightarrow \cdots \longrightarrow Q_K
$$

such that:

$$
\forall k < K,\quad \mathbf{D}(Q_k,Q_{k+1}) \preceq \mathbf{C}_k
$$

and whose terminal state satisfies:

$$
\boxed{\mathrm{Result}(Q_K)=F(N)}
$$

The physical incompatibility of a monolithic execution does not, by itself, constitute a proof of mathematical impossibility of the overall responsibility.

## 04. Proof by Computational Invariants

**04.1. Initial State**

Let:

$$
Q_0 = (I,0,\sigma_0)
$$

The initial frontier satisfies:

$$
s_0=0
$$

The initial state preserves the original identity and contains the mathematical conditions required to initiate the responsibility.

**04.2. Inductive Hypothesis**

Assume that after $k$ transitions there exists a sufficient conservative state $Q_k$, such that:

$$
0 \leq s_k \leq N
$$

and:

$$
I_k=I_0
$$

The state preserves the information required to continue from the consolidated frontier.

**04.3. Compatible Transition**

The administrative authority selects a magnitude $n_k$ and an authorized variant $v_k$, such that:

$$
1 \leq n_k \leq N-s_k
$$

$$
v_k \in \mathcal{V}
$$

$$
\mathbf{D}(Q_k,n_k,v_k) \preceq \mathbf{C}_k
$$

The mathematical authority executes:

$$
Q_{k+1}=T_{v_k}(Q_k,n_k)
$$

According to the conservation contract:

$$
s_{k+1}=s_k+n_k
$$

$$
I_{k+1}=I_k
$$

The resulting state preserves the mathematical conditions required for continuity.

By induction, all validly consolidated states preserve the identity and mathematical sufficiency of the responsibility.

**04.4. Termination**

The remaining magnitude is defined as:

$$
L_k=N-s_k
$$

Since each effective transition processes at least one unit:

$$
L_{k+1}=L_k-n_k
$$

Therefore:

$$
0 \leq L_{k+1}<L_k
$$

The remaining magnitude constitutes a strictly decreasing sequence of nonnegative integers.

Under the hypothesis that a compatible transition exists and effectively terminates at every nonterminal state, the sequence necessarily reaches:

$$
L_K=0
$$

Consequently:

$$
s_K=N
$$

The number of effective transitions satisfies:

$$
K \leq N
$$

By inductive conservation and satisfaction of the terminal conditions:

$$
\boxed{\mathrm{Result}(Q_K)=F(N)}
$$

Conservative cumulative termination is therefore established under the stated hypotheses.

## 05. Administrative Corollaries and T-ACIC Integration

The foundation of T-CCAC enables the organization of the administrative capabilities integrated through T-ACIC.

**T-ACIC-01 — Responsibility Invariance**

The identity, purpose, and mathematical conditions of a responsibility remain invariant during changes in executor, infrastructure, segmentation, and authorized execution variant.

**T-ACIC-02 — Adaptive Segmentation**

The set of admissible transitions is defined as:

$$
\mathcal{A}_k = \lbrace (n,v) \mid 1 \leq n \leq N-s_k \land v \in \mathcal{V} \land \mathbf{D}(Q_k,n,v) \preceq \mathbf{C}_k \rbrace
$$

When the administrative objective consists in maximizing immediate progress:

$$
\boxed{n_k=\max_{(n,v)\in\mathcal{A}_k}n}
$$

If the set of admissible transitions is empty, no positive authorized transition exists under the evaluated conditions.

Segment magnitude is derived from the available physical and mathematical relationships rather than from an arbitrarily imposed constant.

**T-ACIC-03 — Cumulative Conservation**

Each consolidated transition incorporates the mathematically valid progress of the preceding stages.

$$
Q_{k+1}=T_{v_k}(Q_k,n_k)
$$

Cumulative coverage satisfies:

$$
\boxed{s_K=\sum_{k=0}^{K-1}n_k}
$$

The accumulation of administrative magnitudes constitutes progress only when it corresponds to mathematical coverage that has effectively been processed.

**T-ACIC-04 — Conservative Freezing**

Let $\Phi$ be a persistence transformation and $\Psi$ a recovery transformation.

$$
Z_k=\Phi(Q_k)
$$

Freezing is conservative when:

$$
\boxed{\Psi(\Phi(Q_k))\equiv_{\mathcal{R}}Q_k}
$$

Equivalence is established with respect to the mathematical contract of the responsibility.

**T-ACIC-05 — Physical Resource Release and Recovery**

After consolidating a sufficient conservative state, resources whose continued retention is no longer necessary may be released.

Resource release constitutes a verifiable physical event rather than exclusively an administrative declaration.

$$
\Delta M=M_{\mathrm{before}}-M_{\mathrm{after}}
$$

Observation must distinguish process resident memory, system memory, shared memory, caches, and other retained resources.


### 05.10. The Universal Conservative Administrative Cycle

The administrative cycle operates exclusively on the responsibility contract, physical capacity observations, and state transitions. It is independent of whether the underlying operation is a square root, a prime search, a cryptographic transformation, or a geometric computation.

```text
                        +-----------------------------+
                        |   Current State Q_k         |
                        |   (I, s_k, sigma_k)         |
                        +--------------+--------------+
                                       |
                                       v
                        +-----------------------------+
                        | Pending L_k = N - s_k       |
                        +--------------+--------------+
                                       |
                         +-------------+-------------+
                         |                           |
                    L_k == 0                     L_k > 0
                         |                           |
                         v                           v
          +-----------------------------+  +-----------------------------+
          | Verify Result(Q_K) = F(N)   |  | Compute admissible set      |
          |     TERMINATION             |  | A_k = {(n,v) : D <= C_k}    |
          +-----------------------------+  +--------------+--------------+
                                                        |
                                         +--------------+--------------+
                                         |                             |
                                    A_k non-empty                 A_k empty
                                         |                             |
                                         v                             v
                          +-----------------------------+  +-----------------------------+
                          | Select (n_k, v_k)           |  | Conservative Suspension     |
                          | (e.g., maximize n)          |  | Z_k = Phi(Q_k)              |
                          +--------------+--------------+  | Release redundant resources |
                                         |                 | Wait / re-observe C(t)      |
                                         v                 +--------------+--------------+
                          +-----------------------------+                  |
                          | Execute transition          |                  |
                          | Q_{k+1} = T_{v_k}(Q_k, n_k) |                  |
                          +--------------+--------------+                  |
                                         |                                 |
                                         v                                 |
                          +-----------------------------+                  |
                          | Consolidate frontier        |                  |
                          | s_{k+1} = s_k + n_k         |                  |
                          | Preserve I and sigma_{k+1}  |                  |
                          +--------------+--------------+                  |
                                         |                                 |
                                         v                                 |
                          +-----------------------------+                  |
                          | Release non-required        |                  |
                          | physical resources          |                  |
                          +--------------+--------------+                  |
                                         |                                 |
                                         +---------------------------------+
                                         |
                                         v                               (Next cycle on Q_{k+1})

'''
                               
**T-ACIC-06 — Continuity Without Repetition of Consolidated Work**

Recovery of a valid frontier enables the responsibility to resume from its consolidated mathematical coverage.

$$
\boxed{s_{\mathrm{resumption}}=s_{\mathrm{consolidated}}}
$$

The architecture does not require repetition of mathematically consolidated coverage, except when the recovery contract requires auxiliary verification or reconstruction.

**T-ACIC-07 — Functional Reassignment**

A responsibility may be transferred between executors when both satisfy the authorized mathematical and administrative contract.

$$
E_i \longrightarrow Q_k \longrightarrow E_j
$$

The transfer preserves the identity, sufficient state, and consolidated frontier.

**T-ACIC-08 — Adaptation to Variable Constraints**

Physical capacity may vary between transitions:

$$
\mathbf{C}_{k+1}\neq\mathbf{C}_k
$$

The administrator must reevaluate admissibility according to the new physical conditions while preserving the original responsibility.

**T-ACIC-09 — Administrative Optimality**

Let $\mathcal{P}_f$ be the set of feasible conservative trajectories and $J$ a declared cost function.

When a minimizing trajectory exists:

$$
\boxed{\Pi^*\in\arg\min_{\Pi\in\mathcal{P}_f}J(\Pi)}
$$

Optimization may consider time, memory, storage, transfers, energy consumption, or other instrumental costs.

Maximization of immediate progress does not necessarily imply global optimality.

## 06. Dynamic Determination of Computational Capacity

For a pending responsibility of magnitude $N-s$, whose physical demand per resource admits an affine representation:

$$
D_j(n)=a_j+b_jn
$$

Where $a_j$ represents fixed demand and $b_j$ represents demand per unit, the following condition is established:

$$
a_j+b_jn \leq C_j
$$

For resources whose variable demand is positive:

$$
n \leq \frac{C_j-a_j}{b_j}
$$

Dynamic capacity is therefore expressed as:

$$
\boxed{C_d=\min\left(N-s,\ \min_{j:b_j>0}\left\lfloor\frac{C_j-a_j}{b_j}\right\rfloor\right)}
$$

Provided that:

$$
\forall j,\ C_j \geq a_j
$$

If any resource fails to satisfy its fixed demand, no positive transition is admissible under the model, and $C_d=0$ is established.

Resources with $b_j=0$ require only verification of their fixed demand. If all variable coefficients are zero and the fixed demands are compatible, dynamic capacity corresponds to the remaining magnitude.

This formulation constitutes the quantitative expression of dynamic administrative capacity for affine demands.

The number of segments, their distribution, and their magnitude may emerge from the observed physical conditions rather than necessarily constituting predetermined parameters.

### 06.1. Conceptual Linear Laboratory

For a responsibility of magnitude $N$ with fixed retained state $S$ and linear demand per unit $b$, the physical demand model reduces to:

$$
D(n) = S + b \cdot n
$$

Given granted memory $M$, the maximum admissible magnitude per stage is:

$$
\boxed{n_{\max} = \max\left(0,\ \left\lfloor \frac{M - S}{b} \right\rfloor\right)}
$$

And, provided $n_{\max} > 0$, the required number of stages is:

$$
\boxed{K = \left\lceil \frac{N}{n_{\max}} \right\rceil}
$$

**Conceptual Example:**

| Parameter | Value |
| :--- | :--- |
| Global responsibility ($N$) | 20 million units |
| Granted memory ($M$) | 8 GB |
| Retained state and auxiliaries ($S$) | 1 GB |
| Demand per million units ($b$) | 1 GB |
| Maximum magnitude per stage ($n_{\max}$) | 7 M |
| Derived stages ($K$) | 3 |
| Automatically obtained segmentation | 7 M + 7 M + 6 M = 20 M |
| Planned coverage | 100 % |
| Modeled maximum occupancy | 8 GB |

The number of segments is not an initial configuration parameter; it is a direct consequence of the physical relations:

$$
n_{\max} = \left\lfloor \frac{8 - 1}{1} \right\rfloor = 7 \text{ M}, \qquad K = \left\lceil \frac{20}{7} \right\rceil = 3
$$

## 07. Principle of Dynamic Administrative Scalability — PEAD

**07.1. Foundation**

Administrative scalability constitutes the property through which an architecture adapts the magnitude of admissible responsibilities to available physical capacities while preserving their mathematical identity and purpose.

The administrator does not establish a universal computational complexity or impose a maximum magnitude independent of the infrastructure.

Its admissibility frontier results from the relationship between the mathematically executable domain, the physical demand of authorized variants, and the available resources.

**07.2. General Scalability Frontier**

Let $\mathcal{B}_R$ be the domain of mathematically executable magnitudes of a family of responsibilities.

Let $\mathcal{V}_R(b)$ be the set of authorized variants for magnitude $b$.

The general administrative scalability frontier is defined as:

$$
\boxed{B_R(\mathbf{C})=\sup\left(\lbrace 0 \rbrace \cup \lbrace b\in\mathcal{B}_R:\exists v\in\mathcal{V}_R(b),\ \mathbf{D}_R(b,v)\preceq\mathbf{C}\rbrace\right)}
$$

This expression incorporates the existence of alternative variants, preventing the scalability of a responsibility from being reduced to a single physical implementation.

The value zero represents the absence of positive admissible magnitudes.

The frontier may be finite or unbounded depending on the domain and the demand model.

When capacity depends on time:

$$
\boxed{B_R(t)=B_R(\mathbf{C}(t))}
$$

This constitutes the general expression of the Principle of Dynamic Administrative Scalability.

## 08. Theorem of Administrative Scalability Monotonicity

**Statement.**

For a family of responsibilities, an executable domain, a set of authorized variants, and an invariant demand model, any componentwise increase in physical capacity produces an admissibility frontier equal to or greater than the preceding frontier.

$$
\boxed{\mathbf{C}_1\preceq\mathbf{C}_2\implies B_R(\mathbf{C}_1)\leq B_R(\mathbf{C}_2)}
$$

**Proof.**

The sets of admissible magnitudes are defined as:

$$
A_1=\lbrace b\in\mathcal{B}_R:\exists v\in\mathcal{V}_R(b),\ \mathbf{D}_R(b,v)\preceq\mathbf{C}_1\rbrace
$$

$$
A_2=\lbrace b\in\mathcal{B}_R:\exists v\in\mathcal{V}_R(b),\ \mathbf{D}_R(b,v)\preceq\mathbf{C}_2\rbrace
$$

By hypothesis:

$$
\mathbf{C}_1\preceq\mathbf{C}_2
$$

For every magnitude $b\in A_1$, there exists an authorized variant $v$ whose demand satisfies:

$$
\mathbf{D}_R(b,v)\preceq\mathbf{C}_1
$$

By transitivity of the physical compatibility relation:

$$
\mathbf{D}_R(b,v)\preceq\mathbf{C}_1\preceq\mathbf{C}_2
$$

Therefore:

$$
b\in A_2
$$

Since this property holds for every magnitude belonging to $A_1$, it follows that:

$$
A_1\subseteq A_2
$$

By monotonicity of the supremum with respect to set inclusion:

$$
\sup(\lbrace 0 \rbrace\cup A_1)\leq\sup(\lbrace 0 \rbrace\cup A_2)
$$

Consequently:

$$
\boxed{B_R(\mathbf{C}_1)\leq B_R(\mathbf{C}_2)}
$$

Monotonicity of the administrative frontier with respect to physical capacity is therefore established under an invariant executable domain, set of authorized variants, and demand model.

An increase in physical capacity cannot reduce the set of administratively admissible magnitudes while the mathematical conditions and demand model of the responsibility remain invariant.

**Q.E.D.**

## 09. Scalability Through Expansion of Authorized Variants

Administrative scalability does not depend exclusively on an increase in physical resources.

It may also result from expansion of the set of mathematically authorized execution variants.

Let two sets of variants satisfy:

$$
\mathcal{V}_1\subseteq\mathcal{V}_2
$$

Keeping physical capacity constant:

$$
\boxed{B_R(\mathbf{C},\mathcal{V}_1)\leq B_R(\mathbf{C},\mathcal{V}_2)}
$$

The proof follows from inclusion of the sets of admissible magnitudes.

Every variant available in $\mathcal{V}_1$ remains available in $\mathcal{V}_2$.

Therefore, expansion of authorized alternatives cannot reduce the theoretical admissibility frontier.

This property distinguishes physical resource expansion from functional expansion of execution alternatives.

Combining both results:

$$
\boxed{(\mathbf{C}_1\preceq\mathbf{C}_2\land\mathcal{V}_1\subseteq\mathcal{V}_2)\implies B_R(\mathbf{C}_1,\mathcal{V}_1)\leq B_R(\mathbf{C}_2,\mathcal{V}_2)}
$$

Administrative scalability may develop through greater physical resources, additional functional alternatives, or a combination of both properties.

## 10. General Law of Physical Scalability

When the physical demand of an execution variant admits a power-law representation:

$$
D_j(b)=a_j+k_jb^{\alpha_j}
$$

With:

$$
a_j\geq 0,\quad k_j>0,\quad\alpha_j>0
$$

The admissible magnitude with respect to resource $j$ satisfies:

$$
a_j+k_jb^{\alpha_j}\leq C_j
$$

Solving for the magnitude:

$$
\boxed{B_j(C_j)=\left(\frac{C_j-a_j}{k_j}\right)^{1/\alpha_j}}
$$

For $C_j\geq a_j$.

In a discrete domain, the frontier is adjusted to the greatest authorized magnitude that does not exceed the resulting value.

When multiple resources are involved:

$$
\boxed{B_R(\mathbf{C})=\min_j\left(\frac{C_j-a_j}{k_j}\right)^{1/\alpha_j}}
$$

This expression corresponds to a variant with positive power-law demands, a continuous domain, and compatible fixed demands.

The resource producing the smallest value determines the dominant physical frontier.

The architecture does not impose a universal scalability exponent. Each resource and each responsibility may exhibit different physical behavior.

## 11. Administrative Elasticity Coefficient

The administrative elasticity coefficient is defined as a dimensionless measure of the relative variation of the admissibility frontier with respect to the relative variation of a physical resource.

$$
\boxed{E_R=\frac{\ln(B_2/B_1)}{\ln(C_2/C_1)}}
$$

For positive capacities and frontiers, with $C_1\neq C_2$, while all other relevant conditions remain constant.

| Coefficient | Interpretation |
| :--- | :--- |
| $E_R=0$ | No expansion of the frontier |
| $0<E_R<1$ | Subproportional scalability |
| $E_R=1$ | Proportional scalability |
| $E_R>1$ | Superproportional scalability |

For a power-law model without fixed demand:

$$
D_R(b)=k_Rb^{\alpha_R}
$$

It follows that:

$$
B_R(C)=\left(\frac{C}{k_R}\right)^{1/\alpha_R}
$$

Therefore:

$$
\boxed{E_R=\frac{1}{\alpha_R}}
$$

This relationship formally connects the physical nature of demand with the elasticity of the admissible magnitude.

A negative coefficient observed under an increase in capacity would indicate that a condition of the model has changed, that experimental variability exists, or that the comparison does not satisfy the monotonicity hypotheses.

## 12. Cumulative Scalability Through Continuity

Simultaneous scalability and cumulative scalability constitute distinct properties.

The former determines the magnitude that can be materialized during a transition.

The latter determines the overall magnitude that can be completed through a conservative trajectory.

For a responsibility of magnitude $N$:

$$
s_{k+1}=s_k+\Delta_k
$$

Subject to:

$$
0<\Delta_k\leq C_d(Q_k,\mathbf{C}_k)
$$

The completeness condition is:

$$
\boxed{\sum_{k=0}^{K-1}\Delta_k=N}
$$

When dynamic capacity remains constant, all required partial magnitudes are executable, and maximum admissible progress is selected at each transition:

$$
K=\left\lceil\frac{N}{C_d}\right\rceil
$$

For variable capacities, the number of transitions emerges from the administrative trajectory.

The set of feasible conservative trajectories is defined as:

$$
\mathcal{P}_f(R,\mathbf{C})
$$

The overall responsibility is administratively realizable when:

$$
\boxed{\exists\Pi\in\mathcal{P}_f(R,\mathbf{C}):\mathrm{Result}(\Pi)=F(N)}
$$

This property enables an overall responsibility to exceed the magnitude that can be materialized simultaneously, provided that a valid conservative decomposition exists.

It does not establish that every mathematical responsibility is arbitrarily segmentable.

## 13. Principle of Physical Independence of Responsibility

The mathematical identity of a responsibility does not necessarily depend on the infrastructure used to materialize it.

Let two physical infrastructures, $H_1$ and $H_2$, be capable of completing the same responsibility through authorized trajectories.

If both satisfy the conditions of conservation and completion:

$$
\boxed{\mathrm{Result}_{H_1}(R)=\mathrm{Result}_{H_2}(R)}
$$

For deterministic responsibilities with a unique result.

For responsibilities admitting multiple valid results, both executions must satisfy the same validity contract.

Physical differences may modify the duration, distribution, segmentation, consumption, and organization of execution, but they do not authorize arbitrary modification of its mathematical purpose.

## 14. Empirical Determination of Demand

When physical demand does not have a certified analytical expression, it may be estimated through experimental observations.

Let a collection of observations be:

$$
\mathcal{O}_R=\lbrace(b_i,D_i)\rbrace_{i=1}^{q}
$$

An empirical model is defined as:

$$
\widehat{D}_R(b)=\mathcal{M}_R(b\mid\mathcal{O}_R)
$$

The model may be updated as new observations are incorporated:

$$
\mathcal{O}_R^{(q+1)}=\mathcal{O}_R^{(q)}\cup\lbrace(b_{q+1},D_{q+1})\rbrace
$$

The projected administrative frontier is:

$$
\boxed{\widehat{B}_R(\mathbf{C})=\sup\left(\lbrace 0 \rbrace\cup\lbrace b:\widehat{\mathbf{D}}_R(b)\preceq\mathbf{C}\rbrace\right)}
$$

For a linear projection based on a previous observation:

$$
\widehat{D}_R(b_{i+1})=D_R(b_i)\frac{b_{i+1}}{b_i}
$$

This relationship constitutes an updatable empirical hypothesis rather than a universal constant.

The relative prediction error may be evaluated through:

$$
\varepsilon_i=\frac{D_{\mathrm{observed},i}-\widehat{D}_i}{\widehat{D}_i}
$$

The administrator may use these results to evaluate and refine its demand models while preserving the distinction between observation, estimation, and certification.

## 15. Experimental Evidence

The administrative architecture has been experimentally evaluated through Experiment Implementation, using arbitrary-precision mathematical responsibilities with different physical demand profiles.

The experimental modes comprise `root`, `hugeexp`, `fermat`, and `dense`.

These modes enable evaluation of responsibilities predominantly constrained by memory, processing, and combinations of physical resources.

The experimental infrastructure consists of a general-purpose virtualized environment provided through GitHub Actions, with approximately 16 GiB of nominal RAM, four logical processors, and 3 GiB of swap space.

The results were obtained without dedicated supercomputing infrastructure, specialized computational clusters, or high-memory servers.

**15.1. Preservation of the Mathematical Engines**

Direct and administered executions exhibit matching recorded hashes for the following components:

* `modules/auditor/arithmetic.hpp`
* `modules/auditor/arithmetic.cpp`
* `modules/auditor/mathematics.hpp`

This correspondence establishes that the three identified mathematical components remained invariant across the compared execution modes.

**15.2. Experimental Comparison**

| Magnitude in Bits | Direct Execution | Administered Execution |
| :--- | :--- | :--- |
| 1 billion | 22.15 s | 14.07 s |
| 2 billion | 47.35 s | 30.68 s |
| 5 billion | 123.48 s | 82.69 s |
| 10 billion | 262.48 s | 177.47 s |
| 15 billion | 409.29 s | 282.01 s |
| 20 billion | 622.74 s | 458.08 s |
| 50 billion | Interruption, exit code 143 | Preventive suspension |

Administered execution times correspond to sums of stages recorded across different experimental runs. Direct execution times correspond to the duration of complete processes.

The observed temporal difference constitutes preliminary comparative evidence, whose causal attribution requires controlling infrastructure differences and comprehensively accounting for administrative costs.

**15.3. Preservation of Operational Continuity**

Direct execution of the 50-billion-bit `root` responsibility terminated abruptly during mathematical construction, with exit code 143.

Administered execution evaluated a projected demand of approximately 39.82 GB against an available physical capacity of approximately 15.73 GB.

The responsibility was suspended before its materialization began.

Subsequently, the experiment continued executing other mathematical responsibilities.

This result establishes an observable functional distinction between direct execution and administered execution:

**The interruption or inadmissibility of an individual responsibility does not necessarily constitute a global interruption of the computational system.**

The exact physical cause of the direct execution termination was not conclusively recorded.

**15.4. Memory Conservation and Resource Release**

For the 20-billion-bit `root` responsibility, the following resident memory occupancies were recorded at the end of the corresponding stages:

| Stage | Direct Execution | Administered Execution |
| :--- | :--- | :--- |
| Construction | 2,520.55 MB | 21.07 MB |
| Square Root | 3,797.29 MB | 44.72 MB |
| Lower-Bound Verification | 3,757.56 MB | 24.04 MB |
| Upper-Bound Verification | 3,787.14 MB | 23.96 MB |

These observations represent process resident memory under different execution organizations.

The reduction in resident memory between stages constitutes evidence of resource reorganization and release associated with the processes, without implying an equivalent reduction in maximum memory peaks or total physical system memory.

## 16. Scalability Projection Toward Higher-Capacity Infrastructures

During the administered construction of the 20-billion-bit `root` responsibility, a peak resident memory consumption of the following magnitude was observed:

$$
M_{\mathrm{observed}}=15928184832\ \mathrm{bytes}
$$

The corresponding mathematical magnitude was:

$$
b_{\mathrm{observed}}=20000000000\ \mathrm{bits}
$$

The empirical coefficient is obtained as:

$$
k_{\mathrm{root}}=\frac{M_{\mathrm{observed}}}{b_{\mathrm{observed}}}
$$

$$
\boxed{k_{\mathrm{root}}\approx0.79640924\ \mathrm{bytes/bit}}
$$

Under a provisional hypothesis of linear proportionality:

$$
\widehat{D}_{\mathrm{root}}(b)\approx0.79640924\,b
$$

The projected frontier is:

$$
\boxed{\widehat{B}_{\mathrm{root}}(C)\approx\frac{C}{0.79640924}}
$$

Considering memory effectively available to the operation:

| Available RAM | Projected Mathematical Magnitude |
| :--- | :--- |
| 16 GiB | 21.571 billion bits |
| 32 GiB | 43.143 billion bits |
| 64 GiB | 86.285 billion bits |
| 128 GiB | 172.570 billion bits |
| 256 GiB | 345.141 billion bits |
| 512 GiB | 690.281 billion bits |
| 1 TiB | 1.381 trillion bits |
| 2 TiB | 2.761 trillion bits |

These magnitudes represent empirical extrapolations of the construction stage rather than experimentally certified overall computational capacities.

Validation of the complete responsibility requires evaluation of the demands of all its transitions, including storage, consolidation, recovery, and processing.

The observed coefficient belongs to the experimental behavior of a particular implementation. It does not constitute an intrinsic constant of the administrator or a universal restriction on mathematical responsibility.

## 17. Administrative Security Declaration

**SECURITY — T-CCAC / T-ACIC / PEAD**

The administrator preserves the identity, purpose, overall magnitude, and validity conditions of every computational responsibility.

It does not arbitrarily alter authorized mathematical relationships or fabricate results to satisfy physical constraints.

Allocation, segmentation, execution, freezing, consolidation, resource release, recovery, and resumption must be determined through verifiable relationships between physical capacity, instrumental demand, and sufficient conservative states.

No responsibility may be declared complete while mathematical coverage remains pending or its terminal conditions remain unsatisfied.

No physical estimate may be presented as a certified bound without the corresponding justification.

No resource may be declared recovered without evidence of its release.

No state required for continuity may be discarded without preserving a conservatively sufficient representation.

The absence of a compatible transition produces administrative suspension rather than falsification of the result or arbitrary reduction of the responsibility.

Suspension of an individual responsibility must not prevent evaluation of other independent responsibilities when compatible resources and conditions exist for their execution.

## 18. Integration of Existing Foundations

T-CCAC, T-ACIC, and PEAD do not replace the mathematical and administrative foundations previously established within SPARTACO.

Their integration organizes the properties of identity, allocation, compatibility, optimization, admission, conservation, and continuity within a common administrative structure.

| Foundation | Architectural Function |
| :--- | :--- |
| T-IRF | Independence of identity from physical realization |
| T-AFA | Functional selection of the executor |
| T-MAC | Expansion of compatible alternatives |
| T-EX | Administrative exclusivity |
| T-COT | Resource compatibility |
| T-OPT | Trajectory optimization |
| T-PRES | Planning integrity |
| TCRC-A | Admission, accounting, and resource release |
| T-ICF | Continuity under finite capacity |
| T-CAS | Cumulative conservation |
| T-CCAC | Dynamic and cumulative computational capacity |
| T-ACIC | Adaptive integration of the administrative cycle |
| PEAD | Multidimensional administrative scalability |

## 19. Unified Formulation

The administrative architecture is characterized by four fundamental relationships.

**Physical Admissibility:**

$$
\boxed{\mathbf{D}(Q_k,n_k,v_k)\preceq\mathbf{C}_k}
$$

**Administrative Scalability:**

$$
\boxed{B_R(\mathbf{C})=\sup\left(\lbrace 0 \rbrace\cup\lbrace b\in\mathcal{B}_R:\exists v\in\mathcal{V}_R(b),\ \mathbf{D}_R(b,v)\preceq\mathbf{C}\rbrace\right)}
$$

**Cumulative Conservation:**

$$
\boxed{Q_{k+1}=T_{v_k}(Q_k,n_k)}
$$

**Mathematical Completeness:**

$$
\boxed{\sum_{k=0}^{K-1}n_k=N\quad\land\quad\mathrm{Result}(Q_K)=F(N)}
$$

These relationships establish the formal connection between physical capacity, administrative admissibility, mathematical conservation, and computational completion.

## 20. Scientific Scope and Conclusion

The Theorem of Conservative Cumulative Computational Capacity establishes that the simultaneous physical capacity of a system does not necessarily constitute the overall frontier of a conservatively segmentable computational responsibility.

The Principle of Dynamic Administrative Scalability establishes that the admissibility frontier can be derived from the relationships between physical capacity, instrumental demand, and mathematically authorized execution variants.

Monotonicity of this frontier is established through inclusion of admissible sets.

Cumulative termination is established under the hypotheses of existence, conservation, effective progress, and completion of compatible transitions.

The experimental evidence obtained through Experiment Implementation records capabilities of admission, execution, consolidation, recovery, resource release, and preventive suspension across mathematical responsibilities of extreme magnitude, using conventional infrastructure with approximately 16 GiB of nominal RAM.

Preservation of operational continuity in the presence of an inadmissible responsibility constitutes one of the most significant functional results of the architecture.

Scalability toward higher-capacity infrastructures is formalized through general mathematical models and empirical projections that are subject to experimental validation.

The architecture does not seek to eliminate the physical constraints of computation. It establishes a mechanism for administering those constraints without arbitrarily altering the mathematical responsibility that must be materialized.

**Physical capacity determines the conditions of execution. Mathematical authority determines the responsibility. Administrative authority determines the conservative organization of its materialization.**

---

**Author:** Ilver Villasmil.

**Research:** SPARTACO — Computational Administrative Architecture.

**Experimental Validation:** Experiment Implementation.

**Year:** 2026.
