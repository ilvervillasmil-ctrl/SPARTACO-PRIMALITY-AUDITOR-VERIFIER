// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ▓ AARC — ADMINISTRADOR ADAPTATIVO DE RESPONSABILIDADES COMPUTACIONALES
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// RESOURCE: AARC | Core component | File: administrador_responsabilidades.rs
// Titular PI del ecosistema: Ilver Villasmil
// Dominio: infraestructura computacional transversal.
// Responsabilidad: optimizacion adaptativa de la ejecucion fisica.
// Autoridad: seleccion de asignaciones fisicas factibles.
// Alcance: ecosistema SPARTACO.
// SEGURIDAD = {
//   "id": "AARC", "nombre": "AARC", "visibilidad": "INTERNO",
//   "hace": "Seleccion de planes fisicos por capacidades y coste observado",
//   "persistencia": "Ninguna en este recurso", "usado_por": [],
//   "capacidades_recurso": ["optimizar", "paralelismo_observado"],
//   "capacidades_internas": ["buscar"]
// }
// Contrato: no ejecuta motores, no concede cuotas, no altera resultados.
// TCRC conserva admision y reserva. Engine conserva autoridad contractual.
// Estado: candidato independiente; no registrado ni compilado.
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// T-IRF (Invariancia nominal): cambiar etiquetas no cambia factibilidad ni coste.
// T-AFA (Asignacion funcional): una variante por responsabilidad, compatible.
// T-MAC (Monotonia): agregar variantes sin quitar las previas no aumenta el minimo.
// T-EX (Exclusividad): cada responsabilidad aparece una vez en el plan.
// T-COT (Cotas): suma de demandas declaradas <= capacidad por recurso.
// T-OPT (Optimo finito): enumeracion completa de planes factibles; coste aditivo.
// T-PRES (Presupuesto): corte de busqueda explicito; nunca afirma optimo sin cierre.
// Modelo v0: reservas simultaneas conservadoras, costes aditivos no negativos.
// No modela precedencias, transferencias ni makespan; no es un ejecutor.
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓

// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// PART 1 — IDENTIDAD Y REPRESENTACION DE OBJETOS FISICOS
// Define la identidad del recurso AARC y el modelo abierto de componentes
// fisicos mediante identificadores, denominaciones, capacidades y recursos
// disponibles, sin dependencia de una tecnologia determinada.
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
use std::collections::{BTreeMap, BTreeSet};
pub const ID_RECURSO: &str = "AARC";
/// Identificadores abiertos, sin enum de tecnologias. Unidad incluida en la clave.
pub type Cantidades = BTreeMap<String, u64>;
#[derive(Clone, Debug)]
pub struct ObjetoFisico {
    pub identidad: String,
    pub denominacion: String,
    pub capacidades: BTreeSet<String>,
    pub disponible: Cantidades,
}

// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// PART 2 — VARIANTES DE EJECUCION Y COSTE COMPUTACIONAL
// Representa las alternativas de ejecucion de una responsabilidad,
// identificando el objeto fisico, las capacidades requeridas, la demanda
// de recursos y el coste computacional declarado por el proveedor.
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
#[derive(Clone, Debug)]
pub struct Variante {
    pub identidad: String,
    pub objeto: String,
    pub requiere: BTreeSet<String>,
    pub demanda: Cantidades,
    /// Coste escalar medido/normalizado por el proveedor, misma unidad por consulta.
    pub coste: u64,
}

// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// PART 3 — RESPONSABILIDADES, PLANES Y PARALELISMO OBSERVADO
// Define las responsabilidades computacionales, sus variantes autorizadas,
// los planes de asignacion y los estados de resolucion del optimizador.
// Consulta el paralelismo disponible informado por el sistema operativo,
// sin intervenir en la admision ni en la reserva de recursos de TCRC.
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
#[derive(Clone, Debug)]
pub struct Responsabilidad { pub identidad: String, pub variantes: Vec<Variante> }
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Plan { pub asignaciones: Vec<(String,String,String)>, pub coste: u128 }
#[derive(Clone, Debug, PartialEq, Eq)]
pub enum Resultado { Optimo(Plan), SinPlan, PresupuestoAgotado(Option<Plan>) }
/// Observacion del SO; no equivale a una reserva TCRC ni a inventario fisico.
pub fn paralelismo_observado() -> Option<usize> {
    std::thread::available_parallelism().ok().map(|n| n.get())
}
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
/// T-AFA / T-EX / T-COT / T-OPT / T-PRES.
/// Las variantes son implementaciones autorizadas por el motor, no codigo inferido.
/// El presupuesto limita nodos visitados, no tiempo. Pila explícita; sin profundidad fija.
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
pub fn optimizar(objetos: &[ObjetoFisico], tareas: &[Responsabilidad], presupuesto: u64)
    -> Result<Resultado, &'static str> {
    let mut restante = presupuesto;
    explorar(objetos, tareas, &mut restante, |p| p.coste, true)
}

/// Presupuesto compartido; objetivo estable, minimizado sobre hojas factibles.
fn explorar<F: FnMut(&Plan) -> u128>(objetos: &[ObjetoFisico], tareas: &[Responsabilidad],
    restante: &mut u64, mut objetivo: F, poda_coste: bool) -> Result<Resultado, &'static str> {
    let mut recursos = BTreeMap::new();
    for o in objetos {
        if o.identidad.is_empty() || recursos.insert(o.identidad.clone(), o).is_some() {
            return Err("identidad de objeto invalida o duplicada");
        }
    }
    let mut ids = BTreeSet::new();
    for t in tareas {
        if t.identidad.is_empty() || !ids.insert(&t.identidad) { return Err("responsabilidad duplicada o vacia"); }
        let mut vs = BTreeSet::new();
        for v in &t.variantes {
            if v.identidad.is_empty() || !vs.insert(&v.identidad) || !recursos.contains_key(&v.objeto) {
                return Err("variante invalida");
            }
        }
    }
    let mut s = Busqueda { recursos, tareas, uso: BTreeMap::new(), ruta: Vec::new(), mejor: None, cortado: false };
    s.buscar(restante, &mut objetivo, poda_coste)?;
    Ok(if s.cortado { Resultado::PresupuestoAgotado(s.mejor) } else { match s.mejor { Some(p) => Resultado::Optimo(p), None => Resultado::SinPlan } })
}

// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// PART 4 — OPTIMIZACION Y VALIDACION DE ASIGNACIONES
// T-AFA / T-EX / T-COT / T-OPT / T-PRES.
// Valida la identidad de los objetos, responsabilidades y variantes.
// Inicializa la busqueda de asignaciones factibles bajo restricciones
// de capacidad, exclusividad, coste y presupuesto computacional.
// Distingue entre optimo alcanzado, inexistencia de un plan factible
// y agotamiento del presupuesto de busqueda.
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
struct Busqueda<'a> {
    recursos: BTreeMap<String, &'a ObjetoFisico>, tareas: &'a [Responsabilidad],
    uso: BTreeMap<(String,String),u64>, ruta: Vec<(String,String,String)>,
    mejor: Option<Plan>, cortado: bool,
}

// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// PART 5 — MOTOR INTERNO DE BUSQUEDA Y ESPECIALIZACION FUNCIONAL
// T-IRF / T-AFA / T-MAC / T-EX / T-COT / T-OPT / T-PRES.
// Explora las asignaciones mediante pila explícita con poda autorizada.
// Evalua la compatibilidad funcional, controla las demandas acumuladas
// y descarta las alternativas incompatibles o de coste no competitivo.
// Conserva el mejor plan encontrado y restaura el estado de cada rama,
// sin imponer una distribucion fisica ni una especializacion predefinida.
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
impl Busqueda<'_> {
    fn buscar<F: FnMut(&Plan) -> u128>(&mut self, restante: &mut u64,
        objetivo: &mut F, poda_coste: bool) -> Result<(), &'static str> {
        // Each frame owns only its cursor and undo log / cursor y restauración.
        struct Marco { siguiente: usize, coste: u128, cambios: Vec<((String,String),u64)>, entrada: bool }
        let orden: Vec<Vec<usize>> = self.tareas.iter().map(|t| {
            let mut ids: Vec<_> = (0..t.variantes.len()).collect();
            ids.sort_by(|&a,&b| (t.variantes[a].coste,&t.variantes[a].identidad).cmp(&(t.variantes[b].coste,&t.variantes[b].identidad)));
            ids
        }).collect();
        let mut pila = vec![Marco { siguiente: 0, coste: 0, cambios: Vec::new(), entrada: true }];
        let mut mejor_score = None;
        while !pila.is_empty() {
            let i = pila.len()-1;
            let m = &mut pila[i];
            let mut cerrar = false;
            if m.entrada {
                if *restante == 0 { self.cortado = true; break; }
                *restante -= 1;
                m.entrada = false;
                if poda_coste && mejor_score.is_some_and(|v| m.coste >= v) { cerrar = true; }
                else if i == self.tareas.len() {
                    let p = Plan { asignaciones: self.ruta.clone(), coste: m.coste };
                    let score = objetivo(&p);
                    if mejor_score.map_or(true, |v| score < v) { mejor_score = Some(score); self.mejor = Some(p); }
                    cerrar = true;
                }
            }
            if cerrar || m.siguiente == orden[i].len() {
                let m = pila.pop().unwrap();
                if i != 0 { self.ruta.pop(); }
                for (k,a) in m.cambios { if a == 0 { self.uso.remove(&k); } else { self.uso.insert(k,a); } }
                continue;
            }
            let t = &self.tareas[i];
            let v = &t.variantes[orden[i][m.siguiente]];
            m.siguiente += 1;
            let o = self.recursos[&v.objeto];
            if !v.requiere.is_subset(&o.capacidades) { continue; }
            let mut cambios = Vec::new();
            let mut cabe = true;
            for (k,d) in &v.demanda {
                let clave = (v.objeto.clone(),k.clone());
                let antes = self.uso.get(&clave).copied().unwrap_or(0);
                match (antes.checked_add(*d),o.disponible.get(k)) {
                    (Some(n),Some(&lim)) if n <= lim => cambios.push((clave,antes,n)),
                    _ => { cabe = false; break; }
                }
            }
            if !cabe { continue; }
            let coste = m.coste.checked_add(u128::from(v.coste)).ok_or("overflow coste")?;
            let mut undo = Vec::new();
            for (k,a,n) in cambios { self.uso.insert(k.clone(),n); undo.push((k,a)); }
            self.ruta.push((t.identidad.clone(),v.objeto.clone(),v.identidad.clone()));
            pila.push(Marco { siguiente: 0, coste, cambios: undo, entrada: true });
        }
        Ok(())
    }
}

// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// PART 6 — PRUEBAS UNITARIAS DE INVARIANTES COMPUTACIONALES
// Comprueba la invariancia nominal, la ampliacion de capacidades,
// la seleccion de asignaciones de coste minimo y el tratamiento
// del agotamiento del presupuesto de busqueda.
// Evalua los limites de capacidad, las demandas desconocidas
// y la resolucion de responsabilidades vacias.
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓

#[cfg(test)]
mod pruebas {
    use super::*;
    fn objeto(id: &str, n: u64) -> ObjetoFisico { ObjetoFisico { identidad:id.into(), denominacion:"actual".into(), capacidades:BTreeSet::from(["op".into()]), disponible:BTreeMap::from([("cuota".into(),n)]) } }
    fn variante(id:&str,c:u64) -> Variante { Variante { identidad:id.into(), objeto:id.into(), requiere:BTreeSet::from(["op".into()]), demanda:BTreeMap::from([("cuota".into(),1)]), coste:c } }
    #[test] fn invariancia_y_ampliacion() {
        let mut os=vec![objeto("a",1),objeto("b",1)];
        let mut ts=vec![Responsabilidad{identidad:"A".into(),variantes:vec![variante("a",2),variante("b",8)]},Responsabilidad{identidad:"B".into(),variantes:vec![variante("a",9),variante("b",3)]}];
        let p=optimizar(&os,&ts,100).unwrap();
        assert!(matches!(&p,Resultado::Optimo(x) if x.coste==5));
        os[0].denominacion="futuro".into(); assert_eq!(p,optimizar(&os,&ts,100).unwrap());
        os.push(objeto("c",2)); for t in &mut ts {t.variantes.push(variante("c",1));}
        assert!(matches!(optimizar(&os,&ts,100).unwrap(),Resultado::Optimo(x) if x.coste==2));
        assert_eq!(optimizar(&os,&ts,0).unwrap(),Resultado::PresupuestoAgotado(None));
        assert_eq!(optimizar(&os[..1],&[],100).unwrap(),Resultado::Optimo(Plan{asignaciones:vec![],coste:0}));
    }
    #[test] fn capacidad_y_desconocido() {
        let os=vec![objeto("a",1)];
        let mut ts=vec![Responsabilidad{identidad:"A".into(),variantes:vec![variante("a",1)]},Responsabilidad{identidad:"B".into(),variantes:vec![variante("a",1)]}];
        assert_eq!(optimizar(&os,&ts,100).unwrap(),Resultado::SinPlan);
        ts.pop(); ts[0].variantes[0].demanda.insert("desconocido".into(),1);
        assert_eq!(optimizar(&os,&ts,100).unwrap(),Resultado::SinPlan);
    }
}

// ╔══════════════════════════════════════════════════════════════╗
// ║ PART 7 — T-ACIC / CONTINUOUS CONSERVATIVE ADMINISTRATION     ║
// ╚══════════════════════════════════════════════════════════════╝
// Titular PI del ecosistema: Ilver Villasmil.
// T-ACIC: if every reachable nonterminal state has a terminating,
// compatible conservative transition with positive progress, completion
// follows by well-founded descent of N - s. Mathematical validity is
// supplied by the authorized provider, not inferred by AARC.
// Si cada estado no terminal admite una transicion conservativa compatible
// que termina y avanza, N - s decrece estrictamente hasta cero.
// T-ACIC-01: I_k = I_0 (identity / identidad).
// T-ACIC-02: select authorized compatible segments / segmentacion adaptativa.
// T-ACIC-03: Q_next = T(Q, n) / conservacion acumulativa.
// T-ACIC-04: recover(freeze(Q)) equiv Q / congelacion conservativa.
// T-ACIC-05: release owned resources and observe / liberacion verificable.
// T-ACIC-06: resume committed frontier / continuidad sin reiteracion.
// T-ACIC-07: authorized compatible executor / reasignacion funcional.
// T-ACIC-08: fresh capacity per stage / adaptacion dinamica.
// T-ACIC-09: minimum declared cost over complete feasible trajectories;
// a local choice is not a global optimum / optimo global condicionado.
// SEGURIDAD = {
//   "id": "AARC-T-ACIC", "visibilidad": "INTERNO",
//   "hace": "Coordina continuidad mediante proveedores autorizados",
//   "persistencia": "Delegada a proveedor de estados durables",
//   "capacidades_recurso": ["administrar_continuo", "seleccionar_segmento"],
//   "autoridad": "No altera matematica ni concede cuotas; TCRC admite"
// }
// The original v0 contract remains unchanged. This extension coordinates
// cooperative providers; it does not implement their mathematics or OS grants.

/// Durable opaque state reference. The provider owns its format and validation.
/// Referencia opaca durable; el proveedor conserva su formato y validacion.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct EstadoContinuo {
    pub identidad: String,
    pub contrato: String,
    pub total: u128,
    pub frontera: u128,
    pub referencia: String,
    pub coste: u128,
}

/// Authorized transition; demand includes restore, work, commit and release.
/// Transicion autorizada; demanda incluye recuperacion, calculo y consolidacion.
#[derive(Clone, Debug)]
pub struct SegmentoContinuo {
    /// Total declared cost of the complete segment, not per unit.
    /// Coste total del segmento completo, en unidad comparable.
    pub variante: Variante,
    pub magnitud: u128,
}

/// Errors preserve the last committed state; no fabricated mathematical result.
#[derive(Clone, Debug, PartialEq, Eq)]
pub enum ResultadoContinuo {
    Completado(EstadoContinuo),
    Suspendido(EstadoContinuo),
    Interrumpido { estado: EstadoContinuo, causa: String },
}

/// Provider contract: observations are not grants. Admission must be atomic
/// against competing commitments. A permit is held through commit and cleanup.
/// Contrato cooperativo: la observacion no concede recursos; TCRC admite.
pub trait RecursosContinuos {
    type Permiso;
    fn observar(&mut self) -> Result<Vec<ObjetoFisico>, String>;
    fn admitir(&mut self, variante: &Variante) -> Result<Option<Self::Permiso>, String>;
    /// Release the actual permit. On failure return the outstanding obligation.
    /// Si falla, devuelve el permiso pendiente de liberacion.
    fn liberar(&mut self, permiso: Self::Permiso) -> Result<(), (Self::Permiso, String)>;
    /// Retain a grant when cleanup cannot be confirmed; provider owns recovery.
    fn retener(&mut self, permiso: Self::Permiso);
}

/// Mathematical provider. Candidate enumeration must be lazy and side-effect
/// free; it may use exact bounds to avoid enumerating every magnitude.
/// All candidates are authorized; AARC independently checks physical fit.
pub trait ContratoContinuidad {
    type Parcial;
    fn validar_estado(&self, estado: &EstadoContinuo) -> Result<(), String>;
    /// Recover a durable checkpoint without materializing the mathematical payload.
    /// Recupera los metadatos del estado durable.
    fn recuperar(&self, referencia: &str) -> Result<EstadoContinuo, String>;
    fn segmentos<'a>(&'a self, estado: &'a EstadoContinuo,
        objetos: &'a [ObjetoFisico]) -> Box<dyn Iterator<Item = Result<SegmentoContinuo, String>> + 'a>;
    /// Execute from durable state on the selected authorized executor.
    fn ejecutar(&mut self, estado: &EstadoContinuo, segmento: &SegmentoContinuo)
        -> Result<Self::Parcial, String>;
    /// Validate, consolidate and durably commit the next state atomically.
    /// On Err the previous committed state must remain recoverable.
    /// The provider must not report success before the commit is durable.
    /// The returned reference must recover exactly the proposed metadata,
    /// including cost, identity, contract, total and frontier. The previous
    /// checkpoint must remain recoverable until the caller accepts the new one.
    fn consolidar_y_congelar(&mut self, anterior: &EstadoContinuo,
        segmento: &SegmentoContinuo, parcial: Self::Parcial,
        siguiente: &EstadoContinuo) -> Result<String, String>;
    /// Release actual temporary resources, including on failed execution.
    fn liberar_temporales(&mut self) -> Result<(), String>;
}

/// T-ACIC-02 / T-AFA / T-COT: maximum immediate progress, then minimum
/// declared local cost. No claim of global trajectory optimality.
pub fn seleccionar_segmento<C: ContratoContinuidad>(contrato: &C,
    estado: &EstadoContinuo, objetos: &[ObjetoFisico])
    -> Result<Option<SegmentoContinuo>, String> {
    let pendiente = estado.total.checked_sub(estado.frontera)
        .ok_or("frontera fuera de dominio")?;
    let mut ids = BTreeSet::new();
    for o in objetos {
        if o.identidad.is_empty() || !ids.insert(&o.identidad) {
            return Err("objeto invalido o duplicado".into());
        }
    }
    let mut mejor: Option<SegmentoContinuo> = None;
    for candidato in contrato.segmentos(estado, objetos) {
        let s = candidato?;
        if s.magnitud == 0 || s.magnitud > pendiente || s.variante.identidad.is_empty() {
            return Err("segmento fuera del contrato".into());
        }
        let o = objetos.iter().find(|o| o.identidad == s.variante.objeto)
            .ok_or("ejecutor desconocido")?;
        if !s.variante.requiere.is_subset(&o.capacidades) ||
            !s.variante.demanda.iter().all(|(k,d)| o.disponible.get(k).is_some_and(|c| d <= c)) {
            continue;
        }
        if mejor.as_ref().map_or(true, |m| s.magnitud > m.magnitud ||
            (s.magnitud == m.magnitud &&
                (s.variante.coste, &s.variante.identidad, &s.variante.objeto) <
                (m.variante.coste, &m.variante.identidad, &m.variante.objeto))) {
            mejor = Some(s);
        }
    }
    Ok(mejor)
}

/// T-ACIC-01..08: execute, commit, release and reobserve. The caller supplies
/// the original or recovered state; no hardcoded identity or segment count.
/// Provider errors are explicit. A panic/process death requires external
/// recovery from the durable checkpoint; this function is not a crash supervisor.
pub fn administrar_continuo<C: ContratoContinuidad, R: RecursosContinuos>(
    contrato: &mut C, recursos: &mut R, mut estado: EstadoContinuo,
) -> ResultadoContinuo {
    macro_rules! intentar {
        ($e:expr) => { match $e { Ok(v) => v, Err(causa) =>
            return ResultadoContinuo::Interrumpido { estado, causa: causa.to_string() } } };
    }
    if estado.identidad.is_empty() || estado.contrato.is_empty() || estado.frontera > estado.total {
        return ResultadoContinuo::Interrumpido { estado, causa: "estado invalido".into() };
    }
    if estado.referencia.is_empty() {
        if estado.frontera != 0 || estado.coste != 0 {
            return ResultadoContinuo::Interrumpido { estado, causa: "estado sin referencia durable".into() };
        }
        intentar!(contrato.validar_estado(&estado));
    } else {
        estado = intentar!(recuperar_estado_continuo(contrato, &estado));
    }
    while estado.frontera < estado.total {
        let objetos = intentar!(recursos.observar());
        let segmento = match intentar!(seleccionar_segmento(contrato, &estado, &objetos)) {
            Some(s) => s, None => return ResultadoContinuo::Suspendido(estado),
        };
        let mut siguiente = estado.clone();
        siguiente.frontera = intentar!(estado.frontera.checked_add(segmento.magnitud).ok_or("overflow frontera"));
        siguiente.coste = intentar!(estado.coste.checked_add(u128::from(segmento.variante.coste)).ok_or("overflow coste"));
        let permiso = match intentar!(recursos.admitir(&segmento.variante)) {
            Some(p) => p, None => return ResultadoContinuo::Suspendido(estado),
        };
        let trabajo = contrato.ejecutar(&estado, &segmento).and_then(|parcial|
            contrato.consolidar_y_congelar(&estado, &segmento, parcial, &siguiente));
        // Validate durable metadata before publishing the new frontier.
        // El estado anterior permanece vigente si la recuperacion falla.
        let error_trabajo = match trabajo {
            Ok(referencia) => {
                siguiente.referencia = referencia;
                match recuperar_estado_continuo(contrato, &siguiente) {
                    Ok(validado) => { estado = validado; None },
                    Err(e) => Some(e),
                }
            },
            Err(e) => Some(e),
        };
        let limpieza = contrato.liberar_temporales();
        // Do not return a permit if the provider failed to release its resources.
        if let Err(e) = limpieza {
            recursos.retener(permiso);
            return ResultadoContinuo::Interrumpido { estado, causa: format!("limpieza fallida; permiso retenido: {e}") };
        }
        if let Err((permiso, causa)) = recursos.liberar(permiso) {
            recursos.retener(permiso);
            return ResultadoContinuo::Interrumpido { estado, causa: format!("liberacion fallida; permiso retenido: {causa}; trabajo: {error_trabajo:?}") };
        }
        if let Some(causa) = error_trabajo {
            return ResultadoContinuo::Interrumpido { estado, causa };
        }
    }
    ResultadoContinuo::Completado(estado)
}

