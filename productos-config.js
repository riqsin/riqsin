// ==================================================
// --- CONFIGURACION RIQSIN ---
// --- ESTE ARCHIVO LO EDITAS VOS ---
// --- Aca estan los modelos, talles, colores y extras ---
// --- Cambias un precio aca y cambia en la pagina y en el cobro ---
// --- Para agregar algo, copia un bloque entero { ... } ---
// --- y pegalo abajo, con la coma al final ---
// ==================================================

window.CONFIG_RIQSIN = /*CONFIG_START*/ {
  "modelosCollar": [
    {
      "id": "clasico",
      "nombre": "Collar Clásico",
      "precio": 20000,
      "talles": [
        {
          "id": "s", "nombre": "S - Chico", "suma": 0,
          "colores": [
            { "id": "negro", "nombre": "Negro", "suma": 0 },
            { "id": "rojo", "nombre": "Rojo", "suma": 0 },
            { "id": "rosa", "nombre": "Rosa", "suma": 500 }
          ]
        },
        {
          "id": "m", "nombre": "M - Mediano", "suma": 1000,
          "colores": [
            { "id": "negro", "nombre": "Negro", "suma": 0 },
            { "id": "rojo", "nombre": "Rojo", "suma": 0 },
            { "id": "azul", "nombre": "Azul", "suma": 0 }
          ]
        },
        {
          "id": "l", "nombre": "L - Grande", "suma": 2000,
          "colores": [
            { "id": "negro", "nombre": "Negro", "suma": 0 },
            { "id": "azul", "nombre": "Azul", "suma": 0 }
          ]
        }
      ]
    },
    {
      "id": "premium",
      "nombre": "Collar Premium",
      "precio": 26000,
      "talles": [
        {
          "id": "m", "nombre": "M - Mediano", "suma": 0,
          "colores": [
            { "id": "negro", "nombre": "Negro", "suma": 0 },
            { "id": "camuflado", "nombre": "Camuflado", "suma": 1500 }
          ]
        },
        {
          "id": "l", "nombre": "L - Grande", "suma": 2000,
          "colores": [
            { "id": "negro", "nombre": "Negro", "suma": 0 },
            { "id": "camuflado", "nombre": "Camuflado", "suma": 1500 }
          ]
        }
      ]
    }
  ],
  "extras": [
    {
      "id": "correa",
      "nombre": "Agregar correa",
      "precio": 0,
      "modelos": [
        {
          "id": "correa-clasica",
          "nombre": "Correa Clásica",
          "precio": 9000,
          "talles": [
            {
              "id": "corta", "nombre": "Corta 1,2 m", "suma": 0,
              "colores": [
                { "id": "negro", "nombre": "Negro", "suma": 0 },
                { "id": "rojo", "nombre": "Rojo", "suma": 0 }
              ]
            },
            {
              "id": "larga", "nombre": "Larga 2 m", "suma": 2000,
              "colores": [
                { "id": "negro", "nombre": "Negro", "suma": 0 }
              ]
            }
          ]
        },
        {
          "id": "correa-premium",
          "nombre": "Correa Premium",
          "precio": 14000,
          "talles": [
            {
              "id": "larga", "nombre": "Larga 2 m", "suma": 0,
              "colores": [
                { "id": "negro", "nombre": "Negro", "suma": 0 },
                { "id": "camuflado", "nombre": "Camuflado", "suma": 1500 }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "chapita",
      "nombre": "Chapita grabada con su nombre",
      "precio": 4000,
      "modelos": []
    },
    {
      "id": "llavero-extra",
      "nombre": "Llavero NFC para vos",
      "precio": 8000,
      "modelos": []
    }
  ]
} /*CONFIG_END*/;