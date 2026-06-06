# 🚀 Simulador Web Multi-Escenario: Abastecimiento, Precios y Consumo en Contexto de Crisis

[cite_start]Este proyecto es una aplicación web educativa e interactiva diseñada para representar, calcular y visualizar mediante modelos matemáticos sencillos el impacto de variables críticas en el contexto económico y de suministro actual de Bolivia[cite: 2, 4, 5, 6]. 

[cite_start]La finalidad de esta herramienta es puramente académica, orientada a ayudar a estudiantes y usuarios a comprender cómo factores como los bloqueos, desvíos y fluctuaciones de precios afectan la canasta familiar, el transporte y el abastecimiento de carburantes[cite: 4, 6].

---

## 📋 Características Principales

[cite_start]El simulador implementa de manera responsiva y dinámica tres escenarios clave sugeridos en el desafío[cite: 13, 39]:
* [cite_start]**Escenario A: Abastecimiento de Carburantes:** Permite simular la autonomía operativa en litros de una estación de servicio, calculando el día exacto en que las reservas tocarán un nivel crítico o se agotarán por completo[cite: 40, 41, 46, 49].
* [cite_start]**Escenario B: Precios de Alimentos:** Monitorea de forma matemática las fluctuaciones de costos en productos esenciales de la canasta básica familiar, reflejando el incremento porcentual y el impacto financiero mensual[cite: 54, 56, 66, 68].
* [cite_start]**Escenario C: Costo de Transporte:** Analiza el impacto logístico y las pérdidas financieras semanales causadas por el uso de rutas alternativas o desvíos viales debido a conflictos o bloqueos[cite: 72, 74, 85].

---

## 🛠️ Tecnologías Utilizadas

[cite_start]El desarrollo del proyecto se ha realizado bajo estándares estrictos de programación web nativa (Front-end), sin el uso de librerías o frameworks externos[cite: 24, 25]:
* [cite_start]**HTML5 Semántico:** Estructuración limpia del documento utilizando etiquetas nativas (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) para garantizar la accesibilidad[cite: 11, 161].
* [cite_start]**CSS3 Moderno:** Estilo personalizado con enfoque *Cyber-Dark / Neon UI*, incorporando técnicas modernas de diseño responsivo (*Media Queries*) para una perfecta adaptación a computadoras, tablets y celulares[cite: 12, 13, 186].
* [cite_start]**JavaScript (ES6+) & Manipulación del DOM:** Lógica interactiva encargada de capturar las entradas de los formularios, validar que los campos no estén vacíos, procesar los modelos matemáticos e inyectar dinámicamente los resultados en pantalla[cite: 14, 15, 191, 192].

---

## 📂 Estructura del Proyecto

[cite_start]El código fuente se encuentra estrictamente organizado en carpetas independientes para mantener las buenas prácticas de desarrollo:

```text
proyectoFinal/
│
├── index.html          # Estructura principal y marcado semántico de la aplicación
├── README.md           # Documentación y descripción del proyecto (Este archivo)
│
├── css/
│   └── styles.css      # Hoja de estilos externa (Estética Cyber-Dark y Media Queries)
│
├── js/
│   └── script.js       # Lógica JavaScript externa y manipulación interactiva del DOM
│
└── imagenes/           # Banco de recursos gráficos locales para los banners de escenarios
    ├── alimentos.jpeg
    ├── carburantes.jpg
    └── transporte.webp

Información del Estudiante
Nombre Completo: Ferdy Encinas Amoraga  
Materia: Programación Web I   
Carrera: Informatica
Gestión: 1/2026