/// T-ACIC-04/06/07: recover and validate the exact expected checkpoint.
/// Recuperacion explicita, sin sustituir identidad ni frontera.
pub fn recuperar_estado_continuo<C: ContratoContinuidad>(
    contrato: &C, esperado: &EstadoContinuo,
) -> Result<EstadoContinuo, String> {
    if esperado.referencia.is_empty() || esperado.identidad.is_empty()
        || esperado.contrato.is_empty() || esperado.frontera > esperado.total {
        return Err("referencia o estado invalido".into());
    }
    let recuperado = contrato.recuperar(&esperado.referencia)?;
    if &recuperado != esperado {
        return Err("metadatos recuperados incompatibles".into());
    }
    contrato.validar_estado(&recuperado)?;
    Ok(recuperado)
}

// ╔══════════════════════════════════════════════════════════════════════════╗
// ║ PART 8 — T-CCAC / TEOREMA DE CAPACIDAD COMPUTACIONAL ACUMULATIVA         ║
// ║                  CONSERVATIVA  (v1 — refinada R-01..R-12 + compl.)       ║
// ╚══════════════════════════════════════════════════════════════════════════╝
// Autor: Ilver Villasmil — SPARTACO, 2026.
//
// T-CCAC refina y generaliza la cuantificación de capacidades administrativas
// sin depender de un motor matemático, lenguaje de programación ni tecnología
// de representación particular.
//
// 15 fundamentos refinados:
//   T-CCAC-01 Independencia de la responsabilidad
//   T-CCAC-02 Cuantificación multidimensional universal
//   T-CCAC-03 Conservación de la demanda simultánea
//   T-CCAC-04 Partición adaptativa conservativa
//   T-CCAC-05 Conservación acumulativa generalizada
//   T-CCAC-06 Capacidad dinámica y estática
//   T-CCAC-07 Capacidad procesual y acumulativa
//   T-CCAC-08 Cuantificación de la representación
//   T-CCAC-09 Magnitud instrumental exacta
//   T-CCAC-10 Extensión de capacidad
//   T-CCAC-11 Optimización administrativa universal
//   T-CCAC-12 Refinación exacta de la búsqueda
//   T-CCAC-13 Conservación y congelación universal
//   T-CCAC-14 Reutilización y adaptación física
//   T-CCAC-15 Autoadministración conservativa
//
// Teorema fundamental: F(Ω) ≡_H Resultado(Q_K) con s_0 + Σ n_k = N.
// Demostración: L_k = N - s_k; 1 ≤ n_k ≤ L_k; L_{k+1} = L_k - n_k ∈ [0, L_k).
// Los naturales están bien fundados → L_K = 0 → s_K = N. ∎
//
// Refinaciones aplicadas en esta versión:
//   R-01 Eliminación de saturación aritmética injustificada (Option<u128>).
//   R-02 CotaCapacidad { Finita, SinCotaDeclarada } — ∞ ≠ u128::MAX.
//   R-03 cubre() valida magnitud positiva y cobertura exacta.
//   R-04 SegmentosIter perezoso — O(1) memoria.
//   R-05 bits_resultado exacto sin restricción artificial ni materialización.
//   R-06 busqueda_binaria sin desbordamiento en u128::MAX.
//   R-07 optimizar_magnitud_fija escala demandas antes de contabilizar.
//   R-08 optimizar_constante nunca declara óptimo tras corte (T-PRES).
//   R-09 observado ≠ garantizado; solo total() es cota superior.
//   R-10 liberacion_observada exige observación completa (no inventa).
//   R-11 tccac_completar preserva ResultadoContinuo íntegro.
//   R-12 Recurso gana campo composicion; componer_demandas().
//
// Este módulo NO sustituye a v0 ni a T-ACIC: los complementa.
// ═══════════════════════════════════════════════════════════════════════════

use std::ops::RangeInclusive;

// ───────────────────────────────────────────────────────────────────────────
// PART 8.1 — TIPOS FUNDAMENTALES
// ───────────────────────────────────────────────────────────────────────────

/// Mapa de cantidades en u128. T-CCAC usa u128 (no u64) porque las
/// magnitudes del ecosistema alcanzan 10^12 y los productos intermedios
/// pueden superar u64::MAX.
pub type CantidadesU128 = BTreeMap<String, u128>;

/// T-CCAC-02: naturaleza física declarada. Enum abierto documentalmente
/// (el contrato instrumental puede añadir semántica), cerrado en código
/// para esta versión.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Naturaleza {
    Reutilizable,
    Retenible,
    Consumible,
    Acumulativo,
    Tasa,
    Representacional,
}

/// R-12: composición efectiva. Determina cómo se combinan demandas de
/// varias responsabilidades sobre el mismo recurso. No se infiere de
/// `Naturaleza` cuando el contrato instrumental declara otra composición.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Composicion {
    /// Máximo individual: exige exclusividad temporal demostrada por el proveedor.
    MaximoSimultaneo,
    /// Suma de consumos (energía).
    Suma,
    /// Acumulación según contrato temporal (tiempo de ejecución).
    AcumulacionContractual,
    /// Compatibilidad por intervalo y tasa (comunicación).
    Tasa,
    /// Máximo de materialización: exige reutilización exclusiva demostrada.
    Materializacion,
}

impl Naturaleza {
    pub fn composicion_por_defecto(self) -> Composicion {
        match self {
            Naturaleza::Reutilizable | Naturaleza::Retenible => Composicion::Suma,
            Naturaleza::Consumible => Composicion::Suma,
            Naturaleza::Acumulativo => Composicion::AcumulacionContractual,
            Naturaleza::Tasa => Composicion::Tasa,
            Naturaleza::Representacional => Composicion::Suma,
        }
    }
}

/// R-12: recurso con composición efectiva explícita.
pub struct Recurso {
    pub identidad: String,
    pub unidad: String,
    pub naturaleza: Naturaleza,
    pub composicion: Composicion,
}

impl Recurso {
    pub fn con_naturaleza(
        identidad: impl Into<String>,
        unidad: impl Into<String>,
        naturaleza: Naturaleza,
    ) -> Self {
        Self {
            identidad: identidad.into(),
            unidad: unidad.into(),
            naturaleza,
            composicion: naturaleza.composicion_por_defecto(),
        }
    }

    pub fn con_composicion(
        identidad: impl Into<String>,
        unidad: impl Into<String>,
        naturaleza: Naturaleza,
        composicion: Composicion,
    ) -> Self {
        Self {
            identidad: identidad.into(),
            unidad: unidad.into(),
            naturaleza,
            composicion,
        }
    }
}

/// T-CCAC-03: composición temporal de la demanda.
/// D_j(t) = A_j(t) + S_j(t) + W_j(t) + J_j(t) + P_j(t).
/// R-01: `total()` devuelve Option<u128> — sin saturación.
/// R-09: `total()` es cota superior conservadora; `observado_max()` es
/// cota inferior observada. La admisión usa `total()`.
#[derive(Clone, Debug, Default)]
pub struct DemandaTemporal {
    pub auxiliares: u128,
    pub retenido: u128,
    pub trabajo: u128,
    pub consolidacion: u128,
    pub planificacion: u128,
}

impl DemandaTemporal {
    /// R-01: suma exacta con control de desbordamiento. None si excede u128.
    pub fn total(&self) -> Option<u128> {
        self.auxiliares
            .checked_add(self.retenido)?
            .checked_add(self.trabajo)?
            .checked_add(self.consolidacion)?
            .checked_add(self.planificacion)
    }

    /// R-09: máximo observado sobre muestras. NO es cota superior.
    /// Para admisión usar `total()`.
    pub fn observado_max<'a>(
        &self,
        otros: impl IntoIterator<Item = &'a DemandaTemporal>,
    ) -> Option<u128> {
        let mut max = self.total()?;
        for o in otros {
            let t = o.total()?;
            if t > max {
                max = t;
            }
        }
        Some(max)
    }
}

/// T-CCAC-06: demanda lineal por unidad. D_j(n) = fijo + por_unidad * n.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct DemandaLineal {
    pub fijo: u128,
    pub por_unidad: u128,
}

impl DemandaLineal {
    pub fn demanda(&self, n: u128) -> Option<u128> {
        self.por_unidad
            .checked_mul(n)
            .and_then(|p| p.checked_add(self.fijo))
    }
}

/// R-02: cota administrativa explícita. SinCotaDeclarada NO significa
/// infinito físico — significa "sin restricción administrativa declarada".
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum CotaCapacidad {
    Finita(u128),
    SinCotaDeclarada,
}

impl CotaCapacidad {
    pub fn finita(self) -> Option<u128> {
        match self {
            CotaCapacidad::Finita(v) => Some(v),
            CotaCapacidad::SinCotaDeclarada => None,
        }
    }

    pub fn min_cota(self, otra: CotaCapacidad) -> CotaCapacidad {
        match (self, otra) {
            (CotaCapacidad::SinCotaDeclarada, x) => x,
            (x, CotaCapacidad::SinCotaDeclarada) => x,
            (CotaCapacidad::Finita(a), CotaCapacidad::Finita(b)) => {
                CotaCapacidad::Finita(a.min(b))
            }
        }
    }
}

fn mcd(a: u128, b: u128) -> u128 {
    if b == 0 { a } else { mcd(b, a % b) }
}

/// T-CCAC-10: racional exacto. Campos privados — invariante d ≠ 0.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct Racional {
    numerador: u128,
    denominador: u128,
}

impl Racional {
    pub fn nuevo(numerador: u128, denominador: u128) -> Result<Self, &'static str> {
        if denominador == 0 {
            return Err("denominador cero");
        }
        Ok(Racional { numerador, denominador }.reducido())
    }

    pub fn numerador(self) -> u128 { self.numerador }
    pub fn denominador(self) -> u128 { self.denominador }

    fn reducido(self) -> Self {
        let g = mcd(self.numerador, self.denominador);
        Racional {
            numerador: self.numerador / g,
            denominador: self.denominador / g,
        }
    }

    /// Producto con cancelación cruzada: (a/b)·(c/d) = ((a/g₁)(c/g₂))/((b/g₂)(d/g₁))
    /// con g₁ = gcd(a,d), g₂ = gcd(c,b). Reduce magnitudes intermedias.
    pub fn multiplicar(self, otro: Self) -> Result<Self, &'static str> {
        let g1 = mcd(self.numerador, otro.denominador);
        let g2 = mcd(otro.numerador, self.denominador);
        let n = (self.numerador / g1)
            .checked_mul(otro.numerador / g2)
            .ok_or("overflow en producto de racionales")?;
        let d = (self.denominador / g2)
            .checked_mul(otro.denominador / g1)
            .ok_or("overflow en producto de racionales")?;
        Self::nuevo(n, d)
    }

    /// Proyección aproximada. NO es autoridad administrativa.
    pub fn valor_f64_aproximado(self) -> f64 {
        self.numerador as f64 / self.denominador as f64
    }
}

/// T-CCAC-04: dominio discreto Ω = [inicio, fin) ∩ ℤ.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct Dominio {
    pub inicio: u128,
    pub fin: u128,
}

impl Dominio {
    pub fn nuevo(inicio: u128, fin: u128) -> Result<Self, &'static str> {
        if fin < inicio {
            return Err("dominio inválido: fin < inicio");
        }
        Ok(Dominio { inicio, fin })
    }

    pub fn validar(&self) -> Result<(), &'static str> {
        if self.fin < self.inicio {
            return Err("dominio: fin < inicio");
        }
        Ok(())
    }

    pub fn magnitud(&self) -> u128 { self.fin - self.inicio }
    pub fn es_vacio(&self) -> bool { self.inicio >= self.fin }
}

/// T-CCAC-04: segmento [inicio, fin) ∩ ℤ. Invariante inicio < fin.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct Segmento {
    pub inicio: u128,
    pub fin: u128,
}

impl Segmento {
    pub fn magnitud(&self) -> u128 { self.fin - self.inicio }

    pub fn validar(&self) -> Result<(), &'static str> {
        if self.fin <= self.inicio {
            return Err("segmento: fin <= inicio");
        }
        Ok(())
    }
}

// ───────────────────────────────────────────────────────────────────────────
// PART 8.2 — T-CCAC-04: PARTICIÓN ADAPTATIVA (R-03, R-04)
// ───────────────────────────────────────────────────────────────────────────

/// R-04: iterador perezoso de segmentos. O(1) memoria.
/// La magnitud del último segmento puede ser menor.
pub struct SegmentosIter {
    frontera: u128,
    fin: u128,
    magnitud: u128,
}

impl Iterator for SegmentosIter {
    type Item = Segmento;
    fn next(&mut self) -> Option<Segmento> {
        if self.frontera >= self.fin || self.magnitud == 0 {
            return None;
        }
        let sig = self.frontera + self.magnitud.min(self.fin - self.frontera);
        let s = Segmento { inicio: self.frontera, fin: sig };
        self.frontera = sig;
        Some(s)
    }
}

pub fn segmentos(dominio: &Dominio, magnitud: u128) -> SegmentosIter {
    if dominio.es_vacio() || magnitud == 0 {
        return SegmentosIter { frontera: 0, fin: 0, magnitud: 0 };
    }
    SegmentosIter { frontera: dominio.inicio, fin: dominio.fin, magnitud }
}

/// R-03: cobertura exacta — verifica orden, continuidad, magnitud positiva,
/// ausencia de solapamiento y cobertura total. Rechaza particiones inválidas.
pub fn cubre(segs: &[Segmento], dominio: &Dominio) -> bool {
    if dominio.fin < dominio.inicio {
        return false;
    }
    let mut frontera = dominio.inicio;
    for s in segs {
        if s.inicio != frontera || s.fin <= s.inicio || s.fin > dominio.fin {
            return false;
        }
        frontera = s.fin;
    }
    frontera == dominio.fin
}

/// Variante perezosa de `cubre`. Consume el iterador sin materializar.
pub fn cubre_iter<I: IntoIterator<Item = Segmento>>(segs: I, dominio: &Dominio) -> bool {
    let mut frontera = dominio.inicio;
    for s in segs {
        if s.inicio != frontera || s.fin <= s.inicio || s.fin > dominio.fin {
            return false;
        }
        frontera = s.fin;
    }
    frontera == dominio.fin
}

// ───────────────────────────────────────────────────────────────────────────
// PART 8.3 — T-CCAC-05: CONSERVACIÓN ACUMULATIVA GENERALIZADA
// ───────────────────────────────────────────────────────────────────────────

/// Caso A: acumulación asociativa. El contrato decide ⊕.
pub trait Plegable: Sized {
    fn identidad_plegado() -> Self;
    fn plegar(self, otro: Self) -> Self;
}

/// R-04: consume iterador incrementalmente.
pub fn ccac_plegar<P, I, F>(segs: I, mut f: F) -> P
where
    P: Plegable,
    I: IntoIterator<Item = Segmento>,
    F: FnMut(&Segmento) -> P,
{
    let mut acc = P::identidad_plegado();
    for s in segs {
        acc = acc.plegar(f(&s));
    }
    acc
}

// ───────────────────────────────────────────────────────────────────────────
// PART 8.4 — T-CCAC-06: CAPACIDAD DINÁMICA Y ESTÁTICA (R-02)
// ───────────────────────────────────────────────────────────────────────────

/// C_d = min(N - s, min_{j:b_j>0} floor((C_j - a_j) / b_j)).
/// Devuelve 0 si alguna demanda fija excede su capacidad.
pub fn cap_dinamica(
    capacidad: &CantidadesU128,
    demanda: &BTreeMap<String, DemandaLineal>,
    pendiente: u128,
) -> u128 {
    let mut c_d = pendiente;
    for (k, d) in demanda {
        let c = match capacidad.get(k).copied() {
            Some(v) => v,
            None => return 0,
        };
        if c < d.fijo {
            return 0;
        }
        if d.por_unidad == 0 {
            continue;
        }
        let c_dj = (c - d.fijo) / d.por_unidad;
        c_d = c_d.min(c_dj);
        if c_d == 0 {
            return 0;
        }
    }
    c_d
}

/// None = capacidad desconocida; Some(0) = imposibilidad bajo el modelo.
pub fn cap_dinamica_determinada(capacidad: &CantidadesU128,
    demanda: &BTreeMap<String, DemandaLineal>, pendiente: u128) -> Option<u128> {
    if demanda.keys().any(|k| !capacidad.contains_key(k)) { return None; }
    Some(cap_dinamica(capacidad, demanda, pendiente))
}

/// R-02: bytes_por_unidad = 0 ⇒ SinCotaDeclarada (no 0 ni u128::MAX).
pub fn cap_estatica(memoria_capacidad: u128, bytes_por_unidad: u128) -> CotaCapacidad {
    if bytes_por_unidad == 0 {
        CotaCapacidad::SinCotaDeclarada
    } else {
        CotaCapacidad::Finita(memoria_capacidad / bytes_por_unidad)
    }
}

pub fn retencion_cabe(demanda: &CantidadesU128, disponible: &CantidadesU128) -> bool {
    demanda
        .iter()
        .all(|(k, &d)| disponible.get(k).is_some_and(|&c| d <= c))
}

// ───────────────────────────────────────────────────────────────────────────
// PART 8.5 — T-CCAC-07: CAPACIDAD PROCESUAL Y ACUMULATIVA (R-01, R-02)
// ───────────────────────────────────────────────────────────────────────────

/// R-02: t = 0 ⇒ SinCotaDeclarada por esa dimensión. Resultado es la cota
/// mínima entre las dos dimensiones (SinCotaDeclarada cede ante Finita).
pub fn procesual_constante(t_max: u128, t: u128, e_max: u128, e: u128) -> CotaCapacidad {
    let por_tiempo = if t == 0 {
        CotaCapacidad::SinCotaDeclarada
    } else {
        CotaCapacidad::Finita(t_max / t)
    };
    let por_energia = if e == 0 {
        CotaCapacidad::SinCotaDeclarada
    } else {
        CotaCapacidad::Finita(e_max / e)
    };
    por_tiempo.min_cota(por_energia)
}

/// R-01: suma exacta. None si desborda.
pub fn acumulativa(magnitudes: &[u128]) -> Option<u128> {
    magnitudes.iter().try_fold(0u128, |a, &b| a.checked_add(b))
}

/// R-01: producto exacto. None si desborda.
pub fn acumulativa_constante(c_d: u128, c_p: u128) -> Option<u128> {
    c_d.checked_mul(c_p)
}

/// R-02: demanda_por_etapa = 0 ⇒ SinCotaDeclarada.
pub fn cota_garantizada(capacidad: u128, demanda_por_etapa: u128) -> CotaCapacidad {
    if demanda_por_etapa == 0 {
        CotaCapacidad::SinCotaDeclarada
    } else {
        CotaCapacidad::Finita(capacidad / demanda_por_etapa)
    }
}

// ───────────────────────────────────────────────────────────────────────────
// PART 8.6 — T-CCAC-08 y T-CCAC-09 (R-05)
// ───────────────────────────────────────────────────────────────────────────

/// T-CCAC-08: memoria de buffers gráficos equivalentes.
/// Factores cero devuelven Some(0) sin evaluar productos parciales.
pub fn memoria_buffers(w: u128, h: u128, bpp: u128, n: u128) -> Option<u128> {
    if w == 0 || h == 0 || bpp == 0 || n == 0 {
        return Some(0);
    }
    w.checked_mul(h)?.checked_mul(bpp)?.checked_mul(n)
}

/// R-05: longitud exacta en bits de `n * (2^b - 1)`.
///
/// Derivación: `n = 2^h + r`, `0 ≤ r < 2^h`.
///   `n·(2^b - 1) = 2^(h+b) + r·2^b - n`
/// Por tanto `ℓ = b + h + 1_{r·2^b ≥ n}` y `r·2^b ≥ n ⟺ r ≥ ⌈n/2^b⌉`.
///
/// Sin materialización. Sin restricción artificial `b ≤ 127`.
/// Coste: O(1).
pub fn bits_resultado(n: u128, b: u128) -> Option<u128> {
    if n == 0 || b == 0 {
        return Some(0);
    }
    let h = 127 - n.leading_zeros();
    let r = n - (1u128 << h);
    let umbral: u128 = if b >= 128 {
        1
    } else {
        let q = n >> b;
        let resto = n & ((1u128 << b) - 1);
        q + u128::from(resto != 0)
    };
    b.checked_add(u128::from(h))?.checked_add(u128::from(r >= umbral))
}

/// Cota garantizada `b + ⌈log₂ n⌉`. Válida pero NO siempre ajustada.
/// Ejemplo: n=3, b=1 → cota=3, real=2.
pub fn cota_bits_resultado(n: u128, bits_por_termino: u128) -> Option<u128> {
    if n == 0 || bits_por_termino == 0 {
        return Some(0);
    }
    let log_n = 128 - (n - 1).leading_zeros() as u128;
    bits_por_termino.checked_add(log_n)
}

// ───────────────────────────────────────────────────────────────────────────
// PART 8.7 — T-CCAC-10: EXTENSIÓN
// ───────────────────────────────────────────────────────────────────────────

pub fn extension(c1: u128, c2: u128) -> Result<Racional, &'static str> {
    if c1 == 0 {
        return Err("C1 debe ser > 0");
    }
    Racional::nuevo(c2, c1)
}

