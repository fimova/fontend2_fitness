export const ENTRENAMIENTOS = [ // datos de prueba que consume MSW
    {
        id: "carrera-intervalos",
        titulo: "Carrera por intervalos",
        duracionMinutos: 35,
        categoria: "Cardio",
        nivel: "Intermedio",
        descripcion: "Alterna periodos de carrera rápida y recuperación.",
    },
    {
        id: "fuerza-cuerpo-completo",
        titulo: "Fuerza de cuerpo completo",
        duracionMinutos: 45,
        categoria: "Fuerza",
        nivel: "Intermedio",
        descripcion: "Una rutina de fuerza para los principales grupos musculares.",
    },
    {
        id: "yoga-movilidad",
        titulo: "Yoga y movilidad",
        duracionMinutos: 30,
        categoria: "Movilidad",
        nivel: "Principiante",
        descripcion: "Una sesión suave para mejorar movilidad y flexibilidad.",
    },
];

export const DETALLES_ENTRENAMIENTO = {
    "carrera-intervalos": {
        entrenamientoId: "carrera-intervalos",
        caloriasQuemadas: 320,
        ejercicios: [
            {
                nombre: "Calentamiento",
                series: 1,
                repeticiones: 1,
                duracionMinutos: 8,
                descansoSegundos: 0,
            },
            {
                nombre: "Intervalos de carrera",
                series: 6,
                repeticiones: 1,
                duracionMinutos: 3,
                descansoSegundos: 90,
            },
            {
                nombre: "Vuelta a la calma",
                series: 1,
                repeticiones: 1,
                duracionMinutos: 9,
                descansoSegundos: 0,
            },
        ],
    },
    "fuerza-cuerpo-completo": {
        entrenamientoId: "fuerza-cuerpo-completo",
        caloriasQuemadas: 280,
        ejercicios: [
            {
                nombre: "Sentadillas",
                series: 3,
                repeticiones: 12,
                duracionMinutos: 4,
                descansoSegundos: 60,
            },
            {
                nombre: "Flexiones",
                series: 3,
                repeticiones: 10,
                duracionMinutos: 4,
                descansoSegundos: 60,
            },
            {
                nombre: "Remo con mancuernas",
                series: 3,
                repeticiones: 12,
                duracionMinutos: 5,
                descansoSegundos: 60,
            },
        ],
    },
    "yoga-movilidad": {
        entrenamientoId: "yoga-movilidad",
        caloriasQuemadas: 150,
        ejercicios: [
            {
                nombre: "Postura del gato y la vaca",
                series: 2,
                repeticiones: 10,
                duracionMinutos: 5,
                descansoSegundos: 0,
            },
            {
                nombre: "Perro boca abajo",
                series: 3,
                repeticiones: 1,
                duracionMinutos: 4,
                descansoSegundos: 0,
            },
            {
                nombre: "Estiramiento de cadera",
                series: 2,
                repeticiones: 1,
                duracionMinutos: 6,
                descansoSegundos: 0,
            },
        ],
    },
};