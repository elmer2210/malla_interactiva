/**
 * ============================================
 * MALLA CURRICULAR - DATA
 * Ciencia de Datos e Inteligencia Artificial
 * Universidad Nacional de Chimborazo
 * ============================================
 *
 * Tipos de asignaturas:
 * - FB: Formación Básica
 * - FT: Formación Teórica
 * - PP: Praxis Preprofesional
 * - EMI: Epistemología Metodología Investigación
 * - CL: Comunicación y Lenguaje
 * - PR: Prácticas
 */

const SUBJECTS_DATA = {
    // ============ SEMESTRE 1 ============
    "CDB023211": {
        name: "Comunicación Efectiva",
        code: "CDB023211",
        credits: 2,
        semester: 1,
        prereqs: [],
        type: "CL",
        order: 1
    },
    "CDB120112": {
        name: "Álgebra Lineal",
        code: "CDB120112",
        credits: 3,
        semester: 1,
        prereqs: [],
        type: "FT",
        order: 2
    },
    "CDB520213": {
        name: "Fundamentos de Metodología de la Investigación",
        code: "CDB520213",
        credits: 3,
        semester: 1,
        prereqs: [],
        type: "EMI",
        order: 3
    },
    "CDB120214": {
        name: "Cálculo en una Variable",
        code: "CDB120214",
        credits: 3,
        semester: 1,
        prereqs: [],
        type: "FT",
        order: 4
    },
    "CDP120315": {
        name: "Programación 1",
        code: "CDP120315",
        credits: 4,
        semester: 1,
        prereqs: [],
        type: "FT",
        order: 5
    },

    // ============ SEMESTRE 2 ============
    "CDB003121": {
        name: "Habilidades para la Vida",
        code: "CDB003121",
        credits: 2,
        semester: 2,
        prereqs: ["CDB023211"],
        type: "FB",
        order: 6
    },
    "CDB120922": {
        name: "Probabilidad y Estadística",
        code: "CDB120922",
        credits: 3,
        semester: 2,
        prereqs: ["CDB120112"],
        type: "FT",
        order: 7
    },
    "CDP120323": {
        name: "Programación 2",
        code: "CDP120323",
        credits: 3,
        semester: 2,
        prereqs: ["CDP120315"],
        type: "FT",
        order: 8
    },
    "CDP120324": {
        name: "Fundamentos de Ciencia de Datos e IA",
        code: "CDP120324",
        credits: 4,
        semester: 2,
        prereqs: [],
        type: "FT",
        order: 9
    },
    "CDP120325": {
        name: "Estructura de Datos",
        code: "CDP120325",
        credits: 3,
        semester: 2,
        prereqs: ["CDP120315"],
        type: "FT",
        order: 10
    },

    // ============ SEMESTRE 3 ============
    "CDB061131": {
        name: "Cultura Digital y Sociedad",
        code: "CDB061131",
        credits: 2,
        semester: 3,
        prereqs: ["CDB003121"],
        type: "FB",
        order: 11
    },
    "CDB530632": {
        name: "Diseño Experimental",
        code: "CDB530632",
        credits: 3,
        semester: 3,
        prereqs: ["CDB120922"],
        type: "FT",
        order: 12
    },
    "CDB120233": {
        name: "Cálculo en Varias Variables",
        code: "CDB120233",
        credits: 3,
        semester: 3,
        prereqs: ["CDB120214"],
        type: "FT",
        order: 13
    },
    "CDP120334": {
        name: "Modelamiento",
        code: "CDP120334",
        credits: 3,
        semester: 3,
        prereqs: ["CDP120323"],
        type: "FT",
        order: 14
    },
    "CDP120335": {
        name: "Fundamentos de Base de Datos",
        code: "CDP120335",
        credits: 4,
        semester: 3,
        prereqs: ["CDP120325", "CDP120323"],
        type: "FT",
        order: 15
    },

    // ============ SEMESTRE 4 ============
    "CDB120641": {
        name: "Métodos Numéricos y Problemas Complejos",
        code: "CDB120641",
        credits: 3,
        semester: 4,
        prereqs: ["CDB120233"],
        type: "PP",
        order: 16
    },
    "CDP120342": {
        name: "Machine Learning 1",
        code: "CDP120342",
        credits: 3,
        semester: 4,
        prereqs: ["CDP120335", "CDP120334"],
        type: "PP",
        order: 17
    },
    "CDP120343": {
        name: "Metaheurísticas",
        code: "CDP120343",
        credits: 3,
        semester: 4,
        prereqs: ["CDP120334", "CDB530632"],
        type: "PP",
        order: 18
    },
    "CDP120344": {
        name: "Metodologías de Analítica de Datos",
        code: "CDP120344",
        credits: 3,
        semester: 4,
        prereqs: ["CDP120334"],
        type: "PP",
        order: 19
    },
    "CDB120345": {
        name: "Administración de Bases de Datos",
        code: "CDB120345",
        credits: 3,
        semester: 4,
        prereqs: ["CDP120334", "CDP120335"],
        type: "PP",
        order: 20
    },

    // ============ SEMESTRE 5 ============
    "CDB110551": {
        name: "Redacción Científica",
        code: "CDB110551",
        credits: 2,
        semester: 5,
        prereqs: ["CDB520213"],
        type: "FT",
        order: 21
    },
    "CDP120352": {
        name: "Almacén de Datos",
        code: "CDP120352",
        credits: 4,
        semester: 5,
        prereqs: ["CDP120342", "CDB120345"],
        type: "FT",
        order: 22
    },
    "CDP120353": {
        name: "Machine Learning 2",
        code: "CDP120353",
        credits: 3,
        semester: 5,
        prereqs: ["CDP120342"],
        type: "PP",
        order: 23
    },
    "CDP120354": {
        name: "Computación en la Nube",
        code: "CDP120354",
        credits: 3,
        semester: 5,
        prereqs: ["CDP120342"],
        type: "PP",
        order: 24
    },
    "CDP120355": {
        name: "Ingeniería de Software",
        code: "CDP120355",
        credits: 3,
        semester: 5,
        prereqs: ["CDP120344"],
        type: "PP",
        order: 25
    },

    // ============ SEMESTRE 6 ============
    "CDB041761": {
        name: "Emprendimiento para el Desarrollo Integral",
        code: "CDB041761",
        credits: 3,
        semester: 6,
        prereqs: ["CDB061131"],
        type: "FT",
        order: 26
    },
    "CDP120362": {
        name: "Minería de Datos 1",
        code: "CDP120362",
        credits: 3,
        semester: 6,
        prereqs: ["CDP120352", "CDP120354"],
        type: "FT",
        order: 27
    },
    "CDP120363": {
        name: "Macrodatos",
        code: "CDP120363",
        credits: 2,
        semester: 6,
        prereqs: ["CDP120352", "CDP120353"],
        type: "PP",
        order: 28
    },
    "CDP120364": {
        name: "Técnicas de Visualización",
        code: "CDP120364",
        credits: 2,
        semester: 6,
        prereqs: ["CDP120352", "CDP120353"],
        type: "PP",
        order: 29
    },
    "CDP120365": {
        name: "Simulación y Optimización",
        code: "CDP120365",
        credits: 3,
        semester: 6,
        prereqs: ["CDP120334", "CDP120353"],
        type: "FT",
        order: 30
    },
    "CDSC120376": {
        name: "Prácticas de Servicio Comunitario",
        code: "CDSC120376",
        credits: 2,
        semester: 6,
        prereqs: [],
        type: "PR",
        order: 31
    },

    // ============ SEMESTRE 7 ============
    "CDIC110571": {
        name: "Planificación de Integración Curricular",
        code: "CDIC110571",
        credits: 3,
        semester: 7,
        prereqs: [],
        type: "EMI",
        order: 32
    },
    "CDP120372": {
        name: "Aplicaciones de CD e IA 1",
        code: "CDP120372",
        credits: 2,
        semester: 7,
        prereqs: ["CDP120362", "CDP120365"],
        type: "PP",
        order: 33
    },
    "CDP120373": {
        name: "Minería de Datos 2",
        code: "CDP120373",
        credits: 3,
        semester: 7,
        prereqs: ["CDP120362"],
        type: "PP",
        order: 34
    },
    "CDP120374": {
        name: "Inteligencia de Negocios",
        code: "CDP120374",
        credits: 2,
        semester: 7,
        prereqs: ["CDP120365"],
        type: "PP",
        order: 35
    },
    "CDSC120375": {
        name: "Prácticas Laborales",
        code: "CDSC120375",
        credits: 5,
        semester: 7,
        prereqs: [],
        type: "PR",
        order: 36
    },

    // ============ SEMESTRE 8 ============
    "CDIC110581": {
        name: "Ejecución de Integración Curricular",
        code: "CDIC110581",
        credits: 5,
        semester: 8,
        prereqs: ["CDIC110571"],
        type: "EMI",
        order: 37
    },
    "CDP120382": {
        name: "Aplicaciones de CD e IA 2",
        code: "CDP120382",
        credits: 3,
        semester: 8,
        prereqs: ["CDP120372"],
        type: "PP",
        order: 38
    },
    "CDP120383": {
        name: "Internet de las Cosas",
        code: "CDP120383",
        credits: 2,
        semester: 8,
        prereqs: ["CDP120373"],
        type: "PP",
        order: 39
    },
    "CDP120384": {
        name: "Transformación Digital",
        code: "CDP120384",
        credits: 2,
        semester: 8,
        prereqs: ["CDP120374"],
        type: "PP",
        order: 40
    },
    "CDP120385": {
        name: "Gestión de Seguridad de los Datos",
        code: "CDP120385",
        credits: 3,
        semester: 8,
        prereqs: ["CDP120373"],
        type: "PP",
        order: 41
    }
};