// ───────────────────────────────────────────────────────────────────────────
// PART 8.8 — T-CCAC-09: PROVEEDOR INSTRUMENTAL
// ───────────────────────────────────────────────────────────────────────────

pub fn admite_magnitud(magnitud: u128, bits_disponibles: u32) -> bool {
    if bits_disponibles >= 128 {
        return true;
    }
    magnitud < (1u128 << bits_disponibles)
}

pub fn base_bytes(unidades: u128, bytes_por_unidad: u128) -> Option<u128> {
    unidades.checked_mul(bytes_por_unidad)
}

pub fn base_cabe(demanda: &CantidadesU128, capacidad: &CantidadesU128) -> bool {
    retencion_cabe(demanda, capacidad)
}

// ───────────────────────────────────────────────────────────────────────────
// PART 8.9 — T-CCAC-11 y T-CCAC-12 (R-06, R-07, R-08)
// ───────────────────────────────────────────────────────────────────────────

/// R-06: búsqueda binaria exacta sin desbordamiento.
/// Coste ⌈log₂(N+1)⌉. El predicado debe ser estable y monótono.
pub fn busqueda_binaria_magnitud<F>(n_max: u128, mut cabe: F) -> u128
where
    F: FnMut(u128) -> bool,
{
    let mut lo = 0u128;
    let mut hi = n_max;
    while lo < hi {
        let distancia = hi - lo;
        let mid = lo + distancia / 2 + distancia % 2;
        if cabe(mid) {
            lo = mid;
        } else {
            hi = mid - 1;
        }
    }
    lo
}

/// R-07: optimización con magnitud fija. Interpreta `Variante.demanda`
/// como demanda POR UNIDAD y escala cada variante a la magnitud efectiva
/// antes de entregarla al optimizador original (que contabiliza demanda
/// total). Sin este escalado, dos responsabilidades con d=2, mag=5
/// pasarían la verificación individual (2·5=10) pero el backtracking
/// contabilizaría 2+2=4 ≤ 10, aceptando un plan que requiere 20.
pub fn optimizar_magnitud_fija(
    objetos: &[ObjetoFisico],
    tareas: &[Responsabilidad],
    magnitud: u128,
    presupuesto: u64,
) -> Result<Resultado, &'static str> {
    let mut restante = presupuesto;
    optimizar_magnitud_objetivo(objetos, tareas, magnitud, &mut restante, |p| p.coste, true)
}

fn optimizar_magnitud_objetivo<F: FnMut(&Plan) -> u128>(objetos: &[ObjetoFisico], tareas: &[Responsabilidad],
    magnitud: u128, restante: &mut u64, objetivo: F, poda_coste: bool) -> Result<Resultado, &'static str> {
    if magnitud == 0 { return Err("magnitud debe ser > 0"); }
    let mut tareas_filtradas: Vec<Responsabilidad> = Vec::with_capacity(tareas.len());
    for t in tareas {
        let mut variantes = Vec::new();
        for v in &t.variantes {
            let o = match objetos.iter().find(|o| o.identidad == v.objeto) {
                Some(o) => o,
                None => continue,
            };
            if !v.requiere.is_subset(&o.capacidades) {
                continue;
            }
            let mut scaled: Cantidades = BTreeMap::new();
            let mut ok = true;
            for (k, &d) in &v.demanda {
                let prod = match (d as u128).checked_mul(magnitud) {
                    Some(p) if p <= u64::MAX as u128 => p as u64,
                    _ => { ok = false; break; }
                };
                scaled.insert(k.clone(), prod);
            }
            if !ok {
                continue;
            }
            if !scaled
                .iter()
                .all(|(k, &d)| o.disponible.get(k).is_some_and(|&c| d <= c))
            {
                continue;
            }
            variantes.push(Variante {
                identidad: v.identidad.clone(),
                objeto: v.objeto.clone(),
                requiere: v.requiere.clone(),
                demanda: scaled,
                coste: v.coste,
            });
        }
        if variantes.is_empty() {
            return Ok(Resultado::SinPlan);
        }
        tareas_filtradas.push(Responsabilidad {
            identidad: t.identidad.clone(),
            variantes,
        });
    }
    explorar(objetos, &tareas_filtradas, restante, objetivo, poda_coste)
}

/// R-08: resultado de optimización con magnitudes variables.
#[derive(Clone, Debug, PartialEq, Eq)]
pub enum OptimizacionConstanteResultado {
    Optimo { magnitud: u128, plan: Plan, objetivo: u128 },
    SinPlan,
    PresupuestoAgotado(Option<(u128, Plan, u128)>),
}

/// R-08: optimización sobre magnitudes variables. Requiere función
/// objetivo EXPLÍCITA. Si CUALQUIER llamada interna devuelve
/// PresupuestoAgotado, el resultado global es PresupuestoAgotado, nunca
/// Optimo. Cumple T-PRES y SEGURIDAD.OPTIMALIDAD_DEMOSTRADA.
pub fn optimizar_constante<F>(
    objetos: &[ObjetoFisico],
    tareas: &[Responsabilidad],
    rango: RangeInclusive<u128>,
    mut objetivo: F,
    presupuesto: u64,
) -> Result<OptimizacionConstanteResultado, &'static str>
where
    F: FnMut(u128, &Plan) -> u128,
{
    if rango.is_empty() {
        return Err("rango vacío");
    }
    let mut mejor: Option<(u128, Plan, u128)> = None;
    let mut presupuesto_agotado = false;
    let mut restante = presupuesto;

    for m in rango {
        if m == 0 {
            continue;
        }
        if restante == 0 {
            presupuesto_agotado = true;
            break;
        }
        restante -= 1;

        match optimizar_magnitud_objetivo(objetos, tareas, m, &mut restante, |p| objetivo(m,p), false) {
            Ok(Resultado::Optimo(p)) => {
                let score = objetivo(m, &p);
                if mejor.as_ref().map_or(true, |(_, _, best)| score < *best) {
                    mejor = Some((m, p, score));
                }
            }
            Ok(Resultado::SinPlan) => continue,
            Ok(Resultado::PresupuestoAgotado(Some(p))) => {
                presupuesto_agotado = true;
                let score = objetivo(m, &p);
                if mejor.as_ref().map_or(true, |(_, _, best)| score < *best) {
                    mejor = Some((m, p, score));
                }
            }
            Ok(Resultado::PresupuestoAgotado(None)) => {
                presupuesto_agotado = true;
            }
            Err(e) => return Err(e),
        }
    }

    if presupuesto_agotado {
        Ok(OptimizacionConstanteResultado::PresupuestoAgotado(mejor))
    } else {
        match mejor {
            Some((m, p, s)) => Ok(OptimizacionConstanteResultado::Optimo {
                magnitud: m,
                plan: p,
                objetivo: s,
            }),
            None => Ok(OptimizacionConstanteResultado::SinPlan),
        }
    }
}

// ───────────────────────────────────────────────────────────────────────────
// PART 8.10 — T-CCAC-15: AUTOADMINISTRACIÓN (R-01)
// ───────────────────────────────────────────────────────────────────────────

/// R-01: suma exacta con control de desbordamiento.
pub fn demanda_total_administrativa(
    admin: &CantidadesU128,
    proveedores: &CantidadesU128,
) -> Result<CantidadesU128, &'static str> {
    let mut total = admin.clone();
    for (k, &v) in proveedores {
        let previo = total.get(k).copied().unwrap_or(0);
        total.insert(
            k.clone(),
            previo.checked_add(v).ok_or("overflow en suma administrativa")?,
        );
    }
    Ok(total)
}

// ───────────────────────────────────────────────────────────────────────────
// PART 8.11 — T-CCAC-14: REUTILIZACIÓN (R-10)
// ───────────────────────────────────────────────────────────────────────────

/// R-10: ΔU = U_antes - U_despues exigiendo observación completa:
///   - todo recurso en `despues` debe figurar en `antes`,
///   - todo recurso en `antes` debe figurar en `despues`,
///   - `despues[k] ≤ antes[k]`.
/// Devuelve None si la observación no es coherente con una liberación.
/// La interpretación física (atribuible a esta responsabilidad) requiere
/// evidencia adicional, no suministrada por esta función.
pub fn liberacion_observada(
    u_antes: &CantidadesU128,
    u_despues: &CantidadesU128,
) -> Option<CantidadesU128> {
    for k in u_despues.keys() {
        if !u_antes.contains_key(k) {
            return None;
        }
    }
    let mut recuperada = BTreeMap::new();
    for (k, &a) in u_antes {
        let b = *u_despues.get(k)?;
        if a < b {
            return None;
        }
        recuperada.insert(k.clone(), a - b);
    }
    Some(recuperada)
}

// ───────────────────────────────────────────────────────────────────────────
// PART 8.12 — T-CCAC-13: CONSERVACIÓN Y CONGELACIÓN
// ───────────────────────────────────────────────────────────────────────────

/// Ψ(Φ(Q_k)) ≡ Q_k en sentido administrativo: identidad, contrato,
/// total, frontera y coste preservados. La equivalencia matemática
/// la decide el proveedor (ContratoContinuidad).
pub fn recuperacion_equivalente(
    original: &EstadoContinuo,
    recuperado: &EstadoContinuo,
) -> bool {
    original.identidad == recuperado.identidad
        && original.frontera == recuperado.frontera
        && original.total == recuperado.total
        && original.contrato == recuperado.contrato
        && original.coste == recuperado.coste
}

// ───────────────────────────────────────────────────────────────────────────
// PART 8.13 — TEOREMA FUNDAMENTAL T-CCAC (R-11)
// ───────────────────────────────────────────────────────────────────────────

/// R-11: preserva ResultadoContinuo íntegro. El estado consolidado nunca
/// se pierde en un Err textual. Verifica s_0 + Σ n_k = N equivalente a
/// `frontera_final == total` (garantizado por administrar_continuo).
pub fn tccac_completar<C, R>(
    contrato: &mut C,
    recursos: &mut R,
    estado_inicial: EstadoContinuo,
) -> ResultadoContinuo
where
    C: ContratoContinuidad,
    R: RecursosContinuos,
{
    let total = estado_inicial.total;
    let resultado = administrar_continuo(contrato, recursos, estado_inicial);
    match &resultado {
        ResultadoContinuo::Completado(e) if e.frontera != total => {
            ResultadoContinuo::Interrumpido {
                estado: e.clone(),
                causa: format!(
                    "T-CCAC violado: C_CCAC={} != N={}",
                    e.frontera, total
                ),
            }
        }
        _ => resultado,
    }
}

// ───────────────────────────────────────────────────────────────────────────
// PART 8.14 — T-CCAC-02/12: COMPOSICIÓN POR NATURALEZA (R-12)
// ───────────────────────────────────────────────────────────────────────────

/// Compone demandas de varias responsabilidades respetando la composición
/// declarada por cada recurso. Falla si aparece un recurso no declarado
/// o si la composición por suma desborda.
pub fn componer_demandas(
    demandas: &[&CantidadesU128],
    recursos: &BTreeMap<String, Recurso>,
) -> Result<CantidadesU128, &'static str> {
    let mut total = BTreeMap::new();
    for d in demandas {
        for (k, &v) in *d {
            let rec = recursos.get(k).ok_or("recurso no declarado")?;
            let previo = total.get(k).copied().unwrap_or(0);
            let nuevo = match rec.composicion {
                Composicion::MaximoSimultaneo | Composicion::Materializacion => {
                    previo.max(v)
                }
                Composicion::Suma
                | Composicion::AcumulacionContractual
                | Composicion::Tasa => previo
                    .checked_add(v)
                    .ok_or("overflow en composición")?,
            };
            total.insert(k.clone(), nuevo);
        }
    }
    Ok(total)
}

// ───────────────────────────────────────────────────────────────────────────
// PART 8.15 — SEGURIDAD T-CCAC (16 condiciones)
// ───────────────────────────────────────────────────────────────────────────

pub const SEGURIDAD_CCAC: [&str; 16] = [
    "INDEPENDENCIA_MATEMATICA",
    "INDEPENDENCIA_REPRESENTACIONAL",
    "IDENTIDAD_CONSERVADA",
    "ARITMETICA_EXACTA",
    "UNIDADES_COHERENTES",
    "RECURSOS_CONCEDIDOS_EXTERNAMENTE",
    "CUANTIFICACION_CONSERVATIVA",
    "COBERTURA_EXACTA",
    "CONSOLIDACION_VALIDADA",
    "RECUPERACION_VERIFICABLE",
    "LIBERACION_CON_EVIDENCIA",
    "CONTINUIDAD_CONSERVATIVA",
    "OPTIMALIDAD_DEMOSTRADA",
    "SIN_LIMITES_ARTIFICIALES_DEL_DOMINIO",
    "SUSPENSION_SIN_FALSIFICACION",
    "AUTORIDAD_MATEMATICA_FALSE",
];

/// Verifica integridad DOCUMENTAL (16 condiciones únicas no vacías).
/// NO verifica cumplimiento efectivo — eso requiere auditoría.
pub fn seguridad_ccac_completa() -> bool {
    SEGURIDAD_CCAC.len() == 16
        && SEGURIDAD_CCAC.iter().all(|s| !s.is_empty())
        && SEGURIDAD_CCAC.iter().collect::<BTreeSet<_>>().len() == 16
}

// ───────────────────────────────────────────────────────────────────────────
// PART 8.16 — PRUEBAS (15 fundamentos + 12 refinamientos)
// ───────────────────────────────────────────────────────────────────────────

#[cfg(test)]
mod pruebas_ccac {
    use super::*;

    // ────── R-04 / T-CCAC-04: partición y cobertura ──────
    #[test]
    fn t_ccac_04_particion() {
        let d = Dominio::nuevo(0, 20).unwrap();
        let segs: Vec<_> = segmentos(&d, 7).collect();
        assert_eq!(segs.len(), 3);
        assert_eq!(segs[0], Segmento { inicio: 0, fin: 7 });
        assert_eq!(segs[1], Segmento { inicio: 7, fin: 14 });
        assert_eq!(segs[2], Segmento { inicio: 14, fin: 20 });
        assert!(cubre(&segs, &d));
        assert!(cubre_iter(segmentos(&d, 7), &d));
        assert_eq!(acumulativa(&[7, 7, 6]).unwrap(), 20);
    }

    #[test]
    fn t_ccac_04_vacio() {
        let d = Dominio::nuevo(5, 5).unwrap();
        let segs: Vec<_> = segmentos(&d, 10).collect();
        assert!(segs.is_empty());
        assert!(cubre(&[], &d));
        assert!(cubre_iter(segmentos(&d, 10), &d));
    }

    // ────── R-03: rechazo de particiones inválidas ──────
    #[test]
    fn r_03_particion_invalida() {
        let d = Dominio::nuevo(0, 20).unwrap();
        // [0,15), [15,5), [5,20) — magnitud negativa en el medio.
        let invalidos = vec![
            Segmento { inicio: 0, fin: 15 },
            Segmento { inicio: 15, fin: 5 },
            Segmento { inicio: 5, fin: 20 },
        ];
        assert!(!cubre(&invalidos, &d));
        assert!(!cubre_iter(invalidos.into_iter(), &d));
        // [0,10), [10,20) — válido.
        let validos = vec![
            Segmento { inicio: 0, fin: 10 },
            Segmento { inicio: 10, fin: 20 },
        ];
        assert!(cubre(&validos, &d));
    }

    // ────── T-CCAC-05: plegado asociativo ──────
    struct Suma(u128);
    impl Plegable for Suma {
        fn identidad_plegado() -> Self { Suma(0) }
        fn plegar(self, otro: Self) -> Self { Suma(self.0 + otro.0) }
    }

    #[test]
    fn t_ccac_05_plegado() {
        let d = Dominio::nuevo(0, 20).unwrap();
        let suma = ccac_plegar::<Suma, _, _>(segmentos(&d, 3), |s| Suma(s.magnitud()));
        assert_eq!(suma.0, 20);
    }

    // ────── T-CCAC-06: capacidad dinámica ──────
    #[test]
    fn t_ccac_06_dinamica() {
        let mut cap = CantidadesU128::new();
        cap.insert("mem".into(), 8_000);
        let mut dem = BTreeMap::new();
        dem.insert("mem".into(), DemandaLineal { fijo: 1_000, por_unidad: 1 });
        assert_eq!(cap_dinamica(&cap, &dem, 100_000), 7_000);
        assert_eq!(cap_dinamica(&cap, &dem, 3_000), 3_000);
        let mut cap_peq = CantidadesU128::new();
        cap_peq.insert("mem".into(), 500);
        assert_eq!(cap_dinamica(&cap_peq, &dem, 100), 0);
    }

    // ────── R-02: cap_estatica devuelve CotaCapacidad ──────
    #[test]
    fn t_ccac_06_estatica() {
        assert_eq!(cap_estatica(8_000, 1), CotaCapacidad::Finita(8_000));
        assert_eq!(cap_estatica(8_000, 0), CotaCapacidad::SinCotaDeclarada);
    }

    // ────── R-02: procesual y cota_garantizada ──────
    #[test]
    fn t_ccac_07_procesual() {
        assert_eq!(
            procesual_constante(1_000, 10, 500, 5),
            CotaCapacidad::Finita(100)
        );
        assert_eq!(
            procesual_constante(1_000, 10, 500, 0),
            CotaCapacidad::Finita(100)
        );
        assert_eq!(
            procesual_constante(1_000, 0, 500, 0),
            CotaCapacidad::SinCotaDeclarada
        );
    }

    // ────── R-01: acumulativa exacta ──────
    #[test]
    fn t_ccac_07_acumulativa() {
        assert_eq!(acumulativa(&[7, 7, 6]).unwrap(), 20);
        assert_eq!(acumulativa_constante(7, 3).unwrap(), 21);
        assert_eq!(cota_garantizada(100, 7), CotaCapacidad::Finita(14));
        assert_eq!(cota_garantizada(100, 0), CotaCapacidad::SinCotaDeclarada);
    }

    // ────── R-01: desbordamiento devuelve None ──────
    #[test]
    fn r_01_sin_saturacion() {
        assert!(acumulativa(&[u128::MAX, 1]).is_none());
        assert!(acumulativa_constante(u128::MAX, 2).is_none());
        let dt = DemandaTemporal {
            auxiliares: u128::MAX,
            retenido: 1,
            ..Default::default()
        };
        assert!(dt.total().is_none());
    }

    // ────── T-CCAC-08: buffers gráficos ──────
    #[test]
    fn t_ccac_08_buffers() {
        assert_eq!(memoria_buffers(1920, 1080, 4, 2).unwrap(), 1920 * 1080 * 4 * 2);
        assert!(memoria_buffers(u128::MAX, 2, 1, 1).is_none());
        assert_eq!(memoria_buffers(0, 100, 4, 2), Some(0));
    }

    // ────── R-05: bits exactos sin restricción artificial ──────
    #[test]
    fn t_ccac_09_bits() {
        assert_eq!(bits_resultado(1, 8), Some(8));
        assert_eq!(bits_resultado(2, 8), Some(9));
        assert_eq!(bits_resultado(0, 8), Some(0));
        assert_eq!(bits_resultado(3, 1), Some(2));
        assert_eq!(bits_resultado(3, 8), Some(10));
        // Sin restricción artificial de 127:
        assert_eq!(bits_resultado(1, 1_000_000), Some(1_000_000));
        assert_eq!(bits_resultado(3, 20_000_000), Some(20_000_002));
    }

    // ────── R-05: cota NO siempre ajustada ──────
    #[test]
    fn r_05_cota_no_ajustada() {
        // n=3, b=1: cota = 1 + ceil(log2(3)) = 3; real = 2.
        assert!(cota_bits_resultado(3, 1) > bits_resultado(3, 1));
        // n=2, b=8: cota = 8+1 = 9; real = 9. Ajustada.
        assert_eq!(cota_bits_resultado(2, 8), bits_resultado(2, 8));
    }

    // ────── T-CCAC-10: extensión ──────
    #[test]
    fn t_ccac_10_extension() {
        let r = extension(2, 4).unwrap();
        assert_eq!(r.numerador(), 2);
        assert_eq!(r.denominador(), 1);
        let r2 = extension(3, 6).unwrap();
        assert_eq!(r2.numerador(), 2);
        assert_eq!(r2.denominador(), 1);
        assert!(extension(0, 5).is_err());
    }

    // ────── R-10: Racional con cancelación cruzada ──────
    #[test]
    fn r_10_racional_cruzado() {
        let a = Racional::nuevo(6, 35).unwrap();
        let b = Racional::nuevo(49, 3).unwrap();
        let p = a.multiplicar(b).unwrap();
        // 6/35 · 49/3 = (6·49)/(35·3) = 294/105 = 14/5.
        assert_eq!(p.numerador(), 14);
        assert_eq!(p.denominador(), 5);
    }

    // ────── T-CCAC-09: universalización ──────
    #[test]
    fn t_ccac_09_admite() {
        assert!(admite_magnitud(255, 8));
        assert!(!admite_magnitud(256, 8));
        assert!(admite_magnitud(u128::MAX, 128));
    }

    #[test]
    fn t_ccac_09_bytes() {
        assert_eq!(base_bytes(1024, 4), Some(4096));
        assert!(base_bytes(u128::MAX, 2).is_none());
    }

    #[test]
    fn t_ccac_06_base_cabe() {
        let mut dem = CantidadesU128::new();
        dem.insert("mem".into(), 100);
        let mut cap = CantidadesU128::new();
        cap.insert("mem".into(), 100);
        assert!(base_cabe(&dem, &cap));
        cap.insert("mem".into(), 99);
        assert!(!base_cabe(&dem, &cap));
    }

    // ────── R-06: búsqueda binaria sin desbordamiento ──────
    #[test]
    fn t_ccac_12_binaria() {
        assert_eq!(busqueda_binaria_magnitud(1_000_000, |n| n <= 12345), 12345);
        assert_eq!(busqueda_binaria_magnitud(10_000, |n| n < 500), 499);
        assert_eq!(busqueda_binaria_magnitud(10_000, |_| false), 0);
        assert_eq!(busqueda_binaria_magnitud(100, |_| true), 100);
        // Sin desbordamiento en u128::MAX:
        assert_eq!(busqueda_binaria_magnitud(u128::MAX, |n| n <= 12345), 12345);
    }

