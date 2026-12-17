// ==================================================
// --- CONFIGURACION RIQSIN ---
// --- ESTE ARCHIVO LO EDITAS VOS ---
// --- Aca estan los modelos, talles, colores y extras ---
// --- Cambias un precio aca y cambia en la pagina y en el cobro ---
// --- Para agregar algo, copia un bloque entero { ... } ---
// --- OJO: el ultimo bloque de cada lista NO lleva coma ---
// ==================================================
window.CONFIG_RIQSIN = /*CONFIG_START*/ {
  "modelosCollar": [
    {
      "id": "clasico",
      "nombre": "Collar Clásico",
      "precio": 20000,
      "talles": [
        {
          "id": "s",
          "nombre": "S - Chico",
          "suma": 0,
          "colores": [
            { "id": "negro", "nombre": "Negro", "suma": 0 },
            { "id": "rojo", "nombre": "Rojo", "suma": 0 }
          ]
        },
        {
          "id": "m",
          "nombre": "M - Mediano",
          "suma": 2000,
          "colores": [
            { "id": "negro", "nombre": "Negro", "suma": 0 },
            { "id": "rojo", "nombre": "Rojo", "suma": 0 },
            { "id": "azul", "nombre": "Azul", "suma": 0 }
          ]
        },
        {
          "id": "l",
          "nombre": "L - Grande",
          "suma": 4000,
          "colores": [
            { "id": "negro", "nombre": "Negro", "suma": 0 },
            { "id": "azul", "nombre": "Azul", "suma": 1000 }
          ]
        }
      ]
    },
    {
      "id": "premium",
      "nombre": "Collar de ahorque",
      "precio": 27000,
      "talles": [
        {
          "id": "m",
          "nombre": "M - Mediano",
          "suma": 0,
          "colores": [
            { "id": "negro", "nombre": "Negro", "suma": 0 },
            { "id": "camuflado", "nombre": "Camuflado", "suma": 1500 }
          ]
        },
        {
          "id": "l",
          "nombre": "L - Grande",
          "suma": 3000,
          "colores": [
            { "id": "negro", "nombre": "Negro", "suma": 0 }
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
          "id": "correa-simple",
          "nombre": "Correa simple",
          "precio": 9000,
          "talles": [
            {
              "id": "corta",
              "nombre": "2cm x 1,2 m",
              "suma": 0,
              "colores": [
                { "id": "rojo", "nombre": "Rojo", "suma": 1000 },
                { "id": "negro", "nombre": "Negro", "suma": 0 },
                { "id": "azul", "nombre": "Azul", "suma": 1000 }
              ]
            },
            {
              "id": "larga",
              "nombre": "3cm x 1,20 m",
              "suma": 2000,
              "colores": [
                { "id": "rojo", "nombre": "Rojo", "suma": 1000 },
                { "id": "negro", "nombre": "Negro", "suma": 0 },
                { "id": "azul", "nombre": "Azul", "suma": 1000 }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "chapita",
      "nombre": "Chapita personalizado de animal",
      "precio": 12000,
      "modelos": []
    },
    {
      "id": "llavero-extra",
      "nombre": "Llavero NFC para vos",
      "precio": 12000,
      "modelos": []
    },
    {
      "id": "tarjeta-nfc",
      "nombre": "Tarjeta NFC para los beneficios",
      "precio": 15000,
      "modelos": []
    }
  ]
} /*CONFIG_END*/;