// Total de créditos de la carrera
const TOTAL_CREDITS = 120;

// Total de semestres
const TOTAL_SEMESTERS = 8;

// ============ INFORMACIÓN DE HORAS (según PDF) ============
const HOURS_INFO = {
    contactoDocente: 1808,      // Horas de aprendizaje en contacto con el docente
    practicoExperimental: 624,  // Horas de aprendizaje práctico-experimental
    autonomo: 2992,             // Horas de aprendizaje autónomo
    servicioComunitario: 96,    // Horas de prácticas de servicio comunitario
    practicasLaborales: 240,    // Horas de prácticas pre profesionales laborales
    integracionCurricular: 384, // Horas de integración curricular
    totalCarrera: 5760          // Total de horas de la carrera
};

// ============ CERTIFICACIONES / ÁREAS DE PROFUNDIZACIÓN ============
const CERTIFICATIONS = {
    investigacion: {
        id: "investigacion",
        name: "Certificación en Investigación Aplicada a la CD e IA",
        color: "#9932CC",
        subjects: [
            "CDB520213",  // Fundamentos de Metodología de la Investigación
            "CDB110551",  // Redacción Científica
            "CDP120362",  // Minería de Datos 1
            "CDP120373",  // Minería de Datos 2
            "CDP120384"   // Transformación Digital
        ]
    },
    estadistica: {
        id: "estadistica",
        name: "Certificación en Estadística Aplicada a la CD e IA",
        color: "#2E8B57",
        subjects: [
            "CDB120641",  // Métodos Numéricos y Problemas Complejos
            "CDP120364",  // Técnicas de Visualización
            "CDP120373"   // Minería de Datos 2
        ]
    },
    analitica: {
        id: "analitica",
        name: "Certificación en Analítica de Datos",
        color: "#4682B4",
        subjects: [
            "CDP120365",  // Simulación y Optimización
            "CDP120363",  // Macrodatos
            "CDP120344",  // Metodologías de Analítica de Datos
            "CDP120383",  // Internet de las Cosas
            "CDP120372"   // Aplicaciones de CD e IA 1
        ]
    },
    inteligenciaArtificial: {
        id: "inteligenciaArtificial",
        name: "Certificación en Inteligencia Artificial Aplicada",
        color: "#DC143C",
        subjects: [
            "CDP120343",  // Metaheurísticas
            "CDP120353",  // Machine Learning 2
            "CDP120374",  // Inteligencia de Negocios
            "CDP120372",  // Aplicaciones de CD e IA 1
            "CDP120382"   // Aplicaciones de CD e IA 2
        ]
    }
};

// ============ ORGANIZACIÓN CURRICULAR ============
const CURRICULUM_ORGANIZATION = {
    unidadBasica: {
        name: "Unidad Básica",
        semesters: [1, 2],
        description: "Formación fundamental"
    },
    unidadProfesional: {
        name: "Unidad Profesional",
        semesters: [3, 4, 5, 6],
        description: "Formación profesional específica"
    },
    unidadTitulacion: {
        name: "Unidad de Titulación / Integración Curricular",
        semesters: [7, 8],
        description: "Integración y titulación"
    }
};