    // ────── R-07: contabilidad simultánea ──────
    #[test]
    fn r_07_contabilidad_simultanea() {
        // 1 objeto cap=10. 2 tareas, cada una variante con d=2, mag=5.
        // Demanda efectiva por tarea = 10. Dos tareas = 20 > 10 → SinPlan.
        // Sin el fix (demanda sin escalar = 2), el backtracking vería
        // 2+2=4 ≤ 10 y declararía Optimo — plan matemáticamente imposible.
        let os = vec![ObjetoFisico {
            identidad: "a".into(),
            denominacion: "actual".into(),
            capacidades: BTreeSet::from(["op".into()]),
            disponible: BTreeMap::from([("cuota".into(), 10u64)]),
        }];
        let v = Variante {
            identidad: "v".into(),
            objeto: "a".into(),
            requiere: BTreeSet::from(["op".into()]),
            demanda: BTreeMap::from([("cuota".into(), 2u64)]),
            coste: 5,
        };
        let ts = vec![
            Responsabilidad { identidad: "A".into(), variantes: vec![v.clone()] },
            Responsabilidad { identidad: "B".into(), variantes: vec![v] },
        ];
        let r = optimizar_magnitud_fija(&os, &ts, 5, 100).unwrap();
        assert_eq!(r, Resultado::SinPlan);
    }

    // ────── T-CCAC-11: magnitud fija con fit individual ──────
    #[test]
    fn t_ccac_11_magnitud_fija() {
        let os = vec![ObjetoFisico {
            identidad: "a".into(),
            denominacion: "actual".into(),
            capacidades: BTreeSet::from(["op".into()]),
            disponible: BTreeMap::from([("cuota".into(), 10u64)]),
        }];
        let ts = vec![Responsabilidad {
            identidad: "T".into(),
            variantes: vec![Variante {
                identidad: "v".into(),
                objeto: "a".into(),
                requiere: BTreeSet::from(["op".into()]),
                demanda: BTreeMap::from([("cuota".into(), 2u64)]),
                coste: 5,
            }],
        }];
        // mag=5: 5*2=10 <= 10 → cabe.
        assert!(matches!(
            optimizar_magnitud_fija(&os, &ts, 5, 100).unwrap(),
            Resultado::Optimo(_)
        ));
        // mag=6: 6*2=12 > 10 → SinPlan.
        assert_eq!(
            optimizar_magnitud_fija(&os, &ts, 6, 100).unwrap(),
            Resultado::SinPlan
        );
    }

    // ────── R-08: nunca Optimo tras corte ──────
    #[test]
    fn r_08_sin_falsa_optimalidad() {
        let os = vec![ObjetoFisico {
            identidad: "a".into(),
            denominacion: "actual".into(),
            capacidades: BTreeSet::from(["op".into()]),
            disponible: BTreeMap::from([("cuota".into(), 100u64)]),
        }];
        let v = |id: &str, c: u64| Variante {
            identidad: id.into(),
            objeto: "a".into(),
            requiere: BTreeSet::from(["op".into()]),
            demanda: BTreeMap::from([("cuota".into(), 1u64)]),
            coste: c,
        };
        let ts = vec![
            Responsabilidad {
                identidad: "A".into(),
                variantes: vec![v("a1", 1), v("a2", 10)],
            },
            Responsabilidad {
                identidad: "B".into(),
                variantes: vec![v("b1", 1), v("b2", 10)],
            },
        ];
        // presupuesto=4 sobre rango 1..=2: la búsqueda interna se corta
        // y produce PresupuestoAgotado(Some). El resultado global debe
        // ser PresupuestoAgotado, nunca Optimo.
        let r = optimizar_constante(&os, &ts, 1..=2, |_m, p| p.coste, 4).unwrap();
        assert!(matches!(
            r,
            OptimizacionConstanteResultado::PresupuestoAgotado(_)
        ));
        // presupuesto=0: corte inmediato.
        let r2 = optimizar_constante(&os, &ts, 1..=10, |_m, p| p.coste, 0).unwrap();
        assert!(matches!(
            r2,
            OptimizacionConstanteResultado::PresupuestoAgotado(None)
        ));
    }

    // ────── T-CCAC-15 / R-01: autoadministración ──────
    #[test]
    fn t_ccac_15_autoadmin() {
        let admin: CantidadesU128 = BTreeMap::from([("mem".into(), 100), ("cpu".into(), 1)]);
        let prov: CantidadesU128 = BTreeMap::from([("mem".into(), 500), ("cpu".into(), 2)]);
        let total = demanda_total_administrativa(&admin, &prov).unwrap();
        assert_eq!(total.get("mem"), Some(&600));
        assert_eq!(total.get("cpu"), Some(&3));
    }

    // ────── R-10: liberación sin inventar observaciones ──────
    #[test]
    fn t_ccac_14_liberacion() {
        let a: CantidadesU128 = BTreeMap::from([("mem".into(), 1000)]);
        let b: CantidadesU128 = BTreeMap::from([("mem".into(), 600)]);
        assert_eq!(
            liberacion_observada(&a, &b).unwrap().get("mem"),
            Some(&400)
        );
        // No es liberación: U_despues > U_antes.
        assert!(liberacion_observada(&b, &a).is_none());
        // R-10: observación incompleta (falta "mem") → None, no inventa.
        let vacio = CantidadesU128::new();
        assert!(liberacion_observada(&a, &vacio).is_none());
        // Adquisición de recurso desconocido → None.
        let nuevo: CantidadesU128 = BTreeMap::from([("extra".into(), 5)]);
        assert!(liberacion_observada(&a, &nuevo).is_none());
    }

    // ────── T-CCAC-13: recuperación equivalente ──────
    #[test]
    fn t_ccac_13_recuperacion() {
        let a = EstadoContinuo {
            identidad: "R".into(),
            contrato: "C".into(),
            total: 100,
            frontera: 30,
            referencia: "r1".into(),
            coste: 10,
        };
        let b = EstadoContinuo {
            identidad: "R".into(),
            contrato: "C".into(),
            total: 100,
            frontera: 30,
            referencia: "r2".into(),
            coste: 10,
        };
        assert!(recuperacion_equivalente(&a, &b));
        // R-13: coste distinto → no equivalente.
        let c = EstadoContinuo { coste: 11, ..b.clone() };
        assert!(!recuperacion_equivalente(&a, &c));
        // Frontera distinta → no equivalente.
        let d = EstadoContinuo { frontera: 31, ..b.clone() };
        assert!(!recuperacion_equivalente(&a, &d));
    }

    // ────── R-12: composición por naturaleza ──────
    #[test]
    fn r_12_composicion() {
        let mut recursos = BTreeMap::new();
        recursos.insert(
            "mem".into(),
            Recurso::con_naturaleza("mem", "bytes", Naturaleza::Reutilizable),
        );
        recursos.insert(
            "energia".into(),
            Recurso::con_naturaleza("energia", "julios", Naturaleza::Consumible),
        );
        let d1: CantidadesU128 = BTreeMap::from([
            ("mem".into(), 100),
            ("energia".into(), 10),
        ]);
        let d2: CantidadesU128 = BTreeMap::from([
            ("mem".into(), 200),
            ("energia".into(), 20),
        ]);
        let total = componer_demandas(&[&d1, &d2], &recursos).unwrap();
        // Sin exclusividad demostrada: suma conservadora = 300.
        assert_eq!(total.get("mem"), Some(&300));
        // energia: 10 + 20 = 30 (Consumible)
        assert_eq!(total.get("energia"), Some(&30));
    }

    // ────── SEGURIDAD: 16 condiciones documentales ──────
    #[test]
    fn t_ccac_seguridad() {
        assert!(seguridad_ccac_completa());
    }

    // ────── R-11: T-CCAC completa preservando estado ──────
    struct MockContrato { total: u128, guardado: Option<EstadoContinuo> }

    impl ContratoContinuidad for MockContrato {
        type Parcial = u128;

        fn validar_estado(&self, e: &EstadoContinuo) -> Result<(), String> {
            if e.frontera > e.total {
                return Err("frontera > total".into());
            }
            Ok(())
        }

        fn recuperar(&self, referencia: &str) -> Result<EstadoContinuo, String> {
            self.guardado.as_ref().filter(|e| e.referencia == referencia).cloned().ok_or_else(|| "referencia desconocida".into())
        }

        fn segmentos<'a>(
            &'a self,
            estado: &'a EstadoContinuo,
            _objs: &'a [ObjetoFisico],
        ) -> Box<dyn Iterator<Item = Result<SegmentoContinuo, String>> + 'a> {
            let pendiente = estado.total - estado.frontera;
            if pendiente == 0 {
                return Box::new(std::iter::empty());
            }
            let v = Variante {
                identidad: "unico".into(),
                objeto: "cpu".into(),
                requiere: BTreeSet::new(),
                demanda: BTreeMap::new(),
                coste: 1,
            };
            Box::new(std::iter::once(Ok(SegmentoContinuo {
                variante: v,
                magnitud: pendiente,
            })))
        }

        fn ejecutar(
            &mut self,
            _estado: &EstadoContinuo,
            seg: &SegmentoContinuo,
        ) -> Result<u128, String> {
            Ok(seg.magnitud)
        }

        fn consolidar_y_congelar(
            &mut self,
            _anterior: &EstadoContinuo,
            seg: &SegmentoContinuo,
            parcial: u128,
            _siguiente: &EstadoContinuo,
        ) -> Result<String, String> {
            if parcial != seg.magnitud {
                return Err("parcial != magnitud".into());
            }
            let referencia = format!("suma={}", parcial);
            self.guardado = Some(EstadoContinuo { referencia: referencia.clone(), .._siguiente.clone() });
            Ok(referencia)
        }

        fn liberar_temporales(&mut self) -> Result<(), String> { Ok(()) }
    }

    struct MockRecursos;

    impl RecursosContinuos for MockRecursos {
        type Permiso = ();

        fn observar(&mut self) -> Result<Vec<ObjetoFisico>, String> {
            Ok(vec![ObjetoFisico {
                identidad: "cpu".into(),
                denominacion: "mock".into(),
                capacidades: BTreeSet::new(),
                disponible: BTreeMap::new(),
            }])
        }

        fn admitir(&mut self, _v: &Variante) -> Result<Option<()>, String> {
            Ok(Some(()))
        }

        fn liberar(&mut self, _p: ()) -> Result<(), ((), String)> { Ok(()) }
        fn retener(&mut self, _p: ()) {}
    }

    #[test]
    fn r_11_tccac_completar() {
        let mut c = MockContrato { total: 100, guardado: None };
        let mut r = MockRecursos;
        let e0 = EstadoContinuo {
            identidad: "R".into(),
            contrato: "C".into(),
            total: 100,
            frontera: 0,
            referencia: String::new(),
            coste: 0,
        };
        match tccac_completar(&mut c, &mut r, e0) {
            ResultadoContinuo::Completado(e) => assert_eq!(e.frontera, 100),
            _ => panic!("se esperaba Completado"),
        }
    }
}

#[cfg(test)]
mod pruebas_refinacion_quirurgica {
    use super::*;
    #[test]
    fn profundidad_sin_constante() {
        let o = ObjetoFisico { identidad: "o".into(), denominacion: "".into(), capacidades: BTreeSet::new(), disponible: BTreeMap::new() };
        let tareas: Vec<_> = (0..129).map(|i| Responsabilidad { identidad: i.to_string(), variantes: vec![Variante { identidad: "v".into(), objeto: "o".into(), requiere: BTreeSet::new(), demanda: BTreeMap::new(), coste: 1 }] }).collect();
        assert!(matches!(optimizar(&[o], &tareas, 130).unwrap(), Resultado::Optimo(p) if p.coste == 129));
    }
    #[test]
    fn objetivo_no_monotono_en_coste() {
        let o = ObjetoFisico { identidad: "o".into(), denominacion: "".into(), capacidades: BTreeSet::new(), disponible: BTreeMap::new() };
        let v = |id: &str, coste| Variante { identidad: id.into(), objeto: "o".into(), requiere: BTreeSet::new(), demanda: BTreeMap::new(), coste };
        let t = Responsabilidad { identidad: "t".into(), variantes: vec![v("a",5),v("b",6)] };
        assert!(matches!(optimizar_constante(&[o], &[t], 1..=1, |_,p| 6-p.coste, 4).unwrap(), OptimizacionConstanteResultado::Optimo { objetivo: 0, .. }));
    }
    #[test]
    fn bits_extremos() {
        assert_eq!(bits_resultado(3,20_000_000_000), Some(20_000_000_002));
        assert_eq!(bits_resultado(3,u128::MAX), None);
    }
}

// Coste y división del trabajo: el modelo formal está junto a tcas_plan (C(p,H) = N(p)/V(p,H) + C_aux(p,H); C_k = Σ C_i + C_div + C_union; k* = argmín C_k sobre M(p,k) ≤ M_H; R(p,k) = R(A)).
// ═════════════════════════════════════════════════════════════════
// T-VENT · T-PART por ventanas de memoria acotada (versión 2)
// Objetivo. Recorrer [lo, hi) por ventanas consecutivas cuyo tamaño w sale solo de la memoria M concedida por T-CAS, con conteos exactos y estado reanudable. Memoria, operaciones y tiempo son consecuencias de M; ningún valor se fija a mano.
// Premisas (P).
// • P1: lo ≥ 2 y K = hi − lo ≥ 1.
// • P2: M ≥ Mem(1) (VENT-2). Si no se cumple, la etapa se suspende por recursos.
// • P3: lo, hi, s, e, q² y j_q se manejan en BigInt.
// • P4: ℓ ≥ 1, el tamaño de la ventana de cada nivel de primos base, lo fija T-CAS y no depende de s.
// • P5: la tabla de conteos por familia va paginada: una página de ℓ conteos reside en memoria y las demás quedan en el estado congelado, fuera de la memoria del proceso (almacenamiento externo: IndexedDB en el visor, o entregado al llamador en core). Si el estado congelado residiera en la memoria del proceso, su tamaño S se suma a Mem.
// Definiciones.
// • VENT-1 · Anchos. β(x) = ⌊log₂ x⌋ + 1 (bits de x ≥ 1). Nivel d ≥ 0: w_B,d = ⌈β(⌊hi^(1/2^(d+1))⌋) / 8⌉ bytes. La ventana principal usa w_B = w_B,0 = ⌈β(⌊√hi⌋) / 8⌉. ρ = ⌈β(hi) / 8⌉ bytes por número hallado. c = ⌈β(K) / 8⌉ bytes por conteo. b_p = w_B bytes por primo base (se guarda q; j_q se recalcula en cada ventana). No hay conjunto cerrado de tamaños: el ancho crece con el número.
// • VENT-2 · Memoria. D(hi) = ⌈log₂ log₂ hi⌉ es el número de niveles de primos base (cota). L = Σ para d = 1 … D de ( b_p·ℓ + w_B,d·ℓ ) + c·ℓ, que cuenta, por nivel, el lote y su ventana de criba de ℓ enteros, más la página de conteos. Los primos hallados en la ventana son a lo sumo ⌊w/2⌋ + 1, así que Mem(w) = w_B·w + ρ·(⌊w/2⌋ + 1) + L.
// • VENT-3 · Tamaño de ventana. w = máx { w ≥ 1 : Mem(w) ≤ M } con X = M − L − ρ: w_par = 2·⌊X / (2·w_B + ρ)⌋; w_impar = 2·⌊(X − w_B) / (2·w_B + ρ)⌋ + 1; w = máx(w_par, w_impar). Exige X ≥ w_B. Es constante para todo el intervalo; solo la última ventana se recorta a hi.
// • VENT-4 · Primera posición de la familia q en [s, e). Para q primo con q² < e: j_q = (−s) mod q si q² ≤ s; j_q = q² − s si q² > s. Posiciones marcadas: j_q, j_q + q, … < e − s.
// • VENT-5 · Operaciones exactas. Op(s, e) = Σ sobre q primo con q² < e y j_q < e − s de ( ⌊(e − s − 1 − j_q) / q⌋ + 1 ), más π(⌊√(e − 1)⌋) cuentas en BigInt. Costo total de la ventana: Op_total(W_t) = Op(s_t, e_t) + Σ para d = 1 … D de Op_d(W_t), donde Op_d(W_t) es el número exacto de marcas de las ventanas de nivel d que generan los lotes de primos base hasta ⌊√(e_t − 1)⌋, con la misma fórmula sobre el rango de ese nivel.
// • VENT-6 · Acceso directo. t(n) = ⌊(n − lo) / w⌋ · s_t = lo + t·w · E = ⌈K/w⌉.
// Teorema (T-VENT). Bajo (P), sean W_t = [s_t, e_t) con s_0 = lo, s_{t+1} = s_t + w, e_t = min(s_t + w, hi), t = 0 … E − 1. Entonces:
// 1.  Cobertura. Las W_t son consecutivas, disjuntas y su unión es [lo, hi). Hay exactamente E = ⌈K/w⌉ ventanas.
// 2.  Corrección local. Si en W_t se procesan los lotes de primos base en orden creciente y, para cada q, se marca la posición solo si aún no tiene marca, entonces para todo n ∈ W_t: n es compuesto si y solo si queda marcado, y su marca es spf(n). Los primos quedan en 0.
// 3.  Conservación y aditividad. A_t = |{n ∈ W_t : n primo}|, O_t = |{n ∈ W_t : n compuesto}|; A_t + O_t = e_t − s_t; Σ_t (e_t − s_t) = K; O_q = Σ_t O_q(W_t), con O_q(W) = |D(q) ∩ W|.
// 4.  Independencia del origen y reanudación. El resultado de W_t depende solo de s_t, e_t y de los primos ≤ ⌊√(e_t − 1)⌋. Cualquier n ∈ [lo, hi) se resuelve en la ventana W_{t(n)} sin recorrer las anteriores. Congelar (t, conteos acumulados por q) y reanudar da el mismo resultado.
// 5.  Memoria. En todo momento la memoria residente es ≤ Mem(w) ≤ M. Mem depende de hi solo a través de w_B, ρ, c y b_p, de orden log hi, y de D, de orden log log hi; no depende de K.
// 6.  Costo exacto. El costo de W_t es Op_total(W_t), entero exacto calculable antes de ejecutar. El costo total es Σ_t Op_total(W_t). El tiempo es ese costo dividido por la velocidad medida v, y se reporta, no limita.
// Demostración.
// 1.  Como w ≥ 1 es constante, s_t = lo + t·w crece estrictamente y las W_t son consecutivas y disjuntas. La última se recorta a hi. El primer t con s_t ≥ hi cumple t·w ≥ K, luego E = ⌈K/w⌉. Es T-CCAC-04: Σ|I_k| = B − A.
// 2.  Sea n ∈ W_t compuesto y q = spf(n). Entonces q² ≤ n < e_t, así que q está en algún lote. Como q divide a n y n ≥ q²: si q² ≤ s, la primera posición de q es su primer múltiplo ≥ s y n es uno de sus múltiplos; si q² > s, la primera marca es q² y n ≥ q² es múltiplo de q. Ningún primo p < q divide a n, así que ninguno lo marca. Como los lotes se procesan en orden creciente y una marca existente no se sobrescribe, la marca de n es q. Si n es primo, el único primo que lo divide es n y sus marcas empiezan en n² > n, luego ningún q con q² < e_t lo marca y queda en 0.
// 3.  Por (2) cada n ∈ W_t (n ≥ 2 por P1) es primo o compuesto, así que A_t + O_t = e_t − s_t. Por (1), las ventanas son disjuntas con unión [lo, hi), luego Σ(e_t − s_t) = K. Los D(q) son disjuntos (T-PART), de modo que |D(q)| = Σ_t |D(q) ∩ W_t|.
// 4.  En la prueba de (2) solo intervienen s_t, e_t, los primos con q² < e_t y los j_q, que dependen de s_t y q. No interviene ninguna ventana anterior, y t(n) localiza la ventana por (1). El estado (t, acumulados) fija s_{t+1} = lo + (t+1)·w y todo lo que sigue, por (1) y (3).
// 5.  En un instante están residentes: la ventana (w_B·w bytes), los números hallados (ρ por cada uno de a lo sumo ⌊w/2⌋ + 1), por cada nivel d = 1 … D un lote y su ventana de criba de ℓ enteros, y una página de ℓ conteos. La suma es Mem(w) ≤ M por VENT-3. Los primos base se producen por niveles: el nivel d usa primos hasta hi^(1/2^(d+1)) y se llega a una raíz menor que 4 en a lo sumo D(hi) niveles, porque hi^(1/2^d) < 4 si 2^d > (log₂ hi)/2. Los conteos no residentes están en el estado congelado, fuera de la memoria del proceso (P5); si residiera en ella, S se suma a Mem.
// 5a. (Prueba de VENT-3) Mem es no decreciente en w. Para w = 2k el término variable es k·(2·w_B + ρ), porque
//     w_B·2k + ρ·(k + 1) = k·(2·w_B + ρ) + ρ; para w = 2k + 1 es w_B + k·(2·w_B + ρ), porque
//     w_B·(2k + 1) + ρ·(k + 1) = w_B + k·(2·w_B + ρ) + ρ. Con X = M − L − ρ, w = 2k cumple Mem(w) ≤ M ⇔ k·(2·w_B + ρ) ≤ X
//     ⇔ k ≤ ⌊X / (2·w_B + ρ)⌋, y el mayor par es w_par = 2·⌊X / (2·w_B + ρ)⌋; w = 2k + 1 cumple Mem(w) ≤ M ⇔
//     k·(2·w_B + ρ) ≤ X − w_B, y si X ≥ w_B el mayor impar es w_impar = 2·⌊(X − w_B) / (2·w_B + ρ)⌋ + 1. Todo w admisible
//     es par o impar, luego el máximo de { w : Mem(w) ≤ M } es máx(w_par, w_impar). Además X ≥ w_B ⇔ M − L − ρ ≥ w_B
//     ⇔ M ≥ w_B + ρ + L = Mem(1) (P2), porque ⌊1/2⌋ + 1 = 1.
// 6.  VENT-5 cuenta una vez cada marca y una cuenta BigInt por primo base; ambas son enteras y las determinan s_t y e_t. Los niveles d aplican la misma fórmula sobre su rango, que fija e_t.
// 6a. (Op_d recursivo exacto) Para un rango [a, b) del nivel d, sea C_d(a, b) = Σ sobre las ventanas V de ℓ enteros de [a, b)
//     de [ Op(V) + C_{d+1}(2, ⌊√(e_V − 1)⌋ + 1) ], con C_{D+1} = 0. Cada ventana V del nivel d se criba con los primos
//     ≤ ⌊√(e_V − 1)⌋, que produce el nivel d + 1 sobre [2, ⌊√(e_V − 1)⌋ + 1) con el mismo procedimiento; por inducción
//     descendente en d, C_d(a, b) es el número exacto de marcas y cuentas de [a, b) y de todos los niveles que lo alimentan.
//     Luego Σ para d = 1 … D de Op_d(W_t) = C_1(2, ⌊√(e_t − 1)⌋ + 1), y Op_total(W_t) = Op(s_t, e_t) + C_1(2, ⌊√(e_t − 1)⌋ + 1). ∎
// Observaciones.
// • Si M < Mem(1), w no existe: la etapa se suspende por recursos y el estado se congela. No es imposibilidad matemática.
// • El teorema no afirma que el tiempo total sea corto, sino memoria acotada, pasos exactos y estado conservado.
// • Tmax y Emax quedan fuera de T-VENT; si un proveedor los concede, son una condición de suspensión de T-CCAC.
// • Abierto: la elección de ℓ. El teorema vale para cualquier ℓ ≥ 1 fijo; la que minimice el tiempo debe salir de una fórmula de T-CAS.
// • Abierto: el tamaño del estado congelado, c·π(⌊√hi⌋), crece con hi; es retención de T-CCAC (S ≤ Me) o va a almacenamiento externo, y eso no lo demuestra este teorema.
// ═════════════════════════════════════════════════════════════════
//
// Implementación. ℓ: mientras T-CAS no fije su fórmula, ℓ = w (constante en el intervalo, independiente de s), y L = γ·w
// con γ = Σ_{d=1..D} (b_p + w_B,d) + c; la misma VENT-3 vale con w_B sustituido por w_B + γ. retenido (estado de la etapa)
// y, si reside en la memoria del proceso, el estado congelado (P5) se suman a L. Aritmética comprobada: checked_* y Nat
// (precisión arbitraria) cuando u128 no basta; un desbordamiento se informa como DENEGADA, nunca como capacidad.

/// Entero sin signo de precisión arbitraria, base 2³², little-endian, sin ceros altos.
#[derive(Clone, Debug, PartialEq, Eq)]
struct Nat(Vec<u32>);

impl Nat {
    fn cero() -> Nat { Nat(Vec::new()) }
    fn uno() -> Nat { Nat(vec![1]) }
    fn de_u128(x: u128) -> Nat { let mut n = Nat(vec![x as u32, (x >> 32) as u32, (x >> 64) as u32, (x >> 96) as u32]); n.norm(); n }
    fn de_decimal(s: &str) -> Option<Nat> {
        if s.is_empty() || !s.bytes().all(|b| b.is_ascii_digit()) { return None; }
        let mut n = Nat::cero();
        for d in s.bytes() { n = n.mul_u32(10).add(&Nat(vec![(d - b'0') as u32])); }
        Some(n)
    }
    fn norm(&mut self) { while self.0.last() == Some(&0) { self.0.pop(); } }
    fn es_cero(&self) -> bool { self.0.is_empty() }
    fn bits(&self) -> u64 {
        match self.0.last() { None => 0, Some(&h) => (self.0.len() as u64 - 1) * 32 + (32 - h.leading_zeros() as u64) }
    }
    fn cmp(&self, o: &Nat) -> std::cmp::Ordering {
        use std::cmp::Ordering::*;
        if self.0.len() != o.0.len() { return if self.0.len() < o.0.len() { Less } else { Greater }; }
        for i in (0..self.0.len()).rev() { if self.0[i] != o.0[i] { return self.0[i].cmp(&o.0[i]); } }
        Equal
    }
    fn add(&self, o: &Nat) -> Nat {
        let n = self.0.len().max(o.0.len());
        let mut r = Vec::with_capacity(n + 1);
        let mut c = 0u64;
        for i in 0..n {
            let s = *self.0.get(i).unwrap_or(&0) as u64 + *o.0.get(i).unwrap_or(&0) as u64 + c;
            r.push(s as u32); c = s >> 32;
        }
        if c > 0 { r.push(c as u32); }
        let mut x = Nat(r); x.norm(); x
    }
    /// self − o ; None si o > self.
    fn sub(&self, o: &Nat) -> Option<Nat> {
        if self.cmp(o) == std::cmp::Ordering::Less { return None; }
        let mut r = Vec::with_capacity(self.0.len());
        let mut b = 0i64;
        for i in 0..self.0.len() {
            let mut d = self.0[i] as i64 - *o.0.get(i).unwrap_or(&0) as i64 - b;
            if d < 0 { d += 1i64 << 32; b = 1; } else { b = 0; }
            r.push(d as u32);
        }
        let mut x = Nat(r); x.norm(); Some(x)
    }
    fn mul_u32(&self, m: u32) -> Nat {
        let mut r = Vec::with_capacity(self.0.len() + 1);
        let mut c = 0u64;
        for &a in &self.0 { let p = a as u64 * m as u64 + c; r.push(p as u32); c = p >> 32; }
        if c > 0 { r.push(c as u32); }
        let mut x = Nat(r); x.norm(); x
    }
    fn mul(&self, o: &Nat) -> Nat {
        if self.es_cero() || o.es_cero() { return Nat::cero(); }
        let mut r = vec![0u32; self.0.len() + o.0.len()];
        for (i, &a) in self.0.iter().enumerate() {
            let mut c = 0u64;
            for (j, &b) in o.0.iter().enumerate() {
                let p = a as u64 * b as u64 + r[i + j] as u64 + c;
                r[i + j] = p as u32; c = p >> 32;
            }
            let mut k = i + o.0.len();
            while c > 0 { let p = r[k] as u64 + c; r[k] = p as u32; c = p >> 32; k += 1; }
        }
        let mut x = Nat(r); x.norm(); x
    }
    fn bit(&self, k: u64) -> bool { self.0.get((k / 32) as usize).map_or(false, |&x| (x >> (k % 32)) & 1 == 1) }
    fn shl1(&self) -> Nat { self.mul_u32(2) }
    fn shr1(&self) -> Nat {
        let mut r = vec![0u32; self.0.len()];
        let mut c = 0u32;
        for i in (0..self.0.len()).rev() { r[i] = (self.0[i] >> 1) | (c << 31); c = self.0[i] & 1; }
        let mut x = Nat(r); x.norm(); x
    }
    /// Cociente y resto por un u32 ≠ 0.
    fn divmod_u32(&self, d: u32) -> (Nat, u32) {
        let mut q = vec![0u32; self.0.len()];
        let mut r = 0u64;
        for i in (0..self.0.len()).rev() { let cur = (r << 32) | self.0[i] as u64; q[i] = (cur / d as u64) as u32; r = cur % d as u64; }
        let mut x = Nat(q); x.norm(); (x, r as u32)
    }
    /// División larga binaria: (⌊a/b⌋, a mod b). b ≠ 0.
    fn divmod(&self, o: &Nat) -> (Nat, Nat) {
        if o.es_cero() { return (Nat::cero(), self.clone()); }
        if o.0.len() == 1 { let (q, r) = self.divmod_u32(o.0[0]); return (q, if r == 0 { Nat::cero() } else { Nat(vec![r]) }); }
        let mut q = Nat::cero();
        let mut r = Nat::cero();
        for k in (0..self.bits()).rev() {
            r = r.shl1();
            if self.bit(k) { r = r.add(&Nat::uno()); }
            q = q.shl1();
            if r.cmp(o) != std::cmp::Ordering::Less { r = r.sub(o).unwrap(); q = q.add(&Nat::uno()); }
        }
        (q, r)
    }
    /// ⌊√self⌋ por el método de Newton entero.
    fn isqrt(&self) -> Nat {
        if self.cmp(&Nat(vec![2])) == std::cmp::Ordering::Less { return self.clone(); }
        let mut x = { let mut p = Nat::uno(); for _ in 0..(self.bits() + 1) / 2 { p = p.shl1(); } p };
        loop {
            let (d, _) = self.divmod(&x);
            let t = x.add(&d).shr1();
            if t.cmp(&x) != std::cmp::Ordering::Less { break; }
            x = t;
        }
        x
    }
    fn a_u128(&self) -> Option<u128> {
        if self.0.len() > 4 { return None; }
        let mut v = 0u128;
        for (i, &x) in self.0.iter().enumerate() { v |= (x as u128) << (32 * i); }
        Some(v)
    }
    fn decimal(&self) -> String {
        if self.es_cero() { return "0".into(); }
        let mut n = self.clone();
        let mut partes: Vec<u32> = Vec::new();
        while !n.es_cero() { let (q, r) = n.divmod_u32(1_000_000_000); partes.push(r); n = q; }
        let mut s = partes.pop().unwrap().to_string();
        while let Some(p) = partes.pop() { s.push_str(&format!("{:09}", p)); }
        s
    }
}

/// Compara un decimal con un u128 sin convertirlo: mayor longitud ⇒ mayor valor; igual longitud ⇒ orden lexicográfico.
fn decimal_mayor_que_u128(d: &str, x: u128) -> bool {
    let xs = x.to_string();
    d.len() > xs.len() || (d.len() == xs.len() && d > xs.as_str())
}

/// WIN-9 (forma anterior): Mem(w) = retenido + (b_ventana + b_marcas + b_base)·w. None si desborda u128 o si el ancho por entero es 0.
pub fn mem_ventana(retenido: u128, b_ventana: u128, b_marcas: u128, b_base: u128, w: u128) -> Option<u128> {
    let b = b_ventana.checked_add(b_marcas)?.checked_add(b_base)?;
    if b == 0 { return None; }
    retenido.checked_add(b.checked_mul(w)?)
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum VentanaWin9 {
    Concedida(u128),
    Suspendida,
}

/// WIN-9 (forma anterior): mayor w con Mem(w) ≤ M, acotado por lo pendiente.
pub fn ventana_win9(m: u128, retenido: u128, b_ventana: u128, b_marcas: u128, b_base: u128, pendiente: u128) -> Result<VentanaWin9, &'static str> {
    let b = b_ventana.checked_add(b_marcas).and_then(|x| x.checked_add(b_base)).ok_or("ancho por entero fuera de representación")?;
    if b == 0 { return Err("ancho por entero nulo"); }
    let mem1 = mem_ventana(retenido, b_ventana, b_marcas, b_base, 1).ok_or("Mem(1) fuera de representación")?;
    if pendiente == 0 || mem1 > m { return Ok(VentanaWin9::Suspendida); }
    let w = (m - retenido) / b;
    Ok(VentanaWin9::Concedida(w.min(pendiente)))
}


// T-VENT por la ABI, operación «ventana».
//   Con «hi»: forma corregida (VENT-1 … VENT-3). Demanda: hi, lo, pendiente, memoria, retenido,
//     bytes_marcas (= r) [, bytes_primo_base (= b_p, por defecto 2·w_B + 8) , bytes_marcas_base (= 1)].
//     Respuesta: {"estado":"VENTANA","cantidad":w,"w_b","niveles":D,"lote":ℓ,"l":L,"mem1","mem","ventanas":E}
//                o {"estado":"SUSPENDIDA","cantidad":"0","mem1","motivo":"M < Mem(1): estado congelado"}.
//   Sin «hi»: forma anterior WIN-9 (compatibilidad con demandas ya emitidas).
//   pendiente es decimal de precisión arbitraria. Sin tiempo ni calibración temporal.
fn op_ventana(c: &BTreeMap<String, String>) -> Result<String, String> {
    let pend_txt = c.get("pendiente").ok_or("falta pendiente")?;
    if pend_txt.is_empty() || !pend_txt.bytes().all(|b| b.is_ascii_digit()) { return Err("pendiente no es un entero exacto".into()); }
    let pend_txt = { let t = pend_txt.trim_start_matches('0'); if t.is_empty() { "0" } else { t } };
    if let Some(hi) = c.get("hi").filter(|s| !s.is_empty()) {
        return op_ventana_v2(c, hi);          // versión 2: memoria, retenido y pendiente en precisión arbitraria
    }
    let m = campo_u128(c, "memoria")?;
    let retenido = campo_u128(c, "retenido")?;
    let bv = campo_u128(c, "bytes_ventana")?;
    let bm = campo_opcional_u128(c, "bytes_marcas")?.unwrap_or(0);
    let bb = campo_opcional_u128(c, "bytes_base")?.unwrap_or(0);
    let grande = decimal_mayor_que_u128(pend_txt, u128::MAX);
    let pendiente = if grande { u128::MAX } else { pend_txt.parse::<u128>().map_err(|_| "pendiente fuera de representación")? };
    let mem1 = mem_ventana(retenido, bv, bm, bb, 1).ok_or("Mem(1) fuera de representación o ancho por entero nulo")?;
    match ventana_win9(m, retenido, bv, bm, bb, pendiente)? {
        VentanaWin9::Suspendida => Ok(format!(r#"{{"estado":"SUSPENDIDA","cantidad":"0","mem1":"{mem1}","motivo":"M < Mem(1): estado congelado"}}"#)),
        VentanaWin9::Concedida(w) => {
            let memw = mem_ventana(retenido, bv, bm, bb, w).ok_or("Mem(w) fuera de representación")?;
            Ok(format!(r#"{{"estado":"VENTANA","cantidad":"{w}","mem1":"{mem1}","mem":"{memw}"}}"#))
        }
    }
}

/// 2^k
fn pot2(k: u64) -> Nat { let mut x = Nat::uno(); for _ in 0..k { x = x.shl1(); } x }

fn menor(a: &Nat, b: &Nat) -> bool { a.cmp(b) == std::cmp::Ordering::Less }
fn mayor(a: &Nat, b: &Nat) -> bool { a.cmp(b) == std::cmp::Ordering::Greater }

/// VENT-1 (versión 2): anchos [w_B,0, w_B,1, …] con w_B,d = ⌈β(⌊hi^(1/2^(d+1))⌋)/8⌉, mientras la raíz sea ≥ 2.
/// D = número de niveles hasta una raíz < 4 = cantidad de raíces iteradas u_0 = ⌊√hi⌋, u_{d+1} = ⌊√u_d⌋ que son ≥ 4.
pub(crate) fn anchos_tvent(hi: &Nat) -> (Vec<u128>, usize) {
    let mut v = Vec::new();
    let mut d = 0usize;
    let mut u = hi.isqrt();                       // ⌊hi^(1/2^(d+1))⌋ con d = 0
    while !menor(&u, &Nat(vec![2])) {
        v.push(((u.bits() as u128) + 7) / 8);
        if !menor(&u, &Nat(vec![4])) { d += 1; }
        u = u.isqrt();
    }
    if v.is_empty() { v.push(1); }
    (v, d)
}

/// γ = Σ_{d=1..D} (b_p + w_B,d) + c bytes por entero de lote (VENT-2).
fn gamma_tvent(anchos: &[u128], d: usize, c: u128) -> u128 {
    let b_p = anchos[0];
    let mut g = c;
    for dd in 1..=d { g += b_p + anchos[dd.min(anchos.len() - 1)]; }
    g
}

#[derive(Clone, Debug)]
pub(crate) struct PlanV2 {
    pub w_b: u128,
    pub d: usize,
    pub c: u128,
    pub rho: u128,
    pub lote: Nat,
    pub l: Nat,
    pub w: Nat,
    pub mem1: Nat,
    pub mem: Nat,
}

/// VENT-2: Mem(w) = w_B·w + ρ·(⌊w/2⌋ + 1) + L, con ρ = ⌈β(hi)/8⌉ constante.
fn mem_v2(w_b: u128, rho: u128, l: &Nat, w: &Nat) -> Nat {
    let mitad = w.shr1().add(&Nat::uno());
    Nat::de_u128(w_b).mul(w).add(&Nat::de_u128(rho).mul(&mitad)).add(l)
}

/// VENT-3: X = M − L − ρ; w_par = 2·⌊X/(2·w_B + ρ)⌋; w_impar = 2·⌊(X − w_B)/(2·w_B + ρ)⌋ + 1; w = máx(w_par, w_impar).
/// Devuelve 0 si X < w_B (⇔ M < Mem(1), P2): no hay ventana.
fn w_vent3(m: &Nat, l: &Nat, w_b: u128, rho: u128) -> Nat {
    let lr = l.add(&Nat::de_u128(rho));
    let x = match m.sub(&lr) { Some(x) => x, None => return Nat::cero() };
    let wb = Nat::de_u128(w_b);
    if menor(&x, &wb) { return Nat::cero(); }                 // exige X ≥ w_B
    let delta = Nat::de_u128(2 * w_b + rho);
    let (q, _) = x.divmod(&delta);
    let par = q.mul_u32(2);
    let (q2, _) = x.sub(&wb).unwrap().divmod(&delta);
    let impar = q2.mul_u32(2).add(&Nat::uno());
    if mayor(&impar, &par) { impar } else { par }
}

/// VENT-1 … VENT-3 (versión 2). l_fijo = retenido + estado congelado residente (P5); lote = Some(ℓ) fijo, None ⇒ ℓ = w.
pub(crate) fn plan_v2(hi: &Nat, k: &Nat, m: &Nat, l_fijo: &Nat, lote: Option<&Nat>) -> Result<Option<PlanV2>, &'static str> {
    if menor(hi, &Nat(vec![2])) { return Err("hi no es un entero ≥ 2"); }
    let (anchos, d) = anchos_tvent(hi);
    let w_b = anchos[0];
    let rho = ((hi.bits().max(1) as u128) + 7) / 8;            // ρ = ⌈β(hi)/8⌉
    let c = ((k.bits().max(1) as u128) + 7) / 8;
    let gamma = gamma_tvent(&anchos, d, c);
    let (l_base, w_b_ef) = match lote {
        Some(le) => (l_fijo.add(&Nat::de_u128(gamma).mul(le)), w_b),
        None => (l_fijo.clone(), w_b.checked_add(gamma).ok_or("ancho por entero fuera de representación")?),
    };
    let mem1 = mem_v2(w_b_ef, rho, &l_base, &Nat::uno());
    let w = w_vent3(m, &l_base, w_b_ef, rho);
    if w.es_cero() || mayor(&mem1, m) { return Ok(None); }    // P2: M ≥ Mem(1)
    let lote_f = match lote { Some(le) => le.clone(), None => w.clone() };
    let l = l_fijo.add(&Nat::de_u128(gamma).mul(&lote_f));
    let mem = mem_v2(w_b, rho, &l, &w);
    Ok(Some(PlanV2 { w_b, d, c, rho, lote: lote_f, l, w, mem1, mem }))
}

fn decimal_nat(c: &BTreeMap<String, String>, clave: &str) -> Result<Nat, String> {
    Nat::de_decimal(c.get(clave).ok_or_else(|| format!("falta {clave}"))?).ok_or_else(|| format!("{clave} no es un entero exacto"))
}
fn decimal_nat_opcional(c: &BTreeMap<String, String>, clave: &str) -> Result<Option<Nat>, String> {
    match c.get(clave).map(|s| s.as_str()) {
        None | Some("") => Ok(None),
        Some(s) => Nat::de_decimal(s).map(Some).ok_or_else(|| format!("{clave} no es un entero exacto")),
    }
}

// T-VENT versión 2 por la ABI, operación «ventana» con «hi».
//   Demanda: hi [, lo], pendiente (= K), memoria (= M) [, retenido] [, lote (= ℓ fijo; sin él, ℓ = w)] [, paginas_ram].
//   Respuesta: {"estado":"VENTANA","cantidad":w,"w_b","niveles":D,"c","rho","lote":ℓ,"l":L,"mem1","mem","ventanas":E}
//              o {"estado":"SUSPENDIDA","cantidad":"0","mem1","motivo":"M < Mem(1): estado congelado"}.
//   Sin «hi»: forma anterior WIN-9 (compatibilidad con demandas ya emitidas).
fn op_ventana_v2(c: &BTreeMap<String, String>, hi: &str) -> Result<String, String> {
    let hi_n = Nat::de_decimal(hi).ok_or("hi no es un entero exacto")?;
    if let Some(lo) = decimal_nat_opcional(c, "lo")? {
        if hi_n.sub(&lo).map_or(true, |k| k.es_cero()) { return Err("premisa K = hi − lo ≥ 1 no satisfecha".into()); }
        // P1 (lo ≥ 2) es premisa de la conservación (punto 3). Si lo < 2, los enteros 0 y 1 son unidades:
        // la ventana se concede igual y la conservación es primos + compuestos + unidades = ancho.
    }
    let k = decimal_nat(c, "pendiente")?;
    let m = decimal_nat(c, "memoria")?;
    let ret = decimal_nat_opcional(c, "retenido")?.unwrap_or_else(Nat::cero);
    let pag = decimal_nat_opcional(c, "paginas_ram")?.unwrap_or_else(Nat::cero);
    let lote = decimal_nat_opcional(c, "lote")?;
    if let Some(le) = &lote { if le.es_cero() { return Err("lote nulo".into()); } }
    let l_fijo = ret.add(&pag);
    match plan_v2(&hi_n, &k, &m, &l_fijo, lote.as_ref()).map_err(|e| e.to_string())? {
        None => {
            let mem1 = mem1_v2(&hi_n, &k, &l_fijo, lote.as_ref());
            Ok(format!(r#"{{"estado":"SUSPENDIDA","cantidad":"0","mem1":"{}","motivo":"M < Mem(1): estado congelado"}}"#, mem1.decimal()))
        }
        Some(p) => {
            let e = if k.es_cero() { Nat::cero() } else { let (q, r) = k.divmod(&p.w); if r.es_cero() { q } else { q.add(&Nat::uno()) } };
            Ok(format!(r#"{{"estado":"VENTANA","cantidad":"{}","w_b":"{}","niveles":"{}","c":"{}","rho":"{}","lote":"{}","l":"{}","mem1":"{}","mem":"{}","ventanas":"{}"}}"#,
                p.w.decimal(), p.w_b, p.d, p.c, p.rho, p.lote.decimal(), p.l.decimal(), p.mem1.decimal(), p.mem.decimal(), e.decimal()))
        }
    }
}

/// Mem(1) para informar la suspensión.
fn mem1_v2(hi: &Nat, k: &Nat, l_fijo: &Nat, lote: Option<&Nat>) -> Nat {
    let (anchos, d) = anchos_tvent(hi);
    let w_b = anchos[0];
    let rho = ((hi.bits().max(1) as u128) + 7) / 8;
    let c = ((k.bits().max(1) as u128) + 7) / 8;
    let gamma = gamma_tvent(&anchos, d, c);
    match lote {
        Some(le) => mem_v2(w_b, rho, &l_fijo.add(&Nat::de_u128(gamma).mul(le)), &Nat::uno()),
        None => mem_v2(w_b + gamma, rho, l_fijo, &Nat::uno()),
    }
}

/// VENT-4: j_q en [s, e). None si q² ≥ e (q no marca en la ventana) o q < 2.
fn j_q(s: &Nat, e: &Nat, q: &Nat) -> Option<Nat> {
    if q.cmp(&Nat(vec![2])) == std::cmp::Ordering::Less { return None; }
    let q2 = q.mul(q);
    if q2.cmp(e) != std::cmp::Ordering::Less { return None; }
    if q2.cmp(s) != std::cmp::Ordering::Greater { let (_, r) = s.divmod(q); return Some(if r.es_cero() { Nat::cero() } else { q.sub(&r).unwrap() }); }
    q2.sub(s)
}

fn es_primo_nat(n: &Nat) -> bool {
    if n.cmp(&Nat(vec![2])) == std::cmp::Ordering::Less { return false; }
    let mut d = Nat(vec![2]);
    while d.mul(&d).cmp(n) != std::cmp::Ordering::Greater {
        if n.divmod(&d).1.es_cero() { return false; }
        d = d.add(&Nat::uno());
    }
    true
}

/// VENT-5: Op(s, e) exacto, y π(⌊√(e−1)⌋). Recorre los q primos con q² < e.
pub(crate) fn op_ventana_tvent(s_dec: &str, e_dec: &str) -> Result<(Nat, Nat), &'static str> {
    let s = Nat::de_decimal(s_dec).ok_or("s no es un entero exacto")?;
    let e = Nat::de_decimal(e_dec).ok_or("e no es un entero exacto")?;
    let ancho = e.sub(&s).ok_or("e < s")?;
    if ancho.es_cero() { return Err("ventana vacía"); }
    let mut op = Nat::cero();
    let mut pi = Nat::cero();
    let mut q = Nat(vec![2]);
    while q.mul(&q).cmp(&e) == std::cmp::Ordering::Less {
        if es_primo_nat(&q) {
            pi = pi.add(&Nat::uno());
            if let Some(j) = j_q(&s, &e, &q) {
                if j.cmp(&ancho) == std::cmp::Ordering::Less {
                    let (k, _) = ancho.sub(&Nat::uno()).unwrap().sub(&j).unwrap().divmod(&q);
                    op = op.add(&k).add(&Nat::uno());
                }
            }
        }
        q = q.add(&Nat::uno());
    }
    Ok((op.add(&pi), pi))
}

/// VENT-6: t(n) = ⌊(n − lo)/w⌋, s_t = lo + t·w, e_t = min(s_t + w, hi).
pub(crate) fn localizar_tvent(lo_dec: &str, hi_dec: &str, n_dec: &str, w_dec: &str) -> Result<(Nat, Nat, Nat), &'static str> {
    let lo = Nat::de_decimal(lo_dec).ok_or("lo no es un entero exacto")?;
    let hi = Nat::de_decimal(hi_dec).ok_or("hi no es un entero exacto")?;
    let n = Nat::de_decimal(n_dec).ok_or("n no es un entero exacto")?;
    let w = Nat::de_decimal(w_dec).ok_or("w no es un entero exacto")?;
    if w.es_cero() { return Err("w nulo"); }
    if n.cmp(&lo) == std::cmp::Ordering::Less || n.cmp(&hi) != std::cmp::Ordering::Less { return Err("n fuera de [lo, hi)"); }
    let (t, _) = n.sub(&lo).unwrap().divmod(&w);
    let st = lo.add(&w.mul(&t));
    let et = { let x = st.add(&w); if x.cmp(&hi) == std::cmp::Ordering::Greater { hi } else { x } };
    Ok((t, st, et))
}

/// Op(V) de VENT-5 sobre V = [s, e): marcas + π(⌊√(e − 1)⌋) cuentas.
fn op_v(s: &Nat, e: &Nat) -> Result<Nat, &'static str> {
    if !menor(s, e) { return Ok(Nat::cero()); }
    Ok(op_ventana_tvent(&s.decimal(), &e.decimal())?.0)
}

/// 6a: C_d(a, b) = Σ sobre las ventanas V de ℓ enteros de [a, b) de [ Op(V) + C_{d+1}(2, ⌊√(e_V − 1)⌋ + 1) ], C_{D+1} = 0.
/// por_nivel[d − 1] acumula Σ Op(V) de las ventanas del nivel d (= Op_d).
fn c_nivel(a: &Nat, b: &Nat, lote: &Nat, nivel: usize, por_nivel: &mut Vec<Nat>) -> Result<Nat, &'static str> {
    let mut total = Nat::cero();
    let mut s = a.clone();
    while menor(&s, b) {
        let e = { let x = s.add(lote); if menor(&x, b) { x } else { b.clone() } };
        let opv = op_v(&s, &e)?;
        if por_nivel.len() < nivel { por_nivel.resize(nivel, Nat::cero()); }
        por_nivel[nivel - 1] = por_nivel[nivel - 1].add(&opv);
        total = total.add(&opv);
        // nivel siguiente: primos ≤ ⌊√(e_V − 1)⌋; si esa raíz es < 4, los primos base son ≤ 3 (nivel 0, sin criba)
        let u = e.sub(&Nat::uno()).unwrap().isqrt();
        if !menor(&u, &Nat(vec![4])) {
            let sub = c_nivel(&Nat(vec![2]), &u.add(&Nat::uno()), lote, nivel + 1, por_nivel)?;
            total = total.add(&sub);
        }
        s = e;
    }
    Ok(total)
}

/// VENT-5 (versión 2): (Op_0, [Op_1 … Op_D], Op_total) para W = [s, e), ventanas de base de ℓ enteros.
/// Σ_d Op_d(W_t) = C_1(2, ⌊√(e_t − 1)⌋ + 1).
pub(crate) fn op_total_tvent(s: &Nat, e: &Nat, lote: &Nat) -> Result<(Nat, Vec<Nat>, Nat), &'static str> {
    if lote.es_cero() { return Err("lote nulo"); }
    if !menor(s, e) { return Err("ventana vacía"); }
    let op0 = op_v(s, e)?;
    let mut niveles = Vec::new();
    let mut suma = Nat::cero();
    let u0 = e.sub(&Nat::uno()).unwrap().isqrt();
    if !menor(&u0, &Nat(vec![4])) { suma = c_nivel(&Nat(vec![2]), &u0.add(&Nat::uno()), lote, 1, &mut niveles)?; }
    let total = op0.add(&suma);
    Ok((op0, niveles, total))
}

//   op_ventana  {"s","e" [,"lote"]} → {"estado":"OP","op":Op_0,"pi","niveles":[Op_1,…],"op_total":Op_total}   (VENT-5 v2)
fn op_op_ventana(c: &BTreeMap<String, String>) -> Result<String, String> {
    let s = decimal_nat(c, "s")?;
    let e = decimal_nat(c, "e")?;
    let lote = decimal_nat_opcional(c, "lote")?.unwrap_or_else(Nat::uno);
    let (op0, niv, tot) = op_total_tvent(&s, &e, &lote).map_err(|x| x.to_string())?;
    let (_, pi) = op_ventana_tvent(&s.decimal(), &e.decimal()).map_err(|x| x.to_string())?;
    let lista: Vec<String> = niv.iter().map(|x| format!("\"{}\"", x.decimal())).collect();
    Ok(format!(r#"{{"estado":"OP","op":"{}","pi":"{}","niveles":[{}],"op_total":"{}"}}"#, op0.decimal(), pi.decimal(), lista.join(","), tot.decimal()))
}
//   ventana_de  {"lo","hi","n","w"} → {"estado":"VENTANA_DE","t","s","e"}            (VENT-6)
fn op_ventana_de(c: &BTreeMap<String, String>) -> Result<String, String> {
    let (t, s, e) = localizar_tvent(c.get("lo").ok_or("falta lo")?, c.get("hi").ok_or("falta hi")?, c.get("n").ok_or("falta n")?, c.get("w").ok_or("falta w")?).map_err(|e| e.to_string())?;
    Ok(format!(r#"{{"estado":"VENTANA_DE","t":"{}","s":"{}","e":"{}"}}"#, t.decimal(), s.decimal(), e.decimal()))
}

#[cfg(test)]
mod pruebas_t_vent {
    use super::*;
    fn n(x: u128) -> Nat { Nat::de_u128(x) }
    fn d(x: &Nat) -> String { x.decimal() }
    fn beta(x: u128) -> u128 { (128 - x.max(1).leading_zeros()) as u128 }
    fn cb8(x: u128) -> u128 { (beta(x) + 7) / 8 }

    #[test]
    fn anchos_y_niveles_v21() {
        let (a, dd) = anchos_tvent(&n(447698890));
        assert_eq!(a[0], 2);            // ⌊√hi⌋ = 21158, β = 15, ⌈15/8⌉ = 2
        assert_eq!(dd, 3);              // 21158 → 145 → 12 → 3
        let (a, _) = anchos_tvent(&pot2(256));
        assert_eq!(a[0], 17);           // ⌊√2^256⌋ = 2^128, β = 129, ⌈129/8⌉ = 17: sin tope
    }

    #[test]
    fn vent3_contraejemplo_forma_cerrada() {
        // w_B = 1, ρ = 2, X = 5: la forma cerrada ⌊2X/(2w_B+ρ)⌋ = 2; el máximo exacto es 3
        assert_eq!(2 * 5 / (2 * 1 + 2), 2);
        let l = 10u128; let m = 5 + l + 2;
        assert_eq!(d(&w_vent3(&n(m), &n(l), 1, 2)), "3");
    }

    #[test]
    fn vent3_par_impar_exhaustivo() {
        // VENT-3 par/impar frente a búsqueda directa, con ρ = ⌈β(hi)/8⌉ y ℓ fijo = 1
        for hi in [10u128, 1000, 447698890, 1 << 40, 1 << 64] {
            let hin = n(hi); let k = n(hi - 2);
            let (anchos, dd) = anchos_tvent(&hin);
            let rho = cb8(hi);
            let l = gamma_tvent(&anchos, dd, cb8(hi - 2));
            let memf = |w: u128| anchos[0] * w + rho * (w / 2 + 1) + l;
            for m in (1..=4000u128).chain([1 << 16, 1 << 20, 12345789]) {
                let p = plan_v2(&hin, &k, &n(m), &n(0), Some(&Nat::uno())).unwrap();
                let mut best = 0u128; let mut v = 1u128;
                while memf(v) <= m { best = v; v += 1; }
                match p {
                    Some(p) => { assert_eq!(d(&p.w), best.to_string(), "hi={hi} M={m}"); assert_eq!(p.rho, rho); }
                    None => assert_eq!(best, 0, "hi={hi} M={m}"),
                }
                // P2: X ≥ w_B ⇔ M ≥ Mem(1)
                let mem1 = memf(1);
                assert_eq!(m >= mem1, best >= 1, "P2 hi={hi} M={m}");
            }
        }
    }

    #[test]
    fn vent3_lote_igual_w() {
        for m in [100u128, 5000, 1 << 20, 1 << 30] {
            let (hin, k) = (n(447698890), n(447697125));
            if let Some(p) = plan_v2(&hin, &k, &n(m), &n(1000), None).unwrap() {
                let w = d(&p.w).parse::<u128>().unwrap();
                assert_eq!(d(&p.lote), d(&p.w));
                assert!(!mayor(&p.mem, &n(m)), "Mem(w) ≤ M");
                // w + 1 con ℓ = w + 1 no cabe
                let (anchos, dd) = anchos_tvent(&hin);
                let g = gamma_tvent(&anchos, dd, cb8(447697125));
                let l1 = 1000 + g * (w + 1);
                let rho = cb8(447698890);
                assert!(anchos[0] * (w + 1) + rho * ((w + 1) / 2 + 1) + l1 > m, "w+1 no admisible, M={m}");
            }
        }
    }

    #[test]
    fn vent_premisa_suspension_v21() {
        assert!(plan_v2(&n(447698890), &n(10), &n(1), &n(0), None).unwrap().is_none());
        let s = core_despachar("ventana", r#"{"hi":"447698890","pendiente":"10","memoria":"1"}"#);
        assert!(s.contains("SUSPENDIDA") && s.contains("congelado"), "{s}");
        let r = core_despachar("ventana", r#"{"hi":"447698890","lo":"1","pendiente":"447697125","memoria":"1073741824","retenido":"103898289"}"#);
        assert!(r.contains(r#""estado":"VENTANA""#), "{r}");
        let big = "1".to_string() + &"0".repeat(60);
        let g = core_despachar("ventana", &format!(r#"{{"hi":"{big}","lo":"2","pendiente":"{big}","memoria":"{big}","retenido":"0"}}"#));
        assert!(g.contains(r#""estado":"VENTANA""#), "{g}");   // hi, K y M más allá de u128: precisión arbitraria
    }

    // recorrido real: cuenta cada escritura de marca
    fn primos_u(lim: u64) -> Vec<u64> { (2..=lim).filter(|&q| es_primo_nat(&n(q as u128))).collect() }
    fn isqrt_u(x: u64) -> u64 { let mut r = (x as f64).sqrt() as u64; while (r + 1) * (r + 1) <= x { r += 1; } while r * r > x { r -= 1; } r }
    /// criba real de [s, e): devuelve (compuesto?, marcas escritas, π(⌊√(e−1)⌋))
    fn criba_real(s: u64, e: u64) -> (Vec<bool>, u64, u64) {
        let mut c = vec![false; (e - s) as usize]; let mut marcas = 0; let mut pi = 0;
        for q in primos_u(e) { if q * q >= e { break; } pi += 1;
            let j = if q * q <= s { (q - s % q) % q } else { q * q - s };
            let mut x = j; while x < e - s { c[x as usize] = true; marcas += 1; x += q; } }
        (c, marcas, pi)
    }
    /// recorrido real de la producción por niveles (6a): para cada ventana V de ℓ enteros de [a, b),
    /// criba V contando marcas + cuentas, y repite en el nivel siguiente sobre [2, ⌊√(e_V−1)⌋ + 1).
    fn niveles_real(a: u64, b: u64, lote: u64, nivel: usize, por: &mut Vec<u64>) -> u64 {
        let mut total = 0; let mut s = a;
        while s < b {
            let e = (s + lote).min(b);
            let (_, marcas, pi) = criba_real(s, e);
            let opv = marcas + pi;
            if por.len() < nivel { por.resize(nivel, 0); }
            por[nivel - 1] += opv;
            total += opv;
            let u = isqrt_u(e - 1);
            if u >= 4 { total += niveles_real(2, u + 1, lote, nivel + 1, por); }
            s = e;
        }
        total
    }

    #[test]
    fn vent5_y_op_total_recursivo_contra_recorrido_real() {
        for &(s, e, lote) in &[(2u64, 50u64, 5u64), (100, 137, 7), (1000, 1001, 3), (99991, 100300, 100), (5, 6, 1), (48, 60, 4), (2, 20000, 300), (1000003, 1005000, 50)] {
            let (_, marcas, pi) = criba_real(s, e);
            let (op0, niv, tot) = op_total_tvent(&n(s as u128), &n(e as u128), &n(lote as u128)).unwrap();
            assert_eq!(d(&op0), (marcas + pi).to_string(), "Op_0 [{s},{e})");
            let mut por = Vec::new();
            let u0 = isqrt_u(e - 1);
            let suma = if u0 >= 4 { niveles_real(2, u0 + 1, lote, 1, &mut por) } else { 0 };
            let calc: Vec<String> = niv.iter().map(d).collect();
            let rr: Vec<String> = por.iter().map(|x| x.to_string()).collect();
            assert_eq!(calc, rr, "Op_d [{s},{e}) ℓ={lote}");
            assert_eq!(d(&tot), (marcas + pi + suma).to_string(), "Op_total [{s},{e})");
        }
    }

    #[test]
    fn vent_correccion_local_y_conservacion() {
        let (lo, hi, w) = (2u64, 20000u64, 777u64);
        let mut s = lo; let mut suma = 0u64; let mut ventanas = 0u64;
        while s < hi {
            let e = (s + w).min(hi);
            let (c, _, _) = criba_real(s, e);
            let (mut at, mut ot) = (0, 0);
            for (i, &m) in c.iter().enumerate() {
                let x = s + i as u64;
                let primo = es_primo_nat(&n(x as u128));
                assert_eq!(!m, primo, "n = {x}");
                if primo { at += 1; } else { ot += 1; }
            }
            assert_eq!(at + ot, e - s);
            suma += e - s; ventanas += 1; s = e;
        }
        assert_eq!(suma, hi - lo);
        assert_eq!(ventanas, (hi - lo + w - 1) / w);
    }

    #[test]
    fn win9_compatibilidad() {
        let r = core_despachar("ventana", r#"{"pendiente":"447697125","memoria":"268435456","retenido":"99898873","bytes_ventana":"1","bytes_marcas":"1","bytes_base":"9"}"#);
        assert!(r.contains(r#""cantidad":"15321507""#), "{r}");
    }
}

// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
// ▓ ABI UNIVERSAL — ÚNICA PUERTA DE ENTRADA A CORE
// ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
//
// core_call es la única función que el adaptador universal (core/AARC_adapter.hpp)
// invoca. Recibe el nombre de la operación y su demanda (objeto JSON plano: cada
// valor es una cadena decimal o un booleano), ejecuta la función de CORE que
// corresponde y devuelve un objeto JSON con "estado".
//
//   acoplamiento  Integridad del acoplamiento módulo ↔ CORE. NO autoriza operaciones
//                 matemáticas: CORE administra cómo se ejecuta el cálculo (memoria,
//                 recursos, segmentación, continuidad); el motor matemático decide su resultado.
//                 Respuesta: {"estado":"ACOPLADO"}
//   cap_dinamica  La malla física depende de la demanda y de la memoria.
//                 La dimensión y G lógica se transportan en decimal.
//   segmento      T-CCAC-04. El cursor exacto permanece en el consumidor.
//                 Capacidad cero suspende el tramo, sin dictamen matemático.
//   ventana       T-VENT versión 2 (VENT-1 … VENT-3), con «hi»: w = máx{ w ≥ 1 : Mem(w) ≤ M },
//                 Mem(w) = w_B·w + ρ(w)·(⌊w/2⌋ + 1) + L, constante en el intervalo.
//                 Demanda: hi [, lo], pendiente, memoria [, retenido, lote, paginas_ram].
//                 Sin «hi»: forma anterior WIN-9.
//                 M < Mem(1) ⇒ {"estado":"SUSPENDIDA","cantidad":"0"}: estado congelado.
//   op_ventana    T-VENT / VENT-5. Op_0(s, e) y Op_total con los niveles de primos base. Demanda: s, e [, lote].
//   ventana_de    T-VENT / VENT-6. t(n) = ⌊(n − lo)/w⌋ y [s_t, e_t). Demanda: lo, hi, n, w.
use std::ffi::{CStr, CString};
use std::os::raw::c_char;

fn campos_planos(texto: &str) -> Option<BTreeMap<String, String>> {
    let b: Vec<char> = texto.chars().collect();
    let mut i = 0usize;
    let saltar = |i: &mut usize| while *i < b.len() && b[*i].is_whitespace() { *i += 1; };
    saltar(&mut i);
    if b.get(i) != Some(&'{') { return None; }
    i += 1;
    let mut campos = BTreeMap::new();
    loop {
        saltar(&mut i);
        match b.get(i) {
            Some('}') => {
                i += 1;
                saltar(&mut i);
                return (i==b.len()).then_some(campos);
            }
            Some(',') if !campos.is_empty() => {
                i += 1;
                saltar(&mut i);
                if b.get(i)!=Some(&'"') {return None;}
            }
            Some('"') if campos.is_empty() => {}
            _ => return None,
        }
        let leer_cadena = |i: &mut usize| -> Option<String> {
            *i += 1;
            let mut s = String::new();
            while *i < b.len() && b[*i] != '"' {
                if b[*i] == '\\' { *i += 1; }
                s.push(*b.get(*i)?);
                *i += 1;
            }
            if *i >= b.len() { return None; }
            *i += 1;
            Some(s)
        };
        let clave = leer_cadena(&mut i)?;
        saltar(&mut i);
        if b.get(i) != Some(&':') { return None; }
        i += 1;
        saltar(&mut i);
        let valor = if b.get(i) == Some(&'"') {
            leer_cadena(&mut i)?
        } else {
            let inicio = i;
            while i < b.len() && !matches!(b[i], ',' | '}') && !b[i].is_whitespace() { i += 1; }
            b[inicio..i].iter().collect()
        };
        if campos.insert(clave, valor).is_some() {return None;}
    }
}

fn campo_u128(c: &BTreeMap<String, String>, clave: &str) -> Result<u128, String> {
    c.get(clave)
        .ok_or_else(|| format!("falta {clave}"))?
        .parse::<u128>()
        .map_err(|_| format!("{clave} no es un entero exacto"))
}

fn campo_opcional_u128(c: &BTreeMap<String, String>, clave: &str) -> Result<Option<u128>, String> {
    match c.get(clave).map(|s| s.as_str()) {
        None | Some("") => Ok(None),
        Some(s) => s.parse::<u128>().map(Some).map_err(|_| format!("{clave} no es un entero exacto")),
    }
}

fn texto_json(s: &str) -> String {
    let mut o = String::from("\"");
    for ch in s.chars() {
        match ch { '"' => o.push_str("\\\""), '\\' => o.push_str("\\\\"), '\n' => o.push_str("\\n"), c => o.push(c) }
    }
    o.push('"');
    o
}

fn denegada(motivo: &str) -> String {
    format!("{{\"estado\":\"DENEGADA\",\"motivo\":{}}}", texto_json(motivo))
}

// Integridad del acoplamiento: CORE responde y está enlazado. No autoriza ni veta
// ninguna operación matemática; solo administra cómo se ejecuta el cálculo.
fn op_acoplamiento(_c: &BTreeMap<String, String>) -> Result<String, String> {
    Ok("{\"estado\":\"ACOPLADO\"}".to_string())
}

// Decimal identifiers never enter the physical resource counters.
fn magnitud_decimal<'a>(s: &'a str) -> Result<&'a str,String> {
    if !s.bytes().all(|b| b.is_ascii_digit()) {return Err("magnitud inválida".into());}
    let n=s.trim_start_matches('0');
    if n.is_empty() {return Err("magnitud nula".into());}
    Ok(n)
}

// T-CCAC-04. One physical batch. The caller owns its arbitrary-precision cursor.
fn op_segmento(c:&BTreeMap<String,String>)->Result<String,String>{
    let pending=campo_u128(c,"pendiente")?;
    let limit=campo_opcional_u128(c,"capacidad")?.unwrap_or(pending);
    let mut available=limit.min(pending);
    // Calibrate on a single indivisible operation. A host interval schedules
    // batches only, it never ends a proof or prescribes a time budget.
    if let Some(samples)=campo_opcional_u128(c,"observados")? {
        let elapsed=campo_u128(c,"duracion_ns")?;
        let interval=campo_u128(c,"intervalo_ns")?;
        let rate=if samples==0 {1} else if elapsed==0 || interval==0 {
            samples.saturating_mul(2)
        } else {
            (interval.saturating_mul(samples)/elapsed).max(1)
        };
        available=available.min(rate);
    }
    if let Some(bytes)=campo_opcional_u128(c,"memoria")? {
        let fixed=campo_u128(c,"fijo")?;
        let unit=campo_u128(c,"unidad")?;
        let caps=[("memoria".into(),bytes)].into_iter().collect();
        let demand=[("memoria".into(),DemandaLineal{fijo:fixed,por_unidad:unit})].into_iter().collect();
        available=cap_dinamica(&caps,&demand,available);
    }
    let count=if available==0 {0} else {
        segmentos(&Dominio::nuevo(0,pending)?,available).next().ok_or("segmento vacío")?.magnitud()
    };
    let state=if count==0 {"SUSPENDIDA"} else {"SEGMENTO"};
    Ok(format!(r#"{{"estado":"{state}","cantidad":"{count}"}}"#))
}

fn op_cap_dinamica(c:&BTreeMap<String,String>)->Result<String,String>{
    let mb=campo_u128(c,"memoria_mb")?;
    let memory=if mb==0 {campo_u128(c,"memoria_total")?}   // M es la capacidad comunicada, sin fracción
        else {mb.checked_mul(1<<20).ok_or("memoria fuera de representación")?};
    let canvas=memoria_buffers(campo_u128(c,"ancho")?,campo_u128(c,"alto")?,
        campo_u128(c,"bytes_pixel")?,1).ok_or("búfer fuera de representación")?;
    let unit=campo_u128(c,"bytes_celda")?;
    if unit==0 {return Err("demanda por región nula".into());}
    let fixed=canvas.checked_add(campo_u128(c,"bytes_fijo")?).ok_or("demanda fuera de representación")?;
    let caps=[("memoria".into(),memory)].into_iter().collect();
    let demand=[("memoria".into(),DemandaLineal{fijo:fixed,por_unidad:unit})].into_iter().collect();
    let max_cells=cap_dinamica(&caps,&demand,u128::MAX);
    let physical=busqueda_binaria_magnitud(u32::MAX as u128,|g| g.pow(3)<=max_cells);
    if physical==0 {return Ok(r#"{"estado":"SUSPENDIDA","motivo":"memoria insuficiente para una región"}"#.into());}
    let optional=|key:&str| c.get(key).filter(|s|!s.is_empty()).map(|s|magnitud_decimal(s)).transpose();
    let dim=optional("dimension")?.ok_or("falta dimensión")?;
    let auto=physical.min(dim.parse().unwrap_or(u128::MAX)).to_string();
    let logical=optional("solicitado")?.unwrap_or(&auto);
    let draw=physical.min(dim.parse().unwrap_or(u128::MAX))
        .min(logical.parse().unwrap_or(u128::MAX))
        .min(optional("dibujo")?.and_then(|d|d.parse().ok()).unwrap_or(u128::MAX));
    let grouped=logical!=draw.to_string();
    Ok(format!(r#"{{"estado":"CONCEDIDA","logical":"{logical}","draw":"{draw}","grouped":{grouped},"memoria":"{memory}"}}"#))
}


// ═════════════════════════════════════════════════════════════════
// T-CAS · ADMINISTRACIÓN DE CAPACIDAD Y COSTES — AUTORIDAD ÚNICA EN CORE
// Traslado del T-CAS que residía en la interfaz (index.html, <script id="ttac-cas">):
// la interfaz solo lee del entorno la medida cruda (sonda que toca páginas, o la
// concesión de un proveedor) y la comunica; M, lo retenido, el tipo del acumulador,
// la ventana (VENT-3), las etapas E = ⌈K/w⌉, la capacidad gráfica y las cotas de
// ruta del Laboratorio se deciden aquí.
// M es la capacidad comunicada por el entorno, sin fracción ni tope escrito a mano.
// ═════════════════════════════════════════════════════════════════

/// Estado de recursos de CORE: última medida comunicada por el adaptador de plataforma.
static TCAS_MEDIDA: std::sync::Mutex<Option<Nat>> = std::sync::Mutex::new(None);
static TCAS_CONCEDIDA: std::sync::Mutex<Option<Option<Nat>>> = std::sync::Mutex::new(None);

fn tcas_guardar_medida(m: Nat) { if let Ok(mut g) = TCAS_MEDIDA.lock() { *g = Some(m); } }
fn tcas_medida() -> Nat { TCAS_MEDIDA.lock().ok().and_then(|g| g.clone()).unwrap_or_else(Nat::cero) }

/// bytes por elemento de los tipos de arreglo de la ruta (tamaño del tipo, no política)
fn tcas_bytes_tipo(t: &str) -> Option<u128> {
    match t { "u8" => Some(1), "u16" => Some(2), "u32" | "f32" => Some(4), "f64" | "u64" => Some(8), _ => None }
}

/// M vigente: concesión del proveedor si la hay; si no, la medida comunicada.
fn tcas_m(c: &BTreeMap<String, String>) -> Result<Nat, String> {
    if let Some(m) = decimal_nat_opcional(c, "medida")? { tcas_guardar_medida(m); }
    if let Some(p) = c.get("concedida") {
        let v = if p.is_empty() { None } else { Some(Nat::de_decimal(p).ok_or("concedida no es un entero exacto")?) };
        if let Ok(mut g) = TCAS_CONCEDIDA.lock() { *g = Some(v); }
    }
    if let Some(Some(p)) = TCAS_CONCEDIDA.lock().ok().and_then(|g| g.clone()) { return Ok(p); }
    Ok(tcas_medida())
}

fn tcas_pot(b: &Nat, m: u64) -> Nat { let mut r = Nat::uno(); for _ in 0..m { r = r.mul(b); } r }
fn tcas_u(x: u128) -> Nat { Nat::de_u128(x) }
fn tcas_num(n: &Nat) -> String { n.decimal() }

/// tcas_recursos — demanda: medida [, concedida] (bytes, decimales). Registra la medida del entorno.
///   Respuesta: {"estado":"RECURSOS","M","medida","fuente"}
fn op_tcas_recursos(c: &BTreeMap<String, String>) -> Result<String, String> {
    let m = tcas_m(c)?;
    let fuente = if matches!(TCAS_CONCEDIDA.lock().ok().and_then(|g| g.clone()), Some(Some(_))) { "proveedor" } else { "medida del entorno" };
    Ok(format!(r#"{{"estado":"RECURSOS","M":"{}","medida":"{}","fuente":"{}"}}"#, tcas_num(&m), tcas_num(&tcas_medida()), fuente))
}

/// acumulador exacto: tipo entero suficiente para un recuento acotado por Kc.
fn tcas_acumulador(kc: &Nat) -> (&'static str, u128) {
    if !mayor(kc, &tcas_u(9007199254740991)) { ("f64", 8) }
    else if !mayor(kc, &tcas_u(u64::MAX as u128)) { ("u64", 8) }
    else { ("big", 32) }
}

/// tcas_plan — plan de etapas de la pestaña T-TAC.
///   Demanda: L, K, G, N, Kc [, b_acum] [, medida, concedida]
///   K = B³ del dominio [L, L+K); N = celdas; Kc = cota del recuento por celda.
///   Respuesta: {"estado":"PLAN"|"SUSPENDIDA", "M","S","J","A","retenido","tipo","bytes_acum","w","wn","etapas","mem1","mem","w_b","niveles","rho"}

// ═════════════════════════════════════════════════════════════════
// Coste de resolución y división óptima del trabajo (modelo del autor)
//
// Identifico tres variables fundamentales que intervienen en el coste de resolución de un problema:
// 1. Capacidad física del hardware.  2. Velocidad efectiva de procesamiento.  3. Optimización matemática del procedimiento.
//
// Sea A un problema y P(A) el conjunto de procedimientos matemáticamente equivalentes que permiten resolverlo.
// Para cada procedimiento p: N(p) cantidad de operaciones; M(p) memoria requerida; V(p,H) velocidad efectiva de
// procesamiento en el hardware H; C_aux(p,H) coste temporal auxiliar de preparación, transferencia y consolidación.
//   C(p,H) = N(p)/V(p,H) + C_aux(p,H)
//
// 1. Optimización por división del trabajo. Si una operación se divide en k partes, ejecutadas secuencialmente:
//   C_k = Σ_{i=1..k} C_i + C_div + C_union
// Existe una optimización efectiva cuando C_k < C_1. La cantidad de partes óptima:
//   k* ∈ argmín_{k ∈ K} C_k ,   K = divisiones físicamente admisibles, M(p,k) ≤ M_H.
//
// 2. Optimización matemática. Si R(p_1) = R(p_2) pero N(p_2) < N(p_1), hay reducción de trabajo aritmético.
//
// 3. Optimización física y matemática conjunta:
//   (p*,k*) ∈ argmín { C(p,k,H) : p ∈ P(A), k ∈ K(p,H), M(p,k) ≤ M_H }
// bajo la conservación R(p,k) = R(A).
//
// 4. H_1 ≠ H_2 puede implicar k*(H_1) ≠ k*(H_2), mientras que necesariamente R(A,H_1) = R(A,H_2).
//
// En el AARC: el dominio K se divide en k partes (ventanas) de ancho w = ⌈K/k⌉; N(p) = K operaciones-entero;
// V(p,H) y C_aux(p,H) los mide la sonda de coste al inicio, por ancho de ventana, igual que M_H = M.
// ═════════════════════════════════════════════════════════════════

/// Muestra medida por la sonda de coste para un ancho de ventana w (tiempos en ns):
/// t_total = tiempo de una parte completa de ancho w (asignación de c y m, lo mod q de los primos base, tamizado, marcado, recorrido y coordenadas iniciales);
/// t_proc  = tiempo del trabajo por entero dentro de esa parte (tamizado, marcado y recorrido).
#[derive(Clone, Debug)]
struct MuestraCoste { w: Nat, t_total: Nat, t_proc: Nat, t_sin_recorrido: Option<Nat> }

/// Datos de coste del hardware H medidos por la sonda: muestras por ancho, C_div y C_union (ns).
#[derive(Clone, Debug)]
struct CosteHardware { muestras: Vec<MuestraCoste>, c_div: Nat, c_union: Nat }

static TCAS_COSTE: std::sync::Mutex<Option<CosteHardware>> = std::sync::Mutex::new(None);

fn tcas_nat_u128(x: u128) -> Nat { Nat::de_u128(x) }

/// tcas_coste_sonda — registra las medidas crudas de la sonda de coste y deriva de ellas V(w,H), c0(H), C_div y C_union.
///   Demanda: muestras = "w:t_total:t_proc[:t_sin_recorrido],…"  (ns; t_sin_recorrido = la parte sin el recorrido que consolida)
///   C_div   = mín_w (t_total(w) − t_proc(w)): preparar la parte, reservar sus arreglos.
///   C_union = mín_w (t_proc(w) − t_sin_recorrido(w)): consolidar el resultado de la parte.
///   Respuesta: muestras, V(w,H) = w/t_proc(w) (milésimas de entero por ns), c0, C_div, C_union, seguir (¿medir el ancho siguiente?).
fn op_tcas_coste_sonda(c: &BTreeMap<String, String>) -> Result<String, String> {
    let txt = c.get("muestras").cloned().unwrap_or_default();
    let mut muestras = Vec::new();
    for par in txt.split(',') {
        if par.trim().is_empty() { continue; }
        let v: Vec<&str> = par.split(':').collect();
        if v.len() < 3 || v.len() > 4 { return Err("muestra de coste inválida".into()); }
        let w = Nat::de_decimal(v[0].trim()).ok_or("w inválido")?;
        let tt = Nat::de_decimal(v[1].trim()).ok_or("t_total inválido")?;
        let tp = Nat::de_decimal(v[2].trim()).ok_or("t_proc inválido")?;
        let ts = if v.len() == 4 { Nat::de_decimal(v[3].trim()) } else { None };
        if w.es_cero() || tp.es_cero() { continue; }
        muestras.push(MuestraCoste { w, t_total: tt, t_proc: tp, t_sin_recorrido: ts });
    }
    muestras.sort_by(|a, b| a.w.cmp(&b.w));
    let dif_min = |f: &dyn Fn(&MuestraCoste) -> Option<Nat>| -> Nat {
        let mut mejor: Option<Nat> = None;
        for m in &muestras { if let Some(d) = f(m) { if mejor.as_ref().map_or(true, |x| menor(&d, x)) { mejor = Some(d); } } }
        mejor.unwrap_or_else(Nat::cero)
    };
    let c_div = dif_min(&|m| Some(if mayor(&m.t_total, &m.t_proc) { m.t_total.sub(&m.t_proc).unwrap_or_else(Nat::cero) } else { Nat::cero() }));
    let c_union = dif_min(&|m| m.t_sin_recorrido.as_ref().map(|t| if mayor(&m.t_proc, t) { m.t_proc.sub(t).unwrap_or_else(Nat::cero) } else { Nat::cero() }));
    let h = CosteHardware { muestras, c_div, c_union };
    let c0 = tcas_c0(&h);
    let seguir = tcas_coste_seguir(&h.muestras);
    let mut vs = String::new();
    for m in &h.muestras {
        if !vs.is_empty() { vs.push(','); }
        let (q, _) = m.w.mul(&tcas_nat_u128(1000)).divmod(&m.t_proc);
        vs.push_str(&format!("{}:{}", m.w.decimal(), q.decimal()));
    }
    let n = h.muestras.len();
    let (cd, cu) = (h.c_div.decimal(), h.c_union.decimal());
    if let Ok(mut g) = TCAS_COSTE.lock() { *g = Some(h); }
    Ok(format!(r#"{{"estado":"COSTE","muestras":{},"V":"{}","c0":"{}","C_div":"{}","C_union":"{}","seguir":"{}"}}"#, n, vs, c0.decimal(), cd, cu, if seguir { 1 } else { 0 }))
}

/// Regla de parada de la sonda, decidida por core a partir de las muestras: se sigue midiendo mientras V(w,H) = w/t_proc(w)
/// no haya bajado, pasado su máximo, en dos anchos consecutivos (los anchos mayores ya no mejoran V).
fn tcas_coste_seguir(ms: &[MuestraCoste]) -> bool {
    let n = ms.len();
    if n < 3 { return true; }
    // V_a < V_b ⇔ w_a·t_proc_b < w_b·t_proc_a
    let menor_v = |a: &MuestraCoste, b: &MuestraCoste| menor(&a.w.mul(&b.t_proc), &b.w.mul(&a.t_proc));
    let baja = |i: usize| -> bool {
        if !menor_v(&ms[i], &ms[i - 1]) { return false; }
        (0..i).any(|j| menor_v(&ms[i], &ms[j]))
    };
    !(baja(n - 1) && baja(n - 2))
}

/// c0(H): coste fijo por ventana = mín_w (t_total(w) − t_proc(w)), la parte de la preparación que no crece con w.
fn tcas_c0(h: &CosteHardware) -> Nat {
    let mut mejor: Option<Nat> = None;
    for m in &h.muestras {
        let d = if mayor(&m.t_total, &m.t_proc) { m.t_total.sub(&m.t_proc).unwrap_or_else(Nat::cero) } else { Nat::cero() };
        if mejor.as_ref().map_or(true, |x| menor(&d, x)) { mejor = Some(d); }
    }
    mejor.unwrap_or_else(Nat::cero)
}

/// t_proc del ancho w, en la muestra de ancho w_m más próxima en proporción:
///   w_m ≤ w < w_m+1: interpolación lineal en log del ancho entre las dos muestras (en enteros: fracción);
///   w mayor que la última muestra: la última; w menor que la primera: la primera. Escalado a la muestra: t_proc(w) = t_proc(w_m)·w/w_m.
/// Devuelve (t_proc·escala_num, escala_den) junto con nada más: aquí (numerador, denominador) de t_proc(w)/w, es decir 1/V(w,H) en ns por entero.
fn tcas_inv_v(h: &CosteHardware, w: &Nat) -> Option<(Nat, Nat)> {
    let ms = &h.muestras;
    if ms.is_empty() { return None; }
    let mut lo = 0usize;
    for (i, m) in ms.iter().enumerate() { if !mayor(&m.w, w) { lo = i; } }
    if menor(w, &ms[0].w) { return Some((ms[0].t_proc.clone(), ms[0].w.clone())); }
    if lo + 1 >= ms.len() || ms[lo].w.cmp(w) == std::cmp::Ordering::Equal {
        return Some((ms[lo].t_proc.clone(), ms[lo].w.clone()));
    }
    // interpolación: 1/V = (1/V_lo)·(1 − t) + (1/V_hi)·t,  t = (w − w_lo)/(w_hi − w_lo)
    let (a, b) = (&ms[lo], &ms[lo + 1]);
    let dw = b.w.sub(&a.w).unwrap_or_else(Nat::cero);
    let t_num = w.sub(&a.w).unwrap_or_else(Nat::cero);
    // 1/V_a = t_proc_a / w_a ; común denominador w_a·w_b·dw
    let den = a.w.mul(&b.w).mul(&dw);
    let va = a.t_proc.mul(&b.w).mul(&&dw.sub(&t_num).unwrap_or_else(Nat::cero));
    let vb = b.t_proc.mul(&a.w).mul(&t_num);
    Some((va.add(&vb), den))
}

/// Coste de la división en k partes, en ns, como fracción (numerador, denominador):
///   w = ⌈K/k⌉ ;  C_k = K/V(w,H) + k·c0(H) + C_div + C_union
fn tcas_c_k(k_partes: &Nat, kdom: &Nat, h: &CosteHardware) -> Option<(Nat, Nat, Nat)> {
    let (q, r) = kdom.divmod(k_partes);
    let w = if r.es_cero() { q } else { q.add(&Nat::uno()) };
    let (n, d) = tcas_inv_v(h, &w)?;
    let proc = kdom.mul(&n);
    let fijo = k_partes.mul(&tcas_c0(h)).add(&h.c_div).add(&h.c_union).mul(&d);
    Some((proc.add(&fijo), d, w))
}

fn tcas_frac_menor(a: &(Nat, Nat), b: &(Nat, Nat)) -> std::cmp::Ordering { a.0.mul(&b.1).cmp(&b.0.mul(&a.1)) }

/// k* ∈ argmín_{k ∈ 𝒦} C_k. 𝒦 = { k : Mem(⌈K/k⌉) ≤ M_H }, es decir ancho de parte w = ⌈K/k⌉ ≤ w_M
/// (w_M = mayor ancho admitido por Mem ≤ M, T-VENT VENT-3) y w ≤ K.
/// Devuelve (k*, w* = ⌈K/k*⌉, C_{k*}, C_1 si k = 1 es admisible).
fn tcas_k_estrella(kdom: &Nat, w_m: &Nat, h: &CosteHardware) -> Option<(Nat, Nat, (Nat, Nat), Option<(Nat, Nat)>)> {
    if h.muestras.is_empty() || kdom.es_cero() { return None; }
    let tope = if menor(kdom, w_m) { kdom.clone() } else { w_m.clone() };
    if tope.es_cero() { return None; }
    let mut anchos: Vec<Nat> = Vec::new();
    for m in &h.muestras { if !mayor(&m.w, &tope) { anchos.push(m.w.clone()); } }
    let mut p = Nat::uno();
    while !mayor(&p, &tope) { anchos.push(p.clone()); p = p.shl1(); }
    anchos.push(tope.clone());
    let mut mejor: Option<(Nat, Nat, (Nat, Nat))> = None;
    for w in anchos {
        if w.es_cero() { continue; }
        let (q, r) = kdom.divmod(&w);
        let kp = if r.es_cero() { q } else { q.add(&Nat::uno()) };
        if kp.es_cero() { continue; }
        let (num, den, _) = tcas_c_k(&kp, kdom, h)?;
        let (qw, rw) = kdom.divmod(&kp);
        let wreal = if rw.es_cero() { qw } else { qw.add(&Nat::uno()) };
        match &mejor {
            None => mejor = Some((kp, wreal, (num, den))),
            Some((mk, _, mc)) => {
                let o = tcas_frac_menor(&(num.clone(), den.clone()), mc);
                if o == std::cmp::Ordering::Less || (o == std::cmp::Ordering::Equal && menor(&kp, mk)) { mejor = Some((kp, wreal, (num, den))); }
            }
        }
    }
    let (ks, ws, cs) = mejor?;
    let c1 = if !menor(w_m, kdom) { tcas_c_k(&Nat::uno(), kdom, h).map(|(n, d, _)| (n, d)) } else { None };
    Some((ks, ws, cs, c1))
}

/// Mayor ancho de etapa cuya memoria reservada cabe en M_H:
///   Mem_ruta(w) = 2·w (c y m) + retenido + 2·B (cx, B = ⌊(hi − 1)^(1/3)⌋ + 1, cota superior)  ≤ M
fn tcas_w_etapa_disposicion(m: &Nat, ret: &Nat, g: &Nat, hi: &Nat) -> Nat {
    let _ = g;
    let mut b = hi.sub(&Nat::uno()).unwrap_or_else(Nat::cero);
    // raíz cúbica entera por búsqueda: B³ ≤ hi − 1 < (B+1)³
    let (mut lo, mut hh) = (Nat::cero(), b.clone());
    while !mayor(&lo, &hh) {
        let mid = lo.add(&hh).shr1();
        let c3 = mid.mul(&mid).mul(&mid);
        if !mayor(&c3, &b) { lo = mid.add(&Nat::uno()); } else { if mid.es_cero() { break; } hh = mid.sub(&Nat::uno()).unwrap_or_else(Nat::cero); }
    }
    b = hh.add(&Nat::uno());
    let fijo = ret.add(&b.mul_u32(2));
    match m.sub(&fijo) { Some(x) => { let (q, _) = x.divmod(&Nat::de_u128(2)); q } None => Nat::cero() }
}

fn tcas_frac_txt(f: &(Nat, Nat)) -> String { let (q, _) = f.0.divmod(&f.1); q.decimal() }

fn op_tcas_plan(c: &BTreeMap<String, String>) -> Result<String, String> {
    let m = tcas_m(c)?;
    let l = decimal_nat(c, "L")?;
    let k = decimal_nat(c, "K")?;
    let g = decimal_nat(c, "G")?;
    let n = decimal_nat(c, "N")?;
    let kc = decimal_nat(c, "Kc")?;
    let (tipo, b_tipo) = tcas_acumulador(&kc);
    let b_acum = decimal_nat_opcional(c, "b_acum")?.unwrap_or_else(|| tcas_u(b_tipo));
    // S = NACUM·b_acum·N (cuatro acumuladores enteros congelados) · J = S (copia de consolidación) · A = 8·(G+1) (fronteras)
    let s = tcas_u(4).mul(&b_acum).mul(&n);
    let j = s.clone();
    let a = tcas_u(8).mul(&g.add(&Nat::uno()));
    let ret = a.add(&s).add(&j);
    let hi = l.add(&k);
    let hi = if menor(&hi, &Nat(vec![2])) { Nat(vec![2]) } else { hi };
    let plan = plan_v2(&hi, &k, &m, &ret, None).map_err(|e| e.to_string())?;
    let base = format!(r#""M":"{}","S":"{}","J":"{}","A":"{}","retenido":"{}","tipo":"{}","bytes_acum":"{}""#,
        tcas_num(&m), tcas_num(&s), tcas_num(&j), tcas_num(&a), tcas_num(&ret), tipo, tcas_num(&b_acum));
    match plan {
        None => {
            let mem1 = mem1_v2(&hi, &k, &ret, None);
            Ok(format!(r#"{{"estado":"SUSPENDIDA",{},"w":"0","wn":"0","etapas":"0","mem1":"{}"}}"#, base, tcas_num(&mem1)))
        }
        Some(p) => {
            if k.es_cero() { return Ok(format!(r#"{{"estado":"PLAN",{},"w":"{}","wn":"0","etapas":"0","mem1":"{}","mem":"{}","w_b":"{}","niveles":"{}","rho":"{}"}}"#, base, tcas_num(&p.w), tcas_num(&p.mem1), tcas_num(&p.mem), p.w_b, p.d, p.rho)); }
            // etapa: ancho máximo admitido por Mem(w) ≤ M_H, con la memoria que reserva la ruta por ventanas:
            // c y m, Uint8Array de w enteros (1 B por entero cada uno), más lo retenido (S + J + A) y la tabla de celdas cx (Uint16Array de B elementos).
            // Mem(w) de VENT-2 (w_B, ρ y γ por entero) es la cota de la ruta por niveles; aquí se usa la disposición real de los arreglos.
            let w_disp = tcas_w_etapa_disposicion(&m, &ret, &g, &hi);
            let w_etapa = if menor(&w_disp, &k) { w_disp } else { k.clone() };
            let (qe, re) = k.divmod(&w_etapa);
            let e = if k.es_cero() { Nat::cero() } else if re.es_cero() { qe } else { qe.add(&Nat::uno()) };   // etapas E = ⌈K/w_etapa⌉
            // ancho de etapa = capacidad que admite la memoria (w_etapa, M(p,k) ≤ M_H): T-CCAC, la capacidad física determina cuánto se procesa a la vez.
            let wc = w_etapa.clone();
            let coste_txt = String::new();
            let (qv, rv) = k.divmod(&wc);
            let nv = if rv.es_cero() { qv } else { qv.add(&Nat::uno()) };
            let wn = if menor(&wc, &k) { wc.clone() } else { k.clone() };
            Ok(format!(r#"{{"estado":"PLAN",{}{},"w":"{}","w_etapa":"{}","wn":"{}","etapas":"{}","ventanas":"{}","mem1":"{}","mem":"{}","w_b":"{}","niveles":"{}","rho":"{}"}}"#,
                base, coste_txt, tcas_num(&wc), tcas_num(&w_etapa), tcas_num(&wn), tcas_num(&e), tcas_num(&nv), tcas_num(&p.mem1), tcas_num(&p.mem), p.w_b, p.d, p.rho))
        }
    }
}

/// tcas_grafica — capacidad de representación: celdas = ⌊M_g / bytes_elem⌋.
///   Demanda: bytes_elem [, presupuesto_mb] [, medida]
///   M_g = presupuesto escrito por la persona (MiB) si lo hay; si no, M vigente.
fn op_tcas_grafica(c: &BTreeMap<String, String>) -> Result<String, String> {
    let m = tcas_m(c)?;
    let be = decimal_nat_opcional(c, "bytes_elem")?.filter(|b| !b.es_cero()).unwrap_or_else(|| tcas_u(TCAS_BYTES_ELEM_REP));
    let _ = &be;
    let mg = match decimal_nat_opcional(c, "presupuesto_mb")? {
        Some(mb) if !mb.es_cero() => mb.mul(&tcas_u(1048576)),
        _ => m.clone(),
    };
    let (celdas, _) = mg.divmod(&be);
    Ok(format!(r#"{{"estado":"GRAFICA","M":"{}","Mg":"{}","bytes_elem":"{}","celdas":"{}"}}"#, tcas_num(&m), tcas_num(&mg), tcas_num(&be), tcas_num(&celdas)))
}

/// tcas_capacidad — enteros por etapa sin estado retenido: ⌊M / bytes⌋; y base de primos: base_bytes = 8·(1 + ⌊(x−1)/2⌋).
///   Demanda: [bytes] [, disponible] [, base_hasta] [, medida]
fn op_tcas_capacidad(c: &BTreeMap<String, String>) -> Result<String, String> {
    let m = tcas_m(c)?;
    let bytes = decimal_nat_opcional(c, "bytes")?.unwrap_or_else(|| tcas_u(8));
    if bytes.es_cero() { return Err("bytes nulo".into()); }
    let (spf, _) = m.divmod(&bytes);
    let mut extra = String::new();
    if let Some(sb) = decimal_nat_opcional(c, "base_hasta")? {
        let bb = if menor(&sb, &Nat(vec![2])) { Nat::cero() } else { tcas_u(8).mul(&Nat::uno().add(&sb.sub(&Nat::uno()).unwrap().shr1())) };
        let disp = decimal_nat_opcional(c, "disponible")?.unwrap_or_else(|| m.clone());
        extra = format!(r#","base_bytes":"{}","base_cabe":{}"#, tcas_num(&bb), !mayor(&bb, &disp));
    }
    let ruta_number = 9007199254740991u128;
    Ok(format!(r#"{{"estado":"CAPACIDAD","M":"{}","spf":"{}"{},"max_number":"{}"}}"#, tcas_num(&m), tcas_num(&spf), extra, ruta_number))
}

/// Plan T-VENT (versión 2) de la ruta del Laboratorio para [lo, hi) = [a^m, b^m) con la memoria M concedida.
///   Reutiliza plan_v2 (VENT-1 … VENT-3): w = máx { w ≥ 1 : Mem(w) ≤ M }; None ⇔ M < Mem(1) (P2).
///   ℓ = w (nota de implementación: mientras T-CAS no fije ℓ); retenido = 0.
fn tcas_plan_lab(hi: &Nat, k: &Nat, m_mem: &Nat) -> Result<Option<PlanV2>, String> {
    plan_v2(hi, k, m_mem, &Nat::cero(), None).map_err(|e| e.to_string())
}

/// Coste y ventana de la ruta del Laboratorio por ventanas (T-VENT versión 2).
///   hi = b^m, lo = a^m, K = hi − lo.
///   Devuelve (hi, K, plan). plan = None si M < Mem(1): la ruta no se admite (fail-closed, P2).
///   La ventana usa w_B bytes por entero (VENT-1): w_B·mín(w, K).
fn tcas_coste_lab(b: &Nat, m: u64, a: &Nat, m_mem: &Nat) -> Result<(Nat, Nat, Option<PlanV2>), String> {
    let hi = tcas_pot(b, m);
    let lo = tcas_pot(a, m);
    let k = hi.sub(&lo).unwrap_or_else(Nat::cero);
    if menor(&hi, &Nat(vec![2])) || k.es_cero() { return Err("premisa K = hi − lo ≥ 1, hi ≥ 2 no satisfecha".into()); }
    let plan = tcas_plan_lab(&hi, &k, m_mem)?;
    Ok((hi, k, plan))
}


/// Mayor base b ≥ 3 admitida por la capacidad física concedida.
/// T-CAS + T-VENT: Mem(a, b, m, 1) ≤ M.
/// La concesión física no modifica el dominio matemático.
/// El exponente m conserva su elección experimental.
/// La búsqueda requiere un coste monótono y una frontera finita.
fn tcas_mayor_b_capacidad<F>(m: u64, admite: F) -> Option<Nat>
where
    F: Fn(&Nat, u64) -> bool,
{
    let cabe = |b: &Nat| admite(b, m);

    let mut lo = Nat(vec![3]);

    if !cabe(&lo) {
        return None;
    }

    let mut hi = lo.shl1();

    while cabe(&hi) {
        lo = hi.clone();
        hi = hi.shl1();
    }

    while mayor(&hi.sub(&lo).unwrap(), &Nat::uno()) {
        let (mid, _) = hi.add(&lo).divmod(&Nat(vec![2]));

        if cabe(&mid) {
            lo = mid;
        } else {
            hi = mid;
        }
    }

    Some(lo)
}


fn tcas_u64(c: &BTreeMap<String, String>, clave: &str) -> Result<u64, String> {
    c.get(clave).and_then(|s| s.parse::<u64>().ok()).ok_or_else(|| format!("{clave} no es un entero"))
}

/// tcas_lab — consulta = coste | admite | limite | ventana | cpb
///   coste/admite: b, m, a · limite: m [, a] · ventana: hi · cpb: K, nc, libre, base
///   Ruta del Laboratorio por ventanas (T-VENT versión 2): admisión por (a, b, m) ⇔ M ≥ Mem(1) y hi ≤ 2^53 − 1.
fn op_tcas_lab(c: &BTreeMap<String, String>) -> Result<String, String> {
    let m_mem = tcas_m(c)?;
    let q = c.get("consulta").map(|s| s.as_str()).unwrap_or("coste");
    match q {
        "coste" | "admite" => {
            let b = decimal_nat(c, "b")?; let mm = tcas_u64(c, "m")?; let a = decimal_nat(c, "a")?;
            let (hi, k, plan) = tcas_coste_lab(&b, mm, &a, &m_mem)?;
            let seguro = !mayor(&hi, &tcas_u(9007199254740991));
            match plan {
                None => {
                    let mem1 = mem1_v2(&hi, &k, &Nat::cero(), None);
                    if q == "coste" {
                        return Ok(format!(r#"{{"estado":"LAB","hi":"{}","K":"{}","W":"0","spf":"0","exacto":"0","estimado":"{}","total":"{}","mem1":"{}","concesion":"{}"}}"#,
                            tcas_num(&hi), tcas_num(&k), tcas_num(&mem1), tcas_num(&mem1), tcas_num(&mem1), tcas_num(&m_mem)));
                    }
                    Ok(format!(r#"{{"estado":"LAB","ok":false,"motivo":"T-VENT (P2): M = {} B < Mem(1) = {} B: suspensión por recursos","concesion":"{}","coste":"{}","W":"0","mem1":"{}"}}"#,
                        tcas_num(&m_mem), tcas_num(&mem1), tcas_num(&m_mem), tcas_num(&mem1), tcas_num(&mem1)))
                }
                Some(p) => {
                    let w_ef = if menor(&k, &p.w) { k.clone() } else { p.w.clone() };   // la última ventana se recorta a hi (VENT-3)
                    let ventana = tcas_u(p.w_b).mul(&w_ef);
                    // Coste del intervalo = Mem(w_ef) de VENT-2 con la ventana efectiva w_ef = mín(w, K) y su lote ℓ = w_ef (ℓ = w en esta ruta):
                    // L_ef = γ·w_ef. Mem es no decreciente en w (5a), luego Mem(w_ef) ≤ Mem(w) ≤ M. Si w ≤ K, Mem(w_ef) = Mem(w).
                    let (anchos_ef, d_ef) = anchos_tvent(&hi);
                    let l_ef = tcas_u(gamma_tvent(&anchos_ef, d_ef, p.c)).mul(&w_ef);
                    let mem_ef = mem_v2(p.w_b, p.rho, &l_ef, &w_ef);
                    let e = { let (qq, rr) = k.divmod(&w_ef); if rr.es_cero() { qq } else { qq.add(&Nat::uno()) } };
                    if q == "coste" {
                        return Ok(format!(r#"{{"estado":"LAB","hi":"{}","K":"{}","W":"{}","ventanas":"{}","w_b":"{}","niveles":"{}","spf":"{}","exacto":"{}","estimado":"{}","total":"{}","mem1":"{}","concesion":"{}"}}"#,
                            tcas_num(&hi), tcas_num(&k), tcas_num(&w_ef), tcas_num(&e), p.w_b, p.d, tcas_num(&ventana), tcas_num(&l_ef), tcas_num(&mem_ef.sub(&l_ef).unwrap_or_else(Nat::cero)), tcas_num(&mem_ef), tcas_num(&p.mem1), tcas_num(&m_mem)));
                    }
                    let motivo = if !seguro { "Use el conteo exacto por ventanas".to_string() } else { String::new() };
                    Ok(format!(r#"{{"estado":"LAB","ok":{},"motivo":"{}","concesion":"{}","coste":"{}","W":"{}","ventanas":"{}","mem1":"{}","mem":"{}"}}"#,
                        seguro, motivo, tcas_num(&m_mem), tcas_num(&mem_ef), tcas_num(&w_ef), tcas_num(&e), tcas_num(&p.mem1), tcas_num(&mem_ef)))
                }
            }
        }
        "limite" => {
            // Cotas de los controles: BMAX(m) = mayor b ≥ 3 con b^m ≤ 2^53 − 1 (frontera de la ruta con Number, no memoria).
            // disponible ⇔ 3^m ≤ 2^53 − 1 y M ≥ Mem(1) para [2^m, 3^m), el intervalo de menor hi con b = a + 1 (T-VENT, P2).
            // La admisión por memoria de cada (a, b, m) la decide «admite» (M ≥ Mem(1)).
            let mm = tcas_u64(c, "m")?;
            let bmax = tcas_mayor_b_number(mm);
            if menor(&bmax, &Nat(vec![3])) { return Ok(r#"{"estado":"LAB","disponible":false,"AMAX":"0","BMAX":"0","motivo":"3^m > 2^53 − 1: fuera de la ruta con Number"}"#.into()); }
            let dos = Nat(vec![2]);
            let (_, k, plan) = tcas_coste_lab(&Nat(vec![3]), mm, &dos, &m_mem)?;
            let _ = k;
            match plan {
                Some(_) => Ok(format!(r#"{{"estado":"LAB","disponible":true,"AMAX":"{}","BMAX":"{}","base":"{}"}}"#, tcas_num(&bmax.sub(&Nat::uno()).unwrap()), tcas_num(&bmax), tcas_num(&bmax))),
                None => {
                    let hi = tcas_pot(&Nat(vec![3]), mm);
                    let kk = hi.sub(&tcas_pot(&dos, mm)).unwrap_or_else(Nat::cero);
                    let mem1 = mem1_v2(&hi, &kk, &Nat::cero(), None);
                    Ok(format!(r#"{{"estado":"LAB","disponible":false,"AMAX":"0","BMAX":"0","motivo":"T-VENT (P2): M = {} B < Mem(1) = {} B para [2^{}, 3^{}): suspensión por recursos"}}"#, tcas_num(&m_mem), tcas_num(&mem1), mm, mm))
                }
            }
        }
        "ventana" => {
            let hi = decimal_nat(c, "hi")?;
            let bits = hi.bits().max(1) as u128;
            let bf = tcas_u(8 + (bits + 7) / 8);
            let (n, _) = m_mem.divmod(&bf);
            Ok(format!(r#"{{"estado":"LAB","ventana":"{}"}}"#, tcas_num(&n)))
        }
        "cpb" => {
            let k = decimal_nat(c, "K")?; let nc = decimal_nat(c, "nc")?; let libre = decimal_nat(c, "libre")?; let base = decimal_nat(c, "base")?;
            let den = tcas_u(4).mul(&nc);
            if den.es_cero() { return Ok(r#"{"estado":"LAB","cpb":null}"#.into()); }
            let (t, _) = libre.divmod(&den);
            let t = match t.sub(&Nat::uno()) { Some(t) if !t.es_cero() => t, _ => return Ok(r#"{"estado":"LAB","cpb":null}"#.into()) };
            let (qq, rr) = k.divmod(&t);
            let ceil = if rr.es_cero() { qq } else { qq.add(&Nat::uno()) };
            let mut cpb = ceil;
            if menor(&cpb, &base) { cpb = base; }
            if menor(&cpb, &Nat::uno()) { cpb = Nat::uno(); }
            Ok(format!(r#"{{"estado":"LAB","cpb":"{}"}}"#, tcas_num(&cpb)))
        }
        _ => Err("consulta de Laboratorio desconocida".into()),
    }
}


/// bytes por elemento materializado de la representación (arrays de C, posiciones del toroide, búferes de proyección):
/// constante estructural de la representación que antes residía en la interfaz (BYTES_ELEM).
const TCAS_BYTES_ELEM_REP: u128 = 144;

/// tcas_ccac — capacidades T-CCAC-06 delegadas al core. consulta = dinamica | estatica | retencion
///   dinamica: M, A, S, J, b → C_d = ⌊(M − A − S − J)/b⌋ (0 si M < A + S + J o b = 0)
///   estatica: Me, be → ⌊Me/be⌋ · retencion: S, Me → S ≤ Me
fn op_tcas_ccac(c: &BTreeMap<String, String>) -> Result<String, String> {
    let q = c.get("consulta").map(|s| s.as_str()).unwrap_or("dinamica");
    match q {
        "dinamica" => {
            let m = decimal_nat(c, "M")?; let a = decimal_nat_opcional(c, "A")?.unwrap_or_else(Nat::cero);
            let s = decimal_nat_opcional(c, "S")?.unwrap_or_else(Nat::cero); let j = decimal_nat_opcional(c, "J")?.unwrap_or_else(Nat::cero);
            let b = decimal_nat(c, "b")?;
            let fijo = a.add(&s).add(&j);
            let cd = if b.es_cero() { Nat::cero() } else { match m.sub(&fijo) { Some(n) => n.divmod(&b).0, None => Nat::cero() } };
            Ok(format!(r#"{{"estado":"CCAC","Cd":"{}"}}"#, cd.decimal()))
        }
        "estatica" => {
            let me = decimal_nat(c, "Me")?; let be = decimal_nat(c, "be")?;
            let ce = if be.es_cero() { Nat::cero() } else { me.divmod(&be).0 };
            Ok(format!(r#"{{"estado":"CCAC","Ce":"{}"}}"#, ce.decimal()))
        }
        "retencion" => {
            let s = decimal_nat(c, "S")?; let me = decimal_nat(c, "Me")?;
            Ok(format!(r#"{{"estado":"CCAC","cabe":{}}}"#, !mayor(&s, &me)))
        }
        _ => Err("consulta T-CCAC desconocida".into()),
    }
}

pub fn core_despachar(nombre: &str, args: &str) -> String {
    let campos = match campos_planos(args) { Some(c) => c, None => return denegada("demanda mal formada") };
    let r = match nombre {
        "acoplamiento" => op_acoplamiento(&campos),
        "segmento" => op_segmento(&campos),
        "cap_dinamica" => op_cap_dinamica(&campos),
        "ventana" => op_ventana(&campos),
        "op_ventana" => op_op_ventana(&campos),
        "ventana_de" => op_ventana_de(&campos),
        "tcas_recursos" => op_tcas_recursos(&campos),
        "tcas_coste_sonda" => op_tcas_coste_sonda(&campos),
        "tcas_plan" => op_tcas_plan(&campos),
        "tcas_grafica" => op_tcas_grafica(&campos),
        "tcas_capacidad" => op_tcas_capacidad(&campos),
        "tcas_lab" => op_tcas_lab(&campos),
        "tcas_ccac" => op_tcas_ccac(&campos),
        _ => Err("operación desconocida".to_string()),
    };
    r.unwrap_or_else(|motivo| denegada(&motivo))
}

#[no_mangle]
pub extern "C" fn core_call(name: *const c_char, args: *const c_char) -> *mut c_char {
    if name.is_null() || args.is_null() { return std::ptr::null_mut(); }
    let (n, a) = unsafe { (CStr::from_ptr(name).to_string_lossy(), CStr::from_ptr(args).to_string_lossy()) };
    match CString::new(core_despachar(&n, &a)) { Ok(s) => s.into_raw(), Err(_) => std::ptr::null_mut() }
}

#[no_mangle]
pub extern "C" fn core_free(p: *mut c_char) {
    if !p.is_null() {
        unsafe { let _ = CString::from_raw(p); }
    }
}

/* Memoria del módulo para el llamador (WebAssembly u otro anfitrión): core reserva y libera los bytes de la demanda
   (nombre de operación y JSON, terminados en 0) que el llamador escribe antes de core_call. Alineación 1 byte. */
#[no_mangle]
pub extern "C" fn core_alloc(n: usize) -> *mut u8 {
    if n == 0 { return std::ptr::null_mut(); }
    match std::alloc::Layout::from_size_align(n, 1) { Ok(l) => unsafe { std::alloc::alloc(l) }, Err(_) => std::ptr::null_mut() }
}

#[no_mangle]
pub extern "C" fn core_dealloc(p: *mut u8, n: usize) {
    if p.is_null() || n == 0 { return; }
    if let Ok(l) = std::alloc::Layout::from_size_align(n, 1) { unsafe { std::alloc::dealloc(p, l) } }
